// ============================================
// ATTITUDE ACADEMY - INTERACTIVE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPreloader();
    initScrollAnimations();
    initNavbar();
    initFormValidation();
    initLazyLoading();
    initSmoothScroll();
    initFooterLogo();
});

// ===== FOOTER LOGO INITIALIZATION =====
function initFooterLogo() {
    const footerLogo = document.querySelector('.footer-logo-img');
    if (footerLogo) {
        // Ensure logo is visible
        footerLogo.style.display = 'block';
        footerLogo.style.visibility = 'visible';
        footerLogo.style.opacity = '1';
        
        // Handle image load error
        footerLogo.onerror = function() {
            console.error('Footer logo image failed to load. Checking path...');
            // Try alternative path if needed
            this.src = './images/attitude.webp';
        };
        
        // Force image to load
        footerLogo.loading = 'eager';
        if (footerLogo.complete) {
            footerLogo.style.opacity = '1';
        }
    }
}

// ===== PRELOADER =====
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const body = document.body;

    // Hide preloader after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            body.style.overflow = 'auto';
        }, 1000);
    });

    // Force hide preloader after 3 seconds as fallback
    setTimeout(function() {
        if (preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            body.style.overflow = 'auto';
        }
    }, 3000);
}

// ===== SCROLL ANIMATIONS (AOS-like) =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== STICKY NAVIGATION =====
function initNavbar() {
    const navbar = document.querySelector('.sticky-header');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    // Add active class to current section
    function setActiveNavLink() {
        const scrollPosition = window.scrollY + 100;

        navLinks.forEach(link => {
            link.classList.remove('active');
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const sectionTop = targetSection.offsetTop;
                    const sectionHeight = targetSection.offsetHeight;

                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        link.classList.add('active');
                    }
                }
            }
        });
    }

    // Update active nav link on scroll
    window.addEventListener('scroll', setActiveNavLink);

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    hide: true
                });
            }
        });
    });
}

// ===== FORM VALIDATION & WHATSAPP REDIRECT =====
function initFormValidation() {
    const enquiryForm = document.getElementById('enquiryForm');

    if (!enquiryForm) return;

    enquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(enquiryForm);
        const data = Object.fromEntries(formData.entries());

        // Basic validation
        if (!validateForm(data)) {
            return;
        }

        // Generate WhatsApp message
        const message = generateWhatsAppMessage(data);

        // Redirect to WhatsApp
        redirectToWhatsApp(message);

        // Reset form
        enquiryForm.reset();
    });
}

function validateForm(data) {
    // Remove previous error messages
    removeValidationErrors();

    let isValid = true;
    const errors = [];

    // Required fields validation
    if (!data.name || data.name.trim().length < 2) {
        errors.push({ field: 'name', message: 'Please enter a valid name (minimum 2 characters)' });
        isValid = false;
    }

    if (!data.phone || !/^[6-9]\d{9}$/.test(data.phone)) {
        errors.push({ field: 'phone', message: 'Please enter a valid 10-digit Indian mobile number' });
        isValid = false;
    }

    if (!data.course) {
        errors.push({ field: 'course', message: 'Please select a course' });
        isValid = false;
    }

    // Email validation (optional but if provided, must be valid)
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push({ field: 'email', message: 'Please enter a valid email address' });
        isValid = false;
    }

    // Show errors
    if (!isValid) {
        showValidationErrors(errors);
    }

    return isValid;
}

function showValidationErrors(errors) {
    errors.forEach(error => {
        const field = document.getElementById(error.field);
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'invalid-feedback d-block';
        feedbackDiv.textContent = error.message;

        field.classList.add('is-invalid');
        field.parentNode.appendChild(feedbackDiv);
    });

    // Scroll to first error
    const firstError = document.querySelector('.is-invalid');
    if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function removeValidationErrors() {
    // Remove error classes
    document.querySelectorAll('.is-invalid').forEach(field => {
        field.classList.remove('is-invalid');
    });

    // Remove error messages
    document.querySelectorAll('.invalid-feedback').forEach(feedback => {
        feedback.remove();
    });
}

function generateWhatsAppMessage(data) {
    let message = `Hi Attitude Academy!\n\n`;
    message += `I'm interested in your coaching programs.\n\n`;
    message += `Name: ${data.name}\n`;
    message += `Phone: ${data.phone}\n`;

    if (data.email) {
        message += `Email: ${data.email}\n`;
    }

    message += `Interested Course: ${getCourseName(data.course)}\n`;

    if (data.timing) {
        message += `Preferred Timing: ${getTimingName(data.timing)}\n`;
    }

    if (data.message) {
        message += `\nMessage: ${data.message}\n`;
    }

    message += `\nPlease provide more details about the course and admission process.`;

    return encodeURIComponent(message);
}

function getCourseName(courseValue) {
    const courseNames = {
        '8th-10th': '8th–10th (CBSE & State)',
        '11th-12th': '11th–12th Science Streams',
        'jee-neet-cet': 'JEE/NEET/CET 2-Year Integrated Programs',
        'other': 'Other Programs'
    };
    return courseNames[courseValue] || courseValue;
}

function getTimingName(timingValue) {
    const timingNames = {
        'morning': 'Morning (7-9 AM)',
        'day': 'Day (10 AM-12 PM)',
        'evening': 'Evening (4-6 PM)',
        'weekend': 'Weekend'
    };
    return timingNames[timingValue] || timingValue;
}

function redirectToWhatsApp(message) {
    const phoneNumber = '918208254150'; // Without + symbol
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    // Open in new tab/window
    window.open(whatsappUrl, '_blank');

    // Show success message
    showSuccessMessage();
}

function showSuccessMessage() {
    // Create success alert
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
    alertDiv.innerHTML = `
        <strong>Success!</strong> Your enquiry has been sent to WhatsApp.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Insert after form
    const form = document.getElementById('enquiryForm');
    form.parentNode.insertBefore(alertDiv, form.nextSibling);

    // Auto dismiss after 5 seconds
    setTimeout(function() {
        const bsAlert = new bootstrap.Alert(alertDiv);
        bsAlert.close();
    }, 5000);
}

// ===== LAZY LOADING =====
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.add('loaded');
        });
    }
}

// ===== SMOOTH SCROLLING =====
function initSmoothScroll() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== PERFORMANCE OPTIMIZATIONS =====

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttled scroll handler
const throttledScrollHandler = throttle(function() {
    // Add any scroll-based optimizations here
}, 16); // ~60fps

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== UTILITY FUNCTIONS =====

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ===== ACCESSIBILITY IMPROVEMENTS =====

// Add focus management for modals and dropdowns
document.addEventListener('keydown', function(e) {
    // Close navbar on Escape key
    if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                hide: true
            });
        }
    }
});

// ===== ANALYTICS & TRACKING =====
// Add any analytics code here if needed

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send error reports to monitoring service
});

// ===== SERVICE WORKER REGISTRATION =====
// Uncomment and configure if you want to add PWA capabilities
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
*/


// ===== BROWSER COMPATIBILITY =====
// Polyfill for older browsers
if (!Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.msMatchesSelector ||
                                Element.prototype.webkitMatchesSelector;
}

if (!Element.prototype.closest) {
    Element.prototype.closest = function(s) {
        var el = this;
        do {
            if (el.matches(s)) return el;
            el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
    };
}
