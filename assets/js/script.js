// GSAP Registration
gsap.registerPlugin(ScrollTrigger);

// ============================================
// SETUP
// ============================================

// Add data attributes for chromatic effect
document.querySelectorAll('.title-greene, .title-acres').forEach(el => {
    el.setAttribute('data-text', el.textContent);
});

// ============================================
// NAVIGATION
// ============================================

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ============================================
// HERO ANIMATIONS
// ============================================

// Hero content entrance with stagger
gsap.from('.hero-titles', {
    duration: 1.4,
    y: 80,
    opacity: 0,
    ease: 'power4.out',
    delay: 0.2
});

// Title lines with stagger
gsap.from('.title-greene', {
    duration: 1.2,
    x: -60,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.4
});

gsap.from('.title-acres', {
    duration: 1.2,
    x: -60,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.6
});

gsap.from('.hero-tagline', {
    duration: 1,
    y: 30,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.8
});

// Sunrise illustration with scale and rotation
gsap.from('.hero-sunrise-art', {
    duration: 1.8,
    scale: 0.85,
    rotation: -5,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.5
});

// Cannabis plant illustration
gsap.from('.cannabis-plant-art', {
    duration: 1.8,
    y: 60,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.7
});

// Sun rays continuous rotation
gsap.to('.sun-rays', {
    rotation: 360,
    duration: 180,
    repeat: -1,
    ease: 'none',
    transformOrigin: 'center center'
});

// Individual ray opacity flicker
document.querySelectorAll('.ray').forEach((ray, index) => {
    gsap.to(ray, {
        opacity: 0.3 + Math.random() * 0.4,
        duration: 2 + Math.random() * 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.15
    });
});

// Sun core breathing
gsap.to('.sun-core', {
    scale: 1.08,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'center center'
});

// Sun glow pulsing
gsap.to('.sun-glow', {
    scale: 1.15,
    opacity: 0.6,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'center center'
});

// Rooster subtle float
gsap.to('.rooster', {
    y: -4,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// Plant stem gentle sway
gsap.to('.plant-stem', {
    rotation: 2,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'bottom center'
});

// Leaf groups organic sway
gsap.to('.bottom-leaves', {
    rotation: 3,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'right center'
});

gsap.to('.middle-leaves', {
    rotation: 2.5,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'center center'
});

gsap.to('.top-leaves', {
    rotation: 2,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'center center'
});

// Individual leaves flutter
document.querySelectorAll('.leaf').forEach((leaf, index) => {
    gsap.to(leaf, {
        rotation: (Math.random() - 0.5) * 3,
        duration: 1.5 + Math.random() * 1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.1,
        transformOrigin: 'left center'
    });
});

// Scroll hint bounce
gsap.to('.scroll-hint', {
    y: 10,
    duration: 1.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// Hero parallax on scroll
gsap.to('.hero-sunrise-art', {
    y: 120,
    scale: 1.1,
    rotation: 3,
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
    }
});

gsap.to('.cannabis-plant-art', {
    y: -60,
    rotation: -2,
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
    }
});

gsap.to('.hero-titles', {
    y: 100,
    opacity: 0.3,
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
    }
});

// ============================================
// STORY SECTION
// ============================================

gsap.from('.story-content', {
    scrollTrigger: {
        trigger: '.story-section',
        start: 'top 65%'
    },
    duration: 1.2,
    y: 60,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.story-text p', {
    scrollTrigger: {
        trigger: '.story-text',
        start: 'top 75%'
    },
    duration: 1,
    y: 30,
    opacity: 0,
    stagger: 0.2,
    ease: 'power3.out'
});

gsap.from('.value-item', {
    scrollTrigger: {
        trigger: '.values-list',
        start: 'top 70%'
    },
    duration: 0.9,
    x: -40,
    opacity: 0,
    stagger: 0.15,
    ease: 'power3.out'
});

gsap.from('.landscape-art', {
    scrollTrigger: {
        trigger: '.story-visual',
        start: 'top 70%'
    },
    duration: 1.5,
    scale: 0.92,
    opacity: 0,
    rotation: -2,
    ease: 'power3.out'
});

// Mountain parallax layers
gsap.to('.mountain.far', {
    y: -50,
    scrollTrigger: {
        trigger: '.story-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
    }
});

gsap.to('.mountain.mid', {
    y: -30,
    scrollTrigger: {
        trigger: '.story-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
    }
});

gsap.to('.mountain.near', {
    y: -15,
    scrollTrigger: {
        trigger: '.story-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    }
});

// Plant silhouettes gentle sway
document.querySelectorAll('.plant-silhouette').forEach((plant, index) => {
    gsap.to(plant, {
        rotation: 2 + index * 0.5,
        duration: 5 + index * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'bottom center'
    });
});

// ============================================
// PRODUCTS SECTION
// ============================================

gsap.from('.products-header', {
    scrollTrigger: {
        trigger: '.products-section',
        start: 'top 65%'
    },
    duration: 1.2,
    y: 50,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.product-card', {
    scrollTrigger: {
        trigger: '.products-grid',
        start: 'top 65%'
    },
    duration: 1,
    y: 70,
    opacity: 0,
    stagger: 0.15,
    ease: 'power3.out'
});

// Product icon animations on scroll
document.querySelectorAll('.product-icon').forEach((icon, index) => {
    // Entrance animation
    gsap.from(icon, {
        scrollTrigger: {
            trigger: icon,
            start: 'top 80%'
        },
        duration: 1.2,
        scale: 0.7,
        rotation: -10 + index * 10,
        opacity: 0,
        ease: 'back.out(1.4)',
        delay: index * 0.1
    });
    
    // Continuous subtle rotation
    gsap.to(icon, {
        rotation: 360,
        duration: 60 + index * 10,
        repeat: -1,
        ease: 'none'
    });
});

// Product card hover animations
document.querySelectorAll('.product-card').forEach(card => {
    const icon = card.querySelector('.product-icon');
    const visual = card.querySelector('.product-visual');
    
    card.addEventListener('mouseenter', () => {
        gsap.to(icon, {
            scale: 1.15,
            duration: 0.5,
            ease: 'power2.out'
        });
        
        gsap.to(visual, {
            y: -5,
            duration: 0.4,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(icon, {
            scale: 1,
            duration: 0.5,
            ease: 'power2.inOut'
        });
        
        gsap.to(visual, {
            y: 0,
            duration: 0.4,
            ease: 'power2.inOut'
        });
    });
});

// ============================================
// FARM SECTION
// ============================================

gsap.from('.farm-header', {
    scrollTrigger: {
        trigger: '.farm-section',
        start: 'top 65%'
    },
    duration: 1.2,
    y: 50,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.farm-card', {
    scrollTrigger: {
        trigger: '.farm-grid',
        start: 'top 70%'
    },
    duration: 0.9,
    y: 50,
    opacity: 0,
    stagger: 0.12,
    ease: 'power3.out'
});

// Farm icons entrance
document.querySelectorAll('.farm-icon').forEach((icon, index) => {
    gsap.from(icon, {
        scrollTrigger: {
            trigger: icon,
            start: 'top 80%'
        },
        duration: 1,
        scale: 0.5,
        rotation: 20,
        opacity: 0,
        ease: 'back.out(1.7)',
        delay: index * 0.08
    });
});

// Farm icons continuous float
document.querySelectorAll('.farm-icon').forEach((icon, index) => {
    gsap.to(icon, {
        y: -12,
        duration: 2.5 + index * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2
    });
});

// Stats entrance
gsap.from('.farm-stats', {
    scrollTrigger: {
        trigger: '.farm-stats',
        start: 'top 75%'
    },
    duration: 1,
    y: 40,
    opacity: 0,
    ease: 'power3.out'
});

// Stats counter with GSAP
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2.5;
    
    gsap.to(element, {
        innerText: target,
        duration: duration,
        snap: { innerText: 1 },
        ease: 'power2.out',
        onUpdate: function() {
            element.innerText = Math.floor(element.innerText);
        }
    });
}

ScrollTrigger.create({
    trigger: '.farm-stats',
    start: 'top 75%',
    onEnter: () => {
        document.querySelectorAll('.stat-number').forEach((stat, index) => {
            gsap.from(stat, {
                scale: 0.5,
                opacity: 0,
                duration: 0.8,
                delay: index * 0.15,
                ease: 'back.out(1.7)',
                onComplete: () => animateCounter(stat)
            });
        });
    }
});

// ============================================
// CONTACT SECTION
// ============================================

gsap.from('.contact-left', {
    scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 65%'
    },
    duration: 1.2,
    x: -50,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.contact-intro', {
    scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 65%'
    },
    duration: 1,
    y: 30,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.2
});

gsap.from('.detail', {
    scrollTrigger: {
        trigger: '.contact-details',
        start: 'top 75%'
    },
    duration: 0.8,
    x: -30,
    opacity: 0,
    stagger: 0.15,
    ease: 'power3.out'
});

gsap.from('.contact-form', {
    scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 65%'
    },
    duration: 1.2,
    x: 50,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.3
});

