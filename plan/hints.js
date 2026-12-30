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
    ["Представи си `limit` души на каса. Всеки праща въпроси един след друг: получи отговор и взима следващия въпрос, който никой още не е взел. Така работят най-много `limit` наведнъж.", "Picture `limit` people at a till. Each one sends questions one after another: gets an answer and takes the next question nobody has taken yet. So at most `limit` run at once."],
    ["Отговорите не идват в реда на въпросите, затова записвай всеки отговор на мястото на неговия въпрос, не в края на масива. Функцията свършва, когато свършат всички „души“.", "Answers don't come in the order of the questions, so save each answer at the place of its question, not at the end of the array. The function is done when all the \"people\" are done."],
  ],
  "BASIC-029": [
    ["Раздели въпросите на групи по `limit`. Цикълът минава през групите, не през отделните въпроси.", "Split the questions into groups of `limit`. The loop goes over the groups, not over the single questions."],
    ["Въпросите в една група тръгват заедно и чакаш всичките им отговори наведнъж. Чак тогава минаваш към следващата група. Отговорите на групата вече са в правилния ред.", "The questions of one group start together and you wait for all their answers at once. Only then go to the next group. The answers of a group are already in the right order."],
  ],
  "BASIC-030": [
    ["Библиотеката решава кога тръгва всеки въпрос. Ти само ѝ даваш всички въпроси, увити във функция.", "The library decides when each question starts. You only give it all the questions, each wrapped in a function."],
    ["За всеки въпрос получаваш по един промис. Изчакай всички заедно: отговорите излизат в реда на въпросите.", "You get one promise for every question. Wait for all of them together: the answers come out in the order of the questions."],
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
  "BACKEND-007": [
    ["Провери, че хедърът започва с `\"Bearer \"` и че след това остава нещо. Иначе 401 и `return`.", "Check that the header starts with `\"Bearer \"` and that something is left after it. Otherwise 401 and `return`."],
    ["`await verify(token)`: потребител → `res.locals.user` и `next()`; `null` → 401.", "`await verify(token)`: a user → `res.locals.user` and `next()`; `null` → 401."],
  ],
  "BACKEND-008": [
    ["Първо сметни двете времена в секунди и направи обекта на payload-а в реда от условието. После: обект → JSON текст → base64url.", "First work out the two times in seconds and make the payload object in the order from the spec. Then: object → JSON text → base64url."],
    ["Подписва се текстът от първите две части заедно с точката между тях. Готовият подпис се добавя накрая с още една точка.", "What is signed is the text of the first two parts with the dot between them. The ready signature is added at the end with one more dot."],
  ],
  "BACKEND-037": [
    ["Върни null при първото нещо, което не е наред. Първо виж дали токенът изобщо се чете.", "Return null at the first thing that is wrong. First see if the token can be read at all."],
    ["За подписа: първо дължините, после самото сравнение. За срока: направи двете времена в една и съща мярка, преди да ги сравниш.", "For the signature: first the lengths, then the comparison itself. For the expiry: put both times in the same unit before you compare them."],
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
    ["enqueue прави job-а и го слага на две места: целия в jobs, а само id-то му в waiting.", "enqueue makes the job and puts it in two places: the whole job in jobs, and only its id in waiting."],
    ["runNext взима първото id от waiting и по него намира job-а. Статусът се сменя два пъти: преди работата и след нея.", "runNext takes the first id of waiting and finds the job by it. The status changes twice: before the work and after it."],
  ],
  "BACKEND-038": [
    ["Работата може да хвърли грешка, затова я пусни в try. Първо напиши случая, в който всичко е минало.", "The work can throw, so run it in a try. First write the case where everything went well."],
    ["При грешка първо запиши съобщението ѝ. После реши: има ли още опити? Ако да, job-ът пак чака и id-то му отива накрая; ако не, той е провален.", "On an error first save its message. Then decide: are there tries left? If yes, the job waits again and its id goes to the end; if not, it has failed."],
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
    ["Прави го на части и пускай по един тест: първо Пример 2 (`/health`, токенът, непознат адрес, грешка 500), после разговорите, накрая моделът.", "Do it in parts and run one test at a time: first Example 2 (`/health`, the token, an unknown route, error 500), then the conversations, and the model last."],
    ["Един разговор пази чий е и списъка си със съобщения. Чужд и несъществуващ разговор минават през едно и също търсене. Запиши двете съобщения чак след като моделът отговори.", "A conversation keeps whose it is and its list of messages. Another user's conversation and a missing one go through the same lookup. Save the two messages only after the model has answered."],
  ],
  "BACKEND-025": [
    ["Започни от кода си за BACKEND-024: токенът, `/health` и грешките са същите. После качването и чак накрая `/ask`.", "Start from your code for BACKEND-024: the token, `/health` and the errors are the same. Then the upload, and `/ask` last."],
    ["Пази при всяко парче чий е документът и неговото id. Така търсиш само в парчетата на потребителя, а изворът вече знае от кой документ е.", "Keep with every chunk whose document it is and the document's id. Then you search only the user's chunks, and a source already knows which document it is from."],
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
    ["Моделът няма достъп до поръчките, затова му даваш инструмент. Три неща го описват: за какво служи, какво трябва да прати моделът и какво става, когато го поиска.", "The model can't reach the orders, so you give it a tool. Three things describe it: what it is for, what the model must send, and what happens when the model asks for it."],
    ["Моделът праща обект, а `findOrder` иска само номера в него. Името, с което моделът търси инструмента, е ключът в `tools`.", "The model sends an object, but `findOrder` needs only the id inside it. The name the model looks for is the key in `tools`."],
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
    ["Три от четирите полета се четат направо от `result`. Само `toolsUsed` се събира.", "Three of the four fields are read straight from `result`. Only `toolsUsed` has to be collected."],
    ["Имената са на две нива: във всяка стъпка има масив от викания, а във всяко викане има име. Мини през всички стъпки и през всичките им викания.", "The names are two levels deep: every step has an array of calls, and every call has a name. Go through all the steps and all their calls."],
  ],
  "SDK-007": [
    ["Първо избери само името според дължината на въпроса. Точно 100 знака още не е дълъг въпрос.", "First choose only the name, by the length of the question. Exactly 100 characters is not a long question yet."],
    ["По името взимаш модела от `provider`. Същото име после влиза и в отговора.", "With the name you get the model from `provider`. The same name then goes into the answer too."],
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
    ["Цикъл за най-много 3 плана. Резултатите са в един общ масив, направен преди цикъла.", "A loop for at most 3 plans. The results are in one shared array, made before the loop."],
    ["След всеки план: няма грешка → върни резултатите; има → запомни съобщението ѝ за следващия план. Свършат ли плановете, хвърли последната грешка.", "After every plan: no error → return the results; an error → remember its message for the next plan. When there are no more plans, throw the last error."],
  ],
  "AGENT-004": [
    ["Питането на рутера може да хвърли грешка. Хвани я и продължи без име: нататък всичко е същото.", "Asking the router can throw. Catch it and go on without a name: the rest is the same."],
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
  "AGENT-007": [
    ["Работата има две части: първо докладите на всички помощници, после един въпрос към главния.", "The work has two parts: first the reports of all helpers, then one question to the main agent."],
    ["Всяко питане започва с нов масив от едно съобщение. За помощник съдържанието е неговата задача, а за главния е готовият текст от mainPrompt.", "Every question starts with a new array of one message. For a helper the content is its task, and for the main agent it is the ready text from mainPrompt."],
  ],
  "AGENT-008": [
    ["Първо направи докладите, все едно никой не се проваля: по един за всяка задача, в реда им.", "First make the reports as if nobody fails: one for every task, in their order."],
    ["Грешката се хваща там, където питаш за една задача, а не около всички заедно. Тогава и провалената има доклад, а другите продължават.", "The error is caught where you ask about one task, not around all of them together. Then the failed one has a report too, and the others go on."],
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
    ["Целият run е във функцията на главния span: стъпките се пускат вътре в нея, една след друга, с await.", "The whole run is in the function of the main span: the steps run inside it, one after another, with await."],
    ["Всяка стъпка прави свой span по същия начин. Цената се записва, след като работата е свършена и преди span-ът да се затвори.", "Every step makes its own span in the same way. The cost is set after the work is done and before the span is ended."],
  ],
  "AIOPS-007": [
    ["Има два пътя: работата минава или хвърля грешка. И в двата span-ът трябва да се затвори.", "There are two ways: the work finishes, or it throws. In both the span must be ended."],
    ["При грешка отбележи статуса и после хвърли същата грешка пак, за да разбере и този, който те е извикал.", "On an error mark the status and then throw the same error again, so the one who called you knows too."],
  ],
  "FT-001": [
    ["Отговори първо на два отделни въпроса с да или не: трябва ли RAG и трябва ли fine-tuning.", "First answer two separate questions with yes or no: is RAG needed, and is fine-tuning needed."],
    ["Двата отговора дават четири комбинации, по една за всеки резултат. „Поне 500“ включва и самото 500.", "The two answers give four combinations, one for each result. \"At least 500\" includes 500 itself."],
  ],
  "FT-002": [
    ["Раздели текста на редове и прочети всеки ред отделно. Един счупен ред хвърля грешка, затова я хвани и продължи със следващия.", "Split the text into lines and read every line on its own. A broken line throws, so catch the error and go on with the next one."],
    ["Помни кои въпроси вече си взел. Ако въпросът е там, прескочи реда: така остава първият отговор.", "Remember which questions you already took. If the question is there, skip the line: that way the first answer stays."],
  ],
  "FT-003": [
    ["За всеки токен в списъка излиза точно едно число, в същия ред.", "Every token in the list gives exactly one number, in the same order."],
    ["Има само два случая: писал го е асистентът или някой друг. `\"system\"` е „някой друг“.", "There are only two cases: the assistant wrote it, or somebody else did. `\"system\"` is \"somebody else\"."],
  ],
  "FT-004": [
    ["Не знаеш колко пъти ще питаш, затова ти трябва цикъл, който спира само когато работата е готова или се е провалила.", "You don't know how many times you will ask, so you need a loop that stops only when the job is done or has failed."],
    ["Във всеки кръг: първо питаш, после гледаш статуса, и чакаш само ако още работи. Питай веднъж на кръг и пази отговора в променлива.", "In every round: first ask, then look at the status, and wait only if it is still running. Ask once per round and keep the answer in a variable."],
  ],
  "FT-005": [
    ["Направи един пример на един ред: сглоби обекта с трите съобщения и го превърни в текст. После същото за всички.", "Turn one example into one line: build the object with the three messages and make it a text. Then do the same for all."],
    ["Нов ред има само между редовете, не и след последния. Има метод на масивите, който слага текст точно между елементите.", "There is a new line only between the lines, not after the last one. Arrays have a method that puts a text exactly between the items."],
  ],
  "FT-006": [
    ["Масивите броят от 0, а условието брои от 1. Кой е номерът на примера с индекс 0?", "Arrays count from 0, but the task counts from 1. What is the number of the example with index 0?"],
    ["Примерът отива в `test`, когато номерът му се дели на `every` без остатък.", "An example goes to `test` when its number divides by `every` with nothing left over."],
  ],
  "INT-001": [
    ["Тръгни от студентите, а не от записванията: така и студент без курсове влиза в резултата, и редът е верен.", "Start from the students, not from the enrollments: then a student without courses is in the result too, and the order is right."],
    ["За един студент: вземи само неговите записвания, в техния ред, и за всяко намери заглавието на курса по id.", "For one student: take only their enrollments, in their order, and for each find the title of the course by its id."],
  ],
  "INT-002": [
    ["Реши го за една поръчка: кои отстъпки има този клиент и колко процента е всяка?", "Solve it for one order: which discounts does this customer have, and how many percent is each?"],
    ["Вземи най-големия процент. За клиент без отстъпки приеми 0: така няма нужда от отделен случай.", "Take the biggest percent. For a customer without discounts use 0: then you don't need a separate case."],
  ],
  "INT-003": [
    ["Първо преброй колко пъти се среща всеки въпрос, с малки букви. `Map` помни и реда, в който си добавял.", "First count how many times every question comes, in lower case. A `Map` also remembers the order in which you added."],
    ["После подреди по броя, от най-много. `sort` не разменя равните, така че по-рано зададеният остава отпред.", "Then sort by the count, the biggest first. `sort` doesn't swap equal ones, so the one asked earlier stays in front."],
  ],
  "INT-004": [
    ["Подреди срещите по начален час. Тогава всяка следваща се сравнява само с последното заето време.", "Sort the meetings by start. Then every next one is compared only with the last busy time."],
    ["Започва ли преди края на последното или точно тогава? Удължи го. Внимавай, когато новата среща е изцяло вътре: краят не бива да намалява.", "Does it start before the end of the last one, or exactly then? Extend it. Be careful when the new meeting is completely inside: the end must not get smaller."],
  ],
  "INT-005": [
    ["`Map` помни реда на добавяне: първият ключ е добавен най-отдавна. Как да направиш една използвана двойка отново последна?", "A `Map` remembers the order of adding: the first key was added the longest time ago. How do you make a used pair the last one again?"],
    ["Преди да махнеш най-стария, провери дали въпросът е нов: замяната на отговор не заема ново място.", "Before you remove the oldest one, check if the question is new: replacing an answer takes no new place."],
  ],
  "INT-006": [
    ["Представи си `limit` работници и един общ списък. Всеки взима следващата незапочната работа, а щом я свърши, взима друга.", "Imagine `limit` workers and one shared list. Each takes the next job that hasn't started, and when it is done, takes another."],
    ["Работите свършват в друг ред, затова всеки резултат отива на мястото на своята работа, не в края на масива.", "The jobs end in another order, so every result goes to the place of its job, not to the end of the array."],
  ],
  "INT-007": [
    ["Повтаряй едно и също: намери първата стъпка в списъка, която още не е минала и вече има всичко нужно.", "Repeat the same thing: find the first step in the list that hasn't run yet and already has everything it needs."],
    ["Ако има останали стъпки, но нито една не е готова, това е кръгът. След всяка намерена стъпка търси пак от началото на списъка.", "If some steps are left but none is ready, that is the circle. After every step you find, look again from the start of the list."],
  ],
  "INT-008": [
    ["Пусни тестовете един по един и сравни OUTPUT с условието. Всяко от трите правила има по един бъг.", "Run the tests one by one and compare OUTPUT with the task. Each of the three rules has one bug."],
    ["Прочети кода на глас: колко от думите трябва да се намерят? Какво става с „CAR“ и „car“? В коя посока е сортирано?", "Read the code out loud: how many of the words must be found? What happens with \"CAR\" and \"car\"? In which direction is it sorted?"],
  ],
  "INT-009": [
    ["Мини през заявките веднъж, по ред, и трупай сума за всеки потребител. Накрая направи резултата в реда на `users`.", "Go through the requests once, in order, and add up a sum for every user. At the end make the result in the order of `users`."],
    ["Част 2: помни кои id вече си броил. Част 3: пази колко безплатни токена остават на всеки и за всяка заявка първо вади от тях.", "Part 2: remember which ids you already counted. Part 3: keep how many free tokens everyone has left, and for every request take from them first."],
  ],
  "LC-001": [
    ["Направи трите части една по една и ги свържи в реда от условието.", "Make the three parts one by one and join them in the order of the task."],
    ["Ако в OUTPUT пише `the model got: ...`, сравни съобщенията буква по буква с условието, заедно с точката накрая.", "If OUTPUT says `the model got: ...`, compare the messages with the task letter by letter, with the dot at the end."],
  ],
  "LC-002": [
    ["Две стъпки: остави само бележките, които съдържат текста, после направи от всяка документ.", "Two steps: keep only the notes that contain the text, then make a document from each."],
    ["Не сменяй главните и малките букви: „Milk“ и „milk“ тук са различни.", "Don't change upper and lower case: \"Milk\" and \"milk\" are different here."],
  ],
  "LC-003": [
    ["Един възел и три неща около него: откъде започва графът, какво прави възелът и накъде се отива след него.", "One node and three things around it: where the graph starts, what the node does, and where to go after it."],
    ["Функцията за избор вижда числото след удвояването. Тя връща или името на същия възел, или края.", "The choosing function sees the number after it was doubled. It returns either the name of the same node, or the end."],
  ],
  "LC-004": [
    ["Възелът връща само новото съобщение, в масив. Старите ги пази състоянието.", "The node returns only the new message, in an array. The state keeps the old ones."],
    ["Паметта се дава при `compile`. Без нея всяко извикване започва от празно.", "The memory is given to `compile`. Without it every call starts empty."],
  ],
  "LC-005": [
    ["Всеки възел е малка функция: получава състоянието и връща обект само с новия `text`.", "Every node is a small function: it gets the state and returns an object with only the new `text`."],
    ["Два възела искат три връзки: от началото до първия, между тях и от втория до края.", "Two nodes need three edges: from the start to the first, between them, and from the second to the end."],
  ],
  "LC-006": [
    ["Функцията не плаща и не пита никого. Тя само връща името на следващия възел като текст.", "The function doesn't pay and doesn't ask anybody. It only returns the name of the next node, as a text."],
    ["Виж Пример 2: на коя страна е точно 50?", "Look at Example 2: on which side is exactly 50?"],
  ],
  "LC-007": [
    ["Пиши възела така, сякаш `interrupt` веднага връща отговора на човека. Спирането LangGraph го прави сам.", "Write the node as if `interrupt` returns the person's answer at once. LangGraph does the stopping by itself."],
    ["Само един отговор значи „да“. Всичко друго е отказ, включително „maybe later“.", "Only one answer means yes. Everything else is a no, \"maybe later\" included."],
  ],
  "LC-008": [
    ["Функцията получава два масива и връща един нов: старите редове отпред, новите след тях.", "The function gets two arrays and returns one new array: the old lines first, the new ones after them."],
    ["Стойността в началото също е функция, която връща празния списък.", "The value at the start is also a function: it returns the empty list."],
  ],
  "LC-009": [
    ["Нарисувай графа: началото се разделя на две, а двата пътя се събират в един възел. Преброй стрелките.", "Draw the graph: the start splits in two, and the two paths meet in one node. Count the arrows."],
    ["Всяка стрелка е една връзка. Ако `newsStep` е 2, новините чакат времето, вместо да тръгнат от началото.", "Every arrow is one edge. If `newsStep` is 2, the news waits for the weather instead of going from the start."],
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
    ["getTools: питай сървъра и направи от всеки инструмент обект с трите полета, които моделът очаква. Само схемата сменя името си.", "getTools: ask the server and make from every tool an object with the three fields the model expects. Only the schema gets another name."],
    ["runTool: името и аргументите идват от поръчката на модела. Аргументите са JSON текст, затова първо ги превърни в обект; после вземи текста на първото нещо в отговора.", "runTool: the name and the arguments come from the model's call. The arguments are JSON text, so first turn them into an object; then take the text of the first item in the answer."],
  ],
  "MCP-004": [
    ["Регистрацията е като тази с градовете в стартера: сменят се името, адресът и описанието.", "The registration is like the one with the cities in the starter: the name, the address and the description are different."],
    ["Във функцията за четене намери бележката, чието id е частта от адреса. Ако я няма, хвърли грешката от условието, преди да върнеш нещо.", "In the reading function find the note whose id is the part from the address. If it is not there, throw the error from the spec before you return anything."],
  ],
  "MCP-007": [
    ["Всяка бележка става един обект с две полета. Редът остава същият.", "Every note becomes one object with two fields. The order stays the same."],
    ["Адресът се сглобява от постоянната част и id-то на бележката. Целият списък стои в поле resources.", "The address is put together from the fixed part and the id of the note. The whole list is in a field resources."],
  ],
  "MCP-005": [
    ["Регистрирай една подкана с името и описанието от условието. Двата аргумента са текстове, затова и броят думи е текст.", "Register one prompt with the name and description from the spec. Both arguments are texts, so the number of words is a text too."],
    ["Функцията връща едно съобщение от потребителя. Текстът му е изречението с броя думи, празен ред и после самия текст.", "The function returns one message from the user. Its text is the sentence with the number of words, an empty line, and then the text itself."],
  ],
  "MCP-006": [
    ["Мини през сървърите в реда им и питай всеки какви инструменти има. Всичко отива в един общ списък.", "Go through the servers in their order and ask each one which tools it has. Everything goes in one shared list."],
    ["Пред името на инструмента сложи името на сървъра и разделителя. Схемата на входа само сменя името на полето си.", "Put the name of the server and the separator in front of the tool's name. The input schema only gets another field name."],
  ],
  "MCP-008": [
    ["Намери мястото на първия разделител. Всичко преди него е сървърът, всичко след него е инструментът.", "Find the place of the first separator. Everything before it is the server, everything after it is the tool."],
    ["Преди да викаш, провери дали имаш такъв сървър. На сървъра се праща собственото име на инструмента, без името на сървъра отпред.", "Before the call check that you have such a server. The server gets the tool's own name, without the server's name in front."],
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
  "RAG-007": [
    ["Подредбата по оценка става едва когато имаш всички оценки. Пази всяка оценка заедно с нейното парче, за да не ги объркаш.","You can order by score only when you have all the scores. Keep every score together with its chunk, so you don't mix them up."],
    ["Ако `sort` получи двойки с парче и число, сравнява числата, най-голямото отпред. Равните остават на местата си. Накрая вземи първите `keep` и от всяка двойка само текста.","If `sort` gets pairs of a chunk and a number, it compares the numbers, the largest first. Equal ones stay in place. At the end take the first `keep` and only the text of each pair."],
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
    ["Пусни `npm run try:work:1` и виж кои парчета се намират. В кое парче е изречението за 30 дни и какво още има в него?", "Run `npm run try:work:1` and see which chunks are found. Which chunk has the sentence about 30 days, and what else is in it?"],
    ["Мини през статията ред по ред и трупай редовете на текущия раздел. Ново заглавие значи: затвори раздела, ако има текст, и започни нов. Не забравяй последния.", "Go through the article line by line and collect the lines of the current section. A new heading means: close the section, if it has text, and start a new one. Don't forget the last one."],
  ],
  "WORK-002": [
    ["Прочети `refundOrder` ред по ред: новият инструмент има същите части и същия ред на проверките.", "Read `refundOrder` line by line: the new tool has the same parts and the same order of checks."],
    ["Първо провери чия е поръчката, после статуса, и чак накрая я промени. За одобрението само отбележи, че инструментът е опасен.", "First check whose order it is, then its status, and change it only at the end. For the approval just mark that the tool is dangerous."],
  ],
  "WORK-003": [
    ["Прочети `trimHistory` бавно: какво става с резултата от `slice`?", "Read `trimHistory` slowly: what happens with the result of `slice`?"],
    ["`slice` не променя масива, а връща нов. Някой трябва да вземе този нов масив.", "`slice` doesn't change the array, it returns a new one. Somebody has to take that new array."],
  ],
  "WORK-004": [
    ["Пусни `npm run try:work:4 5` и виж в `evals/classifier-cases.ts` какво точно пише моделът.", "Run `npm run try:work:4 5` and see in `evals/classifier-cases.ts` what exactly the model writes."],
    ["Почисти текста, преди да го сравниш с категориите. Редът има значение: първо краищата и буквите, после думата отпред и точката.", "Clean the text before you compare it with the categories. The order matters: first the ends and the letters, then the word in front and the dot."],
  ],
  "WORK-005": [
    ["Намери списъка с кодовете, които се опитват пак. Кой липсва според лога?", "Find the list of the statuses that are tried again. Which one is missing, according to the log?"],
    ["Сега едно условие решава две неща: „не си струва нов опит“ и „опитите свършиха“. Раздели ги: резервният модел е само за второто.", "Now one condition decides two things: \"not worth another try\" and \"no tries left\". Split them: the backup model is only for the second."],
  ],
  "WORK-006": [
    ["Намери функцията в `tools.ts`, която търси поръчка. Какво знае тя и какво не знае за клиента?", "Find the function in `tools.ts` that looks for an order. What does it know about the customer, and what doesn't it know?"],
    ["Дай ѝ и сесията, и нека намира само поръчки на този клиент. Тогава чуждата поръчка сама става „не е намерена“ за всеки инструмент.", "Give it the session too, and let it find only this customer's orders. Then another person's order becomes \"not found\" by itself, for every tool."],
  ],
  "WORK-007": [
    ["Две стъпки: първо махни моделите, които не покриват двете нужди, после избери от останалите.", "Two steps: first drop the models that don't meet both needs, then choose from the rest."],
    ["Подреди останалите по цена, а при равна цена по точност, от по-точния. Помисли какво се връща, когато не е останал нито един.", "Sort the rest by price, and with the same price by accuracy, the more accurate first. Think what is returned when none is left."],
  ],
  "BACKEND-031": [
    ["Празният списък идва в два случая: потребителят няма разговори или изобщо няма такъв потребител. От списъка не можеш да ги различиш. Коя друга таблица знае отговора?","The empty list comes in two cases: the user has no conversations, or there is no such user at all. You can't tell them apart from the list. Which other table knows the answer?"],
    ["Express минава през кода отгоре надолу. Каквото стои след всички route-ове, се изпълнява само когато никой от тях не е отговорил.","Express goes through the code from top to bottom. What stands after all the routes runs only when none of them has answered."],
  ],
  "BACKEND-036": [
    ["Първо поискай броя в готовата заявка, както е в примера с авторите, и виж в лога къде стои числото. От него правиш нов обект с формата от OUTPUT.","First ask for the number in the ready query, as in the example with the authors, and look in the log where the number is. From it you make a new object with the shape of OUTPUT."],
    ["Разговор без съобщения и потребител без разговори не са грешки. Грешка е само когато изобщо няма такъв потребител.","A conversation without messages and a user without conversations are not errors. The only error is when there is no such user at all."],
  ],
  "BACKEND-032": [
    ["Не питай базата дали имейлът е свободен. Опитай да запишеш и виж какво става, когато тя откаже.","Don't ask the database if the email is free. Try to save, and see what happens when it refuses."],
    ["Има два вида грешки: тази за заетия имейл и всички останали. Само за първата отговаряш ти.","There are two kinds of errors: the one for the taken email and all the others. You answer only for the first."],
  ],
  "BACKEND-033": [
    ["Кои са двете промени в базата? Напиши ги с думи: какво става с едната сметка и какво с другата. После ги сложи заедно, както е в примера с магазина.","Which are the two changes in the database? Write them in words: what happens to one account and what to the other. Then put them together, as in the example with the shop."],
    ["Не проверявай предварително дали преводът ще мине. Опитай го и виж какво прави транзакцията, когато базата откаже. От това зависи кой от двата отговора връщаш.","Don't check beforehand if the transfer will work. Try it, and see what the transaction does when the database refuses. That decides which of the two answers you return."],
  ],
  "BACKEND-034": [
    ["Условието има две части: кой разговор и след кое id. Редът и броят решават коя е страницата.","The condition has two parts: which conversation and after which id. The order and the number decide which page it is."],
    ["Пълна страница не значи, че има още. Помисли как с една заявка да разбереш дали след тази страница идва поне едно съобщение.","A full page doesn't mean there is more. Think how one query can tell you if at least one message comes after this page."],
  ],
  "BACKEND-035": [
    ["Собственикът може да е част от условието за триене, вместо отделна проверка преди него.","The owner can be part of the condition of the delete, instead of a separate check before it."],
    ["Виж в лога какво връща Prisma, когато е изтрила нещо и когато не е намерила нищо. По това избираш статуса.","Look in the log at what Prisma returns when it deleted something and when it found nothing. That is how you choose the status."],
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
