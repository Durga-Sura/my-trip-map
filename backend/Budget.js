const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sourceLocation: {
    type: String,
    required: [true, 'Please provide source location']
  },
  destination: {
    type: String,
    required: [true, 'Please provide destination']
  },
  duration: {
    type: Number,
    required: [true, 'Please provide trip duration'],
    min: 1
  },
  expenses: {
    accommodation: {
      type: Number,
      required: true,
      min: 0
    },
    food: {
      type: Number,
      required: true,
      min: 0
    },
    transportation: {
      type: Number,
      required: true,
      min: 0
    },
    activities: {
      type: Number,
      required: true,
      min: 0
    }
  },
  totalBudget: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  }
}, {
  timestamps: true
});

// Calculate total before saving
budgetSchema.pre('save', function(next) {
  this.totalBudget = this.duration * (
    this.expenses.accommodation + 
    this.expenses.food + 
    this.expenses.transportation + 
    this.expenses.activities
  );
  next();
});

module.exports = mongoose.model('Budget', budgetSchema);
