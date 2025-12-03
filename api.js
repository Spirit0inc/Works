// API endpoints for database integration
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const port = process.env.API_PORT || 3001;

// Database connection
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: process.env.DB_PASSWORD || '123456',
    port: 5432,
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
    } else {
        console.log('✅ Database connected successfully');
        release();
    }
});

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Auth API
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log('📝 Registration attempt:', { name, email });
        
        // Check if user exists
        const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            console.log('⚠️ User already exists:', email);
            return res.status(400).json({ 
                success: false, 
                message: 'Пользователь с таким email уже существует',
                error: 'User already exists' 
            });
        }
        
        // Create user
        const [firstName, lastName] = name.split(' ');
        const result = await pool.query(
            'INSERT INTO users (username, email, password_hash, first_name, last_name) VALUES ($1, $2, $3, $4, $5) RETURNING id, username, email, first_name, last_name',
            [name, email, password, firstName || name, lastName || '']
        );
        
        const user = result.rows[0];
        const token = 'token_' + user.id + '_' + Date.now();
        
        console.log('✅ User registered:', { id: user.id, name: user.username, email: user.email });
        res.json({ user: { id: user.id, name: user.username, email: user.email }, token });
    } catch (error) {
        console.error('❌ Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('🔑 Login attempt:', { email });
        
        const result = await pool.query(
            'SELECT id, username, email, first_name, last_name FROM users WHERE email = $1 AND password_hash = $2',
            [email, password]
        );
        
        if (result.rows.length === 0) {
            console.log('⚠️ Invalid credentials for:', email);
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const user = result.rows[0];
        const token = 'token_' + user.id + '_' + Date.now();
        
        console.log('✅ User logged in:', { id: user.id, name: user.username, email: user.email });
        res.json({ user: { id: user.id, name: user.username, email: user.email }, token });
    } catch (error) {
        console.error('❌ Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

app.post('/api/auth/logout', (req, res) => {
    res.json({ message: 'Logged out successfully' });
});

app.get('/check_session', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token || !token.startsWith('token_')) {
        return res.json({ loggedIn: false });
    }
    
    // Simple token validation (in production use proper JWT)
    const userId = token.split('_')[1];
    if (userId) {
        // Get user from database
        pool.query('SELECT id, username, email, first_name, last_name FROM users WHERE id = $1', [userId])
            .then(result => {
                if (result.rows.length > 0) {
                    const user = result.rows[0];
                    res.json({ 
                        loggedIn: true, 
                        user: {
                            id: user.id,
                            username: user.username,
                            email: user.email,
                            first_name: user.first_name,
                            last_name: user.last_name
                        }
                    });
                } else {
                    res.json({ loggedIn: false });
                }
            })
            .catch(error => {
                console.error('Session check error:', error);
                res.json({ loggedIn: false });
            });
    } else {
        res.json({ loggedIn: false });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { login, password } = req.body;
        console.log('🔑 Login attempt:', { login });
        
        const result = await pool.query(
            'SELECT id, username, email, first_name, last_name FROM users WHERE (email = $1 OR username = $1) AND password_hash = $2',
            [login, password]
        );
        
        if (result.rows.length === 0) {
            console.log('⚠️ Invalid credentials for:', login);
            return res.status(401).json({ success: false, message: 'Неверный логин или пароль' });
        }
        
        const user = result.rows[0];
        const token = 'token_' + user.id + '_' + Date.now();
        
        console.log('✅ User logged in:', { id: user.id, name: user.username, email: user.email });
        res.json({ 
            success: true,
            message: 'Вход выполнен успешно',
            user: { 
                id: user.id, 
                username: user.username, 
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name
            }, 
            token 
        });
    } catch (error) {
        console.error('❌ Login error:', error);
        res.status(500).json({ success: false, message: 'Ошибка входа' });
    }
});

app.post('/register', async (req, res) => {
    try {
        const { username, email, password, firstName, lastName, phone } = req.body;
        console.log('📝 Registration attempt:', { username, email });
        
        // Check if user exists
        const existingUser = await pool.query('SELECT id FROM users WHERE email = $1 OR username = $2', [email, username]);
        if (existingUser.rows.length > 0) {
            console.log('⚠️ User already exists:', email);
            return res.status(400).json({ success: false, message: 'Пользователь уже существует' });
        }
        
        // Create user
        const result = await pool.query(
            'INSERT INTO users (username, email, password_hash, first_name, last_name, phone) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, username, email, first_name, last_name',
            [username, email, password, firstName, lastName, phone]
        );
        
        const user = result.rows[0];
        const token = 'token_' + user.id + '_' + Date.now();
        
        console.log('✅ User registered:', { id: user.id, username: user.username, email: user.email });
        res.json({ 
            success: true,
            message: 'Регистрация прошла успешно',
            user: { 
                id: user.id, 
                username: user.username, 
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name
            }, 
            token 
        });
    } catch (error) {
        console.error('❌ Registration error:', error);
        res.status(500).json({ success: false, message: 'Ошибка регистрации' });
    }
});

app.listen(port, () => {
    console.log(`API server running at http://localhost:${port}`);
});