const express = require("express");
const router = express.Router();
const authMiddleware = require("../Middleware/authMiddleware");
const commentController = require("../controllers/commentController");

// جلب التعليقات (عام)
router.get("/:novelId", commentController.getCommentsByNovel);
// إضافة تعليق (خاص تسجيل الدخول)
router.post("/:novelId", authMiddleware, commentController.createComment);
// حذف تعليق (خاص تسجيل الدخول + كاتب التعليق)
router.delete("/:id", authMiddleware, commentController.deleteComment);

module.exports = router;
