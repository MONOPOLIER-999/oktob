const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const authMiddleware = require('../Middleware/authMiddleware');

// Kolhom khassehom login (authMiddleware)
router.get('/balance', authMiddleware, walletController.getBalance);
router.get('/history', authMiddleware, walletController.getHistory);
router.post('/topup', authMiddleware, walletController.topUp);
router.post('/gift', authMiddleware, walletController.giftCoins);
router.post('/withdraw', authMiddleware, walletController.requestWithdraw);

module.exports = router;
