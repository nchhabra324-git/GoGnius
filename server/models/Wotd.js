const mongoose = require('mongoose');

const wotdSchema = new mongoose.Schema({
  word: { type: String, required: true },
  phonetic: { type: String },
  def: { type: String, required: true },
  example: { type: String },
  date: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Wotd', wotdSchema);
