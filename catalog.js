// Загружаем товары из базы данных
let products = [];
let isInitialized = false;
let currentFilters = {
    category: 'all',
    manufacturer: 'all',
    minPrice: '',
    maxPrice: '',
    search: '',
    sort: 'default'
};

// Загружаем товары при загрузке страницы
async function loadProductsFromDB() {
    // Если товары уже загружены, не загружаем повторно
    if (products.length > 0) {
        return;
    }
    
    try {
        const response = await fetch('http://localhost:3000/api/products', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.ok) {
            const data = await response.json();
            products = data.products || [];
            renderProducts(products);
            updateResultsCount(products.length);
        } else {
            console.error('Ошибка загрузки товаров');
            // Fallback to static data if API fails
            loadStaticProducts();
        }
    } catch (error) {
        console.error('Ошибка:', error);
        loadStaticProducts();
    }
}

// Fallback static products (same format as main page)
function loadStaticProducts() {
    // Если товары уже загружены, не загружаем повторно
    if (products.length > 0) {
        return;
    }
    
    products = [
        {
            id: 1,
            name: "iPhone 15 Pro",
            description: "Новый флагман с титановым корпусом и камерой 48 МП",
            price: "99 999 ₽",
            image: "images/iPhone 15 Pro.jpg",
            category: "smartphones",
            brand: "apple"
        },
        {
            id: 2,
            name: "MacBook Air M2",
            description: "Мощный и легкий ноутбук для работы и творчества",
            price: "129 999 ₽",
            image: "images/MacBook Air M2.jpg",
            category: "laptops",
            brand: "apple"
        },
        {
            id: 3,
            name: "AirPods Pro 2",
            description: "Беспроводные наушники с шумоподавлением",
            price: "24 999 ₽",
            image: "images/AirPods Pro 2.jpg",
            category: "headphones",
            brand: "apple"
        },
        {
            id: 4,
            name: "Samsung Galaxy S24",
            description: "Инновационный смартфон с ИИ-функциями",
            price: "89 999 ₽",
            image: "images/Samsung Galaxy S24.jpg",
            category: "smartphones",
            brand: "samsung"
        },
        {
            id: 5,
            name: "iPad Pro M2",
            description: "Профессиональный планшет для творчества",
            price: "79 999 ₽",
            image: "images/iPad Pro M2.jpg",
            category: "tablets",
            brand: "apple"
        },
        {
            id: 6,
            name: "Sony WH-1000XM5",
            description: "Наушники с лучшим шумоподавлением",
            price: "34 999 ₽",
            image: "images/Sony WH-1000XM5.jpg",
            category: "headphones",
            brand: "sony"
        }
    ];
    renderProducts(products);
    updateResultsCount(products.length);
}

// Cart functionality
let cart = [];

// Initialize the catalog
document.addEventListener('DOMContentLoaded', function() {
    if (!isInitialized) {
        isInitialized = true;
        initializeCatalog();
    }
});

function initializeCatalog() {
    loadProducts();
    setupEventListeners();
    setupModalEventListeners();
}

function loadProducts() {
    // Просто загружаем статические товары для простоты
    if (products.length === 0) {
        showLoadingSkeletons();
        setTimeout(() => {
            loadStaticProducts();
        }, 1000); // Имитируем загрузку
    }
}

function showLoadingSkeletons() {
    const catalogGrid = document.getElementById('catalogGrid');
    catalogGrid.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'product-skeleton';
        skeleton.innerHTML = `
            <div class="skeleton-image loading-skeleton"></div>
            <div class="skeleton-title loading-skeleton"></div>
            <div class="skeleton-description loading-skeleton"></div>
            <div class="skeleton-description loading-skeleton"></div>
            <div class="skeleton-price loading-skeleton"></div>
            <div class="skeleton-buttons">
                <div class="skeleton-button loading-skeleton"></div>
                <div class="skeleton-button loading-skeleton"></div>
            </div>
        `;
        catalogGrid.appendChild(skeleton);
    }
}

function renderProducts(productsToRender) {
    console.log('renderProducts called with', productsToRender?.length, 'products');
    const catalogGrid = document.getElementById('catalogGrid');
    catalogGrid.innerHTML = '';

    if (!productsToRender || productsToRender.length === 0) {
        catalogGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light); grid-column: 1 / -1;">Товары не найдены</p>';
        return;
    }

    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        catalogGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    const productId = product.product_id || product.id;
    const isFavorite = favoritesManager?.isFavorite(productId);
    
    card.innerHTML = `
        <div class="product-header">
            <button class="btn-favorite ${isFavorite ? 'active' : ''}" data-product-id="${productId}" onclick="favoritesManager.toggleFavorite('${productId}')">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
        </div>
        <img src="${product.image || product.main_image_url}" alt="${product.name}" class="product-image">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-price">${product.price || product.formatted_price}</div>
        <div class="product-actions">
            <button class="btn btn-primary" onclick="addToCart('${productId}')">В корзину</button>
            <button class="btn btn-secondary" onclick="showProductDetails('${productId}')">Подробнее</button>
        </div>
    `;
    return card;
}

