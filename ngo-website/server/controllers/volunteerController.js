/**
 * controllers/volunteerController.js
 * Handles validation and persistence for volunteer sign-ups.
 */

const JsonStore = require('../models/jsonStore');
const volunteerStore = new JsonStore('volunteers.json');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s-]{8,15}$/;

function createVolunteer(req, res) {
  const { name, phone, email, city, skill, availability } = req.body;

  const errors = [];
  if (!name || name.trim().length < 2) errors.push('A valid full name is required.');
  if (!phone || !PHONE_REGEX.test(phone)) errors.push('A valid phone number is required.');
  if (!email || !EMAIL_REGEX.test(email)) errors.push('A valid email address is required.');
  if (!city || city.trim().length < 2) errors.push('City is required.');
  if (!skill) errors.push('Please select a skill or area of interest.');

  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(' ') });
  }

  const volunteer = volunteerStore.insert({
    name: name.trim(),
    phone: phone.trim(),
    email: email.trim().toLowerCase(),
    city: city.trim(),
    skill,
    availability: availability || 'Not specified',
    status: 'pending-review',
  });

  return res.status(201).json({
    success: true,
    message: 'Volunteer application received.',
    volunteer,
  });
}

function listVolunteers(req, res) {
  const volunteers = volunteerStore.readAll();
  return res.status(200).json({ success: true, count: volunteers.length, volunteers });
}

module.exports = { createVolunteer, listVolunteers };