gsap.from('.form-group', {
    scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 70%'
    },
    duration: 0.8,
    y: 20,
    opacity: 0,
    stagger: 0.1,
    ease: 'power3.out',
    delay: 0.4
});

// Form input animations
const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        gsap.to(this.parentElement, {
            x: 6,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    input.addEventListener('blur', function() {
        gsap.to(this.parentElement, {
            x: 0,
            duration: 0.3,
            ease: 'power2.inOut'
        });
    });
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const btnText = submitBtn.querySelector('span');
        const originalText = btnText.textContent;
        
        btnText.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        gsap.to(submitBtn, {
            scale: 0.97,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });
        
        setTimeout(() => {
            btnText.textContent = 'Message Sent!';
            
            gsap.to(submitBtn, {
                backgroundColor: '#d4a24a',
                duration: 0.4,
                ease: 'power2.out'
            });
            
            setTimeout(() => {
                contactForm.reset();
                btnText.textContent = originalText;
                submitBtn.disabled = false;
                
                gsap.to(submitBtn, {
                    backgroundColor: '#2d4a35',
                    duration: 0.4,
                    ease: 'power2.inOut'
                });
            }, 2500);
        }, 1500);
    });
}

// ============================================
// FOOTER
// ============================================

gsap.from('.footer-content', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 80%'
    },
    duration: 1,
    y: 40,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.footer-top', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 80%'
    },
    duration: 0.8,
    y: 20,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.2
});

gsap.from('.footer-bottom', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 80%'
    },
    duration: 0.8,
    y: 20,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.3
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;
            
            gsap.to(window, {
                duration: 1.2,
                scrollTo: { y: targetPosition, autoKill: true },
                ease: 'power3.inOut'
            });
        }
    });
});

// ============================================
// RESIZE HANDLER
// ============================================

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    ScrollTrigger.refresh();
});

// ============================================
// PAGE LOAD
// ============================================

window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// Reduce motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.timeScale(0.3);
    document.body.style.setProperty('--ease-smooth', 'linear');
}

// Console signature
console.log('%cGREENE ACRES', 'font-size: 20px; color: #d4a24a; font-weight: 600; letter-spacing: 0.15em;');
console.log('%cOrganic Cannabis, Consciously Cultivated', 'font-size: 12px; color: #2d4a35;');
console.log('%cDesigned with intention', 'font-size: 10px; color: #6b5d4f; font-style: italic;');