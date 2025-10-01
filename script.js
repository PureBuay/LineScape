// Loading Animation
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 2000);
});

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when link clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Custom cursor
const cursor = document.getElementById('cursor');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add('active');
});

// Smooth cursor movement
function animateCursor() {
    const speed = 0.15;
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect
const interactiveElements = document.querySelectorAll('a, button, .service-card, .contact-item, input, textarea');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
});

// Hide cursor on mobile
if (window.innerWidth <= 768) {
    cursor.style.display = 'none';
}

// Testimonial Carousel
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonials = testimonialTrack.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('indicators');
let currentTestimonial = 0;

// Create indicators
testimonials.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.className = 'indicator';
    if (index === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToTestimonial(index));
    indicatorsContainer.appendChild(indicator);
});

const indicators = indicatorsContainer.querySelectorAll('.indicator');

function updateTestimonial() {
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;

    testimonials.forEach((card, index) => {
        card.classList.toggle('active', index === currentTestimonial);
    });

    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentTestimonial);
    });
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonial();
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonial();
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
}

nextBtn.addEventListener('click', nextTestimonial);
prevBtn.addEventListener('click', prevTestimonial);

// Auto-rotate testimonials
setInterval(nextTestimonial, 5000);

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');

            // Stagger animations for grid items
            if (entry.target.closest('.services-grid')) {
                const cards = entry.target.parentElement.querySelectorAll('.service-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 100);
                });
            }

            if (entry.target.closest('.features-grid')) {
                const items = entry.target.parentElement.querySelectorAll('.feature-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 100);
                });
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.section-title, .service-card, .feature-item, .about-text, .about-image, .contact-info, .contact-form').forEach(el => {
    observer.observe(el);
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    // Create success animation
    const btn = e.target.querySelector('.submit-btn');
    const originalText = btn.textContent;
    btn.textContent = 'Message Sent! ✓';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.pointerEvents = 'auto';
        e.target.reset();
    }, 3000);
});

// Add parallax effect to hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    const particles = document.querySelector('.particles');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / window.innerHeight;
    }

    if (particles) {
        particles.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add number counting animation
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number, .feature-number');

    numbers.forEach(num => {
        const finalNum = parseInt(num.textContent);
        const duration = 2000;
        const increment = finalNum / (duration / 16);
        let currentNum = 0;

        const counter = setInterval(() => {
            currentNum += increment;
            if (currentNum >= finalNum) {
                currentNum = finalNum;
                clearInterval(counter);
            }

            if (num.textContent.includes('+')) {
                num.textContent = Math.floor(currentNum) + '+';
            } else if (num.textContent.includes('%')) {
                num.textContent = Math.floor(currentNum) + '%';
            } else {
                num.textContent = Math.floor(currentNum);
            }
        }, 16);
    });
}

// Trigger number animation when stats section is visible
const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
    statsObserver.observe(aboutStats);
}

const featuresGrid = document.querySelector('.features-grid');
if (featuresGrid) {
    statsObserver.observe(featuresGrid);
}

// Add touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

testimonialTrack.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

testimonialTrack.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextTestimonial();
    }
    if (touchEndX > touchStartX + 50) {
        prevTestimonial();
    }
}
