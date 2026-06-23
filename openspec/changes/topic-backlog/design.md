## Context

HyperBytes is a client-side React + TypeScript application (Vite, Vitest) with a minimal shell (`App.tsx` renders a heading only). The project has design tokens (`tokens.css`, `theme.css`) and established conventions:

- **Shared state:** React Context (no external state libraries)
- **Styling:** CSS Modules (`*.module.css`), mobile-first responsive layout, design tokens via CSS custom properties (no hardcoded colors/sizes in modules)
- **Forms:** React Hook Form with Zod schemas via `@hookform/resolvers/zod`
- **Structure:** Feature-based organization with colocated component directories (component, styles, tests)
- **Verification:** Run `npm run check` after code edits
- **Component scaffolding:** Inspect `templates/` when creating new components; use `export function` with exported props interfaces

This change introduces the first real feature: a topic backlog for developer meeting discussions. All data lives in the browser with no backend. The architecture must accommodate future capabilities (voting, comments, presentations, real-time sync) without over-engineering the initial version.

## Goals / Non-Goals

**Goals:**

- Provide view, create, and delete operations for discussion topics (title, description, and visible creation timestamp)
- Persist topics in `localStorage` so data survives refresh and reopen
- Validate stored data on read; warn users when corrupt data is reset
- Handle storage quota errors with user-visible feedback
- Follow approved stack: React Context, React Hook Form, Zod, CSS Modules
- Organize code under `src/features/topic-backlog/` with separation of concerns (context, hooks, schemas, storage, utils, presentation)
- Deliver a responsive, accessible interface for managing a growing list of topics

**Non-Goals:**

- Edit/update existing topics (can be added later)
- Voting, comments, presentations, or real-time collaboration
- User accounts, authentication, or multi-device sync
- Server-side storage or API
- Drag-and-drop reordering or topic status workflows
- Redux, Zustand, Formik, Tailwind, or inline styles

## Decisions

### 1. Data model: Zod schemas as single source of truth

Define schemas in `src/features/topic-backlog/schemas/topicSchema.ts`:

```ts
const createTopicInputSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
  description: z.string().trim().max(2000),
});

const storedTopicSchema = createTopicInputSchema.extend({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
});

type CreateTopicInput = z.infer<typeof createTopicInputSchema>;
type Topic = z.infer<typeof storedTopicSchema>;
```

**Rationale:** Project conventions require Zod for validation and inferred types over manually duplicated shapes. The form schema covers user input; the stored schema adds persistence fields for `localStorage`.

**Alternatives considered:**
- Manual `Topic` interface with separate validation helpers — duplicates shape and violates forms-validation rules
- Array index as key — breaks on reorder/delete and is unsuitable for future features

### 2. Persistence: `localStorage` with a versioned JSON envelope

Store topics under a single key (e.g. `hyperbytes:topics`) as:

```json
{ "version": 1, "topics": [ /* Topic[] */ ] }
```

`loadTopics()` returns `{ topics: Topic[]; hadCorruptData: boolean }`. Invalid or corrupt data resets to an empty list and sets `hadCorruptData: true` (log warning in dev).

`saveTopics()` validates with Zod before writing. On `QuotaExceededError`, throws `TopicStorageError` with a user-facing message.

**Rationale:** `localStorage` is synchronous, widely supported, and sufficient for a single-user client-side app. Explicit corrupt-data and quota signals let the UI inform users instead of failing silently.

**Alternatives considered:**
- `IndexedDB` — better for large datasets but unnecessary for a topic list
- Silent reset on corrupt data — hides data loss from users

### 3. Domain utilities: `topicOperations.ts`

Pure functions in `src/features/topic-backlog/utils/topicOperations.ts`:

- `sortTopics(topics)` — newest first by `createdAt`
- `createTopic(input)` — assigns `id` via `crypto.randomUUID()` and `createdAt` via ISO timestamp

**Rationale:** Keeps business logic out of the provider and presentation components; utilities are unit-testable without React.

### 4. State management: React Context + `useTopics` hook

`TopicProvider` owns topic state, syncs with `topicStorage`, and exposes via context:

- `topics`, `addTopic`, `deleteTopic`
- `storageWarning`, `storageError`, `clearStorageWarning`, `clearStorageError`

`useTopics(): TopicContextValue` consumes the context and throws if used outside the provider. Mutations use a ref to the current topics list to avoid stale closures; failed saves revert in-memory state.

On mount, if `loadTopics().hadCorruptData`, set `storageWarning`. On `TopicStorageError` during save, set `storageError` and skip the mutation.

`App.tsx` wraps the backlog UI in `<TopicProvider>`.

**Rationale:** Project conventions require React Context for shared application state. Storage alerts belong in context so any view can surface them via `StorageAlerts`.

**Alternatives considered:**
- Standalone `useState` hook without context — conflicts with project conventions
- Zustand/Jotai — not approved without explicit request

