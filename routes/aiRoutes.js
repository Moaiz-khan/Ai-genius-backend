const express = require('express');
const aiController = require('../controllers/aiController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes after this middleware require authentication
router.use(protect);

router.get('/free-model', aiController.freeModel);

// Premium and Admin only
router.post('/premium-model', restrictTo('Premium_User', 'Admin'), aiController.premiumModel);

// Admin only
router.delete('/purge-cache', restrictTo('Admin'), aiController.purgeCache);

module.exports = router;
