## 1. Filter utility

- [x] 1.1 Add `filterTopics(topics, query)` to `src/features/topic-backlog/utils/topicOperations.ts` (case-insensitive match on title and description; return all topics when query is empty/whitespace)
- [x] 1.2 Add unit tests for `filterTopics` (empty query, title match, description match, no match, case insensitivity)

## 2. TopicFilter component

- [x] 2.1 Create `TopicFilter` component with controlled `value` / `onChange` props, visible label, and text input
- [x] 2.2 Add `TopicFilter.module.css` using existing input design tokens (match `TopicForm` field styling)
- [x] 2.3 Add component tests for `TopicFilter` (renders label, calls onChange on input)

## 3. TopicList empty states

- [x] 3.1 Extend `TopicListProps` with `totalTopicCount` to distinguish global empty vs filtered empty
- [x] 3.2 Render filtered empty state ("No topics match your filter") when `totalTopicCount > 0` and `topics.length === 0`
- [x] 3.3 Add/update `TopicList` tests for the filtered empty state

## 4. App integration

- [x] 4.1 Add `filterQuery` state in `TopicBacklog` (`App.tsx`) and derive `filteredTopics` via `filterTopics`
- [x] 4.2 Compose `TopicFilter` between `TopicForm` and `TopicList`; pass `filteredTopics` and `totalTopicCount={topics.length}` to `TopicList`
- [x] 4.3 Hide or disable `TopicFilter` when there are no topics (optional UX polish)
- [x] 4.4 Update `App.test.tsx` with filter integration tests (typing filter narrows list, clearing restores all, no-match message)

## 5. Verification

- [x] 5.1 Run `npm run check` and `npm test` and fix any failures
