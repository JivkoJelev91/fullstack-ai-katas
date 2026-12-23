# Shop Assistant

The support assistant of **Bolt Shop**, a small online shop. It answers customers' questions from the help articles, looks up and changes orders with tools, and sorts incoming support tickets into categories.

This is the code base for the tickets of the stage "Истинска работа" (WORK-001 … WORK-007). Read this page first, like on your first day in a new team. You will not need every file for every ticket.

## How a question flows

```
customer question
   │
   ├─ assistant.ts   answerQuestion()   ── a question about the shop's rules
   │     chunker.ts     splits every help article into chunks
   │     retriever.ts   finds the chunks closest to the question
   │     prompts.ts     the system prompt, with the chunks as sources
   │     llm-client.ts  calls the model (retries, fallback)
   │
   ├─ agent.ts       runAgent()         ── a question about the customer's own orders
   │     tools.ts       getOrder, refundOrder (dangerous: needs approval)
   │     history.ts     the chat history sent with every request
   │
   └─ classifier.ts  classify()         ── a new support ticket → billing, shipping, returns or other
```

## Files

| File | What is in it |
| --- | --- |
| `data.ts` | the help articles and the example orders |
| `chunker.ts` | `splitIntoChunks(article)`: an article → chunks for the search |
| `retriever.ts` | `search(question, chunks, k)`: the `k` chunks with the most words in common with the question |
| `prompts.ts` | the system prompts |
| `assistant.ts` | `answerQuestion(question, llm)`: search + model, returns the answer and its sources |
| `history.ts` | `buildMessages(system, history, question)`: the messages of one request |
| `llm-client.ts` | `completeReliably(llm, request, options)`: one model call with retries and a backup model |
| `classifier.ts` | `classify(llm, ticket)` and `parseCategory(text)` |
| `tools.ts` | `createTools(orders)`: the tools of the agent |
| `agent.ts` | `runAgent(...)`: the agent loop; a dangerous tool runs only after `approve` says yes |
| `model-choice.ts` | `pickModel(results, needs)`: the model for the classifier (WORK-007) |
| `evals/` | recorded data for the evals |
| `../examples.ts` | the fake models of the examples in the tickets; you don't change it |

## Rules of the team

- The model is never the security boundary: every tool checks **who** is asking (`session.customerId`).
- A change that touches the model's answers comes with numbers: an eval or a log, before and after.
- Every bug fix comes with a test that fails without the fix.
