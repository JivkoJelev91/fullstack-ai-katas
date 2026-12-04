import { McpServer } from "@modelcontextprotocol/server";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { runAgent } from "../../src/mcp/task3/task3";
import { connect } from "../support/mcp";
import { assistant, call, scriptedToolModel } from "../support/mock-tool-model";

function mathServer() {
  const server = new McpServer({ name: "math", version: "1.0.0" });
  server.registerTool(
    "add",
    { description: "Add two numbers", inputSchema: z.object({ a: z.number(), b: z.number() }) },
    async ({ a, b }) => ({ content: [{ type: "text", text: String(a + b) }] }),
  );
  return server;
}

const wantsSum = assistant("", [call("call_1", "add", { a: 2, b: 3 })]);

describe("MCP-003", () => {
  it("runs the tool on the server and returns the answer", async () => {
    const { model, requests } = scriptedToolModel(wantsSum, assistant("It is 5."));
    expect(await runAgent("2 + 3?", model, await connect(mathServer()))).toBe("It is 5.");
    expect(requests[1]!.messages).toEqual([
      { role: "user", content: "2 + 3?" },
      wantsSum.message,
      { role: "tool", toolCallId: "call_1", content: "5" },
    ]);
  });

  it("gives the server's tools to the model in every call", async () => {
    const { model, requests } = scriptedToolModel(wantsSum, assistant("It is 5."));
    await runAgent("2 + 3?", model, await connect(mathServer()));
    expect(requests).toHaveLength(2);
    for (const request of requests) {
      expect(request.tools).toHaveLength(1);
      expect(request.tools[0]).toMatchObject({
        name: "add",
        description: "Add two numbers",
        parameters: { type: "object", properties: { a: { type: "number" }, b: { type: "number" } } },
      });
    }
  });

  it("returns the answer when no tool is needed", async () => {
    const { model, requests } = scriptedToolModel(assistant("Hello!"));
    expect(await runAgent("Hi", model, await connect(mathServer()))).toBe("Hello!");
    expect(requests).toHaveLength(1);
  });

  it.each([
    [10, 5, "15"],
    [-1, 1, "0"],
  ])("%d + %d → %s", async (a, b, content) => {
    const { model, requests } = scriptedToolModel(assistant("", [call("x", "add", { a, b })]), assistant("Done"));
    await runAgent("Add", model, await connect(mathServer()));
    expect(requests[1]!.messages.at(-1)).toEqual({ role: "tool", toolCallId: "x", content });
  });

  it("runs two tool calls of one message", async () => {
    const two = assistant("", [call("a", "add", { a: 1, b: 1 }), call("b", "add", { a: 2, b: 2 })]);
    const { model, requests } = scriptedToolModel(two, assistant("Done"));
    await runAgent("Add", model, await connect(mathServer()));
    expect(requests[1]!.messages.slice(-2)).toEqual([
      { role: "tool", toolCallId: "a", content: "2" },
      { role: "tool", toolCallId: "b", content: "4" },
    ]);
  });
});
