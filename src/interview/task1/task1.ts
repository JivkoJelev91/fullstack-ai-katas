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
  /** The id of a student in `students`. */
  studentId: string;
  /** The id of a course in `courses`. */
  courseId: string;
}

export interface StudentCourses {
  name: string;
  courses: string[];
}

// ============================================================================
// YOUR CODE: only inside this function.
// students, courses: the two lists. enrollments: which student takes which course.
// ============================================================================

export function coursesByStudent(students: Student[], courses: Course[], enrollments: Enrollment[]): StudentCourses[] {
  throw new Error("Not implemented: coursesByStudent");
}
