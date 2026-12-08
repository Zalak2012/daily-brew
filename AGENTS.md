# AGENTS.md — Daily Brew Take-Home Project Guide

This document is the tool-independent source of truth for any developer or AI coding assistant (Antigravity, Cursor, VS Code, etc.) working on **Daily Brew**.

## 1. Project Overview

Daily Brew is an MVP e-commerce product storefront and AI customer support assistant ("Brew Buddy") built for the Daily Brew take-home assignment:
- **Part B (Mandatory):** Brew Buddy AI Assistant comparing a naive full-KB baseline (`server/baseline.js`) against an optimized keyword-retrieval + safety-routed implementation (`server/optimized.js`).
- **Part A (Selected):** Data-driven React Product Page template (`client/src/pages/ProductPage.jsx`) + date-controlled Offer Banner (`client/src/components/OfferBanner.jsx`) rendering `product-data/classic.json`, `product-data/hazelnut.json`, and `product-data/offer.json`.
- **Part C (Not Selected):** Order Tracking Tool — intentionally NOT implemented.

## 2. Folder Structure

```text
daily-brew/
├── client/                         # React + Vite frontend (ESM)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chatbot.jsx         # Interactive Brew Buddy chat widget
│   │   │   ├── CoffeeVisuals.jsx   # SVG coffee cup, bean & icon visuals
│   │   │   ├── OfferBanner.jsx     # Date-gated promotional banner
│   │   │   └── ProductCard.jsx     # Product summary card + floating price pill
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Brand showcase & product selector
│   │   │   └── ProductPage.jsx     # Reusable product detail template
│   │   ├── utils/
│   │   │   └── offerVisibility.js  # Pure date-window check helper
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css               # Mobile-first frosted latte & espresso CSS
│   ├── .env.example
│   ├── vite.config.js              # Allows importing ../product-data/*.json
│   └── package.json
├── server/                         # Node.js + Express backend (CommonJS)
│   ├── eval/
│   │   ├── archive/                # Preserved Run 1 pre-fix results
│   │   ├── questions.txt           # Exact 15 evaluation questions
│   │   ├── expected.md             # Manual grading rubric
│   │   ├── MANUAL_GRADING.md       # 30-answer grading worksheet
│   │   ├── results_baseline.json
│   │   └── results_optimized.json
│   ├── kb/
│   │   └── kb.json                 # 16 structured KB entries (KB-001..KB-016)
│   ├── routes/
│   │   └── chatRoutes.js           # POST /api/chat endpoint
│   ├── services/
│   │   ├── env.js                  # Source-anchored root .env loader & safe diagnostics
│   │   ├── llm.js                  # OpenAI Node.js SDK wrapper + shared client
│   │   ├── retrieval.js            # Normalization, tokenization, Hinglish & scoring
│   │   └── evaluation.js           # 15-question eval runner & cost calculator
│   ├── tests/
│   │   ├── brewBuddy.test.js
│   │   └── productAndOffer.test.js
│   ├── baseline.js                 # Naive full-KB baseline
│   ├── optimized.js                # Retrieval + deterministic safety/handover router
│   ├── index.js                    # Express app entry point
│   └── package.json
├── product-data/
│   ├── classic.json
│   ├── hazelnut.json
│   └── offer.json
├── ai-logs/
│   ├── README.md                   # Log structure, tool attribution & actual dates
│   ├── session-transcript.json     # Valid JSON export of Antigravity transcript
│   └── session-01..05-*.md         # Readable chronological Markdown session logs
├── .env.example
├── .gitignore
├── AGENTS.md
├── AI_NOTES.md
├── HANDOFF.md
└── README.md
```

## 3. Technologies

- **Language:** JavaScript only (no TypeScript, no Python).
- **Frontend:** React 19, Vite 8, CSS (no external UI framework).
- **Backend:** Node.js (v22+), Express 5, `openai` Node.js SDK, `cors`, `dotenv`.
- **Data:** Local JSON files (`server/kb/kb.json`, `product-data/*.json`). No MongoDB.
- **Testing:** Node.js built-in `node:test` and `node:assert/strict`.

