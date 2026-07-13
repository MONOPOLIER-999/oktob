const db = require('./server/database/db');

async function columnExists(table, column) {
    const [rows] = await db.query(
        `SELECT COUNT(*) AS cnt
         FROM information_schema.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE()
           AND TABLE_NAME = ?
           AND COLUMN_NAME = ?`,
        [table, column]
    );
    return rows[0].cnt > 0;
}

async function migrate() {
    try {
        console.log('Starting wallet migration...');

        // 1. Check/Add coins column in users table
        const hasCoins = await columnExists('users', 'coins');
        if (!hasCoins) {
            await db.query("ALTER TABLE users ADD COLUMN coins INT NOT NULL DEFAULT 0");
            console.log('✅ Added coins column to users table');
        } else {
            console.log('ℹ️ coins column already exists in users table, skipping');
        }

        // 2. Check/Create wallet_transactions table
        await db.query(`
            CREATE TABLE IF NOT EXISTS wallet_transactions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                type ENUM('topup','gift_sent','gift_received','withdraw_request') NOT NULL,
                amount INT NOT NULL,
                related_user_id INT DEFAULT NULL,
                related_novel_id INT DEFAULT NULL,
                status ENUM('pending','completed','rejected') NOT NULL DEFAULT 'completed',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (related_user_id) REFERENCES users(id) ON DELETE SET NULL,
                FOREIGN KEY (related_novel_id) REFERENCES novels(id) ON DELETE SET NULL
            )
        `);
        console.log('✅ wallet_transactions table ready');

        console.log('🎉 Wallet migration complete!');
    } catch (e) {
        console.error('❌ Wallet migration error:', e.message);
    } finally {
        process.exit(0);
    }
}

migrate();
