## 1. Dependencies and schemas

- [x] 1.1 Add `react-hook-form`, `zod`, and `@hookform/resolvers` to `package.json`
- [x] 1.2 Create `src/features/topic-backlog/schemas/topicSchema.ts` with `createTopicInputSchema`, `storedTopicSchema`, and inferred types

## 2. Storage layer

- [x] 2.1 Implement `src/features/topic-backlog/storage/topicStorage.ts` with versioned `localStorage` read/write
- [x] 2.2 Validate stored data with Zod on read; return `hadCorruptData` flag and fall back to empty list on corrupt data
- [x] 2.3 Throw `TopicStorageError` on `QuotaExceededError` when saving

## 3. Domain utilities

- [x] 3.1 Extract `sortTopics` and `createTopic` to `src/features/topic-backlog/utils/topicOperations.ts`
- [x] 3.2 Add unit tests for topic operations

## 4. Context and hooks

- [x] 4.1 Create `TopicContext` and `TopicProvider` in `src/features/topic-backlog/context/`
- [x] 4.2 Create `useTopics` hook with explicit `TopicContextValue` return type
- [x] 4.3 Expose `storageWarning`, `storageError`, and dismiss handlers via context
- [x] 4.4 Ensure provider loads from storage on mount and persists after every mutation

## 5. Design tokens

- [x] 5.1 Add semantic tokens to `theme.css` (`--color-error`, `--text-on-primary`, banner tokens)
- [x] 5.2 Add layout and size tokens to `tokens.css` (`--layout-content-max`, `--size-textarea-min`, `--danger-600`)
- [x] 5.3 Replace hardcoded colors and sizes in all `*.module.css` files with token references

## 6. UI components

- [x] 6.1 Build `TopicForm` with React Hook Form, `zodResolver`, title input, description textarea, and field-level error messages
- [x] 6.2 Build `TopicCard` with title, description, creation timestamp, and confirmed delete action
- [x] 6.3 Build `TopicList` rendering topic cards (newest first) or an empty-state message
- [x] 6.4 Build `StorageAlerts` for corrupt-data warnings and quota error banners
- [x] 6.5 Style all components with mobile-first CSS Modules using design tokens

## 7. App integration

- [x] 7.1 Update `App.tsx` to wrap content in `TopicProvider` and compose the backlog layout with `StorageAlerts`
- [x] 7.2 Add `App.module.css` with mobile-first layout styles for the backlog page

## 8. Tests

- [x] 8.1 Add unit tests for `topicStorage` (load, save, corrupt data, quota exceeded, Zod validation)
- [x] 8.2 Add unit tests for `topicOperations` (sort order, createTopic)
- [x] 8.3 Add component tests for `TopicForm` (valid submit, empty title, max-length title, quota error banner)
- [x] 8.4 Add component tests for `TopicCard` (render, delete confirm/reject)
- [x] 8.5 Add component tests for `TopicList` (empty state, render, delete forwarding)
- [x] 8.6 Add integration tests for `TopicProvider` (sort on load, delete persistence)
- [x] 8.7 Add `App.test.tsx` (shell render, corrupt-data warning)
- [x] 8.8 Verify `npm run check` and `npm test` pass

## 9. Project rules

- [x] 9.1 Add `verification.mdc` requiring `npm run check` after code edits
- [x] 9.2 Add `css-tokens.mdc` forbidding hardcoded colors/sizes in module CSS
- [x] 9.3 Add `component-templates.mdc` requiring inspection of `templates/` when creating components
- [x] 9.4 Update `styling.mdc` with correct token names
