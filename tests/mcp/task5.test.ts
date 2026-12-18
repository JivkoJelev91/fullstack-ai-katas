import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task5/task5";
import { connect } from "../support/mcp";

const userText = (text: string) => [{ role: "user", content: { type: "text", text } }];

describe("MCP-005", () => {
  it("has the prompt summarize with its arguments", async () => {
    const client = await connect(createServer());
    const { prompts } = await client.listPrompts();
    expect(prompts).toHaveLength(1);
    expect(prompts[0]).toMatchObject({ name: "summarize", description: "Summarize a text" });
    expect(prompts[0]!.arguments?.map((argument) => argument.name).sort()).toEqual(["text", "words"]);
  });

  it("fills the message", async () => {
    const client = await connect(createServer());
    const { messages } = await client.getPrompt({ name: "summarize", arguments: { text: "MCP lets any app use the same tools.", words: "5" } });
    expect(messages).toEqual(userText("Summarize this in at most 5 words:\n\nMCP lets any app use the same tools."));
  });

  it.each([
    ["Short text.", "20", "Summarize this in at most 20 words:\n\nShort text."],
    ["Line one\nLine two", "3", "Summarize this in at most 3 words:\n\nLine one\nLine two"],
  ])("text %j, words %s", async (text, words, expected) => {
    const client = await connect(createServer());
    expect((await client.getPrompt({ name: "summarize", arguments: { text, words } })).messages).toEqual(userText(expected));
  });

  it("fails without words", async () => {
    const client = await connect(createServer());
    await expect(client.getPrompt({ name: "summarize", arguments: { text: "Hi" } })).rejects.toThrow();
  });

  it("fails without text", async () => {
    const client = await connect(createServer());
    await expect(client.getPrompt({ name: "summarize", arguments: { words: "5" } })).rejects.toThrow();
  });
});
