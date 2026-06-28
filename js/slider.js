// Swiper Slider functionality
class Slider {
    constructor() {
        this.testimonialSlider = null;
        this.init();
    }

    init() {
        this.initTestimonialsSlider();
        this.initGallerySlider();
    }

    initTestimonialsSlider() {
        const testimonialSwiper = document.querySelector('.testimonial-swiper');
        if (typeof Swiper !== 'undefined' && testimonialSwiper) {
            this.testimonialSlider = new Swiper('.testimonial-swiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    }
                }
            });
        }
    }

    initGallerySlider() {
        const gallerySwiper = document.querySelector('.gallery-swiper');
        if (typeof Swiper !== 'undefined' && gallerySwiper) {
            new Swiper('.gallery-swiper', {
                slidesPerView: 1,
                spaceBetween: 10,
                loop: true,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                breakpoints: {
                    576: {
                        slidesPerView: 2,
                    },
                    768: {
                        slidesPerView: 3,
                    },
                    1024: {
                        slidesPerView: 4,
                    }
                }
            });
        }
    }

    // Method to update slider (useful for dynamic content)
    updateSlider() {
        if (this.testimonialSlider) {
            this.testimonialSlider.update();
        }
    }
}

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Slider();
});
