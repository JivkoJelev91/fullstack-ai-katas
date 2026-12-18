// Runs your function with the example from task16.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:16   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { findRegressions } from "./task16";

const before = [{ id: "e1", passed: true }, { id: "e2", passed: true }, { id: "e3", passed: false }];
const after = [{ id: "e3", passed: true }, { id: "e2", passed: false }, { id: "e1", passed: true }, { id: "e4", passed: false }];

await tryIt(() => findRegressions(before, after), ["e2"]);
