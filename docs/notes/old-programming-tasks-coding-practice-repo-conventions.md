# coding-practice-repo-conventions

> Conventions the user requires for every task in their coding-practice exercise repo (starter files, tests, no-assistance mode) (project)
> Пренесено от паметта на Claude на 2026-12-08.

The user's self-study repo lives directly at `C:\Users\zhele\Desktop\programming-tasks` (flattened from a nested coding-practice/ folder on 2026-11-03) (Vitest + custom PASS/FAIL reporter, Prisma 7 + Postgres, mocked LLMs). Rules for every existing and future task:

- Each task lives in its own folder `src/<cat>/taskN/` holding the spec `taskN.md` and the starter `taskN.ts(x)`. The user asked for this layout on 2026-10-29 so the requirements sit next to the code. The spec format follows [[task-spec-style]]: a header line with ID, level, file and test command, then "What you export", tables, an "Examples" section and "Rules". Tests go in `tests/<cat>/taskN.test.ts`, each task gets an npm script `test:<cat>:N`, and the task index is the root `INDEX.md`. INDEX titles and the starter header comment must match the spec's H1.
- Starter files: imports, exported contract types/errors/constants, skeletons with exact signatures, and TODOs that name spec sections (no requirement numbers). Unimplemented parts `throw` "not implemented". No hints, no business logic. Framework tasks (Next.js) get a minimal scaffold.
- No test may pass against an untouched starter. Check this by running the starters; if a test passes vacuously, strengthen it (never weaken).
- Verify tests against a private reference implementation kept only in the scratchpad, then delete it. Never put solutions in the repo.
- Server tasks (Express 001–004) get a `server.ts` next to the starter (calls `createApp()` + `listen()`, seeds sample tasks, logs unhandled errors), a `requests.http`, an npm script `dev:express:N` (tsx watch), and a "How to check your work" section in the spec. EXPRESS-005/006 have none yet.
- Tests use `tests/support/http.ts` (`expectStatus`/`expectError`): each failure names the rule checked and, for a 500, shows the error the app threw. Plain `expect` calls get a message naming the rule.
- Call it "the project", not "the repo": the user does not use git.
- No-assistance mode: no explanations, hints, reviews or help with failing tests unless explicitly asked.

**Why:** the user wants a self-study platform where the workflow is: read spec → open starter → implement → run tests → see PASS/FAIL.
**How to apply:** follow this checklist when adding or changing tasks; re-zip `coding-practice.zip` (without node_modules and src/generated) after changes.

Prisma blocks destructive commands like `db push --force-reset` when an AI agent runs them, so the test setup uses a plain `db push`.

The user wants everything in TypeScript, with no Python: they declined installing Python (2026-10-29). Fine-tuning/ML tasks must be TypeScript too (dataset prep, masking, LoRA config, provider fine-tuning APIs mocked, eval gates).

Categories and IDs as of 2026-10-30: backend (BACKEND-001..025, added 2026-10-30: small steps building one AI assistant backend; API, PGlite SQL, security, AI, RAG, jobs, production, 2 capstones; shared contracts + CHAT_SCHEMA in src/backend/shared.ts, test helpers tests/support/chat-db.ts and http.ts; BACKEND-023 is a Dockerfile task checked statically). LEARNING-PATH.md (Bulgarian, the user's recommended category order + backend track map) replaced the deleted upgrade-tasks.md. Older categories as of 2026-10-29: express (EXPRESS-001..006: 001 POST, 002 GET, 003 PATCH, 004 DELETE, all Level 1; 005 Product Catalog, 006 Team Notes Auth), postgresql-prisma (PRISMA-001..002), ai (AI-001..005), rag (RAG-001..006), langchain (LC-001..004), agents (AGENT-001..003), ai-production (AIOPS-001..005), fine-tuning (FT-001..004). The npm script prefixes are the same names, except that ai-production uses `aiops` and fine-tuning uses `ft`. pgvector tasks use PGlite (tests/support/pglite.ts), so they need no database setup. Still to do: TypeScript, Next.js, Testing and Full-Stack categories.
