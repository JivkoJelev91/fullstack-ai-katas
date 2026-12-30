// Runs your function with one example from task7.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:7   Example 2: npm run try:mcp:7 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { createServer, type Note } from "./task7";

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];
const mixed = [
  { id: "7", title: "Trip", text: "Pack the tent" },
  { id: "3", title: "Books", text: "Read more" },
  { id: "abc", title: "Gifts", text: "A pen for Ann" },
];
const list = async (all: Note[]) => {
  const client = await connect(createServer(all));
  await client.listResources();
};

await tryExample(1, {
  1: () => list(notes),
  2: () => list(mixed),
  3: () => list([]),
});
