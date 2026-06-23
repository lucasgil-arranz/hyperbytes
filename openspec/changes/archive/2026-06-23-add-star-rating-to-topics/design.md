## Context

HyperBytes has a topic backlog feature (`src/features/topic-backlog/`) with view, create, delete, filter, sort, and local persistence. Topics are stored as `{ id, title, description, createdAt }` in a version-1 storage envelope. `TopicCard` renders title, timestamp, description, and delete; `TopicForm` collects title and description only.

Users now need to prioritize topics with a 1–5 star rating, set at creation or updated inline on each card, persisted in local storage.

Project constraints remain: React Context for state, CSS Modules with design tokens, feature-based structure, colocated tests, Zod validation, and `npm run check` verification.

## Goals / Non-Goals

**Goals:**

- Add optional 1–5 star rating to topics (unrated default)
- Reusable `StarRating` controlled component for create form and topic cards
- Inline rating updates on `TopicCard` with immediate persistence
- Storage schema v2 with migration from v1 (existing topics become unrated)
- Accessible keyboard and screen-reader support for the rating control
- Colocated unit and component tests

**Non-Goals:**

- Sorting or filtering by rating (date sort and text filter remain unchanged)
- Half-star ratings or ratings above 5
- Average/aggregate ratings across users (single-user local app)
- Rating history or audit trail
- New npm dependencies for star UI

## Decisions

### 1. Rating data model: optional integer 1–5

Extend `storedTopicSchema` with `rating: z.number().int().min(1).max(5).optional()`. Omit the field (or use `undefined`) for unrated topics rather than `0` or `null`.

```ts
export const createTopicInputSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(2000),
  rating: z.number().int().min(1).max(5).optional(),
});
```

**Rationale:** Optional field keeps unrated as the natural default; Zod validates range on read/write.

**Alternatives considered:**
- `rating: 0` for unrated — works but less idiomatic with Zod `.optional()`
- Separate `isRated` boolean — redundant with optional field

### 2. Storage migration: version bump with v1 reader

Bump `topicStorageSchema` to `version: z.literal(2)`. On load:

1. Try parse as v2
2. If v1 payload, map each topic to v2 shape (`rating` omitted)
3. Re-save as v2 after successful migration

```ts
// v1 schema kept for migration only
const topicStorageSchemaV1 = z.object({
  version: z.literal(1),
  topics: z.array(storedTopicSchemaV1), // no rating field
});
```

**Rationale:** Follows existing pattern of versioned storage envelope; avoids corrupt-data reset for valid v1 users.

**Alternatives considered:**
- Stay on v1 and make `rating` optional in same schema — simpler but loses explicit migration signal
- Reset corrupt on any schema mismatch — bad UX for additive field

### 3. `StarRating` component: reusable controlled input

New component at `src/features/topic-backlog/components/StarRating/`:

- Props: `value: number | undefined`, `onChange: (rating: number | undefined) => void`, `name?: string`, `label?: string`
- Five `<button type="button">` elements (not radio inputs) for consistent styling and click-to-clear behavior
- Click star N: if current value === N, call `onChange(undefined)` (clear); else `onChange(N)`
- Visual: filled vs empty via CSS (`★` / `☆` or token-colored spans)
- `aria-label` per star (e.g. "Rate 3 stars"); group `role="group"` with `aria-label="Rating"`

**Rationale:** Buttons allow toggle-off; matches interactive card pattern without form submission side effects.

**Alternatives considered:**
- `react-hook-form` radio group — awkward for inline card updates and clear-on-resubmit
- Range input — poor star UX

### 4. Context mutation: `updateTopicRating`

Add to `TopicContext` / `TopicProvider`:

```ts
updateTopicRating: (id: string, rating: number | undefined) => void;
```

Implementation mirrors `deleteTopic`: immutably map topic by id, call `persistTopics`, update ref + state.

Add pure helper in `topicOperations.ts`:

```ts
export function updateTopicRating(topic: Topic, rating: number | undefined): Topic {
  if (rating === undefined) {
    const { rating: _, ...rest } = topic;
    return rest as Topic;
  }
  return { ...topic, rating };
}
```

**Rationale:** Keeps mutation logic testable; context stays thin orchestration layer.

### 5. UI placement

| Location | Behavior |
|----------|----------|
| `TopicForm` | `StarRating` below description, optional before submit; resets with form |
| `TopicCard` | `StarRating` in header area below title or beside timestamp; calls `updateTopicRating` |

```
┌─────────────────────────────────────┐
│  Topic title              [Delete]  │
│  ★★★☆☆  ·  Jun 23, 2026            │
│  Description text...                │
└─────────────────────────────────────┘
```

**Rationale:** Rating visible at a glance; inline edit avoids separate edit mode.

### 6. Sort and filter unchanged

`sortTopics` and `filterTopics` ignore `rating`. No changes to `TopicFilter` or sort control.

**Rationale:** Out of scope per non-goals; avoids scope creep.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Accidental rating change on card | Stars are explicit buttons; confirm not needed for low-stakes local data |
| v1 migration fails mid-load | Migration is read-time only; failed parse still falls back to corrupt-data warning |
| Star buttons vs delete button mis-taps on mobile | Adequate touch targets via padding; stars grouped separately from delete |
| Toggle-off behavior surprises users | Document in spec; common pattern (click same star to clear) |

## Migration Plan

1. Deploy schema v2 with read-time v1 → v2 migration
2. First successful load of v1 data re-saves as v2 automatically
3. Rollback: revert app version; v2 data may fail v1 parser — acceptable for local POC; document that downgrade clears ratings if v1 parser is strict

No server or API changes.

## Open Questions

None blocking v1. Deferred:

- Sort/filter by rating in a future change
- Show rating in filter text search (e.g. "5 star")
