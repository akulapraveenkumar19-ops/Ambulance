// Gallery functionality with filtering and lightbox
class Gallery {
    constructor() {
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.filterBtns = document.querySelectorAll('.gallery-filter-btn');
        this.lightbox = document.querySelector('.lightbox');
        this.lightboxImg = document.querySelector('.lightbox-img');
        this.lightboxClose = document.querySelector('.lightbox-close');
        this.lightboxPrev = document.querySelector('.lightbox-prev');
        this.lightboxNext = document.querySelector('.lightbox-next');
        this.currentIndex = 0;
        this.images = [];

        this.init();
    }

    init() {
        this.collectImages();
        this.bindFilterEvents();
        this.bindLightboxEvents();
        this.bindKeyboardEvents();
    }

    collectImages() {
        this.galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            if (img) {
                this.images.push({
                    src: img.src,
                    alt: img.alt,
                    element: item
                });
                item.dataset.index = index;
            }
        });
    }

    bindFilterEvents() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                this.filterGallery(filter);
                this.setActiveFilter(btn);
            });
        });
    }

    filterGallery(filter) {
        this.galleryItems.forEach(item => {
            const category = item.dataset.category;

            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                item.style.display = 'none';
            }
        });
    }

    setActiveFilter(activeBtn) {
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    bindLightboxEvents() {
        // Open lightbox on image click
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });

        // Close lightbox
        if (this.lightboxClose) {
            this.lightboxClose.addEventListener('click', () => this.closeLightbox());
        }

        // Close on overlay click
        if (this.lightbox) {
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) {
                    this.closeLightbox();
                }
            });
        }

        // Navigation
        if (this.lightboxPrev) {
            this.lightboxPrev.addEventListener('click', () => this.showPrevious());
        }

        if (this.lightboxNext) {
            this.lightboxNext.addEventListener('click', () => this.showNext());
        }

        // Touch support
        let touchStartX = 0;
        let touchEndX = 0;

        if (this.lightbox) {
            this.lightbox.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });

            this.lightbox.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                this.handleSwipe(touchStartX, touchEndX);
            });
        }
    }

    bindKeyboardEvents() {
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox || !this.lightbox.classList.contains('active')) return;

            switch (e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.showPrevious();
                    break;
                case 'ArrowRight':
                    this.showNext();
                    break;
            }
        });
    }

    handleSwipe(startX, endX) {
        const threshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.showNext();
            } else {
                this.showPrevious();
            }
        }
    }

    openLightbox(index) {
        if (!this.lightbox || !this.lightboxImg) return;

        this.currentIndex = index;
        this.updateLightboxImage();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        if (!this.lightbox) return;

        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    showPrevious() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateLightboxImage();
    }

    showNext() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateLightboxImage();
    }

    updateLightboxImage() {
        if (!this.lightboxImg) return;

        const visibleImages = this.getVisibleImages();
        const currentImage = visibleImages[this.currentIndex];

        if (currentImage) {
            this.lightboxImg.src = currentImage.src;
            this.lightboxImg.alt = currentImage.alt;
        }
    }

    getVisibleImages() {
        return this.images.filter(img => {
            return img.element.style.display !== 'none';
        });
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.gallery-grid')) {
        new Gallery();
    }
});
