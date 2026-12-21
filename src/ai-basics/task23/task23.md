# Fill a Prompt Template

**Task ID:** BASIC-023 · **File:** `src/ai-basics/task23/task23.ts` · **Tests:** `npm run test:basics:23` · **Try:** F5 or `npm run try:basics:23`

## REQUIREMENT

An app keeps one prompt template with places like `{name}` and fills them for every user. Write `fillTemplate(template, values)`: replace every `{name}` with `values[name]` (the same name can be there several times). A name missing in `values` → throw `Error("Missing value: <name>")` for the first missing one. Unused values are ignored. `PLACEHOLDER` (the regex) is in the starter; `replace` with the `g` flag and a function replaces every match.

## Example 1

```text
INPUT:  template = "Hello {name}, your order {order} is {status}."
        values   = { name: "Ana", order: "A1", status: "shipped" }
OUTPUT: "Hello Ana, your order A1 is shipped."
```

## Example 2

```text
INPUT:  template = "{name}, {name}!", values = { name: "Ivo" }
OUTPUT: "Ivo, Ivo!"
```

## Example 3

```text
INPUT:  template = "Hi {name}", values = { name: "Ana", city: "Sofia" }
OUTPUT: "Hi Ana"
```

**Explanation:** `city` is not used, so it is ignored.

## Example 4

```text
INPUT:  template = "Hi {name} from {city}", values = { name: "Ana" }
OUTPUT: throws Error("Missing value: city")
```

## Example 5

```text
INPUT:  template = "[{note}]", values = { note: "" }
OUTPUT: "[]"
```

**Explanation:** an empty value is still a value.

## See your logs

Put `console.log` anywhere in `task23.ts`, then run `npm run try:basics:23` (or open `task23.ts` and press **F5**). It calls `fillTemplate` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:23 2`.
