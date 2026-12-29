/* ===================================================================
   SRI NIKHILESH BORRA — OPERATIONS & PMO COMMAND SCRIPT
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (respects prefers-reduced-motion)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 700,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            once: true,
            mirror: false,
            disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        });
    }

    // 2. Theme Engine (Dark / Light Mode)
    initThemeEngine();

    // 3. Hero Section Role Rotator
    initRoleRotator();

    // 4. Mobile Navigation & Scroll Lock
    initMobileNav();

    // 5. Navbar Sticky & Active Link Highlighting
    initNavbarScroll();

    // 6. Number Counter Telemetry (Intersection Observer)
    initCounterObserver();

    // 7. Case Study Filter Tabs
    initCaseStudyFilters();

    // 8. Render Certifications & Filter Tabs
    initCertificationsSystem();

    // 9. Contact Terminal & Formspree AJAX
    initContactTerminal();

    // 10. Back to Top Button
    initBackToTop();
});

/* ===================================================================
   THEME ENGINE
   =================================================================== */
function initThemeEngine() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const root = document.documentElement;

    // Check saved preference or default to light
    const savedTheme = localStorage.getItem('snb_theme') || 'light';
    root.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = root.getAttribute('data-theme') || 'light';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

            root.setAttribute('data-theme', nextTheme);
            localStorage.setItem('snb_theme', nextTheme);
            updateThemeIcon(nextTheme);
        });
    }

    function updateThemeIcon(theme) {
        const themeColorMeta = document.querySelector('meta[name="theme-color"]');
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', theme === 'dark' ? '#070a11' : '#f8fafc');
        }
        if (!themeIcon) return;
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeIcon.setAttribute('title', 'Switch to Light Mode');
            if (themeToggle) {
                themeToggle.setAttribute('title', 'Switch to Light Mode');
                themeToggle.setAttribute('aria-label', 'Switch to Light Mode');
            }
        } else {
            themeIcon.className = 'fas fa-moon';
            themeIcon.setAttribute('title', 'Switch to Dark Mode');
            if (themeToggle) {
                themeToggle.setAttribute('title', 'Switch to Dark Mode');
                themeToggle.setAttribute('aria-label', 'Switch to Dark Mode');
            }
        }
    }
}

/* ===================================================================
   HERO ROLE ROTATOR
   =================================================================== */
function initRoleRotator() {
    const rotatingTexts = [
        'Program & Operations Management',
        'Assistant Manager - Operations @ Edubridge',
        'Google-Certified Project Manager',
        'IBM IT Scrum Master Certified',
        'HackFinX 2026 Hackathon Mentor',
        'Scaling Delivery for 9,000+ Participants',
        'Building Reliable Governance Workflows',
        'Connecting Strategy to Daily Execution'
    ];

    let currentIndex = 0;
    const rotatingTextElement = document.getElementById('rotatingText');
    let textInterval = null;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    function rotateText() {
        if (!rotatingTextElement) return;
        rotatingTextElement.style.opacity = '0';
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % rotatingTexts.length;
            rotatingTextElement.textContent = rotatingTexts[currentIndex];
            rotatingTextElement.style.opacity = '1';
        }, 300);
    }

    function start() {
        if (!textInterval && rotatingTextElement) {
            textInterval = setInterval(rotateText, 3800);
        }
    }

    function stop() {
        if (textInterval) {
            clearInterval(textInterval);
            textInterval = null;
        }
    }

    start();

    // Pause on inactive tab to conserve resources
    document.addEventListener('visibilitychange', () => {
        document.hidden ? stop() : start();
    });
}

/* ===================================================================
   MOBILE NAVIGATION
   =================================================================== */
function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    const closeMenu = (restoreFocus = false) => {
        if (!navMenu.classList.contains('active')) return;
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
        hamburger.setAttribute('aria-expanded', 'false');
        if (restoreFocus) hamburger.focus();
    };

    const toggleMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
        hamburger.setAttribute('aria-expanded', !isExpanded);
    };

    hamburger.addEventListener('click', toggleMenu);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu(true);
        }
    });

    document.addEventListener('click', (e) => {
        if (
            navMenu.classList.contains('active') &&
            !navMenu.contains(e.target) &&
            !hamburger.contains(e.target)
        ) {
            closeMenu(false);
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => closeMenu(false));
    });
}

