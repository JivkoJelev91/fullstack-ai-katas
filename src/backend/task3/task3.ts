/**
 * BACKEND-003: Create a Table
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:backend:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// ============================================================================
// HELPERS: ready, don't change it. The table users, with one column id.
// ============================================================================
export const createUsers = `
  CREATE TABLE users (
    id TEXT PRIMARY KEY
  )
`;

// ============================================================================
// YOUR CODE: replace the SELECT with CREATE TABLE messages (...).
// Columns are separated by commas: name TYPE RULES, name TYPE RULES, ...
// ============================================================================
export const createMessages = `
  SELECT 'write your CREATE TABLE here'
`;
