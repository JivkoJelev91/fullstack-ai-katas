/**
 * AGENT-006: Cut a Long Tool Result
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:agents:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { AgentMessage } from "../shared/tool-chat";

// ============================================================================
// YOUR CODE: only inside this function.
// typeof result === "string" says if it is a string. text.slice(0, n) gives the first n characters.
// ============================================================================
export function toolMessage(callId: string, result: unknown, maxChars: number): AgentMessage {
  throw new Error("Not implemented: toolMessage");
}
