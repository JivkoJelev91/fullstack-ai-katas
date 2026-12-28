# theory-matches-stage-tasks

> Plan theory and videos for a stage cover exactly that stage's tasks; videos are practical, on the exact topic, one per part (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Each stage's theory in plan/theory.js covers exactly the tasks of that stage in plan/stages.js: every task has a part, no part without a task (extra fundamentals go to interview qa), no topic from a later stage (e.g. AI SDK only in the sdk stage). Videos: one per theory part, hands-on with code, short, exactly on the topic of the part (the year does not matter: user, 2026-12-23; a video on the exact topic beats a newer or more viewed one on a nearby topic); each note names the part and the task IDs. Check the length and what the video covers before adding. Code in a video is TypeScript/JavaScript (Node), never Python; a no-code explainer is fine. Only well-made videos from known channels: tens of thousands of views or more, clear English (2026-12-18: the user rejected a 363-view video with poor English, and one with Python). Code in a video is TypeScript/JavaScript (Node), never Python; a no-code explainer is fine. Only well-made videos from known channels: tens of thousands of views or more, clear English (2026-12-18: the user rejected a 363-view video with poor English, and one with Python).

**Why:** the user found general "how LLMs work" videos (Karpathy 211 min, 3Blue1Brown) useless and boring, and objected when an AI SDK video sat in the stage before AI SDK. They want videos like "how to use useEffect in React": one concrete thing they do in the tasks.

Each theory part has its own "I have read this part" checkbox (done.part-<stage>-<slug>); all parts read = done.theory-<stage>.

Each theory part has its own "I have read this part" checkbox (done.part-<stage>-<slug>); all parts read = done.theory-<stage>.

**How to apply:** when adding or changing a stage, task or video, check the stage's tasks against its theory parts and videos. Related: [[task-quality-bar]], [[tasks-teach-without-help]].

**Заглавия (2026-12-21):** ако концепцията има известно име, то е в скоби в заглавието на частта, на двата езика („Последната дума е твоя (human-in-the-loop)“), за да се знае какво е научено. При преименуване старото английско заглавие остава в `id` на частта, иначе отметката „прочетено“ се губи.

**Въпроси (2026-12-21):** разделът „Въпроси“ има 1–3 въпроса с по 3 отговора за всяка част от теорията (`plan/questions.js`, верният е винаги първи във файла, страницата ги разбърква). Нова или променена част → и нейният въпрос: изпитва самата теория (какво е, защо го има, каква е разликата), а не ситуация от конкретна задача (решение на потребителя, 2026-12-21); отговорът се намира в текста на частта, грешните отговори са правдоподобни. Верният отговор се пази в `done.q-<етап>-<hash на английския въпрос>`, затова промяна на английския текст маха отметката.

**Ясни въпроси (2026-12-23, потребителят два пъти каза, че отговорите са объркващи):** къс въпрос за едно нещо и отговори от няколко думи. Верният е казан с думите от теорията, за да се разпознае веднага. Грешните са ясно различни неща, а не същото изречение с разменена дума и не полуверни. „Какво прави…?“ е по-добре от „Защо … а не …?“. Не се удължават отговори, за да се изравни дължината. Верният отговор не се казва в чата, освен ако потребителят не го поиска.

**Термините се обясняват на място (2026-12-23):** в теорията, въпросите и обясненията под тях всеки термин или код се казва с прости думи там, където се появи: не „429“, а „статус 429 Too Many Requests (твърде много заявки)“; не „jitter добавя случайност“, а какво се случва без него, с числа. Без съкратени мисли като „лимитът е средата“. Обяснението под въпроса има кратък пример.

**Примери с код (2026-12-26):** където теорията показва пример, показва и пример с код (решение на потребителя). Кодът е в `plan/examples.js`: ключ = `id` на частта (или английското ѝ заглавие), `say` = едно-две изречения какво показва, на двата езика, `code` = кратка TypeScript програма с OUTPUT в коментари (`// → ...`). Появява се под текста като „Пример с код“. Нова част → и нейният пример. Без код остават само частите за говорене на интервю, представяне на проекта и „Да сглобиш всичко“; `streaming` „A timeout“ и `sdk` „One function, many models“ имат кода си в `code`.
- Кодът е с **друга ситуация** от задачите на частта и показва само градивното парче, не решението (виж [[tasks-teach-without-help]]). Провери го срещу подсказките в `plan/hints.js`.
- Всеки пример се проверява с `tsc` и се пуска, преди да се публикува; OUTPUT-ът в коментара е истинският.
- При преименуване на част ключът в `examples.js` трябва да остане равен на нейното `id`.
- Кодът в теорията е оцветен като в редактор (потребителят, 2026-12-26): `plan/highlight.js`, цветовете са `.tok-*` в `plan/index.html`. Примерите са TypeScript по подразбиране; за друго се пише `lang: "sh"` или `"sql"`. Блок `code` в `theory.js` се оцветява само с `lang` (истински код); схемите остават без него.

**Речник (2026-12-26):** разделът „Речник“ (`plan/glossary.js`) е за целия план, не за един етап: всяка дума с едно изречение (`say`) и един пример (`ex`), на двата езика, с прости думи. `see` сочи частта от теорията, която обяснява думата; без `see` думата е само в речника. Думи, които стига само да се знаят за интервю, влизат тук, без задача. Нова част от теорията с нов термин → ред в речника или `see` към нея.

**Малко гледания (решение на потребителя, 2026-12-26):** ако темата е важна и няма гледано клипче за нея, слага се и клипче с малко гледания, вместо частта да остане без клипче. Другите изисквания остават: кратко, точно по темата, ясен английски, без Python. Преди да се добави, се чете текстът му (transcript). Първи такива: reranking (RAG-007) и subagents (AGENT-007).

**Без едночасови клипчета (потребителят, 2026-12-28):** „нали се разбрахме да няма такива клипове по 1 час“. Махнати са всички от 56 минути нагоре (SQL, големия проект, две в интервю) и са сменени с по 5–13 минути. Преди да се добави клипче, гледай `minutes`: по-добре част без клипче, отколкото с дълго.

**Подраздел по желание (потребителят, 2026-12-28):** част с `group: [bg, en]` и `extra: true` в `theory.js` стои под свое заглавие накрая на етапа и не влиза в напредъка (нито въпросите ѝ). Така е „Express с Prisma“ в `backend`. Частите за интервю в него (JOIN, индекс, N+1, SQL injection) нямат задача: това е изрично желание на потребителя и изключение от „всяка част има задача“.
