const db = require("../database/db");

// جلب معدل التقييم وعدد المصوتين لرواية معينة (عام، بلا تسجيل دخول)
exports.getNovelRating = async (req, res) => {
    try {
        const { novelId } = req.params;
        const [rows] = await db.query(
            `SELECT COUNT(*) AS count, COALESCE(AVG(rating), 0) AS average
             FROM ratings WHERE novel_id = ?`,
            [novelId]
        );
        res.json({
            count: rows[0].count,
            average: parseFloat(rows[0].average).toFixed(1)
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// جلب التقييم ديال المستخدم الحالي لرواية معينة (خاص يكون مسجل الدخول)
exports.getUserRating = async (req, res) => {
    try {
        const { novelId } = req.params;
        const [rows] = await db.query(
            "SELECT rating FROM ratings WHERE novel_id = ? AND user_id = ?",
            [novelId, req.user.id]
        );
        res.json({ rating: rows.length > 0 ? rows[0].rating : 0 });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// إضافة أو تعديل تقييم (خاص يكون مسجل الدخول) — 1 لـ 5 نجوم
exports.rateNovel = async (req, res) => {
    try {
        const { novelId } = req.params;
        const rating = parseInt(req.body.rating, 10);
        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ success: false, message: "Rating must be between 1 and 5." });
        }
        const [novel] = await db.query("SELECT id FROM novels WHERE id = ?", [novelId]);
        if (novel.length === 0) {
            return res.status(404).json({ success: false, message: "Novel not found." });
        }
        await db.query(
            `INSERT INTO ratings (novel_id, user_id, rating)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE rating = VALUES(rating)`,
            [novelId, req.user.id, rating]
        );
        const [rows] = await db.query(
            `SELECT COUNT(*) AS count, COALESCE(AVG(rating), 0) AS average
             FROM ratings WHERE novel_id = ?`,
            [novelId]
        );
        res.json({
            success: true,
            message: "Rating saved.",
            yourRating: rating,
            count: rows[0].count,
            average: parseFloat(rows[0].average).toFixed(1)
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
