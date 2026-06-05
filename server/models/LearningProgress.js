const mongoose = require('mongoose');

const learningProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, enum: ['English', 'Maths', 'Aptitude'], required: true },
  
  currentPhase: { type: String, default: 'Beginner' },
  currentChapterId: { type: Number, default: 1 },
  currentTopic: { type: String, default: '' },
  
  completedChapters: [{ type: Number }], // Array of Chapter IDs
  completedTopics: [{ type: String }],   // Array of Topic Names (passed >= 80%)
  attemptedTopics: [{ type: String }],   // Array of Topic Names (attempted at least once)
  
  incorrectQuestions: [{
    topic: String,
    prompt: String,
    options: [String],
    correctIndex: Number,
    explanation: String
  }],
  
  chapterScores: [{
    chapterId: Number,
    score: Number,
    attempts: Number
  }]
}, { timestamps: true });

// Ensure unique progress document per user per subject
learningProgressSchema.index({ user: 1, subject: 1 }, { unique: true });

module.exports = mongoose.model('LearningProgress', learningProgressSchema);
