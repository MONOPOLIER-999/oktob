const jwt = require("jsonwebtoken");
const db = require("../database/db");
const bcrypt = require("bcrypt");
// ==========================================
// CONTROLLER: REGISTER FLOW
// ==========================================
exports.register = async (req, res) => {
    try {
        console.log("=== DATA JAYA MEN FRONTEND ===");
        console.log(req.body);
        const { username, display_name, email, password } = req.body;
        // Basic validation
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Please fill all required fields (username, email, password)."
            });
        }
        // Default display_name to username if not provided
        const finalDisplayName = display_name || username;
        // Check if user already exists
        const [existing] = await db.query(
            "SELECT id FROM users WHERE email = ? OR username = ?",
            [email, username]
        );
        if (existing.length > 0) {
            return res.status(400).json({
                message: "Username or Email already exists."
            });
        }
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Insert into database
        await db.query(
            `INSERT INTO users 
            (username, display_name, email, password_hash) 
            VALUES (?, ?, ?, ?)`,
            [username, finalDisplayName, email, hashedPassword]
        );
        res.status(201).json({
            success: true,
            message: "Account created successfully."
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server Error"
        });
    }
};
// ==========================================
// CONTROLLER: LOGIN FLOW
// ==========================================
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "Please fill all fields."
            });
        }
        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );
        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }
        const user = users[0];
        const validPassword = await bcrypt.compare(
            password,
            user.password_hash
        );
        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );
        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                username: user.username,
                display_name: user.display_name,
                role: user.role
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server Error"
        });
    }
};