/**
 * routes/donations.js
 * POST /api/donations   → record a new donation
 * GET  /api/donations    → list all donations (admin/reporting use)
 */

const express = require('express');
const router = express.Router();
const { createDonation, listDonations } = require('../controllers/donationController');

router.post('/', createDonation);
router.get('/', listDonations);

module.exports = router;
