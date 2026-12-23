/**
 * BASIC-010: Who Can Read What
 * Specification: ./task10.md (in this folder)
 * Run the tests: npm run test:basics:10
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface User {
  id: string;
}

export interface Document {
  id: string;
  title: string;
}

/** This user can read this document. */
export interface Access {
  userId: string;
  documentId: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// users: who is there. documents: { id, title }. access: one row = this user can read this document.
// Return an object: { [user id]: [titles] }.
// ============================================================================

export function documentsByUser(users: User[], documents: Document[], access: Access[]): Record<string, string[]> {
  throw new Error("Not implemented: documentsByUser");
}
