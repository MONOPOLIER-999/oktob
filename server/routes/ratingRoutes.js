const express = require("express");
const router = express.Router();
const authMiddleware = require("../Middleware/authMiddleware");
const ratingController = require("../controllers/ratingController");

// جلب معدل التقييم العام (عام)
router.get("/:novelId", ratingController.getNovelRating);
// جلب التقييم ديال المستخدم الحالي (خاص تسجيل الدخول)
router.get("/:novelId/mine", authMiddleware, ratingController.getUserRating);
// إضافة/تعديل تقييم (خاص تسجيل الدخول)
router.post("/:novelId", authMiddleware, ratingController.rateNovel);

module.exports = router;
