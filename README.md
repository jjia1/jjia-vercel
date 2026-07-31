# jjia-vercel

Minimal, production-ready foundation for Johnathan Jia's professional portfolio. The site will support project case studies, research, publications, career content, and a downloadable resume as those features are developed.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- ESLint with the Next.js Core Web Vitals and TypeScript rules
- npm for dependency management
- Vercel-compatible defaults

## Local development

Prerequisites: a currently supported Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation and production commands

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

`npm run build` creates the production Next.js build, and `npm start` serves that build locally.

## Repository structure

```text
context/                 Private-to-repository career source material
public/
  images/                Future project and site images
  resume/                Public downloadable resume
src/
  app/                   App Router layout, pages, and global styles
  components/            Future layout, UI, and section components
  data/                  Typed portfolio content collections
  lib/                   Future shared utilities
  types/                 Shared TypeScript domain types
```

Portfolio content belongs in the typed modules under `src/data/`, separate from presentation components. Shared content types live in `src/types/portfolio.ts`.

## Career context

`context/career-context.md` is version-controlled source material for AI-assisted development. Use it as factual background, but do not render it directly, assume every detail is public, copy it blindly into pages, or invent details beyond it. Ambiguous facts should be described conservatively.

## Resume

Place the public one-page PDF at:

```text
public/resume/Johnathan_Jia_Resume.pdf
```

No resume is included in the initial setup.

## Vercel deployment

Import the GitHub repository into Vercel and keep the detected Next.js framework settings. Vercel will install dependencies from `package-lock.json` and run `npm run build`.

The production metadata base defaults to `https://jjia.vercel.app`. To use a custom domain later, set `NEXT_PUBLIC_SITE_URL` in the Vercel project environment to the full canonical origin, such as `https://example.com`, and redeploy.

Never commit credentials, API keys, secrets, or `.env` files. Local Vercel state and environment files are ignored by Git.
