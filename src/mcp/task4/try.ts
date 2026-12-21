// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:mcp:4   Example 2: npm run try:mcp:4 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer } from "./task4";

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];

const client = () => connect(createServer(notes));

await tryExample(1, {
  1: async () => (await client()).listResources(),
  2: async () => (await client()).readResource({ uri: "note://2" }),
  3: async () => (await client()).readResource({ uri: "note://9" }),
});
