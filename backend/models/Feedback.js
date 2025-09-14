const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  category: {
    type: String,
    enum: ['general', 'budget', 'weather', 'places', 'user-experience', 'technical'],
    default: 'general'
  },
  comments: {
    type: String,
    required: [true, 'Please provide feedback comments'],
    maxlength: 1000
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Feedback', feedbackSchema);
