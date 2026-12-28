/**
 * BACKEND-003: Create a Table
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:backend:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { SqlExecutor } from "../shared";

export interface Message {
  id: string;
  user_id: string;
  role: string;
  content: string | null;
}

// ============================================================================
// EXAMPLE with another table: every line is one column: name, type, rules.
//
//   CREATE TABLE books (
//     id        TEXT PRIMARY KEY,                               two books can't have the same id
//     author_id TEXT NOT NULL REFERENCES authors(id),           required, and must be an id in the table authors
//     language  TEXT NOT NULL CHECK (language IN ('bg', 'en'))  required, and only 'bg' or 'en'
//   )
//
// A comma after every column, but not after the last one.
// ============================================================================

// db: the database. It already has the table users(id).
// rows: the messages to save, in this order.
export async function saveMessages(db: SqlExecutor, rows: Message[]): Promise<Message[]> {
  // YOUR CODE: write the CREATE TABLE messages (...) between the two backticks.
  const createTable = `

  `;

  // READY, don't change it: creates your table, saves every row in it and returns the whole table.
  await db.query(createTable);
  for (const row of rows) {
    await db.query("INSERT INTO messages (id, user_id, role, content) VALUES ($1, $2, $3, $4)", [row.id, row.user_id, row.role, row.content]);
  }
  const result = await db.query<Message>("SELECT * FROM messages ORDER BY id");
  return result.rows;
}
