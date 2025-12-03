-- Заполнение базы данных тестовыми данными

-- Вставка категорий
INSERT INTO public.categories (name, description) VALUES
('Смартфоны', 'Современные смартфоны и телефоны'),
('Ноутбуки', 'Ноутбуки для работы и игр'),
('Планшеты', 'Планшеты и электронные книги'),
('Наушники', 'Наушники, колонки и аудиосистемы')
ON CONFLICT (name) DO NOTHING;

-- Вставка товаров
INSERT INTO public.products (name, description, price, image_url, brand, created_at) VALUES
('iPhone 15 Pro', 'Новый флагман с титановым корпусом и камерой 48 МП. Революционная система камер Pro с телеобъективом 5x и невероятными возможностями съемки.', 99999.00, 'images/iPhone 15 Pro.jpg', 'Apple', CURRENT_TIMESTAMP),
('MacBook Air M2', 'Мощный и легкий ноутбук для работы и творчества с процессором M2. Невероятная производительность и время работы от батареи.', 129999.00, 'images/MacBook Air M2.jpg', 'Apple', CURRENT_TIMESTAMP),
('AirPods Pro 2', 'Беспроводные наушники с активным шумоподавлением и пространственным звуком.', 24999.00, 'images/AirPods Pro 2.jpg', 'Apple', CURRENT_TIMESTAMP),
('Samsung Galaxy S24', 'Инновационный смартфон с ИИ-функциями и камерой 200 МП.', 89999.00, 'images/Samsung Galaxy S24.jpg', 'Samsung', CURRENT_TIMESTAMP),
('iPad Pro M2', 'Профессиональный планшет для творчества с процессором M2 и дисплеем Liquid Retina XDR.', 79999.00, 'images/iPad Pro M2.jpg', 'Apple', CURRENT_TIMESTAMP),
('Sony WH-1000XM5', 'Наушники с лучшим в классе шумоподавлением и 30-часовой батареей.', 34999.00, 'images/Sony WH-1000XM5.jpg', 'Sony', CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

-- Связь товаров с категориями
INSERT INTO public.product_categories (product_id, category_id) 
SELECT p.id, c.id FROM public.products p, public.categories c 
WHERE (p.name = 'iPhone 15 Pro' AND c.name = 'Смартфоны')
   OR (p.name = 'Samsung Galaxy S24' AND c.name = 'Смартфоны')
   OR (p.name = 'MacBook Air M2' AND c.name = 'Ноутбуки')
   OR (p.name = 'iPad Pro M2' AND c.name = 'Планшеты')
   OR (p.name = 'AirPods Pro 2' AND c.name = 'Наушники')
   OR (p.name = 'Sony WH-1000XM5' AND c.name = 'Наушники')
ON CONFLICT DO NOTHING;

-- Добавление инвентаря
INSERT INTO public.inventory (product_id, quantity, low_stock_threshold)
SELECT id, 50, 5 FROM public.products
ON CONFLICT (product_id) DO UPDATE SET quantity = 50;

-- Добавление тестовых пользователей
INSERT INTO public.users (username, email, password_hash, created_at) VALUES
('testuser', 'test@example.com', '$2b$10$example_hash', CURRENT_TIMESTAMP),
('admin', 'admin@digitalcorp.ru', '$2b$10$example_hash', CURRENT_TIMESTAMP)
ON CONFLICT (email) DO NOTHING;

-- Добавление тестовых отзывов
INSERT INTO public.reviews (product_id, user_id, rating, title, comment, created_at)
SELECT 
    p.id,
    u.id,
    5,
    'Отличный товар!',
    'Качество на высоте, доставка быстрая. Рекомендую!',
    CURRENT_TIMESTAMP
FROM public.products p, public.users u 
WHERE p.name = 'iPhone 15 Pro' AND u.username = 'testuser'
ON CONFLICT (product_id, user_id) DO NOTHING;

INSERT INTO public.reviews (product_id, user_id, rating, title, comment, created_at)
SELECT 
    p.id,
    u.id,
    4,
    'Хороший ноутбук',
    'Быстрый и легкий, батарея держит долго. Единственный минус - цена.',
    CURRENT_TIMESTAMP
FROM public.products p, public.users u 
WHERE p.name = 'MacBook Air M2' AND u.username = 'testuser'
ON CONFLICT (product_id, user_id) DO NOTHING;

-- Добавление скидок
INSERT INTO public.discounts (name, description, discount_type, discount_value, start_date, end_date, is_active)
VALUES 
('Новогодняя скидка', 'Скидка 10% на все товары Apple', 'percentage', 10.00, '2024-01-01', '2024-01-31', true),
('Скидка на наушники', 'Фиксированная скидка 5000₽ на наушники', 'fixed', 5000.00, '2024-01-01', '2024-02-29', true)
ON CONFLICT DO NOTHING;