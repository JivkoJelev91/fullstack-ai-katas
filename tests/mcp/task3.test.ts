import { isDeepStrictEqual } from "node:util";
import { describe, expect, it } from "vitest";
import type { AgentMessage, ToolCall, ToolChatRequest } from "../../src/agents/shared/tool-chat";
import { add, mathServer } from "../../src/mcp/task3/math";
import { runAgent } from "../../src/mcp/task3/task3";
import { connect } from "../support/mcp";
import { assistant, scriptedToolModel } from "../support/mock-tool-model";

// Tests 1-3 are the examples in task3.md, with the same data. Every test checks only what runAgent returns.
// The model answers only when it gets the right messages and the server's tools; otherwise "the model got: ...".
// npm run test:mcp:3 1 runs only test 1; npm run try:mcp:3 1 runs the same call without the tests.

const plain = (value: unknown) => JSON.parse(JSON.stringify(value)) as unknown;

async function setup() {
  const client = await connect(mathServer());
  const { tools } = await client.listTools();
  const specs = tools.map((tool) => ({ name: tool.name, description: tool.description, parameters: tool.inputSchema }));
  /** Answers `content`/`toolCalls` only for exactly these messages and the server's tools. */
  const when = (messages: unknown[], content: string, toolCalls?: ToolCall[]) => async (request: ToolChatRequest) => {
    if (!isDeepStrictEqual(plain(request.messages), plain(messages))) return assistant(`the model got: ${JSON.stringify(request.messages)}`);
    if (!isDeepStrictEqual(plain(request.tools), plain(specs))) return assistant(`the model got the tools: ${JSON.stringify(request.tools)}`);
    return assistant(content, toolCalls);
  };
  return { client, when };
}

const user = (content: string): AgentMessage => ({ role: "user", content });
const asked = (...toolCalls: ToolCall[]): AgentMessage => ({ role: "assistant", content: "", toolCalls });
const result = (toolCallId: string, content: string): AgentMessage => ({ role: "tool", toolCallId, content });

describe("MCP-003", () => {
  it("1. Example 1: 2 + 3?", async () => {
    const { client, when } = await setup();
    const { model } = scriptedToolModel(
      when([user("2 + 3?")], "", [add("call_1", 2, 3)]),
      when([user("2 + 3?"), asked(add("call_1", 2, 3)), result("call_1", "5")], "It is 5."),
    );
    expect(await runAgent("2 + 3?", model, client)).toBe("It is 5.");
  });

  it("2. Example 2: Hi", async () => {
    const { client, when } = await setup();
    const { model } = scriptedToolModel(when([user("Hi")], "Hello!"));
    expect(await runAgent("Hi", model, client)).toBe("Hello!");
  });

  it("3. Example 3: one message with two tool calls", async () => {
    const { client, when } = await setup();
    const two = [add("a", 1, 1), add("b", 2, 2)];
    const { model } = scriptedToolModel(
      when([user("1 + 1 and 2 + 2?")], "", two),
      when([user("1 + 1 and 2 + 2?"), asked(...two), result("a", "2"), result("b", "4")], "2 and 4."),
    );
    expect(await runAgent("1 + 1 and 2 + 2?", model, client)).toBe("2 and 4.");
  });
});
