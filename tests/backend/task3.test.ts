import { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";
import { createMessages, createUsers } from "../../src/backend/task3/task3";

// Tests 1-5 are the examples in task3.md, with the same data. Every test checks only the table after the INSERT, or the error of the INSERT.
// npm run test:backend:3 1 runs only test 1; npm run try:backend:3 1 runs the same example without the tests.

let db: PGlite;
const insert = (...row: Array<string | null>) => db.query("INSERT INTO messages (id, user_id, role, content) VALUES ($1, $2, $3, $4)", row);
const table = async () => (await db.query("SELECT * FROM messages ORDER BY id")).rows;

beforeEach(async () => {
  db = await PGlite.create();
  await db.exec(createUsers);
  await db.exec("INSERT INTO users (id) VALUES ('u1')");
  await db.exec(createMessages);
  await insert("m1", "u1", "user", "Hi");
}, 20_000);

describe("BACKEND-003", () => {
  it("1. Example 1: row = m2, u1, assistant, Hello → saved", async () => {
    await insert("m2", "u1", "assistant", "Hello");
    expect(await table()).toEqual([
      { id: "m1", user_id: "u1", role: "user", content: "Hi" },
      { id: "m2", user_id: "u1", role: "assistant", content: "Hello" },
    ]);
  });

  it("2. Example 2: row = m2, nobody, user, Hi → the INSERT throws", async () => {
    await expect(insert("m2", "nobody", "user", "Hi")).rejects.toThrow('insert or update on table "messages" violates foreign key constraint "messages_user_id_fkey"');
  });

  it("3. Example 3: row = m2, u1, system, Hi → the INSERT throws", async () => {
    await expect(insert("m2", "u1", "system", "Hi")).rejects.toThrow('new row for relation "messages" violates check constraint "messages_role_check"');
  });

  it("4. Example 4: row = m1, u1, user, Hi → the INSERT throws", async () => {
    await expect(insert("m1", "u1", "user", "Hi")).rejects.toThrow('duplicate key value violates unique constraint "messages_pkey"');
  });

  it("5. Example 5: row = m2, u1, user, null → the INSERT throws", async () => {
    await expect(insert("m2", "u1", "user", null)).rejects.toThrow('null value in column "content" of relation "messages" violates not-null constraint');
  });
});
