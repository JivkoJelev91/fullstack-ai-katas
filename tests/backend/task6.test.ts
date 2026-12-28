import { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";
import { saveExchange } from "../../src/backend/task6/task6";

// Tests 1-3 are the examples in task6.md, with the same data. Every test checks only the table at the end.
// npm run test:backend:6 1 runs only test 1; npm run try:backend:6 1 runs the same call without the tests.

let db: PGlite;
const table = async () => (await db.query("SELECT role, content FROM messages ORDER BY id")).rows;
const hiHello = [{ role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" }];

beforeEach(async () => {
  db = await PGlite.create();
  await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, role TEXT NOT NULL, content TEXT NOT NULL)");
}, 20_000);

const fillHiHello = () => db.exec("INSERT INTO messages (role, content) VALUES ('user', 'Hi'), ('assistant', 'Hello!')");

describe("BACKEND-006", () => {
  it("1. Example 1: empty table, question = Hi, answer = Hello!", async () => {
    await saveExchange(db, "Hi", "Hello!");
    expect(await table()).toEqual(hiHello);
  });

  it("2. Example 2: Hi/Hello! in the table, question = Where?, answer = null throws, then answer = In Sofia", async () => {
    await fillHiHello();
    // The first call throws, so the example calls again.
    await saveExchange(db, "Where?", null).catch(() => saveExchange(db, "Where?", "In Sofia"));
    expect(await table()).toEqual([...hiHello, { role: "user", content: "Where?" }, { role: "assistant", content: "In Sofia" }]);
  });

  it("3. Example 3: Hi/Hello! in the table, question = It's fine?, answer = He said \"yes\"", async () => {
    await fillHiHello();
    await saveExchange(db, "It's fine?", 'He said "yes"');
    expect(await table()).toEqual([...hiHello, { role: "user", content: "It's fine?" }, { role: "assistant", content: 'He said "yes"' }]);
  });
});
