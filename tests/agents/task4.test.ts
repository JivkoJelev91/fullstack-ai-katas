import { describe, expect, it } from "vitest";
import { route, routerPrompt, type Agent } from "../../src/agents/task4/task4";
import { scriptedLLM, whenGets } from "../support/mock-llm";

// Tests 1-6 are the examples in task4.md, with the same data. Every test checks only what route returns.
// The router answers its text only to the right request; any other request → "the model got: ...", which is no agent's name.
// npm run test:agents:4 1 runs only test 1; npm run try:agents:4 1 runs the same call without the tests.

const agent = (name: string, description: string): Agent => ({ name, description, answer: async (question) => `${name}: ${question}` });
const agents = () => [agent("general", "Anything else"), agent("billing", "Invoices and payments"), agent("tech", "Bugs and errors")];

/** The router model: answers `text` only to the request of step 1 of the spec. */
const router = (list: Agent[], question: string, text: string) =>
  scriptedLLM(
    whenGets(
      {
        model: "claude-haiku-5-5",
        maxTokens: 20,
        messages: [
          { role: "system", content: routerPrompt(list) },
          { role: "user", content: question },
        ],
      },
      text,
    ),
  ).llm;

const run = (question: string, text: string, list = agents()) => route(question, list, router(list, question, text));

describe("AGENT-004", () => {
  it("1. Example 1: Where is my invoice?, router answers billing", async () => {
    expect(await run("Where is my invoice?", "billing")).toEqual({ agent: "billing", answer: "billing: Where is my invoice?" });
  });

  it('2. Example 2: The app crashes, router answers " Tech\\n"', async () => {
    expect(await run("The app crashes", " Tech\n")).toEqual({ agent: "tech", answer: "tech: The app crashes" });
  });

  it("3. Example 3: Do you sell gifts?, router answers sales", async () => {
    expect(await run("Do you sell gifts?", "sales")).toEqual({ agent: "general", answer: "general: Do you sell gifts?" });
  });

  it("4. Example 4: Hello, router throws", async () => {
    expect(await route("Hello", agents(), scriptedLLM(new Error("down")).llm)).toEqual({ agent: "general", answer: "general: Hello" });
  });

  it("5. Example 5: Pay, router answers bill", async () => {
    expect(await run("Pay", "bill")).toEqual({ agent: "general", answer: "general: Pay" });
  });

  it("6. Example 6: agents [tech, billing, general], router answers nobody", async () => {
    expect(await run("?", "nobody", agents().reverse())).toEqual({ agent: "tech", answer: "tech: ?" });
  });
});
