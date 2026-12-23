/**
 * BACKEND-011: Rate Limiting
 * Specification: ./task11.md (in this folder)
 * Run the tests: npm run test:backend:11
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export function createLimiter(limit: number) {
  // users.get(userId) is the minute of this user: { start, count } (undefined before their first request).
  const users = new Map<string, { start: number; count: number }>();

  return {
    // ========================================================================
    // YOUR CODE: only inside allow.
    // ========================================================================
    allow(userId: string, now: number): boolean {
      throw new Error("Not implemented: allow");
    },
  };
}
