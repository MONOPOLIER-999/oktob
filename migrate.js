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
        if (!(await columnExists('novels', 'language'))) {
            await db.query(
                "ALTER TABLE novels ADD COLUMN `language` VARCHAR(50) DEFAULT 'English'"
            );
            console.log('✅ Added language column');
        } else {
            console.log('ℹ️ language column already exists, skipping');
        }

        if (!(await columnExists('novels', 'status'))) {
            await db.query(
                "ALTER TABLE novels ADD COLUMN `status` ENUM('Ongoing','Completed','Hiatus','Draft') DEFAULT 'Ongoing'"
            );
            console.log('✅ Added status column');
        } else {
            console.log('ℹ️ status column already exists, skipping');
        }

        console.log('🎉 Migration complete!');
    } catch (e) {
        console.error('❌ Migration error:', e.message);
    } finally {
        process.exit(0);
    }
}

migrate();