# Route to the Right Agent

**Task ID:** AGENT-004 · **File:** `src/agents/task4/task4.ts` · **Tests:** `npm run test:agents:4` · **Try:** F5 or `npm run try:agents:4` · **Real model:** `npm run try:agents:4 1 real`

## REQUIREMENT

A cheap router model reads the question and names one specialist agent; only that agent answers. Write `route(question, agents, llm)`:

1. Call `llm.complete` once with `model: "claude-haiku-5-5"`, `maxTokens: 20` and two messages: `{ role: "system", content: routerPrompt(agents) }`, then `{ role: "user", content: question }`. `routerPrompt` is ready in the starter: it lists the agents and asks for one name.
2. Take the model's text, `trim()` it and make it lower case. The chosen agent is the one whose `name` is exactly this text.
3. No agent has this name, or `llm.complete` throws → choose the first agent of `agents` (don't throw).
4. Call `await agent.answer(question)` of the chosen agent only, once, and return `{ agent: <its name>, answer }`.

The agents of the examples: `general` ("Anything else"), `billing` ("Invoices and payments"), `tech` ("Bugs and errors"); each answers `"<name>: <question>"`. The `llm` answers its text only to the right request (step 1); to any other request it answers `"the model got: <what it got>"`, which is no agent's name, so you get `general`.

## Example 1

```text
INPUT:  question = "Where is my invoice?"
        agents   = [general, billing, tech]
        llm      = answers "billing"
OUTPUT: { agent: "billing", answer: "billing: Where is my invoice?" }
```

**Explanation:** the router names `billing`, so only `billing` answers.

## Example 2

```text
INPUT:  question = "The app crashes", agents = [general, billing, tech], llm = answers " Tech\n"
OUTPUT: { agent: "tech", answer: "tech: The app crashes" }
```

**Explanation:** after `trim()` and lower case, `" Tech\n"` is `"tech"`.

## Example 3

```text
INPUT:  question = "Do you sell gifts?", agents = [general, billing, tech], llm = answers "sales"
OUTPUT: { agent: "general", answer: "general: Do you sell gifts?" }
```

**Explanation:** there is no agent `sales`, so the first agent.

## Example 4

```text
INPUT:  question = "Hello", agents = [general, billing, tech], llm = throws Error("down")
OUTPUT: { agent: "general", answer: "general: Hello" }
```

**Explanation:** the router is down, so the first agent; `route` doesn't throw.

## Example 5

```text
INPUT:  question = "Pay", agents = [general, billing, tech], llm = answers "bill"
OUTPUT: { agent: "general", answer: "general: Pay" }
```

**Explanation:** "bill" is only a part of "billing", not exactly a name.

## Example 6

```text
INPUT:  question = "?", agents = [tech, billing, general], llm = answers "nobody"
OUTPUT: { agent: "tech", answer: "tech: ?" }
```

**Explanation:** "the first agent" is the first of the list, whatever its name: here `tech`.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:agents:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:4 2`.

**With a real model:** add `real` at the end: `npm run try:agents:4 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
