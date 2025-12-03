// Products data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        description: "Новый флагман с титановым корпусом и камерой 48 МП",
        price: "99 999 ₽",
        image: "images/Iphone 15 Pro.jpg",
        category: "smartphones"
    },
    {
        id: 2,
        name: "MacBook Air M2",
        description: "Мощный и легкий ноутбук для работы и творчества",
        price: "129 999 ₽",
        image: "images/MacBook Air M2.jpg",
        category: "laptops"
    },
    {
        id: 3,
        name: "AirPods Pro 2",
        description: "Беспроводные наушники с шумоподавлением",
        price: "24 999 ₽",
        image: "images/AirPods Pro 2.jpg",
        category: "headphones"
    },
    {
        id: 4,
        name: "Samsung Galaxy S24",
        description: "Инновационный смартфон с ИИ-функциями",
        price: "89 999 ₽",
        image: "images/Samsung Galaxy S24.jpg",
        category: "smartphones"
    },
    {
        id: 5,
        name: "iPad Pro M2",
        description: "Профессиональный планшет для творчества",
        price: "79 999 ₽",
        image: "images/iPad Pro M2.jpg",
        category: "tablets"
    },
    {
        id: 6,
        name: "Sony WH-1000XM5",
        description: "Наушники с лучшим шумоподавлением",
        price: "34 999 ₽",
        image: "images/Sony WH-1000XM5.jpg",
        category: "headphones"
    }
];

// Cart functionality
let cart = [];

// Initialize the site
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
    setupModalEventListeners();
});

function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-price">${product.price}</div>
        <div class="product-actions">
            <button class="btn btn-primary" onclick="addToCart(${product.id})">В корзину</button>
            <button class="btn btn-secondary" onclick="showProductDetails(${product.id})">Подробнее</button>
        </div>
    `;
    return card;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        showNotification(`${product.name} добавлен в корзину!`);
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
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`Детали товара: ${product.name}\n\n${product.description}\n\nЦена: ${product.price}`);
    }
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
}

// Search functionality (can be extended)
function searchProducts(query) {
    // Implementation for search
    console.log('Searching for:', query);
}

// Filter products by category
function filterProducts(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    const filtered = category === 'all'
        ? products
        : products.filter(product => product.category === category);

    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    filtered.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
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
        if (!acc[item.id]) {
            acc[item.id] = { ...item, quantity: 0 };
        }
        acc[item.id].quantity++;
        return acc;
    }, {});

    let total = 0;

    Object.values(cartGrouped).forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';

        const price = parseInt(item.price.replace(/\s/g, ''));
        const itemTotal = price * item.quantity;
        total += itemTotal;

        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.price}</p>
            </div>
            <div class="cart-item-quantity">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-price">${itemTotal.toLocaleString()} ₽</div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
        `;

        cartItems.appendChild(itemElement);
    });

    cartTotal.textContent = total.toLocaleString() + ' ₽';
}

function changeQuantity(productId, delta) {
    const index = cart.findIndex(item => item.id === productId);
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
    cart = cart.filter(item => item.id !== productId);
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
        const price = parseInt(item.price.replace(/\s/g, ''));
        return total + price;
    }, 0);
}
