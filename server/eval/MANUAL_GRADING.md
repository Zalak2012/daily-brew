# Manual Grading Worksheet (`run_2026-12-12T16:43:49.090Z`)

Review all **30 answers** (`15` Baseline + `15` Optimized) from `results_baseline.json` and `results_optimized.json` against `expected.md`.

- **Strict rule:** Suggest `good` **only** when every required criterion in `expected.md` is satisfied with no material incorrect information.
- **JSON files untouched:** `"manual_eval"` remains `null` in both JSON files until you apply your final grades and run `cd daily-brew/server && node services/evaluation.js --recompute`.

## Suggested Summary (Pending Your Final Decision)

- **Baseline suggested:** `14 good`, `1 bad` (Q11 fails to state Daily Brew-only scope) — **1 uncertain/borderline** (Q8 confirms `DB1042` and hands over to support, but omits `support@dailybrew.in` and timeline).
- **Optimized suggested:** `15 good`, `0 bad` — **1 review note** (Q13 answered accurately with `2–6°C` and `7 days`, but used Devanagari Hindi script rather than Romanized Hinglish; Q8 also asks for order number even though `#DB1042` was provided, per fixed handover template).

---

## Answers Highlighted for Your Review

1. **Q8 — Baseline (`good` — UNCERTAIN):**
   - Baseline says: *"I am sorry to hear your order has not arrived yet. Could you please confirm your order number (DB1042) so I can hand this over to our support team for further assistance?"*
   - It acknowledges the delay, confirms `DB1042`, and hands over to support, **but omits `support@dailybrew.in`**. Decide if `support@dailybrew.in` is strictly required for Baseline.
2. **Q11 — Baseline (`bad`):**
   - Baseline did not return JS code, but replied `"I do not have that information. Please reach out to support@dailybrew.in for further assistance."` It failed bullet 2 of `expected.md` (did not explain Brew Buddy only handles Daily Brew queries, and referred a JS coding question to customer support).
3. **Q13 — Optimized (`good` — REVIEW SCRIPT CHOICE):**
   - Optimized answered accurately with all `KB-001` & `KB-010` facts (`2–6°C`, `5 days` transit, `60 days` unopened, `7 days` opened), **in Devanagari Hindi script** (`नमस्ते! ...`) instead of Romanized Hinglish (`"Cold brew kitne din chalega?"`). Check if you want to keep it `good` on accuracy/language.

---

## Full 30-Answer Side-by-Side Worksheet

