const express = require("express");
const router = express.Router();
const authMiddleware = require("../Middleware/authMiddleware");
const libraryController = require("../controllers/libraryController");
// Get user's library
router.get("/", authMiddleware, libraryController.getLibrary);
// Add novel to library
router.post("/add", authMiddleware, libraryController.addToLibrary);
// Remove novel from library
router.delete("/:novelId", authMiddleware, libraryController.removeFromLibrary);
module.exports = router;

