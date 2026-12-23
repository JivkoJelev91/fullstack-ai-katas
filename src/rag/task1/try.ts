// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:rag:1   Example 2: npm run try:rag:1 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { splitByHeading } from "./task1";

await tryExample(1, {
  1: () => splitByHeading("# Setup\nInstall it.\nRun it.\n# Prices\nIt is free."),
  2: () => splitByHeading("# Intro\n# Setup\nInstall it."),
  3: () => splitByHeading("# Tags\n#cats #dogs"),
  4: () => splitByHeading("# How to pay\nBy card.\nOr cash."),
});
