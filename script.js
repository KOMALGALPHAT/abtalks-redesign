/* ==========================================================================
   ABTalks — script.js
   Shared across index.html, dashboard.html, challenge.html
   ========================================================================== */

/* ---- Challenge data (single source of truth) ---- */

const CHALLENGES = {
  'two-pointer': {
    id: 'two-pointer',
    title: 'Two-Pointer Fundamentals',
    difficulty: 'Easy',
    difficultyClass: 'tag-easy',
    category: 'DSA',
    time: 15,
    description: 'Practice applying the two-pointer technique to solve array problems efficiently — a pattern that shows up constantly in coding interviews.',
    instructions: 'Given a sorted array of integers and a target sum, find two numbers that add up to the target and return their indices (0-based). Explain your approach, then write your solution as pseudocode or real code in the box below.',
    inputType: 'code',
    inputLabel: 'Your solution (pseudocode or code)'
  },
  'behavioral': {
    id: 'behavioral',
    title: 'Mock Behavioral Interview',
    difficulty: 'Medium',
    difficultyClass: 'tag-medium',
    category: 'Interview',
    time: 20,
    description: 'Practice answering a common behavioral interview question using the STAR method — Situation, Task, Action, Result.',
    instructions: 'Question: "Tell me about a time you faced a difficult challenge and how you handled it." Structure your answer using STAR, then type your full response below.',
    inputType: 'text',
    inputLabel: 'Your answer'
  },
  'url-shortener': {
    id: 'url-shortener',
    title: 'Design a URL Shortener',
    difficulty: 'Hard',
    difficultyClass: 'tag-hard',
    category: 'System Design',
    time: 35,
    description: 'Practice high-level system design thinking by designing a scalable URL-shortening service, similar to bit.ly.',
    instructions: 'Outline your design covering: API endpoints, database schema, how short codes are generated, handling scale (caching, load balancing), and edge cases. Write your design below.',
    inputType: 'text',
    inputLabel: 'Your design'
  },
  'arrays-hashing': {
    id: 'arrays-hashing',
    title: 'Arrays & Hashing Warm-up',
    difficulty: 'Easy',
    difficultyClass: 'tag-easy',
    category: 'DSA',
    time: 10,
    description: 'Warm up with fundamental array and hashmap operations you will use in almost every coding round.',
    instructions: 'Given an array of integers, determine whether any value appears more than once, using a hash set for O(n) time. Explain your approach, then write your solution as pseudocode or real code below.',
    inputType: 'code',
    inputLabel: 'Your solution (pseudocode or code)'
  },
  'binary-search': {
    id: 'binary-search',
    title: 'Binary Search Basics',
    difficulty: 'Easy',
    difficultyClass: 'tag-easy',
    category: 'DSA',
    time: 15,
    description: 'Strengthen your understanding of binary search — one of the most frequently tested algorithms in placement interviews.',
    instructions: 'Given a sorted array and a target value, write a function that returns the index of the target using binary search, or -1 if it is not found. Note the time complexity of your solution.',
    inputType: 'code',
    inputLabel: 'Your solution (pseudocode or code)'
  },
  'tell-me-about-yourself': {
    id: 'tell-me-about-yourself',
    title: 'Tell Me About Yourself',
    difficulty: 'Easy',
    difficultyClass: 'tag-easy',
    category: 'Interview',
    time: 12,
    description: 'Practice crafting a confident, structured answer to the question that opens almost every interview.',
    instructions: 'Prepare a 60–90 second answer to "Tell me about yourself" covering your background, key strengths, and what you are looking for next. Write your answer below as you would say it out loud.',
    inputType: 'text',
    inputLabel: 'Your answer'
  },
  'rate-limiter': {
    id: 'rate-limiter',
    title: 'Design a Rate Limiter',
    difficulty: 'Hard',
    difficultyClass: 'tag-hard',
    category: 'System Design',
    time: 30,
    description: 'Practice designing a system that controls how many requests a user or service can make within a time window.',
    instructions: 'Design a rate limiter for an API. Cover the algorithm you would use (e.g. token bucket, sliding window), where state is stored, how it behaves in a distributed system, and edge cases. Write your design below.',
    inputType: 'text',
    inputLabel: 'Your design'
  },
  'phishing': {
    id: 'phishing',
    title: 'Identify a Phishing Attack',
    difficulty: 'Medium',
    difficultyClass: 'tag-medium',
    category: 'Cybersecurity',
    time: 15,
    description: 'Sharpen your ability to spot the red flags of a phishing attempt before it causes real damage.',
    instructions: 'You receive an email claiming to be from your bank, asking you to verify your account by clicking a link. List the red flags you would check for, and explain step by step how you would verify whether this email is legitimate.',
    inputType: 'text',
    inputLabel: 'Your analysis'
  }
};

