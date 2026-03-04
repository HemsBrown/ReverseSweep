document.addEventListener("DOMContentLoaded", () => {
    const elementsToAnimate = document.querySelectorAll('.main_content, .main_image, .mission, .vision, .skill, .team_member');
    const observerOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    elementsToAnimate.forEach(el => {
        if(!el.classList.contains('team_member') && !el.classList.contains('skill')) {
            el.classList.add('reveal');
        }
        observer.observe(el);
    });
});