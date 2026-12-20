# Paginate Products

**Task ID:** EXPRESS-008 · **File:** `src/express/task8/task8.ts` · **Tests:** `npm run test:express:8` · **Server:** `npm run dev:express:8`

## REQUIREMENT

Write `GET /products?page=2&pageSize=3`: return `200` with the products of that page (order added) and `pagination: { page, pageSize, totalItems, totalPages }`. `page` is a whole number `>= 1` (default 1), `pageSize` a whole number 1–50 (default 5), `totalPages = Math.ceil(totalItems / pageSize)`. A page after the last → `"data": []`. Invalid `page` or `pageSize` → `400` `{ "error": "<any message>" }`. Page 2 of size 3 starts at index `(2 - 1) * 3 = 3`.

The app in every example has 8 products, p1 … p8.

## Example 1

```text
INPUT:  GET /products
OUTPUT: 200 { "data": [ p1, p2, p3, p4, p5 ],
              "pagination": { "page": 1, "pageSize": 5, "totalItems": 8, "totalPages": 2 } }
```

## Example 2

```text
INPUT:  GET /products?page=2&pageSize=3
OUTPUT: 200 { "data": [ p4, p5, p6 ],
              "pagination": { "page": 2, "pageSize": 3, "totalItems": 8, "totalPages": 3 } }
```

## Example 3

```text
INPUT:  GET /products?page=2
OUTPUT: 200 { "data": [ p6, p7, p8 ], "pagination": { "page": 2, "pageSize": 5, "totalItems": 8, "totalPages": 2 } }
```

**Explanation:** the last page can be shorter.

## Example 4

```text
INPUT:  GET /products?page=3
OUTPUT: 200 { "data": [], "pagination": { "page": 3, "pageSize": 5, "totalItems": 8, "totalPages": 2 } }
```

## Example 5

```text
INPUT:  GET /products?page=0   (or ?page=abc, ?page=1.5)
OUTPUT: 400 { "error": "page must be a whole number >= 1" }
```

## Example 6

```text
INPUT:  GET /products?pageSize=0   (or ?pageSize=51)
OUTPUT: 400 { "error": "pageSize must be 1-50" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:8` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
