// Runs your functions with one example from task6.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:6   Example 2: npm run try:mcp:6 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { dbServer, filesServer, mailServer } from "./servers";
import { callTool, listAllTools } from "./task6";

const mailAndFiles = async () => ({ mail: await connect(mailServer()), files: await connect(filesServer()) });
const show = async (got: Promise<unknown>) => { await got; };

await tryExample(1, {
  1: async () => show(listAllTools(await mailAndFiles())),
  2: async () => show(callTool(await mailAndFiles(), "files__read_file", { path: "a.txt" })),
  3: async () => show(callTool(await mailAndFiles(), "mail__search", { word: "invoice" })),
  4: async () => show(callTool(await mailAndFiles(), "files__search", { word: "invoice" })),
  5: async () => show(callTool(await mailAndFiles(), "files__read_file", { path: "b.txt" })),
  6: async () => show(callTool(await mailAndFiles(), "news__search", {})),
  7: async () => show(callTool({ db: await connect(dbServer()) }, "db__get__row", {})),
});
