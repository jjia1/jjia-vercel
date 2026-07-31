# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js App Router portfolio written in TypeScript. Routes, metadata, sitemap, and robots configuration live in `src/app/`. Reusable presentation code is split between `src/components/layout/` and `src/components/ui/`. Keep portfolio content as typed records in `src/data/`, shared interfaces in `src/types/portfolio.ts`, and site-wide helpers or configuration in `src/lib/`. Static files belong in `public/`; the published resume is under `public/resume/`. The `context/` directory contains private development source material and must never be imported by runtime code.

## Build, Test, and Development Commands

Use Node.js 24.x and npm (the repository commits `package-lock.json`).

- `npm install` installs exact project dependencies.
- `npm run dev` starts the local site at `http://localhost:3000`.
- `npm run lint` runs the Next.js ESLint core-web-vitals and TypeScript rules.
- `npm run typecheck` checks strict TypeScript without emitting files.
- `npm run build` creates and validates the production build.
- `npm start` serves an existing production build.

Before submitting changes, run `npm run lint`, `npm run typecheck`, and `npm run build`.

## Coding Style & Naming Conventions

Follow the existing style: two-space indentation, double quotes, semicolons, and trailing commas in multiline structures. Use PascalCase for React components and their files (`ProjectCard.tsx`), camelCase for functions and variables, and lowercase route segments. Prefer the `@/` alias for imports from `src/`. Keep components focused on rendering; put editable portfolio copy and project metadata in typed data modules. Use semantic HTML and preserve accessible labels, heading order, and keyboard behavior.

## Testing Guidelines

No automated test framework or coverage threshold is currently configured. Treat linting, type checking, and a production build as the required checks. For UI changes, manually verify affected routes at common viewport sizes, including `/`, `/work`, `/research`, and `/about`. If tests are introduced, colocate them as `*.test.ts` or `*.test.tsx` and add the corresponding npm script.

## Commit & Pull Request Guidelines

Recent history uses concise, imperative, sentence-style subjects, for example `Build professional portfolio redesign (#1)`. Keep each commit scoped to one coherent change and include an issue or PR number when applicable. Pull requests should explain the user-visible result, list validation performed, and link related issues. Include before/after screenshots for visual changes and call out content, metadata, canonical URL, or resume updates explicitly.

## Security & Configuration

Do not commit secrets, patient-level data, or internal infrastructure details. Configure the deployment origin through `NEXT_PUBLIC_SITE_URL`; keep machine-specific values in ignored local environment files.
