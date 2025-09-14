const express = require('express');
const { register, login } = require('../controllers/authController');
const { validateLocationAccess } = require('../middleware/location');

const router = express.Router();

router.post('/register', validateLocationAccess, register);
router.post('/login', validateLocationAccess, login);

module.exports = router;
