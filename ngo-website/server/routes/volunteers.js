/**
 * routes/volunteers.js
 * POST /api/volunteers   → submit a volunteer application
 * GET  /api/volunteers    → list all applications (admin/reporting use)
 */

const express = require('express');
const router = express.Router();
const { createVolunteer, listVolunteers } = require('../controllers/volunteerController');

router.post('/', createVolunteer);
router.get('/', listVolunteers);

module.exports = router;
