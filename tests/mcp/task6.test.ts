import { describe, expect, it } from "vitest";
import { dbServer, filesServer, mailServer } from "../../src/mcp/task6/servers";
import { callTool, listAllTools } from "../../src/mcp/task6/task6";
import { connect } from "../support/mcp";

// Tests 1-7 are the examples in task6.md, with the same data. Every test checks only the return value or the error.
// npm run test:mcp:6 1 runs only test 1; npm run try:mcp:6 1 runs the same call without the tests.

const mailAndFiles = async () => ({ mail: await connect(mailServer()), files: await connect(filesServer()) });
const S = "https://json-schema.org/draft/2020-12/schema";
const schema = (field: string) => ({ type: "object", properties: { [field]: { type: "string" } }, required: [field], $schema: S });

describe("MCP-006", () => {
  it("1. Example 1: listAllTools of mail and files", async () => {
    expect(await listAllTools(await mailAndFiles())).toEqual([
      { name: "mail__search", description: "Search the mail", parameters: schema("word") },
      { name: "files__search", description: "Search the files", parameters: schema("word") },
      { name: "files__read_file", description: "Read a file", parameters: schema("path") },
    ]);
  });

  it("2. Example 2: files__read_file a.txt", async () => {
    expect(await callTool(await mailAndFiles(), "files__read_file", { path: "a.txt" })).toEqual({ text: "Contents of a.txt", isError: false });
  });

  it("3. Example 3: mail__search invoice", async () => {
    expect(await callTool(await mailAndFiles(), "mail__search", { word: "invoice" })).toEqual({ text: "2 mails with invoice", isError: false });
  });

  it("4. Example 4: files__search invoice → two texts", async () => {
    expect(await callTool(await mailAndFiles(), "files__search", { word: "invoice" })).toEqual({ text: "report.txt\ninvoice.md", isError: false });
  });

  it("5. Example 5: files__read_file b.txt → isError", async () => {
    expect(await callTool(await mailAndFiles(), "files__read_file", { path: "b.txt" })).toEqual({ text: "No file b.txt", isError: true });
  });

  it("6. Example 6: news__search → throws", async () => {
    await expect(callTool(await mailAndFiles(), "news__search", {})).rejects.toThrow("Unknown server: news");
  });

  it("7. Example 7: db__get__row → split at the first __", async () => {
    expect(await callTool({ db: await connect(dbServer()) }, "db__get__row", {})).toEqual({ text: "row 1", isError: false });
  });
});
