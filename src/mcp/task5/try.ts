// Runs your server with one example from task5.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:5   Example 2: npm run try:mcp:5 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer } from "./task5";

const client = () => connect(createServer());
const show = async (got: Promise<unknown>) => { await got; };

await tryExample(1, {
  1: async () => show((await client()).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } })),
  2: async () => show((await client()).getPrompt({ name: "summarize", arguments: { text: "Line one\nLine two", words: "3" } })),
  3: async () => show((await client()).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools." } })),
  4: async () => show((await client()).listPrompts()),
});
