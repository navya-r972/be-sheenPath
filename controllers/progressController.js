const asyncHandler = require('express-async-handler');
const Progress = require('../models/progressModel');

// @desc    Update or create progress for a path
// @route   POST /api/progress
// @access  Private
const updateProgress = asyncHandler(async (req, res) => {
  const { pathId, status, percentage } = req.body;

  let progress = await Progress.findOne({
    user: req.user._id,
    path: pathId,
  });

  if (progress) {
    progress.status = status || progress.status;
    progress.percentage = percentage !== undefined ? percentage : progress.percentage;
    const updatedProgress = await progress.save();
    res.json(updatedProgress);
  } else {
    progress = new Progress({
      user: req.user._id,
      path: pathId,
      status: status || 'started',
      percentage: percentage || 0,
    });
    const createdProgress = await progress.save();
    res.status(201).json(createdProgress);
  }
});

// @desc    Get user progress for all paths
// @route   GET /api/progress
// @access  Private
const getUserProgress = asyncHandler(async (req, res) => {
  const progress = await Progress.find({ user: req.user._id }).populate('path', 'title duration');
  res.json(progress);
});

module.exports = {
  updateProgress,
  getUserProgress,
};
