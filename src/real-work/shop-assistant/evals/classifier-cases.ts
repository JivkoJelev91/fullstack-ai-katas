// 20 real tickets of last week, with what the model answered (recorded) and the right category (checked by a person).
// Never change these to make the eval pass: they are what the model really says.
import type { Category } from "../classifier";

export interface ClassifierCase {
  ticket: string;
  modelOutput: string;
  expected: Category;
}

export const CLASSIFIER_CASES: ClassifierCase[] = [
  { ticket: "I was charged twice for order A-1001.", modelOutput: "billing", expected: "billing" },
  { ticket: "Where is my parcel? It's been a week.", modelOutput: "Shipping", expected: "shipping" },
  { ticket: "How do I send back the shoes?", modelOutput: "returns\n", expected: "returns" },
  { ticket: "The invoice has the wrong address.", modelOutput: "Billing.", expected: "billing" },
  { ticket: "Do you ship to Greece?", modelOutput: "shipping", expected: "shipping" },
  { ticket: "Can I get my money back for the jacket?", modelOutput: " returns ", expected: "returns" },
  { ticket: "Your website is slow today.", modelOutput: "other", expected: "other" },
  { ticket: "My card was declined but the money is gone.", modelOutput: "Category: billing", expected: "billing" },
  { ticket: "The courier left the box in the rain.", modelOutput: "SHIPPING", expected: "shipping" },
  { ticket: "I want to return a gift.", modelOutput: "Returns.", expected: "returns" },
  { ticket: "Do you have a shop in Plovdiv?", modelOutput: "Other", expected: "other" },
  { ticket: "Please change the VAT number on my bill.", modelOutput: "billing", expected: "billing" },
  { ticket: "Tracking says delivered, but nothing came.", modelOutput: "shipping.", expected: "shipping" },
  { ticket: "The return label doesn't print.", modelOutput: "Category: returns", expected: "returns" },
  { ticket: "Hi, I love your shop!", modelOutput: "other.", expected: "other" },
  { ticket: "Why is there a 4 euro fee?", modelOutput: "Billing", expected: "billing" },
  { ticket: "Can you deliver on Saturday?", modelOutput: "Shipping\n", expected: "shipping" },
  { ticket: "The refund for A-1002 never came.", modelOutput: "returns", expected: "returns" },
  { ticket: "I need help with my account password.", modelOutput: "Other.", expected: "other" },
  { ticket: "Is the 50 euro free shipping also for Romania?", modelOutput: "billing", expected: "shipping" },
];

/** How many cases parse to the right category. */
export function classifierScore(parse: (text: string) => Category): number {
  return CLASSIFIER_CASES.filter((c) => parse(c.modelOutput) === c.expected).length;
}
