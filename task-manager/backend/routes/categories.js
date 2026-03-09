/**
 * Categories Routes - returns available categories
 */
const express = require('express');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

const CATEGORIES = [
  { id: 'personal', label: 'Personal', icon: '👤', color: '#6366f1' },
  { id: 'work', label: 'Work', icon: '💼', color: '#f59e0b' },
  { id: 'school', label: 'School', icon: '🏫', color: '#10b981' },
  { id: 'academic', label: 'Academic', icon: '📚', color: '#3b82f6' },
  { id: 'administrative', label: 'Administrative', icon: '🗂️', color: '#8b5cf6' },
  { id: 'events', label: 'Events', icon: '🎉', color: '#ec4899' },
  { id: 'student-support', label: 'Student Support', icon: '🎓', color: '#14b8a6' },
  { id: 'health', label: 'Health', icon: '❤️', color: '#ef4444' },
  { id: 'finance', label: 'Finance', icon: '💰', color: '#84cc16' },
  { id: 'other', label: 'Other', icon: '📌', color: '#6b7280' }
];

router.get('/', (req, res) => {
  res.json({ success: true, categories: CATEGORIES });
});

module.exports = router;
