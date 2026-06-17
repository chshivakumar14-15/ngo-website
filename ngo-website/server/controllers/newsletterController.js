/**
 * controllers/newsletterController.js
 * Handles validation and persistence for newsletter subscriptions.
 */

const JsonStore = require('../models/jsonStore');
const newsletterStore = new JsonStore('newsletter.json');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subscribe(req, res) {
  const { email } = req.body;

  if (!email || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  const existing = newsletterStore.readAll();
  const alreadySubscribed = existing.some(
    (entry) => entry.email.toLowerCase() === email.toLowerCase()
  );

  if (alreadySubscribed) {
    return res.status(200).json({
      success: true,
      message: 'This email is already subscribed.',
    });
  }

  const subscriber = newsletterStore.insert({ email: email.trim().toLowerCase() });

  return res.status(201).json({
    success: true,
    message: 'Subscribed successfully.',
    subscriber,
  });
}

function listSubscribers(req, res) {
  const subscribers = newsletterStore.readAll();
  return res.status(200).json({ success: true, count: subscribers.length, subscribers });
}

module.exports = { subscribe, listSubscribers };
