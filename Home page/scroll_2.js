 document.addEventListener('DOMContentLoaded', () => {
    const slider_manual = document.getElementById('manualSlider');
    const dots = document.querySelectorAll('.dot_manual');
    const slides = document.querySelectorAll('.slide-item_manual');
    let currentIndex = 0;

    function updateSlider() {
      slides[currentIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start'
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }
    window.moveSlide = function(direction) {
      currentIndex += direction;
      
      if (currentIndex >= slides.length) currentIndex = 0;
      if (currentIndex < 0) currentIndex = slides.length - 1;

      updateSlider();
      resetTimer();
    };

    window.currentSlide = function(index) {
      currentIndex = index;
      updateSlider();
      resetTimer();
    };

  });