# Какво търсят обявите за AI engineer

Обновява се с всяка нова обява. Повтаряща се обява (същият текст на друг сайт или през агенция) не се брои втори път. Обява, която е само общ текст, тежи по-малко.

Последно обновено: 2026-12-28 · **13 обяви**

## Обявите

| # | Позиция | Фирма | Езици | Бележка |
| --- | --- | --- | --- | --- |
| 1 | Full-Stack AI Engineer (Mid/Senior) | Lexis Solutions | TypeScript, Vue/React, Koa | PDF → структурирани данни |
| 2 | Senior Engineer, AI Systems | Tryzens (София) | Python или TypeScript | evals, сигурност. |
| 3 | AI Agent Engineer | ID Robots (Пловдив) | TypeScript и Python | собствен agent loop, MCP сървър |
| 4 | AI Engineer (агенти, US екип) | неизвестна | Python, Java или TypeScript | MCP сървъри, RAG. |
| 5 | Software AI & Data Engineer | TechPods (за UK proptech) | Python, TypeScript, SQL | извличане от документи, човек проверява. |
| 6 | Mid/Senior AI Engineer | Eurobank (София) | React/TS отпред, Python FastAPI отзад | общ текст, тежи по-малко |
| 7 | AI Engineer | неизвестна (София) | само Python | OpenTelemetry, evals, guardrails |
| 8 | AI Automation Engineer | FIRST (София) | JS/TS и/или Python | чатботове, автоматизация |
| 9 | AI Solution Engineer | Playtech (София) | не е посочен | агенти, MCP, evals, прототипи. |
| 10 | AI Engineer | Juma (remote) | целият стек TypeScript (Next.js) | всъщност full-stack, LangChain, Zod |
| 11 | Senior AI Developer | през агенция (дигитална агенция за eCommerce) | Python и/или TypeScript | агенти и LLM в production: evals, tracing, цена, fallback, prompt injection. Най-подробната обява досега |
| 12 | AI Full Stack Developer | HS Financial Technologies (финанси) | Python или TypeScript, Angular | full-stack с агенти, SQL и NoSQL, тестове, CI/CD, Docker, AWS, OAuth/JWT, MCP и A2A |
| 13 | AI Full Stack Developer | неизвестна | Python (предпочитан), TypeScript, Java, C# или Go | full-stack с RAG и агенти, векторни бази, AI инструменти за код, облак, Docker, CI/CD; 5+ години опит и диплома |

## Какво се търси

| Умение | Обяви | Къде е в плана |
| --- | --- | --- |
| Агенти: tool calling, agent loop | 11/13 | етап „Агенти“ |
| TypeScript + Node | 11/13 (в 1 само за frontend) | целият план |
| Python | 10/13 (в 8 от тях „или TypeScript“) | няма, засега не трябва |
| Облак: AWS, GCP, Azure OpenAI, Bedrock | 10/13, в изискванията на поне 3 (8, 9, 13) | JOB-004 |
| Structured output + валидация (Zod) | 7/13 | BASIC-004, SDK-002, AI-006 |
| MCP | 7/13 (задължителен в 2) | етап „MCP“ |
| Evals | 7/13 | етап „Evals“, WORK-004 |
| Tracing / observability | 7/13 | BACKEND-021, AIOPS-002, AIOPS-006, AIOPS-007; Langfuse е в „Допълнително“ |
| RAG, embeddings, векторна база | 6/13 | етап „RAG“, WORK-001 |
| Docker | 6/13 | BACKEND-023; Docker Compose е в „Допълнително“ (DOCKER-001…003), след курса |
| Frontend: React / Vue / Angular / Next | 6/13 | JOB-001 (React) |
| Fallback, повторен опит, timeout | 5/13 | AI-005, BASIC-019, AI-002, WORK-005 |
| Сигурност: prompt injection, изтичане на данни, опасни tools | 5/13 | AIOPS-001, BACKEND-009, BASIC-010, WORK-006 |
| PostgreSQL (и NoSQL) | 5/13 (Prisma е в 10) | етап „Express с Prisma“: BACKEND-031…036 |
| Тестове, CI/CD | 5/13 изрично (7, 8, 9, 12, 13) | всяка задача има тестове; CI/CD е в „Допълнително“ (CICD-001…003), след курса |
| Human-in-the-loop | 4/13 | BACKEND-020, LC-007, AI-006, WORK-002 |
| Маршрутизиране между модели, цена | 4/13 | BASIC-002, AIOPS-005, SDK-007, WORK-003, WORK-007 |
| Много агенти, рутер | 4/13 | AGENT-004, LC-006 |
| Чатбот / асистент | 2/13 | BACKEND-012, Capstone 1 |
| Документ → структурирани данни | 2/13 | SDK-002, AI-006 |
| LangChain | 2/13 | етап „LangGraph“ |
| AI инструменти за код (Claude Code, Cursor, Copilot) | 2/13 (1, 13) | няма задача: ползваш Claude Code, пиши го в CV-то |
| Auth: OAuth, JWT | 1/13 | BACKEND-008, BACKEND-037 (JWT) |
| Опашки, idempotency, дълга работа | 1/13, „желано“ | BACKEND-019, BACKEND-038, AIOPS-003, етап „LangGraph“ |
| Hybrid search, reranking | 1/13, „желано“ | RAG-003 (hybrid search), RAG-007 (reranking) |
| Агент към агент: A2A, ACP | 1/13, „желано“ | няма |
| Кога LLM не е правилното решение | 1/13 | FT-001, WORK-007 |
| Infrastructure as code (например Terraform) | 1/13 | няма |
| Fine-tuning | 1/13, „желано“ (обява 11 изрично казва „не обучаваме модели“) | етап „Fine-tuning“: в бързия път само FT-001 |

