// Wallet / Coins Controller — LES BASES GHI (skeleton dyal nidam dyal coins)
// -----------------------------------------------------------------------
// - topUp: DEMO ghi. Kayzid coins direct l compte bla ma ykhdem b chi
//   payment gateway real (CMI, Stripe, PayPal...). Khass tzid l-integration
//   real f had function 9bel matdiro live m3a users.
// - giftCoins: khddama b sa7 100% — ghi transfer interne bin reader w writer
//   (matkhesch chi API external, ghi UPDATE f database).
// - requestWithdraw: kaysajjel ghi "talab" (status='pending'). MA KAYSalich
//   flous real l 7ta 7ad — khassek bnadem (admin) ymchi ychouf talabat w
//   ydir transfer bancaire b yeddo, mnbaad ybeddel status l 'completed'.

const db = require('../database/db');

// 1. Chouf balance dyalek
exports.getBalance = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT coins FROM users WHERE id = ?", [req.user.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "User makaynch." });
        }
        res.status(200).json({ coins: rows[0].coins });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error f jib balance." });
    }
};

// 2. Top-up (DEMO — bla payment gateway real daba)
exports.topUp = async (req, res) => {
    try {
        const { amount } = req.body;
        const numAmount = Number(amount);
        if (!numAmount || numAmount <= 0) {
            return res.status(400).json({ message: "Khtar amount s7i7 (kbir mn 0)." });
        }

        // TODO: hna khass tzid verification dyal payment real (CMI / Stripe / PayPal)
        // qbel matzid coins b sa7. Daba ghi demo bach nqderou ntestiw l-feature.
        await db.query("UPDATE users SET coins = coins + ? WHERE id = ?", [numAmount, req.user.id]);
        await db.query(
            "INSERT INTO wallet_transactions (user_id, type, amount, status) VALUES (?, 'topup', ?, 'completed')",
            [req.user.id, numAmount]
        );

        const [rows] = await db.query("SELECT coins FROM users WHERE id = ?", [req.user.id]);
        res.status(200).json({
            message: "Top-up t-dar b sa7 (DEMO — bla payment real 7ta daba).",
            coins: rows[0].coins
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error f top-up." });
    }
};

// 3. Reader kaydi coins l writer li bgha (support/gift)
exports.giftCoins = async (req, res) => {
    const connection = await db.getConnection();
    try {
        const { writer_id, amount, novel_id } = req.body;
        const numAmount = Number(amount);
        const readerId = req.user.id;

        if (!writer_id || !numAmount || numAmount <= 0) {
            connection.release();
            return res.status(400).json({ message: "Khass writer_id w amount s7i7." });
        }
        if (Number(writer_id) === readerId) {
            connection.release();
            return res.status(400).json({ message: "Mayemkench t3ti gift l rassek!" });
        }

        await connection.beginTransaction();

        // Verifi l-balance dyal reader (b lock bach mabqach race condition)
        const [readerRows] = await connection.query(
            "SELECT coins FROM users WHERE id = ? FOR UPDATE", [readerId]
        );
        if (readerRows.length === 0 || readerRows[0].coins < numAmount) {
            await connection.rollback();
            connection.release();
            return res.status(400).json({ message: "Ma3ndekch coins bezaf. 3mmer wallet dyalek." });
        }

        // Verifi wach writer kayn b sa7
        const [writerRows] = await connection.query(
            "SELECT id FROM users WHERE id = ?", [writer_id]
        );
        if (writerRows.length === 0) {
            await connection.rollback();
            connection.release();
            return res.status(404).json({ message: "Writer makaynch." });
        }

        // Transfer
        await connection.query("UPDATE users SET coins = coins - ? WHERE id = ?", [numAmount, readerId]);
        await connection.query("UPDATE users SET coins = coins + ? WHERE id = ?", [numAmount, writer_id]);

        await connection.query(
            `INSERT INTO wallet_transactions (user_id, type, amount, related_user_id, related_novel_id, status)
             VALUES (?, 'gift_sent', ?, ?, ?, 'completed')`,
            [readerId, numAmount, writer_id, novel_id || null]
        );
        await connection.query(
            `INSERT INTO wallet_transactions (user_id, type, amount, related_user_id, related_novel_id, status)
             VALUES (?, 'gift_received', ?, ?, ?, 'completed')`,
            [writer_id, numAmount, readerId, novel_id || null]
        );

        await connection.commit();
        connection.release();

        res.status(200).json({ message: "Gift t-sifta b sa7! Chokran 3la support." });
    } catch (err) {
        await connection.rollback();
        connection.release();
        console.error(err);
        res.status(500).json({ message: "Error f send gift." });
    }
};

// 4. Writer kaytleb y7wl coins li 3ndou l flous (ghi request, machi automatique)
exports.requestWithdraw = async (req, res) => {
    try {
        const { amount } = req.body;
        const numAmount = Number(amount);
        const userId = req.user.id;

        if (!numAmount || numAmount <= 0) {
            return res.status(400).json({ message: "Khtar amount s7i7." });
        }

        const [rows] = await db.query("SELECT coins FROM users WHERE id = ?", [userId]);
        if (rows.length === 0 || rows[0].coins < numAmount) {
            return res.status(400).json({ message: "Ma3ndekch coins bezaf bach tsajjel had talab." });
        }

        // Ghi kaysajjel talab b status 'pending' — MAKAYBDLCH balance daba.
        // L-admin howa li khass ychouf had talabat w ydir transfer bancaire b yeddo,
        // mnbaad ybeddel status l 'completed' w yb9a ynaqqes coins mn balance.
        await db.query(
            "INSERT INTO wallet_transactions (user_id, type, amount, status) VALUES (?, 'withdraw_request', ?, 'pending')",
            [userId, numAmount]
        );

        res.status(200).json({
            message: "Talab dyalek t-sajjel b sa7! Rah pending — l-fri9 dyalna ghadi ytsalo bik bach ydiro transfer, hadchi mazal machi automatique."
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error f tsajjel talab." });
    }
};

// 5. (Optionnel) Historique dyal transactions dyal user
exports.getHistory = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM wallet_transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT 50",
            [req.user.id]
        );
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error f jib history." });
    }
};
