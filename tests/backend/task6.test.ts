import { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";
import { saveExchange } from "../../src/backend/task6/task6";

let db: PGlite;
const rows = async () => (await db.query("SELECT role, content FROM messages ORDER BY id")).rows;
const saved = [{ role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" }];

beforeEach(async () => {
  db = await PGlite.create();
  await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, role TEXT NOT NULL, content TEXT NOT NULL)");
}, 20_000);

describe("BACKEND-006", () => {
  it("saves the question and the answer", async () => {
    await saveExchange(db, "Hi", "Hello!");
    expect(await rows()).toEqual(saved);
  });

  it("saves nothing when the answer fails", async () => {
    await saveExchange(db, "Hi", "Hello!");
    await expect(saveExchange(db, "Hi", null)).rejects.toThrow();
    expect(await rows(), "the question of the failed call must not be saved").toEqual(saved);
  });

  it("keeps the order of two exchanges", async () => {
    await saveExchange(db, "Hi", "Hello!");
    await saveExchange(db, "Bye", "See you!");
    expect(await rows()).toEqual([...saved, { role: "user", content: "Bye" }, { role: "assistant", content: "See you!" }]);
  });

  it("works after a failed call", async () => {
    await saveExchange(db, "Lost", null).catch(() => {});
    await saveExchange(db, "Hi", "Hello!");
    expect(await rows()).toEqual(saved);
  });

  it.each(["It's fine", 'He said "no"', "'); DROP TABLE messages; --"])("saves the text %s exactly", async (text) => {
    await saveExchange(db, text, text);
    expect(await rows(), "use $1 and $2 for the values").toEqual([{ role: "user", content: text }, { role: "assistant", content: text }]);
  });
});
