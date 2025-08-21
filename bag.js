
class ShoppingBag {
    constructor() {
        this.items = this.loadBag();
        this.init();
    }

    init() {
        this.renderBag();
        this.updateBagCount();
        this.bindEvents();
    }

    loadBag() {
        const saved = localStorage.getItem('shoppingBag');
        return saved ? JSON.parse(saved) : [];
    }

    saveBag() {
        localStorage.setItem('shoppingBag', JSON.stringify(this.items));
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price),
                image: product.image,
                quantity: 1
            });
        }
        
        this.saveBag();
        this.renderBag();
        this.updateBagCount();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveBag();
        this.renderBag();
        this.updateBagCount();
    }

    updateQuantity(productId, newQuantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = newQuantity;
                this.saveBag();
                this.renderBag();
                this.updateBagCount();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    renderBag() {
        const container = document.getElementById('bag-items');
        const summary = document.getElementById('bag-total');
        
        if (!container || !summary) return;

        if (this.items.length === 0) {
            container.innerHTML = '<div class="empty-bag">Your shopping bag is empty</div>';
            summary.textContent = '0.00';
            return;
        }

        container.innerHTML = this.items.map(item => `
            <div class="bag-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="bag-item-details">
                    <h3 class="bag-item-name">${item.name}</h3>
                    <p class="bag-item-price">$${item.price.toFixed(2)}</p>
                    <div class="bag-item-quantity">
                        <button class="quantity-btn decrease-btn" onclick="bag.decreaseQuantity('${item.id}')">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase-btn" onclick="bag.increaseQuantity('${item.id}')">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="bag.removeItem('${item.id}')">Remove</button>
            </div>
        `).join('');
        
        summary.textContent = this.getTotal().toFixed(2);
    }

    updateBagCount() {
        const countElement = document.querySelector('.bag-count');
        if (countElement) {
            countElement.textContent = this.items.reduce((total, item) => total + item.quantity, 0);
        }
    }

    increaseQuantity(productId) {
        this.updateQuantity(productId, (this.items.find(item => item.id === productId)?.quantity || 0) + 1);
    }

    decreaseQuantity(productId) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            this.updateQuantity(productId, item.quantity - 1);
        }
    }

    bindEvents() {
        // Handle checkout button
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                alert(`Proceeding to checkout with ${this.items.length} items, total: $${this.getTotal().toFixed(2)}`);
                // Here you would typically redirect to checkout or payment processing
            });
        }
    }
}

// Initialize shopping bag
const bag = new ShoppingBag();

// Handle product buy buttons
document.addEventListener('DOMContentLoaded', function() {
    // Add to bag functionality for product pages
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const product = {
                id: this.getAttribute('data-id') || this.getAttribute('data-name').replace(/\s+/g, '-').toLowerCase(),
                name: this.getAttribute('data-name'),
                price: this.getAttribute('data-price'),
                image: this.getAttribute('data-img')
            };
            
            bag.addItem(product);
            alert(`${product.name} added to bag!`);
        });
    });

    // Update bag count on all pages
    bag.updateBagCount();
});

// Handle bag persistence across pages
window.addEventListener('load', function() {
    bag.updateBagCount();
});