/* ---- Curated recommendation list for the dashboard ---- */
const RECOMMENDED_IDS = ['rate-limiter', 'behavioral', 'arrays-hashing'];

/* ---- localStorage progress helpers ---- */

const PROGRESS_KEY = 'abtalks_progress';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || { challenges: {} };
  } catch (e) {
    return { challenges: {} };
  }
}

function saveProgress(data) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}

function isChallengeCompleted(id) {
  const progress = getProgress();
  return !!(progress.challenges[id] && progress.challenges[id].completed);
}

function markChallengeComplete(id) {
  const challenge = CHALLENGES[id];
  if (!challenge) return;
  const progress = getProgress();
  progress.challenges[id] = {
    completed: true,
    completedAt: new Date().toISOString(),
    title: challenge.title,
    category: challenge.category,
    time: challenge.time
  };
  saveProgress(progress);
}

function getCompletedChallenges() {
  const progress = getProgress();
  return Object.values(progress.challenges)
    .filter(c => c.completed)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
}

/* ---- Dynamic challenge cards (used on index.html and dashboard.html) ---- */

function challengeCardHTML(id) {
  const c = CHALLENGES[id];
  if (!c) return '';
  return (
    '<article class="challenge-card" data-reveal>' +
    '<div class="challenge-card-top">' +
    '<span class="tag ' + c.difficultyClass + '">' + c.difficulty + '</span>' +
    '<span class="challenge-category">' + c.category + '</span>' +
    '</div>' +
    '<h3 class="challenge-title">' + c.title + '</h3>' +
    '<p class="challenge-card-desc">' + c.description + '</p>' +
    '<p class="challenge-time">⏱ ' + c.time + ' min estimated</p>' +
    '<a href="challenge.html?challenge=' + c.id + '" class="btn btn-outline btn-block">Start Challenge</a>' +
    '</article>'
  );
}

function renderChallengeGrid(containerId, ids) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const list = ids && ids.length ? ids : Object.keys(CHALLENGES);
  container.innerHTML = list.map(challengeCardHTML).join('');
}

/* ---- Generic UI: navbar, reveal-on-scroll, footer year, counters, bars ---- */

function initNavbar() {
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  if (!navToggle || !navMobile) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initRevealOnScroll() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
}

function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(tick);
}

