import { describe, expect, it } from "vitest";
import { dbServer, filesServer, mailServer } from "../../src/mcp/task8/servers";
import { callTool } from "../../src/mcp/task8/task8";
import { connect } from "../support/mcp";

// Tests 1-6 are the examples in task8.md, with the same data. Every test checks only what callTool returns or throws.
// npm run test:mcp:8 1 runs only test 1; npm run try:mcp:8 1 runs the same call without the tests.

const mailAndFiles = async () => ({ mail: await connect(mailServer()), files: await connect(filesServer()) });

describe("MCP-008", () => {
  it("1. Example 1: a file of the files server", async () => {
    expect(await callTool(await mailAndFiles(), "files__read_file", { path: "a.txt" })).toEqual({ text: "Contents of a.txt", isError: false });
  });

  it("2. Example 2: search in the mail", async () => {
    expect(await callTool(await mailAndFiles(), "mail__search", { word: "invoice" })).toEqual({ text: "2 mails with invoice", isError: false });
  });

  it("3. Example 3: search in the files, two texts", async () => {
    expect(await callTool(await mailAndFiles(), "files__search", { word: "invoice" })).toEqual({ text: "report.txt\ninvoice.md", isError: false });
  });

  it("4. Example 4: the tool says it failed", async () => {
    expect(await callTool(await mailAndFiles(), "files__read_file", { path: "b.txt" })).toEqual({ text: "No file b.txt", isError: true });
  });

  it("5. Example 5: a server that is not there", async () => {
    await expect(callTool(await mailAndFiles(), "news__search", {})).rejects.toThrow("Unknown server: news");
  });

  it("6. Example 6: split at the first __ only", async () => {
    expect(await callTool({ db: await connect(dbServer()) }, "db__get__row", {})).toEqual({ text: "row 1", isError: false });
  });
});