### 5. Forms: React Hook Form + Zod resolver

`TopicForm` uses `useForm` with `zodResolver(createTopicInputSchema)`. Field errors render from `formState.errors`. On valid submit, call `addTopic` from context and reset the form.

**Rationale:** Approved stack for all forms. Schema-first validation keeps rules in one place and aligns with storage validation.

### 6. UI layout: single-page backlog with inline create form

```
┌─────────────────────────────────────┐
│  HyperBytes                         │
│  [Storage warning/error banner]     │
│  ┌─────────────────────────────┐    │
│  │ Title input                 │    │
│  │ Description textarea        │    │
│  │ [Add topic]                 │    │
│  └─────────────────────────────┘    │
│  ┌─ Topic card ─────────────────┐   │
│  │ Title              [Delete]  │   │
│  │ Created <date/time>          │   │
│  │ Description                  │   │
│  └──────────────────────────────┘   │
│  (empty state when no topics)       │
└─────────────────────────────────────┘
```

Mobile-first: single-column layout by default; wider breakpoints increase padding and max-width via `--layout-content-max`. No inline styles.

### 7. Topic list ordering, date display, and delete confirmation

Topics are sorted **newest first** by `createdAt` via `sortTopics`. `TopicCard` renders the creation timestamp below the title using a semantic `<time dateTime={...}>` element, formatted with `Intl.DateTimeFormat` (locale-aware `dateStyle: 'medium'`, `timeStyle: 'short'`).

Delete uses `window.confirm` before calling `onDelete`. Styled as secondary text via `--text-secondary` and `--font-size-xs`; delete hover uses `--color-error`.

**Rationale:** Visible timestamps and fixed sort order orient users in a meeting backlog. Confirmation prevents accidental deletes during live sessions.

### 8. Storage alerts

`StorageAlerts` reads `storageWarning` / `storageError` from `useTopics()` and renders dismissible `role="alert"` banners. Warning style uses `--banner-warning-*` tokens; error style uses `--banner-error-*` tokens.

**Rationale:** Corrupt-data reset and quota failures are user-visible, dismissible, and non-blocking.

### 9. Feature and component structure

```
src/features/topic-backlog/
  schemas/
    topicSchema.ts
  storage/
    topicStorage.ts
    topicStorage.test.ts
  utils/
    topicOperations.ts
    topicOperations.test.ts
  context/
    TopicContext.tsx
    TopicProvider.tsx
    TopicProvider.test.tsx
  hooks/
    useTopics.ts
  components/
    StorageAlerts/
      StorageAlerts.tsx
      StorageAlerts.module.css
    TopicForm/
      TopicForm.tsx
      TopicForm.module.css
      TopicForm.test.tsx
    TopicCard/
      TopicCard.tsx
      TopicCard.module.css
      TopicCard.test.tsx
    TopicList/
      TopicList.tsx
      TopicList.module.css
      TopicList.test.tsx

src/components/app/
  App.tsx
  App.module.css
  App.test.tsx
```

Presentation components receive data and callbacks via props or `useTopics`; they do not read `localStorage` directly. New components use `export function` with exported props interfaces (project norm); inspect `templates/react-component.tsx.tmpl` for directory layout.

### 10. Styling: CSS Modules, mobile-first, design tokens

Each component gets a colocated `*.module.css`. Module CSS MUST reference tokens — no hardcoded colors or sizes.

**Primitives** (`tokens.css`): `--spacing-*`, `--radius-*`, `--font-size-*`, `--layout-content-max`, `--size-textarea-min`, `--danger-600`, `--color-white`

**Semantic** (`theme.css`): `--card-*`, `--input-*`, `--primary`, `--text-*`, `--text-on-primary`, `--color-error`, `--banner-warning-*`, `--banner-error-*`

Base styles target small screens; `@media (min-width: 768px)` adjusts layout.

### 11. ID generation: `crypto.randomUUID()`

**Rationale:** Built-in, collision-resistant, no dependency. Fallback to timestamp-based ID only if needed for test environments lacking `crypto.randomUUID`.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| `localStorage` quota exceeded | Enforce max field lengths via Zod; catch `QuotaExceededError`; show `storageError` banner; revert in-memory state |
| Corrupt stored JSON | Try/catch on parse; validate with Zod; fall back to empty list; show `storageWarning` banner |
| No edit flow — users must delete and recreate | Acceptable for v1; context API leaves room for `updateTopic` |
| Data not shared across browsers/devices | By design for v1; document as client-only persistence |
| `window.confirm` for delete is basic UX | Acceptable for v1; replaceable with modal component later |

## Migration Plan

Not applicable — greenfield feature on an empty app. Deploy as a standard frontend build with no data migration.

## Open Questions

None blocking v1. Future decisions (deferred):

- Manual reordering of topics (sort is fixed to `createdAt` descending for now)
- Whether to add topic editing in the next iteration before voting
- Replace `window.confirm` with an in-app confirmation dialog
