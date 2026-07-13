const express = require("express");
const cors = require("cors");
const path = require("path");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const db = require("./database/db");
const authRoutes = require("./routes/authRoutes");
const novelRoutes = require("./routes/novelRoutes");
const chapterRoutes = require("./routes/chapterRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const libraryRoutes = require("./routes/libraryRoutes");
const commentRoutes = require("./routes/commentRoutes");
const ratingRoutes = require("./routes/ratingRoutes");
const aiRoutes = require("./routes/aiRoutes");
const walletRoutes = require("./routes/walletRoutes");

const app = express();

// 1. Security Headers (disable Content Security Policy to allow external image/CDN/font loading in development)
app.use(helmet({ contentSecurityPolicy: false }));

// 2. CORS setup
app.use(cors());

// 3. Request parsers
app.use(express.json());

// 4. Configure Rate Limiters
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 300, // Limit each IP to 300 requests per window
    message: { message: "Too many requests from this IP, please try again later." }
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20, // Limit each IP to 20 auth requests per window
    message: { message: "Too many login/registration attempts. Please try again after 15 minutes." }
});

const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 30, // Limit each IP to 30 AI assistant requests per window
    message: { message: "Too many AI assistant requests. Please try again after 15 minutes." }
});

// Apply general limiter globally
app.use(generalLimiter);

// 5. Serve uploaded cover images statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 6. Routes integration
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/novels", novelRoutes);
app.use("/api/chapters", chapterRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/library", libraryRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/ai", aiLimiter, aiRoutes);
app.use("/api/wallet", walletRoutes);

app.get("/", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT NOW() AS server_time");
        res.json({
            message: "Oktob API is running 🚀",
            database: "Connected ✅",
            serverTime: rows[0].server_time
        });
    } catch (err) {
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});