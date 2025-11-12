-- Create Database
CREATE DATABASE IF NOT EXISTS suit_reservation_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE suit_reservation_db;

-- Reservations Table
CREATE TABLE IF NOT EXISTS reservations (
  id VARCHAR(50) PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  wedding_date DATE NOT NULL,
  suit_type VARCHAR(100) NOT NULL,
  size VARCHAR(20) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  down_payment DECIMAL(10, 2) DEFAULT 0.00,
  remaining_amount DECIMAL(10, 2) DEFAULT 0.00,
  notes TEXT,
  shoe_size VARCHAR(20),
  reminder_days INT DEFAULT 3,
  returned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_wedding_date (wedding_date),
  INDEX idx_suit_type (suit_type),
  INDEX idx_customer_name (customer_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
  id VARCHAR(50) PRIMARY KEY,
  type ENUM('income', 'expense') NOT NULL,
  description VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_type (type),
  INDEX idx_date (date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Settings Table
CREATE TABLE IF NOT EXISTS settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default settings
INSERT INTO settings (setting_key, setting_value) VALUES
  ('suit_types', '["توكسيدو", "بدلة كلاسيكية", "بدلة ثلاث قطع", "بدلة كتان"]'),
  ('suit_sizes', '["46", "48", "50", "52", "54", "56", "58", "60"]'),
  ('shoe_sizes', '["39", "40", "41", "42", "43", "44"]'),
  ('default_reminder_days', '3')
ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value);
