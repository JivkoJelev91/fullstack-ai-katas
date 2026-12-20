# task-has-try-script

> Every task has a way to run the user's function without the tests, to see their console.log and the result (feedback, 2026-12-18)

Every task folder has `try.ts`: it imports the task's function, calls it with the INPUT from the .md, and prints `OUTPUT:` and `EXPECTED:`. `package.json` has `try:<category>:N` = `tsx src/<category>/taskN/try.ts`. Every .md ends with a "## See your logs" section: put console.log anywhere, run `npm run try:<category>:N`, it prints your logs, OUTPUT and EXPECTED; with `test:<category>:N` the logs are the `LOG:` lines. Shared helpers (tryIt, fakeLLM, fakeToolModel) are in `src/ai-basics/try-helpers.ts`.

**Why:** on 2026-12-18 (BASIC-002) the user could not debug: the test output mixed their logs with test details, and they asked, angry, to see only their logs, "for yet another task".
**Status (2026-12-18):** done for ai-basics 1–28 and for every task added on 2026-12-18 (BACKEND-028/029, AGENT-005/006, SDK-005–007, MCP-004–006, LC-008/009, FT-005/006); older tasks of the other stages don't have it yet. 2026-12-20: added for ai 1–6 (`try:ai:N`) after the user found AI-003 without a log command; about 80 older tasks (express, interview, rag, langchain, mcp, fine-tuning, ai-production, most of backend...) still have no try.ts. Outside ai-basics the script is `try:<prefix>:N` with the prefix of `test:` (backend, agents, sdk, mcp, langchain, ft).
**How to apply:** create `try.ts` and the command with every new task, and add them to existing tasks before the user reaches them. Async tasks with a model get a small fake model in `try.ts` that returns the example's answer.

**Only the user's console.log, nothing else** (user, 2026-12-20, asked many times): `npm run try:...` prints only the user's own logs. `tryIt` prints no OUTPUT/EXPECTED and no errors, the fake models print nothing, `.npmrc` has `loglevel=silent` (no npm header), and `try.ts` runs only Example 1, so each log appears once. Every task .md keeps the short "## See your logs" section.

**F5 in VS Code runs try.ts** (2026-12-20): pressing Run/F5 on `taskN.ts` ran only that file, where the function is defined and never called, so no log ever appeared (the user lost about 2 hours on this in two sessions). `.vscode/launch.json` now runs `${fileDirname}/try.ts` with `node --import tsx` in the terminal. Tell the user: open the task file, press F5.

**NEVER remove the log command from a task .md** (user, 2026-12-20, angry): while shortening BACKEND-012 the header became `**Try:** F5` and the whole "## See your logs" section was deleted, so the user could not find how to log, after asking many times. Every task .md always keeps both: the header `**Try:** F5 or \`npm run try:<category>:N\`` and the "## See your logs" section with the `npm run try:<category>:N` command. When rewriting or shortening a task, check both are still there before saving.
