const fs = require('fs');
const path = require('path');
const { generateChatCompletion } = require('./services/llm');

const KB_PATH = path.resolve(__dirname, 'kb/kb.json');

/**
 * Load the entire Daily Brew knowledge base from disk.
 */
function loadKnowledgeBase(kbPath = KB_PATH) {
  const raw = fs.readFileSync(kbPath, 'utf-8');
  return JSON.parse(raw);
}

/**
 * Format every KB entry into one full-context string for the naive baseline prompt.
 */
function formatFullKnowledgeBase(kbEntries) {
  return kbEntries
    .map((entry) => `[${entry.id} - ${entry.category}: ${entry.title}]\n${entry.content}`)
    .join('\n\n');
}

/**
 * Naive baseline implementation:
 * 1. Loads the complete KB.
 * 2. Injects the entire KB into every system prompt.
 * 3. Calls the LLM for every single question without retrieval or short-circuits.
 */
async function askBaseline(question, options = {}) {
  if (!question || typeof question !== 'string' || !question.trim()) {
    throw new Error('Question must be a non-empty string.');
  }

  const trimmedQuestion = question.trim();
  const kb = loadKnowledgeBase(options.kbPath);
  const fullKbText = formatFullKnowledgeBase(kb);

  const systemPrompt = [
    'You are Brew Buddy, the customer support assistant for Daily Brew Cold Brew Coffee.',
    'Answer the customer question concisely and politely using ONLY the knowledge base below.',
    'If the knowledge base does not cover the question, say you do not have that information and offer support at support@dailybrew.in.',
    '',
    '=== DAILY BREW KNOWLEDGE BASE ===',
    fullKbText,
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
  };
}

if (require.main === module) {
  const cliQuestion = process.argv.slice(2).join(' ').trim();
  if (!cliQuestion) {
    console.error('Usage: node baseline.js "<your question>"');
    process.exit(1);
  }

  askBaseline(cliQuestion)
    .then((res) => {
      console.log(JSON.stringify(res, null, 2));
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}

module.exports = {
  loadKnowledgeBase,
  formatFullKnowledgeBase,
  askBaseline,
};
