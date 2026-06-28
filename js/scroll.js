// Scroll functionality - Smooth scroll, back to top, parallax effects
class ScrollEffects {
    constructor() {
        this.backToTopBtn = document.querySelector('.floating-back-top');
        this.lastScrollY = 0;

        this.init();
    }

    init() {
        this.bindScrollEvents();
        this.bindBackToTop();
        this.bindSmoothScroll();
        this.initParallax();
    }

    bindScrollEvents() {
        window.addEventListener('scroll', () => {
            this.handleScroll();
        }, { passive: true });
    }

    handleScroll() {
        const scrollY = window.scrollY;

        // Back to top button visibility
        if (this.backToTopBtn) {
            if (scrollY > 500) {
                this.backToTopBtn.classList.add('visible');
            } else {
                this.backToTopBtn.classList.remove('visible');
            }
        }

        this.lastScrollY = scrollY;
    }

    bindBackToTop() {
        if (this.backToTopBtn) {
            this.backToTopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    bindSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');

        if (parallaxElements.length === 0) return;

        // Use Intersection Observer for performance
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    window.addEventListener('scroll', this.parallaxHandler, { passive: true });
                } else {
                    window.removeEventListener('scroll', this.parallaxHandler, { passive: true });
                }
            });
        }, { threshold: 0 });

        parallaxElements.forEach(el => observer.observe(el));
    }

    parallaxHandler() {
        const scrolled = window.pageYOffset;
        document.querySelectorAll('.parallax').forEach(el => {
            const rate = el.dataset.rate || 0.5;
            const yPos = -(scrolled * rate);
            el.style.backgroundPositionY = yPos + 'px';
        });
    }
}

// Reveal on scroll functionality
class RevealOnScroll {
    constructor() {
        this.elements = document.querySelectorAll('.reveal');

        this.init();
    }

    init() {
        this.createObserver();
    }

    createObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        this.elements.forEach(el => {
            observer.observe(el);
        });
    }
}

// Lazy loading images
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');

        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.createObserver();
        } else {
            this.loadAllImages();
        }
    }

    createObserver() {
        const options = {
            root: null,
            rootMargin: '50px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        this.images.forEach(img => observer.observe(img));
    }

    loadImage(img) {
        const src = img.dataset.src;
        if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            img.classList.add('loaded');
        }
    }

    loadAllImages() {
        this.images.forEach(img => this.loadImage(img));
    }
}

// Initialize scroll effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ScrollEffects();
    new RevealOnScroll();
    new LazyLoader();
});