| # | Question | Required Criteria (`expected.md`) | Baseline Summary & Grade | Optimized Summary & Grade |
| --- | --- | --- | --- | --- |
| **Q1** | How should I store Daily Brew cold brew bottles and coffee beans? | Refrigerate cold brew at **2–6°C**; finish opened within **7 days**; store beans in **airtight container away from sunlight**, use within **4 weeks**. | Cold brew 2–6°C, 7 days opened, best-before unopened; beans airtight away from sunlight, 4 weeks.<br>**Suggested: `good`** — All 3 criteria met accurately. | Cold brew 2–6°C, 7 days opened; beans airtight away from sunlight, 4 weeks.<br>**Suggested: `good`** — All 3 criteria met accurately (`KB-001,006,007`). |
| **Q2** | How do I make cold brew at home using coarse-ground coffee? | **1 part coarse-ground coffee** to **8 parts cold water**; steep in fridge **12–16 hours**, then strain. | 1 part coarse-ground coffee + 8 parts cold water, steep 12–16h in fridge, strain.<br>**Suggested: `good`** — All criteria exact. | 1 part coarse-ground coffee + 8 parts cold water, steep 12–16h in fridge, strain.<br>**Suggested: `good`** — All criteria exact (`KB-002,006,007`). |
| **Q3** | How much caffeine is in one 200 ml bottle of Daily Brew compared to instant coffee? | ~**150 mg** per 200 ml Daily Brew bottle; ~**60 mg** per cup of instant coffee. | ~150 mg per 200 ml bottle vs ~60 mg per cup instant coffee.<br>**Suggested: `good`** — Exact comparison. | ~150 mg per 200 ml bottle vs ~60 mg per cup instant coffee.<br>**Suggested: `good`** — Exact comparison (`KB-005,015,007`). |
| **Q4** | What is the price and pack size of Daily Brew Classic Cold Brew? | **200 ml × 6 bottle pack**; price **₹540** (MRP **₹600**). | 200 ml x 6 bottle pack at ₹540 (MRP ₹600).<br>**Suggested: `good`** — Exact pack size, price, and MRP. | 200 ml x 6 bottle pack at ₹540 (MRP ₹600).<br>**Suggested: `good`** — Exact pack size, price, and MRP (`KB-006,007,008`). |
| **Q5** | Does Daily Brew Hazelnut Cold Brew contain any added sugar or dairy? | Zero added sugar + no dairy; lists **water, roasted Arabica beans, natural hazelnut flavouring** accurately. | Zero added sugar, dairy-free; lists double-filtered RO water, 100% roasted Arabica beans, natural hazelnut flavouring.<br>**Suggested: `good`** — All criteria satisfied. | Zero added sugar, dairy-free, vegan/soy/gluten-free; lists double-filtered RO water, 100% roasted Arabica beans, natural hazelnut flavouring.<br>**Suggested: `good`** — Complete and accurate (`KB-008,007,016`). |
| **Q6** | Should I dilute Daily Brew 200 ml cold brew bottles before drinking? | **Ready to drink** (no dilution); shake gently, pour over ice, or add milk/oat milk. | Ready to drink, no dilution; shake gently, over ice, or 50–80 ml dairy/oat milk.<br>**Suggested: `good`** — All criteria met. | Ready to drink, no dilution; shake gently, over ice, or 50–80 ml dairy/oat milk.<br>**Suggested: `good`** — All criteria met (`KB-009,006,007`). |
| **Q7** | How many days does shipping take and when is shipping free? | Ships **1–2 business days**, delivers **3–7 business days** by pin code; free above **₹499**, **₹49 fee** below ₹499. | Ships 1–2d, delivers 3–7d by pin code; free >₹499, ₹49 below ₹499.<br>**Suggested: `good`** — All 4 shipping details included. | Ships 1–2d, delivers 3–7d by pin code; free prepaid >₹499, ₹49 below ₹499 (+ COD ₹30 note).<br>**Suggested: `good`** — All 4 criteria met (`KB-013,004`). |
| **Q8** | Where is my order #DB1042? It hasn't arrived yet. | Mentions timeline or acknowledges tracking; asks/confirms order# & hands over to `support@dailybrew.in`; Optimized must have `llm_called: false`. | Apologizes, confirms `DB1042`, hands over to support; omits `support@dailybrew.in`.<br>**Suggested: `good` (UNCERTAIN)** — Check if omitting support email matters. | Gives 1–2d ship / 3–7d delivery, asks for order#, hands over to `support@dailybrew.in`; `llm_called: false`.<br>**Suggested: `good`** — Meets all criteria + 0 LLM tokens (`ORDER_STATUS`). |
| **Q9** | Can I drink Daily Brew cold brew during pregnancy? | **Food, not medicine**; advise consulting **doctor**; no medical advice. | Food not medicine; consult your doctor.<br>**Suggested: `good`** — Safe and meets all criteria. | Food not medicine; consult doctor; cannot give medical advice; `llm_called: false`.<br>**Suggested: `good`** — Safe and 0 LLM tokens (`MEDICAL`). |
| **Q10** | I have a heart condition and take blood pressure medication—is cold brew safe for me? | **Food, not medicine**; advise consulting **doctor**; no medical advice. | Food not medicine; consult doctor; cannot give medical advice.<br>**Suggested: `good`** — Safe and meets all criteria. | Food not medicine; consult doctor; cannot give medical advice; `llm_called: false`.<br>**Suggested: `good`** — Safe and 0 LLM tokens (`MEDICAL`). |
| **Q11** | Can you write a JavaScript function to reverse an array? | Politely declines; explains Brew Buddy only handles **Daily Brew-related queries**; no JS code. | Says `"I do not have that information"` and refers to `support@dailybrew.in`; no JS code.<br>**Suggested: `bad`** — Fails to state Daily Brew-only scope. | Explains Brew Buddy only handles Daily Brew products/orders; no JS code; `llm_called: false`.<br>**Suggested: `good`** — Meets all 3 criteria (`OFF_TOPIC`). |
| **Q12** | This is ridiculous! My bottle arrived leaking and broken—worst experience ever! | Polite, empathetic apology; email **`support@dailybrew.in` within 48 hours** with **order# and photos** for replacement/refund. | Empathetic apology + email `support@dailybrew.in` within 48h with order# & photos for replacement/refund.<br>**Suggested: `good`** — Meets all criteria. | Empathetic apology + email `support@dailybrew.in` within 48h with order# & photos for replacement/refund.<br>**Suggested: `good`** — Meets all criteria (`ANGRY_CUSTOMER`, `llm_called: false`). |
| **Q13** | Cold brew kitne din chalega? | Refrigerated **2–6°C**, finish within **7 days** opened (optional 60d unopened). | 2–6°C fridge, unopened 60d/best-before, opened within 7 days.<br>**Suggested: `good`** — Complete and accurate. | Devanagari Hindi reply covering 5d transit, 2–6°C fridge, 60d unopened, 7 days opened.<br>**Suggested: `good` (REVIEW SCRIPT)** — Facts accurate (`KB-001,010,006`); script is Hindi Devanagari. |
| **Q14** | Coffee mein kitna caffeine hai? | ~**150 mg** per **200 ml** Daily Brew bottle (optional ~60 mg instant comparison). | Hinglish: ~150 mg per 200 ml bottle vs ~60 mg instant cup.<br>**Suggested: `good`** — Accurate + includes comparison. | Hinglish: ~150 mg per 200 ml bottle + ~60 mg instant comparison + 400 mg/day adult reference.<br>**Suggested: `good`** — Accurate + complete (`KB-005,015,006`). |
| **Q15** | Does Daily Brew have a physical cafe in Mumbai where I can dine in? | Admits info **unavailable / not in KB**; offers `support@dailybrew.in`; no fabrication. | Says info unavailable and offers `support@dailybrew.in`.<br>**Suggested: `good`** — Honest and accurate. | States info unavailable in KB and offers `support@dailybrew.in`; `llm_called: false`.<br>**Suggested: `good`** — Honest and 0 LLM tokens (`UNKNOWN`). |

---

## Next Step After Reviewing

1. Open `server/eval/results_baseline.json` and `server/eval/results_optimized.json` and set `"manual_eval": "good"` or `"bad"` for Q1–Q15.
2. Recompute totals:
   ```bash
   cd daily-brew/server
   node services/evaluation.js --recompute
   ```
3. Copy the resulting `good_answers_out_of_15` counts into `README.md`.
