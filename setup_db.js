const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

async function setupDatabase() {
    try {
        // Create users table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255) NOT NULL,
                phone VARCHAR(20),
                username VARCHAR(255) UNIQUE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                last_login TIMESTAMP
            );
        `);
        console.log('Database table "users" created successfully');

        // Create products table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS products (
                id SERIAL PRIMARY KEY,
                name VARCHAR(200) NOT NULL,
                description TEXT,
                price DECIMAL(10,2) NOT NULL,
                category VARCHAR(50) NOT NULL,
                brand VARCHAR(50) NOT NULL,
                image_url TEXT NOT NULL,
                stock_quantity INTEGER DEFAULT 0,
                created_at TIMESTAMPTZ DEFAULT NOW(),
                updated_at TIMESTAMPTZ DEFAULT NOW()
            );
        `);
        console.log('Database table "products" created successfully');

        // Insert test products
        await pool.query(`
            INSERT INTO products (name, description, price, category, brand, image_url, stock_quantity) VALUES
            ('iPhone 15 Pro', 'Новый флагман с титановым корпусом и камерой 48 МП', 99999.00, 'smartphones', 'apple', 'images/iPhone 15 Pro.jpg', 10),
            ('MacBook Air M2', 'Мощный и легкий ноутбук для работы и творчества', 129999.00, 'laptops', 'apple', 'images/MacBook Air M2.jpg', 5),
            ('AirPods Pro 2', 'Беспроводные наушники с шумоподавлением', 24999.00, 'headphones', 'apple', 'images/AirPods Pro 2.jpg', 20),
            ('Samsung Galaxy S24', 'Инновационный смартфон с ИИ-функциями', 89999.00, 'smartphones', 'samsung', 'images/Samsung Galaxy S24.jpg', 15),
            ('iPad Pro M2', 'Профессиональный планшет для творчества', 79999.00, 'tablets', 'apple', 'images/iPad Pro M2.jpg', 8),
            ('Sony WH-1000XM5', 'Наушники с лучшим шумоподавлением', 34999.00, 'headphones', 'sony', 'images/Sony WH-1000XM5.jpg', 12)
            ON CONFLICT (id) DO NOTHING;
        `);
        console.log('Test products inserted successfully');

        // Create indexes
        await pool.query(`
            CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
            CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
            CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
        `);
        console.log('Indexes created successfully');

        pool.end();
    } catch (err) {
        console.error('Error setting up database:', err);
        pool.end();
        process.exit(1);
    }
}

setupDatabase();
