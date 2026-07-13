const db = require('../database/db');
// 1. Create & Publish Chapter
exports.createChapter = async (req, res) => {
    try {
        const { novel_id, title, content, chapter_number } = req.body;
        const author_id = req.user.id;
        if (!novel_id || !title || !content || !chapter_number) {
            return res.status(400).json({ message: "Please fill all chapter fields!" });
        }
        // Security Verification
        const verifyQuery = "SELECT id FROM novels WHERE id = ? AND author_id = ?";
        const [novels] = await db.query(verifyQuery, [novel_id, author_id]);
        if (novels.length === 0) {
            return res.status(403).json({ message: "You don't have permission to add a chapter to this novel!" });
        }
        const insertQuery = "INSERT INTO chapters (novel_id, title, content, chapter_number) VALUES (?, ?, ?, ?)";
        const [result] = await db.query(insertQuery, [novel_id, title, content, chapter_number]);
        res.status(201).json({ message: "Chapter published successfully!", chapterId: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error saving the chapter." });
    }
};
// 2. Get chapters list for a novel (public)
exports.getNovelChapters = async (req, res) => {
    try {
        const novel_id = req.params.novelId;
        const query = "SELECT id, title, chapter_number, created_at FROM chapters WHERE novel_id = ? ORDER BY chapter_number ASC";
        const [results] = await db.query(query, [novel_id]);
        res.status(200).json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching chapters." });
    }
};
// 3. Get a single chapter with full content (for reader)
exports.getChapterById = async (req, res) => {
    try {
        const { chapterId } = req.params;
        const query = "SELECT * FROM chapters WHERE id = ?";
        const [results] = await db.query(query, [chapterId]);
        if (results.length === 0) {
            return res.status(404).json({ message: "Chapter not found." });
        }
        res.status(200).json(results[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching chapter." });
    }
};