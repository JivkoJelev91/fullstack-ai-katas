import { NoObjectGeneratedError } from "ai";
import { describe, expect, it } from "vitest";
import { readContact } from "../../src/ai-sdk/task2/task2";
import { sdkModel, text } from "../support/mock-ai-sdk";

describe("SDK-002", () => {
  it("returns the typed object", async () => {
    const model = sdkModel(text('{"name":"Ana","company":"Acme"}'));
    expect(await readContact("Hi, I am Ana from Acme.", model)).toEqual({ name: "Ana", company: "Acme" });
  });

  it("sends the schema to the model", async () => {
    const model = sdkModel(text('{"name":"Ana","company":"Acme"}'));
    await readContact("Hi, I am Ana from Acme.", model);
    expect(model.doGenerateCalls[0]!.responseFormat).toMatchObject({
      type: "json",
      schema: { properties: { name: { type: "string" }, company: { type: "string" } } },
    });
  });

  it("throws when the answer does not match the schema", async () => {
    const model = sdkModel(text('{"name":"Ana"}'));
    await expect(readContact("Hi, I am Ana.", model)).rejects.toBeInstanceOf(NoObjectGeneratedError);
  });

  it.each([
    { name: "Boris", company: "Globex" },
    { name: "Вера", company: "Тест ООД" },
  ])("returns %j", async (contact) => {
    expect(await readContact("Hi", sdkModel(text(JSON.stringify(contact))))).toEqual(contact);
  });

  it.each(["not JSON", '{"company":"Acme"}', '{"name":5,"company":"Acme"}'])("throws for the answer %s", async (answer) => {
    await expect(readContact("Hi", sdkModel(text(answer)))).rejects.toBeInstanceOf(NoObjectGeneratedError);
  });
});
