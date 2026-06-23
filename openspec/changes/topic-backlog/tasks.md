## 1. Dependencies and schemas

- [x] 1.1 Add `react-hook-form`, `zod`, and `@hookform/resolvers` to `package.json`
- [x] 1.2 Create `src/features/topic-backlog/schemas/topicSchema.ts` with `createTopicInputSchema`, `storedTopicSchema`, and inferred types

## 2. Storage layer

- [x] 2.1 Implement `src/features/topic-backlog/storage/topicStorage.ts` with versioned `localStorage` read/write
- [x] 2.2 Validate stored data with Zod on read; fall back to empty list on corrupt data

## 3. Context and hooks

- [x] 3.1 Create `TopicContext` and `TopicProvider` in `src/features/topic-backlog/context/`
- [x] 3.2 Create `useTopics` hook that consumes context and exposes `topics`, `addTopic`, and `deleteTopic`
- [x] 3.3 Ensure provider loads from storage on mount and persists after every mutation

## 4. UI components

- [x] 4.1 Build `TopicForm` with React Hook Form, `zodResolver`, title input, description textarea, and field-level error messages
- [x] 4.2 Build `TopicCard` with title, description, creation timestamp, and delete action (colocated `TopicCard.module.css`)
- [x] 4.3 Build `TopicList` rendering topic cards (newest first) or an empty-state message (colocated `TopicList.module.css`)
- [x] 4.4 Style all components with mobile-first CSS Modules using design tokens from `tokens.css` and `theme.css`
- [x] 4.5 Display `createdAt` on each topic card using a semantic `<time>` element with locale-aware formatting

## 5. App integration

- [x] 5.1 Update `App.tsx` to wrap content in `TopicProvider` and compose the backlog layout
- [x] 5.2 Add `App.module.css` with mobile-first layout styles for the backlog page

## 6. Tests

- [x] 6.1 Add unit tests for `topicStorage` (load, save, corrupt data, Zod validation)
- [x] 6.2 Add component tests for `TopicForm` (valid submit, reject empty title via Zod) and `TopicList` (empty state, renders topics with creation timestamp)
- [x] 6.3 Verify `pnpm check` and `pnpm test` pass
