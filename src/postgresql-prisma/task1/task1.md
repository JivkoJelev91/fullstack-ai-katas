# Library Catalog Data Access Layer

**Task ID:** PRISMA-001 · **File:** `src/postgresql-prisma/task1/task1.ts` · **Tests:** `npm run test:prisma:1`

Write 6 functions that read and write authors and books with Prisma.

## REQUIREMENT

- The tables `Author` and `Book` already exist in `prisma/schema.prisma`. An author has many books.
- Each function gets a `PrismaClient` as `db`. Use it, and don't create your own client.
- The tests need a test database. See "Database setup" in `README.md` (check it with `npm run db:test:check`).

**The records**

| Author      | Who sets it                                  |
| ----------- | -------------------------------------------- |
| `id`        | Database (auto-increment)                    |
| `name`      | You (trimmed)                                |
| `email`     | You (trimmed + lower-cased), unique          |
| `createdAt` | Database (`@default(now())`)                 |

| Book            | Who sets it                                |
| --------------- | ------------------------------------------ |
| `id`            | Database (auto-increment)                  |
| `title`         | You (trimmed)                              |
| `isbn`          | You (hyphens and spaces removed), unique   |
| `publishedYear` | You                                        |
| `authorId`      | You                                        |
| `createdAt`     | Database                                   |

**Errors**

Throw these classes from `src/shared/errors.ts`:

| Error           | When                                                   |
| --------------- | ------------------------------------------------------ |
| `ValidationError` | Input breaks a rule                                   |
| `NotFoundError`   | The author or book doesn't exist                      |
| `ConflictError`   | Duplicate email or ISBN, or deleting an author who still has books |

Don't let raw Prisma errors escape, and don't write anything to the database when you throw.

**Validation**

| Field           | Rule                                                 |
| --------------- | ---------------------------------------------------- |
| `name`          | 1–100 characters after trimming                      |
| `email`         | looks like `local@domain.tld`, no spaces             |
| `title`         | 1–200 characters after trimming                      |
| `isbn`          | exactly 13 digits after removing hyphens and spaces  |
| `publishedYear` | integer from 1450 to the current year                |
| `page`          | integer ≥ 1 (default `1`)                            |
| `pageSize`      | integer 1–50 (default `10`)                          |

**Functions**

| Function | Returns | Throws |
| -------- | ------- | ------ |
| `createAuthor(db, { name, email })` | the new `Author` | `ValidationError`, `ConflictError` (email taken) |
| `createBook(db, { title, isbn, publishedYear, authorId })` | the new `Book` | `ValidationError`, `NotFoundError` (no author), `ConflictError` (ISBN taken) |
| `getAuthorWithBooks(db, authorId)` | the author + `books` array, sorted by `publishedYear` descending, then `title` A→Z | `NotFoundError` |
| `listBooks(db, { authorId?, search?, page?, pageSize? })` | `{ items, total, page, pageSize, totalPages }` | `ValidationError` (bad page/pageSize) |
| `updateBook(db, bookId, { title?, publishedYear?, authorId? })` | the updated `Book` | `ValidationError` (bad value, or no fields given), `NotFoundError` (no book or no author) |
| `deleteAuthor(db, authorId)` | nothing | `NotFoundError`, `ConflictError` (author still has books) |

**`listBooks` details:**
- `authorId` keeps only that author's books.
- `search` keeps books whose title contains the text, ignoring case. It is trimmed first, and blank means no filter.
- Items are sorted by `id` ascending. Each item is a `Book` plus `author: { id, name }`, without the email.
- `total` is the number of matching books. `totalPages` is `Math.ceil(total / pageSize)`.
- Use `skip`/`take` so the database does the paging.

## Example 1: `createAuthor`

```text
DATABASE before the call:
  authors = []
  books = []

INPUT:  input = { name: "  Ursula K. Le Guin ", email: " Ursula@Example.COM " }
OUTPUT: { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com", createdAt: Date }
```

**Explanation:** the name is trimmed, the email trimmed and lower-cased.

## Example 2: `createAuthor`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = []

INPUT:  input = { name: "Someone", email: "URSULA@example.com" }
OUTPUT: throws ConflictError
```

**Explanation:** in lower case it is the same email.

## Example 3: `createAuthor`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = []

INPUT:  input = { name: "", email: "nope" }
OUTPUT: throws ValidationError
```

**Explanation:** the name is empty and the email has no `@`.

## Example 4: `createBook`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = []

INPUT:  input = { title: "The Dispossessed", isbn: "978-0-06-051275-4", publishedYear: 1974, authorId: 1 }
OUTPUT: { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1, createdAt: Date }
```

**Explanation:** hyphens are removed from the ISBN.

## Example 5: `createBook`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  input = { title: "Ghost", isbn: "9780000000001", publishedYear: 2000, authorId: 999 }
OUTPUT: throws NotFoundError
```

**Explanation:** there is no author 999.

## Example 6: `getAuthorWithBooks`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  authorId = 1
OUTPUT: { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com", createdAt: Date,
          books: [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1, createdAt: Date } ] }
```

**Explanation:** author 1 has one book.

## Example 7: `listBooks`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  query = { search: "dispo", pageSize: 5 }
OUTPUT: { items: [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1,
                     createdAt: Date, author: { id: 1, name: "Ursula K. Le Guin" } } ],
          total: 1, page: 1, pageSize: 5, totalPages: 1 }
```

**Explanation:** `search` ignores case; the author has no email in the item.

## Example 8: `listBooks`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  query = { pageSize: 51 }
OUTPUT: throws ValidationError
```

**Explanation:** `pageSize` is at most 50.

## Example 9: `updateBook`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  bookId = 1, changes = { title: "  The Dispossessed (2nd ed.) " }
OUTPUT: { id: 1, title: "The Dispossessed (2nd ed.)", isbn: "9780060512754", publishedYear: 1974, authorId: 1, createdAt: Date }
```

**Explanation:** only the title was given, so only it changes. It is trimmed.

## Example 10: `updateBook`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed (2nd ed.)", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  bookId = 1, changes = {}
OUTPUT: throws ValidationError
```

**Explanation:** there is nothing to change.

## Example 11: `updateBook`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed (2nd ed.)", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  bookId = 999, changes = { title: "x" }
OUTPUT: throws NotFoundError
```

**Explanation:** there is no book 999.

## Example 12: `deleteAuthor`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed (2nd ed.)", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  authorId = 1
OUTPUT: throws ConflictError
```

**Explanation:** author 1 still has a book.

## Example 13: `deleteAuthor`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" },
              { id: 2, name: "Someone Else", email: "someone.else@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed (2nd ed.)", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  authorId = 2
OUTPUT: undefined
```

**Explanation:** author 2 has no books, so the author is deleted. The function returns nothing.

## Example 14: `deleteAuthor`

```text
DATABASE before the call:
  authors = [ { id: 1, name: "Ursula K. Le Guin", email: "ursula@example.com" } ]
  books = [ { id: 1, title: "The Dispossessed (2nd ed.)", isbn: "9780060512754", publishedYear: 1974, authorId: 1 } ]

INPUT:  authorId = 999
OUTPUT: throws NotFoundError
```

**Explanation:** there is no author 999.

## Rules

- Don't change `prisma/schema.prisma` or the function signatures.
- Edit only `task1.ts`. Do not change the tests.
