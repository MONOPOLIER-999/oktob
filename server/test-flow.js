const mysql = require('mysql2/promise');
require('dotenv').config({path: './.env'});
const API = "http://localhost:5000";
async function main() {
    console.log("Starting End-to-End API and Database Flow Verification...");
    const testUser = {
        username: "testuser_" + Date.now(),
        email: "test_" + Date.now() + "@test.com",
        password: "securepassword123"
    };
    let token = "";
    let novelId = null;
    try {
        // 1. Register User
        console.log("\n1. Testing Register endpoint...");
        const regRes = await fetch(`${API}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        const regData = await regRes.json();
        console.log("Register Response:", regRes.status, regData);
        if (regRes.status !== 201) throw new Error("Registration failed");
        // 2. Login User
        console.log("\n2. Testing Login endpoint...");
        const loginRes = await fetch(`${API}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: testUser.email, password: testUser.password })
        });
        const loginData = await loginRes.json();
        console.log("Login Response:", loginRes.status, loginData.success ? "Success" : "Failed");
        if (loginRes.status !== 200 || !loginData.success) throw new Error("Login failed");
        token = loginData.token;
        // 3. Create Novel
        console.log("\n3. Testing Create Novel endpoint...");
        const novelRes = await fetch(`${API}/api/novels`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                title: "Test Novel Title",
                description: "This is a test novel description.",
                genre: "Fantasy"
            })
        });
        const novelData = await novelRes.json();
        console.log("Create Novel Response:", novelRes.status, novelData);
        if (novelRes.status !== 201 || !novelData.success) throw new Error("Novel creation failed");
        novelId = novelData.novelId;
        // 4. Get My Novels
        console.log("\n4. Testing Get My Novels endpoint...");
        const getNovRes = await fetch(`${API}/api/novels/my`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const novelsList = await getNovRes.json();
        console.log("Get Novels Response:", getNovRes.status, "Count:", novelsList.length);
        if (getNovRes.status !== 200) throw new Error("Get novels failed");
        // 5. Publish Chapter
        console.log("\n5. Testing Publish Chapter endpoint...");
        const chapRes = await fetch(`${API}/api/chapters/publish`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                novel_id: novelId,
                title: "Test Chapter 1",
                content: "Once upon a time in a database test...",
                chapter_number: 1
            })
        });
        const chapData = await chapRes.json();
        console.log("Publish Chapter Response:", chapRes.status, chapData);
        if (chapRes.status !== 201) throw new Error("Publish chapter failed");
        // 6. Get Chapters
        console.log("\n6. Testing Get Chapters endpoint...");
        const getChapsRes = await fetch(`${API}/api/chapters/${novelId}`);
        const chapsList = await getChapsRes.json();
        console.log("Get Chapters Response:", getChapsRes.status, "Count:", chapsList.length);
        if (getChapsRes.status !== 200 || chapsList.length === 0) throw new Error("Get chapters failed");
        console.log("\nE2E Flow Verified Successfully! All tests passed! 🎉");
    } catch (e) {
        console.error("\n❌ E2E Flow Verification Failed:", e.message);
    } finally {
        // Clean up database records
        console.log("\nCleaning up database test records...");
        const pool = mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });
        try {
            if (novelId) {
                // Delete chapters
                await pool.query("DELETE FROM chapters WHERE novel_id = ?", [novelId]);
                // Delete novel
                await pool.query("DELETE FROM novels WHERE id = ?", [novelId]);
                console.log("Test novel and chapters deleted.");
            }
            await pool.query("DELETE FROM users WHERE email = ?", [testUser.email]);
            console.log("Test user deleted.");
        } catch (dbErr) {
            console.error("Failed to clean up records:", dbErr.message);
        } finally {
            await pool.end();
        }
    }
}
main();
