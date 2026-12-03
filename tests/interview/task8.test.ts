import { describe, expect, it } from "vitest";
import { search } from "../../src/interview/task8/task8";

const titles = (docs: Array<{ title: string }>) => docs.map((doc) => doc.title);

describe("INT-008", () => {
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
});
