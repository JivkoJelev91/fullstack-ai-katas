# Какво търсят обявите за AI engineer

Обновява се с всяка нова обява. Повтаряща се обява (същият текст на друг сайт или през агенция) не се брои втори път. Обява, която е само общ текст, тежи по-малко.

Последно обновено: 2026-12-07 · **10 обяви**

## Обявите

| # | Позиция | Фирма | Езици | Бележка |
| --- | --- | --- | --- | --- |
| 1 | Full-Stack AI Engineer (Mid/Senior) | Lexis Solutions | TypeScript, Vue/React, Koa | PDF → структурирани данни |
| 2 | Senior Engineer, AI Systems | Tryzens (София) | Python или TypeScript | evals, сигурност. Същата обява и през агенция: не се брои |
| 3 | AI Agent Engineer | ID Robots (Пловдив) | TypeScript и Python | собствен agent loop, MCP сървър |
| 4 | AI Engineer (агенти, US екип) | неизвестна | Python, Java или TypeScript | MCP сървъри, RAG. Пусната и на втори сайт |
| 5 | Software AI & Data Engineer | TechPods (за UK proptech) | Python, TypeScript, SQL | извличане от документи, човек проверява. Пусната и на втори сайт |
| 6 | Mid/Senior AI Engineer | Eurobank (София) | React/TS отпред, Python FastAPI отзад | общ текст, тежи по-малко |
| 7 | AI Engineer | неизвестна (София) | само Python | OpenTelemetry, evals, guardrails |
| 8 | AI Automation Engineer | FIRST (София) | JS/TS и/или Python | чатботове, автоматизация |
| 9 | AI Solution Engineer | Playtech (София) | не е посочен | агенти, MCP, evals, прототипи |
| 10 | AI Engineer | Juma (remote) | целият стек TypeScript (Next.js) | всъщност full-stack, LangChain, Zod |

## Какво се търси

| Умение | Обяви | Къде е в плана |
| --- | --- | --- |
| Агенти: tool calling, agent loop | 8/10 | етап „Агенти“ |
| TypeScript + Node | 8/10 (в 1 само за frontend) | целият план |
| Python | 7/10 (в 5 от тях „или TypeScript“) | няма, засега не трябва |
| Structured output + валидация (Zod) | 6/10 | BASIC-004, SDK-002, AI-006 |
| MCP | 5/10 (задължителен в 2) | етап „MCP“ |
| Evals | 5/10 | етап „Evals“ |
| Fallback, повторен опит, timeout | 4/10 | AI-005, BASIC-019, AI-002 |
| RAG, embeddings, векторна база | 4/10 | етап „RAG“ |
| Tracing / observability | 4/10 | BACKEND-021, AIOPS-002, AIOPS-006 |
| Docker | 4/10 | BACKEND-023 |
| React / Vue / Next | 4/10 | JOB-001 |
| Human-in-the-loop | 3/10 | BACKEND-020, LC-007, AI-006 |
| Сигурност: prompt injection, изолация | 3/10 | AIOPS-001, BACKEND-009, BASIC-010 |
| Много агенти, рутер | 3/10 | AGENT-004, LC-006 |
| Маршрутизиране между модели, цена | 3/10 | BASIC-002, AIOPS-005 |
| PostgreSQL | 3/10 | етап „База данни“ |
| Чатбот / асистент | 2/10 | BACKEND-012, Capstone 1 |
| Документ → структурирани данни | 2/10 | SDK-002, AI-006 |
| LangChain | 2/10 | етап „LangGraph“ |
| Облак: AWS, GCP, Azure OpenAI | 4/10, винаги „желано“ | JOB-004 |
| Fine-tuning | 0/10 | етапът е по желание |

## Два вида работа

- **AI продуктов инженер** (обяви 1, 5, 10): документ или чат → structured output → валидация → човек проверява. Повече full-stack.
- **Инженер на агенти** (обяви 2, 3, 4, 7): agent loop, tools, MCP, RAG, evals, tracing. Без frontend.

## Изводи

1. Планът покрива ядрото: агенти, tools, MCP, structured output, RAG, evals, fallback.
2. Добавени на 2026-12-07: AI-006 (човек проверява полетата), AGENT-004 (рутер), AIOPS-006 (trace с OpenTelemetry). Fine-tuning стана по желание. Capstone 2 стана задължителен.
3. Крайният проект: AI асистент за документи (JOB-017). Две обяви искат да разкажеш свой проект с агенти: архитектура, компромиси, какво се е счупило.
4. Python: 8 от 10 обяви приемат TypeScript. Python отваря още 2 (обяви 6 и 7), затова е добра следваща стъпка след плана.
5. Повечето обяви искат „production опит с LLM“. Планът не може да го даде. Най-близкото е проект с истински модел, пуснат онлайн, с evals и числа.
