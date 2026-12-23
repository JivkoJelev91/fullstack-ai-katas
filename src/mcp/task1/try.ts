// Runs your server with one example from task1.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:1   Example 2: npm run try:mcp:1 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer } from "./task1";

const notes = ["Buy milk", "Call Ana", "Milk is cheap"];
const search = async (word: string) => {
  const client = await connect(createServer(notes));
  await client.callTool({ name: "search_notes", arguments: { word } });
};

await tryExample(1, {
  1: () => search("milk"),
  2: () => search("pizza"),
  3: () => search("ANA"),
  4: () => search("mil"),
});
