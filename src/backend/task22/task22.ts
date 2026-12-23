/**
 * BACKEND-022: Read the Settings
 * Specification: ./task22.md (in this folder)
 * Run the tests: npm run test:backend:22
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Config {
  port: number;
  databaseUrl: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// Number("42") turns a text into a number.
// ============================================================================

export function loadConfig(env: Record<string, string | undefined>): Config {
  throw new Error("Not implemented: loadConfig");
}
