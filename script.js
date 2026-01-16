// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('mobile-open');
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('mobile-open');
            });
        });
    }
    
    // Video autoplay and error handling - Optimized for LCP
    const video = document.getElementById('heroVideo');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (video) {
        // Respect user preference for reduced motion
        if (prefersReducedMotion) {
            video.style.display = 'none';
            return;
        }
        
        // Lazy load video after page load to improve LCP
        const initVideo = () => {
            // Set preload to auto after initial page load
            video.preload = 'auto';
            video.load(); // Start loading video
            
            // Try to play video when ready
            const tryPlay = () => {
                const playPromise = video.play();
                
                if (playPromise !== undefined) {
                    playPromise
                        .then(() => {
                            // Video playing successfully - fade in
                            video.style.opacity = '1';
                            video.style.transition = 'opacity 0.5s ease-in';
                        })
                        .catch(function(error) {
                            // Autoplay failed, poster will remain visible
                            console.log('Video autoplay failed:', error);
                        });
                }
            };
            
            // Handle video loaded successfully
            video.addEventListener('canplaythrough', function() {
                tryPlay();
            }, { once: true });
            
            // Fallback: try to play when enough data is loaded
            video.addEventListener('canplay', function() {
                setTimeout(tryPlay, 100);
            }, { once: true });
            
            // Handle video loading errors
            video.addEventListener('error', function() {
                console.log('Video failed to load');
            }, { once: true });
        };
        
        // Wait for page to be fully loaded and idle before loading video
        if (document.readyState === 'complete') {
            // Page already loaded, wait for idle time
            if ('requestIdleCallback' in window) {
                requestIdleCallback(initVideo, { timeout: 3000 });
            } else {
                setTimeout(initVideo, 1500);
            }
        } else {
            // Wait for page load, then wait for idle
            window.addEventListener('load', function() {
                if ('requestIdleCallback' in window) {
                    requestIdleCallback(initVideo, { timeout: 3000 });
                } else {
                    setTimeout(initVideo, 1500);
                }
            }, { once: true });
        }
    }
    
    // Get navbar element (used for scroll calculations and effects)
    const navbar = document.querySelector('.navbar');
    
    // Function to get accurate navbar height
    function getNavbarHeight() {
        if (navbar) {
            return navbar.offsetHeight;
        }
        return 80; // Fallback height
    }
    
    // Set scroll-margin-top dynamically to match updateActiveByProximity logic
    function updateScrollMargins() {
        const navbarHeight = getNavbarHeight();
        const anchorY = navbarHeight + 10; // Same as updateActiveByProximity
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            if (section.id !== 'home') {
                section.style.scrollMarginTop = `${anchorY}px`;
            }
        });
    }
    
    // Update scroll margins on load and resize
    updateScrollMargins();
    window.addEventListener('resize', updateScrollMargins);
    
    // Improved smooth scroll function that matches updateActiveByProximity logic exactly
    // This ensures clicking menu results in the same position as mouse scrolling
    function smoothScrollTo(targetElement) {
        if (!targetElement) return;
        
        const sectionId = targetElement.id;
        
        // Skip smooth scroll for home section
        if (sectionId === 'home') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }
        
        // Calculate position to match updateActiveByProximity logic exactly
        // This ensures clicking menu results in the same position as mouse scrolling
        requestAnimationFrame(() => {
            const navbarHeight = getNavbarHeight();
            const anchorY = navbarHeight + 10; // Same as updateActiveByProximity
            
            // Calculate absolute position using offsetTop (most reliable)
            let elementTop = 0;
            let element = targetElement;
            while (element && element !== document.body && element !== document.documentElement) {
                elementTop += element.offsetTop;
                element = element.offsetParent;
            }
            
            // After scrolling to targetScrollY, we want:
            // targetElement.getBoundingClientRect().top = anchorY
            // getBoundingClientRect().top = elementTop - targetScrollY
            // So: elementTop - targetScrollY = anchorY
            // Therefore: targetScrollY = elementTop - anchorY
            const targetScrollY = elementTop - anchorY;
            
            // Smooth scroll to exact position that will make updateActiveByProximity detect this section
            window.scrollTo({
                top: Math.max(0, targetScrollY),
                behavior: 'smooth'
            });
        });
    }
    
    // Function to update active nav link based on what is under the navbar
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        // Limit only header nav links
        const navLinks = document.querySelectorAll('#navMenu .nav-link[href^="#"]');
        const navbarHeight = getNavbarHeight();
        const viewportAnchor = navbarHeight + 20; // point just below navbar

        let currentSection = '';
        for (const section of sections) {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionBottom = rect.bottom;
            if (sectionTop <= viewportAnchor && sectionBottom > viewportAnchor) {
                currentSection = section.id;
                break;
            }
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (currentSection && link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // rAF-based active tracking using nearest section to navbar edge
    function updateActiveByProximity() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('#navMenu .nav-link[href^="#"]');
        if (!sections.length || !navLinks.length) return;
        
        const navbarHeight = getNavbarHeight();
        const anchorY = navbarHeight + 10;
        
        let chosen = null;
        let bestTopBelow = -Infinity;   // largest negative distance (closest above)
        let bestTopAbove = Infinity;    // smallest positive distance (closest below)
        let chosenBelow = null;
        let chosenAbove = null;
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const delta = rect.top - anchorY;
            if (delta <= 0) {
                if (delta > bestTopBelow) {
                    bestTopBelow = delta;
                    chosenBelow = section;
                }
            } else {
                if (delta < bestTopAbove) {
                    bestTopAbove = delta;
                    chosenAbove = section;
                }
            }
        });
        
        chosen = chosenBelow || chosenAbove;
        const currentId = chosen ? chosen.id : '';
        
        navLinks.forEach(link => {
            link.classList.toggle('active', currentId && link.getAttribute('href') === `#${currentId}`);
        });
    }
    
    // Apply smooth scroll to all anchor links
    const anchorLinks = document.querySelectorAll('#navMenu a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    
                    // Mark current link as active immediately for instant feedback
                    document.querySelectorAll('#navMenu .nav-link').forEach(link => link.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Don't update active immediately - let scroll complete first
                    smoothScrollTo(target);
                    
                    // Update active nav link after scroll completes
                    // Use multiple timeouts to ensure it updates correctly
                    let checkCount = 0;
                    const maxChecks = 10;
                    const checkInterval = 100;
                    
                    const checkAndUpdate = () => {
                        checkCount++;
                        updateActiveByProximity();
                        
                        // Verify position is correct and adjust if needed
                        const navbarHeight = getNavbarHeight();
                        const anchorY = navbarHeight + 10;
                        const rect = target.getBoundingClientRect();
                        const currentTop = rect.top;
                        
                        // If position is not correct (within 5px tolerance), adjust
                        if (Math.abs(currentTop - anchorY) > 5 && checkCount < maxChecks) {
                            const currentScrollY = window.pageYOffset || window.scrollY;
                            const elementTop = currentTop + currentScrollY;
                            const targetScrollY = elementTop - anchorY;
                            window.scrollTo({
                                top: Math.max(0, targetScrollY),
                                behavior: 'auto' // Instant adjustment
                            });
                        }
                        
                        if (checkCount < maxChecks) {
                            setTimeout(checkAndUpdate, checkInterval);
                        }
                    };
                    
                    setTimeout(checkAndUpdate, 100);
                }
            }
        });
    });
    
    // Sync active when URL hash changes (e.g., back/forward)
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash || '#home';
        const link = document.querySelector(`#navMenu .nav-link[href="${hash}"]`);
        if (link) {
            document.querySelectorAll('#navMenu .nav-link').forEach(n => n.classList.remove('active'));
            link.classList.add('active');
        }
        updateActiveByProximity();
    });

    // Initial update on page load + on events
    updateActiveNavLink();
    updateActiveByProximity();
    window.addEventListener('scroll', () => {
        window.requestAnimationFrame(updateActiveByProximity);
    }, { passive: true });
    window.addEventListener('resize', () => {
        window.requestAnimationFrame(updateActiveByProximity);
    });
    
    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Here you would typically send the data to a server
            console.log('Form submitted:', data);
            
            // Show success message (you can customize this)
            alert('ขอบคุณสำหรับข้อความของคุณ! เราจะติดต่อกลับในเร็วๆ นี้');
            
            // Reset form
            this.reset();
        });
    }
    
    // Navbar scroll effect
    let lastScroll = 0;
    
    if (navbar) {
        window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
        });
    }
    
    // Intersection Observer for fade-in animations (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation (optional)
    const animateElements = document.querySelectorAll('.stat-card, .service-card, .product-card, .project-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

