// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:mcp:6   Example 2: npm run try:mcp:6 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { filesServer, mailServer } from "./servers";
import { callTool, listAllTools } from "./task6";

const servers = { mail: await connect(mailServer()), files: await connect(filesServer()) };

await tryExample(1, {
  1: () => listAllTools(servers),
  2: () => callTool(servers, "files__read_file", { path: "a.txt" }),
  3: () => callTool(servers, "news__search", {}),
});
