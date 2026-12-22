// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:4   Example 2: npm run try:agents:4 2   (for F5, change the number after tryExample)
import { fakeLLM, tryExample } from "../../ai-basics/try-helpers";
import { route, type Agent } from "./task4";

const agent = (name: string, description: string): Agent => ({ name, description, answer: async (question) => `${name}: ${question}` });
const agents = [
  agent("general", "Everything else"),
  agent("billing", "Invoices and payments"),
  agent("tech", "Problems with the app"),
];
const down = {
  async complete() {
    throw new Error("down");
  },
};

await tryExample(1, {
  1: () => route("Where is my invoice?", agents, fakeLLM("billing")),
  2: () => route("The app crashes", agents, fakeLLM(" Tech\n")),
  3: () => route("Do you sell gifts?", agents, fakeLLM("sales")),
  4: () => route("Hello", agents, down),
});
