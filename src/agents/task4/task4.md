# Route to the Right Agent

**Task ID:** AGENT-004 · **File:** `src/agents/task4/task4.ts` · **Tests:** `npm run test:agents:4` · **Try:** F5 or `npm run try:agents:4` · **Real model:** `npm run try:agents:4 1 real`

## REQUIREMENT

One agent for everything mixes up its tools. So a cheap model, the **router**, reads the question and writes the name of one specialist, and only this agent answers. Write `route(question, agents, llm)`:

- Ask the router. The chosen agent is the one whose `name` is **exactly** what the router wrote, without the spaces around it and in lower case.
- The router can be wrong or down. No agent has this name, or `askRouter` throws → choose the first agent of `agents`.
- Return `{ agent: <the name of the chosen agent>, answer: <its answer> }`. Only the chosen agent is asked.

## What you get

- `question`: what the user wrote.
- `agents`: the specialists. Each one has `name`, `description` and `answer(question)`. The names are in lower case.
- `llm`: the model. You don't use `complete` yourself: `askRouter` calls it for you.

Ready in the starter: `await askRouter(question, agents, llm)` gives the text that the router wrote, or throws.

In the examples every agent answers `"<name>: <question>"`.

## Example 1

```text
THE MODEL answers: "billing"

INPUT:  question = "Where is my invoice?"
        agents   = [ { name: "general", description: "Anything else" },
                     { name: "billing", description: "Invoices and payments" },
                     { name: "tech", description: "Bugs and errors" } ]
OUTPUT: { agent: "billing", answer: "billing: Where is my invoice?" }
```

**Explanation:** the router names `billing`, so only `billing` answers.

## Example 2

```text
THE MODEL answers: " Tech\n"

INPUT:  question = "The app crashes"
        agents   = [ { name: "general", description: "Anything else" },
                     { name: "billing", description: "Invoices and payments" },
                     { name: "tech", description: "Bugs and errors" } ]
OUTPUT: { agent: "tech", answer: "tech: The app crashes" }
```

**Explanation:** after `trim()` and lower case, `" Tech\n"` is `"tech"`.

## Example 3

```text
THE MODEL answers: "sales"

INPUT:  question = "Do you sell gifts?"
        agents   = [ { name: "general", description: "Anything else" },
                     { name: "billing", description: "Invoices and payments" },
                     { name: "tech", description: "Bugs and errors" } ]
OUTPUT: { agent: "general", answer: "general: Do you sell gifts?" }
```

**Explanation:** there is no agent `sales`, so the first agent.

## Example 4

```text
THE MODEL throws: Error("down")

INPUT:  question = "Hello"
        agents   = [ { name: "general", description: "Anything else" },
                     { name: "billing", description: "Invoices and payments" },
                     { name: "tech", description: "Bugs and errors" } ]
OUTPUT: { agent: "general", answer: "general: Hello" }
```

**Explanation:** the router is down, so the first agent; `route` doesn't throw.

## Example 5

```text
THE MODEL answers: "bill"

INPUT:  question = "Pay"
        agents   = [ { name: "general", description: "Anything else" },
                     { name: "billing", description: "Invoices and payments" },
                     { name: "tech", description: "Bugs and errors" } ]
OUTPUT: { agent: "general", answer: "general: Pay" }
```

**Explanation:** "bill" is only a part of "billing", not exactly a name.

## Example 6

```text
THE MODEL answers: "nobody"

INPUT:  question = "?"
        agents   = [ { name: "tech", description: "Bugs and errors" },
                     { name: "billing", description: "Invoices and payments" },
                     { name: "general", description: "Anything else" } ]
OUTPUT: { agent: "tech", answer: "tech: ?" }
```

**Explanation:** "the first agent" is the first of the list, whatever its name: here `tech`.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:agents:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:4 2`.

**With a real model:** add `real` at the end: `npm run try:agents:4 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
