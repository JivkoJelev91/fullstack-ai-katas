import { describe, expect, it } from "vitest";
import { isRepeat } from "../../src/agents/task5/task5";

// Tests 1-8 are the examples in task5.md, with the same data. Every test checks only what isRepeat returns.
// npm run test:agents:5 1 runs only test 1; npm run try:agents:5 1 runs the same call without the tests.

describe("AGENT-005", () => {
  it("1. Example 1: the same values in another order → true", () => {
    expect(isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getWeather", arguments: "{ \"day\": 1, \"city\": \"Sofia\" }" })).toEqual(true);
  });

  it("2. Example 2: another city → false", () => {
    expect(isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getWeather", arguments: "{\"city\":\"Varna\",\"day\":1}" })).toEqual(false);
  });

  it("3. Example 3: another tool → false", () => {
    expect(isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getForecast", arguments: "{\"city\":\"Sofia\",\"day\":1}" })).toEqual(false);
  });

  it("4. Example 4: \"1\" is not 1 → false", () => {
    expect(isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":\"1\"}" })).toEqual(false);
  });

  it("5. Example 5: nested keys in another order → true", () => {
    expect(isRepeat([{ id: "1", name: "find", arguments: "{\"where\":{\"a\":1,\"b\":2}}" }], { id: "2", name: "find", arguments: "{\"where\":{\"b\":2,\"a\":1}}" })).toEqual(true);
  });

  it("6. Example 6: the same text that is not JSON → true", () => {
    expect(isRepeat([{ id: "1", name: "getWeather", arguments: "{city: Sofia" }], { id: "2", name: "getWeather", arguments: "{city: Sofia" })).toEqual(true);
  });

  it("7. Example 7: a nested value is different → false", () => {
    expect(isRepeat([{ id: "1", name: "find", arguments: "{\"where\":{\"a\":1,\"b\":2}}" }], { id: "2", name: "find", arguments: "{\"where\":{\"b\":3,\"a\":1}}" })).toEqual(false);
  });

  it("8. Example 8: a list in another order → false", () => {
    expect(isRepeat([{ id: "1", name: "sum", arguments: "{\"numbers\":[1,2]}" }], { id: "2", name: "sum", arguments: "{\"numbers\":[2,1]}" })).toEqual(false);
  });
});
