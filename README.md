# Daily Brew — Cold Brew Storefront & Brew Buddy AI Assistant

Full-stack JavaScript MVP (React + Vite frontend, Node.js + Express backend, JSON data storage) implementing **Part B (Brew Buddy AI Assistant)** and **Part A (Product Page Template + Offer Banner)**. Part C (Order Tracking Tool) was not selected and is excluded.

---

## Features

### Part B — Brew Buddy AI Assistant (Mandatory)
- **Structured Knowledge Base (`server/kb/kb.json`):** 16 consistent entries (`KB-001` through `KB-016`) covering storage, home brewing, medical safety, order timelines, caffeine, products, ingredients, serving instructions, offers, discounts, shipping, returns, and allergens.
- **Naive Baseline (`server/baseline.js`):** Injects the entire KB into every system prompt and calls the LLM for every question.
- **Optimized Assistant (`server/optimized.js` + `server/services/retrieval.js`):**
  - Lowercase normalization, tokenization, stopword filtering, and Hinglish keyword expansion (e.g. `cold brew kitne din chalega?`, `coffee mein kitna caffeine hai?`).
  - Ranks KB entries by relevance and retrieves only the **top 2–3** relevant entries for the LLM prompt.
  - Safe zero-token short-circuit handling for **Medical** (pregnancy, heart conditions, medications), **Order Status** (asks for order number & hands over to support), **Angry Customers** (empathetic response + relevant policy), **Off-Topic**, and **Unanswerable** queries.
