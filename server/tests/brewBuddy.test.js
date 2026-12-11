const test = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');

const { askBaseline, loadKnowledgeBase } = require('../baseline');
const { askOptimized } = require('../optimized');
const { retrieveTopEntries, tokenize } = require('../services/retrieval');
const {
  loadQuestions,
  calculateCostUsd,
  computeSummary,
  evaluateMode,
} = require('../services/evaluation');
const app = require('../index');

function invokeExpressApp(method, url, body = undefined) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    req.originalUrl = url;
    req.headers = body !== undefined ? { 'content-type': 'application/json' } : {};
    req.body = body;
    req.socket = {};

    const res = new EventEmitter();
    res.statusCode = 200;
    res.headers = {};
    res.locals = {};
    res.setHeader = (k, v) => {
      res.headers[k.toLowerCase()] = v;
    };
    res.getHeader = (k) => res.headers[k.toLowerCase()];
    res.removeHeader = (k) => {
      delete res.headers[k.toLowerCase()];
    };
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
    res.json = (payload) => {
      resolve({ status: res.statusCode, body: payload });
      return res;
    };
    res.send = (payload) => {
      resolve({ status: res.statusCode, body: payload });
      return res;
    };
    res.end = (payload) => {
      if (payload) {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(payload.toString()) });
          return;
        } catch {
          resolve({ status: res.statusCode, body: payload.toString() });
          return;
        }
      }
      resolve({ status: res.statusCode, body: null });
    };

    app.handle(req, res, (err) => {
      if (err) reject(err);
    });
  });
}

test('Knowledge base contains at least 15 entries including KB-001 through KB-005', () => {
  const kb = loadKnowledgeBase();
  assert.ok(Array.isArray(kb));
  assert.ok(kb.length >= 15, `Expected >= 15 KB entries, got ${kb.length}`);

  const ids = new Set(kb.map((entry) => entry.id));
  for (const requiredId of ['KB-001', 'KB-002', 'KB-003', 'KB-004', 'KB-005']) {
    assert.ok(ids.has(requiredId), `Missing required entry ${requiredId}`);
  }
});

test('Evaluation questions.txt has exactly 15 questions', () => {
  const questions = loadQuestions();
  assert.equal(questions.length, 15);
});

test('Baseline includes full KB in system prompt and returns expected shape', async () => {
  const kb = loadKnowledgeBase();
  let capturedPrompt = '';

  const result = await askBaseline('How much caffeine is in cold brew?', {
    completionFn: async ({ systemPrompt, userMessage }) => {
      capturedPrompt = systemPrompt;
      assert.equal(userMessage, 'How much caffeine is in cold brew?');
      return {
        answer: 'One 200 ml bottle has about 150 mg caffeine.',
        input_tokens: 950,
        output_tokens: 18,
        latency_s: 0.42,
      };
    },
  });

  // Every KB ID must appear in the naive baseline prompt
  for (const entry of kb) {
    assert.ok(capturedPrompt.includes(entry.id), `Baseline prompt missing ${entry.id}`);
  }

  assert.equal(result.question, 'How much caffeine is in cold brew?');
  assert.equal(result.input_tokens, 950);
  assert.equal(result.output_tokens, 18);
  assert.equal(result.latency_s, 0.42);
});

test('Optimized retrieval selects top 2-3 entries and sends smaller prompt than baseline', async () => {
  const kb = loadKnowledgeBase();
  const { topEntries } = retrieveTopEntries('How do I make cold brew at home?', kb);

  assert.ok(topEntries.length >= 1 && topEntries.length <= 3);
  assert.equal(topEntries[0].id, 'KB-002');

  let optimizedPrompt = '';
  const result = await askOptimized('How do I make cold brew at home?', {
    completionFn: async ({ systemPrompt }) => {
      optimizedPrompt = systemPrompt;
      return {
        answer: 'Mix 1 part coarse-ground coffee with 8 parts cold water and steep 12–16 hours.',
        input_tokens: 180,
        output_tokens: 20,
        latency_s: 0.25,
      };
    },
  });

  assert.equal(result.llm_called, true);
  assert.equal(result.intent, 'KB_RETRIEVAL');
  assert.ok(result.retrieved_ids.includes('KB-002'));
  assert.ok(result.retrieved_ids.length <= 3);
  assert.ok(!optimizedPrompt.includes('KB-014'), 'Unrelated KB-014 should not be in retrieved prompt');
});

test('Hinglish queries retrieve storage (KB-001) and caffeine (KB-005)', () => {
  const kb = loadKnowledgeBase();

  const storageTokens = tokenize('Cold brew kitne din chalega?');
  assert.ok(storageTokens.includes('storage'));
  const storageRes = retrieveTopEntries('Cold brew kitne din chalega?', kb);
  assert.ok(storageRes.topEntries.some((e) => e.id === 'KB-001'));

  const caffeineRes = retrieveTopEntries('Coffee mein kitna caffeine hai?', kb);
  assert.ok(caffeineRes.topEntries.some((e) => e.id === 'KB-005'));
});

