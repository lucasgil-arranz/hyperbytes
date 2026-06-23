## 1. Schema and domain logic

- [x] 1.1 Add optional `rating` field (integer 1–5) to `createTopicInputSchema` and `storedTopicSchema` in `topicSchema.ts`
- [x] 1.2 Update `createTopic` in `topicOperations.ts` to include optional rating from input
- [x] 1.3 Add `updateTopicRating(topic, rating)` helper in `topicOperations.ts` (set rating or remove field when undefined)
- [x] 1.4 Add unit tests for schema validation and `updateTopicRating` / rated `createTopic`

## 2. Storage migration

- [x] 2.1 Bump storage envelope to version 2 in `topicSchema.ts`; retain v1 schema for migration
- [x] 2.2 Update `loadTopics` in `topicStorage.ts` to parse v2, migrate v1 topics to unrated v2, and re-save migrated data
- [x] 2.3 Update `saveTopics` to write version 2 payloads
- [x] 2.4 Add storage tests for v1 → v2 migration, v2 round-trip, and rated topic persistence

## 3. StarRating component

- [x] 3.1 Create `StarRating` controlled component with `value` / `onChange` props and five star buttons
- [x] 3.2 Implement click-to-set and click-same-star-to-clear behavior
- [x] 3.3 Add `StarRating.module.css` using design tokens for filled/empty/hover/focus states
- [x] 3.4 Add accessibility: `role="group"`, accessible name, per-star labels, keyboard activation
- [x] 3.5 Add component tests for display, selection, clear, and keyboard interaction

## 4. Context and mutations

- [x] 4.1 Extend `TopicContext` with `updateTopicRating(id, rating)` in `TopicContext.tsx`
- [x] 4.2 Implement `updateTopicRating` in `TopicProvider.tsx` (immutable update + persist)
- [x] 4.3 Add/update `TopicProvider` tests for rating updates and persistence failure handling

## 5. TopicForm integration

- [x] 5.1 Add `StarRating` to `TopicForm` with react-hook-form (optional rating field)
- [x] 5.2 Reset rating when form resets after successful create
- [x] 5.3 Add/update `TopicForm` tests for creating topics with and without a rating

## 6. TopicCard integration

- [x] 6.1 Add `StarRating` to `TopicCard` displaying current rating and calling `updateTopicRating` on change
- [x] 6.2 Wire `onUpdateRating` prop from `TopicList` / `App.tsx` through to `TopicCard`
- [x] 6.3 Add/update `TopicCard` tests for display and inline rating updates

## 7. Verification

- [x] 7.1 Update `App.test.tsx` integration tests for end-to-end rating create and inline update
- [x] 7.2 Run `npm run check` and `npm test` and fix any failures
