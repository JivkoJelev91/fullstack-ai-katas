import { describe, expect, it } from "vitest";
import { search } from "../../src/interview/task8/task8";

// Tests 1-4 are the examples in task8.md, with the same data. Every test checks only what search returns.
// npm run test:interview:8 1 runs only test 1; npm run try:interview:8 1 runs the same call without the tests.

describe("INT-008", () => {
  it("1. Example 1: Red car: two docs match", () => {
    expect(search([
  { title: "Cars", text: "a red car" },
  { title: "Bikes", text: "My red bike, not a CAR" },
  { title: "Apples", text: "a red apple" },
], "Red car")).toEqual([
  { title: "Bikes", text: "My red bike, not a CAR" },
  { title: "Cars", text: "a red car" },
]);
  });

  it("2. Example 2: the text is in upper case", () => {
    expect(search([
  { title: "Notes", text: "call Ann" },
  { title: "Bill", text: "TRAIN TICKET, 30 euros" },
], "train ticket")).toEqual([
  { title: "Bill", text: "TRAIN TICKET, 30 euros" },
]);
  });

  it("3. Example 3: one doc has only one of the words", () => {
    expect(search([
  { title: "Zoo", text: "cheap tickets" },
  { title: "Museum", text: "cheap tickets on Sunday" },
], "cheap Sunday")).toEqual([
  { title: "Museum", text: "cheap tickets on Sunday" },
]);
  });

  it("4. Example 4: all docs match, sorted by title", () => {
    expect(search([
  { title: "Lunch", text: "soup and bread" },
  { title: "Dinner", text: "soup and fish" },
  { title: "Snack", text: "soup in a cup" },
], "soup")).toEqual([
  { title: "Dinner", text: "soup and fish" },
  { title: "Lunch", text: "soup and bread" },
  { title: "Snack", text: "soup in a cup" },
]);
  });
});
