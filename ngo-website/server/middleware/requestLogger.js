/**
 * middleware/requestLogger.js
 * Tiny request logger for development visibility —
 * prints method, path, and response time to the console.
 */

function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms}ms)`);
  });
  next();
}

module.exports = requestLogger;
