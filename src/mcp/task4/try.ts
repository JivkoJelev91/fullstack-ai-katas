// Runs your server with one example from task4.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:4   Example 2: npm run try:mcp:4 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer, type Note } from "./task4";

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];
const client = (list: Note[] = notes) => connect(createServer(list));
const show = async (got: Promise<unknown>) => { await got; };

await tryExample(1, {
  1: async () => show((await client()).listResources()),
  2: async () => show((await client()).readResource({ uri: "note://2" })),
  3: async () => show((await client()).readResource({ uri: "note://9" })),
  4: async () => show((await client([{ id: "abc", title: "Trip", text: "Pack the tent" }])).readResource({ uri: "note://abc" })),
});
