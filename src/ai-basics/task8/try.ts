// Runs your function with the example from task8.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:8   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { findBest } from "./task8";

const documents = [{ id: "cats", vector: [0, 1] }, { id: "refunds", vector: [1, 0] }, { id: "prices", vector: [4, 3] }];

await tryIt(() => findBest([1, 0], documents, 2), ["refunds", "prices"]);
