import { describe, expect, it } from "vitest";
import { hideEmails } from "../../src/ai-basics/task20/task20";

describe("BASIC-020", () => {
  it.each([
    ["Write to ann@x.com", "Write to [EMAIL_1]"],
    ["ann@x.com, bob@x.com, ann@x.com", "[EMAIL_1], [EMAIL_2], [EMAIL_1]"],
    ["No emails here", "No emails here"],
  ])("%s → %s", (text, expected) => {
    expect(hideEmails(text)).toBe(expected);
  });

  it.each([
    ["ann@x.com", "[EMAIL_1]"],
    ["a@x.com b@x.com c@x.com", "[EMAIL_1] [EMAIL_2] [EMAIL_3]"],
    ["a@x.com b@x.com b@x.com a@x.com", "[EMAIL_1] [EMAIL_2] [EMAIL_2] [EMAIL_1]"],
    ["", ""],
  ])("%j → %j", (text, expected) => {
    expect(hideEmails(text)).toBe(expected);
  });

  it("starts from 1 for every text", () => {
    expect([hideEmails("a@x.com"), hideEmails("b@x.com")]).toEqual(["[EMAIL_1]", "[EMAIL_1]"]);
  });
});
