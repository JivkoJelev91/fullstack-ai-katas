# A Prompt from the Server

**Task ID:** MCP-005 · **File:** `src/mcp/task5/task5.ts` · **Tests:** `npm run test:mcp:5` · **Try:** F5 or `npm run try:mcp:5`

## REQUIREMENT

An MCP prompt is a ready, tested message that the app shows as a command (like `/summarize`): the user fills in its arguments, and the server makes the message. Write `createServer()`: an MCP server with one prompt, registered as in the starter:

- name `"summarize"`, config `{ description: "Summarize a text", argsSchema: z.object({ text: z.string(), words: z.string() }) }`. Prompt arguments always come as strings, so `words` is `"5"`, not `5`.
- The function gets `{ text, words }` and returns `{ messages: [{ role: "user", content: { type: "text", text: <message> } }] }`. The message is `Summarize this in at most <words> words:`, an empty line, then `<text>`.
- A missing argument: the SDK checks your schema and throws `Error("Invalid arguments for prompt summarize: <which one>: ...")` for you.

Each example is a new server and one `request` of an MCP client: `"prompts/get"` (the message of `summarize` with this `text` and these `words`) or `"prompts/list"` (all prompts). OUTPUT is what the client gets.

## Example 1

```text
INPUT:  request = "prompts/get", text = "MCP lets any app use the same tools.", words = "5"
OUTPUT: { messages: [ { role: "user",
                        content: { type: "text", text: "Summarize this in at most 5 words:\n\nMCP lets any app use the same tools." } } ] }
```

**Explanation:** `\n\n` is the empty line between the instruction and the text.

## Example 2

```text
INPUT:  request = "prompts/get", text = "Line one\nLine two", words = "3"
OUTPUT: { messages: [ { role: "user",
                        content: { type: "text", text: "Summarize this in at most 3 words:\n\nLine one\nLine two" } } ] }
```

**Explanation:** the text goes in as it is, with its own new line.

## Example 3

```text
INPUT:  request = "prompts/get", text = "MCP lets any app use the same tools."
OUTPUT: throws Error("Invalid arguments for prompt summarize: words: Invalid input: expected string, received undefined")
```

**Explanation:** `words` is missing, and the schema says it is a string.

## Example 4

```text
INPUT:  request = "prompts/list"
OUTPUT: { prompts: [ { name: "summarize", description: "Summarize a text",
                       arguments: [ { name: "text", required: true }, { name: "words", required: true } ] } ] }
```

**Explanation:** this is what the app shows in its list of commands; the SDK makes it from your config.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:mcp:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:mcp:5 2`.