/* ===================================================================
   NAVBAR SCROLL & ACTIVE LINK HIGHLIGHTING
   =================================================================== */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollPos = window.scrollY;

                // Add glass/shadow effect
                if (scrollPos > 40) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Highlight active section link
                sections.forEach(section => {
                    const top = section.offsetTop - 140;
                    const height = section.offsetHeight;
                    const id = section.getAttribute('id');

                    if (scrollPos >= top && scrollPos < top + height) {
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });

                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/* ===================================================================
   TELEMETRY NUMBER COUNTERS
   =================================================================== */
function initCounterObserver() {
    const counters = document.querySelectorAll('.counter');
    const statsGrid = document.querySelector('.achievements-grid');
    let counterAnimated = false;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!statsGrid || counters.length === 0) return;

    if (prefersReducedMotion) {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            counter.textContent = target.toLocaleString('en-US');
        });
        return;
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimated) {
                counterAnimated = true;

                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const duration = 1800;
                    let startTimestamp = null;

                    const step = (timestamp) => {
                        if (!startTimestamp) startTimestamp = timestamp;
                        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                        // Easing out curve
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        counter.textContent = Math.floor(easeOut * target).toLocaleString('en-US');

                        if (progress < 1) {
                            window.requestAnimationFrame(step);
                        } else {
                            counter.textContent = target.toLocaleString('en-US');
                        }
                    };
                    window.requestAnimationFrame(step);
                });

                counterObserver.disconnect();
            }
        });
    }, { threshold: 0.15 });

    counterObserver.observe(statsGrid);
}

/* ===================================================================
   CASE STUDY FILTER TABS
   =================================================================== */
function initCaseStudyFilters() {
    const filterButtons = document.querySelectorAll('.case-study-filters .filter-btn');
    const cards = document.querySelectorAll('.case-studies-grid .dossier-card');

    if (filterButtons.length === 0 || cards.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.add('aos-animate');
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.35s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });

            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        });
    });
}

/* ===================================================================
   CERTIFICATIONS SYSTEM (DYNAMIC RENDERING & FILTERING)
   =================================================================== */
function initCertificationsSystem() {
    const grid = document.getElementById('certificationsGrid');
    const filterButtons = document.querySelectorAll('.cert-filter-btn');

    const certData = (typeof window !== 'undefined' && window.certificationsData)
        ? window.certificationsData
        : (typeof certificationsData !== 'undefined' ? certificationsData : null);

    if (!grid || !certData) return;

    let activeFilter = 'all';

    function render() {
        let html = '';

        // 1. Specializations
        if (certData.specializations) {
            certData.specializations.forEach((spec, index) => {
                const isMatch = (
                    activeFilter === 'all' ||
                    activeFilter === 'specializations' ||
                    (activeFilter === 'pm' && (spec.name.toLowerCase().includes('project') || spec.name.toLowerCase().includes('scrum'))) ||
                    (activeFilter === 'strategy' && spec.name.toLowerCase().includes('business'))
                );

                if (!isMatch) return;

                const specId = `spec-accordion-${index}`;
                html += `
                    <div class="cert-card specialization card-reveal">
                        <div>
                            <div class="cert-header">
                                <div class="cert-logo-wrap">
                                    ${spec.logo ? `<img src="${spec.logo}" alt="${spec.provider}" class="cert-logo" loading="lazy">` : '<i class="fas fa-award"></i>'}
                                </div>
                                <span class="specialization-badge"><i class="fas fa-layer-group"></i> Specialization</span>
                            </div>
                            <h3 class="cert-title">${spec.name}</h3>
                            <div class="cert-provider">${spec.provider}</div>
                            <div class="cert-date"><i class="fas fa-calendar-alt"></i> Completed ${spec.date}</div>
                        </div>

                        <div class="cert-footer">
                            <a href="${spec.link}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">
                                Verify Specialization Credential <i class="fas fa-external-link-alt"></i>
                            </a>
                            <button class="dropdown-toggle" data-target="${specId}" aria-expanded="false" aria-controls="${specId}">
                                <span>Curriculum (${spec.courses.length} Modules)</span>
                                <i class="fas fa-chevron-down"></i>
                            </button>
                            <div class="cert-courses" id="${specId}">
                                ${spec.courses.map(course => `
                                    <div class="course-item">
                                        <h4>${course.name}</h4>
                                        <p>${course.provider} • ${course.date}</p>
                                        <a href="${course.link}" target="_blank" rel="noopener noreferrer" class="course-link">
                                            View Module Certificate <i class="fas fa-external-link-alt"></i>
                                        </a>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        // 2. Individual Certificates
        if (certData.individualCertificates) {
            certData.individualCertificates.forEach((cert, index) => {
                let category = 'other';
                const lower = cert.name.toLowerCase();
                if (lower.includes('project') || lower.includes('scrum') || lower.includes('agile')) {
                    category = 'pm';
                } else if (lower.includes('business') || lower.includes('strategy') || lower.includes('operations') || lower.includes('equity')) {
                    category = 'strategy';
                }

                const isMatch = (
                    activeFilter === 'all' ||
                    (activeFilter === 'pm' && category === 'pm') ||
                    (activeFilter === 'strategy' && category === 'strategy')
                );

                if (!isMatch) return;

                html += `
                    <div class="cert-card card-reveal">
                        <div>
                            <div class="cert-header">
                                <div class="cert-logo-wrap">
                                    ${cert.logo ? `<img src="${cert.logo}" alt="${cert.provider}" class="cert-logo" loading="lazy">` : '<i class="fas fa-certificate"></i>'}
                                </div>
                            </div>
                            ${cert.partOf ? `<div class="cert-tag">Track: ${cert.partOf}</div>` : ''}
                            <h3 class="cert-title">${cert.name}</h3>
                            <div class="cert-provider">${cert.provider}</div>
                            <div class="cert-date"><i class="fas fa-calendar-alt"></i> ${cert.date}</div>
                        </div>

                        <div class="cert-footer">
                            <a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">
                                Verify Credential <i class="fas fa-external-link-alt"></i>
                            </a>
                        </div>
                    </div>
                `;
            });
        }

        grid.innerHTML = html;

        // Attach Accordion Event Handlers
        document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
            toggle.addEventListener('click', function () {
                const targetId = this.getAttribute('data-target');
                const targetEl = document.getElementById(targetId);
                const isOpening = !this.classList.contains('active');

                this.classList.toggle('active');
                this.setAttribute('aria-expanded', isOpening);

                if (!isOpening) {
                    targetEl.style.maxHeight = null;
                    targetEl.classList.remove('active');
                } else {
                    targetEl.classList.add('active');
                    targetEl.style.maxHeight = targetEl.scrollHeight + 40 + 'px';
                }
            });
        });

        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    // Filter Buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.getAttribute('data-filter');
            render();
        });
    });

    // Recalculate open accordion heights on resize/rotation
    window.addEventListener('resize', () => {
        document.querySelectorAll('.cert-courses.active').forEach(panel => {
            panel.style.maxHeight = panel.scrollHeight + 40 + 'px';
        });
    });

    render();
}

