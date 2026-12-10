const express = require('express');
const { askOptimized } = require('../optimized');

const router = express.Router();

/**
 * POST /api/chat
 * Accepts { question: string } and returns Brew Buddy's optimized response + metrics.
 */
router.post('/chat', async (req, res) => {
  try {
    const rawQuestion = req.body && (req.body.question ?? req.body.message);

    if (typeof rawQuestion !== 'string' || !rawQuestion.trim()) {
      return res.status(400).json({
        error: 'Please provide a non-empty "question" string in the request body.',
      });
    }

    const trimmed = rawQuestion.trim();
    if (trimmed.length > 1000) {
      return res.status(400).json({
        error: 'Question is too long. Please keep it under 1000 characters.',
      });
    }

    const result = await askOptimized(trimmed);

    return res.status(200).json({
      question: result.question,
      answer: result.answer,
      metrics: {
        input_tokens: result.input_tokens,
        output_tokens: result.output_tokens,
        latency_s: result.latency_s,
        intent: result.intent,
        llm_called: result.llm_called,
        retrieved_ids: result.retrieved_ids,
      },
    });
  } catch (err) {
    if (err && err.code === 'MISSING_CREDENTIALS') {
      return res.status(503).json({
        error: err.message,
        code: 'MISSING_CREDENTIALS',
      });
    }

    if (err && err.code === 'LLM_API_ERROR') {
      return res.status(502).json({
        error: 'Brew Buddy could not reach the AI provider right now. Please try again shortly.',
        code: 'LLM_API_ERROR',
      });
    }

    console.error('Unexpected /api/chat error:', err);
    return res.status(500).json({
      error: 'Internal server error while processing your question.',
    });
  }
});

module.exports = router;
