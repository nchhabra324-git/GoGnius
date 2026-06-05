const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  name: { type: String },
  email: { type: String },
  phone: { type: String },
  photo: { type: String, default: null },
  daysLoggedIn: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  lastLoginDate: { type: Date, default: Date.now },
  lastStudyDate: { type: Date },
  englishPhase: { type: String, default: 'Beginner' },
  mathsPhase: { type: String, default: 'Beginner' },
  aptitudePhase: { type: String, default: 'Beginner' },
  totalXP: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
