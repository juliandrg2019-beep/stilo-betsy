/* ===================================================
   STILO BETSY — GSAP Animations
   =================================================== */

// Wait for DOM + scripts
document.addEventListener('DOMContentLoaded', () => {

  // === GSAP SETUP ===
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // === HERO ENTRANCE TIMELINE ===
  const heroTL = gsap.timeline({ delay: 0.3 });

  heroTL
    .to('#heroEyebrow', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform'
    })
    .to('#heroTitle', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      clearProps: 'transform'
    }, '-=0.4')
    .to('#heroSubtitle', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform'
    }, '-=0.5')
    .to('#heroButtons', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform'
    }, '-=0.4');

  // Animate hero elements' initial transform
  gsap.set(['#heroEyebrow', '#heroTitle', '#heroSubtitle', '#heroButtons'], {
    y: 60
  });

  // Re-run timeline
  heroTL.restart();

  // === NAVBAR ScrollTrigger ===
  // Handled in main.js via scroll listener

  // === SERVICE CARDS STAGGER ===
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: i * 0.12,
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // === ABOUT SECTION PARALLAX ===
  gsap.to('.about-img-main', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.to('.about-img-accent', {
    yPercent: -14,
    ease: 'none',
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // === PORTFOLIO ITEMS STAGGER ===
  gsap.utils.toArray('.portfolio-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, scale: 0.92 },
      {
        opacity: 1, scale: 1,
        duration: 0.6,
        ease: 'power2.out',
        delay: (i % 3) * 0.1,
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // === PROCESS STEPS WAVE ===
  gsap.utils.toArray('.process-step').forEach((step, i) => {
    gsap.fromTo(step,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-banner',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        delay: i * 0.15
      }
    );
  });

  // === SECTION TITLE REVEAL ===
  gsap.utils.toArray('.section-title').forEach(title => {
    gsap.fromTo(title,
      { opacity: 0, y: 30, filter: 'blur(4px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // === ABOUT STATS REVEAL ===
  gsap.fromTo('.about-stats',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-stats',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    }
  );

  // === CONTACT FORM WRAP ===
  gsap.fromTo('.contact-form-wrap',
    { opacity: 0, x: 50 },
    {
      opacity: 1, x: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.contact-form-wrap',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    }
  );

  // === HERO PARALLAX ===
  gsap.to('.hero-content', {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // === TSPARTICLES ===
  if (typeof tsParticles !== 'undefined') {
    tsParticles.load('particles-js', {
      fullScreen: { enable: false },
      particles: {
        number: { value: 45, density: { enable: true, area: 900 } },
        color: { value: ['#c9a96e', '#e2c98a', '#8b6914', '#ffffff'] },
        shape: { type: ['circle', 'edge'] },
        opacity: {
          value: { min: 0.1, max: 0.5 },
          animation: { enable: true, speed: 0.8, sync: false }
        },
        size: {
          value: { min: 1, max: 4 },
          animation: { enable: true, speed: 2, sync: false }
        },
        links: {
          enable: true,
          distance: 140,
          color: '#c9a96e',
          opacity: 0.12,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' }
        }
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          onClick: { enable: true, mode: 'push' }
        },
        modes: {
          grab: { distance: 140, links: { opacity: 0.3 } },
          push: { quantity: 3 }
        }
      },
      detectRetina: true
    });
  }

});
