import { describe, expect, it } from "vitest";
import { answer, createModels } from "../../src/ai-sdk/task7/task7";
import { sdkModel, text } from "../support/mock-ai-sdk";

// Tests 1-3 are the examples in task7.md, with the same data. Every test checks only what answer returns.
const models = () => createModels(sdkModel(text("In 2 days.")), sdkModel(text("Here is a full answer.")));

describe("SDK-007", () => {
  it("1. Example 1: 18 characters → fast", async () => {
    expect(await answer(models(), "Where is my order?")).toEqual({ model: "fast", text: "In 2 days." });
  });

  it("2. Example 2: 101 characters → smart", async () => {
    expect(await answer(models(), "a".repeat(101))).toEqual({ model: "smart", text: "Here is a full answer." });
  });

  it("3. Example 3: exactly 100 characters → fast", async () => {
    expect(await answer(models(), "a".repeat(100))).toEqual({ model: "fast", text: "In 2 days." });
  });
});
