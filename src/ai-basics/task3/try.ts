// Runs your function with the example from task3.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:3   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { fitHistory } from "./task3";

const messages = [{ text: "A", tokens: 1 }, { text: "B", tokens: 5 }, { text: "C", tokens: 2 }, { text: "D", tokens: 3 }];

await tryIt(() => fitHistory(messages, 6), [{ text: "C", tokens: 2 }, { text: "D", tokens: 3 }]);
