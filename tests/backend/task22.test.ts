import { describe, expect, it } from "vitest";
import { loadConfig } from "../../src/backend/task22/task22";

describe("BACKEND-022", () => {
  it.each([
    [{ PORT: "8080", DATABASE_URL: "postgres://db" }, { port: 8080, databaseUrl: "postgres://db" }],
    [{ DATABASE_URL: "postgres://db" }, { port: 3000, databaseUrl: "postgres://db" }],
  ])("%j → %j", (env, expected) => {
    expect(loadConfig(env)).toEqual(expected);
  });

  it("throws when DATABASE_URL is missing", () => {
    expect(() => loadConfig({ PORT: "8080" })).toThrow("DATABASE_URL is missing");
  });

  it.each([
    [{ PORT: "1", DATABASE_URL: "a" }, { port: 1, databaseUrl: "a" }],
    [{ PORT: "65535", DATABASE_URL: "postgres://user:pass@host/db" }, { port: 65535, databaseUrl: "postgres://user:pass@host/db" }],
    [{ DATABASE_URL: "a", OTHER: "x" }, { port: 3000, databaseUrl: "a" }],
  ])("%j → %j", (env, expected) => {
    expect(loadConfig(env)).toEqual(expected);
  });

  it("throws when nothing is set", () => {
    expect(() => loadConfig({})).toThrow("DATABASE_URL is missing");
  });
});
