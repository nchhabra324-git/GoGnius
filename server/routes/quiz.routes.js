const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/upload', authMiddleware, quizController.uploadQuiz);
router.get('/:subject/:topic', authMiddleware, quizController.getQuiz);

module.exports = router;
