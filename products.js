const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card.big');

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        productCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-type') === filter) {
                card.style.visibility = 'visible';
                card.style.position = 'static';
            } else {
                card.style.visibility = 'hidden';
                card.style.position = 'absolute';
            }
        });
    });
});

// Buy button functionality - same as index page
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const name = encodeURIComponent(btn.getAttribute('data-name'));
        const img = encodeURIComponent(btn.getAttribute('data-img'));
        const desc = encodeURIComponent(btn.getAttribute('data-desc'));
        const price = encodeURIComponent(btn.getAttribute('data-price'));
        window.location.href = `product_buy.html?name=${name}&img=${img}&desc=${desc}&price=${price}`;
    });
});
