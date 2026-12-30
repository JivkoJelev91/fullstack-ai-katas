// Runs your function with one example from task4.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:4   Example 2: npm run try:mcp:4 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer, type Note } from "./task4";

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];
const read = async (list: Note[], uri: string) => {
  const client = await connect(createServer(list));
  await client.readResource({ uri });
};

await tryExample(1, {
  1: () => read(notes, "note://2"),
  2: () => read([{ id: "abc", title: "Trip", text: "Pack the tent" }], "note://abc"),
  3: () => read(notes, "note://9"),
});
