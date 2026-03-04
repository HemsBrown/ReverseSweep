document.addEventListener("DOMContentLoaded", () => {
    const contactElements = document.querySelectorAll('.info-card, .form-section, .illustration-container, .contact-header');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                contactObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    contactElements.forEach(el => {
        contactObserver.observe(el);
    });
});