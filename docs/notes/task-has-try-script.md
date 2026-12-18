# task-has-try-script

> Every task has a way to run the user's function without the tests, to see their console.log and the result (feedback, 2026-12-18)

Every task folder has `try.ts`: it imports the task's function, calls it with the INPUT from the .md, and prints `OUTPUT:` and `EXPECTED:`. `package.json` has `try:<category>:N` = `tsx src/<category>/taskN/try.ts`. Every .md ends with a "## See your logs" section: put console.log anywhere, run `npm run try:<category>:N`, it prints your logs, OUTPUT and EXPECTED; with `test:<category>:N` the logs are the `LOG:` lines. Shared helpers (tryIt, fakeLLM, fakeToolModel) are in `src/ai-basics/try-helpers.ts`.

**Why:** on 2026-12-18 (BASIC-002) the user could not debug: the test output mixed their logs with test details, and they asked, angry, to see only their logs, "for yet another task".
**Status (2026-12-18):** done for ai-basics 1–28 and for every task added on 2026-12-18 (BACKEND-028/029, AGENT-005/006, SDK-005–007, MCP-004–006, LC-008/009, FT-005/006); older tasks of the other stages don't have it yet. Outside ai-basics the script is `try:<prefix>:N` with the prefix of `test:` (backend, agents, sdk, mcp, langchain, ft).
**How to apply:** create `try.ts` and the command with every new task, and add them to existing tasks before the user reaches them. Async tasks with a model get a small fake model in `try.ts` that returns the example's answer.
