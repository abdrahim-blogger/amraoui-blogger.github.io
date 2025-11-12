-- Create Database
CREATE DATABASE IF NOT EXISTS suit_reservation_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE suit_reservation_db;

-- Reservations Table
CREATE TABLE IF NOT EXISTS reservations (
  id VARCHAR(36) PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  wedding_date DATE NOT NULL,
  suit_type VARCHAR(100) NOT NULL,
  size VARCHAR(20) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  down_payment DECIMAL(10, 2) NOT NULL DEFAULT 0,
  remaining_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  notes TEXT,
  shoe_size VARCHAR(20),
  reminder_days INT DEFAULT 3,
  returned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_wedding_date (wedding_date),
  INDEX idx_customer_name (customer_name),
  INDEX idx_suit_type (suit_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
  id VARCHAR(36) PRIMARY KEY,
  type ENUM('income', 'expense') NOT NULL,
  description VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_date (date),
  INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Settings Table
CREATE TABLE IF NOT EXISTS settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Inventory Table (Suit Types, Sizes, Shoe Sizes)
CREATE TABLE IF NOT EXISTS inventory (
  id INT PRIMARY KEY AUTO_INCREMENT,
  category ENUM('suit_types', 'suit_sizes', 'shoe_sizes') NOT NULL,
  value VARCHAR(100) NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_category_value (category, value),
  INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Default Settings
INSERT INTO settings (setting_key, setting_value) VALUES 
  ('default_reminder_days', '3')
ON DUPLICATE KEY UPDATE setting_value = setting_value;

-- Insert Default Inventory Items
INSERT INTO inventory (category, value, sort_order) VALUES
  ('suit_types', 'توكسيدو', 1),
  ('suit_types', 'بدلة كلاسيكية', 2),
  ('suit_types', 'بدلة ثلاث قطع', 3),
  ('suit_types', 'بدلة كتان', 4),
  ('suit_sizes', '46', 1),
  ('suit_sizes', '48', 2),
  ('suit_sizes', '50', 3),
  ('suit_sizes', '52', 4),
  ('suit_sizes', '54', 5),
  ('suit_sizes', '56', 6),
  ('suit_sizes', '58', 7),
  ('suit_sizes', '60', 8),
  ('shoe_sizes', '39', 1),
  ('shoe_sizes', '40', 2),
  ('shoe_sizes', '41', 3),
  ('shoe_sizes', '42', 4),
  ('shoe_sizes', '43', 5),
  ('shoe_sizes', '44', 6)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order);
