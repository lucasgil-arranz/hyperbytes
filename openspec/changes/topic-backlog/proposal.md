## Why

Developer meetings need a lightweight way to collect and organize discussion topics before and during a session. HyperBytes currently has no functionality beyond a placeholder shell, so teams cannot capture ideas, prioritize what to discuss, or build on topics over time. A topic backlog establishes the core data model and UI foundation that future features (voting, comments, presentations, real-time collaboration) will extend.

## What Changes

- Add a topic backlog view where users can see all discussion topics, including when each was created
- Add the ability to create topics with a title and description
- Add the ability to delete topics from the backlog (with confirmation)
- Persist all topic data locally in the browser so it survives refresh and reopen
- Surface user-visible warnings for corrupt stored data and storage quota errors
- Replace the placeholder app shell with a topic-management interface designed for future extensibility
- Organize the feature under `src/features/topic-backlog/` following project architecture conventions
- Use React Context for shared topic state, React Hook Form + Zod for the create form, and CSS Modules with mobile-first responsive layout backed by design tokens

## Capabilities

### New Capabilities

- `topic-backlog`: View, create, and delete discussion topics (title, description, and creation timestamp) with client-side local persistence, storage validation, and user-facing storage alerts

### Modified Capabilities

<!-- No existing capabilities in openspec/specs/ -->

## Impact

- `src/components/app/App.tsx` — wrap app in `TopicProvider` and compose the backlog layout with `StorageAlerts`
- New feature module at `src/features/topic-backlog/` (components, context, hooks, schemas, storage, utils)
- Extended design tokens in `src/tokens.css` and `src/theme.css` (error, banner, layout, on-primary colors)
- New runtime dependencies: `react-hook-form`, `zod`, `@hookform/resolvers`
- New dev dependencies: `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`
- Project rules added: `verification.mdc`, `css-tokens.mdc`, `component-templates.mdc`
- No backend or API changes
- Existing Vite + TypeScript + React + Vitest stack remains the foundation
