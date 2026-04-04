const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getPolicyDetails, estimatePremium, getTriggers, getClaimsStatus } = require('../controllers/policyController');

router.get('/details', auth, getPolicyDetails);
router.post('/premium', auth, estimatePremium);
router.get('/triggers', auth, getTriggers);
router.get('/claims', auth, getClaimsStatus);

module.exports = router;
