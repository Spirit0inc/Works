const { spawn, exec } = require('child_process');
const { Pool } = require('pg');
const path = require('path');
require('dotenv').config();

console.log('🚀 Запуск DigitalCORP...\n');

// Проверка подключения к базе данных
async function checkDatabase() {
    const pool = new Pool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    });

    try {
        await pool.connect();
        console.log('✅ База данных подключена');
        await pool.end();
        return true;
    } catch (error) {
        console.error('❌ Ошибка подключения к базе данных:', error.message);
        return false;
    }
}

// Настройка базы данных
async function setupDatabase() {
    console.log('📊 Настройка базы данных...');
    
    const pool = new Pool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    });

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

        console.log('✅ База данных настроена\n');
        await pool.end();
    } catch (error) {
        console.error('❌ Ошибка настройки базы данных:', error.message);
        await pool.end();
        throw error;
    }
}

// Запуск API сервера
function startAPI() {
    console.log('🌐 Запуск API сервера...');
    
    const api = spawn('node', ['api.js'], { stdio: 'inherit' });
    
    api.on('close', (code) => {
        console.log(`API сервер завершен с кодом ${code}`);
    });

    return api;
}

// Главная функция
async function main() {
    try {
        // Проверяем подключение к БД
        const dbConnected = await checkDatabase();
        if (!dbConnected) {
            console.log('❌ Не удается подключиться к базе данных. Проверьте настройки в .env');
            process.exit(1);
        }

        // Настраиваем БД
        try {
            await setupDatabase();
        } catch (error) {
            console.log('⚠️ Продолжаем без настройки БД (возможно, уже настроена)');
        }

        // Запускаем API
        const apiProcess = startAPI();

        // Обработка завершения
        process.on('SIGINT', () => {
            console.log('\n🛑 Завершение работы...');
            apiProcess.kill();
            process.exit(0);
        });

        console.log('🎉 DigitalCORP запущен успешно!');
        console.log('🌐 API доступен на http://localhost:3001');
        
        // Открываем браузер
        setTimeout(() => {
            const indexPath = path.join(__dirname, 'index.html');
            const command = process.platform === 'win32' ? 'start' : 
                           process.platform === 'darwin' ? 'open' : 'xdg-open';
            
            exec(`${command} "${indexPath}"`, (error) => {
                if (error) {
                    console.log('📱 Откройте index.html в браузере вручную');
                } else {
                    console.log('🌐 Браузер открыт автоматически');
                }
            });
        }, 2000);
        
        console.log('\nДля остановки нажмите Ctrl+C');

    } catch (error) {
        console.error('❌ Ошибка запуска:', error.message);
        process.exit(1);
    }
}

main();