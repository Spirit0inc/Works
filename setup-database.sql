-- Create database
CREATE DATABASE digitalcorp;

-- Connect to the database
\c digitalcorp;

-- Create tables
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255),
    category_id INTEGER REFERENCES categories(id),
    brand VARCHAR(100),
    stock_quantity INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO categories (name, description) VALUES 
('smartphones', 'Смартфоны и мобильные телефоны'),
('laptops', 'Ноутбуки и компьютеры'),
('headphones', 'Наушники и аудио'),
('accessories', 'Аксессуары');

INSERT INTO products (name, description, price, image, category_id, brand, stock_quantity) VALUES 
('iPhone 15 Pro', 'Новейший флагманский смартфон от Apple', 99999.00, 'images/iphone15.jpg', 1, 'Apple', 10),
('Samsung Galaxy S24', 'Премиальный Android смартфон', 79999.00, 'images/galaxy-s24.jpg', 1, 'Samsung', 15),
('MacBook Pro M3', 'Профессиональный ноутбук для творчества', 199999.00, 'images/macbook-pro.jpg', 2, 'Apple', 5),
('AirPods Pro', 'Беспроводные наушники с шумоподавлением', 24999.00, 'images/airpods-pro.jpg', 3, 'Apple', 20);