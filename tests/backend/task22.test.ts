import { describe, expect, it } from "vitest";
import { loadConfig } from "../../src/backend/task22/task22";

// Tests 1-5 are the examples in task22.md, with the same data. Every test checks only what loadConfig returns or throws.
// npm run test:backend:22 1 runs only test 1; npm run try:backend:22 1 runs the same call without the tests.

describe("BACKEND-022", () => {
  it("1. Example 1: { PORT: \"8080\", DATABASE_URL: \"postgres://db\" }", () => {
    expect(loadConfig({ PORT: "8080", DATABASE_URL: "postgres://db" })).toEqual({ port: 8080, databaseUrl: "postgres://db" });
  });

  it("2. Example 2: { DATABASE_URL: \"postgres://db\" }", () => {
    expect(loadConfig({ DATABASE_URL: "postgres://db" })).toEqual({ port: 3000, databaseUrl: "postgres://db" });
  });

  it("3. Example 3: { PORT: \"8080\" }", () => {
    expect(() => loadConfig({ PORT: "8080" })).toThrow("DATABASE_URL is missing");
  });

  it("4. Example 4: { PORT: \"65535\", DATABASE_URL: \"postgres://user:pass@host/db\" }", () => {
    expect(loadConfig({ PORT: "65535", DATABASE_URL: "postgres://user:pass@host/db" })).toEqual({ port: 65535, databaseUrl: "postgres://user:pass@host/db" });
  });

  it("5. Example 5: { DATABASE_URL: \"a\", OTHER: \"x\" }", () => {
    expect(loadConfig({ DATABASE_URL: "a", OTHER: "x" })).toEqual({ port: 3000, databaseUrl: "a" });
  });
});
