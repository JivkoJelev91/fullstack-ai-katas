import { describe, expect, it } from "vitest";
import { buildFilter } from "../../src/rag/task4/task4";

const company = { key: "companyId", match: { value: "acme" } };

describe("RAG-004", () => {
  it("filters by company", () => {
    expect(buildFilter("acme", [])).toEqual({ must: [company] });
  });

  it("filters by company and documents", () => {
    expect(buildFilter("acme", ["d1", "d2"])).toEqual({ must: [company, { key: "documentId", match: { any: ["d1", "d2"] } }] });
  });

  it.each([
    ["globex", [], undefined],
    ["acme", ["d1"], { any: ["d1"] }],
    ["acme", ["d1", "d2", "d3"], { any: ["d1", "d2", "d3"] }],
    ["globex", ["x"], { any: ["x"] }],
  ] as Array<[string, string[], { any: string[] } | undefined]>)("company %s, documents %j", (companyId, documentIds, match) => {
    const rules: unknown[] = [{ key: "companyId", match: { value: companyId } }];
    if (match) rules.push({ key: "documentId", match });
    expect(buildFilter(companyId, documentIds)).toEqual({ must: rules });
  });
});
