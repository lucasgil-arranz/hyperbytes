## Context

HyperBytes is a client-side React + TypeScript application (Vite, Vitest) with a minimal shell (`App.tsx` renders a heading only). The project has design tokens (`tokens.css`, `theme.css`) and established conventions:

- **Shared state:** React Context (no external state libraries)
- **Styling:** CSS Modules (`*.module.css`), mobile-first responsive layout, design tokens via CSS custom properties
- **Forms:** React Hook Form with Zod schemas via `@hookform/resolvers/zod`
- **Structure:** Feature-based organization with colocated component directories (component, styles, tests)

This change introduces the first real feature: a topic backlog for developer meeting discussions. All data lives in the browser with no backend. The architecture must accommodate future capabilities (voting, comments, presentations, real-time sync) without over-engineering the initial version.

## Goals / Non-Goals

**Goals:**

- Provide view, create, and delete operations for discussion topics (title, description, and visible creation timestamp)
- Persist topics in `localStorage` so data survives refresh and reopen
- Follow approved stack: React Context, React Hook Form, Zod, CSS Modules
- Organize code under `src/features/topic-backlog/` with separation of concerns (context, hooks, schemas, storage, presentation)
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
  description: z.string().trim().max(2000).default(''),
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

Parse with `storedTopicSchema` (or an array wrapper schema) on read. Invalid or corrupt data resets to an empty list (log warning in dev).

**Rationale:** `localStorage` is synchronous, widely supported, and sufficient for a single-user client-side app. A version field allows safe schema evolution later.

**Alternatives considered:**
- `IndexedDB` — better for large datasets but unnecessary for a topic list
- Multiple keys per topic — harder to read/write atomically and migrate

### 3. State management: React Context + `useTopics` hook

`TopicProvider` in `src/features/topic-backlog/context/` owns topic state, syncs with `topicStorage`, and exposes `topics`, `addTopic`, and `deleteTopic` via context. `useTopics()` consumes the context and throws if used outside the provider.

`App.tsx` wraps the backlog UI in `<TopicProvider>`.

**Rationale:** Project conventions require React Context for shared application state. A colocated provider keeps the feature self-contained; the hook gives presentation components a clean API.

**Alternatives considered:**
- Standalone `useState` hook without context — conflicts with project conventions
- Zustand/Jotai — not approved without explicit request

### 4. Forms: React Hook Form + Zod resolver

`TopicForm` uses `useForm` with `zodResolver(createTopicInputSchema)`. Field errors render from `formState.errors`. On valid submit, call `addTopic` from context and reset the form.

**Rationale:** Approved stack for all forms. Schema-first validation keeps rules in one place and aligns with storage validation.

**Alternatives considered:**
- Manual `useState` per field with ad-hoc validation — violates forms-validation rules

### 5. UI layout: single-page backlog with inline create form

```
┌─────────────────────────────────────┐
│  HyperBytes                         │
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

Mobile-first: single-column layout by default; wider breakpoints can increase padding and max-width. No inline styles.

**Rationale:** A single view keeps v1 simple while the card list pattern scales to badges (vote count), actions, and expand/collapse later. Each card surfaces `createdAt` so users can see when a topic was added without opening a detail view.

### 6. Topic list ordering and date display

Topics are sorted **newest first** by `createdAt` in `TopicProvider`. `TopicCard` renders the creation timestamp below the title using a semantic `<time dateTime={...}>` element, formatted with `Intl.DateTimeFormat` (locale-aware `dateStyle: 'medium'`, `timeStyle: 'short'`). Styled as secondary text via `--text-secondary` and `--font-size-xs`.

**Rationale:** `createdAt` was already persisted but hidden; showing it helps users orient topics in a meeting backlog. Newest-first ordering pairs naturally with the visible timestamp. A `<time>` element preserves the ISO value for accessibility and future features.

**Alternatives considered:**
- Hide `createdAt` — wastes stored data and leaves sort order opaque to users
- Fixed locale (e.g. `en-US`) — worse UX for non-US users; `undefined` locale respects browser settings

### 7. Feature and component structure

```
src/features/topic-backlog/
  schemas/
    topicSchema.ts
  storage/
    topicStorage.ts
  context/
    TopicContext.tsx
    TopicProvider.tsx
  hooks/
    useTopics.ts
  components/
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

Presentation components receive data and callbacks via props or `useTopics`; they do not read `localStorage` directly.

### 8. Styling: CSS Modules, mobile-first, design tokens

Each component gets a colocated `*.module.css`. Use tokens from `tokens.css` and `theme.css` (`--spacing-*`, `--radius-*`, `--card-*`, `--input-*`, `--primary`, `--text-*`). Base styles target small screens; `@media (min-width: 768px)` adjusts layout (e.g. wider content area, increased spacing).

**Rationale:** Matches styling rules — no Tailwind, inline styles, or utility frameworks.

### 9. ID generation: `crypto.randomUUID()`

**Rationale:** Built-in, collision-resistant, no dependency. Fallback to timestamp-based ID only if needed for test environments lacking `crypto.randomUUID`.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| `localStorage` quota exceeded (unlikely for text topics) | Enforce max field lengths via Zod; surface a user-visible error on `QuotaExceededError` |
| Corrupt stored JSON breaks the app | Try/catch on parse; validate with Zod; fall back to empty array |
| No edit flow — users must delete and recreate | Acceptable for v1; context API leaves room for `updateTopic` |
| Data not shared across browsers/devices | By design for v1; document as client-only persistence |
| New dependencies (RHF, Zod) | Approved stack per project conventions; justified by form/validation requirements |

## Migration Plan

Not applicable — greenfield feature on an empty app. Deploy as a standard frontend build with no data migration.

## Open Questions

None blocking v1. Future decisions (deferred):

- Manual reordering of topics (sort is fixed to `createdAt` descending for now)
- Whether to add topic editing in the next iteration before voting
