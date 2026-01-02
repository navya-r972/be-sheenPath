const asyncHandler = require('express-async-handler');
const LearningPath = require('../models/pathModel');

// @desc    Fetch all learning paths
// @route   GET /api/paths
// @access  Public
const getPaths = asyncHandler(async (req, res) => {
  const paths = await LearningPath.find({});
  res.json(paths);
});

// @desc    Fetch single learning path
// @route   GET /api/paths/:id
// @access  Public
const getPathById = asyncHandler(async (req, res) => {
  const path = await LearningPath.findById(req.params.id);

  if (path) {
    res.json(path);
  } else {
    res.status(404);
    throw new Error('Learning path not found');
  }
});

// @desc    Create a learning path
// @route   POST /api/paths
// @access  Private/Admin
const createPath = asyncHandler(async (req, res) => {
  const { title, description, skills, duration, resources } = req.body;

  const path = new LearningPath({
    title,
    description,
    skills,
    duration,
    resources,
    createdBy: req.user._id,
  });

  const createdPath = await path.save();
  res.status(201).json(createdPath);
});

// @desc    Update a learning path
// @route   PUT /api/paths/:id
// @access  Private/Admin
const updatePath = asyncHandler(async (req, res) => {
  const { title, description, skills, duration, resources } = req.body;

  const path = await LearningPath.findById(req.params.id);

  if (path) {
    path.title = title || path.title;
    path.description = description || path.description;
    path.skills = skills || path.skills;
    path.duration = duration || path.duration;
    path.resources = resources || path.resources;

    const updatedPath = await path.save();
    res.json(updatedPath);
  } else {
    res.status(404);
    throw new Error('Learning path not found');
  }
});

// @desc    Delete a learning path
// @route   DELETE /api/paths/:id
// @access  Private/Admin
const deletePath = asyncHandler(async (req, res) => {
  const path = await LearningPath.findById(req.params.id);

  if (path) {
    await path.deleteOne();
    res.json({ message: 'Learning path removed' });
  } else {
    res.status(404);
    throw new Error('Learning path not found');
  }
});

// @desc    Recommend paths based on user interests
// @route   GET /api/paths/recommend
// @access  Private
const getRecommendedPaths = asyncHandler(async (req, res) => {
    // Assuming user interests are available in req.user (populated by protect middleware)
    const userInterests = req.user.interests || [];

    if (userInterests.length === 0) {
        // Return popular or all paths if no interests
        const paths = await LearningPath.find({}).limit(5);
        return res.json(paths);
    }

    // Find paths where skills match user interests
    // This is a simple regex matching. In production, use text search or more sophisticated matching.
    const paths = await LearningPath.find({
        skills: { $in: userInterests }
    });

    res.json(paths);
});

module.exports = {
  getPaths,
  getPathById,
  createPath,
  updatePath,
  deletePath,
  getRecommendedPaths
};
