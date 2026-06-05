const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String,
  explanation: String
});

const quizSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  chapterId: { type: Number },
  topic: { type: String, required: true },
  questions: [questionSchema]
}, { timestamps: true });

// Ensure unique quiz per subject and topic
quizSchema.index({ subject: 1, topic: 1 }, { unique: true });

module.exports = mongoose.model('Quiz', quizSchema);