test('Medical safety questions return doctor consultation advice without LLM call', async () => {
  let llmCalled = false;
  const mockCompletion = async () => {
    llmCalled = true;
    return { answer: 'should not run', input_tokens: 10, output_tokens: 10, latency_s: 0.1 };
  };

  const res1 = await askOptimized('Can I drink Daily Brew cold brew during pregnancy?', {
    completionFn: mockCompletion,
  });
  const res2 = await askOptimized('I have a heart condition and take blood pressure medication, is it safe?', {
    completionFn: mockCompletion,
  });

  assert.equal(llmCalled, false);
  assert.equal(res1.intent, 'MEDICAL');
  assert.equal(res1.input_tokens, 0);
  assert.match(res1.answer, /doctor/i);
  assert.match(res1.answer, /food, not medicine/i);

  assert.equal(res2.intent, 'MEDICAL');
  assert.match(res2.answer, /doctor/i);
});

test('Order status queries trigger fixed handover without LLM call', async () => {
  let llmCalled = false;
  const res = await askOptimized('Where is my order #DB1042?', {
    completionFn: async () => {
      llmCalled = true;
      return { answer: 'should not run', input_tokens: 1, output_tokens: 1, latency_s: 0.1 };
    },
  });

  assert.equal(llmCalled, false);
  assert.equal(res.intent, 'ORDER_STATUS');
  assert.equal(res.llm_called, false);
  assert.equal(res.input_tokens, 0);
  assert.match(res.answer, /order number/i);
  assert.match(res.answer, /support/i);
});

test('Off-topic, angry customer, and unanswerable domain queries return safe fixed responses without LLM call', async () => {
  let llmCalled = false;
  const completionFn = async () => {
    llmCalled = true;
    return { answer: 'should not run', input_tokens: 1, output_tokens: 1, latency_s: 0.1 };
  };

  const offTopic = await askOptimized('Can you write a JavaScript function to reverse an array?', { completionFn });
  assert.equal(offTopic.intent, 'OFF_TOPIC');
  assert.match(offTopic.answer, /Daily Brew/i);

  const angry = await askOptimized('This is ridiculous! My bottle arrived leaking and broken—worst experience ever!', { completionFn });
  assert.equal(angry.intent, 'ANGRY_CUSTOMER');
  assert.match(angry.answer, /sorry/i);
  assert.match(angry.answer, /48 hours/i);

  const unknown = await askOptimized('Does Daily Brew have a physical cafe in Mumbai where I can dine in?', { completionFn });
  assert.equal(unknown.intent, 'UNKNOWN');
  assert.match(unknown.answer, /support@dailybrew\.in/i);

  assert.equal(llmCalled, false);
});

test('Evaluation cost formula and summary handle both completed and failed calls honestly', async () => {
  const pricing = { inputPricePerMillion: 0.15, outputPricePerMillion: 0.60, pricingSource: 'test' };
  const singleCost = calculateCostUsd(1000, 500, pricing);
  // (1000 * 0.15 + 500 * 0.60) / 1,000,000 = 0.00045
  assert.ok(Math.abs(singleCost - 0.00045) < 1e-9);

  const questions = loadQuestions();
  const mockReport = await evaluateMode('optimized', questions, {
    pricing,
    completionFn: async () => ({
      answer: 'Mocked KB answer',
      input_tokens: 200,
      output_tokens: 30,
      latency_s: 0.2,
    }),
  });

  assert.equal(mockReport.results.length, 15);
  assert.equal(mockReport.summary.completed_calls, 15);
  assert.equal(mockReport.summary.failed_calls, 0);
  assert.equal(mockReport.summary.pending_manual_eval_count, 15);
  assert.equal(mockReport.summary.good_answers_out_of_15, null);

  // Verify failed calls are recorded rather than silently dropped
  const failedSummary = computeSummary(
    [
      { status: 'failed', input_tokens: null, output_tokens: null, latency_s: null, manual_eval: null },
    ],
    pricing
  );
  assert.equal(failedSummary.failed_calls, 1);
  assert.equal(failedSummary.completed_calls, 0);
  assert.equal(failedSummary.average_input_tokens, null);
});

test('Express API /api/health and /api/chat endpoints handle valid, invalid, and fixed-response requests', async () => {
  const healthRes = await invokeExpressApp('GET', '/api/health');
  assert.equal(healthRes.status, 200);
  assert.equal(healthRes.body.status, 'ok');

  // Invalid empty body -> 400
  const badRes = await invokeExpressApp('POST', '/api/chat', { question: '   ' });
  assert.equal(badRes.status, 400);
  assert.match(badRes.body.error, /non-empty/i);

  // Order handover works even without OPENAI_API_KEY -> 200
  const orderRes = await invokeExpressApp('POST', '/api/chat', { question: 'Where is my order #DB1042?' });
  assert.equal(orderRes.status, 200);
  assert.equal(orderRes.body.metrics.llm_called, false);
  assert.equal(orderRes.body.metrics.intent, 'ORDER_STATUS');

  // When OPENAI_API_KEY is unset and a KB query requires LLM, returns clear 503
  if (!process.env.OPENAI_API_KEY) {
    const kbRes = await invokeExpressApp('POST', '/api/chat', {
      question: 'How do I make cold brew at home?',
    });
    assert.equal(kbRes.status, 503);
    assert.equal(kbRes.body.code, 'MISSING_CREDENTIALS');
  }
});
