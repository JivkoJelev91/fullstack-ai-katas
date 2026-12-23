import { describe, expect, it } from "vitest";
import { hideEmails } from "../../src/ai-basics/task20/task20";

// Tests 1-5 are the examples in task20.md, with the same data. Every test checks only what hideEmails returns.
// npm run test:basics:20 1 runs only test 1; npm run try:basics:20 1 runs the same call without the tests.

describe("BASIC-020", () => {
  it("1. Example 1: \"Write to ann@x.com\"", () => {
    expect(hideEmails("Write to ann@x.com")).toEqual("Write to [EMAIL_1]");
  });

  it("2. Example 2: \"ann@x.com, bob@x.com, ann@x.com\"", () => {
    expect(hideEmails("ann@x.com, bob@x.com, ann@x.com")).toEqual("[EMAIL_1], [EMAIL_2], [EMAIL_1]");
  });

  it("3. Example 3: \"No emails here\"", () => {
    expect(hideEmails("No emails here")).toEqual("No emails here");
  });

  it("4. Example 4: \"a@x.com b@x.com c@x.com\"", () => {
    expect(hideEmails("a@x.com b@x.com c@x.com")).toEqual("[EMAIL_1] [EMAIL_2] [EMAIL_3]");
  });

  it("5. Example 5: \"a@x.com b@x.com b@x.com a@x.com\"", () => {
    expect(hideEmails("a@x.com b@x.com b@x.com a@x.com")).toEqual("[EMAIL_1] [EMAIL_2] [EMAIL_2] [EMAIL_1]");
  });
});
