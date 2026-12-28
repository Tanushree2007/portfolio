/**
 * Tanushree Sahoo - Portfolio JavaScript
 * Features: EmailJS Direct Inbox Delivery, Interactive Frontend Skill Tree,
 * Dark/Light Theme (default dark), 3D Flip Cards, Certificate Modal (Image & PDF),
 * Smooth Scrolling, Scroll Spy & Form Validation.
 */

// ==========================================================================
// 1. Contact Form & EmailJS Configuration
// ==========================================================================
const CONTACT_CONFIG = {
    // EmailJS public configuration (safe for frontend; NO private keys or SMTP passwords)
    // Setup in ~2 minutes at https://www.emailjs.com/ connected to tanushreeitm080@gmail.com:
    //   1. Add an Email Service (e.g. Gmail) -> copy Service ID
    //   2. Create an Email Template using variables:
    //      {{from_name}}, {{from_email}}, {{reply_to}}, {{subject}}, {{message}}, {{to_email}}
    //      -> copy Template ID
    //   3. Account -> API Keys -> copy Public Key
    //   4. Paste the 3 values below.
    emailjsPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
    emailjsServiceId: 'YOUR_EMAILJS_SERVICE_ID',
    emailjsTemplateId: 'YOUR_EMAILJS_TEMPLATE_ID',
    recipientEmail: 'tanushreeitm080@gmail.com',
    whatsappNumber: '919827734569'
};

function isEmailJsConfigured() {
    const { emailjsPublicKey, emailjsServiceId, emailjsTemplateId } = CONTACT_CONFIG;
    return (
        typeof emailjs !== 'undefined' &&
        emailjsPublicKey && !emailjsPublicKey.startsWith('YOUR_') &&
        emailjsServiceId && !emailjsServiceId.startsWith('YOUR_') &&
        emailjsTemplateId && !emailjsTemplateId.startsWith('YOUR_')
    );
}

// ==========================================================================
// 2. Cosmic Background & Star Generator
// ==========================================================================
function createStars() {
    const starsContainer = document.getElementById('stars');
    if (!starsContainer) return;

    starsContainer.innerHTML = '';
    const starCount = window.innerWidth < 768 ? 80 : 160;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = Math.random() * 2.6 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = Math.random() * 3 + 2;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.animationDelay = `${delay}s`;
        star.style.animationDuration = `${duration}s`;

        fragment.appendChild(star);
    }
    starsContainer.appendChild(fragment);
}

// ==========================================================================
// 3. Custom Cursor (Desktop Fine Pointer Devices Only)
// ==========================================================================
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');

    if (!cursor || !cursorFollower) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
        return;
    }

    document.addEventListener('mousemove', (e) => {
        cursor.classList.add('is-visible');
        cursorFollower.classList.add('is-visible');
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;

        if (typeof gsap !== 'undefined') {
            gsap.to(cursorFollower, {
                left: e.clientX,
                top: e.clientY,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        } else {
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        }
    });

    const hoverTargets = document.querySelectorAll(
        'a, button, .skill-card, .project-card, .timeline-card, .activity-card, input, textarea'
    );
    hoverTargets.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.25)';
            cursorFollower.style.borderColor = 'var(--neon-pink)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.borderColor = 'rgba(255, 77, 141, 0.4)';
        });
    });
}

// ==========================================================================
// 4. Dark / Light Theme Manager (Defaults to Dark Futuristic Theme)
// ==========================================================================
function initThemeManager() {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const mobileThemeBtn = document.getElementById('mobile-theme-toggle-btn');

    const savedTheme = localStorage.getItem('tanushree-portfolio-theme') || 'dark';
    setTheme(savedTheme, false);

    function setTheme(theme, save = true) {
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            updateThemeIcons(true);
        } else {
            document.documentElement.removeAttribute('data-theme');
            updateThemeIcons(false);
        }

        if (save) {
            localStorage.setItem('tanushree-portfolio-theme', theme);
        }
    }

    function updateThemeIcons(isLight) {
        const iconClass = isLight ? 'fa-moon' : 'fa-sun';
        const titleText = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';

        if (themeToggleBtn) {
            themeToggleBtn.innerHTML = `<i class="fas ${iconClass}"></i>`;
            themeToggleBtn.title = titleText;
            themeToggleBtn.setAttribute('aria-label', titleText);
        }
        if (mobileThemeBtn) {
            mobileThemeBtn.innerHTML = `<i class="fas ${iconClass}"></i> <span>${isLight ? 'Dark Mode' : 'Light Mode'}</span>`;
        }
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(nextTheme, true);
    }

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', toggleTheme);
}

