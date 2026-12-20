// "На какво те учи" / "What it taught you": a short explanation of every solved task, shown on the page under the task once it is done.
// Key = task id. Each item is [[label bg, label en], [text bg, text en]]. Add one when the user solves a task.
window.LEARNED = {
  "EXPRESS-001": [
    [["Какво учи","What it teaches"],["Как се прави endpoint, който създава нещо: POST /tasks приема JSON, проверява го, записва задачата и я връща.","How to make an endpoint that creates something: POST /tasks takes JSON, checks it, saves the task and returns it."]],
    [["Как работи","How it works"],["Тялото на заявката се проверява първо. Ако е невалидно, връщаш 400 с { error } и не записваш нищо. Ако е валидно, сглобяваш обекта (id, дати), записваш го и връщаш 201.","The request body is checked first. If it is invalid, you return 400 with { error } and save nothing. If it is valid, you build the object (id, dates), save it and return 201."]],
    [["Защо е важно","Why it matters"],["Всеки API, който създава данни, следва този ред: провери, създай, запиши, върни 201. Невалидни данни никога не стигат до базата.","Every API that creates data follows this order: check, create, save, return 201. Invalid data never reaches the database."]],
  ],
  "EXPRESS-002": [
    [["Какво учи","What it teaches"],["Четене на данни: GET /tasks връща всички, GET /tasks/:id връща една.","Reading data: GET /tasks returns all of them, GET /tasks/:id returns one."]],
    [["Как работи","How it works"],["Списъкът е в { data: [...] }, а ?status=todo го филтрира. :id идва от req.params. Когато няма такава задача, отговорът е 404 с { error }.","The list is in { data: [...] }, and ?status=todo filters it. :id comes from req.params. When there is no such task, the answer is 404 with { error }."]],
    [["Защо е важно","Why it matters"],["Списък, филтър по query параметър и 404 за липсващ запис има почти във всеки API.","A list, a filter by query parameter and 404 for a missing record are in almost every API."]],
  ],
  "EXPRESS-003": [
    [["Какво учи","What it teaches"],["Частична промяна с PATCH: сменяш само полетата, които са пратени.","A partial change with PATCH: you change only the fields that were sent."]],
    [["Как работи","How it works"],["Останалите полета си остават. updatedAt става текущото време, а id и createdAt не се сменят никога. Невалидно поле дава 400 и нищо не се променя, липсваща задача дава 404.","The other fields stay. updatedAt becomes the current time, and id and createdAt never change. An invalid field gives 400 and nothing changes, a missing task gives 404."]],
    [["Защо е важно","Why it matters"],["Клиентите пращат само това, което са сменили. PATCH пази останалото и не позволява да се пипнат полета, които сървърът контролира.","Clients send only what they changed. PATCH keeps the rest and doesn't let anyone touch the fields the server controls."]],
  ],
  "EXPRESS-004": [
    [["Какво учи","What it teaches"],["Изтриване с DELETE /tasks/:id.","Deleting with DELETE /tasks/:id."]],
    [["Как работи","How it works"],["Махаш задачата и връщаш 204 с празно тяло. Ако я няма, връщаш 404.","You remove the task and return 204 with an empty body. If it isn't there, you return 404."]],
    [["Защо е важно","Why it matters"],["204 значи „стана, няма какво да ти покажа“. Това е стандартният отговор при изтриване.","204 means \"done, nothing to show you\". It is the standard answer for a delete."]],
  ],
  "EXPRESS-005": [
    [["Какво учи","What it teaches"],["Филтриране по няколко query параметъра: category и inStock.","Filtering by several query parameters: category and inStock."]],
    [["Как работи","How it works"],["Стойностите от query винаги са текст: \"true\", не true. category се сравнява без значение от главни и малки букви. Два филтъра заедно значат, че продуктът трябва да мине и двата. Непозната стойност за inStock дава 400.","Query values are always text: \"true\", not true. category is compared without caring about upper and lower case. Two filters together mean the product must pass both. An unknown value for inStock gives 400."]],
    [["Защо е важно","Why it matters"],["Всеки списък в истинско приложение има филтри, а грешката „текст вместо boolean“ е много честа.","Every list in a real app has filters, and the \"text instead of boolean\" bug is very common."]],
  ],
  "EXPRESS-006": [
    [["Какво учи","What it teaches"],["Търсене по текст и по ценови диапазон.","Searching by text and by a price range."]],
    [["Как работи","How it works"],["q се търси в името или в таговете, без значение от главни и малки букви и след trim. minPrice и maxPrice са цели числа ≥ 0, а minPrice не може да е по-голям от maxPrice, иначе 400. Цените са в центове.","q is looked for in the name or in the tags, without caring about case and after trim. minPrice and maxPrice are whole numbers ≥ 0, and minPrice can't be bigger than maxPrice, otherwise 400. Prices are in cents."]],
    [["Защо е важно","Why it matters"],["Цените в центове пазят от грешки със закръгляне. Проверката на числа от query е задължителна, защото идват като текст.","Prices in cents protect you from rounding errors. Checking numbers from the query is a must, because they come as text."]],
  ],
  "EXPRESS-007": [
    [["Какво учи","What it teaches"],["Сортиране по поле, във възходящ и низходящ ред: sort=price или sort=-price.","Sorting by a field, ascending and descending: sort=price or sort=-price."]],
    [["Как работи","How it works"],["Знакът „-“ обръща реда. При равни стойности по-малкото id е първо, за да е редът винаги един и същ. Без sort редът остава както са добавени.","The \"-\" sign reverses the order. With equal values the smaller id is first, so the order is always the same. Without sort the order stays as they were added."]],
    [["Защо е важно","Why it matters"],["Без правило за равенство един и същ списък излиза в различен ред, а това чупи страниците и тестовете.","Without a rule for ties the same list comes out in a different order, and that breaks pages and tests."]],
  ],
  "EXPRESS-008": [
    [["Какво учи","What it teaches"],["Странициране: page и pageSize, плюс информация за страниците.","Paging: page and pageSize, plus information about the pages."]],
    [["Как работи","How it works"],["Страница N започва от индекс (N - 1) * pageSize. pagination казва page, pageSize, totalItems и totalPages = Math.ceil(totalItems / pageSize). Страница след последната дава празен списък, не грешка.","Page N starts at index (N - 1) * pageSize. pagination gives page, pageSize, totalItems and totalPages = Math.ceil(totalItems / pageSize). A page after the last one gives an empty list, not an error."]],
    [["Защо е важно","Why it matters"],["Никой API не връща 10 000 записа наведнъж. Страницирането е основа на всеки списък.","No API returns 10 000 records at once. Paging is the base of every list."]],
  ],
  "EXPRESS-009": [
    [["Какво учи","What it teaches"],["Async източник на данни, който може да се провали, като база данни.","An async data source that can fail, like a database."]],
    [["Как работи","How it works"],["await deps.catalog.getAll() чака данните. Ако хвърли грешка, отговаряш с грешка, без да показваш вътрешното ѝ съобщение, и сървърът не пада.","await deps.catalog.getAll() waits for the data. If it throws, you answer with an error without showing its inner message, and the server doesn't crash."]],
    [["Защо е важно","Why it matters"],["Базата и външните услуги понякога падат. Endpoint-ът трябва да върне ясна грешка, а не да увисне или да издаде детайли.","The database and outside services sometimes fail. The endpoint must return a clear error, not hang or leak details."]],
  ],
  "EXPRESS-010": [
    [["Какво учи","What it teaches"],["Login middleware с Bearer токен.","A login middleware with a Bearer token."]],
    [["Как работи","How it works"],["Middleware-ът чете Authorization: Bearer <token>. Без токен връща 401 и не вика verify. Лош токен дава 401, а паднала услуга дава 503. При добър токен записва потребителя в res.locals.user и вика next().","The middleware reads Authorization: Bearer <token>. Without a token it returns 401 and doesn't call verify. A bad token gives 401, and a failed service gives 503. With a good token it puts the user in res.locals.user and calls next()."]],
    [["Защо е важно","Why it matters"],["Така се пази всеки endpoint, който изисква вход: проверката е на едно място, а не във всеки handler.","This is how every endpoint that needs a login is protected: the check is in one place, not in every handler."]],
  ],
  "EXPRESS-011": [
    [["Какво учи","What it teaches"],["Данни, които принадлежат на потребител: създаваш бележка и виждаш само своите.","Data that belongs to a user: you create a note and see only your own."]],
    [["Как работи","How it works"],["ownerId идва от res.locals.user, никога от тялото на заявката. GET /notes връща само бележките с твоя ownerId.","ownerId comes from res.locals.user, never from the request body. GET /notes returns only the notes with your ownerId."]],
    [["Защо е важно","Why it matters"],["Ако собственикът идва от клиента, всеки може да пише от чуждо име. Той винаги трябва да идва от login-а.","If the owner comes from the client, anyone can write in someone else's name. It must always come from the login."]],
  ],
  "EXPRESS-012": [
    [["Какво учи","What it teaches"],["Кой какво вижда: собствените бележки плюс team бележките на другите.","Who sees what: your own notes plus the team notes of the others."]],
    [["Как работи","How it works"],["Списъкът съдържа само видимите бележки. Чужда private бележка по id дава 404, не 403.","The list has only the visible notes. Someone else's private note by id gives 404, not 403."]],
    [["Защо е важно","Why it matters"],["403 издава, че записът съществува. 404 не казва нищо, а това пази чуждите данни.","403 reveals that the record exists. 404 says nothing, and that protects other people's data."]],
  ],
  "EXPRESS-013": [
    [["Какво учи","What it teaches"],["PATCH на бележка: само пратените полета, плюс ново updatedAt.","PATCH of a note: only the fields that were sent, plus a new updatedAt."]],
    [["Как работи","How it works"],["Намираш бележката (иначе 404), сменяш title, body и visibility само ако са пратени, слагаш updatedAt и връщаш цялата бележка.","You find the note (otherwise 404), change title, body and visibility only if they were sent, set updatedAt and return the whole note."]],
    [["Защо е важно","Why it matters"],["Същият модел като EXPRESS-003, сега върху данни с login.","The same pattern as EXPRESS-003, now on data with a login."]],
  ],
  "EXPRESS-014": [
    [["Какво учи","What it teaches"],["Endpoint само за admin и броене на данни.","An admin-only endpoint and counting data."]],
    [["Как работи","How it works"],["Ако role не е admin, връщаш 403. Иначе броиш всички бележки, private, team и по собственик. Всяко поле е винаги в отговора, с 0, когато няма такива.","If role is not admin, you return 403. Otherwise you count all notes, private, team and per owner. Every field is always in the answer, with 0 when there are none."]],
    [["Защо е важно","Why it matters"],["Проверката на роля е различна от проверката на вход. Пълният отговор с 0 вместо липсващо поле улеснява клиента.","Checking the role is different from checking the login. A full answer with 0 instead of a missing field makes the client simpler."]],
  ],
  "EXPRESS-015": [
    [["Какво учи","What it teaches"],["Решение за права в една функция: кой може да редактира.","A rights decision in one function: who can edit."]],
    [["Как работи","How it works"],["Не вижда бележката → 404. Вижда я, но не е собственик и не е admin → 403. Собственик или admin → 200.","Can't see the note → 404. Sees it, but is not the owner and not an admin → 403. Owner or admin → 200."]],
    [["Защо е важно","Why it matters"],["Правата са на едно място, лесно се тестват и всички endpoint-и ги ползват еднакво.","The rights are in one place, easy to test, and every endpoint uses them the same way."]],
  ],
  "EXPRESS-016": [
    [["Какво учи","What it teaches"],["Изтриване с проверка на правата.","Deleting with a rights check."]],
    [["Как работи","How it works"],["Намираш бележката (иначе 404). editStatus решава дали можеш. Ако не е 200, връщаш този статус. Иначе махаш бележката и връщаш 204.","You find the note (otherwise 404). editStatus decides whether you may. If it isn't 200, you return that status. Otherwise you remove the note and return 204."]],
    [["Защо е важно","Why it matters"],["Endpoint-ът преизползва готовата функция за права вместо да я пише отново.","The endpoint reuses the ready rights function instead of writing it again."]],
  ],
  "BACKEND-001": [
    [["Какво учи","What it teaches"],["Middleware за валидация със Zod: validateBody(schema).","A validation middleware with Zod: validateBody(schema)."]],
    [["Как работи","How it works"],["Middleware-ът проверява req.body със схемата. При успех заменя тялото с обработените данни (с попълнени стойности по подразбиране и без непознати полета) и вика next(). При грешка връща 400 с error и fields.","The middleware checks req.body with the schema. On success it replaces the body with the parsed data (with defaults filled in and without unknown fields) and calls next(). On failure it returns 400 with error and fields."]],
    [["Защо е важно","Why it matters"],["Валидацията се пише веднъж и се ползва за всеки route, с всяка схема.","Validation is written once and used for every route, with any schema."]],
  ],
  "BACKEND-002": [
    [["Какво учи","What it teaches"],["Централна обработка на грешки: route-овете само хвърлят, а една функция отговаря.","Central error handling: the routes only throw, and one function answers."]],
    [["Как работи","How it works"],["AppError (и наследниците като NotFoundError) връща своя status и съобщение. Всяка друга грешка дава 500 с \"Internal server error\".","AppError (and its children like NotFoundError) returns its own status and message. Any other error gives 500 with \"Internal server error\"."]],
    [["Защо е важно","Why it matters"],["Клиентът никога не вижда вътрешни детайли като името на базата, а route-овете остават кратки.","The client never sees inner details like the database name, and the routes stay short."]],
  ],
  "BACKEND-007": [
    [["Какво учи","What it teaches"],["Middleware за вход: requireAuth(verifier).","A login middleware: requireAuth(verifier)."]],
    [["Как работи","How it works"],["Взимаш токена от Bearer <token>. Без токен връщаш 401 и не викаш verify. verify дава потребител → пускаш заявката с res.locals.user. Дава null → 401.","You take the token from Bearer <token>. Without a token you return 401 and don't call verify. verify gives a user → you let the request through with res.locals.user. It gives null → 401."]],
    [["Защо е важно","Why it matters"],["Същата идея като EXPRESS-010, но като функция, която се подава на всеки route.","The same idea as EXPRESS-010, but as a function you pass to every route."]],
  ],
  "BACKEND-009": [
    [["Какво учи","What it teaches"],["Изолация на потребителите: никой не чете чужди данни.","User isolation: nobody reads someone else's data."]],
    [["Как работи","How it works"],["Търсиш разговора по id и по userId заедно. Ако е на друг потребител, връщаш undefined, все едно не съществува.","You look up the conversation by id and by userId together. If it is another user's, you return undefined, as if it doesn't exist."]],
    [["Защо е важно","Why it matters"],["Това е една от най-честите дупки в сигурността: да вземеш запис само по id, без да провериш чий е.","This is one of the most common security holes: taking a record by id only, without checking whose it is."]],
  ],
  "BASIC-001": [
    [["Какво учи","What it teaches"],["Моделът няма памет: при всяко извикване пращаш целия разговор.","The model has no memory: with every call you send the whole conversation."]],
    [["Как работи","How it works"],["Редът е system съобщение, после старите съобщения в същия ред, после новият въпрос като user. Масивът history не се променя.","The order is the system message, then the old messages in the same order, then the new question as user. The history array is not changed."]],
    [["Защо е важно","Why it matters"],["Всеки чат с модел е изграден така. System съобщението задава поведението, историята дава контекста.","Every chat with a model is built like this. The system message sets the behaviour, the history gives the context."]],
  ],
  "BASIC-002": [
    [["Какво учи","What it teaches"],["Доставчиците на AI модели таксуват по токени. Токените, които пращаш (input), и тези, които моделът пише (output), имат различна цена. Цената е за 1 милион токена.","AI model providers charge per token. The tokens you send (input) and the ones the model writes (output) have different prices. The price is for 1 million tokens."]],
    [["Цената на едно извикване","The cost of one call"],["Броят токени се дели на 1 000 000, за да станат милиони, и се умножава по цената. Входната и изходната част се събират.","The number of tokens is divided by 1 000 000 to get millions, and multiplied by the price. The input part and the output part are added."]],
    [["Сумата за модел","The total for a model"],["Събираш цените на всички негови извиквания. Например при claude-haiku-5-5 2 + 34 = 36.","You add the costs of all its calls. For example for claude-haiku-5-5 2 + 34 = 36."]],
    [["Защо е важно","Why it matters"],["В реално приложение така следиш колко струва всеки модел и решаваш кога да ползваш по-евтиния.","In a real app this is how you follow what every model costs and decide when to use the cheaper one."]],
  ],
  "BASIC-003": [
    [["Какво учи","What it teaches"],["Моделът чете ограничен брой токени (context window). Когато разговорът е твърде дълъг, пращаш само най-новите съобщения.","The model reads a limited number of tokens (the context window). When the chat is too long, you send only the newest messages."]],
    [["Как работи","How it works"],["Тръгваш от последното съобщение назад и събираш токените. Спираш при първото, което не се събира, и не прескачаш към по-старите, дори да са малки. Запазените съобщения остават в оригиналния ред.","You go back from the last message and add up the tokens. You stop at the first one that doesn't fit and don't skip to older ones, even if they are small. The kept messages stay in their original order."]],
    [["Защо е важно","Why it matters"],["Всеки чат с дълга история прави това. Дупка в средата на разговора обърква модела, затова се пази непрекъснат край на разговора.","Every chat with a long history does this. A hole in the middle of the conversation confuses the model, so you keep an unbroken end of the chat."]],
  ],
  "BASIC-004": [
    [["Какво учи","What it teaches"],["Моделът връща текст, а не обект. Преди да ползваш отговора, го превръщаш в обект и го проверяваш.","The model returns text, not an object. Before you use the answer, you turn it into an object and check it."]],
    [["Как работи","How it works"],["Махаш ```json и ``` около JSON-а. JSON.parse прави обект от текста, а ако текстът не е JSON, хвърля грешка, затова е в try/catch. ticketSchema.safeParse проверява обекта и връщаш неговото data: само category и urgent, без излишните полета.","You remove ```json and ``` around the JSON. JSON.parse makes an object from the text, and if the text isn't JSON it throws, so it is in try/catch. ticketSchema.safeParse checks the object and you return its data: only category and urgent, without the extra fields."]],
    [["Защо е важно","Why it matters"],["Всяко приложение, което иска от модела структурирани данни, прави това. Без проверката грешен отговор на модела стига до кода ти и го чупи.","Every app that asks the model for structured data does this. Without the check, a wrong answer from the model reaches your code and breaks it."]],
  ],
  "BASIC-005": [
    [["Какво учи","What it teaches"],["Моделът не помни нищо между две извиквания. Ако отговорът е грешен, питаш пак и пращаш целия разговор.","The model remembers nothing between two calls. If the answer is wrong, you ask again and send the whole conversation."]],
    [["Как работи","How it works"],["Първо питане само с въпроса. Ако readTicket даде тикет, го връщаш. Ако не, второ питане с три съобщения: въпроса (user), лошия отговор (assistant) и забележка какво не е наред (user). Ако и вторият отговор не е тикет, хвърляш Error. Моделът се пита най-много два пъти.","First call with only the question. If readTicket gives a ticket, you return it. If not, a second call with three messages: the question (user), the bad answer (assistant) and a note on what is wrong (user). If the second answer is not a ticket either, you throw an Error. The model is asked at most two times."]],
    [["Защо е важно","Why it matters"],["Моделите понякога отговарят с текст вместо с JSON. Едно повторно питане с целия разговор оправя повечето такива случаи, а таванът от два пъти пази от безкрайно плащане.","Models sometimes answer with text instead of JSON. One more call with the whole conversation fixes most of these cases, and the limit of two calls keeps you from paying forever."]],
  ],
  "BACKEND-012": [
    [["Какво учи","What it teaches"],["Моделът не помни разговора. Чат сървърът пази историята и при всяко ново съобщение праща цялата история плюс новото съобщение.","The model does not remember the chat. A chat server keeps the history and with every new message sends the whole history plus the new message."]],
    [["Как работи","How it works"],["Старите съобщения остават в същия ред, а новото отива последно с role: user, без промяна. Сървърът после добавя отговора на модела като assistant, за да го има при следващата заявка.","The old messages stay in the same order and the new one goes last with role: user, unchanged. The server then adds the model's answer as assistant, so it is there at the next request."]],
    [["Защо е важно","Why it matters"],["Така работи бекендът на всеки чат: ChatGPT, Claude, чат бот в сайт. Без историята моделът не разбира въпроси като „А през зимата?“.","This is how the backend of every chat works: ChatGPT, Claude, a chat bot on a website. Without the history the model doesn't understand questions like “And in winter?”."]],
  ],
  "AI-003": [
    [["Какво учи","What it teaches"],["Съобщение към модел може да има няколко части: текст и картинки. Всеки доставчик иска картинката в свой формат, затова приложението превръща своя формат в неговия.","A message to a model can have several parts: text and pictures. Every provider wants the picture in its own format, so the app turns its format into the provider's."]],
    [["Как работи","How it works"],["map минава през частите и пази реда. Текстовата част вече е в правилния вид и се връща същата. Картинката става нов обект { type: \"image_url\", image_url: { url } }. След проверката part.type === \"image\" TypeScript знае, че part има url.","map goes through the parts and keeps the order. The text part already has the right shape and is returned as it is. A picture becomes a new object { type: \"image_url\", image_url: { url } }. After the check part.type === \"image\" TypeScript knows that part has url."]],
    [["Защо е важно","Why it matters"],["Така пращаш снимка на фактура, скрийншот или диаграма към модела. Ако приложението поддържа няколко доставчика, такава функция стои между тях и твоя код.","This is how you send a photo of an invoice, a screenshot or a diagram to the model. If the app supports several providers, a function like this sits between them and your code."]],
  ],
};
