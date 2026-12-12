const fs = require('fs');
const path = require('path');
const { loadEnv } = require('./env');
loadEnv();

const { askBaseline } = require('../baseline');
const { askOptimized } = require('../optimized');

const DEFAULT_QUESTIONS_PATH = path.resolve(__dirname, '../eval/questions.txt');
const DEFAULT_BASELINE_RESULTS_PATH = path.resolve(__dirname, '../eval/results_baseline.json');
const DEFAULT_OPTIMIZED_RESULTS_PATH = path.resolve(__dirname, '../eval/results_optimized.json');

/**
 * Default model pricing configuration (USD per 1M tokens).
 * Pricing Source: Google Gemini API Standard Pricing for gemini-3.1-flash-lite
 * ($0.25 / 1M input, $1.50 / 1M output, documented 2026-12-12).
 * Override via OPENAI_INPUT_PRICE_PER_1M, OPENAI_OUTPUT_PRICE_PER_1M, and OPENAI_PRICE_SOURCE.
 */
function getPricingConfig(overrides = {}) {
  const inputEnv = Number(process.env.OPENAI_INPUT_PRICE_PER_1M);
  const outputEnv = Number(process.env.OPENAI_OUTPUT_PRICE_PER_1M);
  const model = process.env.OPENAI_MODEL ? process.env.OPENAI_MODEL.trim() : 'gemini-3.1-flash-lite';

  return {
    model,
    inputPricePerMillion:
      typeof overrides.inputPricePerMillion === 'number'
        ? overrides.inputPricePerMillion
        : Number.isFinite(inputEnv) && inputEnv > 0
          ? inputEnv
          : 0.25,
    outputPricePerMillion:
      typeof overrides.outputPricePerMillion === 'number'
        ? overrides.outputPricePerMillion
        : Number.isFinite(outputEnv) && outputEnv > 0
          ? outputEnv
          : 1.50,
    pricingSource:
      (process.env.OPENAI_PRICE_SOURCE && process.env.OPENAI_PRICE_SOURCE.trim()) ||
      `Google Gemini API Standard Pricing (${model}: $0.25/1M input, $1.50/1M output, documented 2026-12-12)`,
  };
}

/**
 * Load evaluation questions from questions.txt (one question per line).
 */
