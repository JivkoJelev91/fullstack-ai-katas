// Runs your function with the example from task5.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:mcp:5   (change the data below to try other cases)
import { connect } from "../../../tests/support/mcp";
import { tryIt } from "../../ai-basics/try-helpers";
import { createServer } from "./task5";

await tryIt(
  async () => (await (await connect(createServer())).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } })).messages,
  [{ role: "user", content: { type: "text", text: "Summarize this in at most 5 words:\n\nMCP lets any app use the same tools." } }],
);
