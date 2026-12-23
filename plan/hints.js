// Hint 1, Hint 2...: shown on the page under every task as buttons; each opens one short hint (like LeetCode). No code.
// Key = task id. Each hint is [text bg, text en].
window.HINTS = {
  "BASIC-001": [
    ["Резултатът има три части в този ред: системното съобщение, после историята, после въпросът.", "The result has three parts in this order: the system message, then the history, then the question."],
    ["Направи нов масив, вместо да добавяш в `history`: така оригиналът остава същият.", "Build a new array instead of adding to `history`: that way the original stays the same."],
  ],
  "BASIC-002": [
    ["Мини през извикванията едно по едно и пази сбора за всеки модел в обект, чийто ключ е името на модела.", "Go through the calls one by one and keep the sum for every model in an object keyed by the model name."],
    ["Цената на едно извикване е отделно за входа и изхода: токените делени на 1000000, умножени по цената.", "The cost of one call is separate for input and output: tokens divided by 1000000, times the price."],
  ],
  "BASIC-003": [
    ["Мини от края на масива към началото и пази сбора на токените.", "Go from the end of the array to the start and keep the sum of tokens."],
    ["При първото съобщение, което не се побира, спри напълно, дори по-старите да са малки. После върни запазените в оригиналния ред.", "At the first message that doesn't fit, stop completely, even if older ones are small. Then return the kept ones in their original order."],
  ],
  "BACKEND-012": [
    ["Резултатът е същият масив `messages` плюс още един елемент накрая.", "The result is the same `messages` array plus one more item at the end."],
    ["Новият елемент е обект с `role` и `content`. Кой е написал новото съобщение: човекът или моделът?", "The new item is an object with `role` and `content`. Who wrote the new message: the person or the model?"],
  ],
  "BASIC-004": [
    ["Махни редовете ```json и ``` (ако ги има), после опитай `JSON.parse` в try/catch.", "Remove the ```json and ``` lines (if they are there), then try `JSON.parse` inside try/catch."],
    ["`ticketSchema.safeParse` казва дали обектът е правилен билет и връща само полетата от схемата.", "`ticketSchema.safeParse` tells you if the object is a correct ticket and returns only the schema's fields."],
  ],
  "BASIC-005": [
    ["Попитай веднъж и провери отговора с `readTicket`. Ако е билет, готово.", "Ask once and check the answer with `readTicket`. If it is a ticket, you are done."],
    ["Моделът не помни, затова второто питане носи целия разговор: въпроса, лошия отговор и твоята поправка. Ако и вторият е лош, хвърли грешка.", "The model remembers nothing, so the second ask carries the whole conversation: the question, the bad answer and your correction. If the second is bad too, throw."],
  ],
  "BASIC-006": [
    ["Така работи стриймингът: отговорът не идва наведнъж, а парче по парче, и екранът расте. Пази текста дотук в една променлива и долепяй всяко ново парче към нея.", "This is how streaming works: the answer doesn't come at once but piece by piece, and the screen grows. Keep the text so far in one variable and add every new piece to it."],
    ["След всяко долепяне запиши в масива какво би показал екранът сега: целия текст дотук, а не само парчето. След цикъла върни масива.", "After every add, put into the array what the screen would show now: all the text so far, not only the piece. After the loop, return the array."],
  ],
  "BASIC-007": [
    ["Пресметни три сбора в един цикъл: a[i]*b[i], a[i]² и b[i]².", "Compute three sums in one loop: a[i]*b[i], a[i]² and b[i]²."],
    ["Ако някоя от двете дължини (корен от сбора на квадратите) е 0, върни 0, преди да делиш.", "If one of the two lengths (square root of the sum of squares) is 0, return 0 before dividing."],
  ],
  "BASIC-008": [
    ["За всеки документ пресметни сходството с въпроса с `cosineSimilarity`.", "For every document compute the similarity with the question using `cosineSimilarity`."],
    ["Сортирай копие по сходство, от най-голямото, и вземи първите `count` id-та.", "Sort a copy by similarity, largest first, and take the first `count` ids."],
  ],
  "BASIC-009": [
    ["Раздели текста на думи. Всяко следващо парче започва `size - overlap` думи след предишното.", "Split the text into words. Every next chunk starts `size - overlap` words after the previous one."],
    ["Спри, когато парчето стигне последната дума, иначе ще получиш излишно парче накрая.", "Stop when a chunk reaches the last word, otherwise you get an extra chunk at the end."],
  ],
  "BASIC-010": [
    ["Започни с обект, в който всеки потребител има празен масив.", "Start with an object where every user has an empty array."],
    ["Мини през редовете в `access` по ред, намери заглавието на документа и го добави към масива на потребителя.", "Go through the `access` rows in order, find the document's title and add it to the user's array."],
  ],
  "BASIC-011": [
    ["Първо провери празния случай: без източници връщаш текста веднага.", "First check the empty case: without sources you return the text right away."],
    ["Номерирай източниците с индекса + 1 и ги свържи с нов ред. Между тях и въпроса има един празен ред.", "Number the sources with index + 1 and join them with a new line. One empty line goes between them and the question."],
  ],
  "BASIC-012": [
    ["Намери функцията по име в tools. Ако я няма, върни съобщението веднага.", "Find the function by its name in tools. If it is not there, return the message at once."],
    ["Сложи извикването в try/catch: при успех резултатът става JSON текст, при грешка Error: и съобщението ѝ.", "Put the call in try/catch: on success the result becomes JSON text, on an error Error: and its message."],
  ],
  "BASIC-013": [
    ["Цикълът се върти най-много `maxSteps` пъти. Във всяка стъпка: питаш модела и добавяш отговора му в съобщенията.", "The loop runs at most `maxSteps` times. Every step: ask the model and add its answer to the messages."],
    ["Отговор без `toolCalls` е краят: връщаш го. Ако цикълът свърши, без да се върнеш, хвърли грешка.", "An answer without `toolCalls` is the end: return it. If the loop ends without returning, throw."],
  ],
  "BASIC-014": [
    ["Раздели съобщенията на две: по-старите и последните keep.", "Split the messages in two: the older ones and the last keep."],
    ["По-старите стават редове роля: текст, свързани с нов ред, в едно съобщение към модела. Отговорът му става първото съобщение с Summary: отпред.", "The older ones become lines role: text, joined with a new line, in one message to the model. Its answer becomes the first message, with Summary: in front."],
  ],
  "BASIC-015": [
    ["Пази за всяка категория два брояча: колко са всички и колко са верни.", "Keep two counters for every category: how many in all and how many correct."],
    ["Накрая за всяка категория: верни / всички × 100.", "At the end, for every category: correct / all × 100."],
  ],
  "BASIC-016": [
    ["Направи от `before` бърз речник id → passed (например `Map`).", "Turn `before` into a quick lookup id → passed (for example a `Map`)."],
    ["Мини през `after` по ред: регресия е, ако в `before` е минал, а сега не минава.", "Go through `after` in order: it is a regression if it passed in `before` and doesn't pass now."],
  ],
  "BASIC-017": [
    ["Махни интервалите около текста на модела, после провери двата позволени вида: точно PASS или начало FAIL с двоеточие и интервал.", "Remove the spaces around the model's text, then check the two allowed forms: exactly PASS, or a start of FAIL with a colon and a space."],
    ["Причината е всичко след първото FAIL с двоеточие и интервал. Всеки друг текст е грешка, в чието съобщение е самият текст.", "The reason is everything after the first FAIL with a colon and a space. Any other text is an error whose message has the text itself."],
  ],
  "BASIC-018": [
    ["Вземи само първите count елемента от found; ако са по-малко, вземи всичките.", "Take only the first count items of found; if there are fewer, take all of them."],
    ["Преброй колко от relevant са сред тях и раздели на броя на relevant, не на count.", "Count how many of relevant are among them and divide by the number of relevant, not by count."],
  ],
  "BASIC-019": [
    ["Цикъл от 1 до `tries`, а вътре try/catch около `await call()`.", "A loop from 1 to `tries`, with try/catch around `await call()` inside."],
    ["В catch: ако това е последният опит, хвърли грешката; иначе `await wait(номер на опита)`.", "In catch: if this is the last try, throw the error; otherwise `await wait(the try number)`."],
  ],
  "BASIC-020": [
    ["Пази речник имейл → номер, нов при всяко извикване на функцията, не един за всички.", "Keep a lookup email → number, a new one for every call of the function, not one for all."],
    ["Във функцията, която replace вика за всяко съвпадение: ако имейлът вече има номер, ползвай го; иначе му дай следващия.", "In the function replace calls for every match: if the email already has a number, use it; otherwise give it the next one."],
  ],
  "BASIC-021": [
    ["Първо виж дали въпросът вече е в кеша; ако е, върни отговора и не викай модела.", "First see if the question is already in the cache; if it is, return the answer and don't call the model."],
    ["Ако го няма: питаш модела, запазваш отговора под въпроса и чак тогава го връщаш.", "If it is not: ask the model, save the answer under the question, and only then return it."],
  ],
  "BASIC-022": [
    ["Пази съобщенията и текста дотук. Цикъл от най-много 3 извиквания.", "Keep the messages and the text so far. A loop of at most 3 calls."],
    ["След всяко извикване добави текста. При `\"end\"` спри; иначе добави двете съобщения (assistant с текста и user \"Continue\").", "After every call add the text. On `\"end\"` stop; otherwise add the two messages (assistant with the text and user \"Continue\")."],
  ],
  "BASIC-023": [
    ["`template.replace(PLACEHOLDER, (match, name) => ...)` вика функцията за всяко `{име}`.", "`template.replace(PLACEHOLDER, (match, name) => ...)` calls the function for every `{name}`."],
    ["В функцията: ако `name` не е в `values` (провери с `in`, не с истинност), хвърли грешката; иначе върни стойността.", "In the function: if `name` is not in `values` (check with `in`, not truthiness), throw; otherwise return the value."],
  ],
  "BASIC-024": [
    ["Започни с масив, в който е само системното съобщение.", "Start with an array that holds only the system message."],
    ["За всеки пример добави две съобщения, после въпроса най-накрая.", "For every example add two messages, then the question at the very end."],
  ],
  "BASIC-025": [
    ["`for await` чете парчетата на `answer`. В началото на всяка стъпка, преди `send`, провери `user.signal.aborted`.", "`for await` reads the pieces of `answer`. At the start of every step, before `send`, check `user.signal.aborted`."],
    ["При `true` излез от цикъла с `break`: така потокът на модела се затваря. `res.end()` след цикъла е в стартера.", "On `true` leave the loop with `break`: that closes the model stream. `res.end()` after the loop is in the starter."],
  ],
  "BASIC-026": [
    ["Представи си `limit` души на каса. Всеки обслужва задачи една след друга: свърши една и взима следващата, която никой още не е взел. Така работят най-много `limit` наведнъж.", "Picture `limit` people at a till. Each one does jobs one after another: finishes one and takes the next one nobody has taken yet. So at most `limit` run at once."],
    ["Задачите не свършват в реда си, затова записвай всеки резултат на мястото на неговата задача, не в края на масива. Функцията свършва, когато свършат всички „души“.", "Jobs don't finish in their order, so save each result at the place of its job, not at the end of the array. The function is done when all the \"people\" are done."],
  ],
  "BASIC-027": [
    ["Направи малка функция „верен ли е отговорът“: `trim` и малки букви от двете страни.", "Write a small function \"is the answer right\": `trim` and lower case on both sides."],
    ["За всеки въпрос питай и двете версии и увеличи брояча на тази, която е права. Победителят идва от сравнението накрая.", "For every question ask both versions and increase the counter of the one that is right. The winner comes from comparing at the end."],
  ],
  "BASIC-028": [
    ["Един цикъл може да събере всичко: колко са минали, цената на всяко изпълнение и сбора на ms.", "One loop can collect everything: how many passed, the cost of every run and the sum of ms."],
    ["Цената на входа и на изхода се смята поотделно, всяка със своята цена. Закръгляш само средното време, не цената.", "The cost of the input and of the output is counted separately, each with its own price. Round only the average time, not the cost."],
  ],
  "BACKEND-001": [
    ["Функцията връща друга функция `(req, res, next) => ...`. Вътре извикай `schema.safeParse(req.body)`.", "The function returns another function `(req, res, next) => ...`. Inside, call `schema.safeParse(req.body)`."],
    ["При грешка имената на полетата са в `error.issues`, в `path[0]` на всеки проблем. При успех сложи `data` в `req.body`.", "On failure the field names are in `error.issues`, in `path[0]` of every issue. On success put `data` into `req.body`."],
  ],
  "BACKEND-002": [
    ["Обработчикът на грешки има 4 параметъра: `(err, req, res, next)`.", "The error handler has 4 parameters: `(err, req, res, next)`."],
    ["`err instanceof AppError` хваща и наследниците му. Всичко друго е 500 с общия текст.", "`err instanceof AppError` also catches its children. Everything else is 500 with the general text."],
  ],
  "BACKEND-003": [
    ["Пиши `CREATE TABLE messages (...)` с четирите колони, разделени със запетаи.", "Write `CREATE TABLE messages (...)` with the four columns, separated by commas."],
    ["Правилата се пишат след типа на колоната, в реда от таблицата.", "The rules go after the column's type, in the order of the table."],
  ],
  "BACKEND-004": [
    ["Започни от таблицата с разговорите и остави само тези на потребителя. После закачи съобщенията към тях.", "Start from the table of conversations and keep only the user's ones. Then attach the messages to them."],
    ["Обикновеният JOIN губи разговор без съобщения, а LEFT JOIN го пази. Броиш колоната на съобщението, не целия ред: в празния разговор тя е NULL, а NULL не се брои.", "A plain JOIN loses a conversation without messages; LEFT JOIN keeps it. Count the message's column, not the whole row: in the empty conversation it is NULL, and NULL is not counted."],
  ],
  "BACKEND-005": [
    ["Две условия в `WHERE`: разговорът и `seq > after`.", "Two conditions in `WHERE`: the conversation and `seq > after`."],
    ["Сортирай по `seq` и сложи `LIMIT`. Стойностите са параметри `$1`, `$2`, `$3`.", "Sort by `seq` and add `LIMIT`. The values are parameters `$1`, `$2`, `$3`."],
  ],
  "BACKEND-006": [
    ["И двете заявки са вътре във функцията, която подаваш на `db.transaction`.", "Both queries are inside the function you pass to `db.transaction`."],
    ["Ползвай `tx.query`, не `db.query`: само заявките през `tx` се отменят заедно.", "Use `tx.query`, not `db.query`: only queries through `tx` are undone together."],
  ],
  "BACKEND-007": [
    ["Провери, че хедърът започва с `\"Bearer \"` и че след това остава нещо. Иначе 401 и `return`.", "Check that the header starts with `\"Bearer \"` and that something is left after it. Otherwise 401 and `return`."],
    ["`await verify(token)`: потребител → `res.locals.user` и `next()`; `null` → 401.", "`await verify(token)`: a user → `res.locals.user` and `next()`; `null` → 401."],
  ],
  "BACKEND-008": [
    ["Подписът е HMAC на първите две части, свързани с точка. Времената в токена са в секунди, а now е в милисекунди.", "The signature is the HMAC of the first two parts joined with a dot. The times in the token are in seconds, and now is in milliseconds."],
    ["При проверка сложи всичко в try/catch и връщай null при първото нарушено правило: брой части, алгоритъм, подпис, срок.", "When verifying, put everything in try/catch and return null at the first broken rule: number of parts, algorithm, signature, expiry."],
  ],
  "BACKEND-009": [
    ["`find` по id връща разговора, но това не е достатъчно.", "`find` by id returns the conversation, but that is not enough."],
    ["Сравни и `userId`: само ако и двете съвпадат, разговорът е негов.", "Compare `userId` too: only when both match is the conversation theirs."],
  ],
  "BACKEND-010": [
    ["Направи хеша на ключа точно както е описан в условието, без да променяш ключа.", "Make the hash of the key exactly as the spec says, without changing the key."],
    ["Потърси хеша в users. Ако го няма, върни null, не undefined.", "Look for the hash in users. If it is not there, return null, not undefined."],
  ],
  "BACKEND-011": [
    ["Пази за всеки потребител две неща: кога е започнала минутата му и колко заявки има в нея.", "Keep two things for every user: when their minute started and how many requests are in it."],
    ["Нова минута започва, когато потребителят е нов или са минали поне 60 секунди от началото: тогава броят става 1. Иначе добави 1 и сравни с limit.", "A new minute starts when the user is new or at least 60 seconds have passed since the start: then the count becomes 1. Otherwise add 1 and compare with limit."],
  ],
  "BACKEND-013": [
    ["`for await (const piece of answer)` чете парчетата едно по едно.", "`for await (const piece of answer)` reads the pieces one by one."],
    ["За всяко парче един `res.write`: `\"data: \"` + `JSON.stringify({ text: piece })` + два нови реда.", "For every piece one `res.write`: `\"data: \"` + `JSON.stringify({ text: piece })` + two new lines."],
  ],
  "BACKEND-014": [
    ["Похарчените пари на нов потребител са 0: `spent.get(userId) ?? 0`.", "A new user's spent money is 0: `spent.get(userId) ?? 0`."],
    ["Проверката е преди извикването на модела; добавянето на цената е след него.", "The check is before the model call; adding the cost is after it."],
  ],
  "BACKEND-015": [
    ["Проверките са в реда от условието: първо типът, после дължината. Всеки грешен случай отговаря веднага и не продължава надолу.", "The checks go in the order of the spec: first the type, then the length. Every wrong case answers at once and does not go further down."],
    ["Чак когато и двете проверки минат, добави текста в края на опашката. Позицията е колко документа има в опашката след това.", "Only when both checks pass, add the text at the end of the queue. The position is how many documents are in the queue after that."],
  ],
  "BACKEND-016": [
    ["Извикай embedder-а веднъж с целия масив текстове. Получаваш масив вектори в същия ред.", "Call the embedder once with the whole array of texts. You get an array of vectors in the same order."],
    ["Мини през текстовете с позицията им: позицията е и в id-то, и показва кой вектор е на този текст.", "Go through the texts with their position: the position is in the id, and it also says which vector belongs to this text."],
  ],
  "BACKEND-017": [
    ["Първо остави само парчетата на този потребител. Всичко останало прави само с тях.", "First keep only this user's chunks. Do everything else only with them."],
    ["Подреди ги по сходство с въпроса, от най-голямото, вземи първите count и от всяко само текста.", "Sort them by similarity to the question, the biggest first, take the first count, and from each only the text."],
  ],
  "BACKEND-018": [
    ["Регексът търси отваряща скоба, едно или повече числа и затваряща скоба; числата слагаш в група, за да ги вземеш после. С matchAll минаваш през всички намерени.", "The regex looks for an opening bracket, one or more digits and a closing bracket; put the digits in a group so you can take them later. matchAll goes through every match."],
    ["Числото 1 е първият източник. Добавяй източник само ако го има и още не е в резултата.", "Number 1 is the first source. Add a source only if it exists and is not in the result yet."],
  ],
  "BACKEND-019": [
    ["Пази всички задачи по id (Map) и отделен списък с id-тата, които чакат, най-старото първо.", "Keep all jobs by id (a Map) and a separate list of the ids that wait, the oldest first."],
    ["runNext взима първото id от списъка. При неуспех и оставащи опити го слага обратно в края на списъка.", "runNext takes the first id of the list. On a failure with attempts left, it puts it back at the end of the list."],
  ],
  "BACKEND-020": [
    ["Върти, докато има стъпки след run.next. Следващата стъпка винаги е тази на индекс run.next.", "Loop while there are steps after run.next. The next step is always the one at index run.next."],
    ["Провери риска и одобрението, преди да пуснеш стъпката. След като рискова стъпка мине, одобрението е изразходвано.", "Check the risk and the approval before you run the step. After a risky step has run, the approval is used up."],
  ],
  "BACKEND-021": [
    ["Middleware-ът пуска заявката нататък веднага, всеки път.", "The middleware lets the request go on at once, every time."],
    ["Преди това кажи на отговора какво да прави, когато бъде изпратен: само тогава статусът вече е известен.", "Before that, tell the response what to do when it has been sent: only then is the status known."],
  ],
  "BACKEND-022": [
    ["Първо провери адреса на базата и хвърли грешката от условието, ако липсва.", "First check the database address and throw the error from the spec if it is missing."],
    ["Променливите са текст: портът трябва да стане число. Без порт ползвай 3000.", "Variables are text: the port has to become a number. Without a port use 3000."],
  ],
  "BACKEND-023": [
    ["Препиши инструкциите от таблицата в същия ред, по една на ред.", "Copy the instructions from the table in the same order, one per line."],
    ["`.dockerignore` е просто списък: по едно име на ред.", "`.dockerignore` is just a list: one name per line."],
  ],
  "BACKEND-024": [
    ["Направи първо middleware за автентикация и го сложи след `/health`; после маршрутите един по един.", "Make the auth middleware first and put it after `/health`; then the routes one by one."],
    ["Пази разговорите в `Map` по id със `userId` и масив съобщения; „чужд разговор“ и „няма такъв“ връщат едно и също 404.", "Keep conversations in a `Map` by id with `userId` and a messages array; \"someone else's\" and \"doesn't exist\" return the same 404."],
  ],
  "BACKEND-025": [
    ["Раздели `content` с регекс за празен ред, `trim` на всяка част и махни празните.", "Split `content` with a regex for a blank line, `trim` every part and drop the empty ones."],
    ["За `/ask`: само парчетата на потребителя, сортирани по косинусово сходство, първите 3; цитатите идват от числата в отговора.", "For `/ask`: only the user's chunks, sorted by cosine similarity, the first 3; citations come from the numbers in the answer."],
  ],
  "BACKEND-026": [
    ["Започни с обикновен INSERT на двете стойности. Пусни Example 2: ще видиш грешката, когато ключът вече го има.", "Start with a plain INSERT of the two values. Run Example 2: you will see the error when the key is already there."],
    ["Добави след VALUES частта, която казва какво да стане при конфликт по key: смени value с новата стойност.", "After VALUES, add the part that says what happens on a conflict on key: set value to the new value."],
  ],
  "BACKEND-027": [
    ["Започни от users, за да остане всеки потребител, и закачи разговорите му по user_id.", "Start from users, so every user stays, and attach their conversations by user_id."],
    ["Потребител без разговор има един ред, в който колоните на разговора са NULL. Остави само тези редове, подреди ги и върни само id-тата като масив от текстове.", "A user without a conversation has one row where the conversation's columns are NULL. Keep only those rows, sort them and return just the ids as an array of strings."],
  ],
  "BACKEND-028": [
    ["Първо остави само съобщенията на чата. После превърни времето в ден и групирай по него.", "First keep only the chat's messages. Then turn the time into a day and group by it."],
    ["Денят е текст YYYY-MM-DD: годината е първа, затова подреждането като текст е и подреждане по време.", "The day is a YYYY-MM-DD text: the year comes first, so sorting it as text is also sorting by time."],
  ],
  "BACKEND-029": [
    ["Вътрешната заявка избира по един ред на чат. Подреди така, че в рамките на чата най-новото съобщение да е първо, а при еднакво време по-голямото id.", "The inner query picks one row per chat. Sort so that within a chat the newest message is first, and with the same time the bigger id."],
    ["Външната заявка подрежда чатовете по времето на тези редове. Затова вътрешната трябва да върне и времето (и id), не само chatId и content.", "The outer query sorts the chats by the time of those rows. So the inner one must return the time (and id) too, not only chatId and content."],
  ],
  "EXPRESS-001": [
    ["Провери тялото първо (zod или ръчно). При грешка `return res.status(400).json({ error })`.", "Check the body first (zod or by hand). On error `return res.status(400).json({ error })`."],
    ["Сглоби задачата сам от позволените полета; `randomUUID()` за id, едно `new Date().toISOString()` за двете дати.", "Build the task yourself from the allowed fields; `randomUUID()` for the id, one `new Date().toISOString()` for both dates."],
  ],
  "EXPRESS-002": [
    ["`req.query.status` е `undefined`, когато го няма; само тогава връщаш всичко.", "`req.query.status` is `undefined` when it is missing; only then return everything."],
    ["`req.params.id` дава id-то от адреса; `find` и 404, ако няма такава.", "`req.params.id` gives the id from the URL; `find` and 404 if there is none."],
  ],
  "EXPRESS-003": [
    ["Намери задачата; ако я няма, 404. После провери всяко изпратено поле, преди да промениш каквото и да е.", "Find the task; if missing, 404. Then check every sent field before changing anything."],
    ["Променяй само полетата, които не са `undefined` в тялото, и обнови `updatedAt`.", "Change only the fields that are not `undefined` in the body, and update `updatedAt`."],
  ],
  "EXPRESS-004": [
    ["`findIndex` дава мястото на задачата или -1.", "`findIndex` gives the task's position or -1."],
    ["`splice(index, 1)` я маха; отговорът е `res.status(204).end()`.", "`splice(index, 1)` removes it; the response is `res.status(204).end()`."],
  ],
  "EXPRESS-005": [
    ["Започни с всички продукти и прилагай всеки филтър само ако параметърът го има.", "Start with all products and apply each filter only if its parameter is there."],
    ["Сравнявай категориите с `toLowerCase()` от двете страни; `inStock` провери, че е точно \"true\" или \"false\", преди да филтрираш.", "Compare categories with `toLowerCase()` on both sides; check that `inStock` is exactly \"true\" or \"false\" before filtering."],
  ],
  "EXPRESS-006": [
    ["Първо провери цените: `Number(...)`, `Number.isInteger` и `>= 0`; после `min <= max`.", "First check the prices: `Number(...)`, `Number.isInteger` and `>= 0`; then `min <= max`."],
    ["За `q`: `trim`, малки букви, после `includes` в името или в някой таг (`some`).", "For `q`: `trim`, lower case, then `includes` in the name or in some tag (`some`)."],
  ],
  "EXPRESS-007": [
    ["Направи обект sort → функция за сравнение; непознат ключ значи 400.", "Make an object sort → compare function; an unknown key means 400."],
    ["При равни стойности сравни `id`. За `-` обърни само основното сравнение, не и това по id.", "When values are equal compare `id`. For `-` flip only the main comparison, not the one by id."],
  ],
  "EXPRESS-008": [
    ["Провери `page` и `pageSize` като цели числа в границите им; липсващите взимат стойността по подразбиране.", "Check `page` and `pageSize` as whole numbers in their range; missing ones take the default."],
    ["Началото е `(page - 1) * pageSize`; `slice(start, start + pageSize)` дава страницата.", "The start is `(page - 1) * pageSize`; `slice(start, start + pageSize)` gives the page."],
  ],
  "EXPRESS-009": [
    ["Направи двата обработчика `async` и в двата `await deps.catalog.getAll()`.", "Make both handlers `async` and in both `await deps.catalog.getAll()`."],
    ["Едно error middleware с 4 параметъра след маршрутите хваща грешката и от двата.", "One error middleware with 4 parameters after the routes catches the error from both."],
  ],
  "EXPRESS-010": [
    ["Middleware-ът е `async`: първо извади токена от хедъра, иначе 401 и `return`.", "The middleware is `async`: first take the token out of the header, otherwise 401 and `return`."],
    ["`verify` е в try/catch: catch значи 503; `null` значи 401; потребител значи `res.locals.user` и `next()`.", "`verify` goes inside try/catch: catch means 503; `null` means 401; a user means `res.locals.user` and `next()`."],
  ],
  "EXPRESS-011": [
    ["Провери тялото (title след `trim`, body, visibility) и при грешка 400.", "Check the body (title after `trim`, body, visibility) and on error 400."],
    ["`ownerId` винаги е `res.locals.user.id`; списъкът е `filter` по него.", "`ownerId` is always `res.locals.user.id`; the list is a `filter` by it."],
  ],
  "EXPRESS-012": [
    ["Напиши `canSee(user, note)` с трите условия, свързани с `||`.", "Write `canSee(user, note)` with the three conditions joined with `||`."],
    ["Списъкът е `filter` с `canSee`; за една бележка: няма я или `!canSee` → 404.", "The list is a `filter` with `canSee`; for one note: missing or `!canSee` → 404."],
  ],
  "EXPRESS-013": [
    ["`find` дава истинската бележка от масива; промяна по нея е запазена.", "`find` gives the real note from the array; a change to it is saved."],
    ["За всяко от трите полета: ако `req.body.поле !== undefined`, запиши го. После `updatedAt`.", "For each of the three fields: if `req.body.field !== undefined`, save it. Then `updatedAt`."],
  ],
  "EXPRESS-014": [
    ["Провери ролята първо: не е admin → 403 и `return`.", "Check the role first: not admin → 403 and `return`."],
    ["Започни с `{ totalNotes: 0, private: 0, team: 0, byOwner: {} }` и мини веднъж през бележките; `byOwner[id] = (byOwner[id] ?? 0) + 1`.", "Start with `{ totalNotes: 0, private: 0, team: 0, byOwner: {} }` and go through the notes once; `byOwner[id] = (byOwner[id] ?? 0) + 1`."],
  ],
  "EXPRESS-015": [
    ["Редът на проверките има значение: първо „вижда ли я“ (404), после „може ли да я променя“.", "The order of the checks matters: first \"can they see it\" (404), then \"can they change it\"."],
    ["Собственик е `note.ownerId === user.id`; admin е `user.role === \"admin\"`.", "Owner is `note.ownerId === user.id`; admin is `user.role === \"admin\"`."],
  ],
  "EXPRESS-016": [
    ["`findIndex` дава и бележката (`notes[index]`), и мястото ѝ.", "`findIndex` gives both the note (`notes[index]`) and its place."],
    ["Ако `editStatus` не е 200, върни същия статус; иначе `splice` и `res.status(204).end()`.", "If `editStatus` is not 200, return that same status; otherwise `splice` and `res.status(204).end()`."],
  ],
  "AI-001": [
    ["Приоритетът идва от модела; после приложи двете правила по ред: първо смяната за безплатния план, после „човек ли отговаря“.", "The priority comes from the model; then apply the two rules in order: first the change for the free plan, then \"does a person answer\"."],
    ["`human` е истина само ако планът е \"paid\" и приоритетът (вече сменен) е \"high\" или \"urgent\".", "`human` is true only if the plan is \"paid\" and the (already changed) priority is \"high\" or \"urgent\"."],
  ],
  "AI-002": [
    ["`answer` и `timer` вече са готови в стартера. Не ги пипаш: само чакаш онова от двете, което свърши първо.", "`answer` and `timer` are already ready in the starter. You don't change them: you only wait for whichever of the two finishes first."],
    ["`Promise.race` получава масив с двете. С `await` дава текста, ако `answer` е първо, или хвърля `Too slow`, ако `timer` е първо. Върни това, което дава.", "`Promise.race` gets an array with both. With `await` it gives the text if `answer` is first, or throws `Too slow` if `timer` is first. Return what it gives."],
  ],
  "AI-003": [
    ["`map` минава през частите и пази реда.", "`map` goes through the parts and keeps the order."],
    ["Провери `part.type`: текстът се връща същият, картинката става нов обект с `image_url`.", "Check `part.type`: text is returned as it is, a picture becomes a new object with `image_url`."],
  ],
  "AI-004": [
    ["Не разчитай, че едно парче е едно събитие. Събирай парчетата в един низ (буфера). Цяло събитие има само когато в него се появи `\\n\\n`.", "Don't count on one chunk being one event. Collect the chunks in one string (the buffer). There is a whole event only when `\\n\\n` shows up in it."],
    ["Когато има цяло събитие, вземи текста преди `\\n\\n`, без `data: ` отпред, и го прочети като JSON. В буфера остава само това след `\\n\\n`, а там може да има още едно цяло събитие.", "When there is a whole event, take the text before `\\n\\n`, without `data: ` at the start, and read it as JSON. Only what comes after `\\n\\n` stays in the buffer, and there may be another whole event in it."],
  ],
  "AI-005": [
    ["Питай моделите един по един с `await ask(model, question)`. Първият отговор, който получиш, е и резултатът на функцията.", "Ask the models one by one with `await ask(model, question)`. The first answer you get is the result of the function."],
    ["Когато `ask` хвърли грешка, функцията ти не трябва да спре, а да продължи със следващия модел. Ако никой не отговори, трябва ти грешката на последния.", "When `ask` throws, your function must not stop, but go on with the next model. If nobody answers, you need the last one's error."],
  ],
  "AI-006": [
    ["`Object.entries(fields)` дава име и `{ value, confidence }` в реда им.", "`Object.entries(fields)` gives the name and `{ value, confidence }` in their order."],
    ["Съмнително е, ако `value` е `null`, `value.trim()` е празно, или `confidence < minConfidence`.", "It is doubtful if `value` is `null`, `value.trim()` is empty, or `confidence < minConfidence`."],
  ],
  "SDK-001": [
    ["Стартерът показва извикването: подай `model`, `instructions` и `prompt` в един обект на `generateText`.", "The starter shows the call: pass `model`, `instructions` and `prompt` in one object to `generateText`."],
    ["Резултатът има `text` и `usage.totalTokens`; върни ги в нов обект.", "The result has `text` and `usage.totalTokens`; return them in a new object."],
  ],
  "SDK-002": [
    ["Добави `output: Output.object({ schema: contactSchema })` към извикването.", "Add `output: Output.object({ schema: contactSchema })` to the call."],
    ["Върни `result.output`. Не слагай try/catch: грешката трябва да излезе навън.", "Return `result.output`. Don't add try/catch: the error must go out."],
  ],
  "SDK-003": [
    ["Инструментът се прави с `tool({ inputSchema: z.object({ orderId: z.string() }), execute: ... })`.", "The tool is made with `tool({ inputSchema: z.object({ orderId: z.string() }), execute: ... })`."],
    ["Сложи го в `tools: { getOrder: ... }`; `execute` получава `{ orderId }` и връща `findOrder(orderId)`.", "Put it in `tools: { getOrder: ... }`; `execute` gets `{ orderId }` and returns `findOrder(orderId)`."],
  ],
  "SDK-004": [
    ["Първо провери `req.body.prompt`; празен или липсващ → 400 и `return`.", "First check `req.body.prompt`; empty or missing → 400 and `return`."],
    ["Не събирай парчетата в един низ: всяко парче от `result.textStream` го пращаш веднага, щом дойде. Когато свършат, затваряш отговора.", "Don't collect the pieces into one string: send every piece of `result.textStream` as soon as it comes. When they are over, close the response."],
  ],
  "SDK-005": [
    ["`history.map` превръща всеки ход: \"me\" → \"user\", \"bot\" → \"assistant\", `text` → `content`.", "`history.map` turns every turn: \"me\" → \"user\", \"bot\" → \"assistant\", `text` → `content`."],
    ["Добави въпроса като последно `user` съобщение и подай масива като `messages`.", "Add the question as the last `user` message and pass the array as `messages`."],
  ],
  "SDK-006": [
    ["Броят стъпки е дължината на `result.steps`.", "The number of steps is the length of `result.steps`."],
    ["`flatMap` през стъпките и после през `toolCalls` дава всички `toolName` в ред.", "`flatMap` over the steps and then over `toolCalls` gives every `toolName` in order."],
  ],
  "SDK-007": [
    ["`customProvider({ languageModels: { fast, smart } })` е целият `createModels`.", "`customProvider({ languageModels: { fast, smart } })` is the whole `createModels`."],
    ["Името зависи от `question.length > 100`; моделът е `provider.languageModel(name)`.", "The name depends on `question.length > 100`; the model is `provider.languageModel(name)`."],
  ],
  "AGENT-001": [
    ["`map` през инструментите: нов обект с три полета за всеки.", "`map` over the tools: a new object with three fields for each."],
    ["`parameters` идва от `z.toJSONSchema(tool.schema)`.", "`parameters` comes from `z.toJSONSchema(tool.schema)`."],
  ],
  "AGENT-002": [
    ["Три `if`-а в реда от условието; всеки връща веднага.", "Three `if`s in the order of the task; each returns right away."],
    ["Правото се проверява с `userRights.includes(tool.right)`.", "The right is checked with `userRights.includes(tool.right)`."],
  ],
  "AGENT-003": [
    ["Два цикъла: външен за плановете (най-много 3) и вътрешен за стъпките на плана. Резултатите са в един общ масив.", "Two loops: an outer one for the plans (at most 3) and an inner one for the steps of a plan. The results are in one shared array."],
    ["Сложи вътрешния цикъл в try/catch: при грешка запомни съобщението ѝ за следващия makePlan; ако това беше третият план, хвърли грешката.", "Put the inner loop in try/catch: on an error remember its message for the next makePlan; if it was the third plan, throw the error."],
  ],
  "AGENT-004": [
    ["Сложи извикването на рутера в try/catch: при грешка няма име, и пак продължаваш.", "Put the call of the router in try/catch: on an error there is no name, and you still go on."],
    ["Търси агент с точно това име; ако няма такъв, вземи първия от списъка. Само на него викаш answer.", "Look for an agent with exactly this name; if there is none, take the first of the list. Call answer only on it."],
  ],
  "AGENT-005": [
    ["Направи си малка функция, която дава „ключ“ на аргументите: подреденият текст, а ако текстът не е JSON, самият текст.", "Write a small function that gives a \"key\" for the arguments: the sorted text, or the text itself when it is not JSON."],
    ["Повторение е, когато някое от предишните извиквания е със същото име и със същия ключ.", "It is a repeat when one of the previous calls has the same name and the same key."],
  ],
  "AGENT-006": [
    ["Първо направи текста: string остава какъвто е, всичко друго минава през JSON.stringify.", "First make the text: a string stays as it is, everything else goes through JSON.stringify."],
    ["Ако текстът е по-дълъг от maxChars, вземи началото му и бележка колко знака си махнал.", "If the text is longer than maxChars, take its start and a note how many characters you left out."],
  ],
  "AIOPS-001": [
    ["Направи текста с малки букви веднъж, преди да търсиш.", "Make the text lower case once, before you search."],
    ["Опасен е, ако някоя от фразите се среща в него цялата, не само една дума от нея.", "It is dangerous if one of the phrases is in it as a whole, not only one word of it."],
  ],
  "AIOPS-002": [
    ["Сортирай копие на времената като числа; без функция за сравнение 100 застава преди 9.", "Sort a copy of the times as numbers; without a compare function 100 comes before 9."],
    ["Мястото е процентът от броя, закръглено винаги нагоре. Масивът брои от 0, а мястото от 1.", "The place is the percent of the count, always rounded up. The array counts from 0, the place from 1."],
  ],
  "AIOPS-003": [
    ["Ако въпросът вече се пита, изчакай неговия Promise и не викай ask.", "If the question is being asked already, wait for its Promise and don't call ask."],
    ["Сложи Promise-а в running веднага, преди да го чакаш; махни въпроса, когато отговорът стане готов, дори при грешка.", "Put the Promise in running at once, before you wait for it; remove the question when the answer is ready, even on an error."],
  ],
  "AIOPS-004": [
    ["Мини през имената на оценките от before в техния ред.", "Go through the names of the scores of before in their order."],
    ["Спадът е старото минус новото. Пази името само когато спадът е строго по-голям от allowed; по-добра оценка никога не е спад.", "The drop is the old one minus the new one. Keep the name only when the drop is strictly bigger than allowed; a better score is never a drop."],
  ],
  "AIOPS-005": [
    ["Последните две цифри са остатъкът при деление на 100.", "The last two digits are the remainder of dividing by 100."],
    ["Нов модел е само когато остатъкът е строго по-малък от percent; равното е стар модел.", "It is the new model only when the remainder is strictly less than percent; equal is the old model."],
  ],
  "AIOPS-006": [
    ["Целият run е в callback-а на главния span; вътре направи същото за всяка стъпка, една след друга, с await.", "The whole run is in the callback of the main span; inside, do the same for every step, one after another, with await."],
    ["Около всяка стъпка и около целия run: при грешка сложи статус ERROR и хвърли пак. Span-ът трябва да се затвори и при успех, и при грешка.", "Around every step and around the whole run: on an error set the status ERROR and throw again. The span has to be ended both on success and on an error."],
  ],
  "FT-001": [
    ["Пресметни две булеви стойности: трябва ли RAG и трябва ли fine-tuning.", "Compute two booleans: is RAG needed and is fine-tuning needed."],
    ["Четирите отговора идват от комбинацията им: и двете, само едното, или нито едно.", "The four answers come from their combination: both, only one, or neither."],
  ],
  "FT-002": [
    ["Раздели на редове и пробвай `JSON.parse` в try/catch за всеки.", "Split into lines and try `JSON.parse` inside try/catch for each."],
    ["Пази въпросите в `Set`; ако въпросът вече е там, прескочи реда.", "Keep the questions in a `Set`; if the question is already there, skip the line."],
  ],
  "FT-003": [
    ["Един `map` през токените.", "One `map` over the tokens."],
    ["`role === \"assistant\" ? id : -100`.", "`role === \"assistant\" ? id : -100`."],
  ],
  "FT-004": [
    ["Безкраен цикъл `while (true)`, който излиза само с `return` или `throw`.", "An endless loop `while (true)` that leaves only with `return` or `throw`."],
    ["`wait()` е само при \"running\", след проверката.", "`wait()` happens only on \"running\", after the check."],
  ],
  "FT-005": [
    ["`examples.map(...)` прави по един ред с `JSON.stringify` на обекта.", "`examples.map(...)` makes one line each with `JSON.stringify` of the object."],
    ["`join(\"\\n\")` ги свързва без нов ред накрая; празен масив дава \"\" сам.", "`join(\"\\n\")` joins them with no new line at the end; an empty array gives \"\" by itself."],
  ],
  "FT-006": [
    ["Номерът на пример с индекс i е i + 1.", "The number of the example with index i is i + 1."],
    ["Ако `(i + 1) % every === 0`, отива в test, иначе в train.", "If `(i + 1) % every === 0`, it goes to test, otherwise to train."],
  ],
  "INT-001": [
    ["Направи речник id на курс → заглавие (`Map`), за да не търсиш всеки път.", "Make a lookup course id → title (`Map`), so you don't search every time."],
    ["За всеки студент: `filter` на записванията му и `map` към заглавията.", "For every student: `filter` their enrollments and `map` them to titles."],
  ],
  "INT-002": [
    ["За всяка поръчка намери отстъпките на клиента през свързващия списък.", "For every order find the customer's discounts through the linking list."],
    ["Вземи най-голямата (`Math.max`, 0 ако няма) и плати `price * (100 - max) / 100`.", "Take the biggest (`Math.max`, 0 if none) and pay `price * (100 - max) / 100`."],
  ],
  "INT-003": [
    ["Брой с `Map` по въпроса с малки букви; `Map` пази реда на първото появяване.", "Count with a `Map` keyed by the lower-case question; a `Map` keeps the order of first appearance."],
    ["Сортирай по брой (от голям към малък); при равен брой `sort` пази реда, затова първият зададен остава отпред.", "Sort by count (largest first); with equal counts `sort` keeps the order, so the first asked stays in front."],
  ],
  "INT-004": [
    ["Сортирай копие по начало.", "Sort a copy by start."],
    ["Мини по ред: ако срещата започва преди или точно когато свършва последната, разшири края; иначе започни нова.", "Go in order: if a meeting starts before or exactly when the last one ends, extend the end; otherwise start a new one."],
  ],
  "INT-005": [
    ["`Map` пази реда на добавяне: първият ключ е най-старият.", "A `Map` keeps the insertion order: the first key is the oldest."],
    ["„Използване“ = изтрий и добави отново. При препълване изтрий `map.keys().next().value`.", "\"Using\" = delete and add again. When full, delete `map.keys().next().value`."],
  ],
  "INT-006": [
    ["Пусни `limit` работника; всеки взима следващия свободен индекс и записва резултата на мястото му.", "Start `limit` workers; each takes the next free index and saves the result at its place."],
    ["`await Promise.all(workers)`, после върни масива с резултатите.", "`await Promise.all(workers)`, then return the results array."],
  ],
  "INT-007": [
    ["Във всеки кръг мини по списъка и вземи първата стъпка, която още не е направена и всичките ѝ `needs` са направени.", "In every round go through the list and take the first step that is not done yet and all of whose `needs` are done."],
    ["Ако в някой кръг няма готова стъпка, а има останали, това е кръг: хвърли грешката.", "If in a round no step is ready but some are left, it is a circle: throw."],
  ],
  "INT-008": [
    ["Пусни тестовете и чети едно падане: какво очаква и какво получава.", "Run the tests and read one failure: what it expects and what it gets."],
    ["Търси трите неща от условието: всяка дума (не някоя), малки букви и сортиране на копие.", "Look for the three things in the task: every word (not some), lower case, and sorting a copy."],
  ],
  "INT-009": [
    ["Част 1: речник модел → цена и сбор по потребител.", "Part 1: a lookup model → price and a sum per user."],
    ["Част 2: `Set` с видените id; част 3: пази оставащите безплатни токени за всеки потребител и ги вади, преди да плаща.", "Part 2: a `Set` of seen ids; part 3: keep the remaining free tokens for every user and take them off before paying."],
  ],
  "LC-001": [
    ["Промптът е масив от двойки: `[\"system\", \"...\"]` и `[\"human\", \"{text}\"]`.", "The prompt is an array of pairs: `[\"system\", \"...\"]` and `[\"human\", \"{text}\"]`."],
    ["Свържи трите части с два `pipe`.", "Join the three parts with two `pipe`s."],
  ],
  "LC-002": [
    ["`this.notes.filter(note => note.includes(query))`.", "`this.notes.filter(note => note.includes(query))`."],
    ["Всяка бележка става `new Document({ pageContent: note })`.", "Every note becomes `new Document({ pageContent: note })`."],
  ],
  "LC-003": [
    ["Възелът връща `{ number: state.number * 2 }`.", "The node returns `{ number: state.number * 2 }`."],
    ["Функцията за избор връща \"double\" или `END` според числото; подай и двете имена в масива.", "The choose function returns \"double\" or `END` depending on the number; pass both names in the array."],
  ],
  "LC-004": [
    ["Reducer-ът е `(old, update) => [...old, ...update]`, а default е `() => []`.", "The reducer is `(old, update) => [...old, ...update]`, and default is `() => []`."],
    ["Възелът връща само новото съобщение в масив; reducer-ът го добавя.", "The node returns only the new message in an array; the reducer adds it."],
  ],
  "LC-005": [
    ["Всеки възел връща `{ text: ... }` с новия текст.", "Every node returns `{ text: ... }` with the new text."],
    ["Три `addEdge`: START→clean, clean→shout, shout→END.", "Three `addEdge`s: START→clean, clean→shout, shout→END."],
  ],
  "LC-006": [
    ["Функцията само връща текст с името на възела.", "The function only returns a text with the node's name."],
    ["„Най-много 50“ значи `<= 50`.", "\"At most 50\" means `<= 50`."],
  ],
  "LC-007": [
    ["`const answer = interrupt(...)`: при първото пускане спира тук.", "`const answer = interrupt(...)`: on the first run it stops here."],
    ["След отговора възелът тръгва отначало и `answer` е отговорът; провери дали е \"yes\".", "After the answer the node starts again and `answer` is the answer; check if it is \"yes\"."],
  ],
  "LC-008": [
    ["Reducer-ът връща нов масив: старите елементи, после новите.", "The reducer returns a new array: the old items, then the new ones."],
    ["`default: () => []` дава празния лог в началото.", "`default: () => []` gives the empty log at the start."],
  ],
  "LC-009": [
    ["Три `addNode` с имената от условието и функциите от стартера.", "Three `addNode`s with the names from the task and the functions from the starter."],
    ["Пет `addEdge`: два от START, два към writeSummary, един към END.", "Five `addEdge`s: two from START, two into writeSummary, one to END."],
  ],
  "MCP-001": [
    ["Регистрирай един инструмент с името и описанието от условието; входът му е обект с едно текстово поле word. Как се регистрира е показано в стартера.", "Register one tool with the name and description from the spec; its input is an object with one text field, word. The starter shows how to register it."],
    ["Вътре сравнявай с малки букви от двете страни. Намерените бележки свържи с нов ред; ако няма нито една, текстът е съобщението от условието.", "Inside, compare in lower case on both sides. Join the found notes with a new line; if there are none, the text is the message from the spec."],
  ],
  "MCP-002": [
    ["Провери трите случая точно в този ред: няма такъв продукт, остават по-малко от поисканите, иначе поръчката минава.", "Check the three cases in exactly this order: no such product, fewer left than asked, otherwise the order goes through."],
    ["Отказът е нормален резултат с флаг за грешка, не хвърлена грешка. Наличността намаляваш само когато поръчката мине.", "A refusal is a normal result with an error flag, not a thrown error. Lower the stock only when the order goes through."],
  ],
  "MCP-003": [
    ["Вземи инструментите от сървъра веднъж преди цикъла и ги превърни във формата, който моделът очаква. Давай ги на модела при всяко извикване.", "Get the tools from the server once before the loop and turn them into the shape the model expects. Give them to the model in every call."],
    ["Цикълът е като в BASIC-013; разликата е само кой изпълнява инструмента: сървърът. Аргументите идват като JSON текст и трябва да ги разчетеш.", "The loop is like BASIC-013; the only difference is who runs the tool: the server. The arguments come as JSON text and you have to parse them."],
  ],
  "MCP-004": [
    ["Ресурсът има шаблон с id и функция, която изброява всички бележки: адрес и заглавие за всяка. Описанието отива в конфигурацията.", "The resource has a template with an id and a function that lists all notes: an address and a title for each. The description goes in the config."],
    ["При четене намери бележката по id от адреса. Ако я няма, хвърли грешката от условието; ако я има, върни текста ѝ с адреса, който е поискан.", "When reading, find the note by the id from the address. If it is not there, throw the error from the spec; if it is, return its text with the address that was asked for."],
  ],
  "MCP-005": [
    ["Регистрирай една подкана с името и описанието от условието. Двата аргумента са текстове, затова и броят думи е текст.", "Register one prompt with the name and description from the spec. Both arguments are texts, so the number of words is a text too."],
    ["Функцията връща едно съобщение от потребителя. Текстът му е изречението с броя думи, празен ред и после самия текст.", "The function returns one message from the user. Its text is the sentence with the number of words, an empty line, and then the text itself."],
  ],
  "MCP-006": [
    ["За списъка мини през сървърите в реда им и за всеки вземи инструментите му. Пред всяко име сложи името на сървъра и разделителя.", "For the list, go through the servers in their order and get the tools of each. Put the server's name and the separator in front of every name."],
    ["За извикването раздели името на първия разделител: отляво е сървърът, отдясно е инструментът. Ако сървърът го няма, хвърли грешка; текстовете от резултата свържи с нов ред.", "For the call, split the name at the first separator: the server is on the left, the tool is on the right. If there is no such server, throw; join the texts of the result with a new line."],
  ],
  "RAG-001": [
    ["Раздели на редове и мини по тях, като пазиш текущата част.", "Split into lines and go through them, keeping the current part."],
    ["Ред с `# ` започва нова част; другите редове се добавят към текста на текущата. Накрая `join(\"\\n\")`.", "A line with `# ` starts a new part; other lines go into the current part's text. At the end `join(\"\\n\")`."],
  ],
  "RAG-002": [
    ["`embed`: мини през ключовете на `now`; ново е, ако текстът в `saved` е различен (или липсва).", "`embed`: go through the keys of `now`; it is new if the text in `saved` is different (or missing)."],
    ["`remove`: ключовете на `saved`, които ги няма в `now` (`in`).", "`remove`: the keys of `saved` that are not in `now` (`in`)."],
  ],
  "RAG-003": [
    ["Пази точките на всяко id на едно място (обект или Map). Мини през двата списъка и добавяй точките на всяко място.", "Keep the points of every id in one place (an object or a Map). Go through both lists and add the points of every place."],
    ["Първото място е с индекс 0, а точките му са 1. След това подреди id-тата по точки, от най-много.", "The first place has index 0, and its points are 1. Then sort the ids by points, the most first."],
  ],
  "RAG-004": [
    ["Започни с `must` с едното правило за компанията.", "Start with `must` holding the one rule for the company."],
    ["Само ако `documentIds.length > 0`, добави второто правило с `any`.", "Only if `documentIds.length > 0`, add the second rule with `any`."],
  ],
  "RAG-005": [
    ["Намери източника на всеки цитат: номер 1 е първият елемент на sources.", "Find the source of every quote: number 1 is the first item of sources."],
    ["Остави цитатите, чийто текст не е точно в техния източник, и от тях върни само текста.", "Keep the quotes whose text is not exactly in their source, and return only their text."],
  ],
  "RAG-006": [
    ["Намери мястото на първия елемент от found, който е в relevant. Редът на relevant няма значение.", "Find the place of the first item of found that is in relevant. The order of relevant doesn't matter."],
    ["Ако няма такъв, резултатът е 0. Иначе е 1, делено на мястото, като първото място е 1, а не 0.", "If there is none, the result is 0. Otherwise it is 1 divided by the place, where the first place is 1, not 0."],
  ],
  "WORK-001": [
    ["Пусни `try:work:1` и виж кои парчета се намират. В кое парче е изречението за 30 дни и какво още има в него?", "Run `try:work:1` and see which chunks are found. Which chunk has the sentence about 30 days, and what else is in it?"],
    ["`splitIntoChunks` трябва да реже по раздели (`#` и `##`), не по брой знаци.", "`splitIntoChunks` must cut at sections (`#` and `##`), not by a number of characters."],
  ],
  "WORK-002": [
    ["Копирай формата на `refundOrder`: същите `parameters`, същото търсене на поръчката.", "Copy the shape of `refundOrder`: the same `parameters`, the same order lookup."],
    ["`dangerous: true` е всичко, което `runAgent` иска, за да поиска одобрение.", "`dangerous: true` is all `runAgent` needs to ask for approval."],
  ],
  "WORK-003": [
    ["Прочети `trimHistory`: наистина ли връща последните `max` съобщения?", "Read `trimHistory`: does it really return the last `max` messages?"],
    ["`slice` с отрицателно число взима от края и не променя масива.", "`slice` with a negative number takes from the end and doesn't change the array."],
  ],
  "WORK-004": [
    ["Виж какво точно пише моделът в провалените случаи на eval-а.", "See exactly what the model writes in the failing eval cases."],
    ["Нормализирай текста преди сравнението: малки букви, `trim`, махни точка накрая и `category:` отпред.", "Normalize the text before comparing: lower case, `trim`, remove a dot at the end and `category:` in front."],
  ],
  "WORK-005": [
    ["Намери списъка с кодове, които се повтарят, и добави 529.", "Find the list of codes that are retried and add 529."],
    ["След цикъла с повторения: ако има `backupModel`, още едно извикване със сменен `model`; иначе хвърли последната грешка.", "After the retry loop: if there is `backupModel`, one more call with the model changed; otherwise throw the last error."],
  ],
  "WORK-006": [
    ["Намери функцията в `tools.ts`, която търси поръчка по id. Какво не проверява?", "Find the function in `tools.ts` that looks up an order by id. What doesn't it check?"],
    ["Добави там условие за `session.customerId`; чужда поръчка трябва да изглежда като липсваща.", "Add a condition on `session.customerId` there; someone else's order must look like a missing one."],
  ],
  "WORK-007": [
    ["`filter` по двете нужди, после сортирай копие по цена.", "`filter` by the two needs, then sort a copy by price."],
    ["При равна цена сортирай по точност, от голяма към малка; празен резултат е `null`.", "With equal prices sort by accuracy, largest first; an empty result is `null`."],
  ],
  "PRISMA-001": [
    ["Напиши първо малки функции за проверка (име, имейл, ISBN, година, страница) и ги викай преди всяка заявка.", "First write small check functions (name, email, ISBN, year, page) and call them before every query."],
    ["Грешките на Prisma имат `code`: `P2002` е дублиран уникален ключ (→ ConflictError), `P2025` е липсващ запис (→ NotFoundError).", "Prisma errors have a `code`: `P2002` is a duplicate unique key (→ ConflictError), `P2025` is a missing record (→ NotFoundError)."],
  ],
  "PRISMA-002": [
    ["Всичко за една поръчка е в `db.$transaction(async (tx) => { ... })`; грешка вътре отменя всичко.", "Everything for one order is inside `db.$transaction(async (tx) => { ... })`; an error inside undoes everything."],
    ["Намаляй склада с условие в самата заявка (`updateMany` с `stock: { gte: quantity }`) и провери `count`: 0 значи няма достатъчно. Така паралелните поръчки не минават под 0.", "Lower the stock with a condition in the query itself (`updateMany` with `stock: { gte: quantity }`) and check `count`: 0 means not enough. That way parallel orders can't go below 0."],
  ],
};
