const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  species: { type: String },
  photoUrl: { type: String },
  wateringFrequency: { type: String },
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Plant', plantSchema);
