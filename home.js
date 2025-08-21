const images = document.querySelectorAll('.carousel-images img');
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const nextBtn = document.querySelector('.carousel-btn.next');
        let current = 0;

        function showImage(idx) {
            images.forEach((img, i) => {
                img.classList.toggle('active', i === idx);
            });
        }

        prevBtn.addEventListener('click', () => {
            current = (current - 1 + images.length) % images.length;
            showImage(current);
        });

        nextBtn.addEventListener('click', () => {
            current = (current + 1) % images.length;
            showImage(current);
        });

        
        setInterval(() => {
            current = (current + 1) % images.length;
            showImage(current);
        }, 5000);

        showImage(current);

        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const name = encodeURIComponent(btn.getAttribute('data-name'));
                const img = encodeURIComponent(btn.getAttribute('data-img'));
                const desc = encodeURIComponent(btn.getAttribute('data-desc'));
                const price = encodeURIComponent(btn.getAttribute('data-price'));
                window.location.href = `product_buy.html?name=${name}&img=${img}&desc=${desc}&price=${price}`;
            });
        });
