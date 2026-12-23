// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:1   Example 2: npm run try:interview:1 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { coursesByStudent } from "./task1";

await tryExample(1, {
  1: () => coursesByStudent([
  { id: "s1", name: "Ana" },
  { id: "s2", name: "Boris" },
  { id: "s3", name: "Vera" },
], [
  { id: "c1", title: "Math" },
  { id: "c2", title: "Art" },
], [
  { studentId: "s1", courseId: "c1" },
  { studentId: "s1", courseId: "c2" },
  { studentId: "s2", courseId: "c1" },
]),
  2: () => coursesByStudent([
  { id: "s1", name: "Ana" },
  { id: "s2", name: "Boris" },
  { id: "s3", name: "Vera" },
], [
  { id: "c1", title: "Math" },
  { id: "c2", title: "Art" },
], [
  { studentId: "s3", courseId: "c2" },
  { studentId: "s3", courseId: "c1" },
  { studentId: "s1", courseId: "c2" },
]),
  3: () => coursesByStudent([
  { id: "s9", name: "Mila" },
  { id: "s4", name: "Ivan" },
], [
  { id: "c5", title: "Music" },
  { id: "c7", title: "Sport" },
  { id: "c8", title: "History" },
], [
  { studentId: "s4", courseId: "c7" },
  { studentId: "s9", courseId: "c7" },
  { studentId: "s4", courseId: "c5" },
]),
});
