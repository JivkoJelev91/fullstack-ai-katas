// Runs your function with one example from task10.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:10   Example 2: npm run try:basics:10 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { documentsByUser } from "./task10";

const users = [{ id: "u1" }, { id: "u2" }, { id: "u3" }];
const documents = [{ id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" }];
const access = [{ userId: "u1", documentId: "d1" }, { userId: "u2", documentId: "d1" }, { userId: "u1", documentId: "d2" }];

await tryExample(1, {
  1: () => documentsByUser(users, documents, access),
  2: () => documentsByUser(users, documents, [{ userId: "u1", documentId: "d2" }, { userId: "u1", documentId: "d1" }]),
  3: () => documentsByUser(users, documents, []),
  4: () => documentsByUser([], documents, []),
});
