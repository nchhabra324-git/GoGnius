const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progress.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/:subject', authMiddleware, progressController.getProgress);
router.post('/topic', authMiddleware, progressController.completeTopic);
router.post('/chapter', authMiddleware, progressController.submitChapterQuiz);
router.get('/plan/:subject', authMiddleware, progressController.getStudyPlan);

module.exports = router;
