# AGENTS.md

A Next.js 16 app (App Router, React 19, TypeScript) for posting and voting on ideas.

## Commands

Run all three before you call a change done. CI runs them in the `check` job.

```sh
npm run typecheck
npm test        # vitest, tests live next to the code as *.test.ts
npm run build
```

## Where things live

- Domain logic and validation go in `src/lib/`, with a test next to them.
- Pages and server actions go in `src/app/`. Keep them thin: they call `src/lib/`.
- `GET /api/ideas` is a public JSON API. Other tools read it, so treat its shape as a contract.

## Rules

- Pin dependencies to exact versions.
- Keep the UI plain CSS in `src/app/globals.css`. No CSS framework.
