const menuToggle = document.getElementById('mobile-menu');
const navBar = document.querySelector('.nav_bar');
const body = document.body;

menuToggle.addEventListener('click', () => {
    navBar.classList.toggle('active');
    menuToggle.classList.toggle('is-active');
    body.classList.toggle('no-scroll');
});

document.querySelectorAll('.nav_bar ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navBar.classList.remove('active');
        menuToggle.classList.remove('is-active');
        body.classList.remove('no-scroll');
    });
});