// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:mcp:3   Example 2: npm run try:mcp:3 2   (for F5, change the number after tryExample)
// Like in the tests, an answer comes only with the right messages and the server's tools; otherwise "the model got: ...".
import { connect } from "../../../tests/support/mcp";
import { fakeToolModelWhen, tryExample } from "../../ai-basics/try-helpers";
import type { ToolCall } from "../../agents/shared/tool-chat";
import { add, mathServer } from "./math";
import { runAgent } from "./task3";

const client = await connect(mathServer());
const tools = (await client.listTools()).tools.map((tool) => ({ name: tool.name, description: tool.description ?? "", parameters: tool.inputSchema }));
const user = (content: string) => ({ role: "user", content });
const asked = (...toolCalls: ToolCall[]) => ({ role: "assistant", content: "", toolCalls });
const result = (toolCallId: string, content: string) => ({ role: "tool", toolCallId, content });
const model = (...steps: Parameters<typeof fakeToolModelWhen>[0]) => fakeToolModelWhen(steps, tools);
const two = [add("a", 1, 1), add("b", 2, 2)];

await tryExample(1, {
  1: () =>
    runAgent(
      "2 + 3?",
      model(
        { when: [user("2 + 3?")], tools, answer: { content: "", toolCalls: [add("call_1", 2, 3)] } },
        { when: [user("2 + 3?"), asked(add("call_1", 2, 3)), result("call_1", "5")], tools, answer: { content: "It is 5." } },
      ),
      client,
    ),
  2: () => runAgent("Hi", model({ when: [user("Hi")], tools, answer: { content: "Hello!" } }), client),
  3: () =>
    runAgent(
      "1 + 1 and 2 + 2?",
      model(
        { when: [user("1 + 1 and 2 + 2?")], tools, answer: { content: "", toolCalls: two } },
        { when: [user("1 + 1 and 2 + 2?"), asked(...two), result("a", "2"), result("b", "4")], tools, answer: { content: "2 and 4." } },
      ),
      client,
    ),
});
