## Why

Developer meetings need a lightweight way to collect and organize discussion topics before and during a session. HyperBytes currently has no functionality beyond a placeholder shell, so teams cannot capture ideas, prioritize what to discuss, or build on topics over time. A topic backlog establishes the core data model and UI foundation that future features (voting, comments, presentations, real-time collaboration) will extend.

## What Changes

- Add a topic backlog view where users can see all discussion topics, including when each was created
- Add the ability to create topics with a title and description
- Add the ability to delete topics from the backlog
- Persist all topic data locally in the browser so it survives refresh and reopen
- Replace the placeholder app shell with a topic-management interface designed for future extensibility
- Organize the feature under `src/features/topic-backlog/` following project architecture conventions
- Use React Context for shared topic state, React Hook Form + Zod for the create form, and CSS Modules with mobile-first responsive layout

## Capabilities

### New Capabilities

- `topic-backlog`: View, create, and delete discussion topics (title, description, and creation timestamp) with client-side local persistence

### Modified Capabilities

<!-- No existing capabilities in openspec/specs/ -->

## Impact

- `src/components/app/App.tsx` — wrap app in `TopicProvider` and compose the topic backlog layout
- New feature module at `src/features/topic-backlog/` (components, context, hooks, schemas, storage utilities)
- New runtime dependencies: `react-hook-form`, `zod`, `@hookform/resolvers`
- No backend or API changes
- Existing Vite + TypeScript + React + Vitest stack remains the foundation
