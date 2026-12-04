import { describe, expect, it } from "vitest";
import { citedSources } from "../../src/backend/task18/task18";

describe("BACKEND-018", () => {
  it.each([
    ["Dogs walk [2]. Cats sleep [1]. Dogs bark [2].", ["dogs.md", "cats.md"]],
    ["Maybe [2] or [7].", ["dogs.md"]],
    ["No idea.", []],
  ])("%s → %j", (answer, expected) => {
    expect(citedSources(answer, ["cats.md", "dogs.md"])).toEqual(expected);
  });

  it.each([
    ["One [1].", ["cats.md"]],
    ["Two [1][2].", ["cats.md", "dogs.md"]],
    ["The same [2], [2] and [2].", ["dogs.md"]],
    ["There is no [0].", []],
    ["Not a source: (1) or 2.", []],
  ])("%s → %j", (answer, expected) => {
    expect(citedSources(answer, ["cats.md", "dogs.md"])).toEqual(expected);
  });
});
