/* ===================================================
   STILO BETSY — Main JS
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // === AOS INIT ===
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 60,
            easing: 'ease-out-cubic'
        });
    }

    // ===================================================
    // NAVBAR
    // ===================================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link:not(.nav-cta)');

    // Create overlay for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    // Scroll → toggle scrolled class
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
        updateActiveLink();
        toggleBackToTop();
    }, { passive: true });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('open', isOpen);
        overlay.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close nav on overlay click
    overlay.addEventListener('click', closeMenu);

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Active link highlighting on scroll
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const id = section.getAttribute('id');
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const link = document.querySelector(`.nav-link[href="#${id}"]`);

            if (link) {
                link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
            }
        });
    }

    // ===================================================
    // SMOOTH SCROLL
    // ===================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ===================================================
    // BACK TO TOP
    // ===================================================
    const backToTop = document.getElementById('backToTop');

    function toggleBackToTop() {
        backToTop.classList.toggle('visible', window.scrollY > 600);
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===================================================
    // COUNTER ANIMATION
    // ===================================================
    const counters = document.querySelectorAll('.stat-number[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target;
        }

        requestAnimationFrame(update);
    }

    // ===================================================
    // TESTIMONIALS CAROUSEL
    // ===================================================
    const track = document.getElementById('testimonialsTrack');
    const tPrev = document.getElementById('tPrev');
    const tNext = document.getElementById('tNext');
    const tDotsContainer = document.getElementById('tDots');

    if (track && tPrev && tNext) {
        const cards = track.querySelectorAll('.testimonial-card');
        let current = 0;
        let autoTimer = null;

        // Build dots
        cards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 't-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
            dot.addEventListener('click', () => goTo(i));
            tDotsContainer.appendChild(dot);
        });

        function goTo(index) {
            current = (index + cards.length) % cards.length;
            track.style.transform = `translateX(-${current * 100}%)`;
            tDotsContainer.querySelectorAll('.t-dot').forEach((d, i) => {
                d.classList.toggle('active', i === current);
            });
        }

        tPrev.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
        tNext.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

        function startAuto() {
            autoTimer = setInterval(() => goTo(current + 1), 5000);
        }

        function resetAuto() {
            clearInterval(autoTimer);
            startAuto();
        }

        // Touch/swipe support
        let touchStartX = 0;
        track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
        track.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 50) {
                goTo(dx < 0 ? current + 1 : current - 1);
                resetAuto();
            }
        });

        startAuto();
    }

    // ===================================================
    // CONTACT FORM (UI only)
    // ===================================================
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();

            // Simple validation
            const required = form.querySelectorAll('[required]');
            let valid = true;
            required.forEach(field => {
                if (!field.value.trim()) {
                    valid = false;
                    field.style.borderColor = '#c94545';
                    field.addEventListener('input', () => {
                        field.style.borderColor = '';
                    }, { once: true });
                }
            });

            if (!valid) return;

            // Simulate sending
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                form.style.display = 'none';
                formSuccess.classList.add('show');
                // Reset after 5s
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'flex';
                    formSuccess.classList.remove('show');
                    submitBtn.disabled = false;
                }, 5000);
            }, 1800);
        });
    }

    // ===================================================
    // PORTFOLIO ITEMS — CURSOR GLOW (desktop)
    // ===================================================
    if (window.matchMedia('(min-width: 1024px)').matches) {
        document.querySelectorAll('.portfolio-item').forEach(item => {
            item.addEventListener('mousemove', e => {
                const rect = item.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
                const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
                item.querySelector('.portfolio-img-wrap').style.setProperty(
                    '--mouse-x', `${x}%`
                );
                item.querySelector('.portfolio-img-wrap').style.setProperty(
                    '--mouse-y', `${y}%`
                );
            });
        });
    }

    // ===================================================
    // SERVICE CARDS — TILT EFFECT (desktop)
    // ===================================================
    if (window.matchMedia('(min-width: 1024px)').matches) {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `translateY(-8px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ===================================================
    // INITIAL SCROLL CHECK
    // ===================================================
    if (window.scrollY > 60) navbar.classList.add('scrolled');

});
