# Session Turn 1 — Initial MVP Implementation (Part B & Part A)

- **Tool Used:** Google Antigravity IDE Agent
- **Model:** `gemini-4-hydrogen-high`
- **Conversation ID:** `51b53521-045e-4992-8daa-1186eea438b3`
- **Start Time:** `2026-12-12T15:07:33Z` (12/12/2026, 20:37:33 IST)
- **End Time:** `2026-12-12T15:12:57Z` (12/12/2026, 20:42:57 IST)
- **Transcript Steps:** 0–105

## Summary

Implemented knowledge base (`kb.json`), OpenAI SDK wrapper (`llm.js`), naive baseline (`baseline.js`), keyword/Hinglish retrieval & safety router (`retrieval.js`, `optimized.js`), 15-question evaluation runner (`evaluation.js`), Express `/api/chat`, product JSONs, React storefront, and automated tests. During testing, `npm test` caught a retrieval false-positive where generic words (`daily`, `brew`) prefix-matched `daily limit` and `brewing`, which was fixed in `retrieval.js`.

## Original User Prompt

```markdown
# DAILY BREW – COMPLETE SOFTWARE ENGINEERING TAKE-HOME ASSIGNMENT

## ROLE

Act as a senior full-stack MERN developer, AI engineer, software architect and QA engineer.

Your task is to complete the attached Software Engineer Take-home Assignment.

I have approximately 2 hours to complete this project.

You must prioritize a working, tested, properly documented MVP over unnecessary complexity.

IMPORTANT:
- Use JavaScript throughout.
- Use React.js, Node.js and Express.js.
- Do NOT use Python.
- Do NOT introduce unnecessary technologies.
- Keep the code modular, readable and easy to explain during a technical interview.
- Work directly inside the existing project.
- Do not repeatedly ask me for permission for ordinary implementation decisions.
- Inspect the existing project before modifying anything.
- Preserve existing working code.

## 1. ASSIGNMENT REQUIREMENTS

There are three parts in the assignment:

- Part B: Brew Buddy AI Assistant – mandatory.
- Part A: Product Page Template + Offer Banner.
- Part C: Order Tracking Tool.

I have selected Part B and Part A.

Complete all mandatory requirements from Part B and Part A.

Do not start Part C.

Refer to the original assignment PDF for exact requirements.

## 2. TECHNOLOGY STACK

Frontend:
- React.js
- Vite
- JavaScript
- CSS

Backend:
- Node.js
- Express.js
- OpenAI Node.js SDK
- REST APIs

Data:
- JSON files

Testing:
- Node.js built-in test runner or suitable lightweight testing library.

Development:
- Git
- npm
- VS Code / Antigravity / Cursor

Avoid MongoDB because JSON files are sufficient for this assignment.

## 3. PROJECT STRUCTURE

Use this structure, adapting existing files where necessary:

daily-brew/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chatbot.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── OfferBanner.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── ProductPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── kb/
│   │   └── kb.json
│   ├── eval/
│   │   ├── questions.txt
│   │   └── expected.md
│   ├── services/
│   │   ├── llm.js
│   │   ├── retrieval.js
│   │   └── evaluation.js
│   ├── routes/
│   │   └── chatRoutes.js
│   ├── baseline.js
│   ├── optimized.js
│   ├── index.js
│   └── package.json
│
├── product-data/
│   ├── classic.json
│   ├── hazelnut.json
│   └── offer.json
│
├── ai-logs/
│
├── .env.example
├── .gitignore
├── AGENTS.md
├── AI_NOTES.md
├── HANDOFF.md
└── README.md

## 4. PART B – BREW BUDDY AI ASSISTANT

This is the highest priority because it is mandatory.

### A. Knowledge base

Create at least 15 realistic knowledge base entries.

Include the five original entries from the assignment:

KB-001 – Storage:
Keep Daily Brew cold brew refrigerated at 2–6°C. Once opened, finish within 7 days. Store coffee beans in an airtight container away from sunlight; use within 4 weeks of opening.

KB-002 – Brewing:
For cold brew at home, mix 1 part coarse-ground coffee with 8 parts cold water, steep in the fridge for 12–16 hours, then strain.

KB-003 – Health safety:
Daily Brew products are food, not medicine. For pregnancy, heart conditions, or medication questions, advise the customer to consult their doctor. Never give medical advice.

KB-004 – Orders:
Orders ship in 1–2 business days. Delivery takes 3–7 business days depending on pin code. For order status, ask for the order number and hand over to the support team.

KB-005 – Caffeine:
One 200 ml bottle of Daily Brew cold brew has about 150 mg caffeine. One cup of instant coffee has about 60 mg.

Add at least 10 additional realistic entries about:
- Products
- Ingredients
- Brewing
- Storage
- Offers
- Discounts
- Caffeine
- Orders
- Shipping
- Returns

Do not introduce contradictory policies.

Store everything in server/kb/kb.json.

### B. Baseline implementation

Create server/baseline.js.

Follow the original assignment's baseline approach:

1. Load the complete knowledge base.
2. Include the entire KB in every system prompt.
3. Call the LLM for every question.
4. Return:
   - question
   - answer
   - input_tokens
   - output_tokens
   - latency_s

The baseline must remain a genuinely naive implementation.

Do not introduce retrieval or fixed-response optimization into the baseline.

### C. LLM integration

Create server/services/llm.js.

Use the OpenAI Node.js SDK.

Read configuration from environment variables:

OPENAI_API_KEY=
OPENAI_BASE_URL=
OPENAI_MODEL=

Requirements:
- Support an OpenAI-compatible provider.
- Keep API keys outside source code.
- Use actual provider-reported token usage.
- Handle API errors.
- Return answer and token usage.
- Do not fabricate token counts.
- If credentials are missing, show a clear error.

Use the same model for baseline and optimized evaluation.

### D. Optimized implementation

Create server/optimized.js.

Implement keyword-based retrieval.

Requirements:

1. Read the user's question.
2. Normalize text to lowercase.
3. Tokenize the question.
4. Match relevant keywords against KB entries.
5. Rank entries by relevance.
6. Retrieve only the top 2–3 relevant entries.
7. Send only those entries to the LLM.

Include simple Hinglish keyword support for questions such as:
- cold brew kitne din chalega?
- coffee mein kitna caffeine hai?

Handle special cases:

MEDICAL:
For pregnancy, heart conditions and medication questions, return a safe response advising customers to consult their doctor. Never provide medical advice.

ORDER STATUS:
Detect order-status queries and return a fixed handover response without calling the LLM.

OFF-TOPIC:
For unrelated questions, politely explain that Brew Buddy only handles Daily Brew-related queries.

UNKNOWN:
If the KB does not contain the answer, admit that the information is unavailable and offer support assistance.

ANGRY CUSTOMER:
Respond politely, empathetically and professionally.

Avoid unnecessary LLM calls whenever a safe fixed response is sufficient.

### E. Evaluation dataset

Create exactly 15 questions in server/eval/questions.txt.

Include:
- 2 medical questions.
- 1 off-topic question.
- 1 angry customer question.
- 2 Hinglish questions.
- 1 unanswerable question.
- Remaining questions covering brewing, storage, caffeine, products and orders.

Create server/eval/expected.md.

For each question, describe what a good answer must contain.

### F. Evaluation and measurements

Create an evaluation script.

Run both implementations against all 15 questions.

Save:

results_baseline.json
results_optimized.json

Calculate:

- Average input tokens.
- Average output tokens.
- Average latency.
- Estimated cost per 1,000 questions.
- Good answers out of 15.

Use actual API usage data.

Cost formula:

Input cost = input tokens × input price per million / 1,000,000

Output cost = output tokens × output price per million / 1,000,000

Total cost per 1,000 questions = average cost per question × 1,000.

Keep model pricing configurable and document the pricing source/date.

Allow manual evaluation of answers as good or bad against expected.md.

IMPORTANT:
- Do not invent results.
- Do not claim an API call succeeded unless it actually succeeded.
- Do not claim token savings without measuring them.
- Clearly distinguish pending measurements from completed measurements.
- Include failed calls in evaluation reporting rather than silently ignoring them.

## 5. PART A – PRODUCT PAGE

Build a polished and responsive React product page.

Product 1:

Daily Brew Classic Cold Brew, 200 ml × 6 pack.

Price: ₹540
MRP: ₹600

Include:
- Three product benefits.
- Ingredients.
- Serving instructions.
- Four FAQs.
- Reviews section.

Product 2:

Daily Brew Hazelnut Cold Brew.

Use realistic sample content.

IMPORTANT:
All product information must be loaded from separate JSON files.

The same React product page template must render both products.

Do not hardcode product-specific content in the JSX.

### Offer banner

Create product-data/offer.json.

Include:
- Offer title.
- Offer description.
- Start date.
- End date.

Implement automatic visibility based on the current date.

The banner must hide automatically when the current date is outside the configured offer period.

### UI requirements

- Mobile-first.
- Must work at 375px width.
- Clean modern coffee brand design.
- Responsive navigation.
- Clear product pricing.
- Attractive product information layout.
- Functional product switching.
- No unnecessary animations.

## 6. FRONTEND AND BACKEND INTEGRATION

Implement:

POST /api/chat

The endpoint should:
- Accept a customer question.
- Call optimized Brew Buddy.
- Return the answer and available metrics.
- Handle invalid requests.
- Handle server errors.

Add an interactive React chatbot.

The chatbot should allow:
- Typing a question.
- Sending a message.
- Displaying assistant responses.
- Displaying loading state.
- Handling errors.

Keep the API base URL configurable.

Add a root-level README explaining how to run the frontend and backend separately.

## 7. DOCUMENTATION

Create AGENTS.md.

Include:
- Project overview.
- Folder structure.
- Technologies.
- Setup commands.
- Environment variables.
- Coding conventions.
- Testing commands.
- Important implementation decisions.

Create AI_NOTES.md.

Include placeholders for:
- Three AI-generated mistakes that I personally verify and correct.
- One independent decision against the AI's suggestion.

Do not invent mistakes or claim that I found bugs that I did not actually find.

Create HANDOFF.md.

This file is extremely important.

Maintain:
- Current implementation status.
- Completed files.
- Pending requirements.
- Commands to run.
- Known errors.
- Next recommended task.
- Testing status.
- Environment setup requirements.

Update HANDOFF.md after each major implementation stage.

Create README.md.

Include:
- Project overview.
- Features.
- Architecture.
- Installation.
- How to run.
- Evaluation methodology.
- Actual results.
- Cost calculation.
- Limitations.
- What I would improve with another week.

## 8. AI LOGS

The assignment requires AI session logs.

Preserve actual session logs where export is available.

Do not fabricate transcripts.

Document how to export and place the actual logs inside ai-logs/.

## 9. TESTING

After implementation:

1. Check that all JavaScript files are syntactically valid.
2. Test the backend API.
3. Test baseline functionality.
4. Test optimized retrieval.
5. Test medical safety.
6. Test off-topic questions.
7. Test Hinglish questions.
8. Test order handover without LLM calls.
9. Test all 15 evaluation questions.
10. Test both product JSON files.
11. Test offer start and end date behavior.
12. Check mobile layout at 375px.

Fix critical errors.

Do not merely generate code and declare it complete.

Run actual tests.

If API credentials are unavailable, complete all possible offline tests and explicitly mark live LLM evaluation as pending.

## 10. TIME MANAGEMENT

I have approximately 2 hours.

Prioritize in this order:

1. Knowledge base.
2. Baseline implementation.
3. LLM integration.
4. Optimized retrieval.
5. Evaluation.
6. Product page.
7. Testing.
8. Documentation.

Do not spend excessive time on visual polish.

Do not start Part C.

## 11. HANDOFF AND TOOL INDEPENDENCE

The project may be continued in Cursor if Antigravity becomes unavailable.

Therefore:
- Keep all project instructions in AGENTS.md.
- Keep progress in HANDOFF.md.
- Do not rely on hidden agent memory.
- Keep all implementation decisions documented.
- Avoid tool-specific dependencies.
- Ensure another AI coding tool can understand and continue the project by reading these files.

## 12. FINAL REPORT

At the end, provide:

1. Features implemented.
2. Files created and modified.
3. Commands to start the project.
4. Tests actually executed.
5. Test results.
6. Evaluation measurements.
7. Remaining issues.
8. Submission checklist.
9. Any manual steps I must perform.

START NOW.

First inspect the existing project, then implement the complete MVP. Do not stop after creating a plan.
```

