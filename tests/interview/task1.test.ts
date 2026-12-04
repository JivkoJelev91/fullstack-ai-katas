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

  it.each([
    ["nobody has courses", [], [[], [], []]],
    ["everybody has Art", ["s1-c2", "s2-c2", "s3-c2"], [["Art"], ["Art"], ["Art"]]],
    ["only Vera has courses", ["s3-c1", "s3-c2"], [[], [], ["Math", "Art"]]],
  ] as Array<[string, string[], string[][]]>)("%s", (_name, rows, expected) => {
    const enrollments = rows.map((row) => ({ studentId: row.split("-")[0]!, courseId: row.split("-")[1]! }));
    expect(coursesByStudent(students, courses, enrollments).map((student) => student.courses)).toEqual(expected);
  });

  it("keeps the order of the students", () => {
    expect(coursesByStudent([...students].reverse(), courses, []).map((student) => student.name)).toEqual(["Vera", "Boris", "Ana"]);
  });
});
