import { describe, expect, it } from "vitest";
import { toOpenAI } from "../../src/ai/task3/task3";

describe("AI-003", () => {
  it("changes the picture and keeps the text", () => {
    expect(toOpenAI([{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }])).toEqual([
      { type: "text", text: "What is this?" },
      { type: "image_url", image_url: { url: "cat.png" } },
    ]);
  });

  const text = { type: "text" as const, text: "Hi" };
  const picture = (url: string) => ({ type: "image" as const, url });
  const sent = (url: string) => ({ type: "image_url", image_url: { url } });

  it.each([
    ["nothing", [], []],
    ["only text", [text], [text]],
    ["only a picture", [picture("a.png")], [sent("a.png")]],
    ["two pictures", [picture("a.png"), picture("b.png")], [sent("a.png"), sent("b.png")]],
    ["the picture first", [picture("a.png"), text], [sent("a.png"), text]],
  ] as Array<[string, Parameters<typeof toOpenAI>[0], unknown[]]>)("%s", (_name, parts, expected) => {
    expect(toOpenAI(parts)).toEqual(expected);
  });
});
