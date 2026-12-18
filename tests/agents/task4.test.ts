import { describe, expect, it, vi } from "vitest";
import { route, routerPrompt, type Agent } from "../../src/agents/task4/task4";
import { reply, scriptedLLM } from "../support/mock-llm";

function makeAgents() {
  const make = (name: string, description: string) => {
    const answer = vi.fn(async (question: string) => `${name}: ${question}`);
    return { name, description, answer } satisfies Agent;
  };
  return [make("general", "Anything else"), make("billing", "Invoices and payments"), make("tech", "Bugs and errors")];
}

describe("AGENT-004", () => {
  it.each([
    ["Where is my invoice?", "billing", { agent: "billing", answer: "billing: Where is my invoice?" }],
    ["The app crashes", " Tech\n", { agent: "tech", answer: "tech: The app crashes" }],
    ["Do you sell gifts?", "sales", { agent: "general", answer: "general: Do you sell gifts?" }],
  ])("question %j, router answers %j", async (question, routerText, expected) => {
    expect(await route(question, makeAgents(), scriptedLLM(reply(routerText)).llm)).toEqual(expected);
  });

  it("uses the first agent when the router model throws", async () => {
    expect(await route("Hello", makeAgents(), scriptedLLM(new Error("down")).llm)).toEqual({ agent: "general", answer: "general: Hello" });
  });

  it("calls the router once with the right request", async () => {
    const agents = makeAgents();
    const router = scriptedLLM(reply("billing"));
    await route("Where is my invoice?", agents, router.llm);
    expect(router.complete).toHaveBeenCalledTimes(1);
    expect(router.calls[0]).toMatchObject({
      model: "claude-haiku-5-5",
      maxTokens: 20,
      messages: [
        { role: "system", content: routerPrompt(agents) },
        { role: "user", content: "Where is my invoice?" },
      ],
    });
  });

  it("calls only the chosen agent, once", async () => {
    const agents = makeAgents();
    await route("The app crashes", agents, scriptedLLM(reply("tech")).llm);
    expect(agents.map((agent) => agent.answer.mock.calls.length)).toEqual([0, 0, 1]);
    expect(agents[2]!.answer).toHaveBeenCalledWith("The app crashes");
  });

  it("calls only the first agent when the router fails", async () => {
    const agents = makeAgents();
    await route("Hello", agents, scriptedLLM(new Error("down")).llm);
    expect(agents.map((agent) => agent.answer.mock.calls.length)).toEqual([1, 0, 0]);
  });

  it("uses the first agent of the list, whatever its name", async () => {
    const agents = makeAgents().reverse();
    expect(await route("?", agents, scriptedLLM(reply("nobody")).llm)).toEqual({ agent: "tech", answer: "tech: ?" });
  });

  it("does not accept a part of a name", async () => {
    expect(await route("Pay", makeAgents(), scriptedLLM(reply("bill")).llm)).toEqual({ agent: "general", answer: "general: Pay" });
  });

  it("passes the agent's answer as it is", async () => {
    const agents = makeAgents();
    agents[1]!.answer.mockResolvedValueOnce("Your invoice is INV-7.");
    expect(await route("Invoice?", agents, scriptedLLM(reply("BILLING")).llm)).toEqual({ agent: "billing", answer: "Your invoice is INV-7." });
  });
});
