import { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";
import { saveMessages } from "../../src/backend/task3/task3";

// Tests 1-5 are the examples in task3.md, with the same data. Every test checks only what saveMessages returns or throws.
// npm run test:backend:3 1 runs only test 1; npm run try:backend:3 1 runs the same call without the tests.

let db: PGlite;

beforeEach(async () => {
  db = await PGlite.create();
  await db.exec("CREATE TABLE users (id TEXT PRIMARY KEY); INSERT INTO users (id) VALUES ('u1')");
}, 20_000);

describe("BACKEND-003", () => {
  it("1. Example 1: two good rows → returns both", async () => {
    const rows = [
      { id: "m1", user_id: "u1", role: "user", content: "Hi" },
      { id: "m2", user_id: "u1", role: "assistant", content: "Hello" },
    ];
    expect(await saveMessages(db, rows)).toEqual([
      { id: "m1", user_id: "u1", role: "user", content: "Hi" },
      { id: "m2", user_id: "u1", role: "assistant", content: "Hello" },
    ]);
  });

  it("2. Example 2: user_id = nobody → throws", async () => {
    const rows = [{ id: "m1", user_id: "nobody", role: "user", content: "Where is my order?" }];
    await expect(saveMessages(db, rows)).rejects.toThrow('insert or update on table "messages" violates foreign key constraint "messages_user_id_fkey"');
  });

  it("3. Example 3: role = system → throws", async () => {
    const rows = [{ id: "m1", user_id: "u1", role: "system", content: "Be short" }];
    await expect(saveMessages(db, rows)).rejects.toThrow('new row for relation "messages" violates check constraint "messages_role_check"');
  });

  it("4. Example 4: two rows with id = m1 → throws", async () => {
    const rows = [
      { id: "m1", user_id: "u1", role: "user", content: "Good morning" },
      { id: "m1", user_id: "u1", role: "user", content: "Good night" },
    ];
    await expect(saveMessages(db, rows)).rejects.toThrow('duplicate key value violates unique constraint "messages_pkey"');
  });

  it("5. Example 5: content = null → throws", async () => {
    const rows = [{ id: "m1", user_id: "u1", role: "assistant", content: null }];
    await expect(saveMessages(db, rows)).rejects.toThrow('null value in column "content" of relation "messages" violates not-null constraint');
  });
});