// ==========================================================================
// 5. Mobile Navigation
// ==========================================================================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!mobileMenuBtn || !mobileMenu) return;

    function closeMenu() {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('active');
        mobileMenuBtn.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.mobile-menu .nav-link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (
            mobileMenu.classList.contains('active') &&
            !mobileMenu.contains(e.target) &&
            !mobileMenuBtn.contains(e.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ==========================================================================
// 6. Typewriter Effect (Exact requested descriptions)
// ==========================================================================
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter-text');
    if (!typewriterElement) return;

    const titles = [
        'B.Sc. ITM Student',
        'React.js',
        'UI/UX Design Enthusiast'
    ];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        typewriterElement.textContent = titles[0];
        return;
    }

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentTitle = titles[titleIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typewriterElement.innerHTML =
            escapeHtml(currentTitle.substring(0, charIndex)) +
            '<span class="typed-cursor" aria-hidden="true">|</span>';

        let typingSpeed = isDeleting ? 45 : 90;

        if (!isDeleting && charIndex === currentTitle.length) {
            typingSpeed = 1600;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// ==========================================================================
// 7. Interactive Frontend Skill Tree (Hover / Tap / Keyboard)
// ==========================================================================
function initFrontendSkillTree() {
    const card = document.getElementById('frontend-tree-card');
    if (!card) return;

    // Toggle expansion on tap/click for touchscreens and mouse users
    card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        card.classList.toggle('is-expanded');
    });

    // Keyboard accessibility (Enter or Space toggles the tree)
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.classList.toggle('is-expanded');
        }
    });

    // Collapse when clicking outside on touch devices
    document.addEventListener('click', (e) => {
        if (card.classList.contains('is-expanded') && !card.contains(e.target)) {
            card.classList.remove('is-expanded');
        }
    });
}

// ==========================================================================
// 8. Interactive Vertical Timeline (Education & Certifications)
// ==========================================================================
function initInteractiveTimeline() {
    const timelineCards = document.querySelectorAll('.timeline-card-container');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        entry.target.classList.remove('animate-in');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px 40px 0px'
            }
        );

        timelineCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.95) {
                card.classList.add('animate-in');
                observer.observe(card);
            } else {
                card.classList.add('visible');
            }
        });
    } else {
        timelineCards.forEach((card) => card.classList.add('visible'));
    }

    // Highlight centered timeline node when hovering its sibling certification card
    document.querySelectorAll('.timeline-card-container').forEach((container) => {
        const nodeInner = container.querySelector('.timeline-node .node-inner');
        const card = container.querySelector('.timeline-card');
        if (!nodeInner || !card) return;

        card.addEventListener('mouseenter', () => {
            nodeInner.style.transform = 'translate(-50%, -50%) scale(1.35)';
            nodeInner.style.boxShadow = '0 0 22px var(--neon-blue)';
        });

        card.addEventListener('mouseleave', () => {
            nodeInner.style.transform = 'translate(-50%, -50%) scale(1)';
            nodeInner.style.boxShadow = '0 0 15px var(--neon-pink)';
        });
    });
}

