const db = require("../database/db");
// إنشاء رواية
exports.createNovel = async (req, res) => {
    try {
        const { title, description, genre, cover_image, hashtags, language, status } = req.body;
        const [result] = await db.query(
            `INSERT INTO novels (author_id, title, description, genre, cover_image, hashtags, language, status)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                req.user.id, 
                title, 
                description, 
                genre, 
                cover_image || 'default-cover.jpg', 
                hashtags || '',
                language || 'English',
                status || 'Ongoing'
            ]
        );
        res.status(201).json({
            success: true,
            novelId: result.insertId,
            message: "Novel created successfully."
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};
// جلب روايات الكاتب
exports.getMyNovels = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM novels WHERE author_id = ? ORDER BY id DESC",
            [req.user.id]
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};
// جلب رواية واحدة بالـ ID
exports.getNovelById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query(
            `SELECT n.*, u.username as author_name 
             FROM novels n 
             JOIN users u ON n.author_id = u.id 
             WHERE n.id = ?`,
            [id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: "Novel not found." });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
// جلب كل الروايات العامة (للصفحة الرئيسية)
exports.getAllPublicNovels = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT n.*, u.username as author_name, u.display_name as author_display
             FROM novels n
             JOIN users u ON n.author_id = u.id
             WHERE n.status != 'Draft'
             ORDER BY n.id DESC`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// البحث عن الروايات
exports.searchNovels = async (req, res) => {
    try {
        const { q } = req.query;
        const query = q ? q.trim() : "";
        let sql = `
            SELECT n.*, u.username as author_name 
            FROM novels n 
            JOIN users u ON n.author_id = u.id
        `;
        let params = [];
        if (query) {
            sql += " WHERE n.title LIKE ? OR n.description LIKE ? OR n.genre LIKE ? OR n.hashtags LIKE ?";
            const wild = `%${query}%`;
            params = [wild, wild, wild, wild];
        }
        sql += " ORDER BY n.id DESC";
        const [rows] = await db.query(sql, params);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};
// تعديل رواية
exports.updateNovel = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, genre, cover_image, hashtags, language, status } = req.body;
        const author_id = req.user.id;
        if (!title || !description || !genre) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }
        // Verify ownership
        const [existing] = await db.query(
            "SELECT id FROM novels WHERE id = ? AND author_id = ?",
            [id, author_id]
        );
        if (existing.length === 0) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to edit this novel."
            });
        }
        await db.query(
            `UPDATE novels 
             SET title = ?, description = ?, genre = ?, cover_image = ?, hashtags = ?, language = ?, status = ?
             WHERE id = ?`,
            [
                title, 
                description, 
                genre, 
                cover_image || 'default-cover.jpg', 
                hashtags || '',
                language || 'English',
                status || 'Ongoing',
                id
            ]
        );
        // Return updated novel
        const [updated] = await db.query("SELECT * FROM novels WHERE id = ?", [id]);
        res.json({
            success: true,
            message: "Novel updated successfully.",
            novel: updated[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};
// حذف رواية
exports.deleteNovel = async (req, res) => {
    try {
        await db.query(
            "DELETE FROM novels WHERE id = ? AND author_id = ?",
            [req.params.id, req.user.id]
        );
        res.json({
            success: true,
            message: "Novel deleted successfully."
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};