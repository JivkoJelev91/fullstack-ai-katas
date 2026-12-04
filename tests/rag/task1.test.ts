import { describe, expect, it } from "vitest";
import { splitByHeading } from "../../src/rag/task1/task1";

describe("RAG-001", () => {
  it("starts a new part at every heading", () => {
    expect(splitByHeading("# Setup\nInstall it.\nRun it.\n# Prices\nIt is free.")).toEqual([
      { heading: "Setup", text: "Install it.\nRun it." },
      { heading: "Prices", text: "It is free." },
    ]);
  });

  it.each([
    ["one part", "# A\ntext", [["A", "text"]]],
    ["three parts", "# A\n1\n# B\n2\n# C\n3", [["A", "1"], ["B", "2"], ["C", "3"]]],
    ["a heading without text", "# A\n# B\ntext", [["A", ""], ["B", "text"]]],
    ["# without a space is not a heading", "# A\n#tag", [["A", "#tag"]]],
    ["a long heading", "# How to pay\nBy card.", [["How to pay", "By card."]]],
  ] as Array<[string, string, string[][]]>)("%s", (_name, text, expected) => {
    expect(splitByHeading(text)).toEqual(expected.map(([heading, lines]) => ({ heading, text: lines })));
  });
});
