# Remember Every Conversation

**Task ID:** LC-004 · **Level:** 2 · **File:** `src/langchain/task4/task4.ts` · **Tests:** `npm run test:langchain:4`

A graph can remember. Every conversation has its own `thread_id`, and the new messages are added to the old ones.

## Explanation

Normally a new value replaces the old one in the state. A **reducer** changes this: it gets the old and the new value, and returns what to keep.

| What | What it does |
| --- | --- |
| `Annotation.Root({ ... })` | the state, with its fields |
| `Annotation<type>({ reducer, default })` | a field with a reducer. `default` is a function that returns the first value |
| `.compile({ checkpointer })` | the graph remembers. `new MemorySaver()` remembers in memory |

## buildGraph()

**REQUIREMENT:** Return a graph that remembers `messages`. It has one node, `answer`, which adds the message `I have <count> messages`. The count is how many messages there are before it.

| INPUT, one after the other | OUTPUT: `messages` |
| --- | --- |
| thread `ann`: `["Hi"]` | `["Hi", "I have 1 messages"]` |
| thread `ann`: `["Bye"]` | `["Hi", "I have 1 messages", "Bye", "I have 3 messages"]` |
| thread `bob`: `["Hi"]` | `["Hi", "I have 1 messages"]` |
