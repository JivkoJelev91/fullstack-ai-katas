# What the Model Learns

**Task ID:** FT-003 · **Level:** 1 · **File:** `src/fine-tuning/task3/task3.ts` · **Tests:** `npm run test:ft:3`

In training, the model must learn to write the **answers**, not the questions. A label `-100` means "don't learn this".

## makeLabels(tokens)

**REQUIREMENT:** Return one label for every token. For a token of the `assistant` it is the token's `id`. For all others it is `-100`.

**INPUT:**

```ts
[ { id: 11, role: "user" }, { id: 12, role: "user" }, { id: 13, role: "assistant" } ]
```

**OUTPUT:** `[-100, -100, 13]`
