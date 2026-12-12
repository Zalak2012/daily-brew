# AI Session Logs (`ai-logs/`)

This directory contains the exported AI coding session records for the **Daily Brew** take-home assignment.

---

## 1. AI Tool Attribution

- **Actual Tool Used:** **Google Antigravity IDE Agent** (conversation ID `51b53521-045e-4992-8daa-1186eea438b3`).
- **Assignment Tooling Allowance:** The assignment allows *"Cursor / Claude Code / Codex **or similar**"*. Google Antigravity is an agentic AI coding environment and falls under the **"or similar"** allowance.
- **No False Attribution:** Cursor, Codex, and Claude Code were not used for these recorded sessions and are not claimed anywhere in these logs.

---

## 2. Actual Recorded Timeline (Truthful Dates)

- **Recorded Date Range:** **December 12, 2026** (`2026-12-12T15:07:33Z` to `2026-12-12T16:58:19Z` UTC / `20:37:33` to `22:28:19` IST), plus the current documentation finalization prompt at `2026-12-12T17:38:32Z`.
- **Note on December 8–11:** Although the broader assignment window spans December 8–12, **only December 12, 2026 exists in the recorded session logs**. Earlier dates were not fabricated or backdated.

---

## 3. How Sessions Were Recorded & Related to Markdown Files

1. **Automatic Recording:** Antigravity records every user input, model response, tool invocation, command output, and UTC timestamp (`created_at`) automatically in:
   - `.system_generated/logs/transcript.jsonl` (compact log)
   - `.system_generated/logs/transcript_full.jsonl` (un-truncated payload log)
2. **Raw JSON Export (`session-transcript.json`):** Contains all `425` raw steps (`0–426`, excluding internal-only turn markers) exported from `transcript.jsonl` into a single valid JSON file preserving exact `step_index`, `created_at`, `source`, `type`, `model`, `tool_calls`, and `content` fields.
3. **Chronological Markdown Summaries (`session-01` through `session-05`):** Parsed from `transcript_full.jsonl` so reviewers can read each original prompt, tool call history, and assistant response chronologically without parsing raw JSON.

---

## 4. Directory Contents & Topic Mapping

| File | Actual Timestamps (UTC / IST) | Steps | Coverage |
| --- | --- | --- | --- |
| [`session-transcript.json`](./session-transcript.json) | `2026-12-12T15:07:33Z` – `16:58:19Z` (`20:37:33` – `22:28:19 IST`) | `0–426` | Complete valid JSON export of the raw Antigravity transcript (`425` steps). |
| [`session-01-mvp-implementation.md`](./session-01-mvp-implementation.md) | `2026-12-12T15:07:33Z` – `15:12:57Z` (`20:37:33` – `20:42:57 IST`) | `0–105` | **Project planning & architecture**, **KB (`kb.json`) & naive baseline (`baseline.js`)**, **retrieval & special-case handling (`retrieval.js`, `optimized.js`)**, **15-question eval framework**, **React product page + JSON product data**, **Offer banner & responsive UI**, initial tests & retrieval prefix-bug fix. |
| [`session-02-env-debugging.md`](./session-02-env-debugging.md) | `2026-12-12T15:22:21Z` – `15:24:59Z` (`20:52:21` – `20:54:59 IST`) | `106–148` | **Gemini API integration & environment debugging** (`Missing OPENAI_API_KEY` root cause, `services/env.js`, shared `getOpenAIClient()`, live `POST /api/chat` verification). |
| [`session-03-ui-redesign.md`](./session-03-ui-redesign.md) | `2026-12-12T15:33:45Z` – `15:36:10Z` (`21:03:45` – `21:06:10 IST`) | `149–175` | **UI redesign** matching the frosted latte & espresso reference design. |
| [`session-04-assignment-audit.md`](./session-04-assignment-audit.md) | `2026-12-12T15:39:37Z` – `15:39:49Z` (`21:09:37` – `21:09:49 IST`) | `176–184` | **Initial assignment audit** (read-only Part A & Part B status check). |
| [`session-05-eval-grading-and-docs.md`](./session-05-eval-grading-and-docs.md) | `2026-12-12T15:47:45Z` – `16:58:19Z` (`21:17:45` – `22:28:19 IST`) | `185–426` | **Actual coffee photography**, **Part B audit**, **Gemini 3.1 Flash-Lite pricing & live 15-question evaluation (token/cost comparison)**, **Q5/Q7 retrieval/prompt fix**, **manual grading (`14/15` vs `15/15`)**, **`AI_NOTES.md` completion**, and **`BREW10` coupon inspection**. |

### Retrospective Topic Cross-Reference (Summary Only)
- *Project planning & architecture:* `session-01`
- *React product page & JSON-based product data:* `session-01`, `session-03`, `session-05`
- *Offer banner & responsive UI:* `session-01`, `session-03`
- *Brew Buddy KB & baseline implementation:* `session-01`
- *Retrieval optimization & special-case handling:* `session-01`, `session-05`
- *Gemini API integration & environment debugging:* `session-02`
- *Evaluation, token measurements & cost comparison:* `session-01`, `session-05`
- *Assignment audit, testing & documentation:* `session-04`, `session-05`

---

## 5. Security & Redaction Check

- Scanned `transcript.jsonl`, `transcript_full.jsonl`, and all files in `ai-logs/` for API keys/tokens (`NO_SECRETS_FOUND`). No `.env` secret values appear in any log file.
