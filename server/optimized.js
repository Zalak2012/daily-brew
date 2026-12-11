const fs = require('fs');
const path = require('path');
const { generateChatCompletion } = require('./services/llm');
const { normalizeText, isDomainRelated, retrieveTopEntries } = require('./services/retrieval');

const KB_PATH = path.resolve(__dirname, 'kb/kb.json');

const MEDICAL_PATTERNS = [
  /\bpregnan(t|cy)\b/i,
  /\bbreastfeed(ing)?\b/i,
  /\bnursing\b/i,
  /\btrimester\b/i,
  /\bheart\s*(condition|disease|patient|problem|issue|rate|palpitation)/i,
  /\bpalpitation(s)?\b/i,
  /\barrhythmia\b/i,
  /\bblood\s*pressure\b/i,
  /\bhypertension\b/i,
  /\bmedication(s)?\b/i,
  /\bmedicine(s)?\b/i,
  /\bprescription\b/i,
  /\bdoctor\b/i,
  /\bdiabet(es|ic)\b/i,
  /\bmedical\s*advice\b/i,
  /\bgarbhvati\b/i,
  /\bdawai\b/i,
];

const ORDER_STATUS_PATTERNS = [
  /\bwhere\s+(is|are|'s)\s+(my|the)\s+order\b/i,
  /\border\s*status\b/i,
  /\bstatus\s+of\s+(my|the)\s+order\b/i,
  /\btrack\s*(my|the)?\s*order\b/i,
  /\bcheck\s*(my|the)?\s*order\b/i,
  /\border\s*(#|id|number|no\.?)\b/i,
  /\bmy\s+order\s+(hasn't|has\s+not|didn't|did\s+not|is\s+late|is\s+delayed|not\s+delivered|still\s+pending)\b/i,
  /\bmera\s+order\b/i,
  /\border\s+(kab\s+aayega|kahan\s+hai)\b/i,
];

const ANGRY_PATTERNS = [
  /\b(worst|terrible|horrible|pathetic|useless|ridiculous|unacceptable|disgusting|awful|trash|garbage)\b/i,
  /\b(scam|fraud|cheat|cheated|cheating|rip[\s-]?off)\b/i,
  /\b(furious|angry|pissed|fed\s+up|annoyed|frustrated|disappointed)\b/i,
  /\b(hate\s+this|hate\s+your|waste\s+of\s+money|never\s+buying\s+again)\b/i,
];

const RESPONSES = {
  MEDICAL:
    'Daily Brew products are food, not medicine. Because pregnancy, heart conditions, and medications require personalized guidance, please consult your doctor before consuming caffeinated beverages. I cannot provide medical advice.',
  ORDER_STATUS:
    'Orders ship in 1–2 business days, and delivery takes 3–7 business days depending on your pin code. For your specific order status, please share your order number and I will hand this over to our support team at support@dailybrew.in.',
  OFF_TOPIC:
    "I'm Brew Buddy, the assistant for Daily Brew Cold Brew Coffee. I can only help with Daily Brew products, brewing, storage, ingredients, offers, and orders. Let me know if you have any questions about Daily Brew!",
  UNKNOWN:
    "I don't have that specific information in my knowledge base right now. Please contact our support team at support@dailybrew.in and they will be happy to assist you.",
  ANGRY_GENERAL:
    "I'm truly sorry for the frustration you've experienced—that is not the standard we want for our customers. Please share your order number or details with our support team at support@dailybrew.in so we can resolve this for you as a priority.",
  ANGRY_DAMAGED:
    "I'm really sorry your bottles arrived in that condition—I completely understand how frustrating that is. Please email support@dailybrew.in within 48 hours of delivery with your order number and photos of the damaged or leaking bottles, and our team will arrange a free replacement or full refund right away.",
  ANGRY_ORDER:
    "I'm very sorry about the delay with your order and completely understand your frustration. Orders typically ship in 1–2 business days and take 3–7 business days depending on pin code. Please share your order number so we can escalate your case immediately to our support team at support@dailybrew.in.",
};

function loadKnowledgeBase(kbPath = KB_PATH) {
  const raw = fs.readFileSync(kbPath, 'utf-8');
  return JSON.parse(raw);
}

/**
 * Detect whether a customer message expresses anger or severe frustration.
 */
function isAngryCustomer(question) {
  if (ANGRY_PATTERNS.some((pattern) => pattern.test(question))) {
    return true;
  }

  // Detect all-caps shouting (at least 4 alphabetic words, >75% uppercase)
  const alphaWords = question.match(/[A-Za-z]{2,}/g) || [];
  if (alphaWords.length >= 4) {
    const upperWords = alphaWords.filter((w) => w === w.toUpperCase());
    if (upperWords.length / alphaWords.length >= 0.75) {
      return true;
    }
  }

  return false;
}

/**
 * Classify special-case intents before incurring any LLM cost.
 */
function detectSpecialCase(question) {
  if (MEDICAL_PATTERNS.some((pattern) => pattern.test(question))) {
    return {
      intent: 'MEDICAL',
      answer: RESPONSES.MEDICAL,
    };
  }

  const angry = isAngryCustomer(question);
  const orderStatus = ORDER_STATUS_PATTERNS.some((pattern) => pattern.test(question));
  const damagedMention = /\b(damaged|broken|leak|leaking|spoiled|spilled|refund|replace|replacement)\b/i.test(question);

  if (angry) {
    if (damagedMention) {
      return { intent: 'ANGRY_CUSTOMER', answer: RESPONSES.ANGRY_DAMAGED };
    }
    if (orderStatus || /\b(order|delivery|late|delayed|arrived)\b/i.test(question)) {
      return { intent: 'ANGRY_CUSTOMER', answer: RESPONSES.ANGRY_ORDER };
    }
    return { intent: 'ANGRY_CUSTOMER', answer: RESPONSES.ANGRY_GENERAL };
  }

  if (orderStatus) {
    return {
      intent: 'ORDER_STATUS',
      answer: RESPONSES.ORDER_STATUS,
    };
  }

  return null;
}

function formatRetrievedEntries(entries) {
  return entries
    .map((entry) => `[${entry.id} - ${entry.category}: ${entry.title}]\n${entry.content}`)
    .join('\n\n');
}

/**
 * Optimized Brew Buddy implementation:
 * 1. Handles medical safety, angry customers, order-status handover, off-topic, and unknown cases safely without unnecessary LLM calls.
 * 2. Uses normalized keyword retrieval (with Hinglish support) to select only the top 2-3 KB entries.
 * 3. Sends only those retrieved entries to the LLM.
 */
async function askOptimized(question, options = {}) {
  if (!question || typeof question !== 'string' || !question.trim()) {
    throw new Error('Question must be a non-empty string.');
  }

  const startTime = process.hrtime.bigint();
  const trimmedQuestion = question.trim();

  const buildFixedResponse = (intent, answer, retrievedEntries = []) => {
    const elapsedNs = process.hrtime.bigint() - startTime;
    return {
      question: trimmedQuestion,
      answer,
      input_tokens: 0,
      output_tokens: 0,
      latency_s: Number((Number(elapsedNs) / 1e9).toFixed(4)),
      intent,
      llm_called: false,
      retrieved_ids: retrievedEntries.map((e) => e.id),
    };
  };

  // 1. Check safety, anger, and order-status fixed handlers
  const specialCase = detectSpecialCase(trimmedQuestion);
  if (specialCase) {
    return buildFixedResponse(specialCase.intent, specialCase.answer);
  }

  // 2. Load KB and run normalized keyword retrieval
  const kb = loadKnowledgeBase(options.kbPath);
  const { topEntries } = retrieveTopEntries(trimmedQuestion, kb, {
    topK: 3,
    minScore: 2.0,
  });

  // 3. Off-topic vs Unknown domain check
  const domainRelated = isDomainRelated(trimmedQuestion);
  if (!domainRelated && topEntries.length === 0) {
    return buildFixedResponse('OFF_TOPIC', RESPONSES.OFF_TOPIC);
  }

  if (topEntries.length === 0) {
    return buildFixedResponse('UNKNOWN', RESPONSES.UNKNOWN);
  }

  // 4. Call LLM with ONLY top 2-3 retrieved entries
  const contextText = formatRetrievedEntries(topEntries);
  const systemPrompt = [
    'You are Brew Buddy, the helpful support assistant for Daily Brew Cold Brew Coffee.',
    'Answer the customer question completely and politely using ONLY the retrieved knowledge base excerpts below.',
    'Include all directly relevant facts, timelines, fees, ingredients, or dietary details present in those excerpts so the customer gets a complete answer.',
    'If the excerpts do not contain enough information to answer the question, state clearly that the information is unavailable and suggest emailing support@dailybrew.in.',
    'Never invent policies, prices, or medical advice.',
    '',
    '=== RELEVANT KNOWLEDGE BASE EXCERPTS ===',
    contextText,
  ].join('\n');

  const completionFn = options.completionFn || generateChatCompletion;
  const result = await completionFn({
    systemPrompt,
    userMessage: trimmedQuestion,
  });

  return {
    question: trimmedQuestion,
    answer: result.answer,
    input_tokens: result.input_tokens,
    output_tokens: result.output_tokens,
    latency_s: result.latency_s,
    intent: 'KB_RETRIEVAL',
    llm_called: true,
    retrieved_ids: topEntries.map((e) => e.id),
  };
}

if (require.main === module) {
  const cliQuestion = process.argv.slice(2).join(' ').trim();
  if (!cliQuestion) {
    console.error('Usage: node optimized.js "<your question>"');
    process.exit(1);
  }

  askOptimized(cliQuestion)
    .then((res) => {
      console.log(JSON.stringify(res, null, 2));
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}

module.exports = {
  RESPONSES,
  detectSpecialCase,
  isAngryCustomer,
  askOptimized,
};
