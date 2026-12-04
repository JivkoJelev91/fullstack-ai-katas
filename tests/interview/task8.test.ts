import { describe, expect, it } from "vitest";
import { search } from "../../src/interview/task8/task8";

const titles = (docs: Array<{ title: string }>) => docs.map((doc) => doc.title);

describe("INT-008", () => {
  it("finds the docs of the example and leaves the list as it was", () => {
    const docs = [
      { title: "B", text: "a red car" },
      { title: "A", text: "My car is RED" },
      { title: "C", text: "a red apple" },
    ];
    expect(titles(search(docs, "Red car"))).toEqual(["A", "B"]);
    expect(titles(docs), "the input list must not change").toEqual(["B", "A", "C"]);
  });

  it("treats big and small letters the same", () => {
    expect(titles(search([{ title: "B", text: "a car" }, { title: "A", text: "My CAR" }], "Car"))).toEqual(["A", "B"]);
  });

  it("needs every word of the query", () => {
    expect(titles(search([{ title: "A", text: "red car" }, { title: "C", text: "red apple" }], "red car"))).toEqual(["A"]);
  });

  it("does not change the input list", () => {
    const docs = [{ title: "B", text: "car" }, { title: "A", text: "car" }];
    search(docs, "car");
    expect(titles(docs)).toEqual(["B", "A"]);
  });

  it("finds big letters in the text and sorts the result", () => {
    expect(titles(search([{ title: "C", text: "BLUE BUS" }, { title: "A", text: "a blue bus" }, { title: "B", text: "blue car" }], "Blue Bus"))).toEqual(["A", "C"]);
  });

  it("returns nothing when one of the words is missing", () => {
    expect(titles(search([{ title: "A", text: "red" }, { title: "B", text: "car" }], "red car"))).toEqual([]);
  });
});