function initCounters() {
  const statEls = document.querySelectorAll('[data-count]');
  if (!statEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  statEls.forEach(el => observer.observe(el));
}

function initProgressBars() {
  const barEls = document.querySelectorAll('.dash-progress-bar span[data-width]');
  if (!barEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  barEls.forEach(el => observer.observe(el));
}

/* ---- Dashboard page ---- */

function setStat(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.dataset.count = value;
}

function initDashboardStats() {
  const completed = getCompletedChallenges();

  const completedCount = completed.length;
  const categories = new Set(completed.map(c => c.category));
  const avgMinutes = completedCount
    ? Math.round(completed.reduce((sum, c) => sum + (c.time || 0), 0) / completedCount)
    : 0;
  const modes = new Set(completed.map(c => (c.category === 'Interview' ? 'Mock Interview' : 'Practice')));

  setStat('statCompleted', completedCount);
  setStat('statCategories', categories.size);
  setStat('statAvgMinutes', avgMinutes);
  setStat('statModes', modes.size);
}

function renderRecentActivity() {
  const list = document.getElementById('activityList');
  if (!list) return;

  const completed = getCompletedChallenges();

  if (!completed.length) {
    list.innerHTML =
      '<div class="dash-activity-item">' +
      '<span class="dash-activity-dot" aria-hidden="true" style="background: var(--text-faint);"></span>' +
      '<p class="dash-activity-text">No completed challenges yet — start practicing to see your activity here.</p>' +
      '<span class="dash-activity-time"></span>' +
      '</div>';
    return;
  }

  list.innerHTML = completed.map(c => {
    const date = new Date(c.completedAt);
    const timeStr = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return (
      '<div class="dash-activity-item">' +
      '<span class="dash-activity-dot" aria-hidden="true"></span>' +
      '<p class="dash-activity-text">Completed <span>' + c.title + '</span></p>' +
      '<span class="dash-activity-time">' + timeStr + '</span>' +
      '</div>'
    );
  }).join('');
}

/* ---- Backend API helper (falls back to local CHALLENGES if unavailable) ---- */

const API_BASE = 'http://localhost:3000/api';

async function fetchChallengeFromAPI(id) {
  try {
    const res = await fetch(`${API_BASE}/challenges/${id}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json && json.success ? json.data : null;
  } catch (e) {
    // Backend not running / network error — caller falls back to local data
    return null;
  }
}

/* ---- Challenge page ---- */

async function initChallengePage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('challenge');

  const contentEl = document.getElementById('challengeContent');
  const notFoundEl = document.getElementById('challengeNotFound');

  if (!id) {
    if (contentEl) contentEl.style.display = 'none';
    if (notFoundEl) notFoundEl.style.display = 'block';
    return;
  }

  // Try the backend first; if it's unavailable or the id isn't found there,
  // fall back to the local CHALLENGES object so the page still works offline.
  const apiChallenge = await fetchChallengeFromAPI(id);
  const challenge = apiChallenge || CHALLENGES[id];

  if (!challenge) {
    if (contentEl) contentEl.style.display = 'none';
    if (notFoundEl) notFoundEl.style.display = 'block';
    return;
  }

  document.title = challenge.title + ' — ABTalks';
  document.getElementById('chDifficulty').textContent = challenge.difficulty;
  document.getElementById('chDifficulty').className = 'tag ' + challenge.difficultyClass;
  document.getElementById('chCategory').textContent = challenge.category;
  document.getElementById('chTitle').textContent = challenge.title;
  document.getElementById('chTime').textContent = '⏱ ' + challenge.time + ' min estimated';
  document.getElementById('chDescription').textContent = challenge.description;
  document.getElementById('chInstructions').textContent = challenge.instructions;

  const answerLabel = document.getElementById('chAnswerLabel');
  const answerBox = document.getElementById('chAnswer');
  if (answerLabel) answerLabel.textContent = challenge.inputLabel;
  if (answerBox && challenge.inputType === 'code') answerBox.classList.add('mono');

  const statusEl = document.getElementById('chStatus');
  const submitBtn = document.getElementById('btnSubmit');
  const completeBtn = document.getElementById('btnComplete');
  const successMsg = document.getElementById('successMsg');

  function setStatus(text, cls) {
    statusEl.textContent = text;
    statusEl.className = 'dash-status-badge' + (cls ? ' ' + cls : '');
  }

  if (isChallengeCompleted(id)) {
    setStatus('Completed', 'completed');
    successMsg.style.display = 'block';
  }

  submitBtn.addEventListener('click', () => {
    if (!answerBox.value.trim()) {
      setStatus('Write an answer before submitting', 'in-progress');
      return;
    }
    setStatus('Answer Submitted', 'in-progress');
  });

  completeBtn.addEventListener('click', () => {
    markChallengeComplete(id);
    setStatus('Completed', 'completed');
    successMsg.style.display = 'block';
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* ---- Init ---- */

document.addEventListener('DOMContentLoaded', () => {
  renderChallengeGrid('challengesGrid');
  renderChallengeGrid('recommendedGrid', RECOMMENDED_IDS);

  initNavbar();
  initRevealOnScroll();
  initFooterYear();
  initCounters();
  initProgressBars();

  const page = document.body.dataset.page;

  if (page === 'dashboard') {
    initDashboardStats();
    renderRecentActivity();
  }

  if (page === 'challenge') {
    initChallengePage();
  }
});