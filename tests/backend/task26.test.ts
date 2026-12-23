import { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";
import { saveSetting } from "../../src/backend/task26/task26";

// Tests 1-4 are the examples in task26.md, with the same data. Every test checks only the table after the call.
// npm run test:backend:26 1 runs only test 1; npm run try:backend:26 1 runs the same call without the tests.

let db: PGlite;
const table = async () => (await db.query("SELECT key, value FROM settings ORDER BY key")).rows;

beforeEach(async () => {
  db = await PGlite.create();
  await db.exec("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
}, 20_000);

describe("BACKEND-026", () => {
  it("1. Example 1: empty table, theme = dark", async () => {
    await saveSetting(db, "theme", "dark");
    expect(await table()).toEqual([{ key: "theme", value: "dark" }]);
  });

  it("2. Example 2: theme = dark in the table, theme = light", async () => {
    await db.exec("INSERT INTO settings VALUES ('theme', 'dark')");
    await saveSetting(db, "theme", "light");
    expect(await table()).toEqual([{ key: "theme", value: "light" }]);
  });

  it("3. Example 3: lang = en and theme = dark in the table, lang = bg", async () => {
    await db.exec("INSERT INTO settings VALUES ('lang', 'en'), ('theme', 'dark')");
    await saveSetting(db, "lang", "bg");
    expect(await table()).toEqual([{ key: "lang", value: "bg" }, { key: "theme", value: "dark" }]);
  });

  it("4. Example 4: theme = dark in the table, name = Ana's PC", async () => {
    await db.exec("INSERT INTO settings VALUES ('theme', 'dark')");
    await saveSetting(db, "name", "Ana's PC");
    expect(await table()).toEqual([{ key: "name", value: "Ana's PC" }, { key: "theme", value: "dark" }]);
  });
});
