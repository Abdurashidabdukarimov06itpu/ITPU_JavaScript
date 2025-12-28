/**
 * Slider Module
 * Handles image slider functionality
 */

class ImageSlider {
  constructor() {
    this.currentSlide = 0;
    this.slides = [];
    this.init();
  }

  init() {
    this.slides = document.querySelectorAll('.slider__slide');
    this.prevBtn = document.querySelector('.slider__button--prev');
    this.nextBtn = document.querySelector('.slider__button--next');
    
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());

    // Auto-advance slider every 5 seconds
    setInterval(() => this.nextSlide(), 5000);
  }

  /**
   * Show a specific slide
   * @param {number} index - Slide index
   */
  showSlide(index) {
    if (this.slides.length === 0) return;
    
    this.currentSlide = (index + this.slides.length) % this.slides.length;
    
    this.slides.forEach((slide, i) => {
      slide.classList.toggle('slider__slide--active', i === this.currentSlide);
    });
  }

  /**
   * Go to next slide
   */
  nextSlide() {
    this.showSlide(this.currentSlide + 1);
  }

  /**
   * Go to previous slide
   */
  prevSlide() {
    this.showSlide(this.currentSlide - 1);
  }
}

// Initialize slider
document.addEventListener('DOMContentLoaded', () => {
  new ImageSlider();
});
