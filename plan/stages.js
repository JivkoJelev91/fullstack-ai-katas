// The order of learning. "extra": true = optional task. A task with "how" is a step without tests. Task ids are the keys of the saved progress, so never change them.
window.STAGES = [
  { id: "backend", name: "Backend основи", goal: "Правиш надежден endpoint с вход и проверки", tasks: [
    {"id":"EXPRESS-001","title":"Create a Task","level":"1","file":"src/express/task1/task1.md","test":"npm run test:express:1"},
    {"id":"EXPRESS-002","title":"Read Tasks","level":"1","file":"src/express/task2/task2.md","test":"npm run test:express:2"},
    {"id":"EXPRESS-003","title":"Update a Task","level":"1","file":"src/express/task3/task3.md","test":"npm run test:express:3"},
    {"id":"EXPRESS-004","title":"Delete a Task","level":"1","file":"src/express/task4/task4.md","test":"npm run test:express:4"},
    {"id":"EXPRESS-005","title":"Filter Products","level":"1","file":"src/express/task5/task5.md","test":"npm run test:express:5"},
    {"id":"EXPRESS-006","title":"Search Products","level":"1","file":"src/express/task6/task6.md","test":"npm run test:express:6"},
    {"id":"EXPRESS-007","title":"Sort Products","level":"1","file":"src/express/task7/task7.md","test":"npm run test:express:7"},
    {"id":"EXPRESS-008","title":"Paginate Products","level":"1","file":"src/express/task8/task8.md","test":"npm run test:express:8"},
    {"id":"EXPRESS-009","title":"Products from an Async Catalog","level":"1","file":"src/express/task9/task9.md","test":"npm run test:express:9"},
    {"id":"EXPRESS-010","title":"Login with a Bearer Token","level":"1","file":"src/express/task10/task10.md","test":"npm run test:express:10"},
    {"id":"EXPRESS-011","title":"Create and List My Notes","level":"1","file":"src/express/task11/task11.md","test":"npm run test:express:11"},
    {"id":"EXPRESS-012","title":"Who Can See a Note","level":"1","file":"src/express/task12/task12.md","test":"npm run test:express:12"},
    {"id":"EXPRESS-013","title":"Edit and Delete Notes","level":"2","file":"src/express/task13/task13.md","test":"npm run test:express:13"},
    {"id":"EXPRESS-014","title":"Admin Stats","level":"1","file":"src/express/task14/task14.md","test":"npm run test:express:14"},
    {"id":"BACKEND-001","title":"Validation Middleware","level":"1","file":"src/backend/task1/task1.md","test":"npm run test:backend:1"},
    {"id":"BACKEND-002","title":"Centralized Error Handling","level":"1","file":"src/backend/task2/task2.md","test":"npm run test:backend:2"},
    {"id":"BACKEND-007","title":"Authentication Middleware","level":"1","file":"src/backend/task7/task7.md","test":"npm run test:backend:7"},
    {"id":"BACKEND-009","title":"User Isolation","level":"1","file":"src/backend/task9/task9.md","test":"npm run test:backend:9"}
  ] },
  { id: "llm", name: "Разговор с модел", goal: "Пращаш съобщения, смяташ цената и получаваш чист JSON", tasks: [
    {"id":"BASIC-001","title":"Build the Messages","level":"1","file":"src/ai-basics/task1/task1.md","test":"npm run test:basics:1"},
    {"id":"BASIC-002","title":"Cost by Model","level":"1","file":"src/ai-basics/task2/task2.md","test":"npm run test:basics:2"},
    {"id":"BASIC-003","title":"Fit the History","level":"1","file":"src/ai-basics/task3/task3.md","test":"npm run test:basics:3"},
    {"id":"BASIC-004","title":"Read JSON from the Model","level":"1","file":"src/ai-basics/task4/task4.md","test":"npm run test:basics:4"},
    {"id":"BASIC-005","title":"Ask Again","level":"1","file":"src/ai-basics/task5/task5.md","test":"npm run test:basics:5"},
    {"id":"BACKEND-012","title":"Chat Endpoint","level":"2","file":"src/backend/task12/task12.md","test":"npm run test:backend:12"},
    {"id":"AI-001","title":"Support Ticket Triage with an LLM","level":"1–2","file":"src/ai/task1/task1.md","test":"npm run test:ai:1"},
    {"id":"AI-003","title":"Multi-Provider Adapters with Images","level":"2","file":"src/ai/task3/task3.md","test":"npm run test:ai:3","extra":true}
  ] },
  { id: "streaming", name: "Streaming и грешки", goal: "Показваш отговора на парчета и оцеляваш, когато моделът падне", tasks: [
    {"id":"BASIC-006","title":"Collect a Stream","level":"1","file":"src/ai-basics/task6/task6.md","test":"npm run test:basics:6"},
    {"id":"BACKEND-013","title":"Streaming Replies over SSE","level":"2","file":"src/backend/task13/task13.md","test":"npm run test:backend:13"},
    {"id":"BACKEND-014","title":"Usage and Budget Tracking","level":"2","file":"src/backend/task14/task14.md","test":"npm run test:backend:14"},
    {"id":"AI-002","title":"Resilient LLM Client: Timeouts, Retries, Cancellation","level":"2–3","file":"src/ai/task2/task2.md","test":"npm run test:ai:2"},
    {"id":"AI-004","title":"Streaming LLM Responses: SSE Parsing and Relay","level":"2","file":"src/ai/task4/task4.md","test":"npm run test:ai:4","extra":true},
    {"id":"AI-005","title":"Model Router with Fallbacks, Rate Limits and Budgets","level":"3","file":"src/ai/task5/task5.md","test":"npm run test:ai:5","extra":true}
  ] },
  { id: "sdk", name: "AI SDK", goal: "Правиш същото с най-популярната TypeScript библиотека", tasks: [
    {"id":"SDK-001","title":"First Call with the AI SDK","level":"1","file":"src/ai-sdk/task1/task1.md","test":"npm run test:sdk:1"},
    {"id":"SDK-002","title":"Typed Output","level":"1","file":"src/ai-sdk/task2/task2.md","test":"npm run test:sdk:2"},
    {"id":"SDK-003","title":"An Agent with a Tool","level":"1","file":"src/ai-sdk/task3/task3.md","test":"npm run test:sdk:3"},
    {"id":"SDK-004","title":"Stream to the Browser","level":"1","file":"src/ai-sdk/task4/task4.md","test":"npm run test:sdk:4"}
  ] },
  { id: "sql", name: "База данни", goal: "Свързваш таблици и пазиш разговорите", tasks: [
    {"id":"BACKEND-003","title":"Database Migrations","level":"1–2","file":"src/backend/task3/task3.md","test":"npm run test:backend:3"},
    {"id":"BACKEND-004","title":"Conversation Repository","level":"1–2","file":"src/backend/task4/task4.md","test":"npm run test:backend:4"},
    {"id":"BACKEND-005","title":"Cursor Pagination","level":"2","file":"src/backend/task5/task5.md","test":"npm run test:backend:5"},
    {"id":"BACKEND-006","title":"Transactions","level":"2","file":"src/backend/task6/task6.md","test":"npm run test:backend:6"},
    {"id":"PRISMA-001","title":"Library Catalog Data Access Layer","level":"1","file":"src/postgresql-prisma/task1/task1.md","test":"npm run test:prisma:1","extra":true},
    {"id":"PRISMA-002","title":"Order Placement with Inventory","level":"2–3","file":"src/postgresql-prisma/task2/task2.md","test":"npm run test:prisma:2","extra":true}
  ] },
  { id: "rag", name: "RAG", goal: "Моделът отговаря от твоите документи, с цитати", tasks: [
    {"id":"BASIC-007","title":"Cosine Similarity","level":"1","file":"src/ai-basics/task7/task7.md","test":"npm run test:basics:7"},
    {"id":"BASIC-008","title":"Find the Best Documents","level":"1","file":"src/ai-basics/task8/task8.md","test":"npm run test:basics:8"},
    {"id":"BASIC-009","title":"Split a Text into Chunks","level":"1","file":"src/ai-basics/task9/task9.md","test":"npm run test:basics:9"},
    {"id":"BASIC-010","title":"Who Can Read What","level":"1","file":"src/ai-basics/task10/task10.md","test":"npm run test:basics:10"},
    {"id":"BASIC-011","title":"Answer from Sources","level":"1","file":"src/ai-basics/task11/task11.md","test":"npm run test:basics:11"},
    {"id":"BACKEND-015","title":"Document Upload","level":"1","file":"src/backend/task15/task15.md","test":"npm run test:backend:15"},
    {"id":"BACKEND-016","title":"Ingestion Pipeline","level":"2","file":"src/backend/task16/task16.md","test":"npm run test:backend:16"},
    {"id":"BACKEND-017","title":"Semantic Search","level":"2","file":"src/backend/task17/task17.md","test":"npm run test:backend:17"},
    {"id":"BACKEND-018","title":"Answers with Citations","level":"2","file":"src/backend/task18/task18.md","test":"npm run test:backend:18"},
    {"id":"RAG-003","title":"Hybrid Search with Reciprocal Rank Fusion and Reranking","level":"2–3","file":"src/rag/task3/task3.md","test":"npm run test:rag:3"},
    {"id":"RAG-001","title":"Structure-Aware Document Chunking","level":"1","file":"src/rag/task1/task1.md","test":"npm run test:rag:1","extra":true},
    {"id":"RAG-002","title":"Incremental Ingestion and Semantic Search with pgvector","level":"2","file":"src/rag/task2/task2.md","test":"npm run test:rag:2","extra":true},
    {"id":"RAG-004","title":"Qdrant Vector Store Adapter with Hybrid Queries","level":"2","file":"src/rag/task4/task4.md","test":"npm run test:rag:4","extra":true},
    {"id":"RAG-005","title":"Grounded Answers with Verified Citations","level":"2–3","file":"src/rag/task5/task5.md","test":"npm run test:rag:5","extra":true}
  ] },
  { id: "agents", name: "Агенти", goal: "Моделът ползва инструменти, а ти държиш контрола", tasks: [
    {"id":"BASIC-012","title":"Run a Tool","level":"1","file":"src/ai-basics/task12/task12.md","test":"npm run test:basics:12"},
    {"id":"BASIC-013","title":"The Agent Loop","level":"1","file":"src/ai-basics/task13/task13.md","test":"npm run test:basics:13"},
    {"id":"BASIC-014","title":"Summarize Old Messages","level":"1","file":"src/ai-basics/task14/task14.md","test":"npm run test:basics:14"},
    {"id":"AGENT-001","title":"Tool-Calling Agent Loop","level":"2","file":"src/agents/task1/task1.md","test":"npm run test:agents:1"},
    {"id":"AGENT-002","title":"Guarded Tool Execution: Permissions, Approvals, Audit","level":"2–3","file":"src/agents/task2/task2.md","test":"npm run test:agents:2"},
    {"id":"BACKEND-020","title":"Agent Runs with Human Approval","level":"2","file":"src/backend/task20/task20.md","test":"npm run test:backend:20"},
    {"id":"BACKEND-019","title":"Background Job Queue","level":"2","file":"src/backend/task19/task19.md","test":"npm run test:backend:19","extra":true},
    {"id":"AGENT-003","title":"Plan-and-Execute Agent with Replanning and Memory","level":"3","file":"src/agents/task3/task3.md","test":"npm run test:agents:3","extra":true}
  ] },
  { id: "mcp", name: "MCP", goal: "Правиш инструменти, които всяко AI приложение може да ползва", tasks: [
    {"id":"MCP-001","title":"A Server with One Tool","level":"1","file":"src/mcp/task1/task1.md","test":"npm run test:mcp:1"},
    {"id":"MCP-002","title":"A Tool That Can Fail","level":"1","file":"src/mcp/task2/task2.md","test":"npm run test:mcp:2"},
    {"id":"MCP-003","title":"An Agent That Uses MCP","level":"1","file":"src/mcp/task3/task3.md","test":"npm run test:mcp:3"}
  ] },
  { id: "langgraph", name: "LangGraph", goal: "Дълга работа, която спира, чака човек и продължава", tasks: [
    {"id":"LC-001","title":"Release Notes Chain with LCEL, Retries and Fallback","level":"1–2","file":"src/langchain/task1/task1.md","test":"npm run test:langchain:1"},
    {"id":"LC-003","title":"Ticket Workflow with LangGraph and Checkpointing","level":"2","file":"src/langchain/task3/task3.md","test":"npm run test:langchain:3"},
    {"id":"LC-004","title":"Refund Approval with Human-in-the-Loop (LangGraph)","level":"2–3","file":"src/langchain/task4/task4.md","test":"npm run test:langchain:4"},
    {"id":"LC-002","title":"Tenant Retriever and Conversational RAG Chain","level":"2","file":"src/langchain/task2/task2.md","test":"npm run test:langchain:2","extra":true}
  ] },
  { id: "evals", name: "Evals", goal: "Доказваш с числа, че промяната е по-добра", tasks: [
    {"id":"BASIC-015","title":"Score by Category","level":"1","file":"src/ai-basics/task15/task15.md","test":"npm run test:basics:15"},
    {"id":"BASIC-016","title":"What Got Worse","level":"1","file":"src/ai-basics/task16/task16.md","test":"npm run test:basics:16"},
    {"id":"BASIC-017","title":"A Model as a Judge","level":"1","file":"src/ai-basics/task17/task17.md","test":"npm run test:basics:17"},
    {"id":"BASIC-018","title":"Did the Search Find It","level":"1","file":"src/ai-basics/task18/task18.md","test":"npm run test:basics:18"},
    {"id":"AIOPS-004","title":"LLM Evaluation Suite with a CI Regression Gate","level":"2","file":"src/ai-production/task4/task4.md","test":"npm run test:aiops:4"},
    {"id":"RAG-006","title":"RAG Evaluation: Retrieval Metrics, Faithfulness, Regression Gate","level":"2–3","file":"src/rag/task6/task6.md","test":"npm run test:rag:6","extra":true}
  ] },
  { id: "production", name: "Сигурност и production", goal: "Пазиш данните, следиш цената и виждаш какво се обърква", tasks: [
    {"id":"BACKEND-011","title":"Rate Limiting","level":"1–2","file":"src/backend/task11/task11.md","test":"npm run test:backend:11"},
    {"id":"AIOPS-001","title":"LLM Security: PII Redaction and Prompt-Injection Defense","level":"2","file":"src/ai-production/task1/task1.md","test":"npm run test:aiops:1"},
    {"id":"AIOPS-002","title":"LLM Observability: OpenTelemetry Spans and Metrics","level":"2","file":"src/ai-production/task2/task2.md","test":"npm run test:aiops:2"},
    {"id":"AIOPS-003","title":"LLM Response Cache: Exact, Single-Flight and Semantic","level":"2–3","file":"src/ai-production/task3/task3.md","test":"npm run test:aiops:3"},
    {"id":"BACKEND-021","title":"Request IDs and Structured Logging","level":"1","file":"src/backend/task21/task21.md","test":"npm run test:backend:21"},
    {"id":"BACKEND-022","title":"Health Checks and Configuration","level":"1","file":"src/backend/task22/task22.md","test":"npm run test:backend:22"},
    {"id":"BACKEND-023","title":"Docker Image","level":"1","file":"src/backend/task23/task23.md","test":"npm run test:backend:23"},
    {"id":"BACKEND-008","title":"JSON Web Tokens (HS256)","level":"2","file":"src/backend/task8/task8.md","test":"npm run test:backend:8","extra":true},
    {"id":"BACKEND-010","title":"API Keys","level":"2","file":"src/backend/task10/task10.md","test":"npm run test:backend:10","extra":true},
    {"id":"AIOPS-005","title":"Canary and Shadow Rollout for a New Model","level":"3","file":"src/ai-production/task5/task5.md","test":"npm run test:aiops:5","extra":true}
  ] },
  { id: "project", name: "Големият проект", goal: "Събираш всичко в един AI backend", tasks: [
    {"id":"BACKEND-024","title":"Capstone 1: Chat API","level":"2","file":"src/backend/task24/task24.md","test":"npm run test:backend:24"},
    {"id":"BACKEND-025","title":"Capstone 2: Documents and Q&A","level":"2","file":"src/backend/task25/task25.md","test":"npm run test:backend:25"}
  ] },
  { id: "finetuning", name: "Fine-tuning", goal: "Знаеш кога има смисъл и как се подготвят данните", tasks: [
    {"id":"FT-001","title":"Prompting vs RAG vs Fine-Tuning: Decision and Cost Model","level":"1","file":"src/fine-tuning/task1/task1.md","test":"npm run test:ft:1"},
    {"id":"FT-002","title":"Fine-Tuning Dataset Preparation (JSONL)","level":"2","file":"src/fine-tuning/task2/task2.md","test":"npm run test:ft:2","extra":true},
    {"id":"FT-003","title":"Supervised Fine-Tuning Data: Label Masking, Packing, LoRA Config","level":"2","file":"src/fine-tuning/task3/task3.md","test":"npm run test:ft:3","extra":true},
    {"id":"FT-004","title":"Fine-Tuning Job Orchestration and Promotion Gate","level":"2–3","file":"src/fine-tuning/task4/task4.md","test":"npm run test:ft:4","extra":true}
  ] },
  { id: "interview", name: "Нова роля: интервю", goal: "Показваш какво можеш и минаваш интервю за AI engineer", tasks: [
    {"id":"INT-001","title":"Courses of Every Student","level":"1","file":"src/interview/task1/task1.md","test":"npm run test:interview:1"},
    {"id":"INT-002","title":"The Best Discount","level":"1","file":"src/interview/task2/task2.md","test":"npm run test:interview:2"},
    {"id":"INT-003","title":"Most Asked Questions","level":"1","file":"src/interview/task3/task3.md","test":"npm run test:interview:3"},
    {"id":"INT-004","title":"Busy Hours","level":"1","file":"src/interview/task4/task4.md","test":"npm run test:interview:4"},
    {"id":"INT-005","title":"A Cache with a Limit","level":"1","file":"src/interview/task5/task5.md","test":"npm run test:interview:5"},
    {"id":"INT-006","title":"Only Two at Once","level":"1","file":"src/interview/task6/task6.md","test":"npm run test:interview:6"},
    {"id":"INT-007","title":"The Plan of an Agent","level":"2","file":"src/interview/task7/task7.md","test":"npm run test:interview:7"},
    {"id":"INT-008","title":"Fix the Search","level":"1","file":"src/interview/task8/task8.md","test":"npm run test:interview:8"},
    {"id":"INT-009","title":"Mock Interview: The Model Bill","level":"2","file":"src/interview/task9/task9.md","test":"npm run test:interview:9"},
    {"id":"JOB-001","title":"Направи чат екран с React","group":"Покажи какво можеш","how":"Свържи го със сървъра от „Големият проект“. Текстът идва на парчета, има бутон „Спри“ и ясно съобщение при грешка."},
    {"id":"JOB-002","title":"Сложи истински модел","group":"Покажи какво можеш","how":"За задачите фалшивият стига, но проектът трябва да отговаря наистина. Ползвай малък модел с лимит за харчене или безплатен модел на твоя компютър (например с Ollama)."},
    {"id":"JOB-003","title":"Измери го с 20 въпроса","group":"Покажи какво можеш","how":"Запиши резултата преди и след едно подобрение. Това число ще го питат на интервюто.","example":"въпрос:  \"Колко дни отпуск имам?\"\nвярно:   \"25\"\n\nпреди: 13 от 20    след хибридно търсене: 17 от 20   (примерни числа)"},
    {"id":"JOB-004","title":"Пусни го онлайн","group":"Покажи какво можеш","how":"Всеки да може да го пробва за 1 минута. Сложи лимит на въпросите, за да не ти изхарчат парите за модела."},
    {"id":"JOB-005","title":"Напиши README на английски","group":"Покажи какво можеш","how":"Една страница, която отговаря на въпросите, преди да ги зададат.","example":"What it does      1 sentence + a screenshot\nHow it works      a small picture: React → API → Postgres → model\nMy choices        3 choices and why\nEvals             the score before and after\nWhat is missing   be honest"},
    {"id":"JOB-006","title":"Пренапиши CV-то си","group":"Покажи какво можеш","how":"Отгоре е новата роля, после проектът, после frontend опитът. Пиши само верни неща.","example":"AI Engineer (TypeScript), [N] years in frontend\n\nDocument chat: React, Express, Postgres. Answers with citations.\nEvals: [before] → [after]. Live: [link]"},
    {"id":"JOB-007","title":"Обнови LinkedIn и GitHub","group":"Покажи какво можеш","how":"Същото заглавие като в CV-то. Проектът да е закачен най-горе и в двете."},
    {"id":"JOB-008","title":"Разкажи за себе си за 1 минута","group":"Упражни се на глас, на английски","how":"Шаблонът е в теорията. Запиши се с телефона, чуй се и повтори 3 пъти."},
    {"id":"JOB-009","title":"Обясни проекта си за 3 минути","group":"Упражни се на глас, на английски","how":"Проблем, решение, един труден избор, резултат. После си отговори: „Какво би направил различно?“"},
    {"id":"JOB-010","title":"Приготви 4 истории от работата","group":"Упражни се на глас, на английски","how":"Труден бъг, спор в екипа, грешка и нещо, с което се гордееш. По 4 изречения всяка."},
    {"id":"JOB-011","title":"System design: чат по фирмени документи","group":"Упражни се на глас, на английски","how":"30 минути на глас, по шестте стъпки от теорията. Трудното тук са правата: кой какво вижда."},
    {"id":"JOB-012","title":"System design: агент, който връща пари","group":"Упражни се на глас, на английски","how":"30 минути на глас. Трудното тук е опасното действие: лимит, одобрение от човек и защита от двойно връщане."},
    {"id":"JOB-013","title":"System design: търсене в магазин с думи","group":"Упражни се на глас, на английски","how":"30 минути на глас. Трудното тук е кое е AI и кое е обикновен филтър.","example":"INPUT:   \"червени маратонки до 50 лева\"\nфилтър:  color = red, price <= 50\nсмисъл:  \"маратонки\" ≈ \"спортни обувки\""},
    {"id":"JOB-014","title":"Пробно интервю с Claude","group":"Упражни се на глас, на английски","how":"Прати му този текст и отговаряй на английски. Накрая запиши 2 неща за поправяне.","example":"You are interviewing me for an AI Engineer role (TypeScript).\nI come from frontend. Ask one question at a time: coding, RAG, agents, evals, then my project.\nAfter each answer tell me what was good and what was missing. Use simple English."},
    {"id":"JOB-015","title":"Прочети 10 обяви","group":"Кандидатствай","how":"Запиши кое се повтаря. Ако нещо го няма в този план, кажи на Claude да го добави.","example":"AI Engineer TypeScript\nAI Product Engineer\nFull-Stack Engineer AI"},
    {"id":"JOB-016","title":"Прати първите 5 кандидатури","group":"Кандидатствай","how":"Не чакай да си готов на 100%. Можеш още щом проектът е онлайн. След всяко интервю запиши въпросите, които те затрудниха."}
  ] }
];
