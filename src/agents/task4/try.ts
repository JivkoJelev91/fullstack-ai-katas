// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:4   Example 2: npm run try:agents:4 2   (for F5, change the number after tryExample)
// Like in the tests, the router answers only to the right request; any other request → "the model got: ...".
import { fakeLLMWhen, tryExample } from "../../ai-basics/try-helpers";
import { route, routerPrompt, type Agent } from "./task4";

const agent = (name: string, description: string): Agent => ({ name, description, answer: async (question) => `${name}: ${question}` });
const agents = () => [agent("general", "Anything else"), agent("billing", "Invoices and payments"), agent("tech", "Bugs and errors")];
const router = (list: Agent[], question: string, text: string) =>
  fakeLLMWhen([{ role: "system", content: routerPrompt(list) }, { role: "user", content: question }], text, { model: "claude-haiku-5-5", maxTokens: 20 });
const run = (question: string, text: string, list = agents()) => route(question, list, router(list, question, text));
const down = {
  async complete(): Promise<never> {
    throw new Error("down");
  },
};

await tryExample(1, {
  1: () => run("Where is my invoice?", "billing"),
  2: () => run("The app crashes", " Tech\n"),
  3: () => run("Do you sell gifts?", "sales"),
  4: () => route("Hello", agents(), down),
  5: () => run("Pay", "bill"),
  6: () => run("?", "nobody", agents().reverse()),
});
