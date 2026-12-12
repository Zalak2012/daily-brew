// Load root .env before importing routes or LLM services
const { loadEnv, logEnvDiagnostic } = require('./services/env');
loadEnv();

const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5001;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'daily-brew-server',
    llmConfigured: Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim()),
    model: process.env.OPENAI_MODEL ? process.env.OPENAI_MODEL.trim() : 'gpt-4o-mini',
  });
});

app.use('/api', chatRoutes);

// Handle malformed JSON payloads cleanly
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body.' });
  }
  return next(err);
});

if (require.main === module) {
  app.listen(PORT, () => {
    logEnvDiagnostic();
    console.log(`Daily Brew server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
