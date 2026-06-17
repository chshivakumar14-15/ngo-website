/**
 * controllers/donationController.js
 * Handles validation and persistence for donation submissions.
 * (Payment gateway integration — Razorpay/Stripe — would plug in here:
 * create an order, return a checkout session, then confirm via webhook.
 * For this build we record the donation intent directly.)
 */

const JsonStore = require('../models/jsonStore');
const donationStore = new JsonStore('donations.json');

const VALID_CAUSES = ['general', 'education', 'health', 'livelihood', 'disaster'];
const VALID_FREQUENCIES = ['one-time', 'monthly'];

function createDonation(req, res) {
  const { amount, frequency, cause, donorName, donorEmail } = req.body;

  // ── Validation ──
  if (!amount || typeof amount !== 'number' || amount < 100) {
    return res.status(400).json({
      success: false,
      message: 'Donation amount must be a number of at least ₹100.',
    });
  }

  const finalFrequency = VALID_FREQUENCIES.includes(frequency) ? frequency : 'one-time';
  const finalCause = VALID_CAUSES.includes(cause) ? cause : 'general';

  const donation = donationStore.insert({
    amount,
    frequency: finalFrequency,
    cause: finalCause,
    donorName: donorName || 'Anonymous',
    donorEmail: donorEmail || null,
    status: 'recorded', // would become 'paid' after gateway webhook confirms
  });

  return res.status(201).json({
    success: true,
    message: 'Donation recorded successfully.',
    donation,
  });
}

function listDonations(req, res) {
  const donations = donationStore.readAll();
  const total = donations.reduce((sum, d) => sum + d.amount, 0);
  return res.status(200).json({
    success: true,
    count: donations.length,
    totalAmount: total,
    donations,
  });
}

module.exports = { createDonation, listDonations };
