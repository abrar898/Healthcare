/**
 * AI SDK clients, created on first use.
 *
 * The Groq and OpenAI SDKs throw in their constructors when the API key is
 * missing. Building them lazily lets the API boot (and every non-AI feature
 * work) without those keys; only the AI endpoints report that they are
 * not configured.
 */
const OpenAI = require('openai');
const Groq = require('groq-sdk');

class AiNotConfiguredError extends Error {
  constructor(envVar) {
    super(`AI features are not configured on this server (missing ${envVar}).`);
    this.name = 'AiNotConfiguredError';
    this.statusCode = 503;
  }
}

function lazyClient(envVar, create) {
  let client = null;
  return new Proxy({}, {
    get(_target, prop) {
      if (!client) {
        if (!process.env[envVar]) throw new AiNotConfiguredError(envVar);
        client = create(process.env[envVar]);
      }
      const value = client[prop];
      return typeof value === 'function' ? value.bind(client) : value;
    },
  });
}

const groq = lazyClient('GROQ_API_KEY', (apiKey) => new Groq({ apiKey }));
const openai = lazyClient('OPENAI_API_KEY', (apiKey) => new OpenAI({ apiKey }));

const isConfigured = (envVar) => Boolean(process.env[envVar]);

module.exports = { groq, openai, AiNotConfiguredError, isConfigured };
