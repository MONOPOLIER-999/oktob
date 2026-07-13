const express = require('express');
const router = express.Router();
const chapterController = require('../controllers/chapterController');
const authMiddleware = require('../Middleware/authMiddleware');
// Publish a chapter (author only)
router.post('/publish', authMiddleware, chapterController.createChapter);
// Get chapters list for a novel (public)
router.get('/:novelId', chapterController.getNovelChapters);
// Get a single chapter with full content (public, for reader)
router.get('/read/:chapterId', chapterController.getChapterById);
module.exports = router;