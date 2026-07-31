# Johnathan Jia — Portfolio

Professional portfolio for Johnathan Jia, an AI engineer, ML researcher, and computational scientist. The site presents selected model-development, research-engineering, scientific-computing, and production AI work.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Static, server-rendered portfolio routes
- Vercel deployment

## Local development

Use Node.js 24.x (also specified in `.nvmrc` and `package.json`) and npm.

```bash
nvm use
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

## Content and routes

Public portfolio content is stored as typed data under `src/data/`. Shared content types live in `src/types/portfolio.ts`; presentation components do not import from `context/`.

```text
src/app/                  App Router pages, metadata, sitemap, and robots
src/components/layout/    Site chrome and case-study layout
src/components/ui/        Reusable project, metric, link, and publication UI
src/data/                 Typed projects, publications, experience, and skills
src/lib/                  Site-wide configuration
src/types/                Shared portfolio types
public/resume/            Public resume PDF
context/                  Private development source material (never imported at runtime)
```

Primary routes are `/`, `/work`, `/research`, and `/about`. Major work and research entries have statically generated detail pages.

## Resume and canonical URL

The public resume is served from:

```text
/resume/Johnathan_Jia_Resume.pdf
```

The canonical origin defaults to `https://jjia.vercel.app`. To use a custom domain later, set `NEXT_PUBLIC_SITE_URL` to the full origin in Vercel and redeploy.
