// Runs your function with the example from task10.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:10   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { documentsByUser } from "./task10";

const users = [{ id: "u1" }, { id: "u2" }, { id: "u3" }];
const documents = [{ id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" }];
const access = [{ userId: "u1", documentId: "d1" }, { userId: "u2", documentId: "d1" }, { userId: "u1", documentId: "d2" }];

await tryIt(() => documentsByUser(users, documents, access), { u1: ["Prices", "Salaries"], u2: ["Prices"], u3: [] });
