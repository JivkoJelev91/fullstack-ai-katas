import { describe, expect, it } from "vitest";
import { citedSources } from "../../src/backend/task18/task18";

// Tests 1-5 are the examples in task18.md, with the same data. Every test checks only what citedSources returns.
// npm run test:backend:18 1 runs only test 1; npm run try:backend:18 1 runs the same call without the tests.

const sources = () => ["cats.md", "dogs.md"];

describe("BACKEND-018", () => {
  it("1. Example 1: Dogs walk [2]. Cats sleep [1]. Dogs bark [2].", () => {
    expect(citedSources("Dogs walk [2]. Cats sleep [1]. Dogs bark [2].", sources())).toEqual(["dogs.md", "cats.md"]);
  });

  it("2. Example 2: Maybe [2] or [7].", () => {
    expect(citedSources("Maybe [2] or [7].", sources())).toEqual(["dogs.md"]);
  });

  it("3. Example 3: No idea.", () => {
    expect(citedSources("No idea.", sources())).toEqual([]);
  });

  it("4. Example 4: Both [1][2].", () => {
    expect(citedSources("Both [1][2].", sources())).toEqual(["cats.md", "dogs.md"]);
  });

  it("5. Example 5: There is no [0].", () => {
    expect(citedSources("There is no [0].", sources())).toEqual([]);
  });
});
