import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task5/task5";
import { connect } from "../support/mcp";

// Tests 1-4 are the examples in task5.md, with the same data. Every test checks only what the MCP client gets.
// npm run test:mcp:5 1 runs only test 1; npm run try:mcp:5 1 runs the same call without the tests.

const client = () => connect(createServer());
const user = (text: string) => ({ messages: [{ role: "user", content: { type: "text", text } }] });

describe("MCP-005", () => {
  it("1. Example 1: text and words = 5", async () => {
    const got = await (await client()).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } });
    expect(got).toEqual(user("Summarize this in at most 5 words:\n\nMCP lets any app use the same tools."));
  });

  it("2. Example 2: a text with two lines, words = 3", async () => {
    const got = await (await client()).getPrompt({ name: "summarize", arguments: { text: "Line one\nLine two", words: "3" } });
    expect(got).toEqual(user("Summarize this in at most 3 words:\n\nLine one\nLine two"));
  });

  it("3. Example 3: words is missing → throws", async () => {
    await expect((await client()).getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools." } })).rejects.toThrow(
      "Invalid arguments for prompt summarize: words",
    );
  });

  it("4. Example 4: listPrompts()", async () => {
    expect(await (await client()).listPrompts()).toEqual({
      prompts: [{ name: "summarize", description: "Summarize a text", arguments: [{ name: "text", required: true }, { name: "words", required: true }] }],
    });
  });
});
