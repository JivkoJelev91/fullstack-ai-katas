import { describe, expect, it } from "vitest";
import { coursesByStudent } from "../../src/interview/task1/task1";

const students = [
  { id: "s1", name: "Ana" },
  { id: "s2", name: "Boris" },
  { id: "s3", name: "Vera" },
];
const courses = [
  { id: "c1", title: "Math" },
  { id: "c2", title: "Art" },
];

describe("INT-001", () => {
  it("returns every student with their courses", () => {
    const enrollments = [
      { studentId: "s1", courseId: "c1" },
      { studentId: "s1", courseId: "c2" },
      { studentId: "s2", courseId: "c1" },
    ];
    expect(coursesByStudent(students, courses, enrollments)).toEqual([
      { name: "Ana", courses: ["Math", "Art"] },
      { name: "Boris", courses: ["Math"] },
      { name: "Vera", courses: [] },
    ]);
  });

  it("keeps the order of the enrollments", () => {
    const enrollments = [
      { studentId: "s1", courseId: "c2" },
      { studentId: "s1", courseId: "c1" },
    ];
    expect(coursesByStudent(students, courses, enrollments)[0]).toEqual({ name: "Ana", courses: ["Art", "Math"] });
  });

  it("returns an empty list for no students", () => {
    expect(coursesByStudent([], courses, [])).toEqual([]);
  });
});
