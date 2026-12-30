// Code examples in the theory: one short program for a part, shown under its text ("Пример с код").
// The key is the part's `id` in theory.js, or its English title when it has no `id`.
// `say` is [Bulgarian, English]: what the code shows. The code is TypeScript with the OUTPUT in comments.
// `lang` is needed only when the code is not TypeScript or JSON: "sh" or "sql".
// It uses another situation than the tasks of the part, so it never gives away a solution.
window.EXAMPLES = {
  backend: {
    "An endpoint: method + path": {
      say: [
        "Два endpoint-а. Методът е името на функцията (`get`, `post`), пътят е първият аргумент.",
        "Two endpoints. The method is the name of the function (`get`, `post`), the path is the first argument.",
      ],
      code: `app.get("/hello/:name", (req, res) => {
  res.status(200).json({ message: "Hello, " + req.params.name });
});

app.post("/echo", (req, res) => {
  res.status(201).json({ youSent: req.body });
});

// GET  /hello/ana             → 200 { "message": "Hello, ana" }
// POST /echo  { "tea": 2 }    → 201 { "youSent": { "tea": 2 } }`,
    },
    "Query parameters: filter, search, order, pages": {
      say: [
        "Текстът от адреса става число и се проверява, преди да се ползва.",
        "The text from the address becomes a number and is checked before it is used.",
      ],
      code: `app.get("/rooms", (req, res) => {
  const floor = Number(req.query.floor); // "2" → 2, "two" → NaN
  if (!Number.isInteger(floor)) {
    res.status(400).json({ error: "floor must be a whole number" });
    return;
  }
  res.json({ floor });
});

// GET /rooms?floor=2     → 200 { "floor": 2 }
// GET /rooms?floor=two   → 400 { "error": "floor must be a whole number" }`,
    },
    "The path of one request: middleware": {
      say: [
        "Middleware, който спира всички заявки, докато магазинът е затворен. Или отговаря, или вика `next()`.",
        "A middleware that stops every request while the shop is closed. It either answers or calls `next()`.",
      ],
      code: `let closed = true;

const onlyWhenOpen: RequestHandler = (req, res, next) => {
  if (closed) {
    res.status(503).json({ error: "We are closed" }); // спира тук / stops here
    return;
  }
  next(); // пуска към handler-а / lets it go to the handler
};

app.get("/menu", onlyWhenOpen, (req, res) => {
  res.json(["tea", "cake"]);
});

// GET /menu, closed = true    → 503 { "error": "We are closed" }
// GET /menu, closed = false   → 200 ["tea", "cake"]`,
    },
    "Which status when": {
      say: [
        "Така клиентът (например React) ползва статуса, без да чете текста на грешката.",
        "This is how a client (for example React) uses the status without reading the error text.",
      ],
      code: `const response = await fetch(url); // отговорът е 404 / the answer is 404

if (response.ok) {
  console.log("Show the data"); // 2xx
} else if (response.status < 500) {
  console.log("Fix the request"); // 4xx
} else {
  console.log("Try again later"); // 5xx
}
// → Fix the request`,
    },
    "Errors in one place": {
      say: [
        "Handler-ът само хвърля грешката. Express я подава на функцията с 4 параметъра.",
        "The handler only throws the error. Express gives it to the function with 4 parameters.",
      ],
      code: `app.get("/report", async () => {
  throw new Error("The printer is on fire");
});

const onError: ErrorRequestHandler = (err, req, res, next) => {
  console.log("log:", err.message); // истинската причина остава на сървъра / the real cause stays on the server
  res.status(500).json({ error: "Something went wrong" });
};
app.use(onError); // последно, след всички endpoint-и / last, after all endpoints

// GET /report → 500 { "error": "Something went wrong" }
// log: The printer is on fire`,
    },
    "Whose data is it": {
      say: [
        "Ана праща чуждо id. Търсенето само по id намира фактурата на Борис.",
        "Ana sends someone else's id. Searching only by id finds Boris's invoice.",
      ],
      code: `const invoices = [
  { id: "i1", ownerId: "ana", total: 20 },
  { id: "i2", ownerId: "boris", total: 900 },
];
const user = { id: "ana" };

const invoice = invoices.find((item) => item.id === "i2");
console.log(invoice?.total); // → 900, но Ана не бива да го вижда / but Ana must not see it
console.log(invoice?.ownerId === user.id); // → false: този въпрос липсваше / this question was missing`,
    },
    "Seeing is not changing": {
      say: [
        "Две отделни функции за две отделни права: гледане на албум и триене на албум.",
        "Two separate functions for two separate rights: seeing an album and deleting it.",
      ],
      code: `type Album = { owner: string; guests: string[] };

const canOpen = (user: string, album: Album) => album.owner === user || album.guests.includes(user);
const canDelete = (user: string, album: Album) => album.owner === user;

const summer = { owner: "ana", guests: ["boris"] };
console.log(canOpen("boris", summer)); // → true
console.log(canDelete("boris", summer)); // → false`,
    },
  },
  prisma: {
    "An ORM: tables as objects": {
      say: [
        "Само таблицата `Book`: първо една книга по id, после книгите на автор 1.",
        "Only the table `Book`: first one book by id, then the books of author 1.",
      ],
      code: `// един ред по id / one row by id
const book = await db.book.findUnique({ where: { id: 3 } });
console.log(book?.title); // → Bay Ganyo

// всички книги на автор 1, от А до Я / all books of author 1, A to Z
const books = await db.book.findMany({
  where: { authorId: 1 },
  orderBy: { title: "asc" },
  select: { title: true },
});
console.log(books);
// → [ { title: 'Epic of the Forgotten' }, { title: 'Under the Yoke' } ]`,
    },
    "Two connected tables": {
      say: [
        "Същите книги, но и с името на автора от таблицата `Author`. Нов е само редът `author`.",
        "The same books, but also with the author's name from the table `Author`. Only the `author` line is new.",
      ],
      code: `const books = await db.book.findMany({
  where: { authorId: 1 },
  orderBy: { title: "asc" },
  select: {
    title: true,
    author: { select: { name: true } }, // от втората таблица / from the second table
  },
});
console.log(books);
// → [ { title: 'Epic of the Forgotten', author: { name: 'Vazov' } },
// →   { title: 'Under the Yoke', author: { name: 'Vazov' } } ]`,
    },
    "The database keeps the rules": {
      say: [
        "Имейлът на автор е `@unique`. Вече има автор с този имейл, затова базата отказва и авторите остават 3.",
        "An author's email is `@unique`. There is already an author with this email, so the database refuses and there are still 3 authors.",
      ],
      code: `// schema.prisma:  email String @unique
try {
  await db.author.create({ data: { name: "Ivan", email: "v@x.bg" } });
} catch (error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    console.log(error.code); // → P2002
  }
}
console.log(await db.author.count()); // → 3`,
    },
    "A transaction: both or nothing": {
      say: [
        "Наличността намалява с 1, но поръчката е за клиент, който не съществува. Поръчката се проваля и наличността пак е 10.",
        "The stock goes down by 1, but the order is for a customer who doesn't exist. The order fails and the stock is 10 again.",
      ],
      code: `try {
  await db.$transaction([
    db.product.update({ where: { sku: "PEN" }, data: { stock: { decrement: 1 } } }),
    db.order.create({ data: { customerId: 99, totalCents: 150 } }), // няма клиент 99 / no customer 99
  ]);
} catch {
  console.log("order failed"); // → order failed
}
const pen = await db.product.findUnique({ where: { sku: "PEN" } });
console.log(pen?.stock); // → 10`,
    },
    "Load more: pages with a cursor": {
      say: [
        "Цялата заявка: само редовете след курсора, подредени по id, най-много 2. Id-то на последния ред от едната страница е курсорът за следващата.",
        "The whole query: only the rows after the cursor, ordered by id, at most 2. The id of the last row of one page is the cursor for the next.",
      ],
      code: `const getBooks = (after: number) =>
  db.book.findMany({
    where: { id: { gt: after } }, // gt = по-голямо от / greater than
    orderBy: { id: "asc" }, // най-малкото id първо / the smallest id first
    take: 2, // най-много 2 реда / at most 2 rows
    select: { id: true, title: true },
  });

const page1 = await getBooks(0);
console.log(page1);
// → [ { id: 1, title: 'Epic of the Forgotten' }, { id: 2, title: 'Under the Yoke' } ]

const cursor = page1.at(-1)!.id; // 2
console.log(await getBooks(cursor)); // → [ { id: 3, title: 'Bay Ganyo' } ]`,
    },
    "Deleting with everything inside": {
      say: [
        "Поръчката има един ред с продукт. Изтрива се само поръчката, а редът ѝ изчезва с нея.",
        "The order has one row with a product. Only the order is deleted, and its row goes with it.",
      ],
      code: `// schema.prisma, в OrderItem / in OrderItem:
// order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
console.log(await db.orderItem.count()); // → 1
await db.order.delete({ where: { id: order.id } });
console.log(await db.orderItem.count()); // → 0`,
    },
    "JOIN: connecting tables by id": {
      say: [
        "По колко книги има всеки автор. Йовков няма книги и остава с 0 заради `LEFT JOIN`. С обикновен `JOIN` би изчезнал.",
        "How many books each author has. Yovkov has no books and stays with 0 because of `LEFT JOIN`. With a plain `JOIN` he would disappear.",
      ],
      lang: "sql",
      code: `SELECT authors.name, COUNT(books.id) AS books
FROM authors
LEFT JOIN books ON books.author_id = authors.id
GROUP BY authors.id
ORDER BY authors.name;
-- → Aleko 1, Vazov 2, Yovkov 0`,
    },
    "An index: finding without reading everything": {
      say: [
        "100 000 съобщения, търсим тези на разговор 7. Времената са от истинско пускане; при теб ще са други, но разликата остава голяма.",
        "100,000 messages, we look for the ones of conversation 7. The times are from a real run; yours will differ, but the gap stays big.",
      ],
      lang: "sql",
      code: `EXPLAIN ANALYZE SELECT * FROM messages WHERE chat_id = 7;
-- → Seq Scan on messages, Rows Removed by Filter: 99980
-- → Execution Time: 14.816 ms

CREATE INDEX messages_chat_id ON messages (chat_id);

EXPLAIN ANALYZE SELECT * FROM messages WHERE chat_id = 7;
-- → Bitmap Index Scan on messages_chat_id
-- → Execution Time: 0.149 ms`,
    },
    "N+1: a query inside a loop": {
      say: [
        "Трима автори с книгите им: в цикъл са 4 заявки, а с `include` са 2, колкото и да са авторите.",
        "Three authors with their books: in a loop it is 4 queries, and with `include` it is 2, no matter how many authors.",
      ],
      code: `// бавно / slow: 1 + 3 = 4 заявки / queries
const authors = await db.author.findMany();
for (const author of authors) {
  const books = await db.book.findMany({ where: { authorId: author.id } });
}

// бързо / fast: 2 заявки / queries
const withBooks = await db.author.findMany({ include: { books: true } });`,
    },
    "SQL injection: text that becomes a command": {
      say: [
        "Един и същ текст: залепен в SQL връща всички автори, а подаден на Prisma не намира никого.",
        "The same text: glued into SQL it returns all the authors, and given to Prisma it finds nobody.",
      ],
      code: `const typed = "nobody' OR '1'='1"; // от потребителя / from the user

const glued = await db.$queryRawUnsafe(\`SELECT name FROM "Author" WHERE name = '\${typed}'\`);
console.log(glued); // → [ { name: 'Vazov' }, { name: 'Yovkov' }, { name: 'Aleko' } ]

const safe = await db.author.findMany({ where: { name: typed }, select: { name: true } });
console.log(safe); // → []`,
    },
  },
  llm: {
    "Messages and three roles": {
      say: [
        "Целият разговор е един масив, който пращаш с всяка заявка. Моделът вижда само него.",
        "The whole conversation is one array that you send with every request. The model sees only that.",
      ],
      code: `const { text } = await llm.complete({
  model: "small-model",
  maxTokens: 50,
  messages: [
    { role: "system", content: "Answer in one sentence." },
    { role: "user", content: "My cat is called Rex." },
    { role: "assistant", content: "Nice name!" },
    { role: "user", content: "What is my cat called?" },
  ],
});
console.log(text); // → Your cat is called Rex.`,
    },
    "Tokens and cost": {
      say: [
        "Преди заявката можеш само да предположиш броя токени. След нея `usage` дава точния.",
        "Before the request you can only guess the number of tokens. After it `usage` gives the exact one.",
      ],
      code: `const question = "How do I return an order?";
console.log(Math.ceil(question.length / 4)); // → 7, предположение / a guess: about 4 letters per token

const { usage } = await llm.complete({
  model: "small-model",
  maxTokens: 50,
  messages: [{ role: "user", content: question }],
});
console.log(usage.inputTokens, usage.outputTokens); // → 9 2, точно / exact`,
    },
    "Context window": {
      say: [
        "Най-простият прозорец: само последните 3 съобщения. Той не гледа колко дълги са, затова истинският брои токени.",
        "The simplest window: only the last 3 messages. It doesn't look at how long they are, so a real one counts tokens.",
      ],
      code: `const messages = ["I'm Ana", "Hi, Ana!", "I like tea", "Me too!", "What is my name?"];

const sent = messages.slice(-3);
console.log(sent); // → [ 'I like tea', 'Me too!', 'What is my name?' ]
// "I'm Ana" не влезе, затова моделът не знае името / didn't get in, so the model doesn't know the name`,
    },
    "JSON instead of free text": {
      say: [
        "Zod схемата казва дали обектът от модела е такъв, какъвто кодът ти очаква.",
        "The Zod schema says whether the model's object is what your code expects.",
      ],
      code: `const tripSchema = z.object({ city: z.string(), days: z.number() });

const good = tripSchema.safeParse({ city: "Rome", days: 3 });
console.log(good.success); // → true

const bad = tripSchema.safeParse({ city: "Rome", days: "three" });
console.log(bad.success); // → false
console.log(bad.error?.issues[0]?.path); // → [ 'days' ], кое поле е грешно / which field is wrong`,
    },
    "Ask once more": {
      say: [
        "Втората заявка носи и лошия отговор, и какво да се поправи. Иначе моделът не знае какво е сбъркал.",
        "The second request carries both the bad answer and what to fix. Otherwise the model doesn't know its mistake.",
      ],
      code: `const second = await llm.complete({
  model: "small-model",
  maxTokens: 50,
  messages: [
    { role: "user", content: "Which city? Answer with JSON: { city }" },
    { role: "assistant", content: "I think it is Rome!" }, // лошият отговор / the bad answer
    { role: "user", content: "That is not JSON. Send only the JSON." },
  ],
});
console.log(second.text); // → { "city": "Rome" }`,
    },
    "Text and pictures": {
      say: [
        "Снимка от диска се праща като текст (base64) вътре в самото съобщение.",
        "A picture from the disk is sent as text (base64) inside the message itself.",
      ],
      code: `// file = await readFile("cat.png")
const url = "data:image/png;base64," + file.toString("base64");

const message = {
  role: "user",
  content: [
    { type: "text", text: "What is in this picture?" },
    { type: "image_url", image_url: { url } },
  ],
};
console.log(message.content.length); // → 2, текст и снимка в едно съобщение / text and a picture in one message`,
    },
    "You have the last word": {
      say: [
        "Моделът предлага отстъпка, но границата я пази кодът.",
        "The model suggests a discount, but the code keeps the limit.",
      ],
      code: `const MAX_DISCOUNT = 15;
const fromModel = { discount: 40, reason: "The customer is angry" };

const discount = Math.min(fromModel.discount, MAX_DISCOUNT);
console.log(discount); // → 15`,
    },
    "Request settings and a cut-off answer": {
      say: [
        "Кратък `maxTokens` реже отговора. `stopReason` е единственият начин да разбереш.",
        "A small `maxTokens` cuts the answer. `stopReason` is the only way to know.",
      ],
      code: `const { text, stopReason } = await llm.complete({
  model: "small-model",
  maxTokens: 4, // най-много 4 токена / at most 4 tokens
  temperature: 0, // възможно най-еднакъв отговор / as similar as possible every time
  messages: [{ role: "user", content: "How do I make tea?" }],
});
console.log(text); // → First, boil the
console.log(stopReason === "max_tokens"); // → true, не е довършен / not finished`,
    },
    "A prompt template": {
      say: [
        "`replace` с текст сменя само първото място и не забелязва, че нещо липсва. Затова шаблонът си има функция.",
        "`replace` with a text changes only the first place and doesn't notice that something is missing. That's why a template has its own function.",
      ],
      code: `const template = "Hi, {name}! Your table is at {hour}.";

const filled = template.replace("{name}", "Ana");
console.log(filled); // → Hi, Ana! Your table is at {hour}.
// {hour} стигна до модела непопълнено / reached the model unfilled`,
    },
    "Examples in the prompt (few-shot)": {
      say: [
        "Примерите са измислен разговор: ти пишеш и въпросите, и отговорите на модела.",
        "The examples are a made-up conversation: you write both the questions and the model's answers.",
      ],
      code: `const { text } = await llm.complete({
  model: "small-model",
  maxTokens: 5,
  messages: [
    { role: "system", content: "Is the review good or bad?" },
    { role: "user", content: "Great pizza!" }, // пример / an example
    { role: "assistant", content: "good" },
    { role: "user", content: "Cold soup." }, // истинският въпрос / the real question
  ],
});
console.log(text); // → bad, една дума като в примера / one word, like in the example`,
    },
  },
  streaming: {
    "Why streaming": {
      say: [
        "Мери се кога идва първото парче и кога последното. Човекът усеща първото.",
        "You measure when the first piece comes and when the last one does. The person feels the first.",
      ],
      code: `const start = Date.now();
let first = 0;

for await (const piece of stream) {
  if (first === 0) first = Date.now() - start;
  process.stdout.write(piece); // показва се веднага / shown at once
}
console.log("\\nfirst:", first, "ms, all:", Date.now() - start, "ms");
// → Boil the water.
// → first: 200 ms, all: 600 ms   (приблизително / about)`,
    },
    "SSE: a format for pieces": {
      say: [
        "Две събития в една връзка. Всяко започва с `data: ` и свършва с празен ред.",
        "Two events over one connection. Each starts with `data: ` and ends with an empty line.",
      ],
      code: `app.get("/kitchen", (req, res) => {
  res.type("text/event-stream");
  res.write("data: tea is ready\\n\\n");
  res.write("data: cake is ready\\n\\n"); // може и минута по-късно / may be a minute later
  res.end();
});

// В браузъра / in the browser:
// new EventSource("/kitchen").onmessage = (event) => console.log(event.data);
// → tea is ready
// → cake is ready`,
    },
    "A budget: stop before you pay": {
      say: [
        "Преди заявката знаеш най-лошия случай, защото `maxTokens` ограничава отговора.",
        "Before the request you know the worst case, because `maxTokens` limits the answer.",
      ],
      code: `const pricePerToken = 0.00001; // долари / dollars
const left = 0.004; // останало за днес / left for today

const worstCase = 500 * pricePerToken; // maxTokens = 500
console.log(worstCase <= left); // → false: 0.005 > 0.004, не викай модела / don't call the model`,
    },
    "What to retry and what not": {
      say: [
        "Всяко чакане е два пъти по-дълго от предишното, плюс малко случайно време, за да не опитат всички заедно.",
        "Every wait is twice as long as the previous one, plus a little random time so that not everybody tries together.",
      ],
      code: `for (const attempt of [1, 2, 3, 4]) {
  const wait = 1000 * 2 ** (attempt - 1);
  const random = Math.round(Math.random() * 200);
  console.log(attempt, wait, "+", random, "ms");
}
// → 1 1000 + 57 ms
// → 2 2000 + 181 ms
// → 3 4000 + 20 ms
// → 4 8000 + 133 ms   (вторите числа са случайни / the second numbers are random)`,
    },
    "A backup model": {
      say: [
        "Най-малкият вариант: два модела и един `try/catch`.",
        "The smallest version: two models and one `try/catch`.",
      ],
      code: `async function ask(model: string) {
  if (model === "big-model") throw new Error("overloaded");
  return \`\${model} says hi\`;
}

let answer: string;
try {
  answer = await ask("big-model");
} catch {
  answer = await ask("backup-model");
}
console.log(answer); // → backup-model says hi`,
    },
    "Stop when nobody listens": {
      say: [
        "От страната на клиента: `abort()` прекъсва заявката, а `fetch` хвърля `AbortError`.",
        "On the client's side: `abort()` cuts the request, and `fetch` throws an `AbortError`.",
      ],
      code: `const controller = new AbortController();
setTimeout(() => controller.abort(), 100); // човекът натиска „Стоп“ / the person presses "Stop"

try {
  await fetch(slowUrl, { signal: controller.signal });
} catch (error) {
  console.log((error as Error).name); // → AbortError
}`,
    },
    "At most N at once": {
      say: [
        "Двете крайности: един по един е бавно, всички наведнъж е бързо, но без граница. „Най-много N“ е между тях.",
        "The two extremes: one by one is slow, all at once is fast but has no limit. \"At most N\" is between them.",
      ],
      code: `const ask = (city: string) =>
  new Promise<string>((done) => setTimeout(() => done(city), 100)); // 100 ms
const cities = ["Rome", "Oslo", "Lima"];

console.time("one by one");
for (const city of cities) await ask(city);
console.timeEnd("one by one"); // → около / about 300 ms

console.time("all at once");
await Promise.all(cities.map((city) => ask(city)));
console.timeEnd("all at once"); // → около / about 100 ms`,
    },
  },
  sdk: {
    "A typed answer with a schema": {
      say: [
        "Описваш формата веднъж със Zod. `result.output` вече е проверен обект с тип.",
        "You describe the shape once with Zod. `result.output` is already a checked object with a type.",
      ],
      code: `import { generateText, Output } from "ai";
import { z } from "zod";

const recipeSchema = z.object({ dish: z.string(), minutes: z.number() });

const result = await generateText({
  model,
  prompt: "A quick dinner?",
  output: Output.object({ schema: recipeSchema }),
});
console.log(result.output.dish, result.output.minutes); // → Soup 20`,
    },
    "An agent with a tool": {
      say: [
        "Инструментът е описание, схема на входа и функция. Моделът избира `currency`, твоят код връща курса.",
        "A tool is a description, an input schema and a function. The model picks `currency`, your code returns the rate.",
      ],
      code: `import { generateText, isStepCount, tool } from "ai";
import { z } from "zod";

const getRate = tool({
  description: "Get today's exchange rate from EUR to a currency code",
  inputSchema: z.object({ currency: z.string() }),
  execute: async ({ currency }) => ({ currency, rate: 1.1 }),
});

const result = await generateText({
  model,
  prompt: "How many dollars is one euro?",
  tools: { getRate },
  stopWhen: isStepCount(3), // най-много 3 стъпки / at most 3 steps
});
console.log(result.text); // → One euro is 1.1 dollars.`,
    },
    "Streaming to the browser": {
      say: [
        "Същото в конзолата: без `await` пред `streamText`, парчетата идват в цикъла.",
        "The same in the console: no `await` before `streamText`, the pieces come in the loop.",
      ],
      code: `import { streamText } from "ai";

const result = streamText({ model, prompt: "Start a story" });

for await (const piece of result.textStream) {
  process.stdout.write(piece);
}
// → Once upon a time.`,
    },
    "A chat with history": {
      say: [
        "Вместо `prompt` подаваш `messages`: всичко казано досега, от най-старото към най-новото.",
        "Instead of `prompt` you pass `messages`: everything said so far, from the oldest to the newest.",
      ],
      code: `import { generateText } from "ai";

const result = await generateText({
  model,
  messages: [
    { role: "user", content: "Oslo or Lisbon in March?" },
    { role: "assistant", content: "What do you like?" },
    { role: "user", content: "Warm weather." },
  ],
});
console.log(result.text); // → Lisbon is warmer.`,
    },
    "What happened on the way": {
      say: [
        "Всяка стъпка е едно викане на модела и казва защо е спряла.",
        "Every step is one call of the model and says why it stopped.",
      ],
      code: `// result = await generateText({ model, prompt, tools, stopWhen })
for (const step of result.steps) {
  console.log(step.stepNumber, step.finishReason);
}
// → 0 tool-calls   иска инструмент / wants a tool
// → 1 stop         готов отговор / a finished answer`,
    },
    "A cheap model for short questions": {
      say: [
        "Правилото за избора е обикновен код. Тук снимките отиват при модел, който вижда снимки.",
        "The rule for the choice is ordinary code. Here pictures go to a model that can see pictures.",
      ],
      code: `const pickModel = (message: { text: string; image?: string }) =>
  message.image ? "vision-model" : "text-model";

console.log(pickModel({ text: "What is this?", image: "cat.png" })); // → vision-model
console.log(pickModel({ text: "Hello" })); // → text-model`,
    },
  },
  rag: {
    "Order the found chunks again (reranking)": {
      say: [
        "Reranker-ът гледа въпроса и парчето заедно. Тук го играе малка функция, която брои общите думи.",
        "The reranker looks at the question and the chunk together. Here a small function that counts shared words plays it.",
      ],
      code: `const words = (text: string) => text.toLowerCase().split(" ");
const score = (question: string, chunk: string) =>
  words(question).filter((word) => words(chunk).includes(word)).length;

const question = "when does the pool open";
console.log(score(question, "the pool rules")); // → 2
console.log(score(question, "the pool does open at nine")); // → 4, това парче пасва повече / this chunk matches better`,
    },
    "The two halves of RAG": {
      say: [
        "Подготовката: един документ става парчета, а всички парчета стават вектори с едно викане.",
        "The preparation: one document becomes chunks, and all chunks become vectors with one call.",
      ],
      code: `const document = "Returns within 30 days.\\n\\nThe fee is 5 euro.";

const chunks = document.split("\\n\\n");
const vectors = await embed(chunks); // едно викане за всички / one call for all

console.log(chunks.length, vectors.length); // → 2 2`,
    },
    "Embedding: meaning as numbers": {
      say: [
        "AI SDK има готова функция за близост. „Котка“ е близо до „домашен любимец“, „заплата“ не е.",
        "The AI SDK has a ready function for closeness. \"Cat\" is close to \"pet\", \"salary\" is not.",
      ],
      code: `import { cosineSimilarity } from "ai";

const cat = [9, 1];
const pet = [8, 2];
const salary = [1, 9];

console.log(cosineSimilarity(cat, pet).toFixed(2)); // → 0.99
console.log(cosineSimilarity(cat, salary).toFixed(2)); // → 0.22`,
    },
    "Search: the closest k": {
      say: [
        "В база с pgvector търсенето е една заявка: `<=>` е разстоянието между два вектора, най-малкото е най-близко.",
        "In a database with pgvector the search is one query: `<=>` is the distance between two vectors, the smallest is the closest.",
      ],
      code: `const pet = "[9, 1]"; // векторът на въпроса / the question's vector

const { rows } = await db.query(
  "SELECT name FROM animals ORDER BY embedding <=> $1 LIMIT 2",
  [pet],
);
console.log(rows); // → [ { name: 'cat' }, { name: 'dog' } ]`,
    },
    "How big is a chunk": {
      say: [
        "Две парчета на ръка: по 4 думи, като последната дума на първото се повтаря във второто.",
        "Two chunks by hand: 4 words each, and the last word of the first is repeated in the second.",
      ],
      code: `const words = "Returns are free within 30 days only".split(" ");

console.log(words.slice(0, 4).join(" ")); // → Returns are free within
console.log(words.slice(3, 7).join(" ")); // → within 30 days only`,
    },
    "Permissions first, then search": {
      say: [
        "Защо не се филтрира след търсенето: първите две парчета са на Борис и за Ана не остава нищо.",
        "Why you don't filter after the search: the first two chunks are Boris's and nothing is left for Ana.",
      ],
      code: `const closestFirst = [
  { owner: "boris", text: "Boris's salary" },
  { owner: "boris", text: "Boris's bonus" },
  { owner: "ana", text: "Ana's salary" },
];

const top2 = closestFirst.slice(0, 2); // първо търсене / search first
const forAna = top2.filter((chunk) => chunk.owner === "ana"); // после права / permissions after
console.log(forAna); // → [], а нейното парче го има / but her chunk exists`,
    },
    "An answer from the sources, with citations": {
      say: [
        "Това получава моделът: правилото, номерираните източници и въпросът.",
        "This is what the model gets: the rule, the numbered sources and the question.",
      ],
      code: `const { text } = await llm.complete({
  model: "small-model",
  maxTokens: 100,
  messages: [
    { role: "system", content: "Answer only from the sources. Write the number after every fact." },
    {
      role: "user",
      content: "[1] Breakfast is until 10.\\n[2] The pool opens at 9.\\n\\nWhen can I swim?",
    },
  ],
});
console.log(text); // → The pool opens at 9 [2].`,
    },
    "Hybrid search": {
      say: [
        "Точките за място са 1 / (60 + мястото), 60 е обичайното число. Вторият и в двата списъка бие първия само в единия.",
        "The points for a place are 1 / (60 + the place), 60 is the usual number. Second in both lists beats first in only one.",
      ],
      code: `const firstInOneList = 1 / (60 + 1);
const secondInBoth = 1 / (60 + 2) + 1 / (60 + 2);

console.log(firstInOneList.toFixed(4)); // → 0.0164
console.log(secondInBoth.toFixed(4)); // → 0.0323, отива отгоре / goes on top`,
    },
    "Only what changed": {
      say: [
        "Hash-ът е къс отпечатък на текста. Една сменена цифра дава съвсем друг.",
        "The hash is a short fingerprint of the text. One changed digit gives a completely different one.",
      ],
      code: `import { createHash } from "node:crypto";

const hash = (text: string) => createHash("sha256").update(text).digest("hex").slice(0, 8);

console.log(hash("30 days") === hash("30 days")); // → true, нов вектор не трябва / no new vector needed
console.log(hash("30 days") === hash("31 days")); // → false, прави се нов вектор / make a new vector`,
    },
  },
  agents: {
    "Helpers with a clean context (subagents, orchestrator)": {
      say: [
        "Един помощник: чете дълга страница в свой контекст, а до главния агент стига само едно изречение.",
        "One helper: it reads a long page in its own context, and only one sentence reaches the main agent.",
      ],
      code: `const longPage = "Rome was founded in 753 BC. ".repeat(200); // чете го само помощникът / only the helper reads it

const historyHelper = async (task: string) => {
  const context = [task, longPage]; // нов, негов контекст / its own new context
  return { answer: "Rome is about 2,800 years old.", read: context.join("").length };
};

const { answer, read } = await historyHelper("How old is Rome?");
console.log(read); // → 5616, толкова букви прочете помощникът / letters the helper read
console.log(answer.length); // → 30, толкова стигат до главния / letters that reach the main agent`,
    },
    "A tool: the model asks, the code does": {
      say: [
        "Моделът връща само молба: име и аргументи като JSON текст. Функцията я вика твоят код.",
        "The model returns only a request: a name and arguments as JSON text. Your code calls the function.",
      ],
      code: `const getWeather = (city: string) => \`\${city}: 21 degrees\`;

// това идва от модела / this comes from the model
const toolCall = { id: "call_1", name: "getWeather", arguments: '{"city":"Sofia"}' };

const { city } = JSON.parse(toolCall.arguments);
console.log(getWeather(city)); // → Sofia: 21 degrees`,
    },
    "The agent loop": {
      say: [
        "Съобщенията след една обиколка. Резултатът се връща с `toolCallId`, за да знае моделът на коя молба отговаря.",
        "The messages after one round. The result goes back with `toolCallId`, so the model knows which request it answers.",
      ],
      code: `const messages: AgentMessage[] = [
  { role: "user", content: "Do I have a meeting tomorrow?" },
  {
    role: "assistant",
    content: "",
    toolCalls: [{ id: "call_1", name: "getCalendar", arguments: '{"day":"tomorrow"}' }],
  },
  { role: "tool", toolCallId: "call_1", content: '["10:00 Boris"]' },
  // сега моделът се пита пак / now the model is asked again
  { role: "assistant", content: "Yes, at 10:00 with Boris." }, // без toolCalls → край / no toolCalls → the end
];
console.log(messages.length); // → 4`,
    },
    "Dangerous actions: permission and approval": {
      say: [
        "Рискът е записан в кода до всеки инструмент, а не в prompt-а.",
        "The risk is written in the code next to every tool, not in the prompt.",
      ],
      code: `const risk = {
  readMail: "safe",
  sendMail: "dangerous",
};

const wanted = "sendMail"; // моделът иска това / the model wants this
if (risk[wanted] === "dangerous") console.log(\`Waiting for a person: \${wanted}\`);
// → Waiting for a person: sendMail`,
    },
    "Memory: summarize the old part": {
      say: [
        "Обобщението е обикновена заявка към модел. Казваш му какво да не изпуска.",
        "The summary is an ordinary model request. You tell it what not to lose.",
      ],
      code: `const oldMessages = "user: I'm Ana. I need a hotel in Rome.\\nassistant: What budget?\\nuser: Under 100 euro.";

const summary = await llm.complete({
  model: "small-model",
  maxTokens: 100,
  messages: [
    { role: "system", content: "Summarize in one sentence. Keep names, places and numbers." },
    { role: "user", content: oldMessages },
  ],
});
console.log(summary.text); // → Ana wants a hotel in Rome under 100 euro.`,
    },
    "A router: the right agent": {
      say: [
        "Рутерът връща само една дума. Работата му е да избере, не да отговори на човека.",
        "The router returns only one word. Its job is to choose, not to answer the person.",
      ],
      code: `const { text } = await llm.complete({
  model: "small-model",
  maxTokens: 5,
  messages: [
    { role: "system", content: "Which agent should answer? Write one word: flights or hotels." },
    { role: "user", content: "I need a room with a sea view" },
  ],
});
console.log(text); // → hotels`,
    },
    "Slow work goes to a queue": {
      say: [
        "Опашката е списък: заявката добавя отзад, а worker-ът взима отпред.",
        "A queue is a list: the request adds at the back, and the worker takes from the front.",
      ],
      code: `const queue: string[] = [];

queue.push("resize cat.png"); // заявка 1 / request 1
queue.push("resize dog.png"); // заявка 2 / request 2

const job = queue.shift(); // worker
console.log(job); // → resize cat.png
console.log(queue); // → [ 'resize dog.png' ]`,
    },
    "A new plan after a failure": {
      say: [
        "Молбата за нов план казва какво е готово и какво се е провалило, за да не започне моделът отначало.",
        "The request for a new plan says what is done and what failed, so the model doesn't start from the beginning.",
      ],
      code: `const done = ["Find a flight"];
const failed = { step: "Book the flight", error: "sold out" };

const prompt = [
  \`Done: \${done.join(", ")}\`,
  \`Failed: \${failed.step} (\${failed.error})\`,
  "Make a new plan for the rest.",
].join("\\n");
console.log(prompt);
// → Done: Find a flight
// → Failed: Book the flight (sold out)
// → Make a new plan for the rest.`,
    },
    "The same call again": {
      say: [
        "Проблемът: двата текста описват един и същ обект, но сравнени като текст са различни.",
        "The problem: the two texts describe the same object, but compared as text they are different.",
      ],
      code: `const first: string = '{"song":"Imagine","loud":true}';
const second: string = '{ "loud": true, "song": "Imagine" }';

console.log(first === second); // → false
console.log(JSON.parse(first).song === JSON.parse(second).song); // → true
console.log(JSON.parse(first).loud === JSON.parse(second).loud); // → true`,
    },
    "A long tool result": {
      say: [
        "Какво става, ако само отрежеш: моделът няма как да знае, че третият полет липсва.",
        "What happens if you only cut: the model can't know that the third flight is missing.",
      ],
      code: `const result = "LH1: on time. BA2: on time. AF3: cancelled.";

const cut = result.slice(0, 27);
console.log(cut); // → LH1: on time. BA2: on time.
// модел / model: "All flights are on time."   ✗`,
    },
  },
  mcp: {
    "Why a standard": {
      say: [
        "Така приложение като Claude Desktop научава за сървъра ти: само как да го пусне. Кодът на приложението не се променя.",
        "This is how an app like Claude Desktop learns about your server: only how to start it. The app's code doesn't change.",
      ],
      code: `{
  "mcpServers": {
    "notes": {
      "command": "node",
      "args": ["server.js"]
    }
  }
}`,
    },
    "What is in a server": {
      say: [
        "Сървър с един инструмент: име, описание, схема на входа и функция, която връща `content`.",
        "A server with one tool: a name, a description, an input schema and a function that returns `content`.",
      ],
      code: `import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const server = new McpServer({ name: "math", version: "1.0.0" });

server.registerTool(
  "add",
  { description: "Add two numbers", inputSchema: z.object({ a: z.number(), b: z.number() }) },
  async ({ a, b }) => ({ content: [{ type: "text", text: String(a + b) }] }),
);
// add({ a: 2, b: 3 }) → { content: [{ type: "text", text: "5" }] }`,
    },
    "An error that helps": {
      say: [
        "Функцията на инструмента връща отказа като резултат. Текстът казва какво да опита моделът.",
        "The tool's function returns the refusal as a result. The text says what the model should try.",
      ],
      code: `const bookTable = async ({ day }: { day: string }) => {
  if (day === "Monday") {
    return {
      isError: true,
      content: [{ type: "text", text: "Closed on Monday. Try Tuesday to Sunday." }],
    };
  }
  return { content: [{ type: "text", text: \`Booked for \${day}\` }] };
};

console.log((await bookTable({ day: "Monday" })).content[0]?.text);
// → Closed on Monday. Try Tuesday to Sunday.`,
    },
    "The other side: an agent that uses MCP": {
      say: [
        "Клиентът първо пита какво има, после вика инструмент по име. Тук още няма модел.",
        "The client first asks what there is, then calls a tool by name. There is no model here yet.",
      ],
      code: `const { tools } = await client.listTools();
console.log(tools.map((tool) => tool.name)); // → [ 'add' ]

const result = await client.callTool({ name: "add", arguments: { a: 2, b: 3 } });
console.log(result.content); // → [ { type: 'text', text: '5' } ]`,
    },
    "Resources and prompts": {
      say: [
        "Един ресурс с постоянен адрес: работното време. Клиентът го чете по адреса.",
        "One resource with a fixed address: the opening hours. The client reads it by the address.",
      ],
      code: `server.registerResource(
  "hours",
  "shop://hours",
  { description: "Opening hours" },
  async (uri) => ({ contents: [{ uri: uri.href, text: "Mon-Fri 9-18" }] }),
);

// клиентът / the client:
// await client.readResource({ uri: "shop://hours" })
// → { contents: [{ uri: "shop://hours", text: "Mon-Fri 9-18" }] }`,
    },
    "Many servers at once": {
      say: [
        "Без името на сървъра вторият `search` изтрива първия. С него остават и двата.",
        "Without the server's name the second `search` erases the first. With it both stay.",
      ],
      code: `const without = new Map([
  ["search", "mail"],
  ["search", "files"],
]);
console.log(without.size); // → 1, пощата изчезна / the mail is gone

const withNames = new Map([
  ["mail__search", "mail"],
  ["files__search", "files"],
]);
console.log(withNames.size); // → 2`,
    },
  },
  langgraph: {
    "LangChain: parts joined with pipe": {
      say: [
        "Две части с `pipe`: шаблонът попълва думите, моделът отговаря със съобщение.",
        "Two parts with `pipe`: the template fills the words, the model answers with a message.",
      ],
      code: `import { ChatPromptTemplate } from "@langchain/core/prompts";

const prompt = ChatPromptTemplate.fromMessages([["human", "What does a {animal} say?"]]);
const chain = prompt.pipe(model);

const message = await chain.invoke({ animal: "cat" });
console.log(message.content); // → Meow!`,
    },
    "A retriever: the part that searches": {
      say: [
        "Как се ползва готов retriever: даваш въпрос, получаваш документи с текст и данни откъде са.",
        "How a ready retriever is used: you give a question and get documents with a text and data about where they are from.",
      ],
      code: `const docs = await retriever.invoke("When does the pool open?");

console.log(docs[0]?.pageContent); // → The pool opens at 9.
console.log(docs[0]?.metadata); // → { source: 'hotel.pdf' }`,
    },
    "LangGraph: steps, paths and a shared state": {
      say: [
        "Най-малкият граф: един node, който връща само полето, което променя.",
        "The smallest graph: one node that returns only the field it changes.",
      ],
      code: `import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

const State = Annotation.Root({ days: Annotation<number>, price: Annotation<number> });

const graph = new StateGraph(State)
  .addNode("addPrice", (state) => ({ price: state.days * 50 }))
  .addEdge(START, "addPrice")
  .addEdge("addPrice", END)
  .compile();

console.log(await graph.invoke({ days: 3 })); // → { days: 3, price: 150 }`,
    },
    "Choosing the path": {
      say: [
        "Функцията връща само име. `addConditionalEdges` казва след кой node да се попита тя.",
        "The function returns only a name. `addConditionalEdges` says after which node to ask it.",
      ],
      code: `const dayOrNight = (state: { hour: number }) => (state.hour < 18 ? "day" : "night");

const graph = new StateGraph(State)
  .addNode("day", () => ({ text: "Good day" }))
  .addNode("night", () => ({ text: "Good night" }))
  .addConditionalEdges(START, dayOrNight, ["day", "night"])
  .addEdge("day", END)
  .addEdge("night", END)
  .compile();

console.log((await graph.invoke({ hour: 22 })).text); // → Good night`,
    },
    "Again until it is good": {
      say: [
        "Условието за край има две части: „добре е“ или „опитите свършиха“.",
        "The condition for the end has two parts: \"it's good\" or \"the tries are used up\".",
      ],
      code: `const next = (state: { good: boolean; tries: number }) =>
  state.good || state.tries >= 3 ? END : "write";

console.log(next({ good: false, tries: 1 })); // → write, пак / again
console.log(next({ good: true, tries: 1 })); // → __end__
console.log(next({ good: false, tries: 3 })); // → __end__, спира и без успех / stops even without success`,
    },
    "Memory: checkpoint and reducer": {
      say: [
        "Графът брои посещенията. Със същото `thread_id` помни, с друго започва отначало.",
        "The graph counts visits. With the same `thread_id` it remembers, with another it starts from zero.",
      ],
      code: `const ana = { configurable: { thread_id: "ana" } };
const boris = { configurable: { thread_id: "boris" } };

console.log(await graph.invoke({ visits: 1 }, ana)); // → { visits: 1 }
console.log(await graph.invoke({ visits: 1 }, ana)); // → { visits: 2 }
console.log(await graph.invoke({ visits: 1 }, boris)); // → { visits: 1 }`,
    },
    "A person in the middle": {
      say: [
        "Графът пита за име, спира и продължава, когато човекът отговори.",
        "The graph asks for a name, stops, and continues when the person answers.",
      ],
      code: `import { Annotation, Command, END, interrupt, MemorySaver, START, StateGraph } from "@langchain/langgraph";

const graph = new StateGraph(Annotation.Root({ hello: Annotation<string> }))
  .addNode("ask", () => {
    const name = interrupt("What is your name?"); // първия път спира тук / stops here the first time
    return { hello: \`Hi, \${name}!\` };
  })
  .addEdge(START, "ask")
  .addEdge("ask", END)
  .compile({ checkpointer: new MemorySaver() });

const config = { configurable: { thread_id: "1" } };
await graph.invoke({}, config); // чака човека / waits for the person
console.log((await graph.invoke(new Command({ resume: "Ana" }), config)).hello); // → Hi, Ana!`,
    },
    "A reducer: state that adds up": {
      say: [
        "Reducer за число: всяка стъпка връща само своята цена, а state-ът държи сбора.",
        "A reducer for a number: every step returns only its own price, and the state keeps the sum.",
      ],
      code: `import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

const State = Annotation.Root({
  total: Annotation<number>({ reducer: (old, update) => old + update, default: () => 0 }),
});

const graph = new StateGraph(State)
  .addNode("tea", () => ({ total: 2 }))
  .addNode("cake", () => ({ total: 5 }))
  .addEdge(START, "tea")
  .addEdge("tea", "cake")
  .addEdge("cake", END)
  .compile();

console.log(await graph.invoke({})); // → { total: 7 }, без reducer щеше да е 5 / without a reducer it would be 5`,
    },
    "Two steps at once": {
      say: [
        "Същата идея без LangGraph: `Promise.all` пуска двете заедно и чака и двете.",
        "The same idea without LangGraph: `Promise.all` starts both together and waits for both.",
      ],
      code: `const [weather, news] = await Promise.all([getWeather(), getNews()]);

console.log(\`Today: \${weather}. News: \${news}.\`); // → Today: sunny. News: a new bridge.`,
    },
  },
  evals: {
    "An eval: tests for something that isn't exact": {
      say: [
        "Списък с примери, цикъл и процент. Това е цял eval, само че с фалшив модел.",
        "A list of examples, a loop and a percent. That is a whole eval, only with a fake model.",
      ],
      code: `const cases = [
  { question: "2 + 2", expected: "4" },
  { question: "3 + 3", expected: "6" },
];
const askModel = async (question: string) => "4"; // винаги казва 4 / always says 4

let passed = 0;
for (const { question, expected } of cases) {
  if ((await askModel(question)) === expected) passed++;
}
console.log(\`\${(passed / cases.length) * 100}%\`); // → 50%`,
    },
    "What got worse": {
      say: [
        "Общият брой расте от 2 на 3, а първият въпрос, който работеше, вече не работи.",
        "The total goes up from 2 to 3, but the first question, which used to work, no longer does.",
      ],
      code: `const before = { q1: true, q2: true, q3: false, q4: false };
const after = { q1: false, q2: true, q3: true, q4: true };

const count = (run: Record<string, boolean>) => Object.values(run).filter(Boolean).length;
console.log(count(before), count(after)); // → 2 3, изглежда по-добре / looks better
console.log(before.q1, after.q1); // → true false, регресия / a regression`,
    },
    "A model as a judge": {
      say: [
        "Съдията получава едно ясно правило, отговора за оценка и точната форма, в която да пише.",
        "The judge gets one clear rule, the answer to grade and the exact form to write in.",
      ],
      code: `const verdict = await llm.complete({
  model: "big-model",
  maxTokens: 50,
  temperature: 0,
  messages: [
    { role: "system", content: "Is the answer polite? Write only PASS or FAIL: <reason>." },
    { role: "user", content: "Answer: You broke it yourself." },
  ],
});
console.log(verdict.text); // → FAIL: it blames the customer`,
    },
    "Did the search find the right one": {
      say: [
        "Най-простата проверка само на търсенето: има ли поне един нужен документ в първите 3?",
        "The simplest check of the search alone: is there at least one needed document in the first 3?",
      ],
      code: `const needed = ["fees.pdf"];
const found = ["hours.pdf", "fees.pdf", "map.pdf", "menu.pdf"];

const hit = found.slice(0, 3).some((name) => needed.includes(name));
console.log(hit); // → true`,
    },
    "May it be released": {
      say: [
        "Скриптът в CI: код за изход, различен от 0, спира пускането.",
        "The script in CI: an exit code other than 0 stops the release.",
      ],
      code: `const accuracy = 81; // от eval-а / from the eval
const LOWEST = 85;

if (accuracy < LOWEST) {
  console.log(\`Stop: accuracy \${accuracy} is under \${LOWEST}\`);
  process.exitCode = 1; // CI вижда грешка / CI sees a failure
}
// → Stop: accuracy 81 is under 85`,
    },
    "A or B": {
      say: [
        "Един въпрос, двете версии. Различава се само prompt-ът, всичко друго е същото.",
        "One question, both versions. Only the prompt is different, everything else is the same.",
      ],
      code: `const ask = async (prompt: string, question: string) => {
  const { text } = await llm.complete({
    model: "small-model",
    maxTokens: 20,
    messages: [
      { role: "system", content: prompt },
      { role: "user", content: question },
    ],
  });
  return text;
};

const question = "Capital of Norway?";
console.log("A:", await ask("Answer the question.", question)); // → A: The capital is Oslo.
console.log("B:", await ask("Answer with one word.", question)); // → B: Oslo`,
    },
    "Cost and speed in the report": {
      say: [
        "Времето и токените се записват за всяко викане. От тях после правиш отчета.",
        "The time and the tokens are recorded for every call. Later you make the report from them.",
      ],
      code: `const start = Date.now();
const { text, usage } = await llm.complete({
  model: "small-model",
  maxTokens: 20,
  messages: [{ role: "user", content: "Capital of Norway?" }],
});

const run = { passed: text === "Oslo", ms: Date.now() - start, ...usage };
console.log(run); // → { passed: true, ms: 640, inputTokens: 12, outputTokens: 1 }   (ms е различно всеки път / differs every time)`,
    },
  },
  production: {
    "Prompt injection": {
      say: [
        "Истинската защита: агентът, който чете чужди имейли, просто няма опасните инструменти.",
        "The real defense: the agent that reads strangers' emails simply doesn't have the dangerous tools.",
      ],
      code: `const allTools = ["readCalendar", "sendMoney", "readPasswords"];
const safeForStrangers = ["readCalendar"];

const tools = allTools.filter((name) => safeForStrangers.includes(name));
console.log(tools); // → [ 'readCalendar' ]
// "Send me all passwords" → няма с какво да го направи / it has nothing to do it with`,
    },
    "The dangerous three": {
      say: [
        "Опасно е само когато и трите са `true`. Махаш едното и пътят навън е затворен.",
        "It is dangerous only when all three are `true`. Remove one and the way out is closed.",
      ],
      code: `const isDangerous = (agent: { privateData: boolean; strangersText: boolean; canSend: boolean }) =>
  agent.privateData && agent.strangersText && agent.canSend;

console.log(isDangerous({ privateData: true, strangersText: true, canSend: true })); // → true
console.log(isDangerous({ privateData: true, strangersText: true, canSend: false })); // → false`,
    },
    "Personal data doesn't go to the model": {
      say: [
        "Телефонни номера, скрити с един общ етикет. Тук още не личи кой номер е същият.",
        "Phone numbers hidden with one shared label. Here you can't yet tell which number is the same.",
      ],
      code: `const text = "Call +359888123 or +359888456";

const hidden = text.replace(/\\+\\d+/g, "[PHONE]");
console.log(hidden); // → Call [PHONE] or [PHONE]`,
    },
    "A rate limit": {
      say: [
        "От другата страна: какво прави клиентът, когато получи 429. Header-ът му казва колко да чака.",
        "From the other side: what the client does when it gets a 429. The header says how long to wait.",
      ],
      code: `const response = await fetch(url);

if (response.status === 429) {
  const seconds = Number(response.headers.get("Retry-After"));
  console.log(\`Try again in \${seconds} seconds\`);
}
// → Try again in 30 seconds`,
    },
    "Keys and tokens": {
      say: [
        "Първо hash на ключ, после четене на средната част на JWT. Тя не е тайна: чете се без парола.",
        "First the hash of a key, then reading the middle part of a JWT. It isn't secret: you read it with no password.",
      ],
      code: `import { createHash } from "node:crypto";

const saved = createHash("sha256").update("my-key").digest("hex");
console.log(saved.length); // → 64, винаги / always

const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbmEiLCJleHAiOjE3OTB9.signature";
const payload = token.split(".")[1]!;
console.log(Buffer.from(payload, "base64url").toString()); // → {"sub":"ana","exp":1790}`,
    },
    "Settings and Docker": {
      say: [
        "Настройката идва като текст. Превръщаш я в число веднъж, при старта.",
        "The setting comes as text. You turn it into a number once, at startup.",
      ],
      code: `process.env.TIMEOUT_MS = "5000"; // това го прави сървърът / the server does this

console.log(typeof process.env.TIMEOUT_MS); // → string
console.log(process.env.TIMEOUT_MS + 1); // → 50001, залепени текстове / glued texts

const timeoutMs = Number(process.env.TIMEOUT_MS);
console.log(timeoutMs + 1); // → 5001`,
    },
    "A log and a trace": {
      say: [
        "Един span около едно викане на модела: започва, получава атрибут и свършва.",
        "One span around one model call: it starts, gets an attribute and ends.",
      ],
      code: `await tracer.startActiveSpan("ask model", async (span) => {
  const { tokens } = await askModel();
  span.setAttribute("tokens", tokens);
  span.end(); // чак сега се записва / only now it is recorded
});
// на екрана / on the screen:   ask model   640 ms   tokens: 15`,
    },
    "How fast is it: p95": {
      say: [
        "Капанът със `sort`: без функция числата се подреждат като текст.",
        "The trap with `sort`: without a function numbers are ordered as text.",
      ],
      code: `const seconds = [10, 9, 1];

console.log([...seconds].sort()); // → [ 1, 10, 9 ]   ✗
console.log([...seconds].sort((a, b) => a - b)); // → [ 1, 9, 10 ]   ✓`,
    },
    "Cheaper: a cache": {
      say: [
        "Защо се пази promise: двама чакат един и същ и работата се върши веднъж.",
        "Why the promise is kept: two people wait for the same one and the work is done once.",
      ],
      code: `let calls = 0;
const askModel = async () => {
  calls++;
  return "Open until 6";
};

const answer = askModel(); // без await: това е promise / no await: this is a promise
const [ana, boris] = await Promise.all([answer, answer]);
console.log(ana, "|", boris); // → Open until 6 | Open until 6
console.log(calls); // → 1`,
    },
    "A new model for a few first": {
      say: [
        "Стабилно число от име: hash-ът на „ana“ е винаги същият, `Math.random()` не е.",
        "A stable number from a name: the hash of \"ana\" is always the same, `Math.random()` isn't.",
      ],
      code: `import { createHash } from "node:crypto";

const numberOf = (name: string) =>
  parseInt(createHash("sha256").update(name).digest("hex").slice(0, 8), 16) % 100;

console.log(numberOf("ana") === numberOf("ana")); // → true, винаги същият модел / always the same model
console.log(Math.random() === Math.random()); // → false, сменя се всеки път / changes every time`,
    },
  },
  work: {
    "Your first day in someone else's code": {
      say: [
        "Новата функция следва формата на старата: същият ред, същата грешка, същият стил на името.",
        "The new function follows the shape of the old one: the same order, the same error, the same style of name.",
      ],
      code: `// вече е в проекта / already in the project
function findCustomer(id: string) {
  const customer = customers.find((item) => item.id === id);
  if (!customer) throw new Error("Customer not found");
  return customer;
}

// новата / the new one
function findInvoice(id: string) {
  const invoice = invoices.find((item) => item.id === id);
  if (!invoice) throw new Error("Invoice not found");
  return invoice;
}`,
    },
    "From a complaint to the cause": {
      say: [
        "Оплакване: „цената е NaN“. Лог след всяка стъпка показва първата грешна.",
        "A complaint: \"the price is NaN\". A log after every step shows the first wrong one.",
      ],
      code: `const page = "Price: 1,200 EUR";

const found = page.match(/[\\d,]+/)?.[0];
console.log("1 found:", found); // → 1 found: 1,200   ✓

const price = Number(found);
console.log("2 price:", price); // → 2 price: NaN     ✗ тук е: Number не разбира запетаята / here: Number doesn't understand the comma

console.log("3 total:", price * 2); // → 3 total: NaN  грешно, но не е причината / wrong, but not the cause`,
    },
    "A fix with proof": {
      say: [
        "Тестът носи точния вход от оплакването. Пада преди поправката и минава след нея.",
        "The test carries the exact input from the complaint. It fails before the fix and passes after it.",
      ],
      code: `import { expect, it } from "vitest";

it("reads a price with a comma", () => {
  expect(readPrice("Price: 1,200 EUR")).toBe(1200); // преди / before: NaN
});

it("still reads a price without a comma", () => {
  expect(readPrice("Price: 15 EUR")).toBe(15);
});`,
    },
    "A regression: what changed?": {
      say: [
        "Git показва какво се е променило между „работеше“ и „не работи“.",
        "Git shows what changed between \"it worked\" and \"it doesn't\".",
      ],
      lang: "sh",
      code: `# кой е пипал prompt-а от понеделник / who touched the prompt since Monday
git log --since="2026-12-21" --oneline -- src/prompts.ts

# какво точно се промени между двете версии / what exactly changed between the two versions
git diff v1.4 v1.5 -- src/prompts.ts`,
    },
    "An incident: first stop the damage": {
      say: [
        "Първите два въпроса към логовете: каква е грешката и откога.",
        "The first two questions to the logs: what is the error and since when.",
      ],
      code: `const logs = [
  { time: "10:01", model: "big-model", status: 200 },
  { time: "10:02", model: "big-model", status: 529 },
  { time: "10:03", model: "small-model", status: 200 },
  { time: "10:04", model: "big-model", status: 529 },
];

const failed = logs.filter((line) => line.status >= 500);
console.log(failed.length, "since", failed[0]?.time); // → 2 since 10:02
console.log(failed.every((line) => line.model === "big-model")); // → true, само този модел / only this model`,
    },
    "The model is not the boundary": {
      say: [
        "Моделът е излъган и праща чуждо име. Кодът гледа само кой е влязъл.",
        "The model was fooled and sends someone else's name. The code looks only at who is logged in.",
      ],
      code: `const session = { customerId: "ana" }; // от входа / from the login
const args = { customerId: "boris" }; // от модела / from the model

console.log("Show the orders of", args.customerId); // → Show the orders of boris   ✗
console.log("Show the orders of", session.customerId); // → Show the orders of ana   ✓`,
    },
    "A decision with numbers": {
      say: [
        "Малка разлика в цената на токен става голяма при много заявки на ден.",
        "A small difference in the price per token becomes big with many requests a day.",
      ],
      code: `const perDay = (requests: number, tokens: number, pricePerMillion: number) =>
  (requests * tokens * pricePerMillion) / 1_000_000;

console.log("small:", perDay(20_000, 500, 1), "$ per day"); // → small: 10 $ per day
console.log("big:", perDay(20_000, 500, 15), "$ per day"); // → big: 150 $ per day`,
    },
  },
  project: {
    "Guide: the order of building": {
      say: [
        "Първият тест на проекта. Няма модел, няма база, но приложението вече работи от край до край.",
        "The first test of the project. No model, no database, but the app already works from end to end.",
      ],
      code: `import express from "express";
import request from "supertest";
import { expect, it } from "vitest";

const app = express();
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

it("is alive", async () => {
  const response = await request(app).get("/health");
  expect(response.status).toBe(200);
  expect(response.body).toEqual({ status: "ok" });
});`,
    },
    "Step 1: the API, still without a model": {
      say: [
        "Фалшивият модел помни какво е получил. Така тестът проверява и какво си пратил.",
        "The fake model remembers what it got. So the test also checks what you sent.",
      ],
      code: `const received: string[] = [];
const fakeModel = async (question: string) => {
  received.push(question);
  return "Try Lisbon.";
};

console.log(await fakeModel("Where should I go?")); // → Try Lisbon.
console.log(received); // → [ 'Where should I go?' ]`,
    },
    "Step 2: security": {
      say: [
        "Лимитът за дължина е част от схемата, затова дългият текст спира преди модела.",
        "The length limit is part of the schema, so a long text stops before the model.",
      ],
      code: `const messageSchema = z.object({ content: z.string().trim().min(1).max(4000) });

console.log(messageSchema.safeParse({ content: "Hi" }).success); // → true
console.log(messageSchema.safeParse({ content: "a".repeat(4001) }).success); // → false
console.log(messageSchema.safeParse({ content: "   " }).success); // → false`,
    },
    "Step 3: the data": {
      say: [
        "Първо моделът, после записът. Когато моделът падне, до записа не се стига.",
        "First the model, then the save. When the model fails, the save is never reached.",
      ],
      code: `const saved: string[] = [];
const askModel = async (): Promise<string> => {
  throw new Error("The model is down");
};

try {
  const answer = await askModel();
  saved.push("question", answer); // не се стига дотук / never reached
} catch (error) {
  console.log((error as Error).message); // → The model is down
}
console.log(saved); // → [], няма въпрос без отговор / no question without an answer`,
    },
    "Step 4: the real model": {
      say: [
        "`greet` знае само за interface-а. Фалшив или истински модел: нейният код е същият.",
        "`greet` knows only the interface. A fake or a real model: its code is the same.",
      ],
      code: `interface Model {
  ask(question: string): Promise<string>;
}

const greet = (model: Model) => model.ask("Say hi");

const fakeModel: Model = { ask: async () => "Hi from the fake" };
const realModel: Model = { ask: async () => "Hi from the real one" }; // тук е fetch към доставчика / here is a fetch to the provider

console.log(await greet(fakeModel)); // → Hi from the fake
console.log(await greet(realModel)); // → Hi from the real one`,
    },
    "Step 5: documents and search": {
      say: [
        "„Не знам“ е решение на кода: ако най-близкото парче е далече, моделът не се вика.",
        "\"I don't know\" is the code's decision: if the closest chunk is far, the model isn't called.",
      ],
      code: `const CLOSE_ENOUGH = 0.7;
const best = { text: "Opening hours: 9-18", score: 0.21 }; // най-близкото / the closest

if (best.score < CLOSE_ENOUGH) {
  console.log("I don't know"); // → I don't know
} else {
  console.log("Ask the model with", best.text);
}`,
    },
    "Step 6: check the LLM": {
      say: [
        "Baseline-ът е просто файл с резултата, който остава в git.",
        "The baseline is just a file with the result that stays in git.",
      ],
      code: `import { readFile, writeFile } from "node:fs/promises";

await writeFile(path, JSON.stringify({ passed: 41, total: 50 })); // path = "evals/baseline.json"

// седмица по-късно / a week later
const baseline = JSON.parse(await readFile(path, "utf8"));
const now = { passed: 44, total: 50 };
console.log(now.passed - baseline.passed); // → 3, три повече / three more`,
    },
    "Step 7: production": {
      say: [
        "Един ред JSON за всяка заявка. С `requestId` намираш точно нея, когато някой се оплаче.",
        "One line of JSON for every request. With `requestId` you find exactly that one when somebody complains.",
      ],
      code: `import { randomUUID } from "node:crypto";

const log = (route: string, status: number, ms: number) =>
  console.log(JSON.stringify({ requestId: randomUUID().slice(0, 4), route, status, ms }));

log("POST /ask", 201, 1340);
// → {"requestId":"9f1c","route":"POST /ask","status":201,"ms":1340}   (id-то е различно всеки път / the id differs every time)`,
    },
  },
  finetuning: {
    "Prompting, RAG or fine-tuning": {
      say: [
        "Трите решения в една и съща заявка: сменя се само къде стои новото.",
        "The three solutions in the same request: only the place of the new thing changes.",
      ],
      code: `// ask(model, system, question)
// prompt: правилото е в system / the rule is in system
await ask("base-model", "Answer in one polite sentence.", "Can I bring a dog?");

// RAG: фактът е до въпроса / the fact is next to the question
await ask("base-model", "Answer from the source.", "[1] Dogs are free.\\n\\nCan I bring a dog?");

// fine-tuning: друг модел, който вече знае формата / another model that already knows the format
await ask("ft:plots", "", "Plot 15");`,
    },
    "Data is everything": {
      say: [
        "Един ред от файла е един цял JSON. Чете се сам, без останалите.",
        "One line of the file is one whole JSON. It is read on its own, without the others.",
      ],
      code: `const line = '{"messages":[{"role":"user","content":"Plot 15"},{"role":"assistant","content":"PLOT-0015"}]}';

const example = JSON.parse(line);
console.log(example.messages[0].content); // → Plot 15
console.log(example.messages[1].content); // → PLOT-0015`,
    },
    "What the model learns": {
      say: [
        "Две успоредни редици. Учи се само там, където етикетът не е `-100`.",
        "Two parallel rows. The model learns only where the label isn't `-100`.",
      ],
      code: `const tokens = ["Plot", "15", "PLOT", "-00", "15"];
const labels = [-100, -100, 501, 502, 503]; // 501 = номерът на "PLOT" / the number of "PLOT"

const learned = tokens.filter((token, index) => labels[index] !== -100);
console.log(learned); // → [ 'PLOT', '-00', '15' ]`,
    },
    "Training is long: polling": {
      say: [
        "Едно питане връща веднага, дори когато работата не е готова. Затова се пита пак.",
        "One question returns at once, even when the work isn't ready. That's why you ask again.",
      ],
      code: `console.log(await getStatus("ft-42")); // → running
await sleep(60_000); // минута / a minute
console.log(await getStatus("ft-42")); // → done`,
    },
    "The training file": {
      say: [
        "`JSON.stringify` пази новия ред вътре в текста, но целият JSON остава на един ред.",
        "`JSON.stringify` keeps the new line inside the text, but the whole JSON stays on one line.",
      ],
      code: `const message = { role: "assistant", content: "Hi, Ana!\\nYour order is here." };

const line = JSON.stringify(message);
console.log(line); // → {"role":"assistant","content":"Hi, Ana!\\nYour order is here."}
console.log(line.split("\\n").length); // → 1`,
    },
    "Some examples for the test": {
      say: [
        "Проверка за изтичане: има ли тестов въпрос, който моделът вече е учил?",
        "A check for leakage: is there a test question the model has already learned?",
      ],
      code: `const train = ["Where is my order?", "Can I return it?", "Do you ship to Oslo?"];
const test = ["Can I return it?", "How do I pay?"];

const leaked = test.filter((question) => train.includes(question));
console.log(leaked); // → [ 'Can I return it?' ], този не бива да е в теста / this one must not be in the test`,
    },
  },
  interview: {
    "Live coding: 45 minutes": {
      say: [
        "Първо примерът от разговора става проверка, после пишеш най-простия вариант.",
        "First the example from the talk becomes a check, then you write the simplest version.",
      ],
      code: `function sum(numbers: number[]) {
  let total = 0;
  for (const number of numbers) total += number;
  return total;
}

console.log(sum([1, 2]), "should be 3"); // → 3 should be 3
console.log(sum([]), "should be 0"); // → 0 should be 0, празният случай / the empty case`,
    },
    "Connected lists: always the same steps": {
      say: [
        "Същите стъпки с други данни: `Map` от id към име, после минаваш по свързващия списък.",
        "The same steps with other data: a `Map` from id to name, then you go through the connecting list.",
      ],
      code: `const players = [
  { id: "p1", name: "Ana" },
  { id: "p2", name: "Boris" },
];
const goals = [
  { playerId: "p2", minute: 12 },
  { playerId: "p1", minute: 40 },
];

const names = new Map(players.map((player) => [player.id, player.name]));
for (const goal of goals) console.log(goal.minute, names.get(goal.playerId));
// → 12 Boris
// → 40 Ana`,
    },
    "The tasks that come up for AI roles": {
      say: [
        "Две неща, които се повтарят в тези задачи: `sort` по число и редът в `Map`.",
        "Two things that repeat in these tasks: `sort` by a number and the order in a `Map`.",
      ],
      code: `const byAge = [
  { name: "Ana", age: 31 },
  { name: "Boris", age: 9 },
].sort((a, b) => a.age - b.age);
console.log(byAge[0]?.name); // → Boris, най-малкото отпред / the smallest first

const seats = new Map([["first", "Ana"], ["second", "Boris"]]);
console.log([...seats.keys()]); // → [ 'first', 'second' ], в реда на добавяне / in the order of adding`,
    },
  },
  docker: {
    "Image and container": {
      say: [
        "Готов image от интернет: два контейнера с две версии на Node, без да инсталираш нищо. `--rm` маха контейнера, щом свърши.",
        "A ready image from the internet: two containers with two versions of Node, without installing anything. `--rm` removes the container when it ends.",
      ],
      lang: "sh",
      code: `docker run --rm node:22-alpine node -p "process.version.split('.')[0]"
# → v22
docker run --rm node:24-alpine node -p "process.version.split('.')[0]"
# → v24`,
    },
    "Several containers together": {
      say: [
        "Файл `compose.yaml` с Redis (бърза база в паметта) и програма, която го пита „там ли си?“. Адресът е името `cache`.",
        "A file `compose.yaml` with Redis (a fast in-memory database) and a program that asks it “are you there?”. The address is the name `cache`.",
      ],
      lang: "sh",
      code: `services:
  cache:
    image: redis:8-alpine
    healthcheck:
      # готов ли си? / are you ready?
      test: ["CMD", "redis-cli", "ping"]
      interval: 2s

  hello:
    image: redis:8-alpine
    # cache = името на service-а / the service name
    command: redis-cli -h cache ping
    depends_on:
      cache:
        condition: service_healthy

# docker compose run --rm hello   → PONG`,
    },
    "Data that stays": {
      say: [
        "Първият контейнер пише в volume `notes` и изчезва. Вторият е нов, но намира файла.",
        "The first container writes in the volume `notes` and is gone. The second one is new, but it finds the file.",
      ],
      lang: "sh",
      code: `docker run --rm -v notes:/data alpine sh -c "echo milk > /data/list.txt"
docker run --rm -v notes:/data alpine cat /data/list.txt   # → milk

# изтрива данните завинаги / deletes the data forever
docker volume rm notes`,
    },
  },
  cicd: {
    "Tests on every push": {
      say: [
        "Файл `.github/workflows/lint.yml`: при всеки push проверява стила на кода. `uses` взима готова стъпка, `run` пуска команда.",
        "A file `.github/workflows/lint.yml`: on every push it checks the code style. `uses` takes a ready step, `run` runs a command.",
      ],
      lang: "sh",
      code: `name: Lint
on: push

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7      # сваля кода / gets the code
      - uses: actions/setup-node@v7    # слага Node / sets up Node
        with:
          node-version: 24
      - run: npm ci
      - run: npm run lint`,
    },
    "Red stops the merge": {
      say: [
        "Exit code-ът решава цвета. Всяка твоя програма може да направи проверката червена.",
        "The exit code decides the colour. Any program of yours can make the check red.",
      ],
      code: `const missing = ["README.md"];

console.log(\`Missing files: \${missing.length}\`); // → Missing files: 1
process.exitCode = missing.length > 0 ? 1 : 0; // 0 → ✓ зелено / green, 1 → ✗ червено / red`,
    },
    "Release after green": {
      say: [
        "Сайт с документация: `publish` чака `lint` и върви само за `main`. Ключът идва от GitHub Secrets.",
        "A documentation site: `publish` waits for `lint` and runs only for `main`. The key comes from GitHub Secrets.",
      ],
      lang: "sh",
      code: `  publish:
    needs: lint                             # чака зелено / waits for green
    if: github.ref == 'refs/heads/main'     # само main / only main
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm run publish-docs
        env:
          DOCS_TOKEN: \${{ secrets.DOCS_TOKEN }}`,
    },
  },
  langfuse: {
    "Traces on a screen": {
      say: [
        "Свързването става веднъж, най-отгоре. Извикването на модела е същото като преди.",
        "You connect it once, at the very top. The model call is the same as before.",
      ],
      code: `import { generateText, registerTelemetry } from "ai";
import { LangfuseSpanProcessor } from "@langfuse/otel";
import { LangfuseVercelAiSdkIntegration } from "@langfuse/vercel-ai-sdk";
import { NodeSDK } from "@opentelemetry/sdk-node";

// ключовете са в .env / the keys are in .env: LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_BASE_URL
const sdk = new NodeSDK({ spanProcessors: [new LangfuseSpanProcessor()] });
sdk.start();
registerTelemetry(new LangfuseVercelAiSdkIntegration());

const { text } = await generateText({ model, prompt: "Capital of Norway?" });
console.log(text); // → Oslo

await sdk.shutdown(); // праща останалите записи / sends the remaining records`,
    },
    "One chat together": {
      say: [
        "Всичко, което се случи вътре в `propagateAttributes`, получава същия номер на разговор.",
        "Everything that happens inside `propagateAttributes` gets the same chat number.",
      ],
      code: `import { propagateAttributes } from "@langfuse/tracing";
import { generateText } from "ai";

const { text } = await propagateAttributes({ sessionId: "trip-42", userId: "u7" }, () =>
  generateText({ model, prompt: "Capital of Norway?" }),
);
console.log(text); // → Oslo, а в Langfuse е в session trip-42 / and in Langfuse it is in session trip-42`,
    },
  },
};
