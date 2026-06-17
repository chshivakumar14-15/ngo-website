/* ════════════════════════════════════════════════════
   HopeForward Foundation — Frontend Logic
   Handles: nav scroll, mobile menu, counters, donation
   form, volunteer form, testimonial carousel, newsletter.
   All forms talk to the Express backend via fetch().
════════════════════════════════════════════════════ */

const API_BASE = window.location.origin + '/api';

/* ── NAVBAR: scroll state + mobile toggle ── */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav__links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── IMPACT COUNTERS: animate numbers when in view ── */
const counters = document.querySelectorAll('.impact__card-number');
let countersAnimated = false;

function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      counter.textContent = Math.floor(eased * target).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(tick);
      else counter.textContent = target.toLocaleString('en-IN');
    }
    requestAnimationFrame(tick);
  });
}

const impactSection = document.getElementById('impact');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  });
}, { threshold: 0.3 });
if (impactSection) observer.observe(impactSection);

/* ── DONATION FORM ── */
const amountButtons = document.querySelectorAll('.amount-btn');
const customAmountInput = document.getElementById('custom-amount');
const selectedAmountLabel = document.getElementById('selected-amount');
const donateBtn = document.getElementById('donate-btn');
const causeSelect = document.getElementById('cause-select');
const donateTabs = document.querySelectorAll('.donate__tab');

let currentAmount = 1000;
let donationFrequency = 'one-time';

amountButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    amountButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentAmount = parseInt(btn.dataset.amount, 10);
    customAmountInput.value = '';
    selectedAmountLabel.textContent = currentAmount.toLocaleString('en-IN');
  });
});

customAmountInput.addEventListener('input', () => {
  if (customAmountInput.value) {
    amountButtons.forEach(b => b.classList.remove('active'));
    currentAmount = parseInt(customAmountInput.value, 10) || 0;
    selectedAmountLabel.textContent = currentAmount.toLocaleString('en-IN');
  }
});

donateTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    donateTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    donationFrequency = tab.dataset.tab;
  });
});

donateBtn.addEventListener('click', async () => {
  if (!currentAmount || currentAmount < 100) {
    alert('Please select or enter a valid amount (minimum ₹100).');
    return;
  }

  const payload = {
    amount: currentAmount,
    frequency: donationFrequency,
    cause: causeSelect.value || 'general',
  };

  donateBtn.disabled = true;
  const originalText = donateBtn.innerHTML;
  donateBtn.innerHTML = 'Processing...';

  try {
    const res = await fetch(`${API_BASE}/donations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok) {
      alert(`Thank you! Your ${payload.frequency} donation of ₹${payload.amount.toLocaleString('en-IN')} has been recorded. Reference ID: ${data.donation.id}`);
      donateBtn.innerHTML = '✓ Donation Recorded';
      setTimeout(() => { donateBtn.innerHTML = originalText; donateBtn.disabled = false; }, 2500);
    } else {
      throw new Error(data.message || 'Something went wrong');
    }
  } catch (err) {
    alert('Could not process donation right now: ' + err.message);
    donateBtn.innerHTML = originalText;
    donateBtn.disabled = false;
  }
});

/* ── VOLUNTEER FORM ── */
const volunteerForm = document.getElementById('volunteer-form');
const volunteerSuccess = document.getElementById('volunteer-success');

volunteerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById('v-name').value.trim(),
    phone: document.getElementById('v-phone').value.trim(),
    email: document.getElementById('v-email').value.trim(),
    city: document.getElementById('v-city').value.trim(),
    skill: document.getElementById('v-skill').value,
    availability: document.getElementById('v-avail').value,
  };

  const submitBtn = volunteerForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';

  try {
    const res = await fetch(`${API_BASE}/volunteers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok) {
      volunteerForm.hidden = true;
      volunteerSuccess.hidden = false;
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    alert('Could not submit your application: ' + err.message);
    submitBtn.disabled = false;
    submitBtn.textContent = 'Join as Volunteer →';
  }
});

/* ── TESTIMONIAL CAROUSEL ── */
const storyCards = document.querySelectorAll('.story-card');
const dots = document.querySelectorAll('.dot');
let currentStory = 0;
let carouselTimer;

function showStory(index) {
  storyCards.forEach((card, i) => card.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  currentStory = index;
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    showStory(parseInt(dot.dataset.idx, 10));
    restartCarouselTimer();
  });
});

function nextStory() {
  showStory((currentStory + 1) % storyCards.length);
}

function restartCarouselTimer() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(nextStory, 6000);
}
restartCarouselTimer();

/* ── NEWSLETTER FORM ── */
const newsletterForm = document.getElementById('newsletter-form');

newsletterForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const email = emailInput.value.trim();
  const btn = newsletterForm.querySelector('button');
  const originalText = btn.textContent;

  btn.disabled = true;
  btn.textContent = 'Subscribing...';

  try {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (res.ok) {
      btn.textContent = '✓ Subscribed';
      emailInput.value = '';
      setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 2500);
    } else {
      throw new Error(data.message || 'Subscription failed');
    }
  } catch (err) {
    alert('Could not subscribe right now: ' + err.message);
    btn.textContent = originalText;
    btn.disabled = false;
  }
});
