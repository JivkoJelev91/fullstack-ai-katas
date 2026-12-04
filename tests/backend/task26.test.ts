import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { saveSetting } from "../../src/backend/task26/task26";

describe("BACKEND-026", () => {
  it("adds the setting, then changes it", async () => {
    const db = await PGlite.create();
    await db.exec("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
    await saveSetting(db, "theme", "dark");
    expect((await db.query("SELECT * FROM settings")).rows).toEqual([{ key: "theme", value: "dark" }]);
    await saveSetting(db, "theme", "light");
    expect((await db.query("SELECT * FROM settings")).rows).toEqual([{ key: "theme", value: "light" }]);
  }, 20_000);

  it.each([
    ["two settings", [["a", "1"], ["b", "2"]], [["a", "1"], ["b", "2"]]],
    ["the same value twice", [["a", "1"], ["a", "1"]], [["a", "1"]]],
    ["three changes", [["a", "1"], ["a", "2"], ["a", "3"]], [["a", "3"]]],
    ["only one of two is changed", [["a", "1"], ["b", "2"], ["a", "9"]], [["a", "9"], ["b", "2"]]],
    ["a text with a quote", [["a", "It's"]], [["a", "It's"]]],
  ] as Array<[string, string[][], string[][]]>)("%s", async (_name, calls, expected) => {
    const db = await PGlite.create();
    await db.exec("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
    for (const [key, value] of calls) await saveSetting(db, key!, value!);
    expect((await db.query("SELECT * FROM settings ORDER BY key")).rows).toEqual(expected.map(([key, value]) => ({ key, value })));
  }, 20_000);
});
