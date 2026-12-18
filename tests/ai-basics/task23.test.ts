import { describe, expect, it } from "vitest";
import { fillTemplate } from "../../src/ai-basics/task23/task23";

describe("BASIC-023", () => {
  it("fills every place in the template", () => {
    expect(fillTemplate("Hello {name}, your order {order} is {status}.", { name: "Ana", order: "A1", status: "shipped" })).toBe(
      "Hello Ana, your order A1 is shipped.",
    );
  });

  it.each([
    ["the same name twice", "{name}, {name}!", { name: "Ivo" }, "Ivo, Ivo!"],
    ["a value the template doesn't use", "Hi {name}", { name: "Ana", city: "Sofia" }, "Hi Ana"],
    ["no places", "No places here.", {}, "No places here."],
    ["a name with a digit and _", "{user_1} and {user_2}", { user_1: "A", user_2: "B" }, "A and B"],
    ["places next to each other", "{a}{b}{a}", { a: "x", b: "y" }, "xyx"],
    ["an empty value", "[{note}]", { note: "" }, "[]"],
  ])("%s", (_name, template, values, expected) => {
    expect(fillTemplate(template, values)).toBe(expected);
  });

  it("throws when a value is missing", () => {
    expect(() => fillTemplate("Hi {name} from {city}", { name: "Ana" })).toThrow("Missing value: city");
  });

  it("names the first missing value", () => {
    expect(() => fillTemplate("{day}: {city}, {weather}", { city: "Sofia" })).toThrow("Missing value: day");
  });

  it("throws an Error with exactly this message", () => {
    expect(() => fillTemplate("{x}", {})).toThrow(/^Missing value: x$/);
  });
});
