// routes/auth.js

const express    = require('express');
const router     = express.Router();
const authCtrl   = require('../controllers/authController');
const authMiddle = require('../middleware/auth');

router.post('/register', authCtrl.register);
router.post('/login',    authCtrl.login);
router.get('/profile',   authMiddle, authCtrl.getProfile);

module.exports = router;
