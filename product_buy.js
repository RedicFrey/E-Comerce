
        const params = new URLSearchParams(window.location.search);
        document.getElementById('product-name').textContent = params.get('name') || 'Product';
        document.getElementById('product-img').src = params.get('img') || '';
        document.getElementById('product-img').alt = params.get('name') || 'Product';
        document.getElementById('product-desc').textContent = params.get('desc') || '';
        document.getElementById('product-price').textContent = params.get('price') ? `$${params.get('price')}` : '';

        // Shopping bag functionality
        class ShoppingBag {
            constructor() {
                this.items = this.loadBag();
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
                    existingItem.quantity += product.quantity;
                } else {
                    this.items.push(product);
                }
                
                this.saveBag();
                this.updateBagCount();
            }

            updateBagCount() {
                const countElement = document.querySelector('.bag-count');
                if (countElement) {
                    countElement.textContent = this.items.reduce((total, item) => total + item.quantity, 0);
                }
            }
        }

        // Initialize shopping bag
        const bag = new ShoppingBag();
        bag.updateBagCount();

        // Handle Add to Bag button
        document.getElementById('add-to-bag-btn').addEventListener('click', function() {
            const product = {
                id: params.get('name').replace(/\s+/g, '-').toLowerCase(),
                name: params.get('name'),
                price: parseFloat(params.get('price')),
                image: params.get('img'),
                quantity: parseInt(document.getElementById('qty').value) || 1
            };
            
            bag.addItem(product);
            alert(`${product.quantity} ${product.name}(s) added to bag!`);
        });
  