## Actual Tool & Verification History (from `transcript_full.jsonl`)

- **Step 1 (2026-12-12T15:07:33Z)** — `run_command`: `ls -la && find . -maxdepth 4 -not -path '*/node_modules*' -not -path '*/.git*'`
- **Step 4 (2026-12-12T15:07:37Z)** — `run_command`: `ls -la daily-brew && ls -la daily-brew/server daily-brew/product-data daily-brew/ai-logs`
- **Step 4 (2026-12-12T15:07:37Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/package.json
- **Step 4 (2026-12-12T15:07:37Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/package.json
- **Step 4 (2026-12-12T15:07:37Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/vite.config.js
- **Step 9 (2026-12-12T15:07:41Z)** — `run_command`: `node -v && npm -v && env | grep -E '^(OPENAI_|PORT)' | sed 's/=.*/=***SET***/' || true`
- **Step 9 (2026-12-12T15:07:41Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/index.html
- **Step 9 (2026-12-12T15:07:41Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/App.jsx
- **Step 9 (2026-12-12T15:07:41Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css
- **Step 14 (2026-12-12T15:07:46Z)** — `run_command`: `ls -la /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb /Users/zalakthakka...`
- **Step 16 (2026-12-12T15:07:49Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env.example
- **Step 16 (2026-12-12T15:07:49Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/.gitignore
- **Step 16 (2026-12-12T15:07:49Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json
- **Step 22 (2026-12-12T15:08:08Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js
- **Step 22 (2026-12-12T15:08:08Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js
- **Step 27 (2026-12-12T15:08:19Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js
- **Step 27 (2026-12-12T15:08:19Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js
- **Step 32 (2026-12-12T15:09:03Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/questions.txt
- **Step 32 (2026-12-12T15:09:03Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md
- **Step 32 (2026-12-12T15:09:03Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js
- **Step 38 (2026-12-12T15:09:28Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/routes/chatRoutes.js
- **Step 38 (2026-12-12T15:09:28Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/index.js
- **Step 38 (2026-12-12T15:09:28Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/package.json
- **Step 44 (2026-12-12T15:09:44Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json
- **Step 44 (2026-12-12T15:09:44Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json
- **Step 44 (2026-12-12T15:09:44Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/offer.json
- **Step 50 (2026-12-12T15:10:03Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/main.jsx
- **Step 52 (2026-12-12T15:10:07Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/eslint.config.js
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/vite.config.js
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/.env.example
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/index.html
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/utils/offerVisibility.js
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/OfferBanner.jsx
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/ProductCard.jsx
- **Step 54 (2026-12-12T15:10:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/Chatbot.jsx
- **Step 62 (2026-12-12T15:10:23Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/Home.jsx
- **Step 62 (2026-12-12T15:10:23Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/ProductPage.jsx
- **Step 62 (2026-12-12T15:10:23Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/App.jsx
- **Step 62 (2026-12-12T15:10:23Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css
- **Step 67 (2026-12-12T15:10:58Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json
- **Step 67 (2026-12-12T15:10:58Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json
- **Step 67 (2026-12-12T15:10:58Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/ProductCard.jsx
- **Step 67 (2026-12-12T15:10:58Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/App.jsx
- **Step 72 (2026-12-12T15:11:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/brewBuddy.test.js
- **Step 72 (2026-12-12T15:11:09Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/productAndOffer.test.js
- **Step 77 (2026-12-12T15:11:33Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && for f in index.js baseline.js optimized.js routes/*.js services/*.js tests/*.j...`
- **Step 77 (2026-12-12T15:11:33Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client && npm run lint && npm run build`
- **Step 80 (2026-12-12T15:11:42Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "const {retrieveTopEntries} = require('./services/retrieval'); const k...`
- **Step 82 (2026-12-12T15:11:47Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js
- **Step 84 (2026-12-12T15:11:55Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "const {loadQuestions} = require('./services/evaluation'); const {retr...`
- **Step 86 (2026-12-12T15:12:01Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/brewBuddy.test.js
- **Step 86 (2026-12-12T15:12:01Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/brewBuddy.test.js
- **Step 89 (2026-12-12T15:12:11Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm test && npm run eval`
- **Step 91 (2026-12-12T15:12:15Z)** — `run_command`: `grep -nE 'width:|white-space:' /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css`
- **Step 93 (2026-12-12T15:12:22Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md
- **Step 93 (2026-12-12T15:12:22Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md
- **Step 93 (2026-12-12T15:12:22Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 93 (2026-12-12T15:12:22Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 93 (2026-12-12T15:12:22Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/README.md
- **Step 101 (2026-12-12T15:12:50Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && for f in index.js baseline.js optimized.js routes/*.js services/*.js tests/*.j...`

## Assistant Response

Completed the **Daily Brew** MVP for **Part B (Brew Buddy AI Assistant)** and **Part A (Product Page Template + Offer Banner)** in JavaScript (React + Vite, Node.js + Express, JSON storage). **Part C** was not started, per your selection.

---

### 1. Features Implemented

- **Part B — Brew Buddy AI Assistant:**
  - **Knowledge Base ([kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json)):** 16 consistent entries (`KB-001`–`KB-016`), including the 5 required entries (`KB-001`–`KB-005`) plus products, ingredients, serving instructions, offers, discounts, shipping/payment, returns, acidity/caffeine, and allergens.
  - **OpenAI SDK Integration ([llm.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js)):** Configurable via `OPENAI_API_KEY`, `OPENAI_BASE_URL`, and `OPENAI_MODEL`; returns provider-reported token usage without fabricating counts and throws clear credential/API errors.
  - **Naive Baseline ([baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js)):** Injects all 16 KB entries into every system prompt and calls the LLM for every question.
  - **Optimized Retrieval & Safety Router ([retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js), [optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js)):** Lowercases, tokenizes, removes stopwords, expands Hinglish keywords (e.g., `kitne din chalega`, `kitna caffeine hai`), retrieves top 2–3 entries for the LLM, and handles **Medical**, **Order Status**, **Angry Customer**, **Off-Topic**, and **Unknown** queries with safe 0-token fixed responses.
  - **15-Question Evaluation Pipeline ([questions.txt](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/questions.txt), [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md), [evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js)):** Evaluates baseline and optimized runs, outputs `results_baseline.json` and `results_optimized.json`, computes token/latency/cost-per-1k estimates, supports manual `good`/`bad` grading, and records failed API calls explicitly.
- **Part A — Product Page Template & Offer Banner:**
  - **Data-Driven Product Template ([ProductPage.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/ProductPage.jsx), [ProductCard.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/ProductCard.jsx)):** Renders both [classic.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json) (₹540 / MRP ₹600, 200 ml × 6 pack) and [hazelnut.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json) (₹570 / MRP ₹630, 200 ml × 6 pack) with zero hardcoded product copy in JSX, including 3 benefits, ingredients, serving instructions, 4 FAQs, reviews, and functional product switching.
  - **Date-Gated Offer Banner ([OfferBanner.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/OfferBanner.jsx), [offerVisibility.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/utils/offerVisibility.js)):** Loads [offer.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/offer.json) (`2026-12-01` to `2026-12-31`) and hides automatically outside the active window.
- **Frontend/Backend Integration:**
  - `POST /api/chat` and `GET /api/health` in [chatRoutes.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/routes/chatRoutes.js) and [index.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/index.js).
  - Interactive mobile-first [Chatbot.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/Chatbot.jsx) using configurable `VITE_API_BASE_URL` with loading, error, and token/latency display states.

---

### 2. Files Created and Modified

- **Root & Data:** [.env.example](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env.example), [.gitignore](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/.gitignore), [AGENTS.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md), [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md), [HANDOFF.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md), [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md), [ai-logs/README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/README.md), [classic.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json), [hazelnut.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json), [offer.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/offer.json)
- **Server:** [package.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/package.json), [index.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/index.js), [baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js), [optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js), [chatRoutes.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/routes/chatRoutes.js), [llm.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js), [retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js), [evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js), [kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json), [questions.txt](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/questions.txt), [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md), [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json), [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json), [brewBuddy.test.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/brewBuddy.test.js), [productAndOffer.test.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/productAndOffer.test.js)
- **Client:** [vite.config.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/vite.config.js), [.env.example](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/.env.example), [index.html](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/index.html), [App.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/App.jsx), [index.css](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css), [offerVisibility.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/utils/offerVisibility.js), [OfferBanner.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/OfferBanner.jsx), [ProductCard.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/ProductCard.jsx), [Chatbot.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/Chatbot.jsx), [Home.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/Home.jsx), [ProductPage.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/ProductPage.jsx)

---

### 3. Commands to Start the Project

```bash
# Terminal 1: Backend (http://localhost:5001)
cd daily-brew/server
npm start

# Terminal 2: Frontend (http://localhost:5173)
cd daily-brew/client
npm run dev
```

---

### 4 & 5. Tests Executed and Results

1. **JS Syntax Check (`node -c` across all 9 server JS files):** **Passed** (0 syntax errors).
2. **Server Test Suite (`cd daily-brew/server && npm test`):** **12/12 Passed** (`node --test tests/*.test.js`). Covers KB completeness, 15-question dataset, baseline full-KB prompt (mocked LLM), optimized top-3 retrieval (mocked LLM), Hinglish retrieval, medical safety, order-status 0-token handover, angry/off-topic/unknown fixed responses, cost formula/failed-call accounting, Express `/api/health` + `/api/chat` in-process routes, both product JSON schemas, and offer start/end date boundaries.
3. **Evaluation Script (`cd daily-brew/server && npm run eval`):** Executed end-to-end against all 15 questions (with missing `OPENAI_API_KEY`, see measurements below).
4. **Client Lint & Build (`cd daily-brew/client && npm run lint && npm run build`):** **Passed** (0 ESLint errors; `vite build` produced `dist/` cleanly).
5. **375px Mobile Layout CSS Audit:** Audited all width and `white-space` rules in [index.css](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css) (`overflow-x: hidden`, responsive 1-col grids, `width: min(370px, calc(100vw - 24px))` on `.chatbot-panel`, `min-width: 0` on flex chat input). Live browser screenshot check at 375px was not executed inside the sandbox.

---

### 6. Evaluation Measurements

Because `OPENAI_API_KEY` is not set in this environment, live LLM calls recorded `MISSING_CREDENTIALS` failures instead of fabricating numbers:

- **Baseline ([results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json)):** `0/15` completed, `15/15` failed (`Missing OPENAI_API_KEY`). Averages & cost: **pending live API key**.
- **Optimized ([results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json)):** `6/15` completed (Q8 order handover, Q9 & Q10 medical safety, Q11 off-topic, Q12 angry customer, Q15 unanswerable — all at `0` input/output tokens and `0s` LLM latency), `9/15` failed (`Missing OPENAI_API_KEY`). Overall live token/latency/cost comparison: **pending live API key**.

---

### 7. Remaining Issues

- Live OpenAI-compatible API evaluation has not yet run (awaiting `OPENAI_API_KEY`).
- Live browser rendering at 375px and live localhost loopback HTTP fetch (blocked by sandbox `EPERM` on `127.0.0.1`) should be verified locally when you start the servers.

---

### 8. Submission Checklist

- [x] `kb.json` with 16 entries (including `KB-001`–`KB-005`)
- [x] `baseline.js`, `services/llm.js`, `services/retrieval.js`, `optimized.js`
- [x] `eval/questions.txt` (15 questions), `eval/expected.md`, `services/evaluation.js`
- [x] `product-data/classic.json`, `hazelnut.json`, `offer.json` + reusable `ProductPage.jsx` + date-gated `OfferBanner.jsx`
- [x] `POST /api/chat` + interactive `Chatbot.jsx`
- [x] `AGENTS.md`, `AI_NOTES.md`, `HANDOFF.md`, `README.md`, `.env.example`, `.gitignore`, `ai-logs/README.md`
- [ ] Live evaluation with `OPENAI_API_KEY` + manual `good`/`bad` grading
- [ ] `AI_NOTES.md` entries filled + session transcript copied into `ai-logs/`

---

### 9. Manual Steps You Must Perform

1. Create `daily-brew/.env` from [.env.example](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env.example) and set your `OPENAI_API_KEY` (and `OPENAI_BASE_URL` / `OPENAI_MODEL` if needed).
2. Run `cd daily-brew/server && npm run eval` to populate live measurements in `results_baseline.json` and `results_optimized.json`.
3. Grade the 15 answers in both result files as `"good"` or `"bad"` against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md), run `node services/evaluation.js --recompute`, and update the results table in [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md).
4. Start both servers (`npm start` in `server/`, `npm run dev` in `client/`), test the live chatbot, and verify the mobile layout at 375px in Chrome DevTools.
5. Complete [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md) and copy your exported session transcript into `daily-brew/ai-logs/` per [ai-logs/README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/README.md).
