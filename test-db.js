// Test database connection
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: 'localhost',
    database: 'digitalcorp',
    password: process.env.DB_PASSWORD || '123456',
    port: 5432,
});

async function testConnection() {
    try {
        console.log('🔍 Testing database connection...');
        console.log('📋 Connection config:', {
            user: process.env.DB_USER || 'postgres',
            host: 'localhost',
            database: 'digitalcorp',
            port: 5432
        });

        const client = await pool.connect();
        console.log('✅ Database connected successfully!');

        // Test users table
        const usersResult = await client.query('SELECT COUNT(*) FROM users');
        console.log('👥 Users in database:', usersResult.rows[0].count);

        // Test products table
        const productsResult = await client.query('SELECT COUNT(*) FROM products');
        console.log('📦 Products in database:', productsResult.rows[0].count);

        // Show sample user
        const sampleUser = await client.query('SELECT id, username, email FROM users LIMIT 1');
        if (sampleUser.rows.length > 0) {
            console.log('👤 Sample user:', sampleUser.rows[0]);
        }

        client.release();
        console.log('🎉 Database test completed successfully!');
        
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        console.error('🔧 Check your PostgreSQL server and credentials');
    } finally {
        await pool.end();
    }
}

testConnection();