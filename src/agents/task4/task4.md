# Route to the Right Agent

**Task ID:** AGENT-004 · **File:** `src/agents/task4/task4.ts` · **Tests:** `npm run test:agents:4`

## REQUIREMENT

A cheap router model reads the question and names one specialist agent. Write `route(question, agents, llm)`: call `llm.complete` once with `model: "claude-haiku-5-5"`, `maxTokens: 20`, the system message `routerPrompt(agents)` (in the starter) and the user message `question`. Trim the text and make it lower case; the agent with exactly this `name` is chosen. No such agent, or `llm.complete` throws → the first agent (don't throw). Call `answer(question)` only on the chosen agent, once, and return `{ agent: <name>, answer }`.

The agents in every example are `general`, `billing`, `tech`; each answers `"<name>: <question>"`.

## Example 1

```text
INPUT:  question = "Where is my invoice?", the router answers "billing"
OUTPUT: { agent: "billing", answer: "billing: Where is my invoice?" }
```

## Example 2

```text
INPUT:  question = "The app crashes", the router answers " Tech\n"
OUTPUT: { agent: "tech", answer: "tech: The app crashes" }
```

**Explanation:** after `trim` and lower case it is `tech`.

## Example 3

```text
INPUT:  question = "Do you sell gifts?", the router answers "sales"
OUTPUT: { agent: "general", answer: "general: Do you sell gifts?" }
```

**Explanation:** there is no `sales`, so the first agent.

## Example 4

```text
INPUT:  question = "Hello", the router throws Error("down")
OUTPUT: { agent: "general", answer: "general: Hello" }
```
