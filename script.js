// KinetiCore Gaming Chair Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    init360Viewer();
    initColorSwitcher();
    initSmoothScrolling();
    initAnimations();
    initTestimonials();
    initFeatureTooltips();
});

// 360° Product Viewer
function init360Viewer() {
    const viewerImage = document.getElementById('viewerImage');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Array of 360° view images (you would replace these with actual chair images)
    const chairViews = [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
        'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
        'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
        'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80'
    ];
    
    let currentView = 0;
    
    // Update viewer image
    function updateViewerImage() {
        viewerImage.src = chairViews[currentView];
        viewerImage.style.opacity = '0';
        setTimeout(() => {
            viewerImage.style.opacity = '1';
        }, 150);
    }
    
    // Previous view
    prevBtn.addEventListener('click', () => {
        currentView = (currentView - 1 + chairViews.length) % chairViews.length;
        updateViewerImage();
    });
    
    // Next view
    nextBtn.addEventListener('click', () => {
        currentView = (currentView + 1) % chairViews.length;
        updateViewerImage();
    });
    
    // Auto-rotate functionality
    let autoRotateInterval;
    
    function startAutoRotate() {
        autoRotateInterval = setInterval(() => {
            currentView = (currentView + 1) % chairViews.length;
            updateViewerImage();
        }, 2000);
    }
    
    function stopAutoRotate() {
        clearInterval(autoRotateInterval);
    }
    
    // Start auto-rotate on page load
    startAutoRotate();
    
    // Stop auto-rotate when user interacts
    [prevBtn, nextBtn].forEach(btn => {
        btn.addEventListener('click', stopAutoRotate);
    });
    
    // Resume auto-rotate after 5 seconds of inactivity
    let inactivityTimer;
    function resetInactivityTimer() {
        clearTimeout(inactivityTimer);
        inactivityTimer = setTimeout(startAutoRotate, 5000);
    }
    
    [prevBtn, nextBtn].forEach(btn => {
        btn.addEventListener('click', resetInactivityTimer);
    });
}

// Color Switcher
function initColorSwitcher() {
    const colorOptions = document.querySelectorAll('.color-option');
    const viewerImage = document.getElementById('viewerImage');
    
    // Color variants for different chair colors
    const colorVariants = {
        black: [
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80'
        ],
        red: [
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=0',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=0'
        ],
        blue: [
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=240',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&hue=240'
        ],
        white: [
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&brightness=150',
            'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&crop=center&auto=format&q=80&sat=-100&brightness=150'
        ]
    };
    
    let currentColor = 'black';
    let currentView = 0;
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            colorOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            option.classList.add('active');
            
            // Update current color
            currentColor = option.dataset.color;
            
            // Update viewer image with new color variant
            updateColorVariant();
        });
    });
    
    function updateColorVariant() {
        const variants = colorVariants[currentColor];
        if (variants && variants[currentView]) {
            viewerImage.src = variants[currentView];
            viewerImage.style.opacity = '0';
            setTimeout(() => {
                viewerImage.style.opacity = '1';
            }, 150);
        }
    }
    
    // Update 360° viewer to work with color variants
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    function updateViewerWithColor() {
        const variants = colorVariants[currentColor];
        if (variants) {
            viewerImage.src = variants[currentView];
            viewerImage.style.opacity = '0';
            setTimeout(() => {
                viewerImage.style.opacity = '1';
            }, 150);
        }
    }
    
    prevBtn.addEventListener('click', () => {
        const variants = colorVariants[currentColor];
        if (variants) {
            currentView = (currentView - 1 + variants.length) % variants.length;
            updateViewerWithColor();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const variants = colorVariants[currentColor];
        if (variants) {
            currentView = (currentView + 1) % variants.length;
            updateViewerWithColor();
        }
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-item, .model-card, .testimonial-card, .specs-table');
    animatedElements.forEach(el => observer.observe(el));
}

// Testimonials Carousel Enhancement
function initTestimonials() {
    const carousel = document.getElementById('testimonialsCarousel');
    const playButton = document.querySelector('.play-button');
    
    // Video play functionality
    if (playButton) {
        playButton.addEventListener('click', () => {
            // In a real implementation, this would open a video modal or play an embedded video
            alert('Video player would open here!');
        });
    }
    
    // Auto-advance carousel
    if (carousel) {
        const carouselInstance = new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true
        });
    }
}

// Feature Tooltips Enhancement
function initFeatureTooltips() {
    const featurePoints = document.querySelectorAll('.feature-point');
    
    featurePoints.forEach(point => {
        const tooltip = point.querySelector('.feature-tooltip');
        
        point.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
        });
        
        point.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
        });
    });
}

// Model Selection
document.addEventListener('click', (e) => {
    if (e.target.textContent.includes('Choose')) {
        const modelName = e.target.closest('.model-card').querySelector('h3').textContent;
        
        // Add to cart functionality (placeholder)
        showNotification(`Added ${modelName} to cart!`, 'success');
        
        // In a real implementation, this would integrate with an e-commerce system
        console.log(`Selected model: ${modelName}`);
    }
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(28, 28, 28, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--primary-bg)';
        header.style.backdropFilter = 'none';
    }
});

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Performance Optimization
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    // Scroll-based animations and effects
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Keyboard Navigation for 360° Viewer
document.addEventListener('keydown', (e) => {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (e.key === 'ArrowLeft' && prevBtn) {
        prevBtn.click();
    } else if (e.key === 'ArrowRight' && nextBtn) {
        nextBtn.click();
    }
});

// Touch/Swipe Support for Mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (diff > 0 && nextBtn) {
            // Swipe left - next image
            nextBtn.click();
        } else if (diff < 0 && prevBtn) {
            // Swipe right - previous image
            prevBtn.click();
        }
    }
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', initLazyLoading);