// ==========================================================================
// 9. 3D Flip Cards, Multi-Certificate Page Turner & Lightbox Modal
// ==========================================================================
function initCertificateFlipCards() {
    const flipCards = document.querySelectorAll('.flip-card');

    // Gallery definition for the CSM Technologies internship card (2 certificates, shown one by one)
    const internshipGallery = [
        {
            src: 'internship2.jpeg',
            title: 'CSM Technologies - Certificate of Internship',
            subtitle: 'Issued 28 Aug 2026',
            shortTitle: 'Certificate of Internship'
        },
        {
            src: 'internship.jpeg',
            title: 'CSM Technologies - Internship Completion Letter',
            subtitle: 'Ref: CSM/HR/13-08/6411 · 26 Aug 2026',
            shortTitle: 'Completion Letter'
        }
    ];

    let activeModalGallery = null;
    let activeModalIndex = 0;

    // Helper to flip any card reliably (fixes hover overriding Flip Back on desktop!)
    function flipCardToBack(card) {
        card.classList.remove('force-front');
        card.classList.add('is-flipped');
    }

    function flipCardToFront(card) {
        card.classList.remove('is-flipped');
        card.classList.add('force-front');
    }

    flipCards.forEach((card) => {
        const flipBtn = card.querySelector('.flip-trigger-btn');
        if (flipBtn) {
            flipBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                flipCardToBack(card);
            });
        }

        const backBtn = card.querySelector('.flip-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                flipCardToFront(card);
            });
        }

        // Release force-front once cursor leaves so hover works naturally next time
        card.addEventListener('mouseleave', () => {
            card.classList.remove('force-front');
        });

        // Toggle flip on click/tap on touch/narrow viewports
        card.addEventListener('click', (e) => {
            if (
                e.target.closest(
                    '.cert-view-modal-btn, .flip-back-btn, .flip-trigger-btn, .cert-page-btn, .cert-turn-btn, a'
                )
            ) {
                return;
            }
            if (window.innerWidth <= 992) {
                if (card.classList.contains('is-flipped')) {
                    flipCardToFront(card);
                } else {
                    flipCardToBack(card);
                }
            }
        });

        // Keyboard accessibility
        card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (card.classList.contains('is-flipped')) {
                    flipCardToFront(card);
                } else {
                    flipCardToBack(card);
                }
            }
        });

        // Wire multi-certificate page turner inside cards that have .cert-carousel
        const carousel = card.querySelector('.cert-carousel');
        if (carousel) {
            const slides = Array.from(carousel.querySelectorAll('.cert-slide'));
            const indicator = carousel.querySelector('.cert-page-indicator');
            const slideTitle = carousel.querySelector('.cert-slide-title');
            const slideSubtitle = carousel.querySelector('.cert-slide-subtitle');
            const viewBtn = carousel.querySelector('.cert-view-modal-btn');
            const prevBtn = carousel.querySelector('.cert-prev-btn');
            const nextBtn = carousel.querySelector('.cert-next-btn');
            const turnBtn = carousel.querySelector('.cert-turn-btn');

            function showSlide(targetIndex) {
                const total = slides.length;
                if (!total) return;
                const currentIndex = parseInt(carousel.getAttribute('data-active-index') || '0', 10);
                const nextIndex = (targetIndex + total) % total;

                slides.forEach((slide, idx) => {
                    slide.classList.remove('active', 'leaving-left');
                    if (idx === currentIndex && idx !== nextIndex && nextIndex > currentIndex) {
                        slide.classList.add('leaving-left');
                    }
                    if (idx === nextIndex) {
                        slide.classList.add('active');
                    }
                });

                carousel.setAttribute('data-active-index', String(nextIndex));

                const activeMeta = internshipGallery[nextIndex] || {
                    src: slides[nextIndex].getAttribute('data-src'),
                    title: slides[nextIndex].getAttribute('data-title'),
                    subtitle: slides[nextIndex].getAttribute('data-subtitle'),
                    shortTitle: slides[nextIndex].getAttribute('data-title')
                };

                if (indicator) indicator.textContent = `${nextIndex + 1} / ${total}`;
                if (slideTitle) slideTitle.textContent = activeMeta.shortTitle;
                if (slideSubtitle) {
                    slideSubtitle.textContent = `${activeMeta.subtitle} · Page ${nextIndex + 1} of ${total}`;
                }
                if (viewBtn) {
                    viewBtn.setAttribute('data-src', activeMeta.src);
                    viewBtn.setAttribute('data-title', activeMeta.title);
                    viewBtn.setAttribute('data-index', String(nextIndex));
                }
                if (turnBtn) {
                    turnBtn.innerHTML =
                        nextIndex === total - 1
                            ? '<i class="fas fa-book-open"></i> Prev Page'
                            : '<i class="fas fa-book-open"></i> Next Page';
                }
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = parseInt(carousel.getAttribute('data-active-index') || '0', 10);
                    showSlide(idx - 1);
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = parseInt(carousel.getAttribute('data-active-index') || '0', 10);
                    showSlide(idx + 1);
                });
            }

            if (turnBtn) {
                turnBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = parseInt(carousel.getAttribute('data-active-index') || '0', 10);
                    showSlide(idx + 1);
                });
            }
        }
    });

    // Lightbox Modal Elements
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('modal-cert-img');
    const modalPdf = document.getElementById('modal-cert-pdf');
    const modalNotice = document.getElementById('modal-cert-notice');
    const modalNoticeText = document.getElementById('modal-cert-notice-text');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalDownload = document.getElementById('modal-cert-download');
    const modalClose = document.getElementById('cert-modal-close');
    const modalBackdrop = document.getElementById('cert-modal-backdrop');
    const modalPageNav = document.getElementById('modal-page-nav');
    const modalPrevBtn = document.getElementById('modal-prev-btn');
    const modalNextBtn = document.getElementById('modal-next-btn');
    const modalPageIndicator = document.getElementById('modal-page-indicator');

    function resetModalMedia() {
        if (modalImg) {
            modalImg.style.display = 'none';
            modalImg.src = '';
        }
        if (modalPdf) {
            modalPdf.style.display = 'none';
            modalPdf.src = 'about:blank';
        }
        if (modalNotice) {
            modalNotice.style.display = 'none';
        }
        if (modalDownload) {
            modalDownload.style.display = 'inline-flex';
        }
    }

    function showMissingCertificateNotice(src) {
        resetModalMedia();
        if (modalNotice) modalNotice.style.display = 'block';
        if (modalNoticeText) {
            modalNoticeText.innerHTML =
                `Your original certificate file (<code>${escapeHtml(src)}</code>) has not been added to the portfolio folder yet.`;
        }
        if (modalDownload) modalDownload.style.display = 'none';
    }

    function renderModalItem(src, title, type) {
        resetModalMedia();
        if (modalTitle) modalTitle.textContent = title;

        const extMatch = src.match(/\.([a-zA-Z0-9]+)$/);
        const ext = extMatch ? extMatch[1].toLowerCase() : 'png';
        const downloadName = `${title.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '')}.${ext}`;

        if (type === 'pdf' || ext === 'pdf') {
            if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
                fetch(src, { method: 'HEAD' })
                    .then((res) => {
                        if (!res.ok) {
                            showMissingCertificateNotice(src);
                            return;
                        }
                        if (modalPdf) {
                            modalPdf.src = src;
                            modalPdf.style.display = 'block';
                        }
                        if (modalDownload) {
                            modalDownload.href = src;
                            modalDownload.setAttribute('download', downloadName);
                            modalDownload.style.display = 'inline-flex';
                        }
                    })
                    .catch(() => showMissingCertificateNotice(src));
            } else {
                showMissingCertificateNotice(src);
            }
        } else {
            if (modalImg) {
                modalImg.src = src;
                modalImg.alt = title;
                modalImg.style.display = 'block';
                modalImg.onerror = () => showMissingCertificateNotice(src);
            }
            if (modalDownload) {
                modalDownload.href = src;
                modalDownload.setAttribute('download', downloadName);
                modalDownload.style.display = 'inline-flex';
            }
        }
    }

    function updateModalGalleryNav() {
        if (!modalPageNav) return;
        if (activeModalGallery && activeModalGallery.length > 1) {
            modalPageNav.style.display = 'inline-flex';
            if (modalPageIndicator) {
                modalPageIndicator.textContent = `${activeModalIndex + 1} / ${activeModalGallery.length}`;
            }
        } else {
            modalPageNav.style.display = 'none';
        }
    }

    function openCertModal(src, title, type, galleryName, startIndex) {
        if (!modal) return;

        if (galleryName === 'internship') {
            activeModalGallery = internshipGallery;
            activeModalIndex = Number.isFinite(startIndex) ? startIndex : 0;
            const item = activeModalGallery[activeModalIndex];
            renderModalItem(item.src, item.title, 'image');
        } else {
            activeModalGallery = null;
            activeModalIndex = 0;
            renderModalItem(src, title, type);
        }

        updateModalGalleryNav();
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function stepModalGallery(delta) {
        if (!activeModalGallery || !activeModalGallery.length) return;
        activeModalIndex = (activeModalIndex + delta + activeModalGallery.length) % activeModalGallery.length;
        const item = activeModalGallery[activeModalIndex];
        renderModalItem(item.src, item.title, 'image');
        updateModalGalleryNav();
    }

    function closeCertModal() {
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        activeModalGallery = null;
        if (modalPageNav) modalPageNav.style.display = 'none';
        resetModalMedia();
    }

    if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => stepModalGallery(-1));
    if (modalNextBtn) modalNextBtn.addEventListener('click', () => stepModalGallery(1));

    document.querySelectorAll('.cert-view-modal-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const src = btn.getAttribute('data-src');
            const title = btn.getAttribute('data-title') || 'Certificate Preview';
            const type = btn.getAttribute('data-type') || 'image';
            const gallery = btn.getAttribute('data-gallery') || '';
            const idxAttr = btn.getAttribute('data-index');
            const startIndex = idxAttr !== null ? parseInt(idxAttr, 10) : 0;
            if (src) openCertModal(src, title, type, gallery, startIndex);
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeCertModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeCertModal);

    document.addEventListener('keydown', (e) => {
        if (!modal || !modal.classList.contains('active')) return;
        if (e.key === 'Escape') {
            closeCertModal();
        } else if (e.key === 'ArrowLeft' && activeModalGallery) {
            stepModalGallery(-1);
        } else if (e.key === 'ArrowRight' && activeModalGallery) {
            stepModalGallery(1);
        }
    });
}

