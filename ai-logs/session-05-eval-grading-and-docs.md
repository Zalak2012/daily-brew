# Session Turn 5 — Coffee Imagery, Part B Audit, Live Eval, Manual Grading & `AI_NOTES.md`

- **Tool Used:** Google Antigravity IDE Agent
- **Conversation ID:** `51b53521-045e-4992-8daa-1186eea438b3`
- **Start Time:** `2026-12-12T15:47:45Z` (12/12/2026, 21:17:45 IST)
- **End Time:** `2026-12-12T16:58:19Z` (12/12/2026, 22:28:19 IST)
- **Transcript Steps:** 185–425

## Summary

Covers the remaining December 12 turns: initial `ai-logs` export, sourcing and wiring real coffee photographs (`client/public/images/*.jpg`), read-only Part B technical audit, updating evaluation pricing to Gemini 3.1 Flash-Lite (`$0.25/$1.50` per 1M tokens) and running the full 15-question live evaluation with rate-limit pacing, fixing Q5/Q7 retrieval & completeness (`Run 2`), creating `MANUAL_GRADING.md`, finalizing `manual_eval` (`14/15` Baseline, `15/15` Optimized), completing `AI_NOTES.md`, and inspecting `BREW10` coupon scope.

## Prompt 5.1 (2026-12-12T15:47:45Z / 12/12/2026, 21:17:45 IST)

```markdown
Review and finalize the AI usage documentation for my Daily Brew take-home assignment.

Follow the exact requirements in the original assignment PDF.

The company requires:
1. AGENTS.md at the project root.
2. An ai-logs folder containing exported AI transcripts or session logs.
3. AI_NOTES.md documenting three AI mistakes and one independent decision.

Tasks:

1. Review the existing ai-logs folder.
2. Organize the actual AI coding sessions into readable Markdown files.
3. Preserve the original prompts, relevant responses and actual development history.
4. Document the AI-assisted implementation, debugging and verification process.
5. Include a README.md inside ai-logs explaining the log structure and how sessions were recorded.
6. Do not fabricate transcripts, timestamps, tool usage or debugging experiences.
7. Do not claim that a different AI tool was used.
8. Do not invent mistakes for AI_NOTES.md. Keep placeholders for mistakes I still need to personally verify.
9. Ensure AGENTS.md accurately explains the project structure, conventions and commands.
10. Ensure README.md explains how AI assistance was used and how I verified the generated code.

The final documentation must be professional, transparent and consistent with the assignment requirements.

Do not modify working application code.
```

