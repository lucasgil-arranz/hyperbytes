## Why

As the topic backlog grows, users need a way to narrow the list to relevant discussion items instead of scrolling through every topic. A filter lets meeting participants quickly find topics by title or description during live sessions, without changing what is stored or deleting anything.

## What Changes

- Add a text filter control above the topic list that narrows visible topics by matching title or description (case-insensitive)
- Show a filtered empty state when no topics match the current filter (distinct from the global "no topics yet" empty state)
- Preserve the full backlog in storage and context; filtering affects display only
- Clear or update the filter immediately as the user types
- Add a `TopicFilter` component and filter utility following existing feature structure and design tokens

## Capabilities

### New Capabilities

- `topic-filter`: Text-based filtering of the topic backlog by title and description, with clear empty states when no topics match

### Modified Capabilities

- `topic-backlog`: View requirement updated so the list shows all topics when no filter is active, and only matching topics when a filter is applied

## Impact

- `src/components/app/App.tsx` — compose `TopicFilter` and pass filtered topics to `TopicList`
- New `TopicFilter` component under `src/features/topic-backlog/components/TopicFilter/`
- New filter utility in `src/features/topic-backlog/utils/` (e.g. `filterTopics`)
- `TopicList` — may need a second empty-state variant for "no matching topics"
- Delta spec at `openspec/changes/filter-topics/specs/topic-backlog/spec.md` for modified view behavior
- New spec at `openspec/changes/filter-topics/specs/topic-filter/spec.md`
- No storage schema, API, or dependency changes
