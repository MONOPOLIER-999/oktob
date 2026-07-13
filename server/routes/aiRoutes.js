const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../Middleware/authMiddleware');

// L-kouttab bghraw ykounou connecté bach ykhdmo b AI (bach ma-y3ayto-ch b lfoulousse dyal API b lfaraghd)
router.post('/assist', authMiddleware, aiController.assistWriting);

module.exports = router;
