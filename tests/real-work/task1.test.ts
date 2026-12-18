import { describe, expect, it } from "vitest";
import { answerQuestion } from "../../src/real-work/shop-assistant/assistant";
import { splitIntoChunks } from "../../src/real-work/shop-assistant/chunker";
import { ARTICLES } from "../../src/real-work/shop-assistant/data";
import { reply, scriptedLLM } from "../support/mock-llm";

const article = (id: string) => ARTICLES.find((a) => a.id === id)!;

describe("WORK-001", () => {
  it("sends the 30 days sentence of 'returns' as the first source", async () => {
    const { llm, calls } = scriptedLLM(reply("You have 30 days."));
    const { sources } = await answerQuestion("How many days do I have to return an item?", llm);
    expect(sources[0]!.articleId).toBe("returns");
    expect(sources[0]!.text).toContain("You have 30 days after delivery to send an item back.");
    expect(calls[0]!.messages[0]!.content).toContain("You have 30 days after delivery to send an item back.");
  });

  it("splits 'returns' into its 3 sections", () => {
    expect(splitIntoChunks(article("returns"))).toEqual([
      {
        id: "returns#0",
        articleId: "returns",
        text: "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box.",
      },
      { id: "returns#1", articleId: "returns", text: "Returns > How to return: Open your order, press Return and print the label. Drop the parcel at any post office." },
      { id: "returns#2", articleId: "returns", text: "Returns > Refunds: We send the money back within 5 days after the item arrives at our store." },
    ]);
  });

  it("splits 'shipping' and 'exchanges' the same way", () => {
    expect(splitIntoChunks(article("shipping")).map((chunk) => chunk.text)).toEqual([
      "Shipping: We ship every order within 2 working days. Delivery takes 1 to 3 days.",
      "Shipping > Shipping costs: Shipping is free for orders over 50 euros. Below that it costs 4 euros.",
    ]);
    expect(splitIntoChunks(article("exchanges")).map((chunk) => chunk.id)).toEqual(["exchanges#0", "exchanges#1"]);
  });

  it("joins the lines of a section and skips a section without text", () => {
    const chunks = splitIntoChunks({ id: "x", title: "Help", text: "# Help\n\n## Empty\n\n## Two lines\n\nFirst line.\nSecond line.  \n\nThird.\n" });
    expect(chunks).toEqual([{ id: "x#0", articleId: "x", text: "Help > Two lines: First line. Second line. Third." }]);
  });

  it.each([
    ["How much does shipping cost?", "shipping"],
    ["When do I get my refund money?", "returns"],
    ["Can I exchange for another size?", "exchanges"],
  ])("still works: %s → a source from %s first", async (question, articleId) => {
    const { llm } = scriptedLLM(reply("ok"));
    expect((await answerQuestion(question, llm)).sources[0]!.articleId).toBe(articleId);
  });
});
