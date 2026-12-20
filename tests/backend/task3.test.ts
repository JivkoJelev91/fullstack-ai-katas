import { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";
import { createMessages, createUsers } from "../../src/backend/task3/task3";

let db: PGlite;
const insert = (...row: Array<string | null>) => db.query("INSERT INTO messages (id, user_id, role, content) VALUES ($1, $2, $3, $4)", row);

beforeEach(async () => {
  db = await PGlite.create();
  await db.exec(createUsers);
  await db.exec("INSERT INTO users (id) VALUES ('u1')");
  await db.exec(createMessages);
}, 20_000);

describe("BACKEND-003", () => {
  it("saves a good row", async () => {
    await insert("m1", "u1", "user", "Hi");
    expect((await db.query("SELECT * FROM messages")).rows).toEqual([{ id: "m1", user_id: "u1", role: "user", content: "Hi" }]);
  });

  it.each([
    ["an unknown user", ["m2", "nobody", "user", "Hi"]],
    ["a wrong role", ["m2", "u1", "system", "Hi"]],
    ["no content", ["m2", "u1", "user", null]],
  ])("refuses %s", async (_name, row) => {
    await insert("m1", "u1", "user", "Hi"); // the table itself must work
    await expect(insert(...row)).rejects.toThrow();
  });

  it("saves a second row (the example in task3.md)", async () => {
    await insert("m1", "u1", "user", "Hi");
    await insert("m2", "u1", "assistant", "Hello");
    expect((await db.query("SELECT id, role FROM messages ORDER BY id")).rows).toEqual([{ id: "m1", role: "user" }, { id: "m2", role: "assistant" }]);
  });

  it("saves an answer of the assistant", async () => {
    await insert("m1", "u1", "assistant", "Hello");
    expect((await db.query("SELECT role FROM messages")).rows).toEqual([{ role: "assistant" }]);
  });

  it.each([
    ["the same id twice", ["m1", "u1", "user", "Hi"]],
    ["no user", ["m2", null, "user", "Hi"]],
    ["no role", ["m2", "u1", null, "Hi"]],
    ["no id", [null, "u1", "user", "Hi"]],
  ])("refuses %s", async (_name, row) => {
    await insert("m1", "u1", "user", "Hi");
    await expect(insert(...row)).rejects.toThrow();
  });
});
