-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255),
    brand VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (name, description, price, image, brand) VALUES 
('iPhone 15 Pro', 'Новейший флагманский смартфон от Apple', 99999.00, 'images/iphone15.jpg', 'Apple'),
('Samsung Galaxy S24', 'Премиальный Android смартфон', 79999.00, 'images/galaxy-s24.jpg', 'Samsung'),
('MacBook Pro M3', 'Профессиональный ноутбук для творчества', 199999.00, 'images/macbook-pro.jpg', 'Apple'),
('AirPods Pro', 'Беспроводные наушники с шумоподавлением', 24999.00, 'images/airpods-pro.jpg', 'Apple')
ON CONFLICT DO NOTHING;