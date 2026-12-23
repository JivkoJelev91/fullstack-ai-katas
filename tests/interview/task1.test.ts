import { describe, expect, it } from "vitest";
import { coursesByStudent } from "../../src/interview/task1/task1";

// Tests 1-3 are the examples in task1.md, with the same data. Every test checks only what coursesByStudent returns.
// npm run test:interview:1 1 runs only test 1; npm run try:interview:1 1 runs the same call without the tests.

describe("INT-001", () => {
  it("1. Example 1: Ana has 2 courses, Boris 1, Vera 0", () => {
    expect(coursesByStudent([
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
])).toEqual([
  { name: "Ana", courses: ["Math", "Art"] },
  { name: "Boris", courses: ["Math"] },
  { name: "Vera", courses: [] },
]);
  });

  it("2. Example 2: the courses are in the order of the enrollments", () => {
    expect(coursesByStudent([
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
])).toEqual([
  { name: "Ana", courses: ["Art"] },
  { name: "Boris", courses: [] },
  { name: "Vera", courses: ["Art", "Math"] },
]);
  });

  it("3. Example 3: the students are in the order of students", () => {
    expect(coursesByStudent([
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
])).toEqual([
  { name: "Mila", courses: ["Sport"] },
  { name: "Ivan", courses: ["Sport", "Music"] },
]);
  });
});
