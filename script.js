console.log('Portfolio script loaded');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const statNumbers = document.querySelectorAll('.stat-number');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const scrollToTopBtn = document.getElementById('scrollToTop');
const contactForm = document.querySelector('.contact-form');
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const typingText = document.querySelector('.typing-text');

let countersStarted = false;
let skillsAnimated = false;

function animateCounter(element, targetValue) {
    const duration = 1400;
    const startTime = performance.now();

    const step = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(targetValue * eased);
        element.textContent = currentValue;

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            element.textContent = targetValue;
        }
    };

    requestAnimationFrame(step);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
        }
        themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }
}

function toggleMobileMenu(force) {
    if (!navMenu || !hamburger) return;

    const shouldOpen = typeof force === 'boolean' ? force : !navMenu.classList.contains('active');
    navMenu.classList.toggle('active', shouldOpen);
    hamburger.classList.toggle('active', shouldOpen);
    hamburger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
}

function typeWriter() {
    if (!typingText) return;

    if (prefersReducedMotion) {
        typingText.textContent = 'IT Student • Network Enthusiast • Web Developer';
        return;
    }

    const words = ['IT Student', 'Network Enthusiast', 'Web Developer', 'Problem Solver'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const tick = () => {
        const currentWord = words[wordIndex];
        typingText.textContent = currentWord.slice(0, charIndex);

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex += 1;
            setTimeout(tick, 90);
        } else if (isDeleting && charIndex > 0) {
            charIndex -= 1;
            setTimeout(tick, 60);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(tick, 1200);
        }
    };

    tick();
}

function revealOnScroll() {
    const revealElements = document.querySelectorAll('[data-animation], .hero-content, .profile-container');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.classList.add('reveal');
        observer.observe(element);
    });
}

function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

function initializeCounters() {
    if (countersStarted || prefersReducedMotion) return;

    const statsSection = document.querySelector('.stats');
    if (statsSection && statsSection.getBoundingClientRect().top < window.innerHeight) {
        statNumbers.forEach((stat, index) => {
            const value = parseInt(stat.textContent, 10) || 0;
            setTimeout(() => animateCounter(stat, value), index * 120);
        });
        countersStarted = true;
    }
}

function initializeSkillBars() {
    if (skillsAnimated || prefersReducedMotion) return;

    const skillBars = document.querySelectorAll('.skill-progress');
    if (skillBars.length && skillBars[0].getBoundingClientRect().top < window.innerHeight) {
        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.animation = 'slideIn 900ms cubic-bezier(.2,.9,.2,1) forwards';
            }, index * 120);
        });
        skillsAnimated = true;
    }
}

const savedTheme = localStorage.getItem('portfolio-theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
applyTheme(savedTheme || systemTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(currentTheme === 'light' ? 'dark' : 'light');
    });
}

if (hamburger) {
    hamburger.addEventListener('click', () => toggleMobileMenu());
}

if (navMenu) {
    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => toggleMobileMenu(false));
    });
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        toggleMobileMenu(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        toggleMobileMenu(false);
    }
});

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projectCards.forEach((card) => {
            const matches = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
            card.classList.toggle('hidden', !matches);
            card.style.opacity = matches ? '1' : '0';
            card.style.transform = matches ? 'translateY(0)' : 'translateY(8px)';
        });
    });
});

if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        scrollToTopBtn.classList.toggle('show', window.pageYOffset > 300);
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nameInput = contactForm.querySelector('input[type="text"]');
        const emailInput = contactForm.querySelector('input[type="email"]');
        const messageInput = contactForm.querySelector('textarea');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        const formData = {
            name: nameInput?.value || '',
            email: emailInput?.value || '',
            message: messageInput?.value || ''
        };

        console.log('📧 Form Data:', formData);

        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Sent!';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('✅ Message sent successfully! I\'ll get back to you soon.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 600);
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

window.addEventListener('scroll', () => {
    const watermark = document.querySelector('.watermark');
    if (watermark) {
        watermark.style.transform = `translateY(${window.pageYOffset * 0.35}px) rotate(-20deg)`;
    }

    initializeCounters();
    initializeSkillBars();
}, { passive: true });

window.addEventListener('load', () => {
    console.log('✨ All assets loaded - Page ready!');
    typeWriter();
    revealOnScroll();
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { opacity: 0; transform: translateX(100px); }
        to { opacity: 1; transform: translateX(0); }
    }

    @keyframes slideOutRight {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(100px); }
    }

    @keyframes slideIn {
        from { width: 0; }
        to { width: 100%; }
    }

    .project-card.hidden {
        display: none;
    }
`;
document.head.appendChild(style);

console.log('✅ Advanced portfolio features initialized');