/* ===================================================================
   CONTACT TERMINAL & FORMSPREE SUBMISSION
   =================================================================== */
function initContactTerminal() {
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success-msg');
    const inquiryPills = document.querySelectorAll('.inquiry-pill');
    const inquiryInput = document.getElementById('inquiryTypeInput');
    const messageInput = document.getElementById('message');

    // Quick Topic Selector Pills
    inquiryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            inquiryPills.forEach(p => {
                p.classList.remove('active');
                p.setAttribute('aria-pressed', 'false');
            });
            pill.classList.add('active');
            pill.setAttribute('aria-pressed', 'true');
            const topic = pill.getAttribute('data-topic');
            if (inquiryInput) inquiryInput.value = topic;
            if (messageInput && !messageInput.value) {
                messageInput.placeholder = `Inquiring about [${topic}]: Please share your timeline, cohort scale, or requirements...`;
            }
        });
    });

    // Reset form button inside success message
    const resetFormBtn = document.getElementById('resetFormBtn');
    if (resetFormBtn && contactForm && successMsg) {
        resetFormBtn.addEventListener('click', () => {
            successMsg.style.display = 'none';
            contactForm.style.display = '';
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = false;
        });
    }

    // Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const errorMsg = document.getElementById('form-error-msg');
            const originalBtnContent = submitBtn.innerHTML;

            if (errorMsg) {
                errorMsg.style.display = 'none';
                errorMsg.innerHTML = '';
            }

            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    contactForm.reset();
                    contactForm.style.display = 'none';
                    if (successMsg) successMsg.style.display = 'block';
                } else {
                    throw new Error('Server error');
                }
            } catch (err) {
                submitBtn.innerHTML = originalBtnContent;
                submitBtn.disabled = false;
                if (errorMsg) {
                    errorMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> Unable to send your message right now. Please try again or email directly at <a href="mailto:bnikhilesh272@gmail.com">bnikhilesh272@gmail.com</a>.';
                    errorMsg.style.display = 'block';
                }
            }
        });
    }
}

/* ===================================================================
   BACK TO TOP BUTTON
   =================================================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 400) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    });
}
