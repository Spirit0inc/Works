// Product page functionality
class ProductPage {
    constructor() {
        this.productId = this.getProductIdFromUrl();
        this.product = null;
        this.quantity = 1;
        this.init();
    }

    getProductIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id') || '1';
    }

    async init() {
        await this.loadProduct();
        this.setupEventListeners();
    }

    async loadProduct() {
        try {
            // Try to load from API first
            const response = await fetch(`/api/products/${this.productId}`);
            if (response.ok) {
                this.product = await response.json();
            } else {
                throw new Error('API not available');
            }
        } catch (error) {
            // Fallback to static data
            this.loadStaticProduct();
        }
        
        this.renderProduct();
        this.loadReviews();
    }

    loadStaticProduct() {
        const products = [
            {
                id: 1,
                name: "iPhone 15 Pro",
                description: "Новый флагман с титановым корпусом и камерой 48 МП. Революционная система камер Pro с телеобъективом 5x и невероятными возможностями съемки.",
                price: "99 999 ₽",
                images: ["images/iPhone 15 Pro.jpg"],
                category: "smartphones",
                brand: "Apple",
                rating: 4.8,
                reviewCount: 156,
                specs: {
                    "Экран": "6.1\" Super Retina XDR",
                    "Процессор": "A17 Pro",
                    "Память": "128 ГБ",
                    "Камера": "48 МП + 12 МП + 12 МП",
                    "Батарея": "до 23 часов видео",
                    "Цвет": "Натуральный титан"
                }
            },
            {
                id: 2,
                name: "MacBook Air M2",
                description: "Мощный и легкий ноутбук для работы и творчества с процессором M2.",
                price: "129 999 ₽",
                images: ["images/MacBook Air M2.jpg"],
                category: "laptops",
                brand: "Apple",
                rating: 4.9,
                reviewCount: 89,
                specs: {
                    "Экран": "13.6\" Liquid Retina",
                    "Процессор": "Apple M2",
                    "Память": "256 ГБ SSD",
                    "ОЗУ": "8 ГБ",
                    "Батарея": "до 18 часов",
                    "Вес": "1.24 кг"
                }
            }
        ];

        this.product = products.find(p => p.id == this.productId) || products[0];
    }

    renderProduct() {
        const container = document.getElementById('productContainer');
        const breadcrumb = document.getElementById('productBreadcrumb');
        
        breadcrumb.textContent = this.product.name;
        document.title = `${this.product.name} - DigitalCORP`;

        container.innerHTML = `
            <div class="product-gallery">
                <img src="${this.product.images[0]}" alt="${this.product.name}" class="main-image" id="mainImage">
                <div class="thumbnail-images">
                    ${this.product.images.map((img, index) => 
                        `<img src="${img}" alt="${this.product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" onclick="productPage.changeImage('${img}', ${index})">`
                    ).join('')}
                </div>
            </div>
            
            <div class="product-info">
                <h1 class="product-title">${this.product.name}</h1>
                
                <div class="product-rating">
                    <div class="stars">${this.renderStars(this.product.rating)}</div>
                    <span>${this.product.rating}</span>
                    <span class="review-count">(${this.product.reviewCount} отзывов)</span>
                </div>
                
                <div class="product-price">${this.product.price}</div>
                
                <p class="product-description">${this.product.description}</p>
                
                <div class="product-specs">
                    <h4>Характеристики</h4>
                    <div class="specs-list">
                        ${Object.entries(this.product.specs).map(([key, value]) => 
                            `<div class="spec-item">
                                <span class="spec-label">${key}:</span>
                                <span class="spec-value">${value}</span>
                            </div>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="quantity-selector">
                    <label>Количество:</label>
                    <button class="quantity-btn" onclick="productPage.changeQuantity(-1)">-</button>
                    <input type="number" class="quantity-input" value="1" min="1" id="quantityInput" onchange="productPage.updateQuantity(this.value)">
                    <button class="quantity-btn" onclick="productPage.changeQuantity(1)">+</button>
                </div>
                
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="productPage.addToCart()">
                        Добавить в корзину
                    </button>
                    <button class="btn-favorite ${favoritesManager?.isFavorite(this.product.id) ? 'active' : ''}" onclick="favoritesManager.toggleFavorite('${this.product.id}')">
                        ${favoritesManager?.isFavorite(this.product.id) ? '❤️' : '🤍'}
                    </button>
                </div>
            </div>
        `;
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '★';
        }
        if (hasHalfStar) {
            stars += '☆';
        }
        for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
            stars += '☆';
        }
        
        return stars;
    }

    changeImage(src, index) {
        document.getElementById('mainImage').src = src;
        document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
    }

    changeQuantity(delta) {
        this.quantity = Math.max(1, this.quantity + delta);
        document.getElementById('quantityInput').value = this.quantity;
    }

    updateQuantity(value) {
        this.quantity = Math.max(1, parseInt(value) || 1);
        document.getElementById('quantityInput').value = this.quantity;
    }

    addToCart() {
        // Add multiple items based on quantity
        for (let i = 0; i < this.quantity; i++) {
            if (typeof addToCart === 'function') {
                addToCart(this.product.id);
            }
        }
        
        if (typeof notificationManager !== 'undefined') {
            notificationManager.success(`${this.product.name} (${this.quantity} шт.) добавлен в корзину!`);
        }
    }

    async loadReviews() {
        try {
            const response = await fetch(`/api/products/${this.productId}/reviews`);
            if (response.ok) {
                const reviews = await response.json();
                this.renderReviews(reviews);
            } else {
                throw new Error('API not available');
            }
        } catch (error) {
            this.renderStaticReviews();
        }
    }

    renderStaticReviews() {
        const reviews = [
            {
                id: 1,
                author: "Алексей К.",
                rating: 5,
                date: "2024-01-15",
                text: "Отличный товар! Качество на высоте, доставка быстрая."
            },
            {
                id: 2,
                author: "Мария С.",
                rating: 4,
                date: "2024-01-10",
                text: "Хороший продукт, соответствует описанию. Рекомендую!"
            }
        ];
        
        this.renderReviews(reviews);
    }

    renderReviews(reviews) {
        const container = document.getElementById('reviewsContainer');
        
        if (reviews.length === 0) {
            container.innerHTML = '<p>Пока нет отзывов</p>';
            return;
        }

        container.innerHTML = reviews.map(review => `
            <div class="review-item">
                <div class="review-header">
                    <span class="review-author">${review.author}</span>
                    <span class="review-date">${new Date(review.date).toLocaleDateString('ru-RU')}</span>
                </div>
                <div class="review-rating">${this.renderStars(review.rating)}</div>
                <p class="review-text">${review.text}</p>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Handle browser back button
        window.addEventListener('popstate', () => {
            window.location.href = 'catalog.html';
        });
    }
}

// Initialize product page
let productPage;
document.addEventListener('DOMContentLoaded', () => {
    productPage = new ProductPage();
});