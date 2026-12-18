# Fill a Prompt Template

**Task ID:** BASIC-023 · **Level:** 1 · **File:** `src/ai-basics/task23/task23.ts` · **Tests:** `npm run test:basics:23`

A real app doesn't write every prompt by hand. It keeps one **template** with places to fill, like `{name}`, and fills them for every user. If a value is missing, the model would see `{name}` and answer nonsense, so the app must stop before it calls the model.

## Explanation

`text.replace(pattern, fn)` finds every match of a regular expression and puts in its place what `fn` returns. With the `g` flag it finds all matches, not only the first. `fn` gets the whole match first (`"{name}"`) and then what is inside the brackets of the pattern (`"name"`).

The pattern for a place to fill is already in the starter: `PLACEHOLDER` finds `{` + letters, digits or `_` + `}`.

## fillTemplate(template, values)

**REQUIREMENT:** Return the template with every `{name}` replaced by `values[name]`.

- The same name can be in the template several times: replace every one.
- A name that is not in `values` → throw an `Error` with the message `Missing value: <name>`. With several missing names, use the first one in the template.
- Values that the template doesn't use are ignored.
- A template without `{...}` is returned as it is.

**INPUT:**

```
template: "Hello {name}, your order {order} is {status}."
values:   { name: "Ana", order: "A1", status: "shipped" }
```

**OUTPUT:** `"Hello Ana, your order A1 is shipped."`

| template | values | OUTPUT |
| --- | --- | --- |
| `"{name}, {name}!"` | `{ name: "Ivo" }` | `"Ivo, Ivo!"` |
| `"Hi {name}"` | `{ name: "Ana", city: "Sofia" }` | `"Hi Ana"` |
| `"Hi {name} from {city}"` | `{ name: "Ana" }` | throws `Missing value: city` |
| `"No places here."` | `{}` | `"No places here."` |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:23`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:23`, your logs are under every test, in the lines that start with `LOG:`.
