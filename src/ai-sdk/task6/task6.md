# What the Agent Did

**Task ID:** SDK-006 · **Level:** 1 · **File:** `src/ai-sdk/task6/task6.ts` · **Tests:** `npm run test:sdk:6`

In SDK-003 you returned only the final text. In a real app you also want to know **what happened on the way**: how many steps it took, which tools ran, and how many tokens all the steps used together. That is what you log, show in a trace, and bill.

The tool `getOrder` is already written in the starter. You call `generateText` and read the result.

## Explanation

The result of `generateText` has more than `text`:

| Field | What it is |
| --- | --- |
| `result.steps` | a list with one entry for every call to the model |
| `step.toolCalls` | the tools the model asked for in that step; every one has `toolName` |
| `result.usage` | the tokens of the **last** step only |
| `result.totalUsage` | the tokens of **all** steps together; `totalTokens` is input + output |

## askWithReport(question, model, findOrder)

**REQUIREMENT:** Call `generateText` with the question as `prompt`, the tool `getOrder` from the starter and at most 5 steps (`stopWhen: isStepCount(5)`). Return:

- `text`: the final text
- `steps`: how many steps there were
- `toolsUsed`: the `toolName` of every tool call of every step, in order (the same tool twice → twice in the list)
- `totalTokens`: `totalTokens` of all steps together

**INPUT:** question `"Where is order A1?"`. Every step of the fake model uses 15 tokens.

| Step | The model answers |
| --- | --- |
| 1 | call `getOrder` with `{ "orderId": "A1" }` |
| 2 | `"It is shipped."` |

**OUTPUT:**

```
{ text: "It is shipped.", steps: 2, toolsUsed: ["getOrder"], totalTokens: 30 }
```

**Calls:** `askWithReport` is called **once**, and it calls `generateText` **once**. Inside it the SDK calls the model **2 times** (2 steps × 15 tokens = 30).

The model answers at once → `{ text, steps: 1, toolsUsed: [], totalTokens: 15 }`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:sdk:6`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:sdk:6`, your logs are under every test, in the lines that start with `LOG:`.
