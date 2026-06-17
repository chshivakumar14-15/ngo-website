/**
 * server/server.js
 * Entry point for the HopeForward Foundation backend.
 *
 * Responsibilities:
 *  1. Serve the static frontend (public/ folder — HTML/CSS/JS).
 *  2. Expose a REST API under /api for donations, volunteers, and
 *     newsletter subscriptions, backed by a lightweight JSON file store.
 *  3. Provide consistent error handling and request logging.
 *
 * Run with:  npm start        (production-style)
 *            npm run dev      (auto-restart on file changes, via nodemon)
 */

require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const config = require('./config');
const requestLogger = require('./middleware/requestLogger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const donationRoutes = require('./routes/donations');
const volunteerRoutes = require('./routes/volunteers');
const newsletterRoutes = require('./routes/newsletter');

const app = express();

/* ── Global middleware ── */
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

/* ── Serve frontend static files ── */
const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));

/* ── API routes ── */
app.use('/api/donations', donationRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/newsletter', newsletterRoutes);

/* ── Health check (useful for uptime monitors / deployment checks) ── */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    organisation: config.orgName,
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

/* ── Fallback: send index.html for any non-API route (SPA-style routing) ── */
app.get('*', (req, res, next) => {
  if (req.originalUrl.startsWith('/api')) return next();
  res.sendFile(path.join(publicDir, 'index.html'));
});

/* ── Error handling (must be registered last) ── */
app.use(notFound);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log('═══════════════════════════════════════════════');
  console.log(`  ${config.orgName} server is running`);
  console.log(`  Mode:  ${config.nodeEnv}`);
  console.log(`  URL:   http://localhost:${config.port}`);
  console.log(`  API:   http://localhost:${config.port}/api/health`);
  console.log('═══════════════════════════════════════════════');
});
