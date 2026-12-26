# Give Work to Subagents

**Task ID:** AGENT-007 · **File:** `src/agents/task7/task7.ts` · **Tests:** `npm run test:agents:7` · **Try:** F5 or `npm run try:agents:7` · **Real model:** `npm run try:agents:7 1 real`

## REQUIREMENT

One agent that does everything fills its context with details: 50 flights, 40 hotels, and it starts mixing them up. So a **main agent** gives each task to a helper, a **subagent**. The subagent sees only its own task and returns only a short answer. The main agent sees only the short answers.

Write `delegate(question, tasks, llm)`:

1. For every task ask the model with a **new** messages array that has only one message: `{ role: "user", content: task }`. This is the subagent.
2. Collect one report for every task, in the order of `tasks`: `{ task, answer }`. If the model throws for a task, its answer is `"failed: <the error's message>"` and the other tasks still get their answers.
3. Ask the model once more, again with one message: `{ role: "user", content: mainPrompt(question, reports) }`. This is the main agent. Return its text.

The subagents don't wait for each other's answers, so you may ask them one by one or all at once.

## What you get

- `question`: what the user wants.
- `tasks`: the parts of the work, one for each subagent.
- `llm`: the model. The main agent and the subagents use the same one; only the messages are different.

Ready in the starter:

- `await ask(llm, messages)`: sends the messages to the model and gives its text, or throws.
- `mainPrompt(question, reports)`: the text for the main agent, with the question and all reports.

The fake `llm` of the examples answers only when it gets exactly the right messages. For any others it answers `"the model got: <what it got>"`.

## Example 1

```text
INPUT:  question = "Plan a weekend in Rome"
        tasks    = ["Find a flight", "Find a hotel"]
        llm      = answers the subagents "Friday 18:00, 90 euro" and "Hotel Roma, 80 euro"
                   answers the main agent "Fly on Friday and stay at Hotel Roma."
OUTPUT: "Fly on Friday and stay at Hotel Roma."
```

**Explanation:** the model is asked 3 times: two subagents, then the main agent. The main agent gets this text:

```text
Plan a weekend in Rome

Find a flight: Friday 18:00, 90 euro
Find a hotel: Hotel Roma, 80 euro
```

## Example 2

```text
INPUT:  question = "Plan a weekend in Rome"
        tasks    = ["Find a hotel"]
        llm      = answers the subagent "Hotel Roma, 80 euro"
                   answers the main agent "Stay at Hotel Roma."
OUTPUT: "Stay at Hotel Roma."
```

**Explanation:** one task, one subagent. The main agent is still asked at the end.

## Example 3

```text
INPUT:  question = "Plan a weekend in Rome"
        tasks    = ["Find a flight", "Find a museum", "Find a hotel"]
        llm      = answers "Friday 18:00, 90 euro", throws Error("no internet") for the museum, answers "Hotel Roma, 80 euro"
                   answers the main agent "Fly on Friday, stay at Hotel Roma. I found no museum."
OUTPUT: "Fly on Friday, stay at Hotel Roma. I found no museum."
```

**Explanation:** the museum's report is `"failed: no internet"`. The hotel is still searched, and the main agent can say what is missing.

## Example 4

```text
INPUT:  question = "Plan a weekend in Rome"
        tasks    = ["Find a slow train", "Find a hotel"]
        llm      = answers "Train at 9:00" (after 50 ms) and "Hotel Roma, 80 euro" (at once)
                   answers the main agent "Take the train at 9:00 and stay at Hotel Roma."
OUTPUT: "Take the train at 9:00 and stay at Hotel Roma."
```

**Explanation:** the hotel may be ready first, but the reports are in the order of `tasks`: the train, then the hotel.

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:agents:7` (or open `task7.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:agents:7 2`.

Log `mainPrompt(question, reports)` before the last call: in Example 1 it must be the text shown there.

**With a real model:** add `real` at the end: `npm run try:agents:7 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
