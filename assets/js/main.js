document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.remove('bg-dark');
            navbar.style.backgroundColor = '#0f172a';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.classList.add('bg-dark');
            navbar.style.backgroundColor = '';
            navbar.style.boxShadow = '';
        }
    });

    const cardsToLightBox = document.querySelectorAll('.production-card, .qc-card, .logistik-card');
    const lightboxModalEl = document.getElementById('lightboxModal');
    const lightboxModal = new bootstrap.Modal(lightboxModalEl);
    const lightboxImg = document.getElementById('lightboxImg');

    cardsToLightBox.forEach(card => {
        card.addEventListener('click', function () {
            const clickedImg = this.querySelector('img');
            if (clickedImg) {
                const srcPath = clickedImg.getAttribute('src');
                const altText = clickedImg.getAttribute('alt');
                
                lightboxImg.setAttribute('src', srcPath);
                lightboxImg.setAttribute('alt', altText);
                
                lightboxModal.show();
            }
        });
    });
});