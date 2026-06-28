// Navbar functionality
class Navbar {
    constructor() {
        this.header = document.querySelector('.header');
        this.mobileToggle = document.querySelector('.mobile-menu-toggle');
        this.mobileMenu = document.querySelector('.mobile-menu');
        this.mobileOverlay = document.querySelector('.mobile-menu-overlay');
        this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        this.lastScroll = 0;

        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
        this.setActiveLink();
    }

    bindEvents() {
        // Scroll event for header background
        window.addEventListener('scroll', () => this.handleScroll());

        // Mobile menu toggle
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close mobile menu on overlay click
        if (this.mobileOverlay) {
            this.mobileOverlay.addEventListener('click', () => this.closeMobileMenu());
        }

        // Close mobile menu on link click
        this.mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
                this.setActiveMobileLink(link);
            });
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }
        });

        // Handle resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 991) {
                this.closeMobileMenu();
            }
        });
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add solid class on scroll
        if (currentScroll > 50) {
            this.header.classList.add('solid');
            this.header.classList.remove('transparent');
        } else {
            if (this.isHomepage()) {
                this.header.classList.add('transparent');
                this.header.classList.remove('solid');
            }
        }

        // Hide/show header on scroll direction
        if (currentScroll > this.lastScroll && currentScroll > 200) {
            this.header.style.transform = 'translateY(-100%)';
        } else {
            this.header.style.transform = 'translateY(0)';
        }

        this.lastScroll = currentScroll;
    }

    isHomepage() {
        return window.location.pathname === '/' ||
               window.location.pathname.endsWith('index.html') ||
               window.location.pathname.endsWith('/');
    }

    toggleMobileMenu() {
        this.mobileToggle.classList.toggle('active');
        this.mobileMenu.classList.toggle('active');
        this.mobileOverlay.classList.toggle('active');
        document.body.style.overflow = this.mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    closeMobileMenu() {
        if (this.mobileToggle) this.mobileToggle.classList.remove('active');
        if (this.mobileMenu) this.mobileMenu.classList.remove('active');
        if (this.mobileOverlay) this.mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    setActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    setActiveMobileLink(clickedLink) {
        this.mobileNavLinks.forEach(link => link.classList.remove('active'));
        clickedLink.classList.add('active');
    }
}

// Initialize navbar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Navbar();
});