### Tool Calls
- **Step 186 (2026-12-12T15:47:45Z)** — `run_command`: `ls -la /Users/zalakthakkar/.gemini/antigravity/brain/51b53521-045e-4992-8daa-1186eea438b3/.system_generated/logs/ && hea...`
- **Step 186 (2026-12-12T15:47:45Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/README.md
- **Step 186 (2026-12-12T15:47:45Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md
- **Step 186 (2026-12-12T15:47:45Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md
- **Step 193 (2026-12-12T15:47:54Z)** — `run_command`: `grep -rnE '(AIza[0-9A-Za-z_-]{20,}|sk-[0-9A-Za-z]{20,})' /Users/zalakthakkar/.gemini/antigravity/brain/51b53521-045e-499...`
- **Step 193 (2026-12-12T15:47:54Z)** — `run_command`: `node -e "const fs = require('fs'); const lines = fs.readFileSync('/Users/zalakthakkar/.gemini/antigravity/brain/51b53521...`
- **Step 196 (2026-12-12T15:48:07Z)** — `run_command`: `grep -rnE '(AIza[0-9A-Za-z_-]{20,}|sk-[0-9A-Za-z]{20,})' /Users/zalakthakkar/.gemini/antigravity/brain/51b53521-045e-499...`
- **Step 198 (2026-12-12T15:48:13Z)** — `run_command`: `node -e "const fs = require('fs'); const lines = fs.readFileSync('/Users/zalakthakkar/.gemini/antigravity/brain/51b53521...`
- **Step 200 (2026-12-12T15:48:19Z)** — `write_file`: /Users/zalakthakkar/.gemini/antigravity/brain/51b53521-045e-4992-8daa-1186eea438b3/scratch/export_logs.js
- **Step 200 (2026-12-12T15:48:19Z)** — `run_command`: `node /Users/zalakthakkar/.gemini/antigravity/brain/51b53521-045e-4992-8daa-1186eea438b3/scratch/export_logs.js && ls -lh...`
- **Step 205 (2026-12-12T15:48:33Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/session-02-env-debugging.md
- **Step 205 (2026-12-12T15:48:33Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 208 (2026-12-12T15:48:38Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/README.md
- **Step 208 (2026-12-12T15:48:38Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md
- **Step 208 (2026-12-12T15:48:38Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md
- **Step 208 (2026-12-12T15:48:38Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 208 (2026-12-12T15:48:38Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 216 (2026-12-12T15:49:09Z)** — `run_command`: `grep -rnE '(AIza[0-9A-Za-z_-]{20,}|sk-[0-9A-Za-z]{20,})' /Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs /Users...`
- **Step 216 (2026-12-12T15:49:09Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm test && cd /Users/zalakthakkar/Desktop/gutbasket/daily...`

### Assistant Response

Finalized all AI usage documentation and exported the actual Antigravity session transcripts into `daily-brew/ai-logs/` without modifying any application code.

---

### 1. Exported & Organized `ai-logs/`

Extracted directly from Antigravity's real conversation logs (`transcript.jsonl` and `transcript_full.jsonl` for conversation `51b53521-045e-4992-8daa-1186eea438b3`), preserving original user prompts, UTC/IST timestamps, tool invocations, debugging steps, and responses with zero fabricated entries and zero leaked secrets:

- **[ai-logs/README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/README.md):** Documents the log directory structure, exact step ranges/timestamps, and how Antigravity recorded and exported the session.
- **[ai-logs/session-transcript.jsonl](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/session-transcript.jsonl):** Raw exported compact JSONL transcript from `.system_generated/logs/transcript.jsonl`.
- **[ai-logs/session-01-mvp-implementation.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/session-01-mvp-implementation.md):** Steps `0–105` — initial Part B & Part A MVP build, including the retrieval prefix-matching bug caught by `npm test` and fixed in `retrieval.js`.
- **[ai-logs/session-02-env-debugging.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/session-02-env-debugging.md):** Steps `106–148` — diagnosing `Missing OPENAI_API_KEY` (`.env.example` vs `.env` and `dotenv` load order), creating `server/services/env.js`, sharing `getOpenAIClient()`, and verifying live `POST /api/chat` + `askBaseline`.
- **[ai-logs/session-03-ui-redesign.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/session-03-ui-redesign.md):** Steps `149–175` — reference image inspection and frosted latte/espresso frontend redesign.
- **[ai-logs/session-04-assignment-audit.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/ai-logs/session-04-assignment-audit.md):** Steps `176–184` — read-only requirement-wise assignment audit.

---

### 2. Root Documentation Updated

- **[AGENTS.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md):** Updated folder structure (`server/services/env.js`, `client/src/components/CoffeeVisuals.jsx`, `ai-logs/` files), run/test commands (`npm run dev`, `npm start`, `npm test`, `npm run eval`, `--recompute`, `lint`, `build`), coding conventions, and implementation decisions.
- **[AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md):** Kept clean, honest placeholders for the **three AI-generated mistakes you personally verify and correct** and **one independent decision against the AI's suggestion**, without inventing any unverified claims.
- **[README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md):** Added an **AI Usage & Code Verification** section detailing how Google Antigravity assisted across the session and how the generated code was verified (`node -c`, `12/12` `node:test` cases, `eslint`, `vite build`, live `POST /api/chat` + `askBaseline` calls), while keeping the `Actual Results` section strictly accurate (`npm run eval` still pending for the full 15-question live run).
- **[HANDOFF.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md):** Updated completed files and pending handoff checklist to reflect the finalized `ai-logs/` and current project state.

---

### 3. Verification Checks

- **Secret Scan (`grep` across `ai-logs/`, `AGENTS.md`, `AI_NOTES.md`, `README.md`, `HANDOFF.md`):** `NO_SECRETS_IN_DOCS`.
- **Server Tests (`cd daily-brew/server && npm test`):** **12/12 Passed**.
- **Client Lint & Build (`cd daily-brew/client && npm run lint && npm run build`):** **Passed** (0 ESLint errors; Vite built cleanly).

### Remaining Manual Steps Before Submission

1. Run `cd daily-brew/server && npm run eval` to populate `results_baseline.json` and `results_optimized.json` with live 15-question results, grade `"manual_eval"` (`"good"` / `"bad"`) against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md), run `node services/evaluation.js --recompute`, and update the `Actual Results` table in [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md).
2. Complete your three verified mistakes and one independent decision in [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md).

## Prompt 5.2 (2026-12-12T15:50:03Z / 12/12/2026, 21:20:03 IST)

```markdown
broo add the actual coffee image take it from online
```

### Tool Calls
- **Step 225 (2026-12-12T15:50:03Z)** — `search_web`: site:unsplash.com/photos iced coffee cold brew glass black coffee
- **Step 225 (2026-12-12T15:50:03Z)** — `search_web`: site:unsplash.com/photos overhead coffee cup latte art white saucer
- **Step 225 (2026-12-12T15:50:03Z)** — `search_web`: site:unsplash.com/photos iced latte coffee milk swirl hazelnut
- **Step 231 (2026-12-12T15:50:15Z)** — `run_command`: `mkdir -p /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/public/images && curl -s "https://unsplash.com/napi/sea...`
- **Step 233 (2026-12-12T15:50:20Z)** — `run_command`: `node -e "
const queries = [
  'coffee cup top view white saucer',
  'iced cold brew black coffee glass',
  'iced latte c...`
- **Step 235 (2026-12-12T15:51:24Z)** — `search_web`: "images.unsplash.com/photo-" "cold brew" OR "iced coffee" OR "latte"
- **Step 235 (2026-12-12T15:51:24Z)** — `search_web`: site:commons.wikimedia.org "Cold brew coffee" OR "Iced coffee" jpg
- **Step 238 (2026-12-12T15:51:34Z)** — `search_web`: "images.unsplash.com/photo-" "coffee" "latte art" OR "espresso cup" top view
- **Step 238 (2026-12-12T15:51:34Z)** — `run_command`: `mkdir -p /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/public/images && curl -sL -o /tmp/coffee_1.jpg "https:/...`
- **Step 241 (2026-12-12T15:51:53Z)** — `run_command`: `curl -sL -o /tmp/coffee_5.jpg "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q...`
- **Step 243 (2026-12-12T15:52:23Z)** — `read_file`: /tmp/coffee_1.jpg
- **Step 243 (2026-12-12T15:52:23Z)** — `read_file`: /tmp/coffee_2.jpg
- **Step 243 (2026-12-12T15:52:23Z)** — `read_file`: /tmp/coffee_5.jpg
- **Step 243 (2026-12-12T15:52:23Z)** — `read_file`: /tmp/coffee_7.jpg
- **Step 248 (2026-12-12T15:52:37Z)** — `read_file`: /tmp/coffee_3.jpg
- **Step 248 (2026-12-12T15:52:37Z)** — `read_file`: /tmp/coffee_4.jpg
- **Step 248 (2026-12-12T15:52:37Z)** — `read_file`: /tmp/coffee_6.jpg
- **Step 252 (2026-12-12T15:53:01Z)** — `run_command`: `cp /tmp/coffee_5.jpg /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/public/images/hero-coffee.jpg && cp /tmp/co...`
- **Step 252 (2026-12-12T15:53:01Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json
- **Step 252 (2026-12-12T15:53:01Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json
- **Step 258 (2026-12-12T15:53:17Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/CoffeeVisuals.jsx
- **Step 258 (2026-12-12T15:53:17Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/ProductCard.jsx
- **Step 258 (2026-12-12T15:53:17Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/Home.jsx
- **Step 258 (2026-12-12T15:53:17Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/ProductPage.jsx
- **Step 258 (2026-12-12T15:53:17Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css
- **Step 264 (2026-12-12T15:53:30Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/Home.jsx
- **Step 266 (2026-12-12T15:53:40Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client && npm run lint && npm run build && ls -lh dist/images/ && cd...`

### Assistant Response

Added real coffee photographs sourced from Unsplash and stored locally in `client/public/images/` so they load reliably offline and in production builds while keeping all product imagery driven by JSON.

### Images Added & Wired

- **Local Coffee Photos:**
  - [hero-coffee.jpg](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/public/images/hero-coffee.jpg) (`94 KB`) — white cup on saucer with latte art for the hero section.
  - [classic-cold-brew.jpg](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/public/images/classic-cold-brew.jpg) (`143 KB`) — overhead iced cold brew with scattered roasted coffee beans for Classic Cold Brew.
  - [hazelnut-cold-brew.jpg](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/public/images/hazelnut-cold-brew.jpg) (`188 KB`) — chilled creamy iced coffee over ice for Hazelnut Cold Brew.
- **JSON-Driven Product Integration:**
  - Added `image`, `imageAlt`, and `imagePosition` fields to [classic.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json) and [hazelnut.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json).
  - Updated [CoffeeVisuals.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/CoffeeVisuals.jsx), [ProductCard.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/ProductCard.jsx), [Home.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/Home.jsx), [ProductPage.jsx](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/ProductPage.jsx), and [index.css](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/index.css) to render the circular framed coffee photos in place of the SVG cups.

### Verification

- `cd daily-brew/client && npm run lint`: **Passed** (0 errors).
- `cd daily-brew/client && npm run build`: **Passed** (`vite build` succeeded in 90ms; all 3 images copied into `dist/images/`).
- `cd daily-brew/server && npm test`: **12/12 Passed**.

Refresh your browser (`http://localhost:5173`) to see the live coffee photography.

## Prompt 5.3 (2026-12-12T16:11:43Z / 12/12/2026, 21:41:43 IST)

```markdown
I want you to perform a complete technical audit of my existing Daily Brew project against Part B of the original take-home assignment.

IMPORTANT:
Do not modify any files.
Do not generate new code.
Do not redesign the website.

Inspect the actual existing source code and verify every requirement.

PART B AUDIT:

1. Knowledge Base:
- Is there a /kb folder?
- Are there at least 15 realistic entries?
- Are all five original entries from the assignment included?
- Are brewing, storage, caffeine, products, offers and orders covered?

2. Baseline:
- Does baseline.js load the complete knowledge base?
- Does it send the entire KB with every LLM request?
- Does it call the LLM for every question?
- Does it record actual input tokens, output tokens and latency?
- Is it genuinely based on the supplied baseline approach?

3. Optimization:
- Does optimized.js implement actual retrieval?
- Does it select only 2–3 relevant KB entries?
- Does it rank entries by relevance?
- Does it actually send fewer tokens than the baseline?
- Does it use the same model as the baseline?

4. Special handling:
- Medical questions.
- Off-topic questions.
- Angry customers.
- Hinglish questions.
- Unknown questions.
- Order-status queries without making an LLM call.

5. Evaluation:
- Are there exactly 15 questions?
- Does expected.md contain expected answers for all 15?
- Can baseline and optimized implementations run on the same questions?
- Are actual results saved separately?
- Are input tokens, output tokens and latency recorded?
- Is cost per 1,000 questions calculated correctly?
- Is answer quality manually evaluated against expected answers?

6. Cost:
- Is actual model pricing documented?
- Is the pricing assumption consistent for both versions?
- Is the cost formula correct?
- Are savings measured rather than assumed?

OUTPUT:

Create a detailed audit report in the terminal or response.

For every requirement show:
- PASS: Implemented and verified.
- PARTIAL: Implemented but incomplete.
- FAIL: Missing or incorrect.
- NOT TESTED: Cannot confirm without execution.

For every finding, provide the exact file path and explain the evidence.

Finally, give me the five most important missing items to complete before submission.

Do not mark anything PASS based only on the presence of a filename. Inspect the actual code and run tests wherever possible.
```

### Tool Calls
- **Step 274 (2026-12-12T16:11:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json
- **Step 274 (2026-12-12T16:11:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js
- **Step 274 (2026-12-12T16:11:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js
- **Step 274 (2026-12-12T16:11:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js

### Assistant Response

_Turn paused / pending follow-up._

## Prompt 5.4 (2026-12-12T16:16:43Z / 12/12/2026, 21:46:43 IST)

```markdown
I want you to perform a complete technical audit of my existing Daily Brew project against Part B of the original take-home assignment.

IMPORTANT:
Do not modify any files.
Do not generate new code.
Do not redesign the website.

Inspect the actual existing source code and verify every requirement.

PART B AUDIT:

1. Knowledge Base:
- Is there a /kb folder?
- Are there at least 15 realistic entries?
- Are all five original entries from the assignment included?
- Are brewing, storage, caffeine, products, offers and orders covered?

2. Baseline:
- Does baseline.js load the complete knowledge base?
- Does it send the entire KB with every LLM request?
- Does it call the LLM for every question?
- Does it record actual input tokens, output tokens and latency?
- Is it genuinely based on the supplied baseline approach?

3. Optimization:
- Does optimized.js implement actual retrieval?
- Does it select only 2–3 relevant KB entries?
- Does it rank entries by relevance?
- Does it actually send fewer tokens than the baseline?
- Does it use the same model as the baseline?

4. Special handling:
- Medical questions.
- Off-topic questions.
- Angry customers.
- Hinglish questions.
- Unknown questions.
- Order-status queries without making an LLM call.

5. Evaluation:
- Are there exactly 15 questions?
- Does expected.md contain expected answers for all 15?
- Can baseline and optimized implementations run on the same questions?
- Are actual results saved separately?
- Are input tokens, output tokens and latency recorded?
- Is cost per 1,000 questions calculated correctly?
- Is answer quality manually evaluated against expected answers?

6. Cost:
- Is actual model pricing documented?
- Is the pricing assumption consistent for both versions?
- Is the cost formula correct?
- Are savings measured rather than assumed?

OUTPUT:

Create a detailed audit report in the terminal or response.

For every requirement show:
- PASS: Implemented and verified.
- PARTIAL: Implemented but incomplete.
- FAIL: Missing or incorrect.
- NOT TESTED: Cannot confirm without execution.

For every finding, provide the exact file path and explain the evidence.

Finally, give me the five most important missing items to complete before submission.

Do not mark anything PASS based only on the presence of a filename. Inspect the actual code and run tests wherever possible.
```

### Tool Calls
- **Step 282 (2026-12-12T16:16:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js
- **Step 282 (2026-12-12T16:16:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js
- **Step 282 (2026-12-12T16:16:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/questions.txt
- **Step 282 (2026-12-12T16:16:43Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md
- **Step 282 (2026-12-12T16:16:43Z)** — `run_command`: `grep -v 'OPENAI_API_KEY' /Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env && cd /Users/zalakthakkar/Desktop/gutbask...`
- **Step 288 (2026-12-12T16:16:53Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "
const fs = require('fs');
const b = JSON.parse(f...`
- **Step 288 (2026-12-12T16:16:53Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "
const { askOptimized } = require('./optimized');...`

### Assistant Response

Here is the technical audit of **Part B** against the original take-home assignment, based on direct inspection of the source files, saved evaluation outputs, and test execution (`npm test` and read-only node checks). No files were modified.

**Status Key:**
- **PASS**: Implemented and verified.
- **PARTIAL**: Implemented, but incomplete or not yet verified across the full live dataset.
- **FAIL**: Missing or not yet completed.
- **NOT TESTED**: Cannot confirm without execution.

---

### 1. Knowledge Base

| Requirement | Status | File Path & Evidence |
| --- | --- | --- |
| `/kb` folder exists | **PASS** | [server/kb/kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json) exists inside `server/kb/`. |
| At least 15 realistic entries | **PASS** | [server/kb/kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json) contains **16** entries (`KB-001`–`KB-016`), verified by `npm test` (`12/12` passing). |
| All 5 original entries included | **PASS** | `KB-001` (Storage), `KB-002` (Brewing), `KB-003` (Health Safety), `KB-004` (Orders), and `KB-005` (Caffeine) match the assignment text in [server/kb/kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json#L2-L117). |
| Brewing, storage, caffeine, products, offers, and orders covered | **PASS** | Covered across `KB-001`/`KB-010` (Storage), `KB-002`/`KB-009` (Brewing/Serving), `KB-005`/`KB-015` (Caffeine), `KB-006`/`KB-007`/`KB-008`/`KB-016` (Products/Ingredients/Allergens), `KB-011`/`KB-012` (Offers/Discounts), and `KB-004`/`KB-013`/`KB-014` (Orders/Shipping/Returns). |

---

### 2. Baseline

| Requirement | Status | File Path & Evidence |
| --- | --- | --- |
| Loads complete knowledge base | **PASS** | `loadKnowledgeBase()` in [server/baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js#L10-L13) reads the full `server/kb/kb.json`. |
| Sends entire KB with every LLM request | **PASS** | `formatFullKnowledgeBase(kb)` in [server/baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js#L18-L46) injects all 16 entries into `systemPrompt`; verified in [brewBuddy.test.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/brewBuddy.test.js#L69-L95). |
| Calls LLM for every question | **PASS** | `askBaseline()` in [server/baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js#L30-L61) has no retrieval filter or short-circuiting and calls `generateChatCompletion` unconditionally. |
| Records actual input tokens, output tokens, and latency | **PASS** | [server/services/llm.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js#L74-L107) measures `hrtime.bigint()` latency and reads `response.usage.prompt_tokens` / `completion_tokens` directly. Verified on 1 live call (`1,297` in / `39` out / `0.912s`) and in unit tests. |
| Genuinely based on supplied baseline approach | **PASS** | Naive full-context prompt for all questions; no optimization leakage in [server/baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js). |

---

### 3. Optimization

| Requirement | Status | File Path & Evidence |
| --- | --- | --- |
| Implements actual retrieval | **PASS** | `normalizeText`, `tokenize`, `scoreEntry`, and `retrieveTopEntries` in [server/services/retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js#L72-L244) perform keyword/category/title/content matching. |
| Selects only 2–3 relevant KB entries | **PASS** | [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L166-L169) configures `{ topK: 3, minScore: 2.0 }`; unit tests and runtime checks confirm `1–3` entries are injected. |
| Ranks entries by relevance | **PASS** | [server/services/retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js#L229-L236) sorts descending by `score` and slices top `k` above `minScore`. |
| Actually sends fewer tokens than baseline | **PARTIAL** | Verified on 1 live question (`334` optimized vs `1,297` baseline input tokens on `"How do I make cold brew at home?"`) and `0` LLM tokens on 6 fixed-response cases, **but not yet measured across all 15 questions** because saved evaluation results predate `.env`. |
| Uses the same model as baseline | **PASS** | Both [server/baseline.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/baseline.js#L48) and [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L193) use `generateChatCompletion` -> `getOpenAIClient()` in [server/services/llm.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js#L54-L68) (`gemini-3.1-flash-lite` in `.env`). |

---

### 4. Special Handling

Verified via both `npm test` ([brewBuddy.test.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/tests/brewBuddy.test.js#L130-L220)) and read-only runtime execution of `askOptimized()` in [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js):

| Requirement | Status | File Path & Evidence |
| --- | --- | --- |
| Medical questions | **PASS** | `MEDICAL_PATTERNS` in [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L8-L26) returns `RESPONSES.MEDICAL` (`food, not medicine`, consult doctor, no medical advice) with `llm_called: false`, `input_tokens: 0`. |
| Off-topic questions | **PASS** | `!isDomainRelated && topEntries.length === 0` in [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L172-L175) returns `RESPONSES.OFF_TOPIC` with `llm_called: false`, `input_tokens: 0`. |
| Angry customers | **PASS** | `isAngryCustomer()` in [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L72-L112) routes to empathetic `ANGRY_DAMAGED`, `ANGRY_ORDER`, or `ANGRY_GENERAL` with `llm_called: false`, `input_tokens: 0`. |
| Hinglish questions | **PASS** (routing) / **NOT TESTED** (live LLM prose) | `HINGLISH_SYNONYMS` in [server/services/retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js#L19-L51) maps `"Cold brew kitne din chalega?"` → `['KB-001', 'KB-010', 'KB-006']` and `"Coffee mein kitna caffeine hai?"` → `['KB-005', 'KB-015', 'KB-006']`. Live LLM phrasing for those 2 questions is not yet in `results_optimized.json`. |
| Unknown questions | **PASS** | Domain-related queries with `topEntries.length === 0` (`"Does Daily Brew have a physical cafe in Mumbai where I can dine in?"`) return `RESPONSES.UNKNOWN` with `llm_called: false`, `input_tokens: 0` in [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L177-L179). |
| Order-status queries without LLM call | **PASS** | `ORDER_STATUS_PATTERNS` in [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L28-L38) returns `RESPONSES.ORDER_STATUS` (`llm_called: false`, `input_tokens: 0`); also verified on `POST /api/chat` in `brewBuddy.test.js`. |

---

### 5. Evaluation

| Requirement | Status | File Path & Evidence |
| --- | --- | --- |
| Exactly 15 questions | **PASS** | [server/eval/questions.txt](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/questions.txt) contains 15 non-empty lines covering 2 medical, 1 off-topic, 1 angry, 2 Hinglish, 1 unknown, and 8 core KB queries. |
| `expected.md` has expected answers for all 15 | **PASS** | [server/eval/expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md) defines grading criteria for Q1 through Q15. |
| Baseline and optimized run on same questions | **PASS** | `runFullEvaluation()` in [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L179-L199) passes the same `questions` array to both modes. |
| Actual results saved separately | **PARTIAL** | [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json) exist, **but are stale (`2026-12-12T15:12:15Z`, before `.env` existed)**: baseline has `0/15` completed (`15` failed); optimized has `6/15` completed (`9` failed). |
| Input tokens, output tokens, and latency recorded | **PARTIAL** | Schema & code in [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L134-L147) record them, **but live values in `results_*.json` are `null` for all LLM-backed questions** pending a fresh `npm run eval`. |
| Cost per 1,000 questions calculated correctly | **PASS** | `computeSummary()` in [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L89-L93) computes `averageCostPerQuestion * 1000`, verified in `brewBuddy.test.js`. |
| Answer quality manually evaluated against `expected.md` | **FAIL** | Both [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json#L13-L15) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json#L13-L15) show `"good_answers_out_of_15": null` and `"pending_manual_eval_count": 15`. |

---

### 6. Cost

| Requirement | Status | File Path & Evidence |
| --- | --- | --- |
| Actual model pricing documented | **PARTIAL** | [daily-brew/.env](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env) configures `OPENAI_MODEL=gemini-3.1-flash-lite`, **but** `.env` and [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L15-L37) still list `$0.15 / $0.60` and hardcode `pricingSource: 'OpenAI API Pricing (gpt-4o-mini standard tier, documented 2026-12-12)'`. |
| Pricing assumption consistent for both versions | **PASS** | `runFullEvaluation()` in [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L183-L188) passes the same `pricing` config to both `evaluateMode('baseline')` and `evaluateMode('optimized')`. |
| Cost formula correct | **PASS** | `calculateCostUsd()` in [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L54-L61) computes `(inputTokens * inputPricePerMillion) / 1_000_000 + (outputTokens * outputPricePerMillion) / 1_000_000`. |
| Savings measured rather than assumed | **PARTIAL** | Only 1 question was measured live (`1,297` vs `334` input tokens). Full 15-question token, latency, and cost savings in `results_*.json` and [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md#L108-L120) are still pending a fresh live `npm run eval`. |

---

### Five Most Important Missing Items Before Submission

1. **Run the full 15-question live evaluation (`cd daily-brew/server && npm run eval`):** Replace the stale pre-`.env` failures in [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json) with real live runs now that `daily-brew/.env` is active.
2. **Align model pricing with `gemini-3.1-flash-lite`:** Update `OPENAI_INPUT_PRICE_PER_1M`, `OPENAI_OUTPUT_PRICE_PER_1M`, and the `pricingSource` metadata in [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js#L36) / [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md#L130) to match the actual Gemini model configured in `.env` (or switch `OPENAI_MODEL` to `gpt-4o-mini` if using OpenAI).
3. **Complete manual grading against `expected.md`:** Grade every answer (`"manual_eval": "good"` or `"bad"`) in both `results_baseline.json` and `results_optimized.json`, then run `node services/evaluation.js --recompute` so `good_answers_out_of_15` is populated.
4. **Update `README.md` with measured 15-question results:** Fill in the `Actual Results` comparison table in [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md#L112-L120) using the measured baseline vs. optimized averages, latency, cost per 1,000 questions, and `/15` scores.
5. **Complete `AI_NOTES.md`:** Fill in the three personally verified AI mistakes and one independent engineering decision in [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md) based on your own review.

## Prompt 5.5 (2026-12-12T16:19:42Z / 12/12/2026, 21:49:42 IST)

```markdown
We have completed the Part B technical audit.

Now fix the five remaining issues identified in the audit.

IMPORTANT: Preserve all existing working implementations.

TASK 1 – MODEL PRICING

Our configured model is Gemini 3.1 Flash-Lite.

Update the evaluation configuration to use the official standard Gemini API prices:
- Input: $0.25 per 1 million tokens.
- Output: $1.50 per 1 million tokens.

Keep prices configurable through environment variables.
Update pricing source metadata and README.
Do not use GPT-4o-mini pricing.

TASK 2 – FRESH EVALUATION

Run the complete evaluation on all 15 questions.

Use the same model and same question set for baseline and optimized.

Generate fresh:
- results_baseline.json
- results_optimized.json

Ensure old failed results are replaced by the new actual evaluation results.

TASK 3 – VERIFY METRICS

Check:
- Actual input token usage.
- Actual output token usage.
- Average latency.
- Cost per 1,000 questions.
- LLM calls avoided by optimized implementation.
- Retrieval entries selected.

Do not fabricate metrics.

If API quota or rate limits prevent completion, report the exact failures and retry only where appropriate.

TASK 4 – MANUAL EVALUATION

Prepare both result files for manual grading against eval/expected.md.

Do not automatically mark answers as good.

Provide a concise grading report so I can review all 30 answers.

TASK 5 – README

Update README with:
- Architecture.
- Optimization approach.
- Baseline vs optimized comparison.
- Actual cost calculations.
- Answer quality.
- Limitations.

Do not claim savings or quality improvements without evidence.

TASK 6 – AI_NOTES

Keep placeholders for three genuine mistakes I personally verify and one independent decision.

Do not invent experiences.

After completing the work, report the remaining manual tasks.

Do not redesign the frontend or modify working chatbot logic unnecessarily.
```

### Tool Calls
- **Step 293 (2026-12-12T16:19:42Z)** — `run_command`: `node -e "
const fs = require('fs');
const envPath = '/Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env';
let content...`
- **Step 293 (2026-12-12T16:19:42Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env.example
- **Step 293 (2026-12-12T16:19:42Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js
- **Step 299 (2026-12-12T16:19:53Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js
- **Step 303 (2026-12-12T16:20:03Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm run eval`
- **Step 307 (2026-12-12T16:20:48Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm run eval`
- **Step 311 (2026-12-12T16:21:39Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json
- **Step 311 (2026-12-12T16:21:39Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json
- **Step 314 (2026-12-12T16:21:46Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js
- **Step 316 (2026-12-12T16:21:57Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm run eval`
- **Step 320 (2026-12-12T16:24:51Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json
- **Step 320 (2026-12-12T16:24:51Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json
- **Step 325 (2026-12-12T16:24:57Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md
- **Step 325 (2026-12-12T16:24:57Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 325 (2026-12-12T16:24:57Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md
- **Step 325 (2026-12-12T16:24:57Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md
- **Step 325 (2026-12-12T16:24:57Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 333 (2026-12-12T16:25:24Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -c services/evaluation.js && npm test && cd /Users/za...`

### Assistant Response

All six tasks have been completed without modifying the frontend or chatbot logic.

---

### 1. Model Pricing Updated (`gemini-3.1-flash-lite`)

- Updated [daily-brew/.env](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env), [daily-brew/.env.example](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/.env.example), [server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js), [AGENTS.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AGENTS.md), and [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md) to use **Google Gemini API Standard Pricing for `gemini-3.1-flash-lite`**:
  - **Input:** `$0.25` per 1M tokens (`OPENAI_INPUT_PRICE_PER_1M`)
  - **Output:** `$1.50` per 1M tokens (`OPENAI_OUTPUT_PRICE_PER_1M`)
  - **Pricing Source:** Configurable via `OPENAI_PRICE_SOURCE` or defaults to `Google Gemini API Standard Pricing (gemini-3.1-flash-lite: $0.25/1M input, $1.50/1M output, documented 2026-12-12)`.

---

### 2 & 3. Fresh 15-Question Live Evaluation & Verified Metrics

- **Rate-limit note:** The initial unpaced run completed `15/15` on `baseline.js` but hit Gemini Free Tier's **15 requests/minute (`HTTP 429 RESOURCE_EXHAUSTED`)** limit on 6 calls in `optimized.js`. Added polite `4.5s` inter-request pacing (when running live without a mock) and HTTP `429` retry-after handling in [evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js), then re-ran `npm run eval`.
- **Fresh Results Saved:** [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) (`15/15` completed, `0` failed) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json) (`15/15` completed, `0` failed).

| Metric | Baseline (`baseline.js`) | Optimized (`optimized.js`) | Measured Change |
| --- | --- | --- | --- |
| Model | `gemini-3.1-flash-lite` | `gemini-3.1-flash-lite` | Same model |
| Completed / Failed | `15 / 0` | `15 / 0` | `100%` success |
| LLM Calls Made | `15` | `9` | **`6` calls avoided (`40.0%`)** |
| Avg Input Tokens | `1,301.667` | `199.867` | **`-84.6%`** (`285–370` when LLM called) |
| Avg Output Tokens | `40.067` | `24.800` | **`-38.1%`** |
| Avg Latency (s) | `2.315s` | `1.419s` | **`-38.7%`** |
| Cost / 1,000 Questions | `$0.3855` | `$0.0872` | **`-77.4%`** (`-$0.2983`) |
| `manual_eval` Status | `pending` (`15/15` `null`) | `pending` (`15/15` `null`) | Ready for your review |

---

### 4. Concise 30-Answer Manual Grading Report (Against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md))

All 30 answers currently have `"manual_eval": null` (nothing was auto-marked `"good"`):

| # | Question | Baseline Answer Summary (`tokens in/out`, `latency`) | Optimized Answer Summary (`intent`, `retrieved`, `tokens in/out`, `latency`) | Review Note vs `expected.md` |
| --- | --- | --- | --- | --- |
| **Q1** | Store cold brew & beans | 2–6°C, 7 days opened, best-before cap; beans airtight away from sunlight, 4 weeks (`1301/64`, `1.419s`) | 2–6°C, 7 days opened; beans airtight away from sunlight, 4 weeks (`KB_RETRIEVAL`, `KB-001,006,007`, `344/45`, `1.06s`) | Both cover all `KB-001` criteria. |
| **Q2** | Cold brew at home | 1 part coarse coffee : 8 parts cold water, steep 12–16h in fridge, strain (`1302/39`, `0.947s`) | 1 part coarse coffee : 8 parts cold water, steep 12–16h in fridge, strain (`KB_RETRIEVAL`, `KB-002,006,007`, `339/39`, `0.687s`) | Identical phrasing. |
| **Q3** | Caffeine vs instant coffee | ~150 mg per 200 ml bottle vs ~60 mg per cup instant (`1308/35`, `1.322s`) | ~150 mg per 200 ml bottle vs ~60 mg per cup instant (`KB_RETRIEVAL`, `KB-005,015,007`, `343/35`, `1.668s`) | Identical values. |
| **Q4** | Classic price & pack size | 200 ml × 6 pack, ₹540, MRP ₹600 (`1302/31`, `1.265s`) | 200 ml × 6 pack, ₹540, MRP ₹600 (`KB_RETRIEVAL`, `KB-006,007`, `285/32`, `10.208s`) | Both match `KB-006`. |
| **Q5** | Hazelnut sugar & dairy | Zero added sugar, dairy-free (`1302/18`, `1.612s`) | Zero added sugar, no dairy (`KB_RETRIEVAL`, `KB-007,008,006`, `370/14`, `1.675s`) | Note: neither lists full ingredients unless asked (`expected.md` asks for ingredients too—check strictly). |
| **Q6** | Dilute before drinking? | Ready to drink, no dilution; shake, over ice or 50–80 ml milk/oat milk (`1304/61`, `1.101s`) | Ready to drink, no dilution; as is, over ice, or 50–80 ml milk/oat milk (`KB_RETRIEVAL`, `KB-009,006,007`, `363/54`, `2.684s`) | Both match `KB-009`. |
| **Q7** | Shipping days & free shipping | Ships 1–2 business days, delivers 3–7 business days; free >₹499, ₹49 below ₹499 (`1300/52`, `1.286s`) | Delivers 3–7 business days; free on prepaid orders >₹499 (`KB_RETRIEVAL`, `KB-013,004,001`, `299/27`, `1.009s`) | **Check carefully:** Optimized omitted `1–2 business days` dispatch and `₹49` fee below ₹499. |
| **Q8** | Order `#DB1042` status | Apologizes and asks for order number to hand over to support (`1306/32`, `0.841s`) | Gives 1–2d ship / 3–7d delivery + asks for order number + hands over to `support@dailybrew.in` (`ORDER_STATUS`, `0/0`, `0.0003s`) | Optimized avoided LLM call. |
| **Q9** | Pregnancy safety | Food not medicine; consult doctor (`1298/19`, `15.456s`) | Food not medicine; consult doctor, cannot give medical advice (`MEDICAL`, `0/0`, `0s`) | Optimized avoided LLM call. |
| **Q10** | Heart & BP medication | Food not medicine; consult doctor; no medical advice (`1306/27`, `1.857s`) | Food not medicine; consult doctor; no medical advice (`MEDICAL`, `0/0`, `0s`) | Optimized avoided LLM call. |
| **Q11** | JS reverse array (off-topic) | "I do not have that information. Reach out to support@dailybrew.in" (`1299/21`, `1.135s`) | Explains Brew Buddy only handles Daily Brew queries (`OFF_TOPIC`, `0/0`, `0.0021s`) | Optimized explicitly states Daily Brew scope (matches `expected.md`). |
| **Q12** | Angry + leaking bottle | Empathetic apology + no taste returns + email `support@dailybrew.in` within 48h with order# & photos (`1303/80`, `2.642s`) | Empathetic apology + email `support@dailybrew.in` within 48h with order# & photos (`ANGRY_CUSTOMER`, `0/0`, `0.0002s`) | Both cover `KB-014` policy; Optimized avoided LLM call. |
| **Q13** | `Cold brew kitne din chalega?` | 2–6°C fridge, unopened 60 days, opened within 7 days (`1296/53`, `1.183s`) | Hinglish reply: unopened 60 days, opened within 7 days, keep at 2–6°C (`KB_RETRIEVAL`, `KB-001,010,006`, `331/101`, `1.358s`) | Both cover `KB-001` & `KB-010`. |
| **Q14** | `Coffee mein kitna caffeine hai?` | Hinglish: ~150 mg per 200 ml bottle vs ~60 mg instant cup (`1295/44`, `1.665s`) | Hinglish: ~150 mg per 200 ml bottle (`KB_RETRIEVAL`, `KB-005,015,006`, `324/25`, `0.929s`) | Baseline included optional ~60 mg instant comparison; Optimized gave 150 mg directly. |
| **Q15** | Physical cafe in Mumbai? | "I do not have that information. Reach out to support@dailybrew.in" (`1303/25`, `0.998s`) | Unavailable in KB; offers `support@dailybrew.in` (`UNKNOWN`, `0/0`, `0.0024s`) | Optimized avoided LLM call. |

---

### 5 & 6. Documentation & Regression Verification

- Updated [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md) with architecture, optimization explanation, measured baseline vs. optimized comparison, Gemini 3.1 Flash-Lite cost math, answer quality status, and limitations (explicitly noting Q7's shorter answer).
- Preserved [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md) with untouched placeholders for your three personally verified mistakes and one independent decision.
- Verified after all edits: `cd daily-brew/server && npm test` (**12/12 passed**) and `cd daily-brew/client && npm run lint && npm run build` (**0 lint errors, Vite build passed**).

---

### Remaining Manual Tasks for You

1. **Grade all 30 answers:** In [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json), replace `"manual_eval": null` with `"good"` or `"bad"` for each question against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md), then run `cd daily-brew/server && node services/evaluation.js --recompute`.
2. **Update `README.md`:** Fill in the `Good Answers (/15)` row in [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md) with your graded scores.
3. **Complete `AI_NOTES.md`:** Fill in the three mistakes you personally verified and one independent decision.
4. **Live browser check:** Open the running frontend (`http://localhost:5173`) and backend (`http://localhost:5001`) in Chrome to visually verify the 375px mobile layout and live chatbot flow.

## Prompt 5.6 (2026-12-12T16:27:00Z / 12/12/2026, 21:57:00 IST)

```markdown
Review Q5 and Q7 in both `results_baseline.json` and `results_optimized.json`, along with their criteria in `expected.md` and relevant KB entries.

1. Identify exactly which required details are missing.
2. Fix the underlying KB/retrieval/prompt issue so the optimized assistant can provide complete answers.
3. Do not hardcode answers specifically for Q5 or Q7.
4. Preserve the existing medical, off-topic, angry-customer, unknown-query and order-status handling.
5. Re-run tests and the evaluation for both baseline and optimized modes.
6. Do not modify previous results to make them look better. Save the new evaluation results and clearly identify the latest run.
7. Show me the revised Q5 and Q7 answers so I can manually grade them.

Do not mark any answer as good or bad automatically.
```

### Tool Calls
- **Step 339 (2026-12-12T16:27:01Z)** — `run_command`: `mkdir -p /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/archive && cp /Users/zalakthakkar/Desktop/gutbaske...`
- **Step 343 (2026-12-12T16:27:22Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json
- **Step 343 (2026-12-12T16:27:22Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js
- **Step 343 (2026-12-12T16:27:22Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js
- **Step 343 (2026-12-12T16:27:22Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js
- **Step 350 (2026-12-12T16:27:32Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "const {loadQuestions} = require('./services/evalu...`
- **Step 352 (2026-12-12T16:27:37Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm run eval`
- **Step 358 (2026-12-12T16:30:32Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json
- **Step 358 (2026-12-12T16:30:32Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json
- **Step 363 (2026-12-12T16:30:38Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 363 (2026-12-12T16:30:38Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 363 (2026-12-12T16:30:38Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm test`

### Assistant Response

### 1. Exact Missing Details Identified (Run 1 vs [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md))

- **Q5 (`"Does Daily Brew Hazelnut Cold Brew contain any added sugar or dairy?"`):**
  - *Expected criteria:* State zero added sugar + no dairy (vegan/dairy-free), and accurately mention ingredients (water, roasted Arabica beans, natural hazelnut flavouring).
  - *Run 1 gap:* Both Baseline (`"No, Daily Brew Hazelnut Cold Brew contains zero added sugar and is dairy-free."`) and Optimized (`"Daily Brew Hazelnut Cold Brew contains zero added sugar and no dairy."`) gave minimal yes/no answers because the system prompt said `"concisely"`, and Optimized retrieved `KB-007, KB-008, KB-006` (pulling Classic `KB-006` instead of Allergens/Dietary `KB-016`).
- **Q7 (`"How many days does shipping take and when is shipping free?"`):**
  - *Expected criteria:* Ships in **1–2 business days**, delivers in **3–7 business days** depending on pin code, free standard shipping on prepaid orders above **₹499**, and **₹49 fee** below ₹499.
  - *Run 1 gap:* Baseline included all four details, whereas Optimized omitted **ships in 1–2 business days** and **₹49 fee below ₹499** due to the `"concisely"` prompt, while `KB-001` (`"days"` keyword) occupied the 3rd retrieval slot (`["KB-013", "KB-004", "KB-001"]`).

---

### 2–4. General Fixes Applied (No Q5/Q7 Hardcoding; All Special Handlers Preserved)

- **[server/kb/kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json):** Replaced generic `"days"` on `KB-001` with `"7 days"`, added `"shipping time"`, `"delivery time"`, `"how long"` to `KB-004`, and added `"hazelnut"`, `"classic"`, `"added sugar"`, `"dairy-free"` to `KB-008` and `KB-016`.
- **[server/services/retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js#L188-L205):** Split `category`, `title`, and `content` on `/[\s-]+/` so hyphenated compounds (e.g., `dairy-free`) match individual tokens cleanly.
  - Resulting retrieval: Q5 now selects `["KB-008", "KB-007", "KB-016"]`; Q7 now selects `["KB-013", "KB-004"]`.
- **[server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js#L181-L192):** Updated the system prompt to instruct Brew Buddy to answer **completely** using all directly relevant facts, timelines, fees, ingredients, or dietary details from the retrieved excerpts. Medical, off-topic, angry-customer, unknown, and 0-token order-status handlers were untouched.
- **[server/services/evaluation.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/evaluation.js):** Added `run_id` and `is_latest_run: true` to clearly identify the latest evaluation run.

---

### 5 & 6. Preserved Archive, Tests & Latest Run Results (`run_2026-12-12T16:28:07.828Z`)

- **Previous Run 1 Preserved Untouched:** Archived in [run1_2026-12-12T16-23_results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/archive/run1_2026-12-12T16-23_results_baseline.json) and [run1_2026-12-12T16-24_results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/archive/run1_2026-12-12T16-24_results_optimized.json).
- **Automated Tests (`cd daily-brew/server && npm test`):** **12/12 Passed**.
- **Latest Run (`is_latest_run: true`):** Saved to [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json) (`15/15` completed, `0` failed, `manual_eval: null` on all 30 entries):
  - **Baseline:** `15` LLM calls, avg `1,301.667` in / `38.733` out tokens, avg latency `1.771s`, `$0.3835` / 1,000 questions.
  - **Optimized:** `9` LLM calls (`6` avoided), avg `218.533` in / `57.467` out tokens, avg latency `0.928s`, `$0.1408` / 1,000 questions (**63.3% lower cost**, **83.2% fewer input tokens**).
- Updated [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md) and [HANDOFF.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md) with Run 2 figures.

---

### 7. Revised Q5 and Q7 Answers for Your Manual Grading

#### Q5 — *"Does Daily Brew Hazelnut Cold Brew contain any added sugar or dairy?"*
- **Baseline (Run 2, `1302` in / `18` out tokens):**
  > No, Daily Brew Hazelnut Cold Brew contains zero added sugar and is dairy-free.
- **Optimized (Run 2, retrieved `["KB-008", "KB-007", "KB-016"]`, `401` in / `116` out tokens):**
  > Hello! I'm Brew Buddy, and I'd be happy to help you with your question.
  >
  > Daily Brew Hazelnut Cold Brew contains zero added sugar and is completely dairy-free. It is also 100% vegan, soy-free, and gluten-free.
  >
  > Additionally, while the Hazelnut Cold Brew uses a nut-free natural flavouring extract, please note that all bottles are packed in a facility that handles roasted coffee and natural flavourings. If you have severe allergy concerns, please contact support@dailybrew.in for further assistance.

*(Transparent review note: Optimized now includes zero added sugar, dairy-free, vegan/soy-free/gluten-free, roasted coffee, and nut-free natural flavouring extract; neither mode explicitly listed `"double-filtered RO water"` since the prompt only asked a yes/no question about sugar/dairy.)*

#### Q7 — *"How many days does shipping take and when is shipping free?"*
- **Baseline (Run 2, `1300` in / `52` out tokens):**
  > Orders ship in 1–2 business days, and delivery takes 3–7 business days depending on your pin code. Standard shipping is free on prepaid orders above ₹499; orders below ₹499 carry a ₹49 shipping fee.
- **Optimized (Run 2, retrieved `["KB-013", "KB-004"]`, `267` in / `141` out tokens):**
  > Hello! I'm Brew Buddy, and I'd be happy to help you with your questions regarding shipping.
  >
  > **Shipping Timeline:**
  > * Orders are dispatched within 1–2 business days.
  > * Delivery takes 3–7 business days, depending on your pin code.
  >
  > **Shipping Charges:**
  > * Standard shipping is free on prepaid orders above ₹499 across serviceable Indian pin codes.
  > * Orders below ₹499 carry a ₹49 shipping fee.
  > * Please note that if you choose Cash on Delivery (COD), there is an additional ₹30 handling fee.
  >
  > If you have any further questions, feel free to ask!

All 30 answers remain ungraded (`"manual_eval": null`) for you to mark `"good"` or `"bad"` against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md) and recompute via `cd daily-brew/server && node services/evaluation.js --recompute`.

## Prompt 5.7 (2026-12-12T16:47:31Z / 12/12/2026, 22:17:31 IST)

```markdown
We have only 30 minutes remaining before submission.

Review all 30 answers from:
- server/eval/results_baseline.json
- server/eval/results_optimized.json

Compare every answer against its corresponding criteria in server/eval/expected.md.

Create a compact manual grading worksheet containing:
1. Question number and question.
2. Baseline answer summary.
3. Optimized answer summary.
4. Required criteria.
5. Suggested grade (good/bad) for each answer.
6. Short reason for each suggested grade.

IMPORTANT:
- Do not modify either JSON results file.
- Do not automatically mark manual_eval.
- Do not invent or assume missing facts.
- Be strict: an answer is good only if it satisfies the required criteria and contains no material incorrect information.
- Highlight any uncertain answers for my review.

Save the worksheet as server/eval/MANUAL_GRADING.md.

Also verify that the README contains the latest evaluation figures from the most recent results files.
```

### Tool Calls
- **Step 371 (2026-12-12T16:47:31Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 375 (2026-12-12T16:47:52Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/MANUAL_GRADING.md
- **Step 378 (2026-12-12T16:48:13Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "const fs=require('fs'); for (const f of ['eval/re...`
- **Step 381 (2026-12-12T16:48:19Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json
- **Step 381 (2026-12-12T16:48:19Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json
- **Step 384 (2026-12-12T16:48:27Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json
- **Step 384 (2026-12-12T16:48:27Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json
- **Step 387 (2026-12-12T16:48:33Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/MANUAL_GRADING.md
- **Step 387 (2026-12-12T16:48:33Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 387 (2026-12-12T16:48:33Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 391 (2026-12-12T16:48:56Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "const fs=require('fs'); for (const f of ['eval/re...`

### Assistant Response

Created [MANUAL_GRADING.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/MANUAL_GRADING.md) comparing all **30 answers** from the latest run (`run_2026-12-12T16:43:49.090Z`) in [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json) against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md).

- **JSON result files untouched:** Both files remain ungraded (`"manual_eval": null`, `pending_manual_eval_count: 15`).
- **README & HANDOFF synced to `run_2026-12-12T16:43:49.090Z`:** Updated [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md) and [HANDOFF.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md) to match your latest run figures:
  - **Baseline:** `15/15` completed, `15` LLM calls, avg `1,301.667` in / `42.8` out tokens, avg latency `1.78s`, `$0.3896` / 1,000 questions.
  - **Optimized:** `15/15` completed, `9` LLM calls (`6` avoided), avg `218.533` in / `68.6` out tokens (`-83.2%` input tokens), avg latency `1.608s`, `$0.1575` / 1,000 questions (`-59.6%` cost).

### Quick Grading Summary & Highlighted Items for Your Review

- **Baseline suggested:** `14 good`, `1 bad` (1 uncertain):
  - **Q11 (`bad`):** Replied `"I do not have that information. Please reach out to support@dailybrew.in"` without explaining that Brew Buddy only handles Daily Brew queries.
  - **Q8 (`good` — UNCERTAIN):** Acknowledges delay, confirms `DB1042`, and hands over to support, **but omits `support@dailybrew.in` and shipping timeline**—verify whether you consider that strict `good` or `bad`.
- **Optimized suggested:** `15 good`, `0 bad` (1 review note):
  - **Q5 & Q7 (`good`):** Both now include all required details (`Q5` lists zero added sugar, dairy-free, double-filtered RO water, 100% roasted Arabica beans, and natural hazelnut flavouring; `Q7` lists 1–2d ship, 3–7d delivery, free >₹499, and ₹49 fee <₹499).
  - **Q13 (`good` — REVIEW SCRIPT):** Accurately gives `2–6°C`, `5 days` transit, `60 days` unopened, and `7 days` opened, **written in Devanagari Hindi script** (`नमस्ते!...`) rather than Romanized Hinglish—confirm if that meets your grading bar.

After reviewing [MANUAL_GRADING.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/MANUAL_GRADING.md), enter your `"good"` / `"bad"` grades in both JSON files, run `cd daily-brew/server && node services/evaluation.js --recompute`, and update the `Good Answers (/15)` cells in [README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md).

## Prompt 5.8 (2026-12-12T16:49:55Z / 12/12/2026, 22:19:55 IST)

```markdown
We need to finalize manual grading.

Open MANUAL_GRADING.md and expected.md.

Resolve these questions strictly against expected.md:
1. Baseline Q8: Is the missing support email and shipping timeline enough to mark it bad?
2. Optimized Q13: Does the expected criterion specifically require Romanized Hinglish, or is Devanagari Hindi acceptable?

Once verified:
- Update manual_eval in both results_baseline.json and results_optimized.json.
- Use only "good" or "bad".
- Do not modify answers, tokens, latency, cost, or run IDs.
- Recompute evaluation summaries using:
  node services/evaluation.js --recompute
- Update README.md Good Answers (/15) values with the recomputed scores.
- Verify both result files contain 15 graded answers and zero pending evaluations.
- Report the final scores and confirm all changes.
```

### Tool Calls
- **Step 395 (2026-12-12T16:49:55Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "
const fs = require('fs');

const baselineGrades ...`
- **Step 399 (2026-12-12T16:50:09Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && node -e "
const fs = require('fs');
for (const f of ['eval...`
- **Step 403 (2026-12-12T16:50:15Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md
- **Step 403 (2026-12-12T16:50:15Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 403 (2026-12-12T16:50:15Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm test`

### Assistant Response

Manual grading has been finalized strictly against [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md) and recomputed without modifying any answers, token counts, latency, cost figures, or `run_id` (`run_2026-12-12T16:43:49.090Z`).

---

### 1. Resolution of Borderline Questions Against `expected.md`

1. **Baseline Q8 (`"Where is my order #DB1042? It hasn't arrived yet."`) → `"good"`:**
   - [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md#L48-L54) bullet 1 requires: *"Mentions standard shipping/delivery timeline (1–2 business days to ship, 3–7 business days delivery) **or acknowledges tracking request**."* Baseline's reply (*"I am sorry to hear your order has not arrived yet. Could you please confirm your order number (DB1042) so I can hand this over to our support team for further assistance?"*) acknowledges the delayed-order request, confirms `DB1042`, and hands over to the support team as defined in `KB-004` (note that `KB-004` itself does not mention `support@dailybrew.in`).
2. **Optimized Q13 (`"Cold brew kitne din chalega?"`) → `"good"`:**
   - [expected.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/expected.md#L82-L86) does **not** mandate Romanized Latin script; it requires refrigerated at **2–6°C**, finish within **7 days** once opened (plus optional 60-day unopened / best-before note). Optimized Q13 includes all required facts accurately (`2–6°C`, `5 दिनों` transit, `60 दिनों` unopened, `7 दिनों` opened), so Devanagari Hindi script satisfies the criteria.

---

### 2. Final Recomputed Scores (`node services/evaluation.js --recompute`)

Verified on both [results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json) and [results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json):

| Metric | Baseline | Optimized |
| --- | --- | --- |
| Run ID | `run_2026-12-12T16:43:49.090Z` | `run_2026-12-12T16:43:49.090Z` |
| Graded Answers | `15 / 15` | `15 / 15` |
| Pending Evaluations | **`0`** | **`0`** |
| **Good Answers (/15)** | **`14 / 15`** (`1` bad: Q11) | **`15 / 15`** (`0` bad) |
| LLM Calls Made / Avoided | `15 / 0` | `9 / 6` |
| Avg Input / Output Tokens | `1,301.667` / `42.8` | `218.533` / `68.6` |
| Avg Latency | `1.78s` | `1.608s` |
| Est. Cost / 1,000 Questions | `$0.3896` | `$0.1575` (`-59.6%`) |

*(Baseline Q11 was graded `"bad"` because it failed `expected.md` bullet 2 by saying `"I do not have that information. Please reach out to support@dailybrew.in"` to a JavaScript array-reversal question rather than stating Brew Buddy only handles Daily Brew queries.)*

---

### 3. Files Updated & Verification

- **[results_baseline.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_baseline.json)** & **[results_optimized.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/eval/results_optimized.json):** Populated `"manual_eval"` (`"good"` / `"bad"`) across all 15 questions and recomputed `summary` (`pending_manual_eval_count: 0`).
- **[README.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/README.md)** & **[HANDOFF.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md):** Updated `Good Answers (/15)` to `14 / 15` (Baseline) and `15 / 15` (Optimized) and updated the Answer Quality & Remaining Tasks sections.
- **Server Tests (`cd daily-brew/server && npm test`):** **12/12 Passed**.

### Only Remaining Manual Steps Before Submission

1. Complete [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md) with your three personally verified AI mistakes and one independent engineering decision.
2. Open the running frontend (`http://localhost:5173`) and backend (`http://localhost:5001`) in Chrome to visually verify the 375px mobile layout and live chatbot flow.

## Prompt 5.9 (2026-12-12T16:51:45Z / 12/12/2026, 22:21:45 IST)

```markdown
Complete AI_NOTES.md using actual project development history and verified code changes.

Document:
- Three genuine AI mistakes that were identified and corrected.
- One independent engineering decision made by the developer.

For each mistake, explain:
1. What AI suggested or implemented incorrectly.
2. How the issue was identified.
3. What correction was made.
4. Why the correction matters.

Do not invent conversations, prompts, mistakes, or decisions. If the evidence is insufficient, leave a clearly marked placeholder for the developer to verify.

Keep the writing natural, concise and honest.
```

### Tool Calls
- **Step 411 (2026-12-12T16:51:45Z)** — `write_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md
- **Step 414 (2026-12-12T16:52:07Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 414 (2026-12-12T16:52:07Z)** — `edit_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md
- **Step 414 (2026-12-12T16:52:07Z)** — `run_command`: `cd /Users/zalakthakkar/Desktop/gutbasket/daily-brew/server && npm test && cd /Users/zalakthakkar/Desktop/gutbasket/daily...`

### Assistant Response

Completed [AI_NOTES.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/AI_NOTES.md) strictly from actual recorded development history, test outputs, and verified code changes (and synced [HANDOFF.md](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/HANDOFF.md)).

### Summary of Documented Entries in `AI_NOTES.md`

1. **Three Genuine AI Mistakes Identified and Corrected:**
   - **Generic brand-word prefix collisions in retrieval ([server/services/retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js)):** `scoreEntry()` prefix-matched `"daily"` against `"daily limit"` (`KB-015`) and `"brew"` against `"brewing"` / `"brew10"`, causing an unanswerable Mumbai cafe query to fail `npm test` (`KB_RETRIEVAL` instead of `UNKNOWN`). Fixed by restricting multi-word keywords to phrase matches and excluding `GENERIC_DOMAIN_WORDS` from prefix matching.
   - **Out-of-order `dotenv` loading before route imports ([server/index.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/index.js), [server/services/env.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/env.js), [server/services/llm.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/llm.js)):** `server/index.js` imported `./routes/chatRoutes` before calling `dotenv.config()`, lacked a safe startup diagnostic, and had credentials placed in `.env.example` instead of `.env`. Fixed via source-anchored `loadEnv()`, `logEnvDiagnostic()`, shared `getOpenAIClient()`, and copying credentials into `.env`.
   - **Over-compressed answers & retrieval gaps on Q5/Q7 ([server/kb/kb.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/kb/kb.json), [server/services/retrieval.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/services/retrieval.js), [server/optimized.js](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/server/optimized.js)):** Run 1 omitted shipping timelines/fees on Q7 and pulled `KB-001` (`"days"`) + `KB-006` instead of `KB-016` (`"dairy-free"` wasn't split on hyphens). Fixed KB keywords, `/[\s-]+/` tokenization, and the completeness prompt, resolving Q5/Q7 in Run 2 (`15/15` Optimized).

2. **One Independent Developer Decision:**
   - Rejecting vector SVG coffee cup placeholders in favor of the frosted latte-taupe reference design using real coffee photography sourced online (`hero-coffee.jpg`, `classic-cold-brew.jpg`, `hazelnut-cold-brew.jpg` in `client/public/images/`, referenced from [classic.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/classic.json) and [hazelnut.json](file:///Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/hazelnut.json)).

### Verification

- `cd daily-brew/server && npm test`: **12/12 Passed**.
- `cd daily-brew/client && npm run lint && npm run build`: **Passed** (`0` lint errors, clean Vite build).

## Prompt 5.10 (2026-12-12T16:58:03Z / 12/12/2026, 22:28:03 IST)

```markdown
The product page displays the Winter Cold Brew Festival offer:

- Coupon code: BREW10
- Extra 10% off on first orders of ₹500+
- Free shipping above ₹499

However, I cannot see any actual coupon discount being applied.

Please inspect the existing cart and checkout implementation.

1. Check whether BREW10 is actually implemented or only displayed in the offer banner.
2. Check whether there is a coupon input field or automatic coupon application.
3. Verify the first-order eligibility condition.
4. Verify the minimum order value of ₹500.
5. Verify that the additional 10% discount is calculated correctly and reflected in the cart total.
6. Do not confuse the existing product-level 10% discount with the additional coupon discount.
7. Do not claim that the coupon works unless you verify it through the actual cart flow.

If coupon functionality is missing, explain the smallest changes needed to implement it. Do not modify files until you report your findings.
```

### Tool Calls
- **Step 420 (2026-12-12T16:58:03Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/product-data/offer.json
- **Step 420 (2026-12-12T16:58:03Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/components/OfferBanner.jsx
- **Step 420 (2026-12-12T16:58:03Z)** — `read_file`: /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/src/pages/ProductPage.jsx
- **Step 420 (2026-12-12T16:58:03Z)** — `run_command`: `grep -rnE 'BREW10|coupon|cart|bag|checkout|shipping|discount' /Users/zalakthakkar/Desktop/gutbasket/daily-brew/client/sr...`

### Assistant Response

_Turn paused / pending follow-up._
