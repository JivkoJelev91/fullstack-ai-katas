/**
 * AI-003: Send a Picture
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:ai:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export type Part = { type: "text"; text: string } | { type: "image"; url: string };
export type OpenAIPart = { type: "text"; text: string } | { type: "image_url"; image_url: { url: string } };

export function toOpenAI(parts: Part[]): OpenAIPart[] {
  throw new Error("Not implemented: toOpenAI");
}
