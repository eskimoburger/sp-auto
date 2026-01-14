# Repository Guidelines

## Project Structure & Module Organization
- `src/` contains the React app entry (`main.tsx`), top-level layout (`App.tsx`), and shared types (`Type.ts`).
- `src/components/` holds page and UI components (PascalCase filenames like `JobDetailPage.tsx`).
- `src/assets/` stores images and static assets referenced by components.
- `public/` includes static files served as-is by Vite.
- `index.html` is the Vite HTML template.

## Build, Test, and Development Commands
- `npm run dev` starts the Vite dev server with HMR.
- `npm run build` runs TypeScript project build (`tsc -b`) then bundles with Vite.
- `npm run preview` serves the production build locally for verification.
- `npm run lint` runs ESLint on the entire repo.

## Coding Style & Naming Conventions
- Use TypeScript and React function components with hooks.
- Prefer 2-space indentation, double quotes, and semicolons to match existing files.
- Component files use PascalCase; utility/data files use camelCase (e.g., `data.ts`).
- Styling is primarily Tailwind CSS (`@import "tailwindcss"` in `src/index.css`).
- Linting is configured in `eslint.config.js`; follow ESLint guidance.

## Testing Guidelines
- No automated tests are present yet. If you add tests, mirror framework conventions and include a `npm run test` script.
- Suggested naming: `ComponentName.test.tsx` colocated near the component or under a new `tests/` folder.

## Commit & Pull Request Guidelines
- Commit messages follow Conventional Commits (`feat:`, `fix:`, `chore:`) based on recent history.
- Keep commits small and scoped; include a brief summary and rationale in the PR description.
- For UI changes, attach before/after screenshots or short clips.

## Configuration & Security Notes
- This is a client-side app; avoid committing secrets. Use environment variables only if needed and document them in the PR.
- Local state is persisted in `localStorage` for job data; handle data migrations carefully when changing the schema.
