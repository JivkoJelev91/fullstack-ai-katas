// Runs your function with the example from task4.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:mcp:4   (change the data below to try other cases)
import { connect } from "../../../tests/support/mcp";
import { tryIt } from "../../ai-basics/try-helpers";
import { createServer } from "./task4";

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];

await tryIt(async () => (await (await connect(createServer(notes))).listResources()).resources, [
  { uri: "note://1", name: "Shopping" },
  { uri: "note://2", name: "Ideas" },
]);
await tryIt(async () => (await (await connect(createServer(notes))).readResource({ uri: "note://2" })).contents, [{ uri: "note://2", text: "Learn MCP" }]);
await tryIt(async () => (await connect(createServer(notes))).readResource({ uri: "note://9" }), "throws an error with Note not found: 9");
