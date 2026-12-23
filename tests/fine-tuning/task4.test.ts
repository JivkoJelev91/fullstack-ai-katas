import { describe, expect, it } from "vitest";
import { waitWith } from "../../src/fine-tuning/task4/training";

// Tests 1-4 are the examples in task4.md, with the same data. Every test checks only what waitForModel returns or throws.
// npm run test:ft:4 1 runs only test 1; npm run try:ft:4 1 runs the same call without the tests.

describe("FT-004", () => {
  it("1. Example 1: running, running, done", async () => {
    expect(await waitWith([{ status: "running", model: "" }, { status: "running", model: "" }, { status: "done", model: "my-model" }])).toEqual("my-model");
  });

  it("2. Example 2: running, failed", async () => {
    await expect(waitWith([{ status: "running", model: "" }, { status: "failed", model: "" }])).rejects.toThrow(new Error("Training failed"));
  });

  it("3. Example 3: done at once", async () => {
    expect(await waitWith([{ status: "done", model: "shop-bot-7" }])).toEqual("shop-bot-7");
  });

  it("4. Example 4: running 5 times, done", async () => {
    expect(await waitWith([{ status: "running", model: "" }, { status: "running", model: "" }, { status: "running", model: "" }, { status: "running", model: "" }, { status: "running", model: "" }, { status: "done", model: "shop-bot-8" }])).toEqual("shop-bot-8");
  });
});
