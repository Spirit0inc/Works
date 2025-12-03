// Favorites functionality
class FavoritesManager {
    constructor() {
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        this.init();
    }

    init() {
        this.createFavoritesButton();
        this.updateFavoritesCount();
    }

    createFavoritesButton() {
        const favBtn = document.createElement('button');
        favBtn.className = 'btn-favorites';
        favBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" stroke-width="2"/>
            </svg>
            <span class="favorites-count">0</span>
        `;
        favBtn.onclick = () => this.openFavorites();

        const navActions = document.querySelector('.nav-actions');
        if (navActions) {
            const cartBtn = navActions.querySelector('.btn-cart');
            navActions.insertBefore(favBtn, cartBtn);
        }
    }

    toggleFavorite(productId) {
        const index = this.favorites.indexOf(productId);
        if (index > -1) {
            this.favorites.splice(index, 1);
            notificationManager.info('Товар удален из избранного');
        } else {
            this.favorites.push(productId);
            notificationManager.success('Товар добавлен в избранное');
        }
        
        this.saveFavorites();
        this.updateFavoritesCount();
        this.updateFavoriteButtons();
    }

    isFavorite(productId) {
        return this.favorites.includes(productId);
    }

    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    updateFavoritesCount() {
        const countElement = document.querySelector('.favorites-count');
        if (countElement) {
            countElement.textContent = this.favorites.length;
        }
    }

    updateFavoriteButtons() {
        document.querySelectorAll('.btn-favorite').forEach(btn => {
            const productId = btn.dataset.productId;
            const isFav = this.isFavorite(productId);
            btn.classList.toggle('active', isFav);
            btn.innerHTML = isFav ? '❤️' : '🤍';
        });
    }

    openFavorites() {
        // Create and show favorites modal
        this.showFavoritesModal();
    }

    showFavoritesModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'favoritesModal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Избранные товары</h2>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">&times;</button>
                </div>
                <div class="favorites-content">
                    ${this.renderFavoriteItems()}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        modal.style.display = 'block';
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    renderFavoriteItems() {
        if (this.favorites.length === 0) {
            return '<p style="text-align: center; padding: 2rem; color: var(--text-light);">Нет избранных товаров</p>';
        }

        return this.favorites.map(productId => {
            const product = products.find(p => (p.id || p.product_id) == productId);
            if (!product) return '';
            
            return `
                <div class="favorite-item">
                    <img src="${product.image || product.main_image_url}" alt="${product.name}">
                    <div class="favorite-details">
                        <h4>${product.name}</h4>
                        <p>${product.price || product.formatted_price}</p>
                    </div>
                    <div class="favorite-actions">
                        <button class="btn btn-primary" onclick="addToCart('${product.id || product.product_id}')">В корзину</button>
                        <button class="btn-favorite-remove" onclick="favoritesManager.toggleFavorite('${product.id || product.product_id}')">×</button>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Global favorites manager
const favoritesManager = new FavoritesManager();