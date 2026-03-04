const hireBtn = document.getElementById('hireBtn');
const closeBtn = document.getElementById('closePopup');
const popup = document.getElementById('hirePopup');

hireBtn.addEventListener('click', (e) => {
    e.preventDefault();
    popup.classList.add('active');
});
closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('active');
    }
});