# Remember Every Conversation

**Task ID:** LC-004 · **File:** `src/langchain/task4/task4.ts` · **Tests:** `npm run test:langchain:4` · **Try:** F5 or `npm run try:langchain:4`

## REQUIREMENT

A chat must remember what was said before. In LangGraph a **checkpointer** saves the state after every run. Each conversation has a name, its `thread_id`: a new call with the same `thread_id` continues from the saved state, and another `thread_id` starts empty.

The state is ready: `messages` is a list of texts, and new messages are added after the old ones. Write `buildGraph()`: return a ready graph that remembers, with one node:

- `answer` adds one message: `I have <N> messages`, where N is how many messages are in the state when the node starts. The word is always `messages`, also for 1.
- The graph starts with `answer` and then ends.

Each example makes one graph and calls it a few times. OUTPUT is the list of messages after every call, in order.

## Example 1

```text
INPUT:  calls = invoke({ messages: ["Hi"] }) in thread "ann",
                invoke({ messages: ["Bye"] }) in thread "ann",
                invoke({ messages: ["Hello"] }) in thread "bob"
OUTPUT: [
          ["Hi", "I have 1 messages"],
          ["Hi", "I have 1 messages", "Bye", "I have 3 messages"],
          ["Hello", "I have 1 messages"],
        ]
```

**Explanation:** the second call is in the same thread, so the graph remembers the first two messages. Bob's thread is new, so it starts empty.

## Example 2

```text
INPUT:  calls = invoke({ messages: ["Hi", "Are you there?"] }) in thread "shop",
                invoke({ messages: ["Thanks"] }) in thread "shop"
OUTPUT: [
          ["Hi", "Are you there?", "I have 2 messages"],
          ["Hi", "Are you there?", "I have 2 messages", "Thanks", "I have 4 messages"],
        ]
```

**Explanation:** one call can bring two messages, but `answer` runs once.

## Example 3

```text
INPUT:  calls = invoke({ messages: ["One"] }) in thread "ann",
                invoke({ messages: ["Two"] }) in thread "bob",
                invoke({ messages: ["Three"] }) in thread "ann"
OUTPUT: [
          ["One", "I have 1 messages"],
          ["Two", "I have 1 messages"],
          ["One", "I have 1 messages", "Three", "I have 3 messages"],
        ]
```

**Explanation:** Bob writes between Ann's messages, but Ann's thread doesn't have his.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:langchain:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:4 2`.
