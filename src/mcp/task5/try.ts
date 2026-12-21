// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:mcp:5   Example 2: npm run try:mcp:5 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer } from "./task5";

const client = () => connect(createServer());

await tryExample(1, {
  1: async () => (await client()).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } }),
  2: async () => (await client()).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools." } }),
});
