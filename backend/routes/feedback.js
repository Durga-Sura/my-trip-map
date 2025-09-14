const express = require('express');
const { submitFeedback, getFeedback } = require('../controllers/feedbackController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/', submitFeedback);
router.get('/', getFeedback); // Admin route in production

module.exports = router;
