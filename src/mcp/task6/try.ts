// Runs your function with the example from task6.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:mcp:6   (change the data below to try other cases)
import { connect } from "../../../tests/support/mcp";
import { tryIt } from "../../ai-basics/try-helpers";
import { filesServer, mailServer } from "./servers";
import { callTool, listAllTools } from "./task6";

const servers = { mail: await connect(mailServer()), files: await connect(filesServer()) };

await tryIt(async () => (await listAllTools(servers)).map((tool) => `${tool.name}: ${tool.description}`), [
  "mail__search: Search the mail",
  "files__search: Search the files",
  "files__read_file: Read a file",
]);
await tryIt(() => callTool(servers, "files__read_file", { path: "a.txt" }), { text: "Contents of a.txt", isError: false });
await tryIt(() => callTool(servers, "news__search", {}), "throws Error: Unknown server: news");
