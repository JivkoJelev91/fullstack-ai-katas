/**
 * BASIC-004: Read JSON from the Model
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:basics:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// zod is installed. ticketSchema.safeParse(value) returns { success, data }.
import { z } from "zod";

export const ticketSchema = z.object({
  category: z.enum(["billing", "bug", "other"]),
  urgent: z.boolean(),
});

export type Ticket = z.infer<typeof ticketSchema>;

function tryParseJSONObject(jsonString: string): unknown {
  try {
    return JSON.parse(jsonString);
  } catch {
    return null;
  }
}

export function readTicket(text: string): Ticket | null {
  const json = text.replace("```json", "").replace("```", "");
  const ticket = ticketSchema.safeParse(tryParseJSONObject(json));
  return ticket.success ? ticket.data : null;
}
