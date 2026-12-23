import { describe, expect, it } from "vitest";
import { runAgent } from "../../src/ai-basics/task13/task13";
import { assistant, call, scriptedToolModel, whenGets } from "../support/mock-tool-model";

// The tests check only what runAgent returns or throws. The last answer of the fake model comes only
// when it gets the right messages; otherwise it answers "the model got: ...", so a wrong request shows up in OUTPUT.
const tools = { getWeather: async ({ city }: { city: string }) => ({ city, temperature: 21 }) };
const wants = (city: string) => assistant("", [call(`call_${city}`, "getWeather", { city })]);
const result = (city: string) => ({ role: "tool" as const, toolCallId: `call_${city}`, content: JSON.stringify({ city, temperature: 21 }) });

describe("BASIC-013", () => {
  it("1. Example 1: one tool step", async () => {
    const question = { role: "user" as const, content: "Weather in Sofia?" };
    const { model } = scriptedToolModel(
      whenGets([question], wants("Sofia")),
      whenGets([question, wants("Sofia").message, result("Sofia")], assistant("It is 21 degrees.")),
    );
    expect(await runAgent("Weather in Sofia?", model, tools, 5)).toBe("It is 21 degrees.");
  });

  it("2. Example 2: no tool calls", async () => {
    const { model } = scriptedToolModel(whenGets([{ role: "user", content: "Hi" }], assistant("Hello!")));
    expect(await runAgent("Hi", model, tools, 5)).toBe("Hello!");
  });

  it("3. Example 3: two tool steps", async () => {
    const question = { role: "user" as const, content: "Sofia and Varna?" };
    const { model } = scriptedToolModel(
      wants("Sofia"),
      wants("Varna"),
      whenGets([question, wants("Sofia").message, result("Sofia"), wants("Varna").message, result("Varna")], assistant("Both are warm.")),
    );
    expect(await runAgent("Sofia and Varna?", model, tools, 5)).toBe("Both are warm.");
  });

  it("4. Example 4: still wants tools after maxSteps calls", async () => {
    const { model } = scriptedToolModel(wants("Sofia"), wants("Sofia"), wants("Sofia"), assistant("It is 21 degrees."));
    await expect(runAgent("Weather in Sofia?", model, tools, 3)).rejects.toThrow("Too many steps");
  });

  it("5. Example 5: the answer comes on the last allowed call", async () => {
    const { model } = scriptedToolModel(wants("Sofia"), wants("Sofia"), assistant("It is 21 degrees."));
    expect(await runAgent("Weather in Sofia?", model, tools, 3)).toBe("It is 21 degrees.");
  });

  it("6. runs every tool call of one message", async () => {
    const question = { role: "user" as const, content: "Weather?" };
    const two = assistant("", [call("call_Sofia", "getWeather", { city: "Sofia" }), call("call_Varna", "getWeather", { city: "Varna" })]);
    const { model } = scriptedToolModel(two, whenGets([question, two.message, result("Sofia"), result("Varna")], assistant("Done")));
    expect(await runAgent("Weather?", model, tools, 5)).toBe("Done");
  });

  it("7. needs only one call when the model answers at once", async () => {
    const { model } = scriptedToolModel(assistant("Hello!"));
    expect(await runAgent("Hi", model, tools, 1)).toBe("Hello!");
  });

  it.each([
    [8, 1],
    [9, 2],
  ])("%d. throws after maxSteps = %d calls that want tools", async (_n, maxSteps) => {
    const { model } = scriptedToolModel(...Array.from({ length: maxSteps }, () => wants("Sofia")), assistant("too late"));
    await expect(runAgent("Weather?", model, tools, maxSteps)).rejects.toThrow("Too many steps");
  });
});
