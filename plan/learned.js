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
};
