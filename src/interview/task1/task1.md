# Courses of Every Student

**Task ID:** INT-001 · **File:** `src/interview/task1/task1.ts` · **Tests:** `npm run test:interview:1` · **Try:** F5 or `npm run try:interview:1`

## REQUIREMENT

A student can take many courses, and a course can have many students, so a third list connects them: one item in `enrollments` means "this student takes this course". Write `coursesByStudent(students, courses, enrollments)`: return one item `{ name, courses }` for every student.

- The students are in the order of `students`.
- `courses` has the titles of the student's courses, in the order of `enrollments`.
- A student without courses gets `courses: []`.

## Example 1

```text
INPUT:  students    = [
                        { id: "s1", name: "Ana" },
                        { id: "s2", name: "Boris" },
                        { id: "s3", name: "Vera" },
                      ]
        courses     = [
                        { id: "c1", title: "Math" },
                        { id: "c2", title: "Art" },
                      ]
        enrollments = [
                        { studentId: "s1", courseId: "c1" },
                        { studentId: "s1", courseId: "c2" },
                        { studentId: "s2", courseId: "c1" },
                      ]
OUTPUT: [
          { name: "Ana", courses: ["Math", "Art"] },
          { name: "Boris", courses: ["Math"] },
          { name: "Vera", courses: [] },
        ]
```

**Explanation:** Ana (s1) has two enrollments, Boris (s2) one, and Vera (s3) none.

## Example 2

```text
INPUT:  students    = [
                        { id: "s1", name: "Ana" },
                        { id: "s2", name: "Boris" },
                        { id: "s3", name: "Vera" },
                      ]
        courses     = [
                        { id: "c1", title: "Math" },
                        { id: "c2", title: "Art" },
                      ]
        enrollments = [
                        { studentId: "s3", courseId: "c2" },
                        { studentId: "s3", courseId: "c1" },
                        { studentId: "s1", courseId: "c2" },
                      ]
OUTPUT: [
          { name: "Ana", courses: ["Art"] },
          { name: "Boris", courses: [] },
          { name: "Vera", courses: ["Art", "Math"] },
        ]
```

**Explanation:** Vera's first enrollment is c2, so Art comes before Math.

## Example 3

```text
INPUT:  students    = [
                        { id: "s9", name: "Mila" },
                        { id: "s4", name: "Ivan" },
                      ]
        courses     = [
                        { id: "c5", title: "Music" },
                        { id: "c7", title: "Sport" },
                        { id: "c8", title: "History" },
                      ]
        enrollments = [
                        { studentId: "s4", courseId: "c7" },
                        { studentId: "s9", courseId: "c7" },
                        { studentId: "s4", courseId: "c5" },
                      ]
OUTPUT: [
          { name: "Mila", courses: ["Sport"] },
          { name: "Ivan", courses: ["Sport", "Music"] },
        ]
```

**Explanation:** Mila is first in `students`, so she is first in OUTPUT. Nobody takes History.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:interview:1` (or open `task1.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:1 2`.
