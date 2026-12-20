# Courses of Every Student

**Task ID:** INT-001 · **File:** `src/interview/task1/task1.ts` · **Tests:** `npm run test:interview:1`

## REQUIREMENT

`enrollments` connects the other two lists: one row = "this student takes this course". Write `coursesByStudent(students, courses, enrollments)`: return `{ name, courses }` for every student in the order of `students`, with the course titles in the order of `enrollments`. A student without courses gets `[]`.

## Example 1

```text
INPUT:  students    = s1 Ana, s2 Boris, s3 Vera
        courses     = c1 Math, c2 Art
        enrollments = s1-c1, s1-c2, s2-c1
OUTPUT: [ { name: "Ana", courses: ["Math", "Art"] },
          { name: "Boris", courses: ["Math"] },
          { name: "Vera", courses: [] } ]
```
