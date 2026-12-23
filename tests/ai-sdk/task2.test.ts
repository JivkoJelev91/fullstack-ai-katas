import { NoObjectGeneratedError } from "ai";
import { describe, expect, it } from "vitest";
import { readContact } from "../../src/ai-sdk/task2/task2";
import { sdkModel, text } from "../support/mock-ai-sdk";

// Tests 1-4 are the examples in task2.md, with the same data. Every test checks only what readContact returns or throws.
describe("SDK-002", () => {
  it("1. Example 1: Ana from Acme → { name: \"Ana\", company: \"Acme\" }", async () => {
    expect(await readContact("Hi, I am Ana from Acme.", sdkModel(text('{"name":"Ana","company":"Acme"}')))).toEqual({ name: "Ana", company: "Acme" });
  });

  it("2. Example 2: company is missing → throws NoObjectGeneratedError", async () => {
    await expect(readContact("Hi, I am Ana.", sdkModel(text('{"name":"Ana"}')))).rejects.toBeInstanceOf(NoObjectGeneratedError);
  });

  it("3. Example 3: Boris from Globex → { name: \"Boris\", company: \"Globex\" }", async () => {
    expect(await readContact("Boris here, from Globex.", sdkModel(text('{"name":"Boris","company":"Globex"}')))).toEqual({
      name: "Boris",
      company: "Globex",
    });
  });

  it("4. Example 4: not JSON → throws NoObjectGeneratedError", async () => {
    await expect(readContact("Who am I?", sdkModel(text("not JSON")))).rejects.toBeInstanceOf(NoObjectGeneratedError);
  });
});
