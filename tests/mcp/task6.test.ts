import { describe, expect, it } from "vitest";
import { filesServer, mailServer } from "../../src/mcp/task6/servers";
import { listAllTools } from "../../src/mcp/task6/task6";
import { connect } from "../support/mcp";

// Tests 1-3 are the examples in task6.md, with the same data. Every test checks only what listAllTools returns.
// npm run test:mcp:6 1 runs only test 1; npm run try:mcp:6 1 runs the same call without the tests.

const mail = async () => ({ mail: await connect(mailServer()) });
const files = async () => ({ files: await connect(filesServer()) });

const S = "https://json-schema.org/draft/2020-12/schema";
const schema = (field: string) => ({ type: "object", properties: { [field]: { type: "string" } }, required: [field], $schema: S });
const mailSearch = { name: "mail__search", description: "Search the mail", parameters: schema("word") };
const filesSearch = { name: "files__search", description: "Search the files", parameters: schema("word") };
const filesRead = { name: "files__read_file", description: "Read a file", parameters: schema("path") };

describe("MCP-006", () => {
  it("1. Example 1: mail and files", async () => {
    expect(await listAllTools({ ...(await mail()), ...(await files()) })).toEqual([mailSearch, filesSearch, filesRead]);
  });

  it("2. Example 2: files and mail", async () => {
    expect(await listAllTools({ ...(await files()), ...(await mail()) })).toEqual([filesSearch, filesRead, mailSearch]);
  });

  it("3. Example 3: only mail", async () => {
    expect(await listAllTools(await mail())).toEqual([mailSearch]);
  });
});
