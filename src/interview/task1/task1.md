# Courses of Every Student

**Task ID:** INT-001 · **Level:** 1 · **File:** `src/interview/task1/task1.ts` · **Tests:** `npm run test:interview:1`

You have three lists. `enrollments` connects the other two: one row means "this student takes this course".

## coursesByStudent(students, courses, enrollments)

**REQUIREMENT:** Return every student's name with the titles of their courses. Keep the order of `students`, and the order of `enrollments` for the titles. A student without courses gets `[]`.

**INPUT:**

```
students:    s1 Ana, s2 Boris, s3 Vera
courses:     c1 Math, c2 Art
enrollments: s1-c1, s1-c2, s2-c1
```

**OUTPUT:**

```
[
  { name: "Ana", courses: ["Math", "Art"] },
  { name: "Boris", courses: ["Math"] },
  { name: "Vera", courses: [] },
]
```
