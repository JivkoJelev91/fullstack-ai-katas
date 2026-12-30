// Runs your function with one example from task6.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:6   Example 2: npm run try:mcp:6 2   (for F5, change the number after tryExample)
import { connect } from "../../../tests/support/mcp";
import { tryExample } from "../../ai-basics/try-helpers";
import { filesServer, mailServer } from "./servers";
import { listAllTools } from "./task6";

const mail = async () => ({ mail: await connect(mailServer()) });
const files = async () => ({ files: await connect(filesServer()) });

await tryExample(1, {
  1: async () => listAllTools({ ...(await mail()), ...(await files()) }),
  2: async () => listAllTools({ ...(await files()), ...(await mail()) }),
  3: async () => listAllTools(await mail()),
});
