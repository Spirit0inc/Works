const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

async function testConnection() {
    try {
        console.log('Пытаюсь подключиться к базе данных...');
        console.log('Параметры подключения:');
        console.log('Host:', process.env.DB_HOST);
        console.log('Port:', process.env.DB_PORT);
        console.log('Database:', process.env.DB_NAME);
        console.log('User:', process.env.DB_USER);
        
        const client = await pool.connect();
        console.log('✅ Подключение к базе данных успешно!');
        
        const result = await client.query('SELECT NOW()');
        console.log('Текущее время из БД:', result.rows[0].now);
        
        client.release();
        await pool.end();
    } catch (error) {
        console.error('❌ Ошибка подключения к базе данных:');
        console.error('Код ошибки:', error.code);
        console.error('Сообщение:', error.message);
        process.exit(1);
    }
}

testConnection();