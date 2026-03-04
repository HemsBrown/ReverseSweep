const slider = document.getElementById('autoSlider');
const slides = document.querySelectorAll('.slide-item');
const dots = document.querySelectorAll('.dot');
let index = 0;

function autoPlay() {
    // We get the EXACT width of the container right now
    const slideWidth = slider.offsetWidth;
    
    index++;

    if (index >= slides.length) {
        index = 0;
    }

    // Scroll the container to the exact position
    slider.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
    });

    updateDots(index);
}

function updateDots(idx) {
    if (dots.length > 0) {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[idx].classList.add('active');
    }
}

// Reset position if user rotates screen
window.addEventListener('resize', () => {
    slider.scrollTo({
        left: index * slider.offsetWidth,
        behavior: 'instant'
    });
});

let slideInterval = setInterval(autoPlay, 3000);

// Pause on hover
slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
slider.addEventListener('mouseleave', () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(autoPlay, 3000);
});