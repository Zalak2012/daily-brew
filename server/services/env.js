const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const ROOT_ENV_PATH = path.resolve(__dirname, '../../.env');
const SERVER_ENV_PATH = path.resolve(__dirname, '../.env');

let envLoaded = false;

/**
 * Load environment variables from daily-brew/.env (and optional server/.env fallback)
 * using paths anchored to this file's location rather than process.cwd().
 */
function loadEnv(forceReload = false) {
  if (envLoaded && !forceReload) {
    return {
      rootEnvPath: ROOT_ENV_PATH,
      rootEnvExists: fs.existsSync(ROOT_ENV_PATH),
      serverEnvPath: SERVER_ENV_PATH,
      serverEnvExists: fs.existsSync(SERVER_ENV_PATH),
    };
  }

  // If process.env already has an empty string for OPENAI_API_KEY, delete it so dotenv can populate it
  if (process.env.OPENAI_API_KEY !== undefined && !process.env.OPENAI_API_KEY.trim()) {
    delete process.env.OPENAI_API_KEY;
  }

  const rootEnvExists = fs.existsSync(ROOT_ENV_PATH);
  const serverEnvExists = fs.existsSync(SERVER_ENV_PATH);

  if (rootEnvExists) {
    dotenv.config({ path: ROOT_ENV_PATH, quiet: true });
  }
  if (serverEnvExists) {
    dotenv.config({ path: SERVER_ENV_PATH, quiet: true });
  }

  envLoaded = true;

  return {
    rootEnvPath: ROOT_ENV_PATH,
    rootEnvExists,
    serverEnvPath: SERVER_ENV_PATH,
    serverEnvExists,
  };
}

/**
 * Log safe environment diagnostics without ever exposing secret values.
 */
function logEnvDiagnostic(logger = console.log) {
  const status = loadEnv();
  const hasApiKey = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim());
  const model = process.env.OPENAI_MODEL ? process.env.OPENAI_MODEL.trim() : 'gpt-4o-mini (default)';
  const baseURL = process.env.OPENAI_BASE_URL ? process.env.OPENAI_BASE_URL.trim() : 'https://api.openai.com/v1 (default)';

  logger(
    `[Env] root .env (${status.rootEnvPath}): ${status.rootEnvExists ? 'found' : 'missing'} | ` +
    `OPENAI_API_KEY configured: ${hasApiKey} | model: ${model} | baseURL: ${baseURL}`
  );

  return {
    ...status,
    hasApiKey,
    model,
    baseURL,
  };
}

module.exports = {
  ROOT_ENV_PATH,
  SERVER_ENV_PATH,
  loadEnv,
  logEnvDiagnostic,
};
