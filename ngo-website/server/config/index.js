/**
 * config/index.js
 * Central place for environment-driven configuration.
 * Reads from process.env (populated by dotenv in server.js)
 * and falls back to sensible defaults for local development.
 */

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  orgName: process.env.ORG_NAME || 'HopeForward Foundation',
  corsOrigin: process.env.CORS_ORIGIN || '*',
};
