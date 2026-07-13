-- ============================================
-- Migration: Coin / Wallet System (basics only)
-- Run this once on your existing "oktob" database
-- ============================================
USE oktob;

-- 1. Zid coin balance l kol user (readers ykhesnou fiha, writers kaycomptaw biha lflous li khdmo)
ALTER TABLE users ADD COLUMN IF NOT EXISTS coins INT NOT NULL DEFAULT 0;

-- 2. Table li kattsajjel kol operation dyal coins (top-up, gift, withdraw request)
CREATE TABLE IF NOT EXISTS wallet_transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,                  -- l-user li der l-action (reader li 3mmr, li 3ta gift, aw writer li tlb withdraw)
    type ENUM('topup','gift_sent','gift_received','withdraw_request') NOT NULL,
    amount INT NOT NULL,                    -- b coins
    related_user_id INT DEFAULT NULL,       -- f gift: l-writer li khda l-coins (aw l-reader li 3ta)
    related_novel_id INT DEFAULT NULL,       -- f gift: fin novel t-dert
    status ENUM('pending','completed','rejected') NOT NULL DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (related_user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (related_novel_id) REFERENCES novels(id) ON DELETE SET NULL
);
