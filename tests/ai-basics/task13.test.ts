import { describe, expect, it } from "vitest";
import { runAgent } from "../../src/ai-basics/task13/task13";
import { assistant, call, scriptedToolModel } from "../support/mock-tool-model";

const tools = { getWeather: async ({ city }: { city: string }) => ({ city, temperature: 21 }) };
const wantsSofia = assistant("", [call("call_1", "getWeather", { city: "Sofia" })]);

describe("BASIC-013", () => {
  it("returns the answer when the model needs no tools", async () => {
    const { model, requests } = scriptedToolModel(assistant("Hello!"));
    expect(await runAgent("Hi", model, tools, 5)).toBe("Hello!");
    expect(requests[0]!.messages).toEqual([{ role: "user", content: "Hi" }]);
  });

  it("runs the tool and sends the result back", async () => {
    const { model, requests } = scriptedToolModel(wantsSofia, assistant("It is 21 degrees."));
    expect(await runAgent("Weather in Sofia?", model, tools, 5)).toBe("It is 21 degrees.");
    expect(requests[1]!.messages).toEqual([
      { role: "user", content: "Weather in Sofia?" },
      wantsSofia.message,
      { role: "tool", toolCallId: "call_1", content: '{"city":"Sofia","temperature":21}' },
    ]);
  });

  it("runs every tool call of one message", async () => {
    const two = assistant("", [call("a", "getWeather", { city: "Sofia" }), call("b", "getWeather", { city: "Varna" })]);
    const { model, requests } = scriptedToolModel(two, assistant("Done"));
    await runAgent("Weather?", model, tools, 5);
    const results = requests[1]!.messages.filter((message) => message.role === "tool");
    expect(results.map((message) => message.toolCallId)).toEqual(["a", "b"]);
  });

  it("throws when the model never stops", async () => {
    const { model, chat } = scriptedToolModel(wantsSofia);
    await expect(runAgent("Weather in Sofia?", model, tools, 3)).rejects.toThrow();
    expect(chat, "the model must be called exactly maxSteps times").toHaveBeenCalledTimes(3);
  });

  it("can use tools in two steps", async () => {
    const wantsVarna = assistant("", [call("call_2", "getWeather", { city: "Varna" })]);
    const { model, requests } = scriptedToolModel(wantsSofia, wantsVarna, assistant("Both are warm."));
    expect(await runAgent("Sofia and Varna?", model, tools, 5)).toBe("Both are warm.");
    expect(requests.map((request) => request.messages.length)).toEqual([1, 3, 5]);
  });

  it("needs only one step when the model answers at once", async () => {
    const { model, chat } = scriptedToolModel(assistant("Hello!"));
    expect(await runAgent("Hi", model, tools, 1)).toBe("Hello!");
    expect(chat).toHaveBeenCalledTimes(1);
  });

  it.each([1, 2])("stops after %d steps", async (maxSteps) => {
    const { model, chat } = scriptedToolModel(wantsSofia);
    await expect(runAgent("Weather?", model, tools, maxSteps)).rejects.toThrow();
    expect(chat).toHaveBeenCalledTimes(maxSteps);
  });
});