function loadQuestions(questionsPath = DEFAULT_QUESTIONS_PATH) {
  const raw = fs.readFileSync(questionsPath, 'utf-8');
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Calculate cost for a single call given token counts and pricing per 1M tokens.
 */
function calculateCostUsd(inputTokens, outputTokens, pricing) {
  if (typeof inputTokens !== 'number' || typeof outputTokens !== 'number') {
    return null;
  }
  const inputCost = (inputTokens * pricing.inputPricePerMillion) / 1_000_000;
  const outputCost = (outputTokens * pricing.outputPricePerMillion) / 1_000_000;
  return inputCost + outputCost;
}

/**
 * Compute aggregate summary metrics across evaluation results.
 * Distinguishes completed vs failed calls and pending manual evaluations.
 */
function computeSummary(results, pricing = getPricingConfig()) {
  const totalQuestions = results.length;
  const succeeded = results.filter((r) => r.status === 'completed');
  const failed = results.filter((r) => r.status === 'failed');

  const withTokens = succeeded.filter(
    (r) => typeof r.input_tokens === 'number' && typeof r.output_tokens === 'number'
  );

  const avg = (arr, selector) => {
    if (arr.length === 0) return null;
    const sum = arr.reduce((acc, item) => acc + selector(item), 0);
    return Number((sum / arr.length).toFixed(3));
  };

  const avgInputTokens = avg(withTokens, (r) => r.input_tokens);
  const avgOutputTokens = avg(withTokens, (r) => r.output_tokens);
  const avgLatencyS = avg(
    succeeded.filter((r) => typeof r.latency_s === 'number'),
    (r) => r.latency_s
  );

  let estimatedCostPer1000Usd = null;
  if (avgInputTokens !== null && avgOutputTokens !== null) {
    const avgCostPerQuestion = calculateCostUsd(avgInputTokens, avgOutputTokens, pricing);
    estimatedCostPer1000Usd = Number((avgCostPerQuestion * 1000).toFixed(4));
  }

  const evaluatedGood = results.filter((r) => r.manual_eval === 'good').length;
  const evaluatedBad = results.filter((r) => r.manual_eval === 'bad').length;
  const pendingManualEval = results.filter((r) => r.manual_eval !== 'good' && r.manual_eval !== 'bad').length;
  const llmCallsMade = succeeded.filter((r) => r.llm_called === true).length;
  const llmCallsAvoided = succeeded.filter((r) => r.llm_called === false).length;

  return {
    total_questions: totalQuestions,
    completed_calls: succeeded.length,
    failed_calls: failed.length,
    llm_calls_made: llmCallsMade,
    llm_calls_avoided: llmCallsAvoided,
    measurement_status:
      failed.length === totalQuestions
        ? 'pending_live_api_credentials_or_all_failed'
        : failed.length > 0
          ? 'partial_with_failures'
          : 'completed',
    average_input_tokens: avgInputTokens,
    average_output_tokens: avgOutputTokens,
    average_latency_s: avgLatencyS,
    estimated_cost_per_1000_questions_usd: estimatedCostPer1000Usd,
    good_answers_out_of_15: pendingManualEval === totalQuestions ? null : evaluatedGood,
    bad_answers_count: evaluatedBad,
    pending_manual_eval_count: pendingManualEval,
    pricing,
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRateLimitError(err) {
  const msg = err && err.message ? err.message : '';
  return msg.includes('HTTP 429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('rate-limit');
}

function parseRetryDelayMs(err) {
  const msg = err && err.message ? err.message : '';
  const match = msg.match(/retry in\s+([0-9.]+)s/i);
  if (match) {
    return Math.ceil(Number(match[1]) * 1000) + 1500;
  }
  return 35000;
}

/**
 * Run a single implementation ("baseline" or "optimized") over all evaluation questions.
 * Includes polite rate-limit pacing & retry on HTTP 429 when calling a live API.
 */
async function evaluateMode(mode, questions, options = {}) {
  const runner = mode === 'baseline' ? askBaseline : askOptimized;
  const pricing = options.pricing || getPricingConfig();
  const isLiveRun = !options.completionFn;
  const delayMs = typeof options.delayMs === 'number' ? options.delayMs : isLiveRun ? 4500 : 0;
  const maxRetries = typeof options.maxRetries === 'number' ? options.maxRetries : isLiveRun ? 2 : 0;
  const results = [];

  for (let i = 0; i < questions.length; i += 1) {
    const question = questions[i];
    let attempt = 0;
    let recorded = false;

    while (!recorded) {
      try {
        const response = await runner(question, options);
        const costUsd = calculateCostUsd(response.input_tokens, response.output_tokens, pricing);

        results.push({
          index: i + 1,
          question,
          status: 'completed',
          answer: response.answer,
          input_tokens: response.input_tokens,
          output_tokens: response.output_tokens,
          latency_s: response.latency_s,
          estimated_cost_usd: costUsd !== null ? Number(costUsd.toFixed(6)) : null,
          intent: response.intent || 'FULL_KB',
          llm_called: typeof response.llm_called === 'boolean' ? response.llm_called : true,
          retrieved_ids: response.retrieved_ids || null,
          manual_eval: null, // Set to "good" or "bad" after reviewing against eval/expected.md
          error: null,
        });

        if (delayMs > 0 && response.llm_called !== false && i < questions.length - 1) {
          await sleep(delayMs);
        }
        recorded = true;
      } catch (err) {
        if (isRateLimitError(err) && attempt < maxRetries) {
          attempt += 1;
          const waitMs = parseRetryDelayMs(err);
          console.warn(`[Eval ${mode}] Q${i + 1} hit HTTP 429 rate limit; retrying in ${Math.round(waitMs / 1000)}s (attempt ${attempt}/${maxRetries})...`);
          await sleep(waitMs);
          continue;
        }

        results.push({
          index: i + 1,
          question,
          status: 'failed',
          answer: null,
          input_tokens: null,
          output_tokens: null,
          latency_s: null,
          estimated_cost_usd: null,
          intent: null,
          llm_called: null,
          retrieved_ids: null,
          manual_eval: null,
          error: err && err.message ? err.message : 'Unknown evaluation error',
        });
        recorded = true;
      }
    }
  }

  const generatedAt = new Date().toISOString();
  return {
    mode,
    run_id: options.runId || `run_${generatedAt}`,
    is_latest_run: true,
    generated_at: generatedAt,
    summary: computeSummary(results, pricing),
    results,
  };
}

/**
 * Run both baseline and optimized evaluations and write results_baseline.json & results_optimized.json.
 */
async function runFullEvaluation(options = {}) {
  const questionsPath = options.questionsPath || DEFAULT_QUESTIONS_PATH;
  const baselineOutPath = options.baselineOutPath || DEFAULT_BASELINE_RESULTS_PATH;
  const optimizedOutPath = options.optimizedOutPath || DEFAULT_OPTIMIZED_RESULTS_PATH;
  const pricing = options.pricing || getPricingConfig();

  const questions = loadQuestions(questionsPath);
  const runId = `run_${new Date().toISOString()}`;

  const baselineReport = await evaluateMode('baseline', questions, { ...options, pricing, runId });
  const optimizedReport = await evaluateMode('optimized', questions, { ...options, pricing, runId });

  fs.writeFileSync(baselineOutPath, JSON.stringify(baselineReport, null, 2));
  fs.writeFileSync(optimizedOutPath, JSON.stringify(optimizedReport, null, 2));

  return {
    baselineReport,
    optimizedReport,
    baselineOutPath,
    optimizedOutPath,
  };
}

/**
 * Recompute summaries for existing result JSON files after manual_eval updates.
 */
function recomputeSavedSummaries(
  baselinePath = DEFAULT_BASELINE_RESULTS_PATH,
  optimizedPath = DEFAULT_OPTIMIZED_RESULTS_PATH
) {
  const pricing = getPricingConfig();
  for (const filePath of [baselinePath, optimizedPath]) {
    if (!fs.existsSync(filePath)) continue;
    const report = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    report.summary = computeSummary(report.results || [], pricing);
    fs.writeFileSync(filePath, JSON.stringify(report, null, 2));
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--recompute')) {
    recomputeSavedSummaries();
    console.log('Recomputed evaluation summaries from saved results.');
  } else {
    runFullEvaluation()
      .then(({ baselineReport, optimizedReport, baselineOutPath, optimizedOutPath }) => {
        console.log(`Saved baseline results to: ${baselineOutPath}`);
        console.log('Baseline summary:', JSON.stringify(baselineReport.summary, null, 2));
        console.log(`Saved optimized results to: ${optimizedOutPath}`);
        console.log('Optimized summary:', JSON.stringify(optimizedReport.summary, null, 2));
      })
      .catch((err) => {
        console.error('Evaluation failed:', err.message);
        process.exit(1);
      });
  }
}

module.exports = {
  getPricingConfig,
  loadQuestions,
  calculateCostUsd,
  computeSummary,
  evaluateMode,
  runFullEvaluation,
  recomputeSavedSummaries,
};
