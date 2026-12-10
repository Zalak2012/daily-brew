const OpenAI = require('openai');
const { loadEnv } = require('./env');

// Ensure root .env is loaded before any LLM config or client is initialized
loadEnv();

class LLMConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = 'LLMConfigError';
    this.code = 'MISSING_CREDENTIALS';
  }
}

class LLMRequestError extends Error {
  constructor(message, cause) {
    super(message);
    this.name = 'LLMRequestError';
    this.code = 'LLM_API_ERROR';
    this.cause = cause;
  }
}

let cachedClient = null;
let cachedClientKey = null;

/**
 * Read and validate LLM configuration from environment variables.
 */
function getLLMConfig() {
  loadEnv();

  const apiKey = process.env.OPENAI_API_KEY ? process.env.OPENAI_API_KEY.trim() : '';
  const baseURL = process.env.OPENAI_BASE_URL ? process.env.OPENAI_BASE_URL.trim() : '';
  const model = process.env.OPENAI_MODEL ? process.env.OPENAI_MODEL.trim() : 'gpt-4o-mini';

  if (!apiKey) {
    throw new LLMConfigError(
      'Missing OPENAI_API_KEY. Set OPENAI_API_KEY (and optionally OPENAI_BASE_URL, OPENAI_MODEL) in daily-brew/.env before calling the LLM.'
    );
  }

  return {
    apiKey,
    baseURL: baseURL || undefined,
    model,
  };
}

/**
 * Return a shared OpenAI client configured from the loaded environment.
 * Both baseline.js and optimized.js share this client via generateChatCompletion().
 */
function getOpenAIClient() {
  const config = getLLMConfig();
  const cacheSignature = `${config.apiKey}::${config.baseURL || ''}`;

  if (!cachedClient || cachedClientKey !== cacheSignature) {
    const clientOptions = { apiKey: config.apiKey };
    if (config.baseURL) {
      clientOptions.baseURL = config.baseURL;
    }
    cachedClient = new OpenAI(clientOptions);
    cachedClientKey = cacheSignature;
  }

  return { client: cachedClient, config };
}

/**
 * Call an OpenAI-compatible chat completion endpoint and return answer + actual token usage.
 * Never fabricates token counts.
 */
async function generateChatCompletion({ systemPrompt, userMessage, temperature = 0.2, maxTokens = 300 }) {
  const { client, config } = getOpenAIClient();
  const startTime = process.hrtime.bigint();

  try {
    const response = await client.chat.completions.create({
      model: config.model,
      temperature,
      max_tokens: maxTokens,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    });

    const elapsedNs = process.hrtime.bigint() - startTime;
    const latency_s = Number(elapsedNs) / 1e9;

    const choice = response.choices && response.choices[0];
    const answer = choice && choice.message && typeof choice.message.content === 'string'
      ? choice.message.content.trim()
      : '';

    const usage = response.usage || null;
    const input_tokens = usage && typeof usage.prompt_tokens === 'number' ? usage.prompt_tokens : null;
    const output_tokens = usage && typeof usage.completion_tokens === 'number' ? usage.completion_tokens : null;

    return {
      answer,
      input_tokens,
      output_tokens,
      latency_s: Number(latency_s.toFixed(3)),
      model: response.model || config.model,
    };
  } catch (err) {
    const status = err && err.status ? ` (HTTP ${err.status})` : '';
    const detail = err && err.message ? err.message : 'Unknown OpenAI API error';
    throw new LLMRequestError(`LLM request failed${status}: ${detail}`, err);
  }
}

module.exports = {
  getLLMConfig,
  getOpenAIClient,
  generateChatCompletion,
  LLMConfigError,
  LLMRequestError,
};
