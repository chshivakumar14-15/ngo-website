/**
 * routes/newsletter.js
 * POST /api/newsletter   → subscribe an email
 * GET  /api/newsletter    → list all subscribers (admin/reporting use)
 */

const express = require('express');
const router = express.Router();
const { subscribe, listSubscribers } = require('../controllers/newsletterController');

router.post('/', subscribe);
router.get('/', listSubscribers);

module.exports = router;
