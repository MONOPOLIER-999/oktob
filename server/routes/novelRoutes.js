const express = require("express");
const router = express.Router();
const authMiddleware = require("../Middleware/authMiddleware");
const novelController = require("../controllers/novelController");
// إنشاء رواية
router.post("/", authMiddleware, novelController.createNovel);
// جلب روايات المستخدم
router.get("/my", authMiddleware, novelController.getMyNovels);
// جلب كل الروايات العامة (للصفحة الرئيسية)
router.get("/all", novelController.getAllPublicNovels);
// البحث عن الروايات
router.get("/search", novelController.searchNovels);
// جلب رواية واحدة (للـ reader)
router.get("/:id", novelController.getNovelById);
// تعديل رواية
router.put("/:id", authMiddleware, novelController.updateNovel);
// حذف رواية
router.delete("/:id", authMiddleware, novelController.deleteNovel);
module.exports = router;