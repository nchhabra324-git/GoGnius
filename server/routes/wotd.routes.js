const express = require('express');
const router = express.Router();
const wotdController = require('../controllers/wotd.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/upload', authMiddleware, wotdController.uploadWotd);
router.get('/', authMiddleware, wotdController.getWotd);

module.exports = router;
