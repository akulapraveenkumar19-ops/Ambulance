// Booking form functionality
class BookingForm {
    constructor() {
        this.form = document.getElementById('bookingForm');
        this.submitBtn = document.querySelector('.booking-submit');
        this.successPopup = document.querySelector('.popup-overlay');

        this.init();
    }

    init() {
        if (!this.form) return;

        this.bindEvents();
        this.setMinDate();
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });

        // Phone number formatting
        const phoneInput = this.form.querySelector('input[type="tel"]');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => this.formatPhone(e));
        }

        // Close popup
        const closeBtn = document.querySelector('.popup-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closePopup());
        }

        // Close popup on overlay click
        if (this.successPopup) {
            this.successPopup.addEventListener('click', (e) => {
                if (e.target === this.successPopup) {
                    this.closePopup();
                }
            });
        }

        // Close popup on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePopup();
            }
        });
    }

    setMinDate() {
        const dateInput = this.form.querySelector('input[type="date"]');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        if (this.validateForm()) {
            this.submitForm();
        }
    }

    validateForm() {
        let isValid = true;
        const fields = this.form.querySelectorAll('input[required], select[required], textarea[required]');

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        const name = field.name;
        let isValid = true;
        let errorMessage = '';

        // Check if empty
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        // Email validation
        else if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        // Phone validation
        else if (type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }
        // Date validation
        else if (type === 'date' && value) {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Please select a future date';
            }
        }

        if (!isValid) {
            this.showError(field, errorMessage);
        } else {
            this.clearError(field);
        }

        return isValid;
    }

    showError(field, message) {
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('error');
            const errorElement = formGroup.querySelector('.form-error');
            if (errorElement) {
                errorElement.textContent = message;
            }
        }
    }

    clearError(field) {
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            formGroup.classList.remove('error');
        }
    }

    formatPhone(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        e.target.value = value;
    }

    submitForm() {
        // Show loading state
        const originalText = this.submitBtn.innerHTML;
        this.submitBtn.innerHTML = '<span class="loader" style="width: 20px; height: 20px; border-width: 2px;"></span> Submitting...';
        this.submitBtn.disabled = true;

        // Collect form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Simulate API call
        setTimeout(() => {
            // Reset button
            this.submitBtn.innerHTML = originalText;
            this.submitBtn.disabled = false;

            // Show success popup
            this.showPopup();

            // Reset form
            this.form.reset();

            // Log data (in real app, send to server)
            console.log('Booking submitted:', data);
        }, 1500);
    }

    showPopup() {
        if (this.successPopup) {
            this.successPopup.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    closePopup() {
        if (this.successPopup) {
            this.successPopup.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// Initialize booking form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BookingForm();
});
