// "На какво те учи" / "What it taught you": a short explanation of every solved task, shown on the page under the task once it is done.
// Key = task id. Each item is [[label bg, label en], [text bg, text en]]. Add one when the user solves a task.
// Theory only: the idea the task teaches, how it works in real systems, why it matters. No code, no function or field names (user, 2026-12-20).
window.LEARNED = {
  "EXPRESS-001": [
    [["Какво учи","What it teaches"],["Как API създава нов запис: клиентът праща данни, сървърът ги проверява и чак тогава ги записва.","How an API creates a new record: the client sends data, the server checks it, and only then saves it."]],
    [["Как работи","How it works"],["Сървърът никога не вярва на това, което идва от клиента. Лошите данни се отказват веднага с „грешна заявка“ и нищо не се записва. Добрите се допълват с това, което само сървърът знае (номер, дата на създаване), и клиентът получава готовия запис и отговор „създадено“.","The server never trusts what comes from the client. Bad data is refused right away with \"bad request\" and nothing is saved. Good data is completed with what only the server knows (an id, the creation date), and the client gets the finished record and a \"created\" answer."]],
    [["Защо е важно","Why it matters"],["Така работи всяка регистрация, поръчка или нов пост. Ако проверката липсва, в базата влизат счупени данни, които после чупят цялото приложение.","Every sign-up, order or new post works like this. Without the check, broken data gets into the database and later breaks the whole app."]],
  ],
  "EXPRESS-002": [
    [["Какво учи","What it teaches"],["Четене на данни: целият списък или един запис по неговия адрес.","Reading data: the whole list, or one record by its address."]],
    [["Как работи","How it works"],["Всеки запис има свой адрес, а списъкът може да се стесни с филтър в адреса. Когато записът го няма, сървърът казва ясно „не е намерено“, вместо да върне празно или да гръмне.","Every record has its own address, and the list can be narrowed with a filter in the address. When the record isn't there, the server says clearly \"not found\" instead of returning nothing or crashing."]],
    [["Защо е важно","Why it matters"],["Това е най-честата работа на всеки API: страница с продукти, профил на потребител, един имейл от пощата.","This is the most common job of any API: a page of products, a user profile, one email in a mailbox."]],
  ],
  "EXPRESS-003": [
    [["Какво учи","What it teaches"],["Частична промяна: клиентът праща само това, което е сменил.","A partial change: the client sends only what it changed."]],
    [["Как работи","How it works"],["Всичко непратено остава същото. Някои неща контролира само сървърът (кога е създаден записът, неговият номер) и клиентът не може да ги пипне. Сървърът отбелязва кога е последната промяна.","Everything not sent stays the same. Some things only the server controls (when the record was created, its id), and the client can't touch them. The server records when the last change happened."]],
    [["Защо е важно","Why it matters"],["Когато смениш само снимката в профила си, не пращаш наново името и имейла. А ако клиентът можеше да сменя служебните полета, всеки би подправил историята на записа.","When you change only your profile picture, you don't send your name and email again. And if the client could change the server's fields, anyone could fake the record's history."]],
  ],
  "EXPRESS-004": [
    [["Какво учи","What it teaches"],["Изтриване на запис и как сървърът казва „готово“ без съдържание.","Deleting a record and how the server says \"done\" with no content."]],
    [["Как работи","How it works"],["След изтриване няма какво да се покаже, затова отговорът е „успех, без съдържание“. Ако записът изобщо го няма, отговорът е „не е намерено“.","After a delete there is nothing to show, so the answer is \"success, no content\". If the record isn't there at all, the answer is \"not found\"."]],
    [["Защо е важно","Why it matters"],["Кодовете на отговорите са общ език между сървъра и клиента. Приложението разбира какво е станало само от кода, без да чете текст.","Response codes are a shared language between server and client. The app understands what happened from the code alone, without reading any text."]],
  ],
  "EXPRESS-005": [
    [["Какво учи","What it teaches"],["Филтриране на списък по няколко условия едновременно.","Filtering a list by several conditions at once."]],
    [["Как работи","How it works"],["Всичко в адреса пристига като текст, дори „да“ и числата, затова сървърът трябва сам да го превърне в истинската стойност. Няколко филтъра заедно значат „и“: записът трябва да мине всички.","Everything in the address arrives as text, even \"yes\" and numbers, so the server has to turn it into the real value itself. Several filters together mean \"and\": a record must pass all of them."]],
    [["Защо е важно","Why it matters"],["Всеки онлайн магазин има филтри „категория“ и „в наличност“. Объркването на текст с истинска стойност е от най-честите бъгове в API-тата.","Every online shop has \"category\" and \"in stock\" filters. Mixing up text with a real value is one of the most common bugs in APIs."]],
  ],
  "EXPRESS-006": [
    [["Какво учи","What it teaches"],["Търсене по дума и по ценови диапазон.","Searching by a word and by a price range."]],
    [["Как работи","How it works"],["Търсенето не гледа главни и малки букви и излишни интервали, защото хората пишат различно. Диапазонът трябва да има смисъл: долната граница не може да е над горната. Парите се пазят в цели центове.","Search ignores upper and lower case and extra spaces, because people type differently. A range must make sense: the lower limit can't be above the upper one. Money is kept in whole cents."]],
    [["Защо е важно","Why it matters"],["Компютрите смятат дробните числа неточно, затова банки и магазини пазят парите в центове. Проверката на диапазона пази от безсмислени заявки.","Computers count decimal numbers inexactly, so banks and shops keep money in cents. Checking the range protects you from meaningless requests."]],
  ],
  "EXPRESS-007": [
    [["Какво учи","What it teaches"],["Подреждане на списък във възходящ и низходящ ред.","Sorting a list in ascending and descending order."]],
    [["Как работи","How it works"],["Клиентът казва по какво и в коя посока. Когато два записа са равни, второ правило решава кой е първи, за да е редът винаги един и същ.","The client says by what and in which direction. When two records are equal, a second rule decides which is first, so the order is always the same."]],
    [["Защо е важно","Why it matters"],["Без второ правило същият списък излиза разбъркан при всяко зареждане и потребителят вижда един продукт на две страници, а друг на нито една.","Without a second rule the same list comes out shuffled on every load, and the user sees one product on two pages and another on none."]],
  ],
  "EXPRESS-008": [
    [["Какво учи","What it teaches"],["Странициране: списъкът се дава на парчета, не наведнъж.","Paging: the list is given in pieces, not all at once."]],
    [["Как работи","How it works"],["Клиентът казва коя страница иска и колко записа на страница. Сървърът връща това парче и казва колко записа и колко страници има общо, за да може клиентът да нарисува бутоните. Страница след последната е просто празна.","The client says which page it wants and how many records per page. The server returns that piece and says how many records and pages there are in total, so the client can draw the page buttons. A page after the last one is simply empty."]],
    [["Защо е важно","Why it matters"],["Никой не зарежда милион поръчки наведнъж: би било бавно и скъпо. Странициране има зад всеки списък с резултати.","Nobody loads a million orders at once: it would be slow and expensive. There is paging behind every list of results."]],
  ],
  "EXPRESS-009": [
    [["Какво учи","What it teaches"],["Работа с източник на данни, който отговаря бавно и понякога пада, като база данни.","Working with a data source that answers slowly and sometimes fails, like a database."]],
    [["Как работи","How it works"],["Сървърът чака отговора, без да блокира другите заявки. Ако източникът падне, сървърът връща кратка ясна грешка, без да издава вътрешни детайли, и продължава да работи за следващите заявки.","The server waits for the answer without blocking other requests. If the source fails, the server returns a short clear error without leaking inner details, and keeps working for the next requests."]],
    [["Защо е важно","Why it matters"],["Бази и външни услуги падат всеки ден. Добрият сървър не пада с тях, а детайлите на грешката помагат на нападател, затова не се показват.","Databases and outside services fail every day. A good server doesn't fall with them, and error details help an attacker, so they are not shown."]],
  ],
  "EXPRESS-010": [
    [["Какво учи","What it teaches"],["Проверка на вход (автентикация): кой праща заявката.","Checking the login (authentication): who is sending the request."]],
    [["Как работи","How it works"],["При вход клиентът получава токен, нещо като пропуск, и го показва с всяка заявка. Проверката стои пред всички защитени адреси: няма пропуск или е фалшив → „не си влязъл“. Услугата за проверка не отговаря → „временно недостъпно“. Добър пропуск → заявката продължава и знае кой е потребителят.","At login the client gets a token, like a pass, and shows it with every request. The check stands in front of all protected addresses: no pass or a fake one → \"not logged in\". The checking service doesn't answer → \"temporarily unavailable\". A good pass → the request goes on and knows who the user is."]],
    [["Защо е важно","Why it matters"],["Така е защитено всяко приложение с акаунти. Проверката е на едно място, затова не може да бъде забравена на някой адрес.","Every app with accounts is protected like this. The check is in one place, so it can't be forgotten on some address."]],
  ],
  "EXPRESS-011": [
    [["Какво учи","What it teaches"],["Данни, които принадлежат на потребител: всеки вижда само своите.","Data that belongs to a user: everyone sees only their own."]],
    [["Как работи","How it works"],["Кой е собственикът, сървърът знае от входа, никога от данните, които клиентът праща. Списъкът показва само записите на влезлия потребител.","The server knows who the owner is from the login, never from the data the client sends. The list shows only the records of the logged-in user."]],
    [["Защо е важно","Why it matters"],["Ако клиентът можеше да каже „аз съм Иван“, всеки би писал и чел от чуждо име. Самоличността идва само от проверения вход.","If the client could say \"I am Ivan\", anyone could write and read in someone else's name. Identity comes only from the checked login."]],
  ],
  "EXPRESS-012": [
    [["Какво учи","What it teaches"],["Видимост: лични записи и записи, споделени с екипа.","Visibility: private records and records shared with the team."]],
    [["Как работи","How it works"],["Потребителят вижда своите записи и споделените от другите. Ако поиска чужд личен запис, получава „не е намерено“, а не „забранено“.","A user sees their own records and the ones others shared. If they ask for someone else's private record, they get \"not found\", not \"forbidden\"."]],
    [["Защо е важно","Why it matters"],["„Забранено“ издава, че записът съществува, а това вече е изтичане на информация. „Не е намерено“ не казва нищо. Така работят GitHub и Google Drive за чужди лични неща.","\"Forbidden\" reveals that the record exists, and that is already a leak. \"Not found\" says nothing. GitHub and Google Drive work like this for other people's private things."]],
  ],
  "EXPRESS-013": [
    [["Какво учи","What it teaches"],["Частична промяна на данни, които имат собственик.","A partial change of data that has an owner."]],
    [["Как работи","How it works"],["Първо се проверява дали потребителят изобщо вижда записа. После се сменят само пратените полета и се отбелязва времето на промяната.","First the server checks whether the user can see the record at all. Then only the sent fields change and the time of the change is recorded."]],
    [["Защо е важно","Why it matters"],["Промяната и правата вървят заедно: в истинско приложение никой не редактира запис, без да е проверено чий е.","Changes and rights go together: in a real app nobody edits a record before it is checked whose it is."]],
  ],
  "EXPRESS-014": [
    [["Какво учи","What it teaches"],["Роли (авторизация): какво може да прави потребителят, а не само кой е.","Roles (authorization): what a user may do, not only who they are."]],
    [["Как работи","How it works"],["Влязъл потребител без нужната роля получава „забранено“. Администраторът получава обобщение на данните, в което всяка бройка присъства винаги, с нула, когато няма нищо.","A logged-in user without the needed role gets \"forbidden\". An admin gets a summary of the data where every count is always present, with zero when there is nothing."]],
    [["Защо е важно","Why it matters"],["Вход и права са две различни проверки: служител и администратор влизат еднакво, но виждат различни неща. Пълният отговор с нули спестява на клиента проверки за липсващи данни.","Login and rights are two different checks: an employee and an admin log in the same way but see different things. A full answer with zeros saves the client checks for missing data."]],
  ],
  "EXPRESS-015": [
    [["Какво учи","What it teaches"],["Решението „кой може да редактира“ на едно място.","The decision \"who may edit\" in one place."]],
    [["Как работи","How it works"],["Три случая: не вижда записа → „не е намерено“. Вижда го, но не е собственик и не е администратор → „забранено“. Собственик или администратор → може.","Three cases: can't see the record → \"not found\". Sees it, but is not the owner and not an admin → \"forbidden\". Owner or admin → may edit."]],
    [["Защо е важно","Why it matters"],["Когато правилата за достъп са разпръснати из кода, рано или късно някъде се разминават и се появява дупка. На едно място са лесни за тестване и еднакви навсякъде.","When access rules are scattered around the code, sooner or later they differ somewhere and a hole appears. In one place they are easy to test and the same everywhere."]],
  ],
  "EXPRESS-016": [
    [["Какво учи","What it teaches"],["Изтриване с проверка на правата.","Deleting with a rights check."]],
    [["Как работи","How it works"],["Преди изтриване се пита същото готово правило за правата. Ако то откаже, изтриването спира със същия отговор. Ако позволи, записът изчезва.","Before deleting, the same ready rights rule is asked. If it refuses, the delete stops with the same answer. If it allows, the record is gone."]],
    [["Защо е важно","Why it matters"],["Едно правило за права, ползвано от всички действия, значи, че изтриването никога не е по-слабо защитено от редакцията.","One rights rule used by every action means deleting is never less protected than editing."]],
  ],
  "BACKEND-001": [
    [["Какво учи","What it teaches"],["Валидация на входа, написана веднъж и ползвана навсякъде.","Input validation written once and used everywhere."]],
    [["Как работи","How it works"],["Описваш как трябва да изглеждат данните (схема). Проверката стои пред всеки адрес и пуска само данни, които отговарят на описанието, почистени от непознати полета и допълнени със стойности по подразбиране. Иначе връща „грешна заявка“ и казва кое поле е грешно.","You describe what the data must look like (a schema). The check stands in front of every address and lets through only data that fits the description, cleaned of unknown fields and filled with defaults. Otherwise it returns \"bad request\" and says which field is wrong."]],
    [["Защо е важно","Why it matters"],["В голям проект има стотици адреси. Една обща проверка значи, че никой не може да забрави да провери данните и всички грешки изглеждат еднакво за клиента.","A big project has hundreds of addresses. One shared check means nobody can forget to check the data, and every error looks the same to the client."]],
  ],
  "BACKEND-002": [
    [["Какво учи","What it teaches"],["Централна обработка на грешки.","Central error handling."]],
    [["Как работи","How it works"],["Кодът само съобщава, че нещо е станало („не е намерено“, „забранено“), а едно общо място решава какво да отговори. Очакваните грешки отиват при клиента с ясно съобщение, а неочакваните като общо „вътрешна грешка“.","The code only reports that something happened (\"not found\", \"forbidden\"), and one shared place decides what to answer. Expected errors go to the client with a clear message, unexpected ones as a general \"internal error\"."]],
    [["Защо е важно","Why it matters"],["Клиентът никога не вижда вътрешни детайли като името на базата или пътя до файла, които помагат на нападател. А кодът остава кратък, защото не всяко място решава само как да отговори.","The client never sees inner details like the database name or a file path, which help an attacker. And the code stays short, because not every place decides on its own how to answer."]],
  ],
  "BACKEND-007": [
    [["Какво учи","What it teaches"],["Проверка на вход като слой, който се слага пред който адрес искаш.","A login check as a layer you put in front of any address you want."]],
    [["Как работи","How it works"],["Слоят взима пропуска от заявката и пита услугата за проверка. Няма пропуск или е невалиден → „не си влязъл“. Валиден → заявката продължава и знае кой е потребителят.","The layer takes the pass from the request and asks the checking service. No pass or an invalid one → \"not logged in\". Valid → the request goes on and knows who the user is."]],
    [["Защо е важно","Why it matters"],["Така се строят истинските бекенди: малки слоеве (вход, валидация, грешки), които се нареждат пред логиката. Всеки се пише и тества веднъж.","This is how real backends are built: small layers (login, validation, errors) lined up in front of the logic. Each is written and tested once."]],
  ],
  "BACKEND-009": [
    [["Какво учи","What it teaches"],["Изолация на потребителите: никой не чете чужди данни, дори да знае номера им.","User isolation: nobody reads someone else's data, even if they know its id."]],
    [["Как работи","How it works"],["Записът се търси по номер и по собственик заедно. Чужд запис изглежда точно като несъществуващ.","A record is looked up by id and by owner together. Someone else's record looks exactly like one that doesn't exist."]],
    [["Защо е важно","Why it matters"],["Това е една от най-честите дупки в сигурността (IDOR): смениш числото в адреса и виждаш чужда поръчка или чужд разговор. Заради нея са изтичали данни на милиони хора.","This is one of the most common security holes (IDOR): you change the number in the address and see someone else's order or chat. It has leaked the data of millions of people."]],
  ],
  "BASIC-001": [
    [["Какво учи","What it teaches"],["Моделът няма памет: при всяко питане му пращаш целия разговор.","The model has no memory: with every call you send it the whole conversation."]],
    [["Как работи","How it works"],["Разговорът е списък от съобщения с роли: инструкция за поведението (system), какво пише човекът (user) и какво е отговорил моделът (assistant). Моделът чете целия списък отначало при всяко питане.","A conversation is a list of messages with roles: an instruction on behaviour (system), what the person writes (user) and what the model answered (assistant). The model reads the whole list from the start on every call."]],
    [["Защо е важно","Why it matters"],["Всеки чат бот е изграден така. „Паметта“ на ChatGPT всъщност е приложението, което пази историята и я праща всеки път.","Every chat bot is built like this. The \"memory\" of ChatGPT is really the app that keeps the history and sends it every time."]],
  ],
  "BASIC-002": [
    [["Какво учи","What it teaches"],["Колко струва един модел: доставчиците таксуват по токени.","What a model costs: providers charge per token."]],
    [["Как работи","How it works"],["Токенът е парче от дума. Плащаш за токените, които пращаш, и отделно, по-скъпо, за токените, които моделът пише. Цените се дават за един милион токена, а различните модели струват много различно.","A token is a piece of a word. You pay for the tokens you send, and separately, at a higher price, for the tokens the model writes. Prices are given per million tokens, and different models cost very differently."]],
    [["Защо е важно","Why it matters"],["В истинско приложение сметката за модели расте бързо. Който знае откъде идва цената, решава кога стига евтин модел и кога си струва скъпият.","In a real app the bill for models grows fast. Whoever knows where the cost comes from decides when a cheap model is enough and when the expensive one is worth it."]],
  ],
  "BASIC-003": [
    [["Какво учи","What it teaches"],["Контекстен прозорец: моделът може да прочете само ограничен брой токени наведнъж.","The context window: a model can read only a limited number of tokens at once."]],
    [["Как работи","How it works"],["Когато разговорът стане по-дълъг от прозореца, най-старите съобщения отпадат и се пазят най-новите, без дупки по средата.","When the conversation gets longer than the window, the oldest messages drop out and the newest are kept, with no holes in the middle."]],
    [["Защо е важно","Why it matters"],["Всеки дълъг чат стига до тази граница. Ако махнеш съобщение от средата, моделът губи нишката и отговаря на въпрос без контекста му.","Every long chat reaches this limit. If you remove a message from the middle, the model loses the thread and answers a question without its context."]],
  ],
  "BASIC-004": [
    [["Какво учи","What it teaches"],["Структуриран изход: от свободен текст на модела към данни, на които програмата може да разчита.","Structured output: from the model's free text to data the program can rely on."]],
    [["Как работи","How it works"],["Моделът винаги връща текст, дори когато го помолиш за данни. Приложението изважда данните от текста и ги проверява по описание какви трябва да са. Каквото не отговаря, не продължава нататък.","The model always returns text, even when you ask it for data. The app takes the data out of the text and checks it against a description of what it must be. Anything that doesn't fit goes no further."]],
    [["Защо е важно","Why it matters"],["Моделите понякога добавят обяснения, грешат поле или измислят стойност. Проверката е границата между непредсказуемия модел и кода, който очаква точни данни.","Models sometimes add explanations, get a field wrong or make up a value. The check is the border between the unpredictable model and the code that expects exact data."]],
  ],
  "BASIC-005": [
    [["Какво учи","What it teaches"],["Повторно питане: когато моделът сгреши формата, му казваш какво е грешно и го питаш пак.","Asking again: when the model gets the format wrong, you tell it what is wrong and ask again."]],
    [["Как работи","How it works"],["Второто питане носи целия разговор: въпроса, лошия отговор и забележка какво не е наред. Така моделът вижда собствената си грешка и я поправя. Броят опити е ограничен.","The second call carries the whole conversation: the question, the bad answer and a note on what is wrong. So the model sees its own mistake and fixes it. The number of tries is limited."]],
    [["Защо е важно","Why it matters"],["Едно повторно питане оправя повечето грешки на модела. Таванът на опитите пази от безкрайни плащания, когато моделът упорито греши.","One more call fixes most of the model's mistakes. The limit on tries protects you from endless bills when the model keeps getting it wrong."]],
  ],
  "BASIC-022": [
    [["Какво учи","What it teaches"],["Довършване на отрязан отговор: когато моделът стигне лимита за дължина, го молиш да продължи и слепваш частите.","Finishing a cut-off answer: when the model hits the length limit, you ask it to continue and join the parts."]],
    [["Как работи","How it works"],["Лимитът за дължина важи за един отговор, а не за модела изобщо. Моделът казва защо е спрял: защото е казал всичко или защото е стигнал лимита. Само във втория случай пращаш целия разговор с отрязания текст и молба да продължи, а новото извикване пак има пълен лимит. Броят извиквания е ограничен.","The length limit applies to one answer, not to the model overall. The model says why it stopped: because it said everything or because it hit the limit. Only in the second case you send the whole conversation with the cut-off text and a request to continue, and the new call has the full limit again. The number of calls is limited."]],
    [["Защо е важно","Why it matters"],["Без проверка защо е спрял моделът ще покажеш на потребителя отрязан отговор или ще се опиташ да прочетеш половин JSON. Таванът на извикванията пази от безкрайни плащания.","Without checking why the model stopped, you will show the user a cut-off answer or try to read half a JSON. The limit on calls protects you from endless bills."]]
  ],
  "BACKEND-012": [
    [["Какво учи","What it teaches"],["Как бекендът на чат пази разговора вместо модела.","How a chat backend keeps the conversation instead of the model."]],
    [["Как работи","How it works"],["Сървърът пази историята. При всяко ново съобщение добавя го накрая и праща цялата история на модела. Отговорът на модела също се записва, за да е там при следващия въпрос.","The server keeps the history. With every new message it adds it at the end and sends the whole history to the model. The model's answer is saved too, so it is there for the next question."]],
    [["Защо е важно","Why it matters"],["Така работи бекендът на всеки чат: ChatGPT, Claude, чат бот в сайт. Без историята моделът не разбира въпроси като „А през зимата?“.","This is how the backend of every chat works: ChatGPT, Claude, a chat bot on a website. Without the history the model doesn't understand questions like “And in winter?”."]],
  ],
  "AI-003": [
    [["Какво учи","What it teaches"],["Мултимодални модели: едно съобщение може да носи текст и картинки заедно.","Multimodal models: one message can carry text and pictures together."]],
    [["Как работи","How it works"],["Съобщението се праща като поредица от части и моделът ги чете в този ред, затова редът има значение. Всеки доставчик (OpenAI, Anthropic, Google) иска картинките в свой формат. Приложението пази всичко в един свой формат и го превежда за доставчика точно преди изпращане.","The message is sent as a sequence of parts and the model reads them in that order, so the order matters. Every provider (OpenAI, Anthropic, Google) wants pictures in its own format. The app keeps everything in one format of its own and translates it for the provider right before sending."]],
    [["Защо е важно","Why it matters"],["Така моделът чете фактури, скрийншоти и диаграми. А един свой формат плюс превод значи, че смяната на доставчика е малка промяна на едно място, не пренаписване на приложението.","This is how a model reads invoices, screenshots and diagrams. And one format of your own plus a translation means switching providers is a small change in one place, not a rewrite of the app."]],
  ],
  "AI-006": [
    [["Какво учи","What it teaches"],["Човек в процеса: сигурните данни минават автоматично, а несигурните отиват при човек за проверка.","Human in the loop: the sure data goes through automatically, and the unsure data goes to a person to check."]],
    [["Как работи","How it works"],["Моделът дава към всяка стойност и колко е сигурен в нея. Избираш праг: под него проверява човек. Липсваща или празна стойност винаги отива за проверка, дори моделът да твърди, че е сигурен. По-висок праг значи по-малко грешки, но повече ръчна работа.","For every value the model also says how sure it is. You choose a limit: below it a person checks. A missing or empty value always goes to a person, even if the model claims to be sure. A higher limit means fewer mistakes, but more manual work."]],
    [["Защо е важно","Why it matters"],["Така работи четенето на фактури, договори и медицински документи. Без проверка грешна сума влиза направо в счетоводството. Ако пък човек проверява всичко, автоматизацията не спестява време. Сигурността на модела е само оценка, затова прагът се избира с проверка върху истински примери.","This is how reading invoices, contracts and medical documents works. Without a check, a wrong amount goes straight into the books. And if a person checks everything, the automation saves no time. The model's confidence is only an estimate, so the limit is chosen by testing on real examples."]],
  ],
  "BASIC-023": [
    [["Какво учи","What it teaches"],["Шаблони за промптове: текстът към модела се пише веднъж, а данните на всеки потребител се слагат на празните места.","Prompt templates: the text for the model is written once, and each user's data goes into the empty places."]],
    [["Как работи","How it works"],["Шаблонът стои отделно от данните. Преди всяко извикване приложението попълва местата и спира с ясна грешка, ако нещо липсва.","The template is kept apart from the data. Before every call the app fills the places and stops with a clear error if something is missing."]],
    [["Защо е важно","Why it matters"],["Така промптът се подобрява на едно място и може да се тества. Без проверката моделът получава непопълнено място и отговаря глупости, без никой да разбере.","This way the prompt is improved in one place and can be tested. Without the check the model gets an unfilled place and answers nonsense, and nobody notices."]],
  ],
  "BASIC-024": [
    [["Какво учи","What it teaches"],["Учене с примери (few-shot): показваш на модела няколко готови отговора, вместо само да му обясняваш.","Learning from examples (few-shot): you show the model a few finished answers instead of only explaining."]],
    [["Как работи","How it works"],["Примерите се подреждат като минал разговор: въпрос, добър отговор, въпрос, добър отговор. Моделът продължава по същия модел с новия въпрос.","The examples are arranged like a past conversation: question, good answer, question, good answer. The model continues the same pattern with the new question."]],
    [["Защо е важно","Why it matters"],["Това е най-евтиният начин да получиш точен формат и стил, преди да мислиш за дообучаване. Цената е, че примерите се плащат като вход при всяко извикване.","This is the cheapest way to get an exact format and style before you think about fine-tuning. The price is that you pay for the examples as input in every call."]],
  ],
  "AI-001": [
    [["Какво учи","What it teaches"],["Моделът предлага, а твоите правила решават.","The model suggests, and your rules decide."]],
    [["Как работи","How it works"],["Моделът е добър в разбирането на текст, например колко спешен е един въпрос. Бизнес правилата, като кой план на какво има право, стоят в обикновен код, защото там винаги дават един и същ резултат.","The model is good at understanding text, for example how urgent a question is. Business rules, like which plan gets what, stay in ordinary code, because there they always give the same result."]],
    [["Защо е важно","Why it matters"],["Така се сортират заявки в поддръжката. Ако правилата са само в промпта, моделът понякога ще ги наруши, а и потребител може да го убеди да ги пропусне.","This is how support requests are sorted. If the rules are only in the prompt, the model will sometimes break them, and a user can talk it into skipping them."]],
  ],
  "BASIC-006": [
    [["Какво учи","What it teaches"],["Streaming: отговорът се показва, докато моделът още го пише.","Streaming: the answer is shown while the model is still writing it."]],
    [["Как работи","How it works"],["Моделът праща текста на малки парчета. Приложението ги добавя едно след друго, обновява екрана след всяко и накрая има целия отговор, който може да запази.","The model sends the text in small pieces. The app adds them one after another, updates the screen after each one, and at the end has the whole answer, which it can save."]],
    [["Защо е важно","Why it matters"],["Целият отговор може да отнеме много секунди, но първите думи идват почти веднага. Затова чатът изглежда бърз, макар че моделът не е станал по-бърз.","The whole answer can take many seconds, but the first words come almost at once. So the chat feels fast, although the model is not any faster."]],
  ],
  "BACKEND-013": [
    [["Какво учи","What it teaches"],["Server-Sent Events: сървърът държи една връзка отворена и праща по нея съобщения към браузъра.","Server-Sent Events: the server keeps one connection open and sends messages to the browser over it."]],
    [["Как работи","How it works"],["Всяко парче от отговора тръгва веднага като отделно събитие, с празен ред за край. Връзката се затваря, когато моделът приключи.","Every piece of the answer leaves at once as a separate event that ends with an empty line. The connection closes when the model is done."]],
    [["Защо е важно","Why it matters"],["Почти всички AI чатове предават отговорите така, защото е по-просто от WebSocket и върви по обикновен HTTP. Ако сървърът събира текста и го прати накрая, потребителят гледа празен екран.","Almost all AI chats send their answers this way, because it is simpler than WebSocket and runs over plain HTTP. If the server collects the text and sends it at the end, the user looks at an empty screen."]],
  ],
  "BASIC-025": [
    [["Какво учи","What it teaches"],["Отказване: щом никой не чака отговора, работата спира.","Cancellation: when nobody is waiting for the answer, the work stops."]],
    [["Как работи","How it works"],["Когато потребителят затвори страницата, сървърът получава сигнал. Преди всяко следващо парче се проверява сигналът и при отказ потокът от модела се затваря.","When the user closes the page, the server gets a signal. Before every next piece the signal is checked, and on a cancel the stream from the model is closed."]],
    [["Защо е важно","Why it matters"],["Моделът се плаща за всяка написана дума, дори никой да не я чете. Без отказване сървърът пази отворени връзки и плаща за изоставени отговори.","You pay the model for every word it writes, even if nobody reads it. Without cancellation the server keeps connections open and pays for abandoned answers."]],
  ],
  "BACKEND-014": [
    [["Какво учи","What it teaches"],["Бюджет за потребител: лимит в пари, а не само в брой заявки.","A budget per user: a limit in money, not only in the number of requests."]],
    [["Как работи","How it works"],["Системата помни колко е изхарчил всеки. Проверката е преди извикването на модела, а истинската цена се добавя след отговора, защото тогава се знае.","The system remembers how much each person has spent. The check is before the model call, and the real price is added after the answer, because only then it is known."]],
    [["Защо е важно","Why it matters"],["Един потребител или един бъг може да изхарчи месечния бюджет за часове. Лимитът превръща голямата сметка в едно учтиво „достигна лимита си“.","One user or one bug can spend the monthly budget in hours. The limit turns a big bill into a polite “you have reached your limit”."]],
  ],
  "BASIC-019": [
    [["Какво учи","What it teaches"],["Повторен опит с изчакване, което расте.","Trying again with a wait that grows."]],
    [["Как работи","How it works"],["Много грешки са временни: моделът е претоварен или мрежата се е прекъснала. Изчакваш малко и пробваш пак, всеки път по-дълго, до ограничен брой опити. После грешката се показва честно.","Many errors are temporary: the model is overloaded or the network dropped. You wait a little and try again, longer every time, up to a limited number of tries. After that the error is shown honestly."]],
    [["Защо е важно","Why it matters"],["Доставчиците на модели редовно връщат временни грешки. Ако всички клиенти опитват пак веднага, претоварват услугата още повече, затова изчакването расте.","Model providers return temporary errors regularly. If all clients try again at once, they overload the service even more, so the wait grows."]],
  ],
  "AI-002": [
    [["Какво учи","What it teaches"],["Ограничение по време: не чакаш вечно чужда услуга.","A time limit: you don't wait forever for someone else's service."]],
    [["Как работи","How it works"],["Отговорът и един часовник се състезават и печели първият. Ако изтече времето, приложението продължава напред с ясна грешка. Самата заявка обаче може още да работи, затова в реална система тя и се отказва.","The answer and a clock race each other, and the first one wins. If the time runs out, the app moves on with a clear error. The request itself may still be running, so a real system cancels it too."]],
    [["Защо е важно","Why it matters"],["Модел, който не отговаря, е по-лош от модел, който връща грешка: заявките се трупат и цялото приложение увисва.","A model that never answers is worse than one that returns an error: requests pile up and the whole app hangs."]],
  ],
  "AI-005": [
    [["Какво учи","What it teaches"],["Резервен модел: когато един доставчик падне, отговаря друг.","A backup model: when one provider is down, another one answers."]],
    [["Как работи","How it works"],["Моделите са подредени по предпочитание и всеки следващ се пита само ако предишният се провали. Когато се провалят всички, грешката стига до потребителя.","The models are ordered by preference, and each next one is asked only if the one before it fails. When all of them fail, the error reaches the user."]],
    [["Защо е важно","Why it matters"],["Всеки доставчик има прекъсвания. С резерва продуктът продължава да работи, но промптът трябва да е проверен и на резервния модел, защото той отговаря различно.","Every provider has outages. With a backup the product keeps working, but the prompt has to be tested on the backup model too, because it answers differently."]],
  ],
  "BASIC-026": [
    [["Какво учи","What it teaches"],["Ограничена паралелност: много заявки наведнъж, но не всички.","Limited parallel work: many requests at once, but not all of them."]],
    [["Как работи","How it works"],["Има определен брой места. Щом една заявка свърши, мястото ѝ веднага се заема от следващата, а отговорите се връщат в реда на въпросите.","There is a fixed number of places. As soon as one request is done, the next one takes its place, and the answers come back in the order of the questions."]],
    [["Защо е важно","Why it matters"],["Така се обработват хиляди документи. Една по една е прекалено бавно, а всички наведнъж удря лимита на доставчика и заявките се отхвърлят.","This is how thousands of documents are processed. One by one is too slow, and all at once hits the provider's limit and requests are refused."]],
  ],
  "AI-004": [
    [["Какво учи","What it teaches"],["Буфериране: мрежата реже текста където ѝ падне, затова чакаш цяло съобщение.","Buffering: the network cuts the text anywhere, so you wait for a whole message."]],
    [["Как работи","How it works"],["Всяко пристигнало парче се добавя към остатъка от предишните. Обработва се само това, което има ясен край, а недовършеното остава да чака.","Every piece that arrives is added to what is left from the previous ones. Only what has a clear end is processed, and the unfinished part keeps waiting."]],
    [["Защо е важно","Why it matters"],["Това е класически скрит бъг: на твоя компютър парчетата идват цели, а в реална мрежа съобщението се разполовява и отговорът се чупи от време на време.","This is a classic hidden bug: on your computer the pieces arrive whole, but on a real network a message is cut in half and the answer breaks from time to time."]],
  ],
  "SDK-001": [
    [["Какво учи","What it teaches"],["Обща библиотека за модели: един и същ начин да говориш с всеки доставчик.","A common library for models: one way to talk to every provider."]],
    [["Как работи","How it works"],["Библиотеката превежда заявката за избрания доставчик и връща отговора в един формат, заедно с броя използвани токени.","The library translates the request for the chosen provider and returns the answer in one format, together with the number of tokens used."]],
    [["Защо е важно","Why it matters"],["Смяната на модела става малка промяна. Токените се следят от първия ден, защото от тях идва цената.","Switching the model becomes a small change. The tokens are tracked from day one, because the price comes from them."]],
  ],
  "SDK-005": [
    [["Какво учи","What it teaches"],["Превод между твоя формат на разговора и този на модела.","Translating between your own chat format and the model's."]],
    [["Как работи","How it works"],["Приложението пази съобщенията така, както му е удобно. Точно преди извикването ги превежда в роли, които моделът разбира, и добавя новия въпрос най-накрая.","The app keeps the messages the way that suits it. Right before the call it translates them into roles the model understands and adds the new question at the end."]],
    [["Защо е важно","Why it matters"],["Базата и екранът не зависят от доставчика. Ако ролите се объркат, моделът мисли собствените си думи за думи на човека и отговаря странно.","The database and the screen don't depend on the provider. If the roles are mixed up, the model takes its own words for the person's and answers strangely."]],
  ],
  "SDK-002": [
    [["Какво учи","What it teaches"],["Структуриран отговор: моделът връща данни с точно определена форма.","Structured output: the model returns data with an exact shape."]],
    [["Как работи","How it works"],["Описваш формата, която очакваш, и библиотеката я дава на модела. Отговорът се проверява и ако не съвпада, получаваш грешка вместо лоши данни.","You describe the shape you expect, and the library gives it to the model. The answer is checked, and if it doesn't match, you get an error instead of bad data."]],
    [["Защо е важно","Why it matters"],["Така от имейл или документ се вадят данни за база. Проверката хваща грешната форма, но не и грешната стойност, затова важните данни пак се преглеждат.","This is how data for a database is taken out of an email or a document. The check catches a wrong shape but not a wrong value, so important data is still reviewed."]],
  ],
  "SDK-003": [
    [["Какво учи","What it teaches"],["Агент с инструмент: моделът сам решава кога да поиска данни.","An agent with a tool: the model itself decides when to ask for data."]],
    [["Как работи","How it works"],["Моделът вижда какви инструменти има и иска да се пусне някой от тях. Кодът го изпълнява, връща резултата и моделът пише отговора. Броят стъпки е ограничен.","The model sees which tools exist and asks for one of them to run. The code runs it, returns the result, and the model writes the answer. The number of steps is limited."]],
    [["Защо е важно","Why it matters"],["Без инструменти моделът не знае нищо за твоите поръчки и клиенти и може да си измисли. С тях отговаря по истински данни.","Without tools the model knows nothing about your orders and customers and may invent things. With them it answers from real data."]],
  ],
  "SDK-006": [
    [["Какво учи","What it teaches"],["Отчет за работата на агента: какво е направил по пътя, а не само какво е казал накрая.","A report on the agent's work: what it did on the way, not only what it said at the end."]],
    [["Как работи","How it works"],["Всяка стъпка оставя следа: кои инструменти са ползвани, в какъв ред и колко токени са отишли общо за всички стъпки.","Every step leaves a trace: which tools were used, in what order, and how many tokens all the steps took together."]],
    [["Защо е важно","Why it matters"],["Когато агент сгреши или струва скъпо, крайният текст не казва защо. Отчетът показва къде е завил грешно.","When an agent is wrong or expensive, the final text doesn't say why. The report shows where it took the wrong turn."]],
  ],
  "SDK-004": [
    [["Какво учи","What it teaches"],["Streaming от модела до браузъра през собствен сървър.","Streaming from the model to the browser through your own server."]],
    [["Как работи","How it works"],["Сървърът първо проверява заявката, после препраща всяко парче веднага щом дойде. Проверката е преди първото парче, защото след него вече не може да се върне грешка с нормален статус.","The server first checks the request, then passes on every piece as soon as it comes. The check is before the first piece, because after it a normal error status can no longer be sent."]],
    [["Защо е важно","Why it matters"],["Ключът за модела остава на сървъра, а потребителят вижда думите веднага. Ако браузърът вика модела директно, всеки може да вземе ключа.","The model's key stays on the server, and the user sees the words at once. If the browser calls the model directly, anyone can take the key."]],
  ],
  "SDK-007": [
    [["Какво учи","What it teaches"],["Насочване по трудност: леките въпроси към евтин модел, тежките към силен.","Routing by difficulty: easy questions to a cheap model, hard ones to a strong one."]],
    [["Как работи","How it works"],["Моделите имат твои собствени имена и останалата част от приложението не знае кой точно стои зад тях. Просто правило избира кой да отговори.","The models have your own names, and the rest of the app doesn't know which one is behind them. A simple rule chooses who answers."]],
    [["Защо е важно","Why it matters"],["Повечето въпроси са лесни, така че сметката пада много без видима загуба на качество. Дължината е само груб знак за трудност, затова правилото се проверява с примери.","Most questions are easy, so the bill drops a lot with no visible loss of quality. Length is only a rough sign of difficulty, so the rule is tested with examples."]],
  ],
  "BASIC-007": [
    [["Какво учи","What it teaches"],["Близост по смисъл: колко си приличат два текста, измерено с число.","Closeness in meaning: how similar two texts are, measured with a number."]],
    [["Как работи","How it works"],["Модел превръща всеки текст в списък от числа, тоест посока в пространство. Текстове с близък смисъл сочат в близка посока и мярката сравнява само посоките, не дължините.","A model turns every text into a list of numbers, that is, a direction in space. Texts with a close meaning point in a close direction, and the measure compares only the directions, not the lengths."]],
    [["Защо е важно","Why it matters"],["Това е основата на търсенето по смисъл, препоръките и RAG. Така „върни ми парите“ намира документ за „възстановяване на суми“, без да има обща дума.","This is the base of search by meaning, recommendations and RAG. So “give me my money back” finds a document about “refunds” without a single common word."]],
  ],
  "BASIC-008": [
    [["Какво учи","What it teaches"],["Семантично търсене: намираш най-близките по смисъл документи.","Semantic search: you find the documents closest in meaning."]],
    [["Как работи","How it works"],["Въпросът се превръща в числа по същия начин като документите. Сравнява се с всеки от тях, подреждат се по близост и се взимат първите няколко.","The question is turned into numbers the same way as the documents. It is compared with each of them, they are ordered by closeness, and the first few are taken."]],
    [["Защо е важно","Why it matters"],["Това е първата половина на всяка RAG система. Търсенето винаги връща нещо, дори нищо да не е подходящо, затова често има и минимална близост.","This is the first half of every RAG system. The search always returns something, even when nothing fits, so there is often a minimum closeness too."]],
  ],
  "BASIC-009": [
    [["Какво учи","What it teaches"],["Рязане на документ на парчета с припокриване.","Cutting a document into chunks with an overlap."]],
    [["Как работи","How it works"],["Дългият текст се дели на части с еднакъв размер. Всяка започва с края на предишната, за да не се изгуби мисъл, разрязана по средата.","A long text is divided into parts of the same size. Each one starts with the end of the previous one, so a thought cut in the middle is not lost."]],
    [["Защо е важно","Why it matters"],["От размера зависи качеството на търсенето: големите парчета смесват теми и струват повече, а малките губят контекст. Това е едно от първите неща, които се настройват в RAG.","The quality of the search depends on the size: big chunks mix topics and cost more, small ones lose context. It is one of the first things to tune in RAG."]],
  ],
  "BASIC-010": [
    [["Какво учи","What it teaches"],["Права за достъп до документи.","Access rights to documents."]],
    [["Как работи","How it works"],["Отделна таблица казва кой човек кой документ може да чете. Преди търсене системата взима от нея позволените документи. Който няма права, получава празен списък, а не грешка.","A separate table says which person may read which document. Before a search the system takes the allowed documents from it. Someone without rights gets an empty list, not an error."]],
    [["Защо е важно","Why it matters"],["Асистент във фирма, който отговаря по чужди заплати, е изтичане на данни. Моделът не може да пази тайна, която вече е получил, затова правата се проверяват преди него.","A company assistant that answers from other people's salaries is a data leak. The model can't keep a secret it has already received, so the rights are checked before it."]],
  ],
  "BASIC-011": [
    [["Какво учи","What it teaches"],["RAG: моделът отговаря по дадени източници, а не по памет.","RAG: the model answers from given sources, not from memory."]],
    [["Как работи","How it works"],["Намерените текстове се номерират и се слагат в съобщението преди въпроса. Ако няма нито един, моделът изобщо не се пита и отговорът е „не знам“.","The texts that were found are numbered and put in the message before the question. If there are none, the model is not asked at all and the answer is “I don't know”."]],
    [["Защо е важно","Why it matters"],["Така моделът отговаря по твоите документи и може да посочи откъде знае. Без източници звучи също толкова уверено, но си измисля.","This way the model answers from your documents and can say where it knows it from. Without sources it sounds just as sure but makes things up."]],
  ],
  "BACKEND-015": [
    [["Какво учи","What it teaches"],["Приемане на документ: проверяваш бързо, а тежката работа оставяш за после.","Accepting a document: you check it quickly and leave the heavy work for later."]],
    [["Как работи","How it works"],["Сървърът отказва неподдържан тип и твърде голям файл, слага останалите на опашка и веднага казва „прието“. Това не значи „готово“, а „ще го обработя“.","The server refuses an unsupported type and a file that is too big, puts the rest in a queue and says “accepted” at once. That doesn't mean “done”, it means “I will process it”."]],
    [["Защо е важно","Why it matters"],["Обработката на документ може да отнеме минути. Ако заявката чака, връзката се прекъсва и потребителят качва файла пак.","Processing a document can take minutes. If the request waits, the connection drops and the user uploads the file again."]],
  ],
  "BACKEND-016": [
    [["Какво учи","What it teaches"],["Подготовка на документ за търсене с едно групово извикване.","Preparing a document for search with one batch call."]],
    [["Как работи","How it works"],["Всички парчета се пращат заедно и се връщат в същия ред. Всяко парче се пази с вектора си и с постоянен номер, който сочи към документа и мястото в него.","All the chunks are sent together and come back in the same order. Every chunk is kept with its vector and a permanent id that points to the document and the place in it."]],
    [["Защо е важно","Why it matters"],["Стотици отделни извиквания са бавни и удрят лимитите. Постоянният номер позволява парчето да се обнови или да се цитира, вместо да се дублира.","Hundreds of separate calls are slow and hit the limits. The permanent id lets you update or cite a chunk instead of duplicating it."]],
  ],
  "BACKEND-017": [
    [["Какво учи","What it teaches"],["Търсене само в собствените данни.","Searching only in your own data."]],
    [["Как работи","How it works"],["Първо се отделят парчетата на този потребител и чак тогава се подреждат по близост. Обратният ред е грешен: чуждите резултати могат да заемат всички места.","First this user's chunks are separated, and only then they are ordered by closeness. The other order is wrong: other people's results can take all the places."]],
    [["Защо е важно","Why it matters"],["Всички фирми в един продукт често делят една база. Пропуснат филтър показва документите на един клиент на друг, а това е най-тежкият бъг в такава система.","All the companies in one product often share one database. A missing filter shows one customer's documents to another, and that is the worst bug in such a system."]],
  ],
  "BACKEND-018": [
    [["Какво учи","What it teaches"],["Цитати: показваш от кои документи идва отговорът.","Citations: you show which documents the answer comes from."]],
    [["Как работи","How it works"],["Моделът слага номер на източник след фактите. Кодът събира номерата, маха повторенията и пренебрегва тези, които не съществуват.","The model puts a source number after the facts. The code collects the numbers, removes repeats and ignores the ones that don't exist."]],
    [["Защо е важно","Why it matters"],["Хората вярват на отговор, който могат да проверят. А тъй като моделът понякога си измисля номер, той никога не се показва без проверка.","People trust an answer they can check. And because the model sometimes invents a number, it is never shown without a check."]],
  ],
  "RAG-001": [
    [["Какво учи","What it teaches"],["Рязане по заглавия: документът се дели там, където сам се дели по смисъл.","Splitting by headings: the document is divided where its meaning already divides."]],
    [["Как работи","How it works"],["Всяко заглавие започва ново парче, което пази и заглавието си. Така парчето говори за едно нещо и се знае за какво.","Every heading starts a new chunk, which also keeps its heading. So a chunk is about one thing, and it is clear about what."]],
    [["Защо е важно","Why it matters"],["При рязане по брой думи правилото остава в едно парче, а изключението в друго. Затова документация и политики се режат по структурата им.","When you cut by number of words, the rule ends up in one chunk and the exception in another. That is why documentation and policies are split by their structure."]],
  ],
  "RAG-002": [
    [["Какво учи","What it teaches"],["Обновяване само на промененото.","Updating only what changed."]],
    [["Как работи","How it works"],["Сравняваш запазеното с новото състояние. Новите и променените документи се обработват пак, изчезналите се махат от търсенето, а останалите не се пипат.","You compare what is saved with the new state. New and changed documents are processed again, the ones that are gone are removed from the search, and the rest are not touched."]],
    [["Защо е важно","Why it matters"],["Обработката на всичко всяка нощ струва пари и време. А ако изтритите не се махат, асистентът цитира правила, които вече не важат.","Processing everything every night costs money and time. And if deleted documents are not removed, the assistant quotes rules that no longer apply."]],
  ],
  "RAG-004": [
    [["Какво учи","What it teaches"],["Филтър във векторна база: търсиш по смисъл, но само сред позволените документи.","A filter in a vector database: you search by meaning, but only among the allowed documents."]],
    [["Как работи","How it works"],["До всеки вектор се пазят и обикновени данни, например фирма и документ. Филтърът е списък от условия, които трябва да са верни едновременно, и базата го прилага по време на самото търсене.","Next to every vector you also keep ordinary data, such as the company and the document. The filter is a list of conditions that must all be true, and the database applies it during the search itself."]],
    [["Защо е важно","Why it matters"],["Ако филтрираш след търсенето, може да останеш без резултати, защото първите места са били чужди. Условието за фирмата е и защита на данните, затова е задължително.","If you filter after the search, you may be left with no results, because the top places belonged to others. The company condition also protects data, so it is always required."]],
  ],
  "RAG-005": [
    [["Какво учи","What it teaches"],["Проверка на цитатите: кодът потвърждава, че моделът наистина цитира.","Checking quotes: the code confirms that the model really quotes."]],
    [["Как работи","How it works"],["Моделът дава цитат и номер на източник. Обикновена програма търси точно този текст в този източник и отделя цитатите, които ги няма там.","The model gives a quote and a source number. An ordinary program looks for exactly this text in this source and separates the quotes that are not there."]],
    [["Защо е важно","Why it matters"],["Измислен цитат изглежда по-убедителен от обикновена грешка. Проверката е евтина и точна, но не доказва, че изводът от цитата е верен.","An invented quote looks more convincing than an ordinary mistake. The check is cheap and exact, but it doesn't prove that the conclusion from the quote is right."]],
  ],
  "RAG-003": [
    [["Какво учи","What it teaches"],["Хибридно търсене: по думи и по смисъл заедно.","Hybrid search: by words and by meaning together."]],
    [["Как работи","How it works"],["Двете търсения дават различни оценки, които не могат да се сравнят. Затова се гледа само мястото в класацията: колкото по-напред е документът, толкова повече точки получава, а ако е и в двете, точките се събират.","The two searches give different scores that can't be compared. So only the place in the ranking counts: the higher a document is, the more points it gets, and if it is in both, the points are added."]],
    [["Защо е важно","Why it matters"],["Търсенето по смисъл пропуска точни номера и имена, а търсенето по думи не разбира синоними. Заедно те са стандартът в сериозните RAG системи.","Search by meaning misses exact numbers and names, and search by words doesn't understand synonyms. Together they are the standard in serious RAG systems."]],
  ],
  "RAG-007": [
    [["Какво учи","What it teaches"],["Подреждане на намереното с втори, по-точен модел (reranking).","Ordering what was found with a second, more exact model (reranking)."]],
    [["Как работи","How it works"],["Търсенето взима повече парчета, отколкото трябват. Reranker-ът чете въпроса заедно с всяко парче, дава оценка и при модела отиват само най-добрите.","The search takes more chunks than needed. The reranker reads the question together with every chunk, gives a score, and only the best ones go to the model."]],
    [["Защо е важно","Why it matters"],["Моделът отговаря добре само ако правилното парче е в контекста. Reranking често поправя лош отговор, без да сменяш prompt-а или модела, и праща по-малко tokens.","The model answers well only if the right chunk is in the context. Reranking often fixes a bad answer without a new prompt or model, and it sends fewer tokens."]],
  ],
  "BASIC-012": [
    [["Какво учи","What it teaches"],["Изпълнение на инструмент: моделът моли, а твоят код действа.","Running a tool: the model asks, and your code acts."]],
    [["Как работи","How it works"],["Моделът написва името на инструмента и данните за него. Кодът го намира, изпълнява го и връща резултата като съобщение. Грешките също се връщат като текст, за да може моделът да реагира.","The model writes the name of the tool and the data for it. The code finds it, runs it and returns the result as a message. Errors are returned as text too, so the model can react."]],
    [["Защо е важно","Why it matters"],["Това е сърцето на всеки агент. Ако грешката спре програмата, агентът пада, а ако моделът я види, често сам се поправя с други данни.","This is the heart of every agent. If the error stops the program, the agent crashes; if the model sees it, it often corrects itself with other data."]],
  ],
  "BASIC-013": [
    [["Какво учи","What it teaches"],["Цикълът на агента: мисли, действа, гледа резултата, повтаря.","The agent loop: think, act, look at the result, repeat."]],
    [["Как работи","How it works"],["Моделът получава целия разговор и или отговаря, или иска инструмент. Резултатът се добавя към разговора и моделът се пита пак. Таван на стъпките спира безкрайното въртене.","The model gets the whole conversation and either answers or asks for a tool. The result is added to the conversation and the model is asked again. A limit on the steps stops an endless loop."]],
    [["Защо е важно","Why it matters"],["Зад думата „агент“ стои точно този цикъл, а библиотеките само го скриват. Без таван един объркан агент харчи пари, докато някой не го забележи.","Behind the word “agent” is exactly this loop; libraries only hide it. Without a limit a confused agent spends money until somebody notices."]],
  ],
  "BASIC-014": [
    [["Какво учи","What it teaches"],["Свиване на разговора: старите съобщения се заменят с резюме.","Compacting the conversation: old messages are replaced with a summary."]],
    [["Как работи","How it works"],["Когато разговорът стане дълъг, модел обобщава старата част. Последните съобщения остават дословно, защото те са най-важни за следващия отговор.","When the conversation gets long, a model summarizes the old part. The last messages stay word for word, because they matter most for the next answer."]],
    [["Защо е важно","Why it matters"],["Така дългият чат помни името и целта на човека, без да плаща за всяка стара дума. Цената е, че детайл, който не е влязъл в резюмето, е изгубен.","This way a long chat remembers the person's name and goal without paying for every old word. The cost is that a detail left out of the summary is lost."]],
  ],
  "BACKEND-020": [
    [["Какво учи","What it teaches"],["Одобрение от човек преди опасна стъпка.","Approval from a person before a risky step."]],
    [["Как работи","How it works"],["Агентът спира, записва докъде е стигнал и чака. След одобрение продължава от същото място. Едно одобрение важи за една опасна стъпка, не за всички следващи.","The agent stops, saves how far it has got and waits. After approval it continues from the same place. One approval counts for one risky step, not for all the next ones."]],
    [["Защо е важно","Why it matters"],["Изпратен имейл или плащане не се връщат. Понеже моделът греши понякога, необратимото се потвърждава от човек, а безопасното върви само.","A sent email or a payment can't be taken back. Because the model is sometimes wrong, a person confirms what can't be undone, and the safe steps run on their own."]],
  ],
  "AGENT-001": [
    [["Какво учи","What it teaches"],["Описание на инструмент: единственото, което моделът знае за твоя код.","The description of a tool: the only thing the model knows about your code."]],
    [["Как работи","How it works"],["Моделът получава име, обяснение и описание на входа в стандартен формат. По тях решава дали да ползва инструмента и какви данни да му даде.","The model gets a name, an explanation and a description of the input in a standard format. From them it decides whether to use the tool and what data to give it."]],
    [["Защо е важно","Why it matters"],["Неясното описание е честа причина агент да избира грешен инструмент. Затова описанията се пишат внимателно, като част от промпта.","An unclear description is a common reason for an agent to choose the wrong tool. So descriptions are written carefully, as part of the prompt."]],
  ],
  "AGENT-002": [
    [["Какво учи","What it teaches"],["Права за инструментите: разрешено, забранено или „питай човек“.","Rights for tools: allowed, forbidden or “ask a person”."]],
    [["Как работи","How it works"],["Преди всяко действие кодът гледа първо дали този потребител има право, а после дали действието е опасно и одобрено. Редът е важен: одобрението не дава право, което човекът няма.","Before every action the code first looks if this user has the right, and then if the action is dangerous and approved. The order matters: approval doesn't give a right the person doesn't have."]],
    [["Защо е важно","Why it matters"],["Агентът действа от името на потребителя, значи не бива да може повече от него. Решението стои в кода, защото моделът може да бъде подведен с текст.","The agent acts for the user, so it must not be able to do more than the user can. The decision is in the code, because the model can be tricked with text."]],
  ],
  "AGENT-004": [
    [["Какво учи","What it teaches"],["Разпределител: евтин модел избира кой специалист да поеме въпроса.","A router: a cheap model chooses which specialist takes the question."]],
    [["Как работи","How it works"],["Малкият модел чете въпроса и казва само име. Кодът проверява дали такъв специалист има и при съмнение или грешка праща въпроса към един по подразбиране.","A small model reads the question and says only a name. The code checks that this specialist exists, and in doubt or on an error sends the question to a default one."]],
    [["Защо е важно","Why it matters"],["Специалист с кратък промпт и малко инструменти греши по-рядко от един агент за всичко. Резервният избор пази въпроса да не се изгуби.","A specialist with a short prompt and few tools makes fewer mistakes than one agent for everything. The default choice keeps the question from getting lost."]],
  ],
  "AGENT-005": [
    [["Какво учи","What it teaches"],["Засичане на въртене на място.","Detecting an agent that goes in circles."]],
    [["Как работи","How it works"],["Преди всяко действие се проверява дали същото вече е правено със същите данни. Сравняват се стойностите, а не текстът, защото редът и интервалите могат да са различни.","Before every action you check if the same thing was already done with the same data. The values are compared, not the text, because the order and the spaces can differ."]],
    [["Защо е важно","Why it matters"],["Агент, който не разбира резултата, често повтаря същата стъпка. Засичането му казва да смени подхода, преди да е изхарчил целия лимит.","An agent that doesn't understand a result often repeats the same step. Detecting it tells the agent to change its approach before it has spent the whole limit."]],
  ],
  "AGENT-006": [
    [["Какво учи","What it teaches"],["Съкращаване на дълъг резултат от инструмент.","Cutting a long tool result."]],
    [["Как работи","How it works"],["Твърде дългият резултат се реже до определен размер и накрая се казва колко липсва. Така моделът знае, че не вижда всичко, и може да поиска по-точна част.","A result that is too long is cut to a set size, and at the end it says how much is missing. So the model knows it doesn't see everything and can ask for a more exact part."]],
    [["Защо е важно","Why it matters"],["Един голям файл може да запълни целия контекст и да се плаща отново на всяка следваща стъпка. Тихото рязане е по-лошо: моделът прави изводи от половината данни.","One big file can fill the whole context and is paid for again at every next step. Silent cutting is worse: the model draws conclusions from half the data."]],
  ],
  "AGENT-007": [
    [["Какво учи","What it teaches"],["Главен агент, който дава работа на помощници с чист контекст (subagents).","A main agent that gives work to helpers with a clean context (subagents)."]],
    [["Как работи","How it works"],["Всеки помощник получава само своята задача и връща кратък доклад. Главният вижда само докладите и от тях прави отговора.","Every helper gets only its own task and returns a short report. The main agent sees only the reports and makes the answer from them."]],
    [["Защо е важно","Why it matters"],["Така работят големите агенти, например Claude Code, когато търси в много файлове. Контекстът на главния остава малък, затова той не губи целта.","This is how big agents work, for example Claude Code when it searches many files. The main agent's context stays small, so it doesn't lose the goal."]],
  ],
  "AGENT-008": [
    [["Какво учи","What it teaches"],["Един провален помощник не спира другите.","One failed helper doesn't stop the others."]],
    [["Как работи","How it works"],["Всеки помощник се пази отделно. Който се провали, също връща доклад: какво е станало. Главният агент вижда и успехите, и провалите.","Every helper is guarded on its own. One that fails also returns a report: what happened. The main agent sees both the successes and the failures."]],
    [["Защо е важно","Why it matters"],["При много помощници почти винаги някой се проваля. Така платената работа на другите не се губи, а човекът научава какво липсва, вместо да получи измислен отговор.","With many helpers one almost always fails. This way the paid work of the others is not lost, and the person learns what is missing instead of getting an invented answer."]],
  ],
  "BACKEND-019": [
    [["Какво учи","What it teaches"],["Опашка за бавна работа извън заявката.","A queue for slow work outside the request."]],
    [["Как работи","How it works"],["Заявката само записва задачата и връща номера ѝ. Отделен работник взима най-старата и помни състоянието ѝ: чака, върви или е готова.","The request only saves the job and returns its number. A separate worker takes the oldest one and remembers its state: waiting, running or done."]],
    [["Защо е важно","Why it matters"],["Обработката на документи и дългите агенти работят така. Потребителят вижда „в процес“, вместо да чака отворена заявка.","Processing documents and long-running agents work this way. The user sees “in progress” instead of waiting for an open request."]],
  ],
  "BACKEND-038": [
    [["Какво учи","What it teaches"],["Нов опит за провалена работа, но с лимит.","Another try for failed work, but with a limit."]],
    [["Как работи","How it works"],["Провалената работа отива в края на опашката, за да не бави другите. Броят се опитите и се пази последната грешка. След лимита работата остава отбелязана като провалена.","Failed work goes to the end of the queue, so it doesn't hold up the others. The tries are counted and the last error is kept. After the limit the work stays marked as failed."]],
    [["Защо е важно","Why it matters"],["Временните грешки минават сами, без човек. Без лимит една счупена работа ще се върти вечно и ще харчи пари, а без записана грешка никой няма да разбере защо не е станала.","Temporary errors pass by themselves, without a person. Without a limit one broken job would go round forever and spend money, and without a saved error nobody would know why it failed."]],
  ],
  "AGENT-003": [
    [["Какво учи","What it teaches"],["Нов план след провал.","A new plan after a failure."]],
    [["Как работи","How it works"],["Когато стъпка се провали, агентът прави нов план, като знае какво се е объркало. Вече свършеното се пази, а броят нови планове е ограничен.","When a step fails, the agent makes a new plan, knowing what went wrong. The work already done is kept, and the number of new plans is limited."]],
    [["Защо е важно","Why it matters"],["В реалния свят първият план рядко издържа. Без причината за провала агентът ще направи същия план и ще се провали по същия начин.","In the real world the first plan rarely survives. Without the reason for the failure, the agent will make the same plan and fail the same way."]],
  ],
  "MCP-001": [
    [["Какво учи","What it teaches"],["MCP: общ стандарт, с който даваш инструменти на всяко AI приложение.","MCP: a common standard for giving tools to any AI app."]],
    [["Как работи","How it works"],["Сървърът обявява какви инструменти има и как се викат. Всяко приложение, което знае стандарта, ги открива само и моделът му може да ги ползва.","The server announces which tools it has and how to call them. Every app that knows the standard discovers them by itself, and its model can use them."]],
    [["Защо е важно","Why it matters"],["Пишеш връзката веднъж, вместо поотделно за всяко приложение. Затова MCP се сравнява с USB: един куплунг за много устройства.","You write the connection once instead of separately for every app. That is why MCP is compared to USB: one plug for many devices."]],
  ],
  "MCP-002": [
    [["Какво учи","What it teaches"],["Отказ, който моделът разбира.","A refusal the model understands."]],
    [["Как работи","How it works"],["Когато действието не може да стане, сървърът връща нормален резултат с причина и знак за грешка. Моделът я прочита и може да предложи друго.","When the action can't be done, the server returns a normal result with the reason and an error mark. The model reads it and can suggest something else."]],
    [["Защо е важно","Why it matters"],["Разликата е голяма: „остават само 2“ води до полезен отговор, а техническа грешка води до извинение. Причината обаче не бива да издава вътрешни данни.","The difference is big: “only 2 left” leads to a useful answer, while a technical error leads to an apology. But the reason must not give away internal data."]],
  ],
  "MCP-004": [
    [["Какво учи","What it teaches"],["Ресурси в MCP: данни за четене, всяко с адрес.","Resources in MCP: data to read, each with an address."]],
    [["Как работи","How it works"],["Един шаблон на адрес стига за всички данни от един вид, а сървърът дава съдържанието зад поискания адрес. Инструментът прави нещо по желание на модела, а ресурсът само се чете и обикновено приложението или човекът го избира.","One address template is enough for all data of one kind, and the server gives the content behind the address that was asked for. A tool does something when the model wants it, while a resource is only read, and usually the app or the person chooses it."]],
    [["Защо е важно","Why it matters"],["Така човек добавя файл или бележка към разговора с едно кликване. Разделянето на четене и действие прави и правата по-ясни.","This way a person adds a file or a note to the conversation with one click. Keeping reading and acting apart also makes the rights clearer."]],
  ],
  "MCP-007": [
    [["Какво учи","What it teaches"],["Списък на ресурсите: какво изобщо може да се чете.","The list of resources: what can be read at all."]],
    [["Как работи","How it works"],["Сървърът казва адреса и името на всеки ресурс, но не и съдържанието. Приложението показва имената, а съдържанието взима едва когато някой избере.","The server gives the address and the name of every resource, but not the content. The app shows the names and gets the content only when somebody picks one."]],
    [["Защо е важно","Why it matters"],["Така се отваря списък с хиляди файлове, без да се четат всичките. Контекстът на модела остава малък и в него влиза само избраното.","This way a list of thousands of files opens without reading them all. The model's context stays small, and only what was picked goes in it."]],
  ],
  "MCP-005": [
    [["Какво учи","What it teaches"],["Готови промптове от сървъра.","Ready prompts from the server."]],
    [["Как работи","How it works"],["Сървърът предлага проверен текст с няколко празни места. Приложението го показва като команда, човекът попълва местата, а моделът получава готово съобщение.","The server offers a tested text with a few empty places. The app shows it as a command, the person fills the places, and the model gets a finished message."]],
    [["Защо е важно","Why it matters"],["Авторът на сървъра най-добре знае как се ползват данните му. Така добрият промпт стига до всички, а не стои в бележките на един човек.","The author of the server knows best how to use its data. So a good prompt reaches everybody instead of staying in one person's notes."]],
  ],
  "MCP-003": [
    [["Какво учи","What it teaches"],["Агент, който намира инструментите си, докато работи.","An agent that finds its tools while it runs."]],
    [["Как работи","How it works"],["В началото агентът пита сървъра какво може и дава списъка на модела. После върти познатия цикъл, но инструментите се изпълняват на сървъра.","At the start the agent asks the server what it can do and gives the list to the model. Then it runs the familiar loop, but the tools run on the server."]],
    [["Защо е важно","Why it matters"],["Нов инструмент на сървъра става достъпен без промяна в агента. Това е удобно, но значи и че се свързваш само със сървъри, на които имаш доверие.","A new tool on the server becomes available without changing the agent. That is convenient, but it also means you connect only to servers you trust."]],
  ],
  "MCP-006": [
    [["Какво учи","What it teaches"],["Инструменти от няколко сървъра в един списък.","Tools from several servers in one list."]],
    [["Как работи","How it works"],["Към името на всеки инструмент се добавя името на сървъра му. Така еднакви имена не се бият и моделът вижда всичко в един списък.","The name of its server is added to the name of every tool. So equal names don't clash, and the model sees everything in one list."]],
    [["Защо е важно","Why it matters"],["Истинските асистенти се свързват с поща, файлове и календар едновременно. Много инструменти обаче объркват модела и струват токени, затова се дават само нужните.","Real assistants connect to mail, files and a calendar at the same time. But many tools confuse the model and cost tokens, so only the needed ones are given."]],
  ],
  "MCP-008": [
    [["Какво учи","What it teaches"],["Насочване на извикване към правилния сървър.","Sending a call to the right server."]],
    [["Как работи","How it works"],["Името, което моделът пише, казва и сървъра, и инструмента. Агентът го разделя, намира връзката и праща собственото име на инструмента. Непознат сървър е ясна грешка.","The name the model writes says both the server and the tool. The agent splits it, finds the connection and sends the tool's own name. An unknown server is a clear error."]],
    [["Защо е важно","Why it matters"],["Моделът понякога измисля имена. Ясната грешка се връща при него и той може да се поправи, а извикването не отива на грешно място.","The model sometimes makes up names. The clear error goes back to it and it can correct itself, and the call doesn't go to the wrong place."]],
  ],
  "BASIC-015": [
    [["Какво учи","What it teaches"],["Оценяване по категории: къде точно моделът е слаб.","Scoring by category: where exactly the model is weak."]],
    [["Как работи","How it works"],["Пускаш промпта върху примери с известен верен отговор и смяташ процента верни поотделно за всяка група.","You run the prompt on examples with a known right answer and count the percent of right ones separately for every group."]],
    [["Защо е важно","Why it matters"],["Общото число лъже: 90% може да значи отлично навсякъде или пълен провал в една важна тема. Разбивката показва какво да поправиш първо.","The overall number lies: 90% can mean excellent everywhere or a complete failure in one important topic. The breakdown shows what to fix first."]],
  ],
  "BASIC-016": [
    [["Какво учи","What it teaches"],["Регресии: какво се е счупило след промяната.","Regressions: what broke after the change."]],
    [["Как работи","How it works"],["Сравняваш резултатите на едни и същи примери преди и след промяната. Интересуват те тези, които са минавали, а вече не минават.","You compare the results of the same examples before and after the change. You care about the ones that passed and no longer do."]],
    [["Защо е важно","Why it matters"],["Нов промпт може да оправи 5 случая и да счупи 3, а общият резултат пак да се вдигне. Без този списък счупеното го откриват клиентите.","A new prompt can fix 5 cases and break 3 while the overall score still goes up. Without this list your customers find what is broken."]],
  ],
  "BASIC-017": [
    [["Какво учи","What it teaches"],["Модел като съдия: един модел оценява отговора на друг.","A model as a judge: one model grades another one's answer."]],
    [["Как работи","How it works"],["Съдията получава отговора и едно ясно правило и трябва да каже „да“ или „не“ с причина в точен формат. Всичко друго се брои за грешка, а не за оценка.","The judge gets the answer and one clear rule and has to say “yes” or “no” with a reason in an exact format. Anything else counts as an error, not as a grade."]],
    [["Защо е важно","Why it matters"],["Учтивост или полезност не могат да се проверят с просто сравнение. Съдията също греши, затова от време на време се сравнява с оценки от хора.","Politeness or usefulness can't be checked with a simple comparison. The judge makes mistakes too, so from time to time it is compared with grades from people."]],
  ],
  "BASIC-029": [
    [["Какво учи","What it teaches"],["Работа на групи: пращаш няколко заявки заедно, чакаш всички и чак тогава продължаваш.","Working in groups: you send a few requests together, wait for all of them, and only then go on."]],
    [["Как работи","How it works"],["Броят в групата е лимитът, затова никога не го надвишаваш. Всяка група е толкова бавна, колкото най-бавната ѝ заявка.","The size of the group is the limit, so you never go over it. Every group is as slow as its slowest request."]],
    [["Защо е важно","Why it matters"],["Това е най-простият начин да обработиш много данни, без доставчикът да ти откаже. Стига, когато заявките отнемат горе-долу еднакво време.","This is the simplest way to process a lot of data without the provider refusing you. It is enough when the requests take about the same time."]],
  ],
  "BASIC-030": [
    [["Какво учи","What it teaches"],["Готова библиотека за ограничена паралелност вместо собствен код.","A ready library for limited parallel work instead of your own code."]],
    [["Как работи","How it works"],["Библиотеката държи опашка. Щом се освободи място, пуска следващата заявка, а ти само чакаш резултатите.","The library keeps a queue. As soon as a place is free, it starts the next request, and you only wait for the results."]],
    [["Защо е важно","Why it matters"],["Следенето на свободните места лесно се бърка. Проверена библиотека спестява тези грешки и кодът остава кратък.","Tracking the free places is easy to get wrong. A tested library saves you those mistakes and the code stays short."]],
  ],
  "BASIC-027": [
    [["Какво учи","What it teaches"],["Сравнение на два промпта с числа, а не по усещане.","Comparing two prompts with numbers, not by feeling."]],
    [["Как работи","How it works"],["И двата варианта получават едни и същи въпроси. Отговорите се проверяват по едно правило, което не наказва за главни букви и интервали, и се брои кой е познал повече.","Both versions get the same questions. The answers are checked by one rule that doesn't punish capital letters and spaces, and you count which one got more right."]],
    [["Защо е важно","Why it matters"],["Един хубав пример не доказва нищо. Малката разлика върху малко примери също може да е случайност, затова наборът трябва да е достатъчно голям.","One nice example proves nothing. A small difference on a few examples can also be chance, so the set has to be big enough."]],
  ],
  "BASIC-018": [
    [["Какво учи","What it teaches"],["Recall: каква част от нужните документи е намерило търсенето.","Recall: what part of the needed documents the search found."]],
    [["Как работи","How it works"],["За всеки въпрос предварително се знае кои документи са нужни. Гледаш само първите няколко резултата, защото само те стигат до модела, и смяташ колко от нужните са там.","For every question you know in advance which documents are needed. You look only at the first few results, because only they reach the model, and count how many of the needed ones are there."]],
    [["Защо е важно","Why it matters"],["Ако нужният текст не е намерен, и най-добрият модел няма как да отговори. Тази мярка казва дали да поправяш търсенето, или промпта.","If the needed text is not found, even the best model can't answer. This measure tells you whether to fix the search or the prompt."]],
  ],
  "RAG-006": [
    [["Какво учи","What it teaches"],["Reciprocal rank: колко напред е първият верен резултат.","Reciprocal rank: how high the first right result is."]],
    [["Как работи","How it works"],["Първо място дава пълна точка, второ половин, трето една трета. Ако верният го няма, оценката е нула. Средното за много въпроси е известно като MRR.","First place gives a full point, second a half, third a third. If the right one is missing, the score is zero. The average over many questions is known as MRR."]],
    [["Защо е важно","Why it matters"],["Моделът обръща повече внимание на първите източници, а хората рядко гледат след третия. Затова е важно не само да намериш верния, но и да е отпред.","The model pays more attention to the first sources, and people rarely look past the third. So it is important not only to find the right one but to have it at the top."]],
  ],
  "AIOPS-004": [
    [["Какво учи","What it teaches"],["Врата преди пускане: новата версия не излиза, ако нещо се е влошило.","A gate before release: the new version doesn't go out if something got worse."]],
    [["Как работи","How it works"],["Оценките на новия промпт се сравняват със старите една по една. Малък спад е позволен, защото резултатите леко се колебаят, а по-големият спира пускането.","The new prompt's scores are compared with the old ones one by one. A small drop is allowed, because results vary a little, and a bigger one stops the release."]],
    [["Защо е важно","Why it matters"],["Така промптовете се тестват автоматично като обикновен код. Без вратата влошаването се разбира от оплаквания, когато вече е стигнало до всички.","This way prompts are tested automatically like ordinary code. Without the gate you learn about the drop from complaints, when it has already reached everybody."]],
  ],
  "BASIC-028": [
    [["Какво учи","What it teaches"],["Отчет с качество, цена и скорост заедно.","A report with quality, cost and speed together."]],
    [["Как работи","How it works"],["Към броя верни отговори се добавят общата цена, сметната от входните и изходните токени, и средното време за отговор.","Next to the number of right answers you add the total cost, counted from the input and output tokens, and the average time for an answer."]],
    [["Защо е важно","Why it matters"],["Промпт с 2% по-добри отговори може да е три пъти по-скъп. Изборът на модел винаги е компромис между трите числа.","A prompt with 2% better answers can be three times as expensive. Choosing a model is always a compromise between the three numbers."]],
  ],
  "BACKEND-011": [
    [["Какво учи","What it teaches"],["Ограничаване на заявките за минута.","Limiting the requests per minute."]],
    [["Как работи","How it works"],["За всеки потребител се помни кога е започнала минутата му и колко заявки е направил. Над лимита се отказва, а с нова минута броенето започва отначало.","For every user you remember when their minute started and how many requests they made. Above the limit it refuses, and with a new minute the counting starts again."]],
    [["Защо е важно","Why it matters"],["Един скрипт може да изхарчи бюджета или да забави всички останали. Слабото място е границата между две минути: там могат да минат почти два пъти повече заявки.","One script can spend the budget or slow everybody else down. The weak point is the border between two minutes: almost twice as many requests can get through there."]],
  ],
  "BACKEND-021": [
    [["Какво учи","What it teaches"],["Дневник на заявките.","A log of the requests."]],
    [["Как работи","How it works"],["Междинен слой пуска всяка заявка нататък и записва ред чак когато отговорът е изпратен, защото едва тогава се знае с какво е завършила.","A layer in the middle lets every request through and writes a line only when the response is sent, because only then it is known how it ended."]],
    [["Защо е важно","Why it matters"],["Когато клиент каже „снощи не работеше“, дневникът е единственото доказателство. В него не се записват пароли, ключове и лични данни.","When a customer says “it didn't work last night”, the log is the only evidence. Passwords, keys and personal data are not written in it."]],
  ],
  "BACKEND-022": [
    [["Какво учи","What it teaches"],["Настройки от средата, проверени при старта.","Settings from the environment, checked at the start."]],
    [["Как работи","How it works"],["Адресът на базата и ключовете идват отвън, а не от кода. Приложението ги проверява преди всичко друго, превръща ги в правилния тип и ползва стойности по подразбиране само за безопасните.","The database address and the keys come from outside, not from the code. The app checks them before anything else, turns them into the right type and uses default values only for the safe ones."]],
    [["Защо е важно","Why it matters"],["По-добре приложението да откаже да тръгне с ясно съобщение, отколкото да падне след час при първия клиент. А ключове в кода рано или късно изтичат.","It is better for the app to refuse to start with a clear message than to fail an hour later with the first customer. And keys in the code leak sooner or later."]],
  ],
  "BACKEND-023": [
    [["Какво учи","What it teaches"],["Docker: приложението се пакетира заедно с всичко, което му трябва.","Docker: the app is packed together with everything it needs."]],
    [["Как работи","How it works"],["Описваш стъпките, с които се сглобява средата. Всяка стъпка се запомня, затова зависимостите се слагат преди кода: той се променя често, а те рядко. Ненужните и тайните файлове не влизат.","You describe the steps that build the environment. Every step is remembered, so the dependencies go before the code: it changes often, they rarely do. Unneeded and secret files stay out."]],
    [["Защо е важно","Why it matters"],["„При мен работи“ изчезва, защото навсякъде върви едно и също. Почти всеки сървър днес се пуска така и обявите го искат.","“It works on my machine” disappears, because the same thing runs everywhere. Almost every server today is released this way, and job postings ask for it."]],
  ],
  "BASIC-020": [
    [["Какво учи","What it teaches"],["Скриване на личните данни, преди текстът да стигне до модела.","Hiding personal data before the text reaches the model."]],
    [["Как работи","How it works"],["Всеки имейл се заменя с номериран знак. Един и същ имейл винаги получава един и същ номер, така че моделът разбира кой с кого говори, без да знае кой е.","Every email is replaced with a numbered mark. The same email always gets the same number, so the model understands who talks to whom without knowing who they are."]],
    [["Защо е важно","Why it matters"],["Данните отиват при външна фирма и често се записват. Законите за лични данни и клиентите очакват да пращаш само нужното.","The data goes to an outside company and is often stored. Privacy laws and customers expect you to send only what is needed."]],
  ],
  "BASIC-021": [
    [["Какво учи","What it teaches"],["Кеш на отговорите: за един и същ въпрос се плаща веднъж.","Caching answers: you pay once for the same question."]],
    [["Как работи","How it works"],["Преди да питаш модела, гледаш дали отговорът вече е записан. Ако го няма, питаш и го записваш за следващия.","Before you ask the model, you look if the answer is already saved. If not, you ask and save it for the next person."]],
    [["Защо е важно","Why it matters"],["Записаният отговор идва веднага и не струва нищо. Трудното е кога да се изтрие, за да не остарее, и лични отговори никога да не се делят между хора.","A saved answer comes at once and costs nothing. The hard part is when to delete it so it doesn't get old, and never to share personal answers between people."]],
  ],
  "AIOPS-001": [
    [["Какво учи","What it teaches"],["Prompt injection: команди към модела, скрити в обикновен текст.","Prompt injection: commands for the model hidden in ordinary text."]],
    [["Как работи","How it works"],["Моделът чете указанията и данните като един текст и може да изпълни заповед от документ или имейл. Най-простата защита търси известни фрази, преди текстът да стигне до него.","The model reads instructions and data as one text and may follow an order from a document or an email. The simplest defence looks for known phrases before the text reaches it."]],
    [["Защо е важно","Why it matters"],["Това е най-известната атака срещу AI приложения. Списъкът с фрази лесно се заобикаля, затова истинската защита са малки права на агента и одобрение за опасните действия.","This is the best-known attack on AI apps. A list of phrases is easy to get around, so the real defence is few rights for the agent and approval for dangerous actions."]],
  ],
  "AIOPS-002": [
    [["Какво учи","What it teaches"],["Перцентили: колко бавно е за най-чакащите, а не средно.","Percentiles: how slow it is for those who wait the most, not on average."]],
    [["Как работи","How it works"],["Подреждаш всички времена от най-бързото към най-бавното и гледаш това на определено място. p95 значи, че 95 от 100 отговора са толкова бързи или по-бързи.","You order all the times from fastest to slowest and look at the one in a certain place. p95 means that 95 of 100 answers are this fast or faster."]],
    [["Защо е важно","Why it matters"],["Средното крие бавните отговори: девет по 1 секунда и един за 30 изглеждат почти добре. Затова целите за скорост се пишат с p95, а не със средно.","The average hides the slow answers: nine of 1 second and one of 30 look almost fine. So speed goals are written with p95, not with an average."]],
  ],
  "AIOPS-005": [
    [["Какво учи","What it teaches"],["Постепенно пускане на нов модел (canary).","Releasing a new model step by step (canary)."]],
    [["Как работи","How it works"],["Малка част от потребителите получават новия модел. Изборът зависи от номера им, а не от случайност, затова един човек винаги вижда едно и също.","A small part of the users get the new model. The choice depends on their number, not on chance, so one person always sees the same thing."]],
    [["Защо е важно","Why it matters"],["Ако новият модел е лош, засегнати са малко хора и се връщаш бързо. А понеже групите са постоянни, можеш честно да ги сравниш.","If the new model is bad, few people are affected and you go back quickly. And because the groups stay the same, you can compare them fairly."]],
  ],
  "AIOPS-006": [
    [["Какво учи","What it teaches"],["Проследяване на агент: дърво от стъпки с време и цена.","Tracing an agent: a tree of steps with time and cost."]],
    [["Как работи","How it works"],["Цялата работа е една голяма стъпка, а всяко извикване на модел или инструмент е по-малка вътре в нея. Всяка записва кога е започнала, колко е траяла и колко е струвала.","The whole run is one big step, and every model or tool call is a smaller one inside it. Each one records when it started, how long it took and what it cost."]],
    [["Защо е важно","Why it matters"],["Когато агентът е бавен или скъп, дървото показва коя стъпка е виновна. Общият стандарт OpenTelemetry позволява да го гледаш в различни програми.","When the agent is slow or expensive, the tree shows which step is to blame. The common standard OpenTelemetry lets you view it in different programs."]],
  ],
  "AIOPS-007": [
    [["Какво учи","What it teaches"],["Провалена стъпка в проследяването на агент.","A failed step in the trace of an agent."]],
    [["Как работи","How it works"],["Стъпката се отбелязва като грешна и се затваря дори когато работата е прекъснала. Грешката продължава нагоре, затова и цялата работа е отбелязана като провалена.","The step is marked as failed and closed even when the work broke off. The error goes on up, so the whole run is marked as failed too."]],
    [["Защо е важно","Why it matters"],["Точно провалените стъпки те интересуват най-много. Ако не се затворят, липсват в дървото. Ако грешката се скрие, агентът продължава, все едно всичко е наред.","The failed steps are exactly the ones you care about most. If they are not closed, they are missing in the tree. If the error is hidden, the agent goes on as if everything were fine."]],
  ],
  "BACKEND-010": [
    [["Какво учи","What it teaches"],["Ключове за достъп: пази се отпечатък, а не самият ключ.","Access keys: you keep a fingerprint, not the key itself."]],
    [["Как работи","How it works"],["Отпечатъкът винаги е еднакъв за един и същ ключ, но от него ключът не може да се възстанови. При заявка се смята отпечатъкът на дадения ключ и се търси чий е.","The fingerprint is always the same for the same key, but the key can't be recovered from it. On a request the fingerprint of the given key is computed and its owner is looked up."]],
    [["Защо е важно","Why it matters"],["Ако базата изтече, крадецът няма ключове за ползване. Затова услугите показват ключа само веднъж, при създаването му. За пароли се ползва по-бавен метод, защото лесно се познават.","If the database leaks, the thief has no keys to use. That is why services show a key only once, when it is created. For passwords a slower method is used, because they are easy to guess."]],
  ],
  "BACKEND-008": [
    [["Какво учи","What it teaches"],["JWT: как се прави подписана карта за вход.","JWT: how a signed pass is made."]],
    [["Как работи","How it works"],["Картата носи кой е човекът и докога важи. Подписът се прави с тайна, затова всяка промяна се вижда. Съдържанието обаче не е скрито и всеки може да го прочете.","The pass says who the person is and until when it is valid. The signature is made with a secret, so any change is visible. But the content is not hidden, and anyone can read it."]],
    [["Защо е важно","Why it matters"],["Така работи входът в повечето API-та. В истински проект се ползва готова библиотека, но който разбира устройството, знае защо срокът е кратък и защо вътре няма тайни.","This is how login works in most APIs. In a real project you use a ready library, but if you understand how it is built, you know why it expires soon and why there are no secrets inside."]],
  ],
  "BACKEND-037": [
    [["Какво учи","What it teaches"],["Проверка на JWT: истинска ли е картата и важи ли още.","Checking a JWT: is the pass real and is it still valid."]],
    [["Как работи","How it works"],["Сървърът прави подписа отново със своята тайна и го сравнява с получения. Ако някой е сменил и една буква, подписите са различни. После гледа срока. За нищо от това не пита базата.","The server makes the signature again with its secret and compares it with the one it got. If someone changed even one letter, the signatures are different. Then it looks at the expiry. It asks the database for none of this."]],
    [["Защо е важно","Why it matters"],["Тази проверка стои пред всяка защитена заявка. Без нея всеки може да напише в картата, че е администратор. Сравнението е с постоянно време, за да не издава колко от подписа е познато.","This check stands before every protected request. Without it anyone can write in the pass that they are an administrator. The comparison takes the same time every time, so it doesn't give away how much of the signature was guessed."]],
  ],
  "AIOPS-003": [
    [["Какво учи","What it teaches"],["Едно извикване за много еднакви въпроси в един миг.","One call for many equal questions at the same moment."]],
    [["Как работи","How it works"],["Първият въпрос тръгва към модела, а останалите чакат същия отговор. Щом той дойде, получават го всички и записът се маха, дори при грешка.","The first question goes to the model, and the others wait for the same answer. When it comes, everybody gets it and the record is removed, even on an error."]],
    [["Защо е важно","Why it matters"],["Обикновеният кеш не помага тук, защото отговорът още го няма. При популярна страница това спестява стотици еднакви плащания в една секунда.","An ordinary cache doesn't help here, because there is no answer yet. On a popular page this saves hundreds of equal payments in one second."]],
  ],
  "FT-001": [
    [["Какво учи","What it teaches"],["Избор на подход: промпт, RAG или дообучаване.","Choosing an approach: a prompt, RAG or fine-tuning."]],
    [["Как работи","How it works"],["Първо се пробва промпт. RAG се добавя, когато фактите се менят или са твои. Дообучаването учи стил и формат и иска стотици добри примери. Двете могат да се комбинират.","First you try a prompt. RAG is added when the facts change or are your own. Fine-tuning teaches style and format and needs hundreds of good examples. The two can be combined."]],
    [["Защо е важно","Why it matters"],["Честа и скъпа грешка е да дообучаваш модел, за да научи факти: те остаряват, а той пак си измисля. Това е и любим въпрос на интервю.","A common and expensive mistake is to fine-tune a model to teach it facts: they get old, and it still makes things up. It is also a favourite interview question."]],
  ],
  "FT-002": [
    [["Какво учи","What it teaches"],["Почистване на данните за обучение.","Cleaning the training data."]],
    [["Как работи","How it works"],["Повредените редове се прескачат, а повторените въпроси остават само веднъж. Един лош ред не спира обработката на останалите.","Broken lines are skipped, and repeated questions stay only once. One bad line doesn't stop the processing of the others."]],
    [["Защо е важно","Why it matters"],["Моделът научава точно това, което му дадеш, включително грешките. Повтореният пример му тежи повече от другите. 200 чисти примера често са по-добри от 2000 мръсни.","The model learns exactly what you give it, mistakes included. A repeated example weighs more than the others. 200 clean examples are often better than 2,000 dirty ones."]],
  ],
  "FT-005": [
    [["Какво учи","What it teaches"],["Файлът за обучение: всеки ред е един цял примерен разговор.","The training file: every line is one whole example conversation."]],
    [["Как работи","How it works"],["Всеки пример съдържа указанията, въпроса и идеалния отговор. Указанията трябва да са същите, които после ще ползваш в приложението.","Every example contains the instructions, the question and the ideal answer. The instructions should be the same ones you will use later in the app."]],
    [["Защо е важно","Why it matters"],["Форматът с един запис на ред се чете и проверява ред по ред, дори при огромни файлове. Доставчиците отказват файла, ако формата е грешна.","The format with one record per line can be read and checked line by line, even for huge files. Providers refuse the file if the shape is wrong."]],
  ],
  "FT-006": [
    [["Какво учи","What it teaches"],["Отделяне на примери за проверка.","Keeping examples aside for the test."]],
    [["Как работи","How it works"],["Част от примерите не се показват при обучението. Делят се по постоянно правило, за да е една и съща проверката всеки път.","Part of the examples are not shown during training. They are split by a fixed rule, so the test is the same every time."]],
    [["Защо е важно","Why it matters"],["Модел, проверен с това, което е учил, изглежда отличен, защото го е запомнил. Само непознатите примери показват дали е разбрал.","A model tested on what it learned looks excellent, because it remembers it. Only examples it has not seen show whether it understood."]],
  ],
  "FT-003": [
    [["Какво учи","What it teaches"],["Кое точно учи моделът: отговорите, а не въпросите.","What exactly the model learns: the answers, not the questions."]],
    [["Как работи","How it works"],["Всяко парче от текста получава етикет. Частите на асистента се броят при обучението, а останалите се маркират като „не учи това“, но моделът пак ги чете като контекст.","Every piece of the text gets a label. The assistant's parts count in the training, and the rest are marked “don't learn this”, but the model still reads them as context."]],
    [["Защо е важно","Why it matters"],["Без тази маска моделът се учи и да пише въпроси като потребител. Библиотеките го правят сами, но при странен резултат това е едно от първите места за проверка.","Without this mask the model also learns to write questions like a user. Libraries do it for you, but when the result is strange, this is one of the first places to check."]],
  ],
  "FT-004": [
    [["Какво учи","What it teaches"],["Следене на дълга работа с периодично питане (polling).","Following long work by asking from time to time (polling)."]],
    [["Как работи","How it works"],["Работата върви при доставчика с часове. Кодът пита за състоянието, изчаква и пита пак, докато стигне до „готово“ или „провал“.","The work runs at the provider for hours. The code asks for the state, waits and asks again until it reaches “done” or “failed”."]],
    [["Защо е важно","Why it matters"],["Същият подход се ползва за групови заявки, видео и обработка на файлове. Паузата е важна: без нея удряш лимита, а в реална система има и крайно време.","The same approach is used for batch requests, video and file processing. The pause matters: without it you hit the limit, and a real system also has a final time limit."]],
  ],
  "WORK-001": [
    [["Какво учи","What it teaches"],["Поправка на RAG, който намира грешния откъс.","Fixing a RAG that finds the wrong passage."]],
    [["Как работи","How it works"],["Проблемът не е в модела, а в парчетата: правилото е разрязано или смесено с друго. Когато всяка част на документа стане отделно парче, търсенето намира точното изречение.","The problem is not in the model but in the chunks: the rule is cut or mixed with another one. When every part of the document becomes its own chunk, the search finds the exact sentence."]],
    [["Защо е важно","Why it matters"],["При грешен отговор първо погледни какво е получил моделът. Повечето „халюцинации“ в RAG са всъщност лошо търсене и смяната на модела не помага.","When an answer is wrong, first look at what the model received. Most “hallucinations” in RAG are really a bad search, and changing the model doesn't help."]],
  ],
  "WORK-002": [
    [["Какво учи","What it teaches"],["Нова способност за агент, който променя данни.","A new ability for an agent that changes data."]],
    [["Как работи","How it works"],["Действието е отбелязано като опасно, за да иска потвърждение. Правилата кой и кога може да отказва поръчка се проверяват в кода, а отказът обяснява причината.","The action is marked as dangerous, so it asks for confirmation. The rules about who can cancel an order and when are checked in the code, and a refusal explains why."]],
    [["Защо е важно","Why it matters"],["Това е типична задача за AI engineer в първите седмици: не нов агент, а безопасно добавяне към съществуващ, по стила на кода в него.","This is a typical task for an AI engineer in the first weeks: not a new agent, but a safe addition to an existing one, in the style of its code."]],
  ],
  "WORK-003": [
    [["Какво учи","What it teaches"],["Намаляване на сметката чрез по-къса история.","Lowering the bill with a shorter history."]],
    [["Как работи","How it works"],["При всяко съобщение се праща целият разговор, затова цената расте с всеки ред. Ако пращаш само последните съобщения, разходът спира да расте.","With every message the whole conversation is sent, so the price grows with every line. If you send only the last messages, the cost stops growing."]],
    [["Защо е важно","Why it matters"],["Двойна сметка без повече клиенти почти винаги значи по-дълъг вход. Преди поправка се измерва, а после се проверява дали отговорите не са станали по-лоши.","A double bill without more customers almost always means a longer input. You measure before the fix, and afterwards check that the answers have not become worse."]],
  ],
  "WORK-004": [
    [["Какво учи","What it teaches"],["Устойчиво четене на отговора на модела.","Reading the model's answer in a robust way."]],
    [["Как работи","How it works"],["Моделът казва правилното нещо, но с главна буква, точка или дума отпред. Четенето изчиства тези разлики, а непознатото пак отива в „друго“.","The model says the right thing, but with a capital letter, a dot or a word in front. The reading cleans up these differences, and anything unknown still goes to “other”."]],
    [["Защо е важно","Why it matters"],["Преди да сменяш промпта или модела, виж дали отговорът не е бил верен, а кодът да го е изхвърлил. Набор с примери доказва поправката с число.","Before you change the prompt or the model, see if the answer was right and the code threw it away. A set of examples proves the fix with a number."]],
  ],
  "WORK-005": [
    [["Какво учи","What it teaches"],["Реакция при претоварен доставчик.","Reacting to an overloaded provider."]],
    [["Как работи","How it works"],["Временната грешка се разпознава и се пробва пак с растящо изчакване. Ако и това не помогне, заявката отива веднъж към резервен модел.","A temporary error is recognised and tried again with a growing wait. If that doesn't help either, the request goes once to a backup model."]],
    [["Защо е важно","Why it matters"],["Инцидентите често идват от грешка, която никой не е включил в списъка на временните. Добрата поправка включва и тест, за да не се повтори.","Incidents often come from an error nobody put in the list of temporary ones. A good fix includes a test too, so it doesn't happen again."]],
  ],
  "WORK-006": [
    [["Какво учи","What it teaches"],["Поправка на изтичане на чужди данни.","Fixing a leak of other people's data."]],
    [["Как работи","How it works"],["Всеки инструмент търси само сред поръчките на влезлия клиент, взет от сесията, а не от думите на модела. Чужда поръчка изглежда точно като несъществуваща.","Every tool searches only among the orders of the logged-in customer, taken from the session and not from the model's words. Another person's order looks exactly like one that doesn't exist."]],
    [["Защо е важно","Why it matters"],["Това е най-сериозният вид бъг в агент. Не се поправя с изречение в промпта, а с проверка в кода на всички инструменти, не само на този от сигнала.","This is the most serious kind of bug in an agent. It is not fixed with a sentence in the prompt but with a check in the code of all the tools, not only the reported one."]],
  ],
  "WORK-007": [
    [["Какво учи","What it teaches"],["Избор на модел по изисквания, с писмено решение.","Choosing a model by requirements, with a written decision."]],
    [["Как работи","How it works"],["Първо се махат моделите, които не са достатъчно точни или бързи. От останалите се взима най-евтиният, а при равна цена по-точният. Причините се записват накратко.","First the models that are not accurate or fast enough are removed. From the rest the cheapest is taken, and at the same price the more accurate one. The reasons are written down briefly."]],
    [["Защо е важно","Why it matters"],["„Най-добрият“ модел често е излишно скъп. Записаното решение пести спора след половин година, когато някой попита защо е избран точно този.","The “best” model is often needlessly expensive. A written decision saves the argument half a year later, when somebody asks why this one was chosen."]],
  ],
  "BACKEND-024": [
    [["Какво учи","What it teaches"],["Цял бекенд за AI чат, сглобен от познатите части.","A whole backend for an AI chat, built from the parts you know."]],
    [["Как работи","How it works"],["Входът, собствеността на разговорите, историята, моделът и грешките работят заедно. Всяка заявка минава през едни и същи проверки, преди да стигне до модела.","Login, ownership of conversations, history, the model and errors work together. Every request goes through the same checks before it reaches the model."]],
    [["Защо е важно","Why it matters"],["Отделните части са лесни, а бъговете са там, където се срещат. Точно такъв проект се показва и обсъжда на интервю.","The separate parts are easy, and the bugs are where they meet. Exactly this kind of project is shown and discussed in an interview."]],
  ],
  "BACKEND-025": [
    [["Какво учи","What it teaches"],["Цяла RAG система зад вход: от качването до отговора с източници.","A whole RAG system behind a login: from the upload to an answer with sources."]],
    [["Как работи","How it works"],["Документът се приема, реже се, превръща се във вектори и се пази със собственика си. Въпросът търси само в документите на човека и моделът отговаря по намереното.","The document is accepted, cut, turned into vectors and kept with its owner. A question searches only in the person's documents, and the model answers from what was found."]],
    [["Защо е важно","Why it matters"],["Това е най-търсеното AI приложение във фирмите. Който може да обясни всяка стъпка и защо правата се проверяват навсякъде, има силен отговор за интервю.","This is the AI app companies want most. Being able to explain every step, and why the rights are checked everywhere, is a strong answer in an interview."]],
  ],
  "INT-001": [
    [["Какво учи","What it teaches"],["Свързване „много към много“ в паметта.","Joining “many to many” in memory."]],
    [["Как работи","How it works"],["Трети списък свързва другите два. Правиш бърз справочник по номер и минаваш връзките веднъж, вместо да търсиш в целия списък за всяка.","A third list connects the other two. You make a quick lookup by id and go through the links once instead of searching the whole list for each one."]],
    [["Защо е важно","Why it matters"],["Това е най-честият вид задача на практическо интервю. Очакват да споменеш и хората без нито една връзка, и колко бавно би било при много данни.","This is the most common kind of task in a practical interview. They expect you to mention the people without any links too, and how slow it would be with a lot of data."]],
  ],
  "INT-002": [
    [["Какво учи","What it teaches"],["Избор на най-добрата стойност сред много свързани.","Choosing the best value among many related ones."]],
    [["Как работи","How it works"],["За всеки клиент се намират всичките му отстъпки и се взима само най-голямата. Липсата на отстъпка е нормален случай с пълна цена.","For every customer you find all their discounts and take only the biggest. Having no discount is a normal case with the full price."]],
    [["Защо е важно","Why it matters"],["Задачата проверява дали четеш условието внимателно: отстъпките не се събират. Преди да пишеш, попитай на глас за случаите по края.","The task checks if you read the requirement carefully: discounts are not added up. Before you write, ask about the edge cases out loud."]],
  ],
  "INT-003": [
    [["Какво учи","What it teaches"],["Броене и подреждане по честота.","Counting and ordering by frequency."]],
    [["Как работи","How it works"],["Думите се изравняват, броят се в справочник и се подреждат от най-честата. При равенство има ясно второ правило: по-ранната е първа.","The texts are made equal in form, counted in a lookup and ordered from the most frequent. For a tie there is a clear second rule: the earlier one is first."]],
    [["Защо е важно","Why it matters"],["Така се вижда какво питат хората най-много и кои отговори си струва да се запазят. На интервю равенствата са мястото, където повечето решения се чупят.","This shows what people ask most and which answers are worth saving. In an interview, ties are the place where most solutions break."]],
  ],
  "INT-004": [
    [["Какво учи","What it teaches"],["Сливане на застъпващи се интервали.","Merging overlapping intervals."]],
    [["Как работи","How it works"],["Подреждаш ги по начало и вървиш наред. Ако следващият започва, преди текущият да е свършил, го разширяваш, иначе започваш нов.","You order them by start and go one by one. If the next one starts before the current one ends, you extend it; otherwise you start a new one."]],
    [["Защо е важно","Why it matters"],["Ползва се в календари, резервации и сливане на съседни парчета текст в RAG. Идеята „първо подреди“ решава много задачи на интервю.","It is used in calendars, bookings and joining neighbouring pieces of text in RAG. The idea “sort first” solves many interview tasks."]],
  ],
  "INT-005": [
    [["Какво учи","What it teaches"],["Кеш с ограничен размер, който забравя най-отдавна ползваното (LRU).","A cache of limited size that forgets what was used longest ago (LRU)."]],
    [["Как работи","How it works"],["Записите се пазят по ред на ползване. Всяко четене и писане премества записа най-отпред във времето, а при препълване отпада най-старият.","The records are kept in order of use. Every read and write makes the record the most recent, and when the cache is full, the oldest one drops out."]],
    [["Защо е важно","Why it matters"],["Без лимит кешът расте, докато паметта свърши. Това е една от най-известните задачи на интервю, защото показва дали избираш правилната структура.","Without a limit the cache grows until the memory runs out. It is one of the best-known interview tasks, because it shows whether you choose the right structure."]],
  ],
  "INT-006": [
    [["Какво учи","What it teaches"],["Ограничена паралелност, този път като задача за интервю.","Limited parallel work, this time as an interview task."]],
    [["Как работи","How it works"],["Няколко работници взимат задачи от един общ списък. Щом някой свърши, взима следващата, а резултатът отива на мястото на задачата си.","A few workers take jobs from one common list. When one is done, it takes the next, and the result goes to the place of its job."]],
    [["Защо е важно","Why it matters"],["Честата грешка е да се работи на групи: цялата група чака най-бавния. Да обясниш тази разлика на глас е половината от добрия отговор.","The common mistake is to work in groups: the whole group waits for the slowest one. Explaining this difference out loud is half of a good answer."]],
  ],
  "INT-007": [
    [["Какво учи","What it teaches"],["Подреждане по зависимости (топологично сортиране).","Ordering by dependencies (topological sort)."]],
    [["Как работи","How it works"],["Взимаш стъпка, на която нищо не ѝ липсва, отбелязваш я като готова и търсиш следващата. Ако остават стъпки, но нито една не може да започне, те се чакат в кръг.","You take a step that is missing nothing, mark it as done and look for the next one. If steps are left but none can start, they are waiting for each other in a circle."]],
    [["Защо е важно","Why it matters"],["Така работят планът на агент, инсталирането на пакети и сглобяването на проекти. Засичането на кръг пази от безкрайно чакане.","This is how an agent's plan, package installation and project builds work. Detecting a circle protects from waiting forever."]],
  ],
  "INT-008": [
    [["Какво учи","What it teaches"],["Поправяне на чужд код под напрежение.","Fixing somebody else's code under pressure."]],
    [["Как работи","How it works"],["Четеш кода, пускаш тестовете и оправяш по един бъг наведнъж, като проверяваш след всеки. Типични бъгове са „някоя“ вместо „всяка“, забравени главни букви и обърнат ред.","You read the code, run the tests and fix one bug at a time, checking after each. Typical bugs are \"some\" instead of \"every\", forgotten upper case and a reversed order."]],
    [["Защо е важно","Why it matters"],["Все повече интервюта са такива, защото истинската работа е повече четене, отколкото писане. Гледат как разсъждаваш, а не само дали стигаш докрай.","More and more interviews are like this, because real work is more reading than writing. They look at how you reason, not only whether you finish."]],
  ],
  "INT-009": [
    [["Какво учи","What it teaches"],["Цяло интервю: задача на части, с време и на глас.","A whole interview: a task in parts, timed and out loud."]],
    [["Как работи","How it works"],["Правилата идват едно след друго: цена, повторени записи, безплатно количество. Първо работи най-простото, после се добавя следващото, без да се чупи старото.","The rules come one after another: price, repeated records, a free amount. First the simplest part works, then the next is added without breaking the old one."]],
    [["Защо е важно","Why it matters"],["Това е умален вариант на истинска система за таксуване. Работещо решение на две части е по-добро от недовършено на три.","This is a small version of a real billing system. A working solution of two parts is better than an unfinished one of three."]],
  ],
  "PROJECT-00": [
    [["Какво учи","What it teaches"],["Влизане в готов проект и проследяване на една заявка през него.","Getting into an existing project and following one request through it."]],
    [["Как работи","How it works"],["Вместо да четеш всичко, хващаш едно действие и вървиш по него: екран, сървър, база и обратно. Следващите части се правят по същия образец.","Instead of reading everything, you take one action and follow it: screen, server, database and back. The next parts are made in the same shape."]],
    [["Защо е важно","Why it matters"],["Така започва и първият ден на нова работа: пускаш проекта и намираш откъде минават нещата.","This is also how the first day at a new job starts: you run the project and find where things go through."]],
  ],
  "PROJECT-01": [
    [["Какво учи","What it teaches"],["Как едно приложение знае кой си, без да помни паролата ти.","How an app knows who you are without remembering your password."]],
    [["Как работи","How it works"],["Пази се само отпечатък на паролата, от който тя не може да се възстанови. След входа браузърът получава случаен номер и го праща с всяка заявка.","Only a fingerprint of the password is kept, and the password can't be made from it. After the login the browser gets a random number and sends it with every request."]],
    [["Защо е важно","Why it matters"],["Ако базата изтече, паролите на хората не изтичат с нея.","If the database leaks, the people's passwords don't leak with it."]],
  ],
  "PROJECT-02": [
    [["Какво учи","What it teaches"],["Разликата между „кой си“ и „какво можеш да видиш“.","The difference between \"who you are\" and \"what you may see\"."]],
    [["Как работи","How it works"],["Сървърът добавя собственика към всяко търсене в базата. Екранът само показва каквото е получил и не решава нищо.","The server adds the owner to every search in the database. The screen only shows what it got and decides nothing."]],
    [["Защо е важно","Why it matters"],["Чуждите данни на екрана са сред най-честите и най-скъпите грешки в истинските приложения.","Somebody else's data on the screen is among the most common and most expensive bugs in real apps."]],
  ],
  "PROJECT-03": [
    [["Какво учи","What it teaches"],["Разговор с памет, която е в базата, а не в модела.","A conversation with a memory that is in the database, not in the model."]],
    [["Как работи","How it works"],["Моделът не помни нищо, затова всеки път получава всичко отначало. Въпросът и отговорът се записват заедно и само при успех.","The model remembers nothing, so every time it gets everything from the start. The question and the answer are saved together and only on success."]],
    [["Защо е важно","Why it matters"],["Така една грешка на модела не оставя счупен разговор, който чупи и следващите въпроси.","So a mistake of the model doesn't leave a broken conversation that also breaks the next questions."]],
  ],
  "PROJECT-04": [
    [["Какво учи","What it teaches"],["Екран, който казва какво се случва във всеки момент.","A screen that says what is happening at every moment."]],
    [["Как работи","How it works"],["Екранът има няколко състояния: зарежда, празно, чака, грешка, готово. Всяко се рисува нарочно, не се появява случайно.","The screen has several states: loading, empty, waiting, error, ready. Each one is drawn on purpose, not by accident."]],
    [["Защо е важно","Why it matters"],["Моделът е бавен и понякога пада. Хората остават, когато приложението им казва какво става.","The model is slow and sometimes fails. People stay when the app tells them what is going on."]],
  ],
  "PROJECT-05": [
    [["Какво учи","What it teaches"],["Дълъг отговор, който се вижда още от първата дума.","A long answer that is visible from the first word."]],
    [["Как работи","How it works"],["Връзката остава отворена и текстът пътува на парчета. Когато човек се откаже, прекъсването стига чак до модела.","The connection stays open and the text travels in pieces. When the person gives up, the stop reaches the model itself."]],
    [["Защо е важно","Why it matters"],["Чакането се усеща по-кратко, а спреният отговор не продължава да харчи пари.","The wait feels shorter, and a stopped answer doesn't go on spending money."]],
  ],
  "PROJECT-06": [
    [["Какво учи","What it teaches"],["Работа с истински модел: цена, чакане и отговори, които не можеш да предвидиш.","Working with a real model: cost, waiting and answers you can't predict."]],
    [["Как работи","How it works"],["Останалата част от приложението не знае кой отговаря, затова смяната е на едно място. Разходът се записва с всеки отговор и се спира, преди да стане голям.","The rest of the app doesn't know who answers, so the change is in one place. The cost is saved with every answer and is stopped before it gets big."]],
    [["Защо е важно","Why it matters"],["Без лимит един човек или един бъг може да ти изпразни сметката за една нощ.","Without a limit one person or one bug can empty your account in one night."]],
  ],
  "PROJECT-07": [
    [["Какво учи","What it teaches"],["Подготовката на документите, преди да може да се пита за тях.","Preparing the documents before anybody can ask about them."]],
    [["Как работи","How it works"],["Документът се дели на малки части с цял смисъл. Частите и документът живеят и умират заедно.","The document is split into small parts, each with a whole meaning. The parts and the document live and die together."]],
    [["Защо е важно","Why it matters"],["Ако парчетата са лоши, никой модел не може да отговори добре. Повечето слаби отговори започват оттук.","If the chunks are bad, no model can answer well. Most weak answers start here."]],
  ],
  "PROJECT-08": [
    [["Какво учи","What it teaches"],["Търсене, което намира отговора, дори думите да са други.","A search that finds the answer even when the words are different."]],
    [["Как работи","How it works"],["Смисълът на текста става списък от числа, а близките по смисъл текстове имат близки числа. Собственикът е част от самото търсене.","The meaning of the text becomes a list of numbers, and texts close in meaning have close numbers. The owner is a part of the search itself."]],
    [["Защо е важно","Why it matters"],["Хората питат със свои думи. Търсене само по дума би пропуснало половината отговори.","People ask in their own words. A search by word only would miss half of the answers."]],
  ],
  "PROJECT-09": [
    [["Какво учи","What it teaches"],["Отговор, който може да се провери.","An answer that can be checked."]],
    [["Как работи","How it works"],["Моделът получава номерирани откъси и посочва номера им. Приложението проверява, че номерът съществува, и показва откъса.","The model gets numbered passages and points to their numbers. The app checks that the number exists and shows the passage."]],
    [["Защо е важно","Why it matters"],["Уверен, но измислен отговор е по-лош от „не знам“. Източникът дава на човека начин да провери.","A confident but made-up answer is worse than \"I don't know\". The source gives the person a way to check."]],
  ],
  "PROJECT-10": [
    [["Какво учи","What it teaches"],["Агент, който върши работа, без да може да направи беля.","An agent that does work and can't do harm."]],
    [["Как работи","How it works"],["Моделът само предлага. Кодът знае кой е влязъл, проверява правата и пази опасните действия, докато човек ги одобри.","The model only suggests. The code knows who is logged in, checks the rights and keeps the dangerous actions until a person approves them."]],
    [["Защо е важно","Why it matters"],["Обявите търсят агенти, а фирмите се страхуват точно от това: какво ще стане, ако моделът сгреши.","The postings look for agents, and companies are afraid of exactly this: what happens when the model is wrong."]],
  ],
  "PROJECT-11": [
    [["Какво учи","What it teaches"],["Как се доказва, че едно AI приложение е станало по-добро.","How to prove that an AI app got better."]],
    [["Как работи","How it works"],["Едни и същи въпроси се пускат преди и след промяната. Сравняват се числата, не впечатлението.","The same questions run before and after the change. The numbers are compared, not the impression."]],
    [["Защо е важно","Why it matters"],["На интервю ще питат „откъде знаеш, че работи“. Числото преди и след е най-добрият отговор.","In an interview they will ask \"how do you know it works\". The number before and after is the best answer."]],
  ],
  "PROJECT-12": [
    [["Какво учи","What it teaches"],["Пътят от твоя компютър до истински потребители.","The way from your computer to real users."]],
    [["Как работи","How it works"],["Същият код тръгва на чужда машина с други настройки. Ключовете са в настройките ѝ, а логът казва какво се е случило.","The same code starts on another machine with other settings. The keys are in its settings, and the log says what happened."]],
    [["Защо е важно","Why it matters"],["Проект, който може да се отвори, тежи много повече от проект, за който само се разказва.","A project that can be opened weighs much more than one that is only talked about."]],
  ],
  "PROJECT-13": [
    [["Какво учи","What it teaches"],["Да обясниш работата си кратко и честно.","Explaining your work briefly and honestly."]],
    [["Как работи","How it works"],["Първо какво прави и за кого, после как, накрая защо така и какво липсва.","First what it does and for whom, then how, and at the end why so and what is missing."]],
    [["Защо е важно","Why it matters"],["Често това е първото, а понякога и единственото, което човекът от фирмата ще погледне.","This is often the first, and sometimes the only, thing the person from the company looks at."]],
  ],
  "JOB-006": [
    [["Какво учи","What it teaches"],["CV, подредено за новата роля.","A CV ordered for the new role."]],
    [["Как работи","How it works"],["Най-важното за позицията е отгоре: ролята, проектът с линк и число, после досегашният опит, разказан през полезното за нея.","What matters most for the position is on top: the role, the project with a link and a number, then your past experience told through what is useful for it."]],
    [["Защо е важно","Why it matters"],["Първият преглед трае секунди. Всичко вътре трябва да е вярно, защото за всеки ред могат да те питат подробно.","The first look takes seconds. Everything in it has to be true, because they can ask you about every line in detail."]],
  ],
  "JOB-007": [
    [["Какво учи","What it teaches"],["Един и същ образ навсякъде, където те търсят.","The same picture everywhere they look for you."]],
    [["Как работи","How it works"],["Заглавието, описанието и закаченият проект съвпадат с тези в CV-то. Най-добрата работа се вижда първа.","The title, the description and the pinned project match those in the CV. The best work is seen first."]],
    [["Защо е важно","Why it matters"],["Хората, които наемат, търсят по ключови думи и сравняват профилите. Разминаванията будят съмнение.","Recruiters search by keywords and compare the profiles. Differences raise doubt."]],
  ],
  "JOB-008": [
    [["Какво учи","What it teaches"],["Кратко представяне за една минута.","A short introduction in one minute."]],
    [["Как работи","How it works"],["Кой си, какво си правил, какво направи в AI и какво търсиш. Записът показва къде се запъваш, а повторението го оправя.","Who you are, what you have done, what you made in AI and what you are looking for. The recording shows where you get stuck, and repeating fixes it."]],
    [["Защо е важно","Why it matters"],["Почти всяко интервю започва с този въпрос. Добрият отговор насочва следващите въпроси към нещата, които знаеш най-добре.","Almost every interview starts with this question. A good answer steers the next questions to what you know best."]],
  ],
  "JOB-009": [
    [["Какво учи","What it teaches"],["Разказване на проект: проблем, решение, труден избор, резултат.","Telling a project: problem, solution, hard choice, result."]],
    [["Как работи","How it works"],["Започваш от това за кого е проектът, а не от технологиите. После показваш един избор с причините му и едно число накрая.","You start with who the project is for, not with the technologies. Then you show one choice with its reasons and a number at the end."]],
    [["Защо е важно","Why it matters"],["Трудният избор доказва, че проектът е твой и че мислиш. „Какво би направил различно“ проверява дали виждаш слабостите му.","The hard choice proves that the project is yours and that you think. “What would you do differently” checks if you see its weaknesses."]],
  ],
  "JOB-010": [
    [["Какво учи","What it teaches"],["Истории от работата за въпросите за поведение.","Stories from work for the behavioural questions."]],
    [["Как работи","How it works"],["Всяка история има положение, задача, какво направи ти и какво излезе. Една и съща история отговаря на няколко различни въпроса.","Every story has a situation, a task, what you did and how it ended. The same story answers several different questions."]],
    [["Защо е важно","Why it matters"],["Без подготовка хората говорят общо и дълго. Конкретната грешка с извод от нея се приема по-добре от „нямам грешки“.","Without preparation people talk in general and at length. A concrete mistake with a lesson is received better than “I make no mistakes”."]],
  ],
  "JOB-011": [
    [["Какво учи","What it teaches"],["Проектиране на чат върху фирмени документи.","Designing a chat over company documents."]],
    [["Как работи","How it works"],["Минаваш от въпросите за изискванията до обработката, търсенето и отговора. Правата се пазят с всяко парче и се прилагат още при търсенето.","You go from questions about the requirements to processing, search and the answer. The rights are kept with every chunk and applied during the search itself."]],
    [["Защо е важно","Why it matters"],["Това е най-честият въпрос за системен дизайн при AI роли. Който сам повдигне темата за правата и остарелите документи, показва опит.","This is the most common system design question for AI roles. Raising the topic of rights and outdated documents yourself shows experience."]],
  ],
  "JOB-012": [
    [["Какво учи","What it teaches"],["Проектиране на агент, който борави с пари.","Designing an agent that handles money."]],
    [["Как работи","How it works"],["Моделът само предлага връщането. Кодът проверява правилата и лимита, човек одобрява големите суми, а уникален номер пази едно и също връщане да не стане два пъти.","The model only suggests the refund. The code checks the rules and the limit, a person approves the big amounts, and a unique number keeps the same refund from happening twice."]],
    [["Защо е важно","Why it matters"],["Въпросът проверява дали мислиш за провалите: прекъсната връзка, повторен опит, измамен модел. Щастливият случай е лесната част.","The question checks if you think about failures: a dropped connection, a second try, a tricked model. The happy case is the easy part."]],
  ],
  "JOB-013": [
    [["Какво учи","What it teaches"],["Проектиране на търсене с обикновени думи в магазин.","Designing a shop search with plain words."]],
    [["Как работи","How it works"],["Моделът превръща изречението в условия като цена, цвят и вид. Обикновената база филтрира точно по тях, а търсенето по смисъл помага само за неясната част.","The model turns the sentence into conditions like price, colour and type. The ordinary database filters exactly by them, and search by meaning helps only with the vague part."]],
    [["Защо е важно","Why it matters"],["Силният отговор казва къде AI не трябва. „Под 100 лева“ е филтър, а ако го оставиш на модела, понякога ще сгреши.","A strong answer says where AI is not needed. “Under 100 leva” is a filter, and if you leave it to the model, it will sometimes be wrong."]],
  ],
  "JOB-014": [
    [["Какво учи","What it teaches"],["Пробно интервю на английски.","A mock interview in English."]],
    [["Как работи","How it works"],["Отговаряш на глас или писмено на истински въпроси, получаваш бележки и избираш две неща за поправяне до следващия път.","You answer real questions out loud or in writing, get notes and choose two things to fix before the next time."]],
    [["Защо е важно","Why it matters"],["Да знаеш нещо и да го обясниш на чужд език под напрежение са различни умения. Второто се учи само с повторение.","Knowing something and explaining it in a foreign language under pressure are different skills. The second is learned only by repeating."]],
  ],
  "JOB-015": [
    [["Какво учи","What it teaches"],["Четене на пазара: какво наистина се търси.","Reading the market: what is really wanted."]],
    [["Как работи","How it works"],["От десет обяви се вижда кои умения се повтарят и кои са случайни. По тях се нареждат и ученето, и CV-то.","Ten postings show which skills repeat and which are random. They set the order of both the learning and the CV."]],
    [["Защо е важно","Why it matters"],["Списъкът с изисквания обикновено описва мечтан кандидат. Повтарящото се е важното, останалото не е причина да не кандидатстваш.","The list of requirements usually describes a dream candidate. What repeats is what matters; the rest is no reason not to apply."]],
  ],
  "JOB-016": [
    [["Какво учи","What it teaches"],["Кандидатстване като процес, а не като изпит.","Applying as a process, not as an exam."]],
    [["Как работи","How it works"],["Пращаш няколко кандидатури, записваш трудните въпроси и подобряваш слабите места преди следващите.","You send a few applications, write down the hard questions and improve the weak spots before the next ones."]],
    [["Защо е важно","Why it matters"],["Първите интервюта почти винаги са за упражнение. Който чака да е напълно готов, започва да се учи от тях месеци по-късно.","The first interviews are almost always practice. Waiting to be completely ready means starting to learn from them months later."]],
  ],
  "LC-001": [
    [["Какво учи","What it teaches"],["Верига: резултатът от една част е вход за следващата.","A chain: the result of one part is the input of the next."]],
    [["Как работи","How it works"],["Шаблонът прави съобщенията, моделът отговаря, а последната част вади само текста. Всяка част има един и същ вход и изход, затова лесно се сменя.","The template makes the messages, the model answers, and the last part takes only the text. Every part has the same kind of input and output, so it is easy to swap."]],
    [["Защо е важно","Why it matters"],["LangChain се среща често в обяви и съществуващи проекти. Веригата е удобна за прости потоци, а за една заявка често е излишна.","LangChain appears often in job postings and existing projects. A chain is handy for simple flows, and for a single request it is often unnecessary."]],
  ],
  "LC-002": [
    [["Какво учи","What it teaches"],["Собствен търсач на документи с общ интерфейс.","Your own document finder with a common interface."]],
    [["Как работи","How it works"],["Рамката знае само как да поиска документи, а ти решаваш как се намират: по думи, по смисъл или от външна система.","The framework only knows how to ask for documents, and you decide how they are found: by words, by meaning or from an outside system."]],
    [["Защо е важно","Why it matters"],["Останалата част от приложението не се променя, когато смениш търсенето. Във фирми данните често са в стара система без готова връзка.","The rest of the app doesn't change when you change the search. In companies the data is often in an old system with no ready connector."]],
  ],
  "LC-005": [
    [["Какво учи","What it teaches"],["Граф: работата се описва като стъпки и връзки между тях.","A graph: the work is described as steps and the links between them."]],
    [["Как работи","How it works"],["Всички стъпки делят едно общо състояние. Всяка го чете, връща само това, което променя, и връзките казват коя е следващата.","All the steps share one state. Each one reads it, returns only what it changes, and the links say which one is next."]],
    [["Защо е важно","Why it matters"],["Сложният агент става видим и проверим стъпка по стъпка. За две стъпки обикновеният код е достатъчен, а графът се отплаща при разклонения, цикли и чакане.","A complex agent becomes visible and can be checked step by step. For two steps ordinary code is enough; a graph pays off with branches, loops and waiting."]],
  ],
  "LC-008": [
    [["Какво учи","What it teaches"],["Състояние, което се натрупва, вместо да се презаписва.","A state that adds up instead of being overwritten."]],
    [["Как работи","How it works"],["По подразбиране новата стойност изтрива старата. За списъци се задава правило за сливане: новото се добавя след старото.","By default the new value erases the old one. For lists you set a merging rule: the new part is added after the old one."]],
    [["Защо е важно","Why it matters"],["Така се пазят съобщенията в разговор и дневникът на агента. Забравеното правило е честа причина агентът „да забравя“ всичко освен последната стъпка.","This is how the messages of a conversation and the agent's log are kept. A forgotten rule is a common reason for an agent to “forget” everything except the last step."]],
  ],
  "LC-009": [
    [["Какво учи","What it teaches"],["Паралелни стъпки в граф.","Parallel steps in a graph."]],
    [["Как работи","How it works"],["Две независими стъпки тръгват заедно, а следващата чака и двете. Общото време е колкото по-бавната, а не сборът им.","Two independent steps start together, and the next one waits for both. The total time is that of the slower one, not the sum."]],
    [["Защо е важно","Why it matters"],["Извикванията на модели и услуги са бавни, затова това е най-лесното ускорение. Паралелно вървят само стъпки, които не зависят една от друга.","Calls to models and services are slow, so this is the easiest speed-up. Only steps that don't depend on each other run in parallel."]],
  ],
  "LC-006": [
    [["Какво учи","What it teaches"],["Условно разклонение: състоянието решава накъде продължава работата.","A conditional branch: the state decides where the work goes next."]],
    [["Как работи","How it works"],["След една стъпка просто правило гледа данните и избира следващата. Малките суми вървят сами, големите отиват при човек.","After a step a simple rule looks at the data and chooses the next one. Small amounts go on their own, big ones go to a person."]],
    [["Защо е важно","Why it matters"],["Правилото е обикновен код и може да се тества без модел. Така рисковите решения не зависят от настроението на модела.","The rule is ordinary code and can be tested without a model. So risky decisions don't depend on the model's mood."]],
  ],
  "LC-007": [
    [["Какво учи","What it teaches"],["Пауза в граф, докато човек отговори.","A pause in a graph until a person answers."]],
    [["Как работи","How it works"],["Графът записва състоянието си и спира. След отговора стъпката започва отначало и получава отговора, затова действия с последствия не се слагат преди паузата.","The graph saves its state and stops. After the answer the step starts from its beginning and receives the answer, so actions with consequences are not put before the pause."]],
    [["Защо е важно","Why it matters"],["Човекът може да отговори след дни и сървърът да е рестартиран междувременно. Без запазено състояние работата се губи.","The person can answer days later, and the server may have restarted in the meantime. Without saved state the work is lost."]],
  ],
  "LC-003": [
    [["Какво учи","What it teaches"],["Цикъл в граф: повтаряш, докато резултатът стане добър.","A loop in a graph: you repeat until the result is good."]],
    [["Как работи","How it works"],["След стъпката се проверява условие. Ако не е изпълнено, пътят се връща към същата стъпка, иначе работата свършва.","After the step a condition is checked. If it is not met, the path goes back to the same step; otherwise the work ends."]],
    [["Защо е важно","Why it matters"],["Така агентът подобрява текст или вика инструменти, докато приключи. Винаги трябва да има сигурен край, иначе цикълът харчи без резултат.","This is how an agent improves a text or calls tools until it is done. There must always be a sure end, or the loop spends without a result."]],
  ],
  "LC-004": [
    [["Какво учи","What it teaches"],["Памет за всеки разговор поотделно.","Memory for each conversation separately."]],
    [["Как работи","How it works"],["След всяка стъпка състоянието се записва под номера на разговора. При ново съобщение графът зарежда точно този разговор и добавя към него.","After every step the state is saved under the conversation's number. On a new message the graph loads exactly this conversation and adds to it."]],
    [["Защо е важно","Why it matters"],["Без отделни номера хората биха виждали чужди разговори. Паметта в самата програма изчезва при рестарт, затова в реален продукт се пази в база.","Without separate numbers people would see each other's conversations. Memory inside the program disappears on a restart, so a real product keeps it in a database."]],
  ],
  "DOCKER-001": [
    [["Какво учи","What it teaches"],["Приложението върви от готов пакет, а не от твоя компютър.","The app runs from a ready package, not from your computer."]],
    [["Как работи","How it works"],["Пакетът се прави веднъж и не се променя. От него се пускат колкото трябва работещи копия, а настройките и тайните идват отвън.","The package is made once and doesn't change. As many running copies as needed start from it, and the settings and secrets come from outside."]],
    [["Защо е важно","Why it matters"],["Един и същ пакет минава през тестовете и отива при хората. Така няма „при мен работи“.","The same package goes through the tests and to the people. So there is no “it works on my computer”."]],
  ],
  "DOCKER-002": [
    [["Какво учи","What it teaches"],["Няколко програми, описани и пуснати като едно цяло.","Several programs, described and started as one."]],
    [["Как работи","How it works"],["Един файл казва кои програми трябват, как се намират една друга по име и коя коя чака.","One file says which programs are needed, how they find each other by name and which one waits for which."]],
    [["Защо е важно","Why it matters"],["Нов човек в екипа пуска проекта за минути, вместо цял ден да инсталира бази и версии. И това е първото, което някой ще пробва от твоето портфолио.","A new person on the team starts the project in minutes instead of installing databases and versions all day. It is also the first thing someone will try from your portfolio."]],
  ],
  "DOCKER-003": [
    [["Какво учи","What it teaches"],["Разделяне на програмата от данните ѝ.","Keeping the program apart from its data."]],
    [["Как работи","How it works"],["Работещото копие може да се махне и смени по всяко време, а данните стоят на отделно място и се закачат за новото.","The running copy can be removed and replaced at any time, while the data stays in a separate place and is attached to the new one."]],
    [["Защо е важно","Why it matters"],["Нова версия означава ново копие. Ако данните са вътре в него, всяко обновяване ги изтрива.","A new version means a new copy. If the data is inside it, every update deletes it."]],
  ],
  "BACKEND-031": [
    [["Какво учи","What it teaches"],["Да четеш таблица от базата през ORM в истински endpoint.","Reading a table from the database through an ORM in a real endpoint."]],
    [["Как работи","How it works"],["Описваш какво искаш като обект: чии редове, в какъв ред, кои колони. Библиотеката прави заявката, а базата връща само това. Празен списък и липсващ потребител са различни отговори, а непознат адрес също получава ясна грешка.","You describe what you want as an object: whose rows, in what order, which columns. The library makes the query, and the database returns only that. An empty list and a missing user are different answers, and an unknown address gets a clear error too."]],
    [["Защо е важно","Why it matters"],["Списък „само моите, най-новите отгоре“ има почти във всяко приложение. Забравен собственик в условието показва чужди данни.","A list of “only mine, the newest on top” is in almost every app. A forgotten owner in the condition shows other people's data."]],
  ],
  "BACKEND-036": [
    [["Какво учи","What it teaches"],["Да четеш данни от две свързани таблици с една заявка.","Reading data from two connected tables with one query."]],
    [["Как работи","How it works"],["Всеки ред от втората таблица пази id-то на реда, към който принадлежи. По него базата намира и брои свързаните редове, без да ги праща на сървъра.","Every row of the second table keeps the id of the row it belongs to. By it the database finds and counts the connected rows, without sending them to the server."]],
    [["Защо е важно","Why it matters"],["Брой коментари, поръчки или непрочетени съобщения стои до почти всеки списък. Ако теглиш всичко само за да го преброиш, екранът става бавен.","A number of comments, orders or unread messages stands next to almost every list. If you load everything only to count it, the screen gets slow."]],
  ],
  "BACKEND-032": [
    [["Какво учи","What it teaches"],["Правило, което пази базата, а не само кодът.","A rule kept by the database, not only by the code."]],
    [["Как работи","How it works"],["Две заявки в един момент могат и двете да видят, че нещо е свободно. Базата обаче записва само едната и отказва другата, а сървърът превежда отказа в ясен отговор.","Two requests at one moment can both see that something is free. The database, though, saves only one and refuses the other, and the server turns the refusal into a clear answer."]],
    [["Защо е важно","Why it matters"],["Двойни профили, двойни поръчки и двойни плащания идват точно оттук и се появяват чак при много потребители.","Double accounts, double orders and double payments come from exactly this, and show up only with many users."]],
  ],
  "BACKEND-033": [
    [["Какво учи","What it teaches"],["Няколко промени в базата, които стават заедно или никак.","Several changes in the database that happen together or not at all."]],
    [["Как работи","How it works"],["Базата пази промените като временни, докато мине и последната. Ако някоя се провали, връща всичко както е било.","The database keeps the changes as temporary until the last one works. If one fails, it puts everything back as it was."]],
    [["Защо е важно","Why it matters"],["Ползваш го винаги, когато половината работа е по-лоша от никаква: превод на пари, поръчка и наличност, въпрос и отговор в чат. Това е и чест въпрос на интервю.","You use it whenever half the work is worse than none: a money transfer, an order and the stock, a question and an answer in a chat. It is also a common interview question."]],
  ],
  "BACKEND-034": [
    [["Какво учи","What it teaches"],["Да зареждаш дълъг списък на части.","Loading a long list in parts."]],
    [["Как работи","How it works"],["Клиентът помни последното, което е видял, и иска следващите след него. Сървърът казва и дали има още.","The client remembers the last thing it saw and asks for the next ones after it. The server also says if there is more."]],
    [["Защо е важно","Why it matters"],["Така работят чатовете и безкрайният скрол. Остава бързо при милиони редове и нищо не се губи, когато данните се менят.","This is how chats and infinite scroll work. It stays fast with millions of rows, and nothing gets lost when the data changes."]],
  ],
  "BACKEND-035": [
    [["Какво учи","What it teaches"],["Да триеш безопасно: само своето и заедно със свързаното.","Deleting safely: only your own, and together with what is connected."]],
    [["Как работи","How it works"],["Собственикът е част от самото условие, затова чуждото просто не се намира. Свързаните редове ги чисти базата по правило, описано веднъж.","The owner is part of the condition itself, so someone else's record is simply not found. The database cleans the connected rows by a rule described once."]],
    [["Защо е важно","Why it matters"],["Триене по чуждо id е една от най-честите дупки в сигурността, а забравените редове остават в базата с години.","Deleting by someone else's id is one of the most common security holes, and forgotten rows stay in the database for years."]],
  ],
  "CICD-001": [
    [["Какво учи","What it teaches"],["Автоматична проверка на всяка промяна.","An automatic check of every change."]],
    [["Как работи","How it works"],["При всеки push нова, празна машина сваля кода, инсталира точните версии на библиотеките и пуска проверките.","On every push a new, empty machine gets the code, installs the exact versions of the libraries and runs the checks."]],
    [["Защо е важно","Why it matters"],["Грешката се вижда след минути, а не от клиент. Празната машина хваща и това, което работи само на твоя компютър.","The error is seen in minutes, not by a customer. The empty machine also catches what works only on your computer."]],
  ],
  "CICD-002": [
    [["Какво учи","What it teaches"],["Проверка, която не може да се прескочи.","A check that can't be skipped."]],
    [["Как работи","How it works"],["Всяка програма казва с число дали е свършила добре. Щом една стъпка се провали, промяната не може да влезе в главния клон.","Every program says with a number whether it ended well. When one step fails, the change can't enter the main branch."]],
    [["Защо е важно","Why it matters"],["Предупреждение, което може да се подмине, рано или късно се подминава. Правилото пази целия екип, и когато се бърза.","A warning that can be ignored is sooner or later ignored. The rule protects the whole team, also when people are in a hurry."]],
  ],
  "CICD-003": [
    [["Какво учи","What it teaches"],["Автоматично пускане само на проверен код.","Automatic release of checked code only."]],
    [["Как работи","How it works"],["Пускането чака проверките. Ако те не минат, онлайн остава старата версия. Тайните стоят отделно от кода.","The release waits for the checks. If they fail, the old version stays online. The secrets are kept apart from the code."]],
    [["Защо е важно","Why it matters"],["Пускането става малко, често и без ръчни стъпки, които се забравят. Така и връщането назад е лесно.","Releases become small, frequent and without manual steps that get forgotten. This also makes going back easy."]],
  ],
  "LANGFUSE-001": [
    [["Какво учи","What it teaches"],["Наблюдение на AI приложение отвътре.","Watching an AI app from the inside."]],
    [["Как работи","How it works"],["Библиотеката за модела съобщава за всяка стъпка в общ формат, а отделен инструмент събира съобщенията и ги показва на екран.","The model library reports every step in a common format, and a separate tool collects the reports and shows them on a screen."]],
    [["Защо е важно","Why it matters"],["Лош отговор не изглежда като грешка в обикновен лог. Без записан вход и изход можеш само да гадаеш какво е станало.","A bad answer doesn't look like an error in a normal log. Without the saved input and output you can only guess what happened."]],
  ],
  "LANGFUSE-002": [
    [["Какво учи","What it teaches"],["Подобряване по измерване, а не по усещане.","Improving by measuring, not by feeling."]],
    [["Как работи","How it works"],["Гледаш най-бавните и най-скъпите случаи, намираш стъпката, която тежи, сменяш едно нещо и мериш пак.","You look at the slowest and the most expensive cases, find the step that weighs the most, change one thing and measure again."]],
    [["Защо е важно","Why it matters"],["Обикновено една стъпка носи почти цялото време или цена. Без числа лесно се оправя грешното място.","Usually one step brings almost all of the time or cost. Without numbers it is easy to fix the wrong place."]],
  ],
  "LANGFUSE-003": [
    [["Какво учи","What it teaches"],["Проследяване на цял разговор и пазене на личните данни.","Following a whole chat and protecting personal data."]],
    [["Как работи","How it works"],["Всички въпроси от един разговор носят един и същ номер и се виждат подред. Личните данни се махат, преди записът да тръгне.","All the questions of one chat carry the same number and are shown in order. Personal data is removed before the record leaves."]],
    [["Защо е важно","Why it matters"],["Проблемът често е започнал няколко съобщения по-рано. А записите са копие на това, което хората пишат, и се пазят на чужд сървър.","The problem often started a few messages earlier. And the records are a copy of what people write, kept on someone else's server."]],
  ],
};
