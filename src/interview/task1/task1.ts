/**
 * INT-001: Courses of Every Student
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:interview:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Student {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  title: string;
}

export interface Enrollment {
  studentId: string;
  courseId: string;
}

export interface StudentCourses {
  name: string;
  courses: string[];
}

export function coursesByStudent(students: Student[], courses: Course[], enrollments: Enrollment[]): StudentCourses[] {
  throw new Error("Not implemented: coursesByStudent");
}
