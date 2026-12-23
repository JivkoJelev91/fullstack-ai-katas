# Route to the Right Agent

**Task ID:** AGENT-004 · **File:** `src/agents/task4/task4.ts` · **Tests:** `npm run test:agents:4` · **Try:** F5 or `npm run try:agents:4` · **Real model:** `npm run try:agents:4 1 real`

## REQUIREMENT

A cheap router model reads the question and names one specialist agent. Write `route(question, agents, llm)`: call `llm.complete` once with `model: "claude-haiku-5-5"`, `maxTokens: 20`, the system message `routerPrompt(agents)` (in the starter) and the user message `question`. Trim the text and make it lower case; the agent with exactly this `name` is chosen. No such agent, or `llm.complete` throws → the first agent (don't throw). Call `answer(question)` only on the chosen agent, once, and return `{ agent: <name>, answer }`.

## Example 1

```text
INPUT:  question = "Where is my invoice?"
        agents   = general, billing, tech (each answers "<name>: <question>")
        llm      = answers "billing"
OUTPUT: { agent: "billing", answer: "billing: Where is my invoice?" }
```

## Example 2

```text
INPUT:  question = "The app crashes", agents = same as Example 1, llm = answers " Tech\n"
OUTPUT: { agent: "tech", answer: "tech: The app crashes" }
```

**Explanation:** after `trim` and lower case it is `tech`.

## Example 3

```text
INPUT:  question = "Do you sell gifts?", agents = same as Example 1, llm = answers "sales"
OUTPUT: { agent: "general", answer: "general: Do you sell gifts?" }
```

**Explanation:** there is no `sales`, so the first agent.

## Example 4

```text
INPUT:  question = "Hello", agents = same as Example 1, llm = throws Error("down")
OUTPUT: { agent: "general", answer: "general: Hello" }
```

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:agents:4` (or open `task4.ts` and press **F5**). It calls `route` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:agents:4 2`.

**With a real model:** add `real` at the end: `npm run try:agents:4 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
