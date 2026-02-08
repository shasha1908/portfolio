// Smooth scroll reveal animation
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('.timeline-item, .education-item, .skill-category, .about-content');
        this.windowHeight = window.innerHeight;
        this.init();
    }

    init() {
        // Add reveal class to elements
        this.elements.forEach(el => {
            el.classList.add('reveal');
        });

        // Initial check
        this.checkElements();

        // Listen for scroll events
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleResize());
    }

    handleScroll() {
        this.checkElements();
        this.updateNavbar();
    }

    handleResize() {
        this.windowHeight = window.innerHeight;
        this.checkElements();
    }

    checkElements() {
        this.elements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < this.windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    }

    updateNavbar() {
        const nav = document.querySelector('.nav');
        const scrolled = window.scrollY > 50;
        
        if (scrolled) {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
            nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.15)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.8)';
            nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
        }
    }
}

// Navigation functionality
class Navigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section');
        this.init();
    }

    init() {
        // Smooth scrolling for navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Update active nav link on scroll
        window.addEventListener('scroll', () => this.updateActiveLink());
    }

    handleNavClick(e) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    updateActiveLink() {
        let current = '';
        
        this.sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop <= 100) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    }
}

// Parallax effect for hero section
class ParallaxEffect {
    constructor() {
        this.hero = document.querySelector('.hero');
        this.heroContent = document.querySelector('.hero-content');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (this.heroContent && scrolled < window.innerHeight) {
            this.heroContent.style.transform = `translateY(${rate}px)`;
        }
    }
}

// Typing effect for hero tagline
class TypingEffect {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }

    start() {
        this.element.textContent = '';
        this.index = 0;
        this.type();
    }
}

// Skill tag hover effect
class SkillEffects {
    constructor() {
        this.skillTags = document.querySelectorAll('.skill-tag');
        this.init();
    }

    init() {
        this.skillTags.forEach(tag => {
            tag.addEventListener('mouseenter', () => this.handleMouseEnter(tag));
            tag.addEventListener('mouseleave', () => this.handleMouseLeave(tag));
        });
    }

    handleMouseEnter(tag) {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(0, 212, 255, 0.4)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        ripple.style.pointerEvents = 'none';

        tag.style.position = 'relative';
        tag.appendChild(ripple);

        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    handleMouseLeave(tag) {
        // Remove position relative if no ripples
        if (!tag.querySelector('.ripple')) {
            tag.style.position = '';
        }
    }
}

// Contact form interaction (if needed)
class ContactEffects {
    constructor() {
        this.contactItems = document.querySelectorAll('.contact-item');
        this.init();
    }

    init() {
        this.contactItems.forEach(item => {
            item.addEventListener('mouseenter', () => this.handleMouseEnter(item));
            item.addEventListener('mouseleave', () => this.handleMouseLeave(item));
        });
    }

    handleMouseEnter(item) {
        const icon = item.querySelector('svg');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        }
    }

    handleMouseLeave(item) {
        const icon = item.querySelector('svg');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    }
}

// Timeline animation enhancement
class TimelineEffects {
    constructor() {
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.init();
    }

    init() {
        this.timelineItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
        });

        // Add stagger effect on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });

        this.timelineItems.forEach(item => {
            observer.observe(item);
        });
    }
}

// Mobile menu toggle (if nav links are hidden on mobile)
class MobileMenu {
    constructor() {
        this.createMobileMenu();
    }

    createMobileMenu() {
        const nav = document.querySelector('.nav-container');
        const navLinks = document.querySelector('.nav-links');
        
        // Create hamburger button
        const hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        hamburger.style.display = 'none';
        hamburger.style.flexDirection = 'column';
        hamburger.style.gap = '4px';
        hamburger.style.background = 'none';
        hamburger.style.border = 'none';
        hamburger.style.cursor = 'pointer';
        hamburger.style.padding = '0.5rem';

        hamburger.querySelectorAll('span').forEach(span => {
            span.style.width = '20px';
            span.style.height = '2px';
            span.style.background = '#e4e4e7';
            span.style.transition = 'all 0.3s ease';
        });

        // Add mobile styles
        const style = document.createElement('style');
        style.textContent = `
            @media (max-width: 768px) {
                .hamburger { display: flex !important; }
                .nav-links.mobile-open {
                    display: flex !important;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    flex-direction: column;
                    background: rgba(10, 10, 10, 0.95);
                    padding: 2rem;
                    gap: 1rem;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }
            }
        `;
        document.head.appendChild(style);

        nav.appendChild(hamburger);

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
                hamburger.classList.remove('active');
            });
        });
    }
}

// Performance optimization
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        // Throttle scroll events
        this.throttledScroll = this.throttle(() => {
            window.dispatchEvent(new Event('optimizedScroll'));
        }, 16);

        window.addEventListener('scroll', this.throttledScroll);

        // Preload critical images
        this.preloadImages();
    }

    throttle(func, limit) {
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

    preloadImages() {
        // Preload any critical images here
        // const images = ['path/to/image1.jpg', 'path/to/image2.jpg'];
        // images.forEach(src => {
        //     const img = new Image();
        //     img.src = src;
        // });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    new ScrollReveal();
    new Navigation();
    new ParallaxEffect();
    new SkillEffects();
    new ContactEffects();
    new TimelineEffects();
    new MobileMenu();
    new PerformanceOptimizer();

    // Add typing effect to hero tagline with delay
    setTimeout(() => {
        const taglineElement = document.querySelector('.hero-tagline');
        if (taglineElement) {
            const originalText = taglineElement.textContent;
            const typingEffect = new TypingEffect(taglineElement, originalText, 30);
            typingEffect.start();
        }
    }, 1500);

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Smooth page load animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
});

// Add some Easter eggs
document.addEventListener('keydown', (e) => {
    // Konami code: ↑↑↓↓←→←→BA
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    if (!window.konamiProgress) window.konamiProgress = 0;
    
    if (e.code === konami[window.konamiProgress]) {
        window.konamiProgress++;
        if (window.konamiProgress === konami.length) {
            // Easter egg: Add some fun animation
            document.body.style.animation = 'hue-rotate 2s infinite linear';
            const style = document.createElement('style');
            style.textContent = '@keyframes hue-rotate { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }';
            document.head.appendChild(style);
            setTimeout(() => {
                document.body.style.animation = '';
                style.remove();
            }, 5000);
            window.konamiProgress = 0;
        }
    } else {
        window.konamiProgress = 0;
    }
});