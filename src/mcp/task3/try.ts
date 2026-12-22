// Runs your function once, with the example from task3.md. Only your console.log is shown.
// Run it: F5 in task3.ts, or npm run try:mcp:3   (change the data below to try other cases)
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { connect } from "../../../tests/support/mcp";
import { fakeToolModel, tryIt } from "../../ai-basics/try-helpers";
import { runAgent } from "./task3";

const server = new McpServer({ name: "math", version: "1.0.0" });
server.registerTool(
  "add",
  { description: "Add two numbers", inputSchema: z.object({ a: z.number(), b: z.number() }) },
  async ({ a, b }) => ({ content: [{ type: "text", text: String(a + b) }] }),
);

// The model asks for add(2, 3), then answers.
const model = fakeToolModel({ content: "", toolCalls: [{ id: "call_1", name: "add", arguments: '{"a":2,"b":3}' }] }, { content: "It is 5." });
await tryIt(async () => runAgent("2 + 3?", model, await connect(server)));
