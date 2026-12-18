// Repro of WORK-004: runs the classifier eval and shows the cases that are wrong. Run it: npm run try:work:4
import { parseCategory } from "../shop-assistant/classifier";
import { CLASSIFIER_CASES, classifierScore } from "../shop-assistant/evals/classifier-cases";

for (const c of CLASSIFIER_CASES) {
  const got = parseCategory(c.modelOutput);
  if (got !== c.expected) console.log(`wrong: ${JSON.stringify(c.modelOutput).padEnd(22)} → ${got.padEnd(8)} expected ${c.expected}   (${c.ticket})`);
}
console.log(`OUTPUT:   eval: ${classifierScore(parseCategory)}/${CLASSIFIER_CASES.length} right`);
console.log("EXPECTED: eval: 19/20 right");
