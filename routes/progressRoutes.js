const express = require('express');
const router = express.Router();
const {
  updateProgress,
  getUserProgress,
} = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, updateProgress).get(protect, getUserProgress);

module.exports = router;
