// More code examples in the theory: one short program for every new command or trick that a task of the part needs
// and the main example (examples.js) does not show. Same rules: another situation than the task, never its solution,
// the OUTPUT in comments. Key = the part's `id` in theory.js, or its English title when it has no `id`.
// Which command each task needs is in tests/support/theory-needs.json; `node tests/support/audit-tasks.mjs .` checks it.
window.MORE_EXAMPLES = {
  prisma: {
    "Load more: pages with a cursor": [
      {
        say: [
          "Как се разбира дали има още: на екрана се показват 2 книги, но от базата искаш една повече. Дойде ли и третата, има следваща страница. Самата тя не се показва.",
          "How to know if there is more: the screen shows 2 books, but you ask the database for one more. If the third one comes, there is a next page. That extra one is not shown.",
        ],
        code: `const SHOWN = 2;
const rows = await db.book.findMany({
  orderBy: { id: "asc" },
  take: SHOWN + 1, // една повече / one more
  select: { title: true },
});

console.log(rows.length > SHOWN); // → true, има още / there is more
console.log(rows.slice(0, SHOWN)); // тези се показват / these are shown
// → [ { title: 'Epic of the Forgotten' }, { title: 'Under the Yoke' } ]`,
      },
    ],
    "Deleting with everything inside": [
      {
        say: [
          "`deleteMany` трие само редовете, които отговарят на **всички** условия, и казва колко са били. Ако няма такъв ред, връща 0 и не хвърля грешка.",
          "`deleteMany` deletes only the rows that fit **all** conditions and says how many there were. If there is no such row, it returns 0 and doesn't throw.",
        ],
        code: `// PEN се продава (active: true) / PEN is on sale (active: true)
const first = await db.product.deleteMany({ where: { sku: "PEN", active: false } });
console.log(first); // → { count: 0 }, второто условие не е вярно / the second condition is not true

const second = await db.product.deleteMany({ where: { sku: "PEN", active: true } });
console.log(second); // → { count: 1 }`,
      },
    ],
  },
  rag: {
    "The two halves of RAG": [
      {
        say: [
          "Опашка: `push` слага в края, а `length` казва колко чакат сега.",
          "A queue: `push` puts at the end, and `length` says how many are waiting now.",
        ],
        code: `const line = ["Ana"];

line.push("Boris");
console.log(line); // → [ 'Ana', 'Boris' ]
console.log(line.length); // → 2, Boris е втори / Boris is second`,
      },
      {
        say: [
          "Два списъка в един и същ ред се свързват по мястото: първият резултат е за първото име.",
          "Two lists in the same order are connected by the place: the first result belongs to the first name.",
        ],
        code: `const names = ["Ana", "Boris"];
const points = [12, 7];

names.forEach((name, index) => console.log(index, name, points[index]));
// → 0 Ana 12
// → 1 Boris 7`,
      },
    ],
    "Embedding: meaning as numbers": [
      {
        say: [
          "Готовата функция смята така: умножаваш числата на едно и също място, събираш ги и делиш на двете дължини, умножени една по друга. Дължината на един вектор е корен от сбора на квадратите.",
          "The ready function works like this: you multiply the numbers in the same place, add them up and divide by the two lengths multiplied together. The length of one vector is the square root of the sum of the squares.",
        ],
        code: `const vector = [6, 8];

let sum = 0;
for (const number of vector) sum += number * number; // 36 + 64

console.log(Math.sqrt(sum)); // → 10, дължината / the length`,
      },
    ],
    "Search: the closest k": [
      {
        say: [
          "Същото без база: подреждаш копие от най-голямото число и взимаш първите 2.",
          "The same without a database: you sort a copy, the biggest number first, and take the first 2.",
        ],
        code: `const hotels = [
  { name: "Roma", stars: 3 },
  { name: "Lux", stars: 5 },
  { name: "Sea", stars: 4 },
];

const best = [...hotels].sort((a, b) => b.stars - a.stars).slice(0, 2);
console.log(best.map((hotel) => hotel.name)); // → [ 'Lux', 'Sea' ]
console.log(hotels[0]?.name); // → Roma, оригиналът не е пипнат / the original is unchanged`,
      },
    ],
    "How big is a chunk": [
      {
        say: [
          "Парчета по 3 дни, които повтарят 1: всяко следващо започва 3 − 1 = 2 дни по-късно. Последното е излишно, защото ден 7 вече е в предишното.",
          "Chunks of 3 days that repeat 1: each next one starts 3 − 1 = 2 days later. The last one is extra, because day 7 is already in the one before.",
        ],
        code: `const days = [1, 2, 3, 4, 5, 6, 7];

for (let start = 0; start < days.length; start += 2) {
  console.log(days.slice(start, start + 3));
}
// → [ 1, 2, 3 ]
// → [ 3, 4, 5 ]
// → [ 5, 6, 7 ]
// → [ 7 ]   ✗ излишно / extra`,
      },
      {
        say: [
          "Делене по заглавия: минаваш подред и помниш последната група. Ново заглавие отваря нова група, всичко друго влиза в последната (`at(-1)`). Тук заглавията са дните, а числата се събират.",
          "Splitting by headings: you go in order and remember the last group. A new heading opens a new group, everything else goes into the last one (`at(-1)`). Here the headings are the days, and the numbers are added up.",
        ],
        code: `const lines = "* Mon\\n3\\n5\\n* Tue\\n2".split("\\n");
const days: { day: string; total: number }[] = [];

for (const line of lines) {
  if (line.startsWith("* ")) days.push({ day: line.slice(2), total: 0 });
  else days.at(-1)!.total += Number(line);
}
console.log(days); // → [ { day: 'Mon', total: 8 }, { day: 'Tue', total: 2 } ]`,
      },
    ],
    "Permissions first, then search": [
      {
        say: [
          "Събиране по човек: всеки започва с празен списък, после редовете се добавят при своя човек. Вера няма редове и остава с празен списък.",
          "Collecting by person: everyone starts with an empty list, then each row is added to its person. Vera has no rows and stays with an empty list.",
        ],
        code: `const days: Record<string, string[]> = { ana: [], boris: [], vera: [] };
const visits = [
  { who: "ana", day: "Mon" },
  { who: "boris", day: "Mon" },
  { who: "ana", day: "Fri" },
];

for (const visit of visits) days[visit.who]?.push(visit.day);
console.log(days); // → { ana: [ 'Mon', 'Fri' ], boris: [ 'Mon' ], vera: [] }`,
      },
      {
        say: [
          "Филтър за Qdrant: в `must` е списъкът с правила и всички трябва да са верни. `value` значи „точно това“, `any` значи „едно от тези“.",
          "A filter for Qdrant: `must` is the list of rules, and all of them must be true. `value` means \"exactly this\", `any` means \"one of these\".",
        ],
        code: `// хотели в Рим с 4 или 5 звезди / hotels in Rome with 4 or 5 stars
const filter = {
  must: [
    { key: "city", match: { value: "Rome" } },
    { key: "stars", match: { any: [4, 5] } },
  ],
};
console.log(filter.must.length); // → 2, и двете трябва да са верни / both must be true`,
      },
    ],
    "An answer from the sources, with citations": [
      {
        say: [
          "Номериране на редове: мястото в масива е от 0, а номерът за човека е от 1.",
          "Numbering lines: the place in the array starts from 0, and the number for people starts from 1.",
        ],
        code: `const songs = ["Imagine", "Yesterday"];

console.log(songs.map((song, index) => index + 1 + ") " + song).join("\\n"));
// → 1) Imagine
// → 2) Yesterday`,
      },
      {
        say: [
          "`matchAll` намира всички съвпадения в текста (накрая на regex-а трябва `g`). Това, което е в скоби `( )`, е в `match[1]`. Скоба, която е част от текста, се пише с `\\` отпред.",
          "`matchAll` finds every match in the text (the regex needs `g` at the end). What is inside `( )` is in `match[1]`. A bracket that is part of the text is written with `\\` in front.",
        ],
        code: `const text = "Rooms (12) and (7) are free.";

for (const match of text.matchAll(/\\((\\d+)\\)/g)) {
  console.log(match[0], Number(match[1]));
}
// → (12) 12
// → (7) 7`,
      },
      {
        say: [
          "Проверка на цитат: `includes` търси точно същите думи, със същите главни букви.",
          "Checking a quote: `includes` looks for exactly the same words, with the same capital letters.",
        ],
        code: `const source = "The pool opens at 9.";

console.log(source.includes("opens at 9")); // → true
console.log(source.includes("opens at 10")); // → false, измислен цитат / an invented quote`,
      },
    ],
    "Hybrid search": [
      {
        say: [
          "Събиране на точки от няколко места: `Map` пази сбора за всяко име. `?? 0` е за име, което се среща за пръв път. После подреждаш двойките по точките.",
          "Adding points from several places: a `Map` keeps the sum for every name. `?? 0` is for a name that comes for the first time. Then you sort the pairs by the points.",
        ],
        code: `const games: [string, number][] = [["Ana", 3], ["Boris", 5], ["Ana", 4]];
const total = new Map<string, number>();

for (const [name, points] of games) total.set(name, (total.get(name) ?? 0) + points);
console.log([...total].sort((a, b) => b[1] - a[1]));
// → [ [ 'Ana', 7 ], [ 'Boris', 5 ] ]`,
      },
    ],
    "Order the found chunks again (reranking)": [
      {
        say: [
          "Оценката стои заедно с нещото, за което е: пазиш двойки, подреждаш двойките и накрая взимаш само името.",
          "The score stays together with the thing it is for: you keep pairs, sort the pairs, and at the end take only the name.",
        ],
        code: `const ratingOf = async (film: string) => film.length; // измислена оценка / an invented score

const pairs: { film: string; rating: number }[] = [];
for (const film of ["Up", "Titanic", "Cars"]) pairs.push({ film, rating: await ratingOf(film) });

pairs.sort((a, b) => b.rating - a.rating);
console.log(pairs[0]); // → { film: 'Titanic', rating: 7 }
console.log(pairs.map((pair) => pair.film)); // → [ 'Titanic', 'Cars', 'Up' ]`,
      },
    ],
    "Only what changed": [
      {
        say: [
          "`Object.keys` дава имената на полетата подред, а `in` казва дали едно поле го има.",
          "`Object.keys` gives the names of the fields in order, and `in` says if a field is there.",
        ],
        code: `const prices = { tea: 2, cake: 5 };

console.log(Object.keys(prices)); // → [ 'tea', 'cake' ]
console.log("tea" in prices); // → true
console.log("soup" in prices); // → false`,
      },
    ],
  },
  agents: {
    "A tool: the model asks, the code does": [
      {
        say: [
          "Функцията се намира по името си в обект. Непознато име дава `undefined`, а не грешка, затова се проверява преди викането.",
          "The function is found by its name in an object. An unknown name gives `undefined`, not an error, so you check it before you call.",
        ],
        code: `const actions: Record<string, (n: number) => number> = {
  double: (n) => n * 2,
  half: (n) => n / 2,
};

console.log(actions["double"]?.(10)); // → 20
console.log(actions["triple"]); // → undefined, няма такава / there is no such function`,
      },
      {
        say: [
          "`z.toJSONSchema` превръща zod схема в JSON Schema, която моделът разбира. Полето с `optional()` не е в `required`.",
          "`z.toJSONSchema` turns a zod schema into JSON Schema, which the model understands. The field with `optional()` is not in `required`.",
        ],
        code: `import { z } from "zod";

const room = z.object({ beds: z.number(), view: z.string().optional() });

const schema = z.toJSONSchema(room);
console.log(schema.properties); // → { beds: { type: 'number' }, view: { type: 'string' } }
console.log(schema.required); // → [ 'beds' ]`,
      },
    ],
    "The agent loop": [
      {
        say: [
          "Цикъл с лимит: спира щом дойде добър отговор, или когато опитите свършат.",
          "A loop with a limit: it stops when a good answer comes, or when the tries run out.",
        ],
        code: `function roll(dice: number[], maxRolls: number) {
  for (let i = 0; i < maxRolls; i++) {
    if (dice[i] === 6) return "six on roll " + (i + 1);
  }
  throw new Error("No six"); // цикълът свърши / the loop ended
}

console.log(roll([2, 5, 6], 5)); // → six on roll 3
// roll([2, 5, 6], 2) → Error: No six`,
      },
    ],
    "Dangerous actions: permission and approval": [
      {
        say: [
          "За да продължи после, агентът помни докъде е стигнал: номера на следващата стъпка, като отметка в книга. Викаш същата функция пак и тя тръгва оттам, не от началото.",
          "To go on later, the agent remembers how far it got: the number of the next step, like a bookmark. You call the same function again and it starts from there, not from the beginning.",
        ],
        code: `const pages = ["one", "two", "STOP", "four"];
const bookmark = { next: 0 };

function read() {
  while (bookmark.next < pages.length) {
    const page = pages[bookmark.next];
    bookmark.next++;
    if (page === "STOP") return "waiting";
    console.log(page);
  }
  return "done";
}

console.log(read()); // → one, two, waiting
console.log(read()); // → four, done`,
      },
    ],
    "Memory: summarize the old part": [
      {
        say: [
          "`slice` с минус дели списъка на старите и последните 2.",
          "`slice` with a minus splits the list into the old ones and the last 2.",
        ],
        code: `const days = ["Mon", "Tue", "Wed", "Thu"];

console.log(days.slice(0, -2)); // → [ 'Mon', 'Tue' ]
console.log(days.slice(-2)); // → [ 'Wed', 'Thu' ]`,
      },
    ],
    "A router: the right agent": [
      {
        say: [
          "`find` връща `undefined`, когато няма такъв. С `??` казваш какво да се вземе тогава.",
          "`find` returns `undefined` when there is none. With `??` you say what to take then.",
        ],
        code: `const languages = [{ code: "en" }, { code: "bg" }];

const known = languages.find((language) => language.code === "bg") ?? languages[0];
const unknown = languages.find((language) => language.code === "xx") ?? languages[0];
console.log(known, unknown); // → { code: 'bg' } { code: 'en' }`,
      },
    ],
    "Helpers with a clean context (subagents, orchestrator)": [
      {
        say: [
          "Грешката се хваща при всеки поотделно, затова един счупен не спира другите.",
          "The error is caught for each one separately, so one broken helper doesn't stop the others.",
        ],
        code: `const temperature = async (city: string) => {
  if (city === "Atlantis") throw new Error("unknown city");
  return "21 degrees";
};

for (const city of ["Rome", "Atlantis", "Oslo"]) {
  try {
    console.log(city, await temperature(city));
  } catch (error) {
    console.log(city, (error as Error).message);
  }
}
// → Rome 21 degrees
// → Atlantis unknown city
// → Oslo 21 degrees`,
      },
    ],
    "Slow work goes to a queue": [
      {
        say: [
          "Провалена задача: опитът се брои и тя отива в **края** на опашката. Затова dog е преди втория опит за cat.",
          "A failed job: the try is counted and the job goes to the **end** of the queue. So dog comes before the second try of cat.",
        ],
        code: `const waiting = ["cat", "dog"];
const tries: Record<string, number> = { cat: 0, dog: 0 };

while (waiting.length > 0) {
  const name = waiting.shift()!;
  tries[name]!++;
  const failed = name === "cat" && tries[name] === 1; // само първия път / only the first time
  console.log(name, failed ? "failed" : "ok");
  if (failed) waiting.push(name);
}
// → cat failed
// → dog ok
// → cat ok`,
      },
    ],
    "A new plan after a failure": [
      {
        say: [
          "При грешка цикълът спира: `try` е около целия цикъл, затова третата стъпка не тръгва. Направеното дотогава остава.",
          "On an error the loop stops: `try` is around the whole loop, so the third step doesn't start. What was done before stays.",
        ],
        code: `const done: string[] = [];
const steps = ["wash", "BURN", "serve"];

try {
  for (const step of steps) {
    if (step === "BURN") throw new Error("too hot");
    done.push(step);
  }
} catch (error) {
  console.log((error as Error).message); // → too hot
}
console.log(done); // → [ 'wash' ]`,
      },
    ],
    "A long tool result": [
      {
        say: [
          "Дължината казва колко липсва. Обект първо става текст с `JSON.stringify`, защото само текст има букви за рязане.",
          "The length says how much is missing. An object first becomes text with `JSON.stringify`, because only a text has letters to cut.",
        ],
        code: `const text = JSON.stringify({ city: "Rome" });

console.log(text, text.length); // → {"city":"Rome"} 15
console.log(text.slice(0, 7), "+", text.length - 7, "more"); // → {"city" + 8 more`,
      },
    ],
  },
  mcp: {
    "Resources and prompts": [
      {
        say: [
          "Шаблон за много адреси: `list` казва кои ги има, а последната функция връща един от тях. Частта в `{sku}` идва във `variables.sku`.",
          "A template for many addresses: `list` says which ones there are, and the last function returns one of them. The `{sku}` part comes in `variables.sku`.",
        ],
        code: `import { ResourceTemplate } from "@modelcontextprotocol/server";

server.registerResource(
  "product",
  new ResourceTemplate("shop://{sku}", {
    list: async () => ({ resources: [{ uri: "shop://pen", name: "Blue pen" }] }),
  }),
  { description: "A product" },
  async (uri, variables) => ({ contents: [{ uri: uri.href, text: "You asked for " + variables.sku }] }),
);

// await client.readResource({ uri: "shop://pen" })
// → { contents: [{ uri: "shop://pen", text: "You asked for pen" }] }`,
      },
      {
        say: [
          "Prompt: `argsSchema` казва какво попълва човекът, а функцията връща готовото съобщение за модела.",
          "A prompt: `argsSchema` says what the person fills in, and the function returns the ready message for the model.",
        ],
        code: `import { z } from "zod";

server.registerPrompt(
  "translate",
  { description: "Translate a word", argsSchema: z.object({ word: z.string() }) },
  ({ word }) => ({
    messages: [{ role: "user", content: { type: "text", text: "Translate to French: " + word } }],
  }),
);

// await client.getPrompt({ name: "translate", arguments: { word: "cat" } })
// → { messages: [{ role: "user", content: { type: "text", text: "Translate to French: cat" } }] }`,
      },
    ],
    "Many servers at once": [
      {
        say: [
          "Делене само при **първия** знак: `indexOf` дава мястото му, а `slice` взима двете части. `split` би разрязал и часа.",
          "Splitting only at the **first** sign: `indexOf` gives its place, and `slice` takes the two parts. `split` would cut the time too.",
        ],
        code: `const line = "start::10::30";
const at = line.indexOf("::");

console.log(line.slice(0, at)); // → start
console.log(line.slice(at + 2)); // → 10::30
console.log(line.split("::")); // → [ 'start', '10', '30' ]   ✗`,
      },
      {
        say: [
          "`Object.entries` минава през обект и дава името и стойността заедно.",
          "`Object.entries` goes through an object and gives the name and the value together.",
        ],
        code: `const shops = { rome: ["pizza", "pasta"], oslo: ["fish"] };

for (const [city, foods] of Object.entries(shops)) console.log(city, foods.length);
// → rome 2
// → oslo 1`,
      },
    ],
  },
  langgraph: {
    "LangChain: parts joined with pipe": [
      {
        say: [
          "Всяка част може да се пробва сама с `invoke`. Prompt-ът има и правило за модела (`system`), а parser-ът взима само текста от съобщението.",
          "Every part can be tried alone with `invoke`. The prompt also has a rule for the model (`system`), and the parser takes only the text from the message.",
        ],
        code: `import { AIMessage } from "@langchain/core/messages";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";

const rules = ChatPromptTemplate.fromMessages([
  ["system", "You are a {animal}."],
  ["human", "Say hi"],
]);
const filled = await rules.invoke({ animal: "cat" });
console.log(filled.messages[0]?.content); // → You are a cat.

const text = await new StringOutputParser().invoke(new AIMessage("Meow!"));
console.log(text); // → Meow!`,
      },
    ],
    "A retriever: the part that searches": [
      {
        say: [
          "Свой retriever: пишеш само `_getRelevantDocuments`, а LangChain го вика от `invoke`. Този не търси, а винаги връща един и същ документ.",
          "Your own retriever: you write only `_getRelevantDocuments`, and LangChain calls it from `invoke`. This one doesn't search, it always returns the same document.",
        ],
        code: `import { Document } from "@langchain/core/documents";
import { BaseRetriever } from "@langchain/core/retrievers";

class HoursRetriever extends BaseRetriever {
  lc_namespace = ["hotel"];
  override async _getRelevantDocuments(question: string) {
    return [new Document({ pageContent: "Asked: " + question + " The pool opens at 9." })];
  }
}

const found = await new HoursRetriever().invoke("Pool?");
console.log(found[0]?.pageContent); // → Asked: Pool? The pool opens at 9.`,
      },
    ],
    "Memory: checkpoint and reducer": [
      {
        say: [
          "Графът от горния пример. Паметта се дава на `compile` като `checkpointer`; без нея всяко викане започва отначало.",
          "The graph from the example above. The memory is given to `compile` as `checkpointer`; without it every call starts from zero.",
        ],
        code: `import { Annotation, END, MemorySaver, START, StateGraph } from "@langchain/langgraph";

const State = Annotation.Root({
  visits: Annotation<number>({ reducer: (old, update) => old + update, default: () => 0 }),
});

const graph = new StateGraph(State)
  .addNode("welcome", () => ({})) // нищо не променя / changes nothing
  .addEdge(START, "welcome")
  .addEdge("welcome", END)
  .compile({ checkpointer: new MemorySaver() });

const vera = { configurable: { thread_id: "vera" } };
await graph.invoke({ visits: 1 }, vera);
console.log(await graph.invoke({ visits: 1 }, vera)); // → { visits: 2 }`,
      },
    ],
    "Two steps at once": [
      {
        say: [
          "Разделяне в LangGraph: две стрелки от `START`, затова чаят и тостът се правят заедно. Тук двата пътя не се събират, а просто свършват.",
          "Splitting in LangGraph: two edges from `START`, so the tea and the toast are made together. Here the two paths don't join, they just end.",
        ],
        code: `import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

const State = Annotation.Root({ tea: Annotation<string>, toast: Annotation<string> });

const breakfast = new StateGraph(State)
  .addNode("makeTea", () => ({ tea: "hot" }))
  .addNode("makeToast", () => ({ toast: "crispy" }))
  .addEdge(START, "makeTea")
  .addEdge(START, "makeToast")
  .addEdge("makeTea", END)
  .addEdge("makeToast", END)
  .compile();

console.log(await breakfast.invoke({})); // → { tea: 'hot', toast: 'crispy' }`,
      },
    ],
  },
  evals: {
    "An eval: tests for something that isn't exact": [
      {
        say: [
          "Броене по група: всяка група има свой брояч. `?? 0` е за първия път, когато броячът още го няма.",
          "Counting by group: every group has its own counter. `?? 0` is for the first time, when the counter isn't there yet.",
        ],
        code: `const animals = ["cat", "dog", "cat"];
const count: Record<string, number> = {};

for (const animal of animals) count[animal] = (count[animal] ?? 0) + 1;
console.log(count); // → { cat: 2, dog: 1 }`,
      },
    ],
    "What got worse": [
      {
        say: [
          "Когато два списъка са в различен ред, единият става `Map` по id. После намираш всеки ред веднага, където и да е бил.",
          "When two lists are in a different order, one becomes a `Map` by id. Then you find every row at once, wherever it was.",
        ],
        code: `const lastYear = [{ id: "tea", price: 2 }, { id: "cake", price: 5 }];
const priceOf = new Map(lastYear.map((item) => [item.id, item.price]));

console.log(priceOf.get("cake")); // → 5
console.log(priceOf.get("soup")); // → undefined, нямало го е / it wasn't there`,
      },
    ],
    "A model as a judge": [
      {
        say: [
          "Четене на отговор с точна форма: махаш празните места, проверяваш началото със `startsWith` и взимаш останалото със `slice`.",
          "Reading an answer in a fixed form: you remove the spaces, check the start with `startsWith` and take the rest with `slice`.",
        ],
        code: `const text = "\\nCITY: Rome\\n".trim();
const start = "CITY: ";

console.log(text.startsWith(start)); // → true
console.log(text.slice(start.length)); // → Rome`,
      },
    ],
    "Did the search find the right one": [
      {
        say: [
          "`findIndex` дава мястото на първото, което отговаря, броено от 0. Ако няма такова, дава −1.",
          "`findIndex` gives the place of the first one that fits, counted from 0. If there is none, it gives −1.",
        ],
        code: `const queue = ["Ana", "Boris", "Vera"];

console.log(queue.findIndex((name) => name.startsWith("B"))); // → 1, втори в опашката / second in the queue
console.log(queue.findIndex((name) => name.startsWith("X"))); // → -1`,
      },
    ],
    "May it be released": [
      {
        say: [
          "Два обекта с еднакви полета се сравняват поле по поле: взимаш имената от единия и четеш стойността и от двата.",
          "Two objects with the same fields are compared field by field: you take the names from one and read the value from both.",
        ],
        code: `const monday: Record<string, number> = { tea: 10, cake: 4 };
const tuesday: Record<string, number> = { tea: 7, cake: 6 };

for (const name of Object.keys(monday)) console.log(name, tuesday[name]! - monday[name]!);
// → tea -3
// → cake 2`,
      },
    ],
  },
  production: {
    "Prompt injection": [
      {
        say: [
          "Търсене на фраза без значение от главните букви: текстът първо става с малки. `some` казва дали поне едно от нещата отговаря.",
          "Looking for a phrase when capital letters don't matter: the text is made lower case first. `some` says if at least one of the things fits.",
        ],
        code: `const mail = "You WON a Prize";

console.log(mail.includes("won")); // → false
console.log(mail.toLowerCase().includes("won")); // → true
console.log([3, 8, 12].some((number) => number > 10)); // → true, 12`,
      },
    ],
    "Personal data doesn't go to the model": [
      {
        say: [
          "`replace` с функция: тя се вика за всяко съвпадение и това, което върне, влиза на мястото му. Затова всяко може да се смени с нещо различно.",
          "`replace` with a function: it is called for every match, and what it returns goes in its place. So each one can be replaced with something different.",
        ],
        code: `let count = 0;
const text = "cat and dog and cat".replace(/cat|dog/g, (animal) => {
  count++;
  return animal.toUpperCase() + count;
});
console.log(text); // → CAT1 and DOG2 and CAT3`,
      },
    ],
    "A rate limit": [
      {
        say: [
          "За всеки човек се пазят две неща: кога е започнала неговата минута и колко заявки има в нея. Дали минутата е свършила, е едно изваждане.",
          "Two things are kept for every person: when their minute started and how many requests are in it. Whether the minute is over is one subtraction.",
        ],
        code: `const minutes = new Map([["ana", { start: 100, count: 3 }]]);
const ana = minutes.get("ana")!;

console.log(130 - ana.start >= 60); // → false, още е същата минута / still the same minute
console.log(160 - ana.start >= 60); // → true, минутата свърши / the minute is over
console.log(minutes.get("boris")); // → undefined, още няма заявки / no requests yet`,
      },
    ],
    "Keys and tokens": [
      {
        say: [
          "Подпис (HMAC): хеш, за който трябва и тайна. Друг текст или друга тайна дават друг подпис. `timingSafeEqual` сравнява два подписа безопасно, но хвърля грешка, ако дължините са различни.",
          "A signature (HMAC): a hash that also needs a secret. Another text or another secret gives another signature. `timingSafeEqual` compares two signatures safely, but it throws if the lengths are different.",
        ],
        code: `import { createHmac, timingSafeEqual } from "node:crypto";

const sign = (text: string, secret: string) => createHmac("sha256", secret).update(text).digest();

const sent = sign("pay 10", "my-secret");
console.log(sent.length); // → 32, винаги / always
console.log(timingSafeEqual(sent, sign("pay 10", "my-secret"))); // → true
console.log(timingSafeEqual(sent, sign("pay 99", "my-secret"))); // → false, текстът е сменен / the text was changed`,
      },
      {
        say: [
          "Обект → JSON → base64url и обратно. Времето в JWT е в секунди, а `Date.now()` е в милисекунди.",
          "An object → JSON → base64url and back. The time in a JWT is in seconds, and `Date.now()` is in milliseconds.",
        ],
        code: `const part = Buffer.from(JSON.stringify({ room: 7 })).toString("base64url");
console.log(part); // → eyJyb29tIjo3fQ
console.log(JSON.parse(Buffer.from(part, "base64url").toString())); // → { room: 7 }

console.log(Math.floor(1767225600500 / 1000)); // → 1767225600`,
      },
      {
        say: [
          "Дължините на два подписа (в байтове) се сравняват с обикновено `===`. Първо това, защото `timingSafeEqual` хвърля грешка при различни дължини.",
          "The lengths of two signatures (in bytes) are compared with a normal `===`. This comes first, because `timingSafeEqual` throws when the lengths are different.",
        ],
        code: `import { timingSafeEqual } from "node:crypto";

const long = Buffer.from("blue car");
const short = Buffer.from("blue");
console.log(long.length, short.length); // → 8 4
console.log(long.length === short.length); // → false

try {
  timingSafeEqual(long, short);
} catch (error) {
  console.log((error as Error).name); // → RangeError
}`,
      },
    ],
    "Settings and Docker": [
      {
        say: [
          "Липсваща настройка е `undefined`. Проверката е първият ред на приложението, а `??` дава стойност, когато настройката не е задължителна.",
          "A missing setting is `undefined`. The check is the first line of the app, and `??` gives a value when the setting is not required.",
        ],
        code: `const env: Record<string, string | undefined> = { MAIL_KEY: "k-1" };

if (!env.MAIL_KEY) throw new Error("MAIL_KEY is missing"); // тук го има / here it is there
console.log(env.LANGUAGE ?? "en"); // → en, няма я / it is missing`,
      },
      {
        lang: "sh",
        say: [
          "`Dockerfile` за малка програма на Python. Всеки ред е една стъпка: от какво започваш, в коя папка си, какво копираш, какво инсталираш, с кой потребител и с какво тръгва.",
          "A `Dockerfile` for a small Python program. Every line is one step: what you start from, which folder you are in, what you copy, what you install, which user runs it and what starts it.",
        ],
        code: `FROM python:3.13-alpine
WORKDIR /bot
COPY requirements.txt ./
# преди кода: библиотеките се слагат пак само ако този файл се смени
# before the code: the libraries are installed again only if this file changes
RUN pip install -r requirements.txt
COPY bot ./bot
ENV LANGUAGE=en
EXPOSE 9000
USER nobody
CMD ["python", "bot/main.py"]`,
      },
    ],
    "A log and a trace": [
      {
        say: [
          "Middleware, който мери времето. `finish` идва, когато отговорът е изпратен; `next()` пуска заявката напред веднага.",
          "A middleware that measures the time. `finish` comes when the response has been sent; `next()` lets the request go on at once.",
        ],
        code: `app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => console.log("sent after", Date.now() - start, "ms"));
  next();
});
// GET /slow → sent after 52 ms   (различно всеки път / differs every time)`,
      },
      {
        say: [
          "Span в span: `boil` е вътре в `make tea`, затова в дървото е под него. При грешка span-ът се отбелязва с `ERROR`, а `finally` го затваря и при успех, и при грешка.",
          "A span in a span: `boil` is inside `make tea`, so in the tree it is under it. On an error the span is marked with `ERROR`, and `finally` ends it both on success and on an error.",
        ],
        code: `import { SpanStatusCode } from "@opentelemetry/api";

await tracer.startActiveSpan("make tea", async (tea) => {
  await tracer.startActiveSpan("boil", async (boil) => {
    try {
      throw new Error("no water");
    } catch {
      boil.setStatus({ code: SpanStatusCode.ERROR });
    } finally {
      boil.end();
    }
  });
  tea.end();
});
// make tea
// └ boil   ERROR`,
      },
      {
        say: [
          "Каквото върне функцията вътре, това връща и `startActiveSpan`. Така резултатът излиза навън.",
          "What the function inside returns is what `startActiveSpan` returns. So the result gets out.",
        ],
        code: `const cup = await tracer.startActiveSpan("make tea", async (span) => {
  span.end();
  return "tea";
});
console.log(cup); // → tea`,
      },
      {
        say: [
          "Да отбележиш грешка и да я пуснеш нататък: `throw error` в `catch` хвърля същата грешка пак, и я хваща този, който е извикал функцията.",
          "To note an error and let it go on: `throw error` in `catch` throws the same error again, and the one who called the function catches it.",
        ],
        code: `function openDoor() {
  try {
    throw new Error("no key");
  } catch (error) {
    console.log("noted");
    throw error;
  }
}

try {
  openDoor();
} catch (error) {
  console.log((error as Error).message);
}
// → noted
// → no key`,
      },
    ],
    "How fast is it: p95": [
      {
        say: [
          "Мястото: процентът от броя, закръглен нагоре с `Math.ceil`. Местата са от 1, а масивът брои от 0.",
          "The place: the percent of the count, rounded up with `Math.ceil`. The places start from 1, and the array counts from 0.",
        ],
        code: `const heights = [150, 160, 170, 180, 190]; // вече са подредени / already sorted

const place = Math.ceil(0.5 * heights.length); // 2.5 → 3
console.log(place); // → 3, третият / the third one
console.log(heights[2]); // → 170, третият е с index 2 / the third one has index 2`,
      },
    ],
    "Cheaper: a cache": [
      {
        say: [
          "`Map` като cache: `has` пита дали го има, `set` записва, `get` чете, `delete` маха.",
          "A `Map` as a cache: `has` asks if it is there, `set` saves, `get` reads, `delete` removes.",
        ],
        code: `const weather = new Map<string, string>();

console.log(weather.has("Rome")); // → false
weather.set("Rome", "sunny");
console.log(weather.get("Rome")); // → sunny
weather.delete("Rome");
console.log(weather.has("Rome")); // → false`,
      },
      {
        say: [
          "В `Map` може да стои и promise, още преди да е готов. Който го вземе, го чака с `await`.",
          "A `Map` can hold a promise too, even before it is ready. Whoever takes it waits for it with `await`.",
        ],
        code: `const slowCake = async () => "cake";

const oven = new Map<string, Promise<string>>();
oven.set("table 5", slowCake()); // без await / no await
console.log(oven.get("table 5") instanceof Promise); // → true
console.log(await oven.get("table 5")); // → cake`,
      },
      {
        say: [
          "`finally` се изпълнява и при успех, и при грешка. Затова там се чисти: лампата се гаси и когато вечерята изгори.",
          "`finally` runs both on success and on an error. So this is where you clean up: the light goes off even when the dinner burns.",
        ],
        code: `let light = "off";

async function cook(burn: boolean) {
  light = "on";
  try {
    if (burn) throw new Error("burned");
    console.log("dinner is ready");
  } finally {
    light = "off";
  }
}

await cook(false); // → dinner is ready
console.log(light); // → off
await cook(true).catch((error: Error) => console.log(error.message)); // → burned
console.log(light); // → off`,
      },
    ],
    "A new model for a few first": [
      {
        say: [
          "`%` дава остатъка при делене. Остатъкът при делене на 10 е последната цифра.",
          "`%` gives the remainder of a division. The remainder of dividing by 10 is the last digit.",
        ],
        code: `console.log(347 % 10); // → 7
console.log(40 % 10); // → 0`,
      },
    ],
  },
  work: {
    "A regression: what changed?": [
      {
        say: [
          "Един и същ отговор може да е написан различно. Чистиш го стъпка по стъпка, преди да го сравниш: краищата, буквите, после излишната дума отпред.",
          "The same answer can be written differently. You clean it step by step before you compare it: the ends, the letters, then the extra word in front.",
        ],
        code: `const answer = "  Size: XL\\n";

const clean = answer.trim().toLowerCase().replace(/^size:\\s*/, "");
console.log(clean); // → xl
console.log(["s", "m", "xl"].includes(clean)); // → true`,
      },
    ],
    "A decision with numbers": [
      {
        say: [
          "Подреждане по две неща: първо по цена. Ако цените са равни, разликата е 0 и `||` минава на второто, повечето звезди.",
          "Sorting by two things: first by price. If the prices are equal, the difference is 0 and `||` goes on to the second one, more stars.",
        ],
        code: `const hotels = [
  { name: "Lux", price: 90, stars: 5 },
  { name: "Roma", price: 50, stars: 3 },
  { name: "Sea", price: 50, stars: 4 },
];

hotels.sort((a, b) => a.price - b.price || b.stars - a.stars);
console.log(hotels.map((hotel) => hotel.name)); // → [ 'Sea', 'Roma', 'Lux' ]`,
      },
    ],
  },
  project: {
    "Step 2: security": [
      {
        say: ["Паролата не се пази. Пази се hash с случаен `salt`, затова две еднакви пароли изглеждат различно в базата.", "The password isn't kept. A hash with a random `salt` is, so two equal passwords look different in the database."],
        code: `import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const salt = randomBytes(16).toString("hex");
const saved = scryptSync("blue-whale", salt, 64).toString("hex"); // salt + saved → the database

const same = (password: string) => timingSafeEqual(scryptSync(password, salt, 64), Buffer.from(saved, "hex"));
console.log(same("blue-whale"), same("red-whale")); // → true false`,
      },
      {
        say: ["Cookie: браузърът го праща сам с всяка следваща заявка. С `httpOnly` кодът на страницата не може да го прочете.", "A cookie: the browser sends it by itself with every next request. With `httpOnly` the code of the page can't read it."],
        code: `res.cookie("theme", "dark", { httpOnly: true, sameSite: "lax", maxAge: 60_000 });

// the next request
const theme = /(?:^|; )theme=([^;]+)/.exec(req.headers.cookie ?? "")?.[1]; // → "dark"`,
      },
    ],
    "Step 5: documents and search": [
      {
        say: ["Вектори в Postgres с Prisma. Тя не познава типа `vector`, затова тези две заявки са със SQL. `<=>` е разстоянието: 0 е същото.", "Vectors in Postgres with Prisma. It doesn't know the type `vector`, so these two queries are SQL. `<=>` is the distance: 0 is the same."],
        code: `const [vector] = await embed(["Rain on the roof"]);
await db.$executeRaw\`INSERT INTO "Song" (genre, text, vector)
  VALUES (\${"jazz"}, \${"Rain on the roof"}, \${JSON.stringify(vector)}::vector)\`;

const [wanted] = await embed(["roof in the rain"]);
const songs = await db.$queryRaw\`SELECT text, vector <=> \${JSON.stringify(wanted)}::vector AS distance
  FROM "Song" WHERE genre = \${"jazz"} ORDER BY distance LIMIT 5\`;
// → [ { text: 'Rain on the roof', distance: 0.25 }, ... ]`,
      },
      {
        say: [
          "Делене при един или повече празни редове, дори когато в тях има интервали. `split(\"\\n\\n\")` тук оставя празно парче.",
          "Splitting at one or more empty lines, even when there are spaces in them. `split(\"\\n\\n\")` leaves an empty piece here.",
        ],
        code: `const poem = "Roses\\n\\n\\n\\nViolets\\n  \\nSugar";

console.log(poem.split("\\n\\n")); // → [ 'Roses', '', 'Violets\\n  \\nSugar' ]   ✗
console.log(poem.split(/\\n\\s*\\n/)); // → [ 'Roses', 'Violets', 'Sugar' ]   ✓`,
      },
    ],
  },
  finetuning: {
    "Data is everything": [
      {
        say: [
          "Счупен ред хвърля грешка. `try` е **вътре** в цикъла, затова се пропуска само този ред и цикълът продължава.",
          "A broken line throws. `try` is **inside** the loop, so only that line is skipped and the loop goes on.",
        ],
        code: `for (const line of ["1", "{oops", "3"]) {
  try {
    console.log(JSON.parse(line));
  } catch {
    console.log("skipped");
  }
}
// → 1
// → skipped
// → 3`,
      },
      {
        say: [
          "`Set` помни какво вече е видяно: `has` пита, `add` добавя.",
          "A `Set` remembers what was already seen: `has` asks, `add` adds.",
        ],
        code: `const seen = new Set<string>();

seen.add("ana");
console.log(seen.has("ana")); // → true, вече е минала / already seen
console.log(seen.has("boris")); // → false`,
      },
    ],
    "Training is long: polling": [
      {
        say: [
          "Когато не знаеш колко пъти ще питаш, цикълът е `while (true)` и се излиза от него отвътре.",
          "When you don't know how many times you will ask, the loop is `while (true)` and you leave it from the inside.",
        ],
        code: `const doors = ["closed", "closed", "open"];
let knocks = 0;

while (true) {
  const door = doors[knocks];
  knocks++;
  if (door === "open") break;
}
console.log(knocks); // → 3`,
      },
    ],
    "The training file": [
      {
        say: [
          "`join` слага текста само **между** нещата, не и след последното.",
          "`join` puts the text only **between** the items, not after the last one.",
        ],
        code: `const lines = [{ n: 1 }, { n: 2 }].map((item) => JSON.stringify(item));

console.log(lines.join("\\n"));
// → {"n":1}
// → {"n":2}`,
      },
    ],
    "Some examples for the test": [
      {
        say: [
          "Всяко N-то: `%` дава остатъка при делене, а 0 значи, че се дели точно. Броенето е от 1, затова се ползва `index + 1`.",
          "Every N-th one: `%` gives the remainder of a division, and 0 means it divides exactly. The counting starts from 1, so you use `index + 1`.",
        ],
        code: `["Mon", "Tue", "Wed", "Thu"].forEach((day, index) => {
  console.log(day, (index + 1) % 2);
});
// → Mon 1
// → Tue 0
// → Wed 1
// → Thu 0`,
      },
    ],
  },
  interview: {
    "Live coding: 45 minutes": [
      {
        say: [
          "Два помощника за почти всяка такава задача: `Set` помни какво вече си преброил, `Map` пази по едно число за всеки.",
          "Two helpers for almost every such task: a `Set` remembers what you already counted, a `Map` keeps one number for everyone.",
        ],
        code: `const seen = new Set(["ticket-1"]);
console.log(seen.has("ticket-1")); // → true, вече е броен / already counted

const left = new Map([["ana", 10]]); // колко ѝ остават / how many she has left
const used = Math.min(left.get("ana") ?? 0, 4); // не повече от останалото / not more than what is left
left.set("ana", (left.get("ana") ?? 0) - used);
console.log(left.get("ana")); // → 6`,
      },
    ],
    "Connected lists: always the same steps": [
      {
        say: [
          "Най-голямото число от списък. Нулата отпред е за празния списък: без нея резултатът е `-Infinity`.",
          "The biggest number of a list. The zero in front is for the empty list: without it the result is `-Infinity`.",
        ],
        code: `const none: number[] = [];

console.log(Math.max(0, ...[3, 9, 4])); // → 9
console.log(Math.max(0, ...none)); // → 0
console.log(Math.max(...none)); // → -Infinity   ✗`,
      },
    ],
    "The tasks that come up for AI roles": [
      {
        say: [
          "**Броене:** `Map` пази брояч за всяка дума и помни реда, в който са дошли.",
          "**Counting:** a `Map` keeps a counter for every word and remembers the order in which they came.",
        ],
        code: `const votes = new Map<string, number>();
for (const name of ["Ana", "Boris", "Ana"]) votes.set(name, (votes.get(name) ?? 0) + 1);

console.log([...votes]); // → [ [ 'Ana', 2 ], [ 'Boris', 1 ] ]`,
      },
      {
        say: [
          "**Застъпване:** когато са подредени по начало, второто се застъпва с първото, ако започва преди края му. Общият край е по-късният от двата.",
          "**Overlaps:** when they are sorted by start, the second one overlaps the first if it starts before its end. The common end is the later one of the two.",
        ],
        code: `const film = { start: 18, end: 21 };
const dinner = { start: 19, end: 20 }; // изцяло вътре във филма / completely inside the film

console.log(dinner.start <= film.end); // → true, застъпват се / they overlap
console.log(Math.max(film.end, dinner.end)); // → 21, не 20 / not 20`,
      },
      {
        say: [
          "**Cache с лимит:** `Map` помни реда на добавяне. Махнеш ли нещо и го добавиш пак, то отива последно. Първият ключ е най-старият.",
          "**A cache with a limit:** a `Map` remembers the order of adding. If you remove something and add it again, it goes last. The first key is the oldest one.",
        ],
        code: `const queue = new Map([["ana", 1], ["boris", 2]]);

queue.delete("ana");
queue.set("ana", 1); // пак, вече най-отзад / again, now at the end
console.log([...queue.keys()]); // → [ 'boris', 'ana' ]
console.log(queue.keys().next().value); // → boris, първият / the first one`,
      },
      {
        say: [
          "**По няколко наведнъж:** двама касиери с една обща опашка. Всеки взима следващия клиент, щом се освободи.",
          "**A few at once:** two cashiers with one shared line. Each takes the next customer as soon as they are free.",
        ],
        code: `const line = ["Ana", "Boris", "Vera"];

const cashier = async (name: string) => {
  while (line.length > 0) {
    const customer = line.shift();
    await new Promise((resolve) => setTimeout(resolve, 10)); // работи / works
    console.log(name, customer);
  }
};
await Promise.all([cashier("desk 1"), cashier("desk 2")]);
// → desk 1 Ana
// → desk 2 Boris
// → desk 1 Vera`,
      },
      {
        say: [
          "**Зависимости:** `every` проверява дали всичко нужно вече е направено. За празен списък е `true`: нищо не се чака.",
          "**Dependencies:** `every` checks if everything needed is already done. For an empty list it is `true`: there is nothing to wait for.",
        ],
        code: `const inTheBowl = new Set(["flour", "eggs"]);
const ready = (needs: string[]) => needs.every((item) => inTheBowl.has(item));

console.log(ready(["flour", "eggs"])); // → true
console.log(ready(["flour", "milk"])); // → false
console.log(ready([])); // → true`,
      },
    ],
  },
};