## 4. Setup & Run Commands

```bash
# Install dependencies (if not already installed)
cd daily-brew/server && npm install
cd ../client && npm install

# Run backend in dev mode with nodemon (default http://localhost:5001)
cd daily-brew/server && npm run dev

# Or run backend directly
cd daily-brew/server && npm start

# Run frontend in a separate terminal (default http://localhost:5173)
cd daily-brew/client && npm run dev
```

## 5. Environment Variables

Copy `.env.example` to `daily-brew/.env` (loaded explicitly via `path.resolve(__dirname, '../../.env')` in `server/services/env.js` regardless of working directory):
- `OPENAI_API_KEY` — Required for live LLM calls.
- `OPENAI_BASE_URL` — Optional OpenAI-compatible base URL (configured for Gemini OpenAI-compatible endpoint in `.env.example`).
- `OPENAI_MODEL` — Model name (default `gemini-3.1-flash-lite`; used by both baseline and optimized).
- `OPENAI_INPUT_PRICE_PER_1M` / `OPENAI_OUTPUT_PRICE_PER_1M` — USD pricing per 1M tokens for cost estimation (defaults `$0.25` input / `$1.50` output for Gemini 3.1 Flash-Lite).
- `PORT` — Backend server port (default `5001`).

Client `.env` (`daily-brew/client/.env`):
- `VITE_API_BASE_URL` — Backend URL (default `http://localhost:5001`).

## 6. Coding Conventions

- Keep `server/` in CommonJS (`require`/`module.exports`) and `client/` in ESM (`import`/`export`).
- Always load `require('./services/env').loadEnv()` before initializing routes, LLM config, or OpenAI clients.
- Never log secret values; use `logEnvDiagnostic()` to log only key presence, model, and baseURL.
- Never hardcode API keys or product-specific copy in JSX. All product text must live in `product-data/*.json`.
- Never fabricate token counts or test results. Report missing usage or failed calls explicitly.
- Keep `server/baseline.js` genuinely naive (full KB in every prompt, LLM called for every question).

## 7. Testing & Evaluation Commands

```bash
# Syntax check all server JS files
cd daily-brew/server && for f in index.js baseline.js optimized.js routes/*.js services/*.js tests/*.js; do node -c "$f"; done

# Run server unit & integration tests
cd daily-brew/server && npm test

# Run baseline vs optimized evaluation over all 15 questions
cd daily-brew/server && npm run eval

# Recompute summaries after manual_eval ("good"/"bad") grading
cd daily-brew/server && node services/evaluation.js --recompute

# Lint and build client
cd daily-brew/client && npm run lint && npm run build
```

## 8. Important Implementation Decisions

1. **Centralized Source-Anchored Env Loading (`server/services/env.js`) & Shared Client (`server/services/llm.js`):**
   `index.js` loads `daily-brew/.env` before importing routes or LLM modules, clears blank `OPENAI_API_KEY=""` values before `dotenv.config()`, and shares `getOpenAIClient()` across both `baseline.js` and `optimized.js`.
2. **Deterministic Safety & Short-Circuit Routing in `optimized.js`:**
   Medical safety, angry customer empathy/damaged-bottle policy, order-status handover, off-topic rejections, and unanswerable domain queries are handled before invoking the LLM, avoiding hallucinations and saving 100% of tokens on those queries.
3. **Generic Brand Word Weighting in `retrieval.js`:**
   Words like `daily`, `brew`, `coffee`, `cold` receive low weight (`0.2–0.3`) and are excluded from prefix-stem matching so queries like `"Does Daily Brew have a physical cafe in Mumbai?"` do not falsely match `brewing` or `brew10`.
4. **Configurable Pricing & Honest Reporting in `evaluation.js`:**
   Model pricing defaults to Gemini 3.1 Flash-Lite (`$0.25` input / `$1.50` output per 1M tokens, documented 2026-12-12) and failed API calls are preserved in `results_*.json` with `measurement_status` indicating whether measurements are completed or pending. Includes polite rate-limit pacing (`4.5s`) and HTTP 429 retry handling for live runs.
