import { describe, expect, it, vi } from "vitest";
import { isRepeat, runAgent } from "../../src/agents/task5/task5";
import { assistant, call, scriptedToolModel } from "../support/mock-tool-model";

const sofia = call("1", "getWeather", '{"city":"Sofia","day":1}');

describe("AGENT-005", () => {
  it("finds the same arguments in another order and with spaces", () => {
    expect(isRepeat([sofia], call("2", "getWeather", '{ "day": 1, "city": "Sofia" }'))).toBe(true);
  });

  it.each([
    ["other arguments", [sofia], call("2", "getWeather", '{"city":"Varna","day":1}'), false],
    ["another tool", [sofia], call("2", "getForecast", '{"city":"Sofia","day":1}'), false],
    ["nothing before it", [], call("2", "getWeather", '{"city":"Sofia","day":1}'), false],
    ["the same text", [sofia], call("9", "getWeather", '{"city":"Sofia","day":1}'), true],
    ["a number as text is another value", [sofia], call("2", "getWeather", '{"city":"Sofia","day":"1"}'), false],
    ["one key more", [sofia], call("2", "getWeather", '{"city":"Sofia","day":1,"unit":"C"}'), false],
    ["nested objects in another order", [call("1", "find", '{"where":{"a":1,"b":2}}')], call("2", "find", '{"where":{"b":2,"a":1}}'), true],
    ["a list in another order is another value", [call("1", "find", '{"ids":[1,2]}')], call("2", "find", '{"ids":[2,1]}'), false],
    ["found among several", [call("1", "a", "{}"), call("2", "b", '{"x":1}'), sofia], call("3", "b", '{"x":1}'), true],
  ])("%s", (_name, previous, next, expected) => {
    expect(isRepeat(previous, next)).toBe(expected);
  });

  it.each([
    ["the same broken text", "{city: Sofia", "{city: Sofia", true],
    ["other broken text", "{city: Sofia", "{city: Varna", false],
  ])("compares the text when it is not JSON: %s", (_name, before, now, expected) => {
    expect(isRepeat([call("1", "getWeather", before)], call("2", "getWeather", now))).toBe(expected);
  });

  it("the agent runs the tool once and tells the model about the repeat", async () => {
    const getWeather = vi.fn(async () => ({ temperature: 21 }));
    const again = assistant("", [call("call_2", "getWeather", '{ "day": 1, "city": "Sofia" }')]);
    const { model, requests } = scriptedToolModel(assistant("", [sofia]), again, assistant("It is 21 degrees."));
    expect(await runAgent("Weather?", model, { getWeather }, 5)).toBe("It is 21 degrees.");
    expect(getWeather).toHaveBeenCalledTimes(1);
    expect(requests[2]!.messages.at(-1)).toEqual({
      role: "tool",
      toolCallId: "call_2",
      isError: true,
      content: "You already called getWeather with these arguments. Use the result you have.",
    });
  });
});