- **Shared Env & LLM Layer (`server/services/env.js` + `server/services/llm.js`):** Source-anchored root `.env` loading, safe startup diagnostics (never prints secrets), and a shared configured OpenAI SDK client pointing to the configured OpenAI-compatible provider (`gemini-3.1-flash-lite` via Google's OpenAI-compatible endpoint).
- **Evaluation Pipeline (`server/services/evaluation.js`):** Runs both baseline and optimized modes across 15 questions (`server/eval/questions.txt`), saves `results_baseline.json` and `results_optimized.json`, tracks actual tokens/latency/LLM calls avoided, and estimates cost per 1,000 questions.

### Part A — Product Page Template & Offer Banner
- **Data-Driven Product Template (`client/src/pages/ProductPage.jsx`):** Renders both `product-data/classic.json` (₹540 / MRP ₹600, 200 ml × 6 pack) and `product-data/hazelnut.json` (₹570 / MRP ₹630, 200 ml × 6 pack) from JSON without hardcoded product copy or imagery in JSX.
- **Product Sections:** Interactive Classic/Hazelnut switcher, pricing & savings, 3 benefits, ingredients, serving instructions, 4 interactive FAQs, customer reviews, and local coffee photography in `client/public/images/`.
- **Date-Gated Offer Banner (`client/src/components/OfferBanner.jsx`):** Loads `product-data/offer.json` and hides automatically outside `[startDate, endDate]`.
- **Interactive Chatbot (`client/src/components/Chatbot.jsx`):** Connects to `POST /api/chat`, displays loading and error states, and shows token/latency metrics per response.

---

## Architecture & Optimization Approach

```text
React + Vite (client/, port 5173)
  ├── Loads product-data/{classic,hazelnut,offer}.json + public/images/*.jpg
  └── POST ${VITE_API_BASE_URL}/api/chat
        │
        ▼
Express API (server/, port 5001)
  ├── services/env.js -> loads daily-brew/.env before routes/LLM init
  ├── POST /api/chat -> optimized.js
  │     ├── 1. Special Cases (Medical, Angry, Order Status) -> fixed safe response (0 LLM tokens)
  │     ├── 2. Retrieval (retrieval.js): lowercase, tokenize, Hinglish expansion, score & rank top 2–3 KB entries
  │     ├── 3. Domain Gate: Off-Topic / Unknown -> fixed safe response (0 LLM tokens)
  │     └── 4. LLM Call (services/llm.js -> gemini-3.1-flash-lite) with ONLY top 2–3 KB excerpts
  └── GET /api/health
```

**Why this reduces tokens and cost:**
1. On KB-backed queries (`9/15` in the evaluation set), only the top 2–3 ranked entries (`285–370` input tokens) are sent instead of all 16 entries (`1,295–1,308` input tokens).
2. On deterministic safety, order-handover, angry-customer, off-topic, and out-of-KB queries (`6/15` in the evaluation set), the LLM is not called at all (`0` tokens).

---

## Installation

```bash
# 1. Backend dependencies
cd daily-brew/server
npm install

# 2. Frontend dependencies
cd ../client
npm install
```

### Environment Configuration

1. Copy the root `.env.example` to `daily-brew/.env` and set your API credentials:
   ```env
   OPENAI_API_KEY=your_api_key_here
   OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
   OPENAI_MODEL=gemini-3.1-flash-lite
   OPENAI_INPUT_PRICE_PER_1M=0.25
   OPENAI_OUTPUT_PRICE_PER_1M=1.50
   PORT=5001
   ```
2. Optionally copy `daily-brew/client/.env.example` to `daily-brew/client/.env` if running the backend on a non-default URL:
   ```env
   VITE_API_BASE_URL=http://localhost:5001
   ```

---

## How to Run (Separately)

**Terminal 1 — Backend:**
```bash
cd daily-brew/server
npm run dev   # or: npm start
```
Server runs on `http://localhost:5001`.

**Terminal 2 — Frontend:**
```bash
cd daily-brew/client
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## Evaluation Methodology

Both `baseline.js` and `optimized.js` are evaluated against the exact same 15 questions in `server/eval/questions.txt` (2 medical, 1 off-topic, 1 angry customer, 2 Hinglish, 1 unanswerable, and 8 core product/brewing/storage/caffeine/order questions) using the same `gemini-3.1-flash-lite` model and grading rubric in `server/eval/expected.md`.

Run evaluation:
```bash
cd daily-brew/server
npm run eval
```

After reviewing all 30 responses in `server/eval/results_baseline.json` and `server/eval/results_optimized.json` against `server/eval/expected.md`, set `"manual_eval": "good"` or `"bad"` for each question and recompute summaries:
```bash
node services/evaluation.js --recompute
```

---

## Baseline vs Optimized Comparison (Measured Results)

Measured on **2026-12-12** (`run_id`: `run_2026-12-12T16:43:49.090Z`, `is_latest_run: true`) across all 15 questions using `gemini-3.1-flash-lite` (`results_baseline.json` and `results_optimized.json`; the earlier pre-fix run is preserved untouched in `server/eval/archive/`):

| Metric | Baseline (`baseline.js`) | Optimized (`optimized.js`) | Measured Difference |
| --- | --- | --- | --- |
| Total Questions | 15 | 15 | Same 15-question set |
| Completed Calls / Failures | 15 / 0 | 15 / 0 | 100% completion |
| LLM Calls Made | 15 | 9 | **6 LLM calls avoided (40.0%)** |
| Average Input Tokens | `1,301.667` | `218.533` | **-83.2%** (`-1,083.13` tokens/query) |
| Average Output Tokens | `42.800` | `68.600` | `+60.3%` (more complete answers on retrieved queries) |
| Average Latency (s) | `1.780s` | `1.608s` | **-9.7%** (`-0.172s`/query) |
| Estimated Cost / 1,000 Questions | `$0.3896` | `$0.1575` | **-59.6%** (`-$0.2321` / 1,000 queries) |
| Good Answers (/15) | **14 / 15** (`1` bad: Q11) | **15 / 15** (`0` bad) | `+1` good answer (`100%` pass) |

---

## Actual Cost Calculations

Configured in `server/services/evaluation.js` via `OPENAI_INPUT_PRICE_PER_1M` and `OPENAI_OUTPUT_PRICE_PER_1M`:
- **Model & Pricing Source:** Google Gemini API Standard Pricing for `gemini-3.1-flash-lite` (**$0.25** per 1M input tokens, **$1.50** per 1M output tokens, documented `2026-12-12`).
- **Formula:**
  - `Input cost = (avg_input_tokens × 0.25) / 1,000,000`
  - `Output cost = (avg_output_tokens × 1.50) / 1,000,000`
  - `Cost per 1,000 questions = (Input cost + Output cost) × 1,000`
- **Baseline:** `((1301.667 × 0.25) + (42.8 × 1.50)) / 1,000 = $0.3254 + $0.0642 = $0.3896` per 1,000 questions.
- **Optimized:** `((218.533 × 0.25) + (68.6 × 1.50)) / 1,000 = $0.0546 + $0.1029 = $0.1575` per 1,000 questions.

---

## Answer Quality

- All 30 answers (`15` Baseline, `15` Optimized) in `server/eval/results_baseline.json` and `server/eval/results_optimized.json` have been manually graded against `server/eval/expected.md` (`pending_manual_eval_count: 0`) and recomputed via `node services/evaluation.js --recompute`:
  - **Baseline (`14 / 15` good, `1` bad):** Passed Q1–Q10 and Q12–Q15 (including Q8, which acknowledges the delayed order, confirms `DB1042`, and hands over to support per `KB-004`). Failed **Q11** because it replied `"I do not have that information. Please reach out to support@dailybrew.in"` to a JavaScript array-reversal question instead of stating that Brew Buddy only handles Daily Brew queries.
  - **Optimized (`15 / 15` good, `0` bad):** Satisfied all `expected.md` criteria across all 15 questions, including all special-case 0-token handlers and Hinglish storage/caffeine queries (Q13 answered accurately in Devanagari Hindi script, which satisfies all `expected.md` criteria).

---

## AI Usage & Code Verification

- **Tool:** Google Antigravity IDE agent, with actual session transcripts and chronological Markdown logs preserved in `ai-logs/`.
- **Verification:** `node -c` syntax checks, `12/12` `node:test` cases (`npm test`), `npm run lint` + `npm run build` on the React client, live `POST /api/chat` verification, and the full 15-question `npm run eval` run against `gemini-3.1-flash-lite`.
- **Human Review:** Candidate review notes and independent decisions are tracked in `AI_NOTES.md`.

---

## Limitations

- Keyword-based retrieval does not understand deep semantic paraphrases beyond normalized tokens, stem prefixes, and the configured Hinglish synonym table.
- Because `optimized.js` instructs the LLM to include all relevant facts/dietary details from the retrieved chunks for completeness, average output tokens rose to `68.6` (`$0.1575` per 1,000 questions), still **59.6% lower cost** than baseline (`$0.3896` per 1,000 questions).
- Gemini Free Tier imposes a 15 requests/minute limit, so the live evaluation runner paces LLM requests (`4.5s` delay + HTTP 429 retry-after) to complete all 24 live LLM calls cleanly.
- Angry-customer, medical, and order-status detection uses deterministic rules/patterns; edge-case phrasings not covered by those patterns fall through to KB retrieval.
- Chat history is single-turn per request (no multi-turn conversation memory).
- Storefront bag state ("Add Pack") is client-side only because Part C checkout/order tracking was excluded.

---

## What I Would Improve With Another Week

1. Add lightweight hybrid retrieval (BM25 + local embedding fallback) for richer Hinglish and paraphrase recall.
2. Add multi-turn session context in `/api/chat` while capping history tokens.
3. Add Playwright end-to-end visual regression tests at 375px and 1280px viewports.
4. Add an admin UI to edit `kb.json` and grade `results_*.json` against `expected.md` directly in the browser.
