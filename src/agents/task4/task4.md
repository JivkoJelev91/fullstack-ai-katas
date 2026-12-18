# Route to the Right Agent

**Task ID:** AGENT-004 · **Level:** 1 · **File:** `src/agents/task4/task4.ts` · **Tests:** `npm run test:agents:4`

One agent for everything gets a long prompt and many tools, and it starts to mix them up. Teams split the work: a small, cheap **router** reads the question and sends it to one specialist agent.

## Explanation

Each specialist has its own prompt and its own tools: `billing` knows invoices, `tech` knows the product. The router does not answer. It only says one name. The prompt for it is already written in `routerPrompt(agents)`.

A model does not always answer the way you asked. It can write `" Billing\n"` instead of `billing`, or a name that does not exist. And the router model can be down. In all these cases the user must still get an answer, so the **first agent in the list** is the default (usually a general one). This is a fallback, like in AI-005.

The router is a normal model call through `LLMClient`, the same as in AI-005.

## route(question, agents, llm)

**REQUIREMENT:**

1. Call `llm.complete` once with `model: "claude-haiku-5-5"`, `maxTokens: 20` and two messages: the system message `routerPrompt(agents)`, then the user message with the question.
2. Take the model's text, trim it and make it lower case. The chosen agent is the one with exactly this `name`.
3. If no agent has this name, choose the first agent.
4. If `llm.complete` throws, choose the first agent. Don't throw.
5. Call `answer(question)` only on the chosen agent, once.
6. Return `{ agent: <its name>, answer: <what it returned> }`.

The agents are `general`, `billing` and `tech`. Each one answers with its name and the question, for example `"billing: Where is my invoice?"`.

| INPUT: the question | The router model answers | OUTPUT |
| --- | --- | --- |
| `"Where is my invoice?"` | `"billing"` | `{ agent: "billing", answer: "billing: Where is my invoice?" }` |
| `"The app crashes"` | `" Tech\n"` | `{ agent: "tech", answer: "tech: The app crashes" }` |
| `"Do you sell gifts?"` | `"sales"` | `{ agent: "general", answer: "general: Do you sell gifts?" }` |
| `"Hello"` | throws `Error("down")` | `{ agent: "general", answer: "general: Hello" }` |

## How to check your work

Run `npm run test:agents:4`.