// ==========================================================================
// 10. Working Contact Form (EmailJS Direct Inbox Delivery + Validation)
// ==========================================================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    // Initialize EmailJS safely if configured
    if (isEmailJsConfigured()) {
        try {
            emailjs.init({ publicKey: CONTACT_CONFIG.emailjsPublicKey });
        } catch (err) {
            console.warn('EmailJS init warning:', err);
        }
    }

    const submitBtn = document.getElementById('submit-btn');
    const statusBox = document.getElementById('form-status');
    const honeypotInput = form.querySelector('input[name="_gotcha"]');

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    let isSubmitting = false;

    function validateField(input, errorId, validatorFn, errorMessage) {
        if (!input) return false;
        const errorSpan = document.getElementById(errorId);
        const value = input.value.trim();
        const isValid = validatorFn(value);

        if (!isValid) {
            input.classList.add('is-invalid');
            if (errorSpan) errorSpan.textContent = errorMessage;
            return false;
        }
        input.classList.remove('is-invalid');
        if (errorSpan) errorSpan.textContent = '';
        return true;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (nameInput) {
        nameInput.addEventListener('blur', () =>
            validateField(nameInput, 'name-error', (v) => v.length >= 2, 'Please enter your full name (at least 2 characters).')
        );
        nameInput.addEventListener('input', () => {
            if (nameInput.classList.contains('is-invalid')) {
                validateField(nameInput, 'name-error', (v) => v.length >= 2, '');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', () =>
            validateField(emailInput, 'email-error', (v) => emailRegex.test(v), 'Please enter a valid email address.')
        );
        emailInput.addEventListener('input', () => {
            if (emailInput.classList.contains('is-invalid')) {
                validateField(emailInput, 'email-error', (v) => emailRegex.test(v), '');
            }
        });
    }

    if (subjectInput) {
        subjectInput.addEventListener('blur', () =>
            validateField(subjectInput, 'subject-error', (v) => v.length >= 3, 'Please enter a subject (at least 3 characters).')
        );
        subjectInput.addEventListener('input', () => {
            if (subjectInput.classList.contains('is-invalid')) {
                validateField(subjectInput, 'subject-error', (v) => v.length >= 3, '');
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('blur', () =>
            validateField(messageInput, 'message-error', (v) => v.length >= 10, 'Please write a message with at least 10 characters.')
        );
        messageInput.addEventListener('input', () => {
            if (messageInput.classList.contains('is-invalid')) {
                validateField(messageInput, 'message-error', (v) => v.length >= 10, '');
            }
        });
    }

    function showStatusFallback(titleHtml, descriptionHtml, nameVal, emailVal, subjectVal, messageVal) {
        const mailtoUrl =
            `mailto:${CONTACT_CONFIG.recipientEmail}` +
            `?subject=${encodeURIComponent(subjectVal)}` +
            `&body=${encodeURIComponent(`Hi Tanushree,\n\nName: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`)}`;

        const waUrl =
            `https://wa.me/${CONTACT_CONFIG.whatsappNumber}` +
            `?text=${encodeURIComponent(`Hi Tanushree, I'm ${nameVal} (${emailVal}).\nSubject: ${subjectVal}\n\n${messageVal}`)}`;

        statusBox.className = 'form-status error';
        statusBox.innerHTML = `
            <div style="display:flex; align-items:flex-start; gap:10px;">
                <i class="fas fa-exclamation-triangle" style="color:#ef4444; font-size:1.3rem; margin-top:2px;"></i>
                <div>
                    <strong>${titleHtml}</strong><br>
                    ${descriptionHtml}
                    <div class="status-fallback-links">
                        <a href="${mailtoUrl}" class="status-fallback-btn">
                            <i class="fas fa-envelope"></i> Send via Email App
                        </a>
                        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="status-fallback-btn wa-btn">
                            <i class="fab fa-whatsapp"></i> Send via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        `;
        statusBox.style.display = 'block';
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Prevent duplicate submissions
        if (isSubmitting) return;

        // Ignore bot spam silently
        if (honeypotInput && honeypotInput.value.trim() !== '') {
            return;
        }

        const isNameValid = validateField(nameInput, 'name-error', (v) => v.length >= 2, 'Please enter your full name (at least 2 characters).');
        const isEmailValid = validateField(emailInput, 'email-error', (v) => emailRegex.test(v), 'Please enter a valid email address.');
        const isSubjectValid = validateField(subjectInput, 'subject-error', (v) => v.length >= 3, 'Please enter a subject (at least 3 characters).');
        const isMessageValid = validateField(messageInput, 'message-error', (v) => v.length >= 10, 'Please write a message with at least 10 characters.');

        if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
            const firstInvalid = form.querySelector('.is-invalid');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const subjectVal = subjectInput.value.trim();
        const messageVal = messageInput.value.trim();

        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending Message...</span>';
        statusBox.className = 'form-status';
        statusBox.style.display = 'none';

        try {
            if (!isEmailJsConfigured()) {
                // Honest error: never show fake success before EmailJS keys are added
                showStatusFallback(
                    'Email service setup required.',
                    'Direct form delivery is not configured yet (add your EmailJS Service ID, Template ID, and Public Key in <code>script.js</code>). Meanwhile, you can send your message right away:',
                    nameVal,
                    emailVal,
                    subjectVal,
                    messageVal
                );
                return;
            }

            const templateParams = {
                from_name: nameVal,
                from_email: emailVal,
                reply_to: emailVal,
                subject: subjectVal,
                message: messageVal,
                to_email: CONTACT_CONFIG.recipientEmail
            };

            const response = await emailjs.send(
                CONTACT_CONFIG.emailjsServiceId,
                CONTACT_CONFIG.emailjsTemplateId,
                templateParams,
                { publicKey: CONTACT_CONFIG.emailjsPublicKey }
            );

            if (response && response.status === 200) {
                statusBox.className = 'form-status success';
                statusBox.innerHTML = `
                    <div style="display:flex; align-items:flex-start; gap:10px;">
                        <i class="fas fa-check-circle" style="color:var(--neon-green); font-size:1.3rem; margin-top:2px;"></i>
                        <div>
                            <strong>Message sent, ${escapeHtml(nameVal)}!</strong><br>
                            Your message has been delivered to my inbox. I'll reply to <em>${escapeHtml(emailVal)}</em> as soon as I can.
                        </div>
                    </div>
                `;
                statusBox.style.display = 'block';
                form.reset();
            } else {
                throw new Error('Unexpected response from email service.');
            }
        } catch (err) {
            console.error('Contact form submission failed:', err);
            showStatusFallback(
                'Could not send message automatically.',
                'Something went wrong while contacting the email service. Please try again or reach out directly below:',
                nameVal,
                emailVal,
                subjectVal,
                messageVal
            );
        } finally {
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.classList.remove('is-loading');
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span class="submit-btn-text">Send Message</span>';
            statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

function escapeHtml(string) {
    const div = document.createElement('div');
    div.textContent = string;
    return div.innerHTML;
}

// ==========================================================================
// 11. Smooth Anchor Scrolling (Fixed Navbar Offset)
// ==========================================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const nav = document.getElementById('navbar');
            const navOffset = nav ? nav.offsetHeight + 10 : 90;
            const targetTop = target.getBoundingClientRect().top + window.scrollY - navOffset;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: 'smooth'
            });
        });
    });
}

// ==========================================================================
// 12. Subtle GSAP Entrance Animations (Never Leaves Elements Invisible)
// ==========================================================================
function initGSAPAnimations() {
    if (typeof gsap === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Gentle upward settle for hero without hiding content at opacity: 0
    gsap.from('.hero-text > *, .planet-profile', {
        y: 16,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform'
    });

    if (typeof ScrollTrigger !== 'undefined') {
        gsap.utils.toArray('.skill-card, .project-card, .activity-card').forEach((card) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.98) return; // Already in view: keep visible

            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 95%',
                    once: true
                },
                y: 22,
                duration: 0.55,
                ease: 'power2.out',
                clearProps: 'transform'
            });
        });

        window.addEventListener('load', () => ScrollTrigger.refresh());
    }
}

