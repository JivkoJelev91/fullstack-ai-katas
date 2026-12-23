// Repro of WORK-001: runs one example from task1.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:1   Example 2: npm run try:work:1 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { askShop } from "../examples";
import { splitIntoChunks } from "../shop-assistant/chunker";
import { ARTICLES } from "../shop-assistant/data";

const returns = ARTICLES.find((article) => article.id === "returns")!;

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(askShop("How many days do I have to return an item?")),
  2: () => show(splitIntoChunks(returns)),
  3: () => show(splitIntoChunks({ id: "x", title: "Help", text: "# Help\n\n## Empty\n\n## Two lines\n\nFirst line.\nSecond line.  \n\nThird.\n" })),
  4: () => show(askShop("How much does shipping cost?")),
});
