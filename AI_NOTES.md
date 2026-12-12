# AI_NOTES.md — Engineering Review & Decisions

All entries below are based directly on this project's recorded development history (`ai-logs/`), test outputs, and verified code changes.

---

## 1. Three Genuine AI Mistakes Identified and Corrected

### Mistake 1: Generic Brand Words Triggering Prefix Matches in Retrieval (`server/services/retrieval.js`)
1. **What AI implemented incorrectly:** In the initial `scoreEntry()` implementation, stem/prefix matching ran on any token with length `>= 4` without excluding generic domain words (`daily`, `brew`) or multi-word keyword phrases (`"daily limit"`).
2. **How it was identified:** Running `cd daily-brew/server && npm test` failed the unanswerable-domain assertion on `"Does Daily Brew have a physical cafe in Mumbai where I can dine in?"` (returned `KB_RETRIEVAL` instead of `UNKNOWN`). Inspecting `retrieveTopEntries()` showed `"daily"` prefix-matched `"daily limit"` (`KB-015`) and `"brew"` prefix-matched `"brewing"` (`KB-002`) and `"brew10"` (`KB-012`), pushing scores above `minScore: 2.0`.
3. **Correction made:** Updated `scoreEntry()` in `server/services/retrieval.js` so multi-word keywords only score on full-phrase substring matches (`normalizedQuery.includes(kwNorm)`), and tokens in `GENERIC_DOMAIN_WORDS` (`daily`, `brew`, `coffee`, `cold`, etc.) are excluded from prefix matching.
4. **Why it matters:** Prevents unanswerable Daily Brew questions from pulling unrelated KB chunks and wasting LLM tokens instead of returning the safe 0-token `UNKNOWN` handover.

### Mistake 2: Out-of-Order `dotenv` Loading Before Route Imports (`server/index.js`, `server/services/env.js`, `server/services/llm.js`)
1. **What AI implemented incorrectly:** `server/index.js` originally required `./routes/chatRoutes` (which transitively loads `optimized.js` and `services/llm.js`) *before* calling `dotenv.config(...)`, duplicated `dotenv` calls across modules without clearing blank `OPENAI_API_KEY=""` values, and created a new `OpenAI` client on every request without a startup diagnostic. (Separately, credentials had initially been placed in `.env.example` rather than `.env`.)
2. **How it was identified:** After configuring the API key, Brew Buddy continued returning `"Missing OPENAI_API_KEY"`. Inspecting `server/index.js`, `server/services/llm.js`, and root `.env*` files exposed both the missing `.env` file and the premature route import before `dotenv.config()`.
3. **Correction made:** Extracted `server/services/env.js` with source-anchored `loadEnv()` (`path.resolve(__dirname, '../../.env')`) and secret-safe `logEnvDiagnostic()`, moved `loadEnv()` to line 2 of `server/index.js` before importing `express` or `./routes/chatRoutes`, shared `getOpenAIClient()` across `baseline.js` and `optimized.js` in `server/services/llm.js`, and moved credentials into git-ignored `.env`.
4. **Why it matters:** Guarantees consistent environment loading regardless of working directory (`cd server && npm run dev`) and verifies API key availability safely at startup without ever exposing secrets.

### Mistake 3: Over-Compressed Answers & Retrieval Keyword Collisions on Q5/Q7 (`server/kb/kb.json`, `server/services/retrieval.js`, `server/optimized.js`)
1. **What AI implemented incorrectly:** In Run 1 (`server/eval/archive/run1_2026-12-12T16-24_results_optimized.json`), `optimized.js` instructed the LLM to answer `"concisely"`, `KB-001` used an overly broad `"days"` keyword, and `scoreEntry()` split KB text on spaces (`split(' ')`) rather than hyphens—failing to match `"dairy-free"` cleanly.
2. **How it was identified:** Reviewing Run 1 against `server/eval/expected.md` showed Q7 omitted `"Ships in 1–2 business days"` and `"₹49 fee below ₹499"` while pulling `KB-001` (Storage) into slot 3 (`["KB-013", "KB-004", "KB-001"]`), and Q5 pulled Classic `KB-006` instead of Allergens `KB-016` while omitting ingredients.
3. **Correction made:** Replaced `"days"` on `KB-001` with `"7 days"`, added shipping/ingredient/allergen keywords to `KB-004`, `KB-008`, and `KB-016`, updated `scoreEntry()` in `retrieval.js` to split on `/[\s-]+/`, and updated the `optimized.js` system prompt to include all directly relevant facts, timelines, fees, and ingredients from retrieved excerpts.
4. **Why it matters:** Re-running the full 15-question evaluation (`run_2026-12-12T16:43:49.090Z`) resolved the Q5 and Q7 omissions (`KB-008, KB-007, KB-016` and `KB-013, KB-004`), bringing Optimized manual grading to `15/15` while retaining a `59.6%` cost reduction over Baseline.

*(Additional verified fix during Part B audit: `server/services/evaluation.js` initially hardcoded `gpt-4o-mini` pricing `$0.15/$0.60` and lacked HTTP `429` pacing; updated to configurable Gemini 3.1 Flash-Lite `$0.25/$1.50` pricing and `4.5s` pacing + `429` retry-after handling so all 15/15 calls completed cleanly.)*

---

## 2. One Independent Engineering Decision Made by the Developer

- **Topic / Area:** Storefront visual direction and product imagery (`client/src/components/CoffeeVisuals.jsx`, `client/public/images/`, `product-data/*.json`, `client/src/index.css`)
- **AI's suggestion / initial implementation:** The AI initially built a minimal cream-and-brown layout and later replaced bottle icons with hand-coded inline vector SVG coffee cups (`CoffeeVisuals.jsx`) to avoid external image dependencies.
- **Developer's decision:** Decided against vector SVG placeholders and directed the storefront to adopt a frosted latte-taupe and dark-espresso visual design using real coffee photography sourced online.
- **Implementation & Outcome:** Sourced and visually verified real coffee photos (`hero-coffee.jpg`, `classic-cold-brew.jpg`, `hazelnut-cold-brew.jpg`), stored them locally in `client/public/images/` so builds stay self-contained, and wired product image paths and crop positions through `product-data/classic.json` and `product-data/hazelnut.json` (zero hardcoded product imagery in JSX). Verified with `npm run lint` (`0` errors) and `npm run build` (`dist/images/` bundled cleanly).
