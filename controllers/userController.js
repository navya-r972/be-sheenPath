const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      educationLevel: user.educationLevel,
      interests: user.interests,
      goals: user.goals,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      user.password = req.body.password;
    }
    user.educationLevel = req.body.educationLevel || user.educationLevel;
    user.interests = req.body.interests || user.interests;
    user.goals = req.body.goals || user.goals;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      educationLevel: updatedUser.educationLevel,
      interests: updatedUser.interests,
      goals: updatedUser.goals,
      token: req.body.password ? require('../utils/generateToken')(updatedUser._id) : undefined // Optional: issue new token if password changes? Not strictly necessary for JWT unless we want to invalidate old ones (which we can't easily do without blacklist).
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

module.exports = {
  getUserProfile,
  updateUserProfile,
};
