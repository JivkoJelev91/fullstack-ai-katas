/**
 * AGENT-001: Describe a Tool
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:agents:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { z } from "zod";
import type { ToolSpec } from "../shared/tool-chat";

export interface Tool {
  name: string;
  description: string;
  schema: z.ZodType;
}

export function describeTools(tools: Tool[]): ToolSpec[] {
  throw new Error("Not implemented: describeTools");
}
