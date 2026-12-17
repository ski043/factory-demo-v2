# Ideas board

A small Next.js app where a team posts ideas and votes on what to build next. It is the demo repository for [Marshal Factory V2](https://github.com/ski043/marshal-factory-v2).

## Run it

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```sh
npm run typecheck
npm test
npm run build
```

CI runs the same three in the `check` job, and `main` requires it to pass.

## What's inside

- `src/app/page.tsx`: the board, sorted by votes.
- `src/app/actions.ts`: server actions to post an idea and upvote one.
- `src/app/api/ideas/route.ts`: `GET /api/ideas` returns every idea as JSON.
- `src/lib/ideas.ts`: the idea store and its rules. Ideas live in memory, so a restart resets the board to its seed data.
