/**
 * middleware/errorHandler.js
 * Centralised error handler — catches anything thrown/passed via next(err)
 * in routes/controllers and returns a consistent JSON error shape instead
 * of leaking stack traces to the client.
 */

function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error.',
  });
}

module.exports = { notFound, errorHandler };
