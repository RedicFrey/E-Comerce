document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
   
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        form.reset();
    });
});
