document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Dynamic Footer Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Scroll Progress Indicator
    const scrollIndicator = document.getElementById('scroll-indicator');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollIndicator) {
            scrollIndicator.style.width = scrolled + '%';
        }
    });

    // Mobile Navigation Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const toggleIcon = mobileToggle ? mobileToggle.querySelector('i') : null;

    if (mobileToggle && mobileNav) {
        mobileToggle.addEventListener('click', () => {
            const isActive = mobileNav.classList.toggle('active');
            
            // Toggle icon
            if (toggleIcon) {
                if (isActive) {
                    toggleIcon.setAttribute('data-lucide', 'x');
                } else {
                    toggleIcon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons(); // Refresh icons
            }
        });

        // Close menu when clicking on a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                if (toggleIcon) {
                    toggleIcon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // Initial setup for skill progress bars (set to 0 width for animation)
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach(fill => {
        const targetWidth = fill.style.width || '0%';
        fill.setAttribute('data-target-width', targetWidth);
        fill.style.width = '0%';
    });

    // High-Performance Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.scroll-reveal, .skill-card');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add reveal class to trigger CSS transition
                entry.target.classList.add('revealed');
                
                // If it's a skill card, animate its progress bar
                if (entry.target.classList.contains('skill-card')) {
                    const fill = entry.target.querySelector('.progress-fill');
                    if (fill) {
                        const targetWidth = fill.getAttribute('data-target-width');
                        // Small timeout to allow transition to register
                        setTimeout(() => {
                            fill.style.width = targetWidth;
                        }, 100);
                    }
                }
                
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Sticky Header Scroll Styling
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            navbar.style.height = '70px';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.height = 'var(--header-height)';
        }
    });
});
