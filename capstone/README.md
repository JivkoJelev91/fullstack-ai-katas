# Document assistant: the starting point

A working app with almost nothing in it: React, Express, Postgres with Prisma, and a place for the model. You build the rest, step by step, with [PLAN.md](PLAN.md).

## Start

Node 22.12 or newer. There is no database to install and no key to get.

```bash
npm install
npm run dev
```

Open http://localhost:5173. Ctrl+C stops everything.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | The database, the server and the screen |
| `npm run ask -- "Hello"` | Asks the model from `.env`, without the app |
| `npm test` | The tests, with their own empty database |
| `npm run typecheck` | Checks the types |
| `npm run db:change` | After a change in `prisma/schema.prisma`, while `npm run dev` is running |
| `npm run db:look` | Shows the tables in the browser, while `npm run dev` is running |
| `npm run build`, `npm start` | The app as it runs online: one server for the screen and the API |

## Where things are

```text
web/       the screen; api.ts is the only file that talks to the server
server/    app.ts puts the parts together, conversations.ts is one finished part
server/ai  the model and the embedder, chosen by .env (fake without a key)
prisma/    the tables and their changes
```

The local database is a real Postgres that runs inside Node (PGlite). Its data is in `.data/`; delete the folder, while the app is stopped, to start clean.
