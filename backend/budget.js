const express = require('express');
const { createBudget, getUserBudgets, updateBudget } = require('../controllers/budgetController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createBudget)
  .get(getUserBudgets);

router.route('/:id')
  .put(updateBudget);

module.exports = router;
