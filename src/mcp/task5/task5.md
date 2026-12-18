# A Prompt from the Server

**Task ID:** MCP-005 · **Level:** 1 · **File:** `src/mcp/task5/task5.ts` · **Tests:** `npm run test:mcp:5`

An MCP server can give three things: **tools** (the model does something), **resources** (data to read) and **prompts**. A prompt is a ready message that the team behind the server wrote and tested. The app shows it to the user, for example as a `/summarize` command, asks for its arguments and sends the filled message to the model. Every app that connects to the server gets the same good prompt.

## Explanation

`server.registerPrompt(name, config, fill)`:

- `config.description` says what it does. `config.argsSchema` is a Zod object with the arguments. Prompt arguments are always **strings**, also a number like `"20"`.
- `fill(args)` returns `{ messages: [ ... ] }`. One message is `{ role: "user", content: { type: "text", text } }`.

The client calls `listPrompts()` to see the prompts and `getPrompt({ name, arguments })` to get the messages. A missing argument is an error: the SDK checks it with your schema.

## createServer()

**REQUIREMENT:** Return an MCP server with one prompt named `summarize`, with the description `Summarize a text` and two string arguments, `text` and `words`. It returns one user message with this text:

```
Summarize this in at most <words> words:

<text>
```

(The first line, then an empty line, then the text.)

**INPUT:** `getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } })`

**OUTPUT:**

```
messages: [ { role: "user",
              content: { type: "text", text: "Summarize this in at most 5 words:\n\nMCP lets any app use the same tools." } } ]
```

Without `words` → `getPrompt` fails.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:mcp:5`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:mcp:5`, your logs are under every test, in the lines that start with `LOG:`.
