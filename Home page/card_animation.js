document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.card_items');
    const observerOptions = {
        threshold: 0.15, 
        rootMargin: "0px 0px -50px 0px" 
    };
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    cards.forEach(card => {
        scrollObserver.observe(card);
    });
});