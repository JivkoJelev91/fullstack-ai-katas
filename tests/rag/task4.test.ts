import { describe, expect, it } from "vitest";
import { buildFilter } from "../../src/rag/task4/task4";

// Tests 1-3 are the examples in task4.md, with the same data. Every test checks only what buildFilter returns.
// npm run test:rag:4 1 runs only test 1; npm run try:rag:4 1 runs the same call without the tests.

describe("RAG-004", () => {
  it("1. Example 1: \"acme\", []", () => {
    expect(buildFilter("acme", [])).toEqual({ must: [{ key: "companyId", match: { value: "acme" } }] });
  });

  it("2. Example 2: \"acme\", [\"d1\", \"d2\"]", () => {
    expect(buildFilter("acme", ["d1", "d2"])).toEqual({ must: [{ key: "companyId", match: { value: "acme" } }, { key: "documentId", match: { any: ["d1", "d2"] } }] });
  });

  it("3. Example 3: \"globex\", [\"x\"]", () => {
    expect(buildFilter("globex", ["x"])).toEqual({ must: [{ key: "companyId", match: { value: "globex" } }, { key: "documentId", match: { any: ["x"] } }] });
  });
});
