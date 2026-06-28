// Counter animation functionality
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.counter, .stat-number, .hero-stat-number');
        this.observed = false;

        this.init();
    }

    init() {
        if (this.counters.length === 0) return;

        this.createObserver();
    }

    createObserver() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.3
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.observed) {
                    this.animateCounters();
                    this.observed = true;
                }
            });
        }, options);

        this.counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounters() {
        this.counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target')) || parseInt(counter.innerText);
            const duration = parseInt(counter.getAttribute('data-duration')) || 2000;
            const suffix = counter.getAttribute('data-suffix') || '';

            this.animateValue(counter, 0, target, duration, suffix);
        });
    }

    animateValue(element, start, end, duration, suffix = '') {
        const range = end - start;
        const increment = end > start ? 1 : -1;
        const stepTime = Math.abs(Math.floor(duration / range));
        let current = start;
        const startTime = new Date().getTime();
        const endTime = startTime + duration;

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const remaining = Math.max(endTime - now, 0);
            const progress = 1 - (remaining / duration);
            current = Math.floor(start + (range * this.easeOutQuart(progress)));

            element.innerText = this.formatNumber(current) + suffix;

            if (now >= endTime) {
                element.innerText = this.formatNumber(end) + suffix;
                clearInterval(timer);
            }
        }, stepTime);
    }

    easeOutQuart(x) {
        return 1 - Math.pow(1 - x, 4);
    }

    formatNumber(num) {
        if (num >= 1000) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
        return num.toString();
    }
}

// Initialize counter animation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CounterAnimation();
});

// Counter utility function for manual triggering
function animateCounter(element, target, duration = 2000, suffix = '') {
    const counter = new CounterAnimation();
    counter.animateValue(element, 0, target, duration, suffix);
}
