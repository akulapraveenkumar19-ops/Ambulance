// Main script file - Initialization and utilities
(function() {
    'use strict';

    // DOM Ready
    document.addEventListener('DOMContentLoaded', () => {
        initAOS();
        initFAQ();
        initEmergencyStrip();
        initMobileBottomNav();
        initTypingEffect();
        initWaveAnimation();
        initLoader();
    });

    // Initialize AOS (Animate On Scroll)
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out',
                once: true,
                offset: 50,
                delay: 0,
                disable: window.innerWidth < 768 ? 'mobile' : false
            });
        }
    }

    // FAQ Accordion
    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');

            if (question) {
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');

                    // Close all other items
                    faqItems.forEach(otherItem => {
                        otherItem.classList.remove('active');
                    });

                    // Toggle current item
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    // Emergency Strip
    function initEmergencyStrip() {
        const strip = document.querySelector('.emergency-strip');
        if (!strip) return;

        // Show only on homepage
        const isHomepage = window.location.pathname === '/' ||
                         window.location.pathname.endsWith('index.html') ||
                         window.location.pathname.endsWith('/');

        if (!isHomepage) {
            strip.style.display = 'none';
        }
    }

    // Mobile Bottom Navigation
    function initMobileBottomNav() {
        const nav = document.querySelector('.mobile-bottom-nav');
        if (!nav) return;

        const items = nav.querySelectorAll('.mobile-nav-item');
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        items.forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPage ||
                (currentPage === '' && href === 'index.html')) {
                item.classList.add('active');
            }
        });
    }

    // Typing Effect
    function initTypingEffect() {
        const typingElements = document.querySelectorAll('.typing-effect');

        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';

            let i = 0;
            const typeInterval = setInterval(() => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typeInterval);
                }
            }, 100);
        });
    }

    // Wave Animation
    function initWaveAnimation() {
        const waveContainer = document.querySelector('.wave-container');
        if (!waveContainer) return;

        // Create wave elements if they don't exist
        if (waveContainer.children.length === 0) {
            for (let i = 0; i < 3; i++) {
                const wave = document.createElement('div');
                wave.className = 'wave';
                waveContainer.appendChild(wave);
            }
        }
    }

    // Page Loader
    function initLoader() {
        const loader = document.querySelector('.loader-overlay');
        if (!loader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 500);
        });
    }

    // Utility Functions
    window.AmbulanceService = {
        // Format phone number
        formatPhone: function(phone) {
            return phone.replace(/\D/g, '')
                       .replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        },

        // Validate email
        validateEmail: function(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },

        // Debounce function
        debounce: function(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        // Throttle function
        throttle: function(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // Scroll to element
        scrollTo: function(selector, offset = 80) {
            const element = document.querySelector(selector);
            if (element) {
                const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: top,
                    behavior: 'smooth'
                });
            }
        },

        // Copy to clipboard
        copyToClipboard: function(text) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Copied to clipboard');
            });
        },

        // Check if element is in viewport
        isInViewport: function(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
    };

    // Ripple effect for buttons
    document.addEventListener('click', function(e) {
        const button = e.target.closest('.btn-ripple');
        if (!button) return;

        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });

    // Console welcome message
    console.log('%c Ambulance Service Website ', 'background: #E53935; color: white; font-size: 16px; padding: 10px;');
    console.log('%c 24/7 Emergency Medical Transportation ', 'color: #1565C0; font-size: 12px;');
})();
