## Context

HyperBytes has a working topic backlog (`src/features/topic-backlog/`) with view, create, delete, and local persistence. `App.tsx` loads all topics from `useTopics()` and passes them directly to `TopicList`, which shows either every topic or a global empty state. As backlogs grow, users need to narrow the visible list without deleting or hiding data from storage.

Project constraints remain unchanged: React Context for state, CSS Modules with design tokens, feature-based structure, colocated tests, and `npm run check` verification.

## Goals / Non-Goals

**Goals:**

- Add a text filter that matches topics by title or description (case-insensitive substring)
- Update the list in real time as the user types
- Distinguish "no topics at all" from "no topics match the filter"
- Keep filtering display-only — no changes to storage, context mutations, or topic schema
- Follow existing component patterns (`TopicForm` input styling, mobile-first layout)

**Non-Goals:**

- Persisting filter state across page refresh
- Advanced filters (date range, regex, tags, status)
- Highlighting matched text within topic cards
- Server-side or indexed search
- Moving filter state into React Context (local UI state is sufficient)

## Decisions

### 1. Filter logic: pure utility function

Add `filterTopics(topics: Topic[], query: string): Topic[]` in `src/features/topic-backlog/utils/topicOperations.ts` (or a dedicated `filterTopics.ts` if preferred for clarity).

```ts
export function filterTopics(topics: Topic[], query: string): Topic[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return topics;
  return topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(normalized) ||
      topic.description.toLowerCase().includes(normalized)
  );
}
```

**Rationale:** Matches the existing pattern of pure, testable domain utilities (`sortTopics`, `createTopic`). Keeps matching rules in one place.

**Alternatives considered:**
- Inline filter in `App.tsx` — harder to test and reuse
- Context-level filter — unnecessary coupling; filter is presentation concern only

### 2. Filter state: local state in `App.tsx` (or a thin wrapper)

Hold `filterQuery` with `useState` in `TopicBacklog` inside `App.tsx`. Compose:

```tsx
const [filterQuery, setFilterQuery] = useState('');
const filteredTopics = filterTopics(topics, filterQuery);
// ...
<TopicFilter value={filterQuery} onChange={setFilterQuery} />
<TopicList
  topics={filteredTopics}
  totalTopicCount={topics.length}
  onDelete={deleteTopic}
/>
```

**Rationale:** Filter is ephemeral UI state with no cross-feature consumers. Avoids expanding `TopicContext` API for a view-only concern.

**Alternatives considered:**
- `TopicProvider` filter state — overkill for single-page usage
- URL query params — useful later but out of scope for v1

### 3. `TopicFilter` component

New controlled component at `src/features/topic-backlog/components/TopicFilter/`:

- Props: `value: string`, `onChange: (value: string) => void`
- Visible `<label>` linked to a text `<input>` (mirror `TopicForm` field pattern)
- Placeholder such as "Filter topics…"
- `type="search"` optional for native clear affordance in supporting browsers
- Styled with existing `--input-*` tokens from `TopicForm.module.css`

**Rationale:** Controlled component keeps parent responsible for derived list; matches form input conventions and accessibility requirements from spec.

### 4. `TopicList` empty states

Extend `TopicListProps` with `totalTopicCount?: number` (or `hasActiveFilter: boolean`):

| Condition | Message |
|-----------|---------|
| `totalTopicCount === 0` | Existing global empty state ("No topics yet") |
| `totalTopicCount > 0` && `topics.length === 0` | New filtered empty state ("No topics match your filter") |

Pass `totalTopicCount={topics.length}` from parent so `TopicList` can distinguish the two cases without knowing filter text.

**Rationale:** `TopicList` already owns empty-state rendering; adding a second variant keeps `TopicFilter` decoupled from list layout.

**Alternatives considered:**
- Separate `FilteredEmptyState` component — extra file for a single message
- Filter empty state in `App.tsx` — splits list empty logic across files

### 5. Layout placement

Place `TopicFilter` between `TopicForm` and `TopicList` in `App.tsx`:

```
┌─────────────────────────────────────┐
│  HyperBytes                         │
│  [Storage alerts]                   │
│  [Create topic form]                │
│  [Filter topics input]              │
│  [Topic cards / empty state]        │
└─────────────────────────────────────┘
```

Hide or disable the filter when `topics.length === 0` (optional UX polish — no topics means nothing to filter).

**Rationale:** Natural reading order: create → narrow → browse.

### 6. Sort order preserved

`filterTopics` returns topics in the same order as the input array. Parent passes already-sorted `topics` from context (`sortTopics` on load/mutation), so filtered results remain newest-first.

**Rationale:** Avoid re-sorting inside the filter utility; single sort responsibility stays in `sortTopics`.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Large backlogs may feel sluggish with per-keystroke filter | Topic lists are small for meeting use; no debounce needed for v1 |
| Filter not persisted on refresh | Acceptable per non-goals; document as ephemeral |
| Users confuse filtered empty state with deleted data | Distinct copy ("No topics match your filter") and full backlog remains in storage |

## Migration Plan

Not applicable. No storage schema changes. Deploy as a standard frontend update; existing topic data is unaffected.

## Open Questions

None blocking v1. Deferred:

- Whether to persist filter query in `sessionStorage` or URL for shareable views
- Whether to show a "N of M topics" count when a filter is active
