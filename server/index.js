






// ABTalks API — server foundation

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// ---- Middleware ----
app.use(cors());
app.use(express.json());

// ---- Challenge data ----
// Mirrors the CHALLENGES object in frontend/script.js so the API and the
// local fallback stay consistent. (Kept as a plain object here — no shared
// import — to avoid mixing browser and Node module systems.)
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

// ---- Routes ----
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'ABTalks API is running'
  });
});

app.get('/api/challenges', (req, res) => {
  res.json({
    success: true,
    data: Object.values(CHALLENGES)
  });
});

app.get('/api/challenges/:id', (req, res) => {
  const challenge = CHALLENGES[req.params.id];

  if (!challenge) {
    return res.status(404).json({
      success: false,
      message: `Challenge with id "${req.params.id}" not found`
    });
  }

  res.json({
    success: true,
    data: challenge
  });
});

// ---- Start server ----
app.listen(PORT, () => {
  console.log(`✅ ABTalks API is running at http://localhost:${PORT}`);
});