const db = require("../database/db");
// Add novel to library
exports.addToLibrary = async (req, res) => {
    try {
        const { novel_id } = req.body;
        const user_id = req.user.id;
        if (!novel_id) {
            return res.status(400).json({ success: false, message: "novel_id is required." });
        }
        // Check if already in library
        const [existing] = await db.query(
            "SELECT id FROM library WHERE user_id = ? AND novel_id = ?",
            [user_id, novel_id]
        );
        if (existing.length > 0) {
            return res.json({ success: true, message: "Already in library.", alreadyAdded: true });
        }
        await db.query(
            "INSERT INTO library (user_id, novel_id) VALUES (?, ?)",
            [user_id, novel_id]
        );
        res.status(201).json({ success: true, message: "Novel added to library." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
// Get user's library
exports.getLibrary = async (req, res) => {
    try {
        const user_id = req.user.id;
        const [rows] = await db.query(
            `SELECT n.*, u.username as author_name, l.created_at as saved_at
             FROM library l
             JOIN novels n ON l.novel_id = n.id
             JOIN users u ON n.author_id = u.id
             WHERE l.user_id = ?
             ORDER BY l.created_at DESC`,
            [user_id]
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
// Remove novel from library
exports.removeFromLibrary = async (req, res) => {
    try {
        const user_id = req.user.id;
        const novel_id = req.params.novelId;
        await db.query(
            "DELETE FROM library WHERE user_id = ? AND novel_id = ?",
            [user_id, novel_id]
        );
        res.json({ success: true, message: "Removed from library." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