// ==========================================================================
// 13. Scroll Spy & Active Nav Link Highlight
// ==========================================================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links .nav-link, .mobile-menu .nav-link');

    function updateActiveLink() {
        const scrollPosition = window.scrollY + 140;
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
        let activeSectionId = '';

        if (nearBottom && sections.length) {
            activeSectionId = sections[sections.length - 1].getAttribute('id');
        } else {
            sections.forEach((section) => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPosition >= top && scrollPosition < top + height) {
                    activeSectionId = section.getAttribute('id');
                }
            });
        }

        if (activeSectionId) {
            navLinks.forEach((link) => {
                if (link.getAttribute('href') === `#${activeSectionId}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
}

// ==========================================================================
// 14. Floating Scroll-To-Top Button
// ==========================================================================
function initScrollToTop() {
    const scrollBtn = document.getElementById('scroll-to-top');
    if (!scrollBtn) return;

    window.addEventListener(
        'scroll',
        () => {
            if (window.scrollY > 400) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        },
        { passive: true }
    );

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================================================
// 15. Initialize Everything on DOM Ready
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    initCustomCursor();
    initThemeManager();
    initMobileMenu();
    initTypewriter();
    initFrontendSkillTree();
    initInteractiveTimeline();
    initCertificateFlipCards();
    initContactForm();
    initSmoothScroll();
    initGSAPAnimations();
    initScrollSpy();
    initScrollToTop();
});

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        createStars();
    }, 300);
});