function addToCart(productId) {
    const product = products.find(p => (p.product_id || p.id) == productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        if (typeof notificationManager !== 'undefined') {
            notificationManager.success(`${product.name} добавлен в корзину!`);
        } else {
            showNotification(`${product.name} добавлен в корзину!`);
        }
    }
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = cart.length;
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function showProductDetails(productId) {
    window.location.href = `product.html?id=${productId}`;
}

function setupEventListeners() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header background on scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', filterProducts);

    // Filter functionality
    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
    document.getElementById('manufacturerFilter').addEventListener('change', filterProducts);
    document.getElementById('minPrice').addEventListener('input', filterProducts);
    document.getElementById('maxPrice').addEventListener('input', filterProducts);
    document.getElementById('sortFilter').addEventListener('change', filterProducts);
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const manufacturerFilter = document.getElementById('manufacturerFilter').value;
    const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;
    const sortBy = document.getElementById('sortFilter').value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
        const matchesManufacturer = manufacturerFilter === 'all' || product.brand === manufacturerFilter;
        const productPrice = parseInt((product.price || product.formatted_price).replace(/\s/g, ''));
        const matchesPrice = productPrice >= minPrice && productPrice <= maxPrice;

        return matchesSearch && matchesCategory && matchesManufacturer && matchesPrice;
    });

    // Sort products
    switch (sortBy) {
        case 'price-asc':
            filtered.sort((a, b) => parseInt((a.price || a.formatted_price).replace(/\s/g, '')) - parseInt((b.price || b.formatted_price).replace(/\s/g, '')));
            break;
        case 'price-desc':
            filtered.sort((a, b) => parseInt((b.price || b.formatted_price).replace(/\s/g, '')) - parseInt((a.price || a.formatted_price).replace(/\s/g, '')));
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Keep original order
            break;
    }

    // Update products grid
    renderProducts(filtered);
    updateResultsCount(filtered.length);
}

function updateResultsCount(count = products.length) {
    document.getElementById('productCount').textContent = count;
}

// Modal functionality
function openCart() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function openCheckout() {
    closeCart();
    document.getElementById('checkoutModal').style.display = 'block';
}

function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function setupModalEventListeners() {
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        const cartModal = document.getElementById('cartModal');
        const checkoutModal = document.getElementById('checkoutModal');

        if (e.target === cartModal) {
            closeCart();
        }
        if (e.target === checkoutModal) {
            closeCheckout();
        }
    });

    // Checkout form submission
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">Корзина пуста</p>';
        cartTotal.textContent = '0 ₽';
        return;
    }

    cartItems.innerHTML = '';

    // Group items by id and count quantities
    const cartGrouped = cart.reduce((acc, item) => {
        const itemId = item.product_id || item.id;
        if (!acc[itemId]) {
            acc[itemId] = { ...item, quantity: 0 };
        }
        acc[itemId].quantity++;
        return acc;
    }, {});

    let total = 0;

    Object.values(cartGrouped).forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';

        const price = parseInt((item.price || item.formatted_price).replace(/\s/g, ''));
        const itemTotal = price * item.quantity;
        total += itemTotal;

        itemElement.innerHTML = `
            <img src="${item.image || item.main_image_url}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.price || item.formatted_price}</p>
            </div>
            <div class="cart-item-quantity">
                <button onclick="changeQuantity('${item.product_id || item.id}', -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity('${item.product_id || item.id}', 1)">+</button>
            </div>
            <div class="cart-item-price">${itemTotal.toLocaleString()} ₽</div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.product_id || item.id}')">×</button>
        `;

        cartItems.appendChild(itemElement);
    });

    cartTotal.textContent = total.toLocaleString() + ' ₽';
}

function changeQuantity(productId, delta) {
    const index = cart.findIndex(item => (item.product_id || item.id) === productId);
    if (index !== -1) {
        if (delta > 0) {
            cart.push(cart[index]);
        } else {
            cart.splice(index, 1);
        }
        updateCartCount();
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => (item.product_id || item.id) !== productId);
    updateCartCount();
    renderCart();
    showNotification('Товар удален из корзины');
}

function handleCheckout(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const orderData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        payment: formData.get('payment'),
        items: cart,
        total: calculateTotal()
    };

    // Simulate order processing
    console.log('Order submitted:', orderData);

    // Clear cart
    cart = [];
    updateCartCount();

    // Close modal and show success
    closeCheckout();
    showNotification('Заказ успешно оформлен! Мы свяжемся с вами в ближайшее время.');

    // Reset form
    e.target.reset();
}

function calculateTotal() {
    return cart.reduce((total, item) => {
        const price = parseInt((item.price || item.formatted_price).replace(/\s/g, ''));
        return total + price;
    }, 0);
}
