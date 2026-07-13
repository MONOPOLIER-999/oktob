const db = require("../database/db");

// جلب التعليقات ديال رواية معينة
exports.getCommentsByNovel = async (req, res) => {
    try {
        const { novelId } = req.params;
        const [rows] = await db.query(
            `SELECT c.id, c.content, c.created_at, u.id AS user_id, u.username, u.display_name, u.avatar
             FROM comments c
             JOIN users u ON c.user_id = u.id
             WHERE c.novel_id = ?
             ORDER BY c.created_at DESC`,
            [novelId]
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// إضافة تعليق جديد (خاص المستخدم يكون مسجل الدخول)
exports.createComment = async (req, res) => {
    try {
        const { novelId } = req.params;
        const { content } = req.body;
        if (!content || !content.trim()) {
            return res.status(400).json({ success: false, message: "Comment cannot be empty." });
        }
        // Verify the novel exists
        const [novel] = await db.query("SELECT id FROM novels WHERE id = ?", [novelId]);
        if (novel.length === 0) {
            return res.status(404).json({ success: false, message: "Novel not found." });
        }
        const [result] = await db.query(
            "INSERT INTO comments (novel_id, user_id, content) VALUES (?, ?, ?)",
            [novelId, req.user.id, content.trim()]
        );
        const [rows] = await db.query(
            `SELECT c.id, c.content, c.created_at, u.id AS user_id, u.username, u.display_name, u.avatar
             FROM comments c
             JOIN users u ON c.user_id = u.id
             WHERE c.id = ?`,
            [result.insertId]
        );
        res.status(201).json({ success: true, comment: rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// حذف تعليق (كاتب التعليق فقط)
exports.deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query(
            "DELETE FROM comments WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );
        if (result.affectedRows === 0) {
            return res.status(403).json({ success: false, message: "You can't delete this comment." });
        }
        res.json({ success: true, message: "Comment deleted." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