## Два вида работа

- **AI продуктов инженер** (обяви 1, 5, 10, 12, 13): документ или чат → structured output → валидация → човек проверява. Повече full-stack.
- **Инженер на агенти** (обяви 2, 3, 4, 7, 11): agent loop, tools, MCP, RAG, evals, tracing. Без frontend.
- **AI solution инженер** (обява 9): прототипи с клиенти и бизнеса, после до production. Иска добър английски и продуктово мислене.

## С какво да започнеш

Подредено по това колко обяви го искат. Първите шест стигат за повечето интервюта:

1. **Агенти и tool calling** (11/13): agent loop, инструменти, одобрение от човек.
2. **Structured output и Zod** (7/13): моделът връща JSON, кодът го проверява.
3. **MCP** (7/13): поне един твой MCP сървър.
4. **Evals** (7/13): тестов списък, число преди и след промяна.
5. **Tracing и цена** (7/13): виждаш какво е направил агентът и колко е струвало.
6. **RAG и fallback** (6/13 и 5/13): отговори от документи и оцеляване при грешка на доставчика.

После: Docker и облак (желано почти навсякъде), сигурност (prompt injection), база данни. Последни: LangChain, много агенти, fine-tuning.

## Изводи

1. Планът покрива ядрото: агенти, tools, MCP, structured output, RAG, evals, fallback.
2. Добавени на 2026-12-07: AI-006 (човек проверява полетата), AGENT-004 (рутер), AIOPS-006 (trace с OpenTelemetry). Capstone 2 стана задължителен. На 2026-12-18 планът мина на бърз път до март 2027: задължително е само това, което обявите искат често. От Fine-tuning остава FT-001, LangGraph е по желание.
3. Крайният проект: AI асистент за документи (JOB-017). Две обяви искат да разкажеш свой проект с агенти: архитектура, компромиси, какво се е счупило. Етапът „Истинска работа“ (WORK-001…007) дава точно такива истории.
4. Python: 11 от 13 обяви приемат TypeScript. Python отваря още 2 (обяви 6 и 7), затова е добра следваща стъпка след плана.
5. Повечето обяви искат „production опит с LLM“. Обява 11 иска система, ползвана от хора **извън екипа**. Планът не може да го даде с фалшив модел. Най-близкото е проект с истински модел, пуснат онлайн, с evals и числа, и поне няколко истински потребители.
6. Обяви 9, 11, 12 и 13 искат 4–5+ години опит като програмист. Годините ти във frontend се броят: в CV-то ги пишеш като опит в софтуерно инженерство, а AI частта я показваш с проекта.
7. Нови, но само в по една обява и „желано“: hybrid search и reranking, A2A/ACP, опашки и idempotency. Още не са причина за нова задача. Ако се появят в още 2 обяви, правим задача. Изключение: reranking (RAG-007) и subagents (AGENT-007) са добавени по желание на потребителя на 2026-12-26, като задачи „по желание“.
8. Обява 13 потвърждава плана. CI/CD се оказа в 5 обяви: при проверка на старите текстове (2026-12-28) излезе, че го искат и 7, 8 и 9. Стои в „Допълнително“ (CICD-001…003). Infrastructure as code, Neo4j и event-driven архитектура са само в обява 13 и не са причина за задача.
