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

export function readTicket(text: string): Ticket | null {
  throw new Error("Not implemented: readTicket");
}
