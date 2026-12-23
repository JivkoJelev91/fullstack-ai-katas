import { describe, expect, it } from "vitest";
import { askShop } from "../../src/real-work/examples";
import { splitIntoChunks } from "../../src/real-work/shop-assistant/chunker";
import { ARTICLES } from "../../src/real-work/shop-assistant/data";

// Tests 1-4 are the examples in task1.md, with the same data. Every test checks only what the code returns.
// npm run test:work:1 1 runs only test 1; npm run try:work:1 1 runs the same call without the tests.

const returns = ARTICLES.find((article) => article.id === "returns")!;

describe("WORK-001", () => {
  it("1. Example 1: the question of the ticket → 30 days", async () => {
    expect(await askShop("How many days do I have to return an item?")).toEqual({
  answer: "You have 30 days.",
  sources: [
    { id: "returns#0", articleId: "returns", text: "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box." },
    { id: "returns#2", articleId: "returns", text: "Returns > Refunds: We send the money back within 5 days after the item arrives at our store." },
  ],
});
  });

  it("2. Example 2: the article returns → 3 chunks", async () => {
    expect(await splitIntoChunks(returns)).toEqual([
  { id: "returns#0", articleId: "returns", text: "Returns: We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box." },
  { id: "returns#1", articleId: "returns", text: "Returns > How to return: Open your order, press Return and print the label. Drop the parcel at any post office." },
  { id: "returns#2", articleId: "returns", text: "Returns > Refunds: We send the money back within 5 days after the item arrives at our store." },
]);
  });

  it("3. Example 3: sections without text, many lines", async () => {
    expect(await splitIntoChunks({ id: "x", title: "Help", text: "# Help\n\n## Empty\n\n## Two lines\n\nFirst line.\nSecond line.  \n\nThird.\n" })).toEqual([{ id: "x#0", articleId: "x", text: "Help > Two lines: First line. Second line. Third." }]);
  });

  it("4. Example 4: How much does shipping cost? → 4 euros", async () => {
    expect(await askShop("How much does shipping cost?")).toEqual({
  answer: "It costs 4 euros.",
  sources: [
    { id: "shipping#1", articleId: "shipping", text: "Shipping > Shipping costs: Shipping is free for orders over 50 euros. Below that it costs 4 euros." },
    { id: "shipping#0", articleId: "shipping", text: "Shipping: We ship every order within 2 working days. Delivery takes 1 to 3 days." },
  ],
});
  });
});
