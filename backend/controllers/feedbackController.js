const Feedback = require('../models/Feedback');

// Submit feedback
const submitFeedback = async (req, res) => {
  try {
    const { comments, rating, category } = req.body;
    
    const feedback = await Feedback.create({
      userId: req.user._id,
      comments,
      rating,
      category
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback!',
      data: feedback
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// Get all feedback (admin only)
const getFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find().populate('userId', 'name email').sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: feedback.length,
      data: feedback
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = { submitFeedback, getFeedback };
