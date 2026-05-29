CREATE DATABASE IF NOT EXISTS hearty_app;
USE hearty_app;

CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO items (name, description, price) VALUES
('Sample Item 1', 'This is a sample item for demonstration', 19.99),
('Sample Item 2', 'Another sample item in the database', 29.99),
('Sample Item 3', 'Third example item', 9.99);
