import { describe, expect, it } from "vitest";
import { splitByHeading } from "../../src/rag/task1/task1";

// Tests 1-4 are the examples in task1.md, with the same data. Every test checks only what splitByHeading returns.
// npm run test:rag:1 1 runs only test 1; npm run try:rag:1 1 runs the same call without the tests.

describe("RAG-001", () => {
  it("1. Example 1: Setup and Prices", () => {
    expect(splitByHeading("# Setup\nInstall it.\nRun it.\n# Prices\nIt is free.")).toEqual([{ heading: "Setup", text: "Install it.\nRun it." }, { heading: "Prices", text: "It is free." }]);
  });

  it("2. Example 2: Intro without lines", () => {
    expect(splitByHeading("# Intro\n# Setup\nInstall it.")).toEqual([{ heading: "Intro", text: "" }, { heading: "Setup", text: "Install it." }]);
  });

  it("3. Example 3: #cats is not a heading", () => {
    expect(splitByHeading("# Tags\n#cats #dogs")).toEqual([{ heading: "Tags", text: "#cats #dogs" }]);
  });

  it("4. Example 4: one part", () => {
    expect(splitByHeading("# How to pay\nBy card.\nOr cash.")).toEqual([{ heading: "How to pay", text: "By card.\nOr cash." }]);
  });
});
