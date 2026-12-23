/**
 * AGENT-002: May It Run
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:agents:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Tool {
  right: string;
  dangerous: boolean;
}

// ============================================================================
// YOUR CODE: only inside this function.
// userRights.includes(right) says if the user has a right.
// ============================================================================

export function checkTool(userRights: string[], tool: Tool, approved: boolean): "denied" | "ask" | "run" {
  throw new Error("Not implemented: checkTool");
}
