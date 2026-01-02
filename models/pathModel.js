const mongoose = require('mongoose');

const resourceSchema = mongoose.Schema({
  title: { type: String, required: true },
  link: { type: String, required: true },
  type: { type: String, enum: ['video', 'article', 'course', 'book'], default: 'article' }
});

const pathSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    skills: [
      {
        type: String,
      },
    ],
    duration: {
      type: String, // e.g., "4 weeks", "10 hours"
      required: true,
    },
    resources: [resourceSchema],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
  },
  {
    timestamps: true,
  }
);

const LearningPath = mongoose.model('LearningPath', pathSchema);

module.exports = LearningPath;
