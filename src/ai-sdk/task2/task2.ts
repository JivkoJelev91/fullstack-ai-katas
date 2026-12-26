/**
 * SDK-002: Typed Output
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:sdk:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Output, generateText, type LanguageModel } from "ai";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string(),
  company: z.string(),
});

export type Contact = z.infer<typeof contactSchema>;

// ============================================================================
// YOUR CODE: only inside this function.
// email: the text of the email. model: the model; pass it to generateText.
// How the AI SDK is called with an output schema:
//   const result = await generateText({ model, prompt, output: Output.object({ schema }) });
//   result.output   the object, already checked with the schema
// ============================================================================

export async function readContact(email: string, model: LanguageModel): Promise<Contact> {
  const result = await generateText({
    model,
    prompt: email,
    output: Output.object({ schema: contactSchema }),
  });

  return result.output;
}
