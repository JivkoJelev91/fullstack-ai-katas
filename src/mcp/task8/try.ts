// Runs your function with one example from task8.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:8   Example 2: npm run try:mcp:8 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { dbServer, filesServer, mailServer } from "./servers";
import { callTool } from "./task8";

const mailAndFiles = async () => ({ mail: await connect(mailServer()), files: await connect(filesServer()) });

await tryExample(1, {
  1: async () => callTool(await mailAndFiles(), "files__read_file", { path: "a.txt" }),
  2: async () => callTool(await mailAndFiles(), "mail__search", { word: "invoice" }),
  3: async () => callTool(await mailAndFiles(), "files__search", { word: "invoice" }),
  4: async () => callTool(await mailAndFiles(), "files__read_file", { path: "b.txt" }),
  5: async () => callTool(await mailAndFiles(), "news__search", {}),
  6: async () => callTool({ db: await connect(dbServer()) }, "db__get__row", {}),
});
