import { describe, expect, it } from "vitest";
import { logsOf } from "../../src/backend/task21/play";

// Tests 1-5 are the examples in task21.md, with the same data. Every test checks only what log got.
// npm run test:backend:21 1 runs only test 1; npm run try:backend:21 1 runs the same requests without the tests.

describe("BACKEND-021", () => {
  it("1. Example 1: GET /hello", async () => {
    expect(await logsOf([["GET", "/hello"]])).toEqual([{ method: "GET", path: "/hello", status: 200 }]);
  });

  it("2. Example 2: GET /nothing → 404", async () => {
    expect(await logsOf([["GET", "/nothing"]])).toEqual([{ method: "GET", path: "/nothing", status: 404 }]);
  });

  it("3. Example 3: POST /notes → 201", async () => {
    expect(await logsOf([["POST", "/notes"]])).toEqual([{ method: "POST", path: "/notes", status: 201 }]);
  });

  it("4. Example 4: DELETE /notes, then POST /notes", async () => {
    expect(await logsOf([["DELETE", "/notes"], ["POST", "/notes"]])).toEqual([
      { method: "DELETE", path: "/notes", status: 403 },
      { method: "POST", path: "/notes", status: 201 },
    ]);
  });

  it("5. Example 5: GET /hello?name=ann → path without ?", async () => {
    expect(await logsOf([["GET", "/hello?name=ann"]])).toEqual([{ method: "GET", path: "/hello", status: 200 }]);
  });
});
