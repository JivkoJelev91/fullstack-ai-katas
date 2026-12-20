# Remember Every Conversation

**Task ID:** LC-004 · **File:** `src/langchain/task4/task4.ts` · **Tests:** `npm run test:langchain:4`

## REQUIREMENT

A graph can remember: each conversation has its own `thread_id`, and new messages are added to the old ones. Write `buildGraph()`: the state `Annotation.Root({ messages: Annotation<string[]>({ reducer, default }) })` with a reducer that adds the new messages to the old; one node `answer` that adds `I have <count> messages` (count = messages before it); `.compile({ checkpointer: new MemorySaver() })`.

## Example 1

```text
INPUT:  thread "ann": { messages: ["Hi"] }
OUTPUT: messages = ["Hi", "I have 1 messages"]
```

## Example 2

```text
INPUT:  then thread "ann": { messages: ["Bye"] }
OUTPUT: messages = ["Hi", "I have 1 messages", "Bye", "I have 3 messages"]
```

**Explanation:** the same thread remembers the first two.

## Example 3

```text
INPUT:  then thread "bob": { messages: ["Hi"] }
OUTPUT: messages = ["Hi", "I have 1 messages"]
```

**Explanation:** another thread starts empty.
