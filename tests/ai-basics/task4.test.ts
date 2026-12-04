import { describe, expect, it } from "vitest";
import { readTicket } from "../../src/ai-basics/task4/task4";

describe("BASIC-004", () => {
  it("reads plain JSON", () => {
    expect(readTicket('{"category":"bug","urgent":true}')).toEqual({ category: "bug", urgent: true });
  });

  it("reads JSON between ```json and ```", () => {
    expect(readTicket('```json\n{"category":"billing","urgent":false}\n```')).toEqual({ category: "billing", urgent: false });
  });

  it("returns null when the text is not JSON", () => {
    expect(readTicket("I can't help with that")).toBeNull();
  });

  it("returns null for an unknown category", () => {
    expect(readTicket('{"category":"pizza","urgent":true}')).toBeNull();
  });

  it("returns null when a field is missing", () => {
    expect(readTicket('{"category":"bug"}')).toBeNull();
  });

  it.each([
    ['{"category":"other","urgent":false}', { category: "other", urgent: false }],
    ['{"category":"bug","urgent":"true"}', null],
    ['{"urgent":true}', null],
    ["null", null],
    ["", null],
  ])("%s → %j", (text, expected) => {
    expect(readTicket(text)).toEqual(expected);
  });
});
