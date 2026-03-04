const currentPath = window.location.pathname;
const navLinks = document.querySelectorAll('ul li a');

navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath || link.href === window.location.href) {
        link.classList.add('active');
    }
});