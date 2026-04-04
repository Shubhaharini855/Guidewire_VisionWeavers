const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getProfile, getActivity, getNotifications } = require('../controllers/userController');

router.get('/profile', auth, getProfile);
router.get('/activity', auth, getActivity);
router.get('/notifications', auth, getNotifications);

module.exports = router;
