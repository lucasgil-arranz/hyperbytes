## Why

Meeting backlogs grow quickly, but not every topic deserves equal attention. A star rating lets participants signal priority or interest at a glance, so the team can focus discussion on what matters most without deleting lower-priority items.

## What Changes

- Add an optional 1–5 star rating to each topic, defaulting to unrated (no stars selected)
- Allow setting a rating when creating a topic via the create form
- Allow changing a topic's rating inline on each topic card
- Display the current rating on every visible topic card
- Persist ratings in browser local storage alongside existing topic fields
- Migrate existing stored topics so they load with no rating (unrated) without data loss

## Capabilities

### New Capabilities

- `topic-rating`: Star rating assignment, display, and inline updates for discussion topics (1–5 stars, unrated default)

### Modified Capabilities

- `topic-backlog`: View, create, and local-persistence requirements updated to include topic star ratings

## Impact

- `src/features/topic-backlog/schemas/topicSchema.ts` — add optional `rating` field; bump storage schema version with migration
- `src/features/topic-backlog/utils/topicOperations.ts` — include rating in `createTopic`; add `updateTopicRating` helper
- `src/features/topic-backlog/storage/topicStorage.ts` — migration for existing v1 data
- `src/features/topic-backlog/context/TopicProvider.tsx` — expose `updateTopicRating` mutation
- `src/features/topic-backlog/components/TopicForm/` — star rating input on create
- `src/features/topic-backlog/components/TopicCard/` — display and inline rating control
- New `StarRating` component under `src/features/topic-backlog/components/StarRating/`
- Delta spec at `openspec/changes/add-star-rating-to-topics/specs/topic-backlog/spec.md`
- New spec at `openspec/changes/add-star-rating-to-topics/specs/topic-rating/spec.md`
- Colocated tests for schema, operations, storage migration, components, and context
- No new npm dependencies (CSS-based or Unicode star UI)
