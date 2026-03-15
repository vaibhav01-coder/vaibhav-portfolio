/* =========================================================
   VAIBHAV CHAVDA — PORTFOLIO JAVASCRIPT
   GSAP + ScrollTrigger | Lenis | Vanilla Tilt | tsParticles
   ========================================================= */

'use strict';

/* =========================================================
   1. LOADING SCREEN
   ========================================================= */
(function initLoader() {
  const screen = document.getElementById('loading-screen');
  const bar = document.getElementById('loader-bar');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('hidden');
        document.body.style.overflow = '';
        initAll();
      }, 400);
    }
    bar.style.width = progress + '%';
  }, 80);

  document.body.style.overflow = 'hidden';
})();

/* =========================================================
   2. MASTER INIT — called after loader hides
   ========================================================= */
function initAll() {
  initLenis();
  initCursor();
  initScrollProgress();
  initParticles();
  initNavbar();
  initHeroAnimations();
  initTyping();
  initMagneticButtons();
  initStorySection();
  initTimeline();
  initProjects();
  initHackathons();
  initSkills();
  initSocial();
  initFinalSection();
  initCounterStats();
}

/* =========================================================
   3. LENIS SMOOTH SCROLL
   ========================================================= */
let lenis;

function initLenis() {
  lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
  });

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);

  // GSAP plugin registration
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

/* =========================================================
   4. CUSTOM CURSOR — Continuous Trailing Canvas Line
   ========================================================= */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const canvas = document.getElementById('cursor-canvas');
  if (!dot || !canvas) return;

  const ctx = canvas.getContext('2d');
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let points = [];
  
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    gsap.set(dot, { x: mouse.x, y: mouse.y });
    points.push({ x: mouse.x, y: mouse.y, age: 0 });
  });

  const interactives = document.querySelectorAll(
    'a, button, .project-card, .skill-badge, .social-card, .timeline-card, .hackathon-card'
  );

  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  function animateTrail() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const MAX_AGE = 40;
    
    for (let i = 0; i < points.length; i++) {
        points[i].age += 1;
    }
    points = points.filter(p => p.age < MAX_AGE);

    if (points.length > 1) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      const isHover = document.body.classList.contains('cursor-hover');
      
      for (let i = 1; i < points.length; i++) {
        const p1 = points[i - 1];
        const p2 = points[i];
        
        const life = 1 - (p2.age / MAX_AGE);
        
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        
        if (isHover) {
          ctx.strokeStyle = `rgba(180, 180, 255, ${life * 0.9})`;
          ctx.lineWidth = 14 * Math.pow(life, 1.5);
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${life * 0.9})`;
          ctx.lineWidth = 8 * Math.pow(life, 1.5);
        }
        
        ctx.stroke();
      }
    }

    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  document.addEventListener('mousedown', () => {
    gsap.to(dot, { scale: 0.7, duration: 0.1 });
  });
  document.addEventListener('mouseup', () => {
    gsap.to(dot, { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.4)' });
  });

  if ('ontouchstart' in window) {
    dot.style.display = 'none';
    canvas.style.display = 'none';
    document.body.style.cursor = 'auto';
  }
}

/* =========================================================
   5. SCROLL PROGRESS BAR
   ========================================================= */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    bar.style.width = Math.min(progress, 100) + '%';
  }, { passive: true });
}

/* =========================================================
   6. tsParticles — AI Network
   ========================================================= */
async function initParticles() {
  try {
    await tsParticles.load('particles-canvas', {
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          onClick: { enable: true, mode: 'push' },
          resize: true,
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.6 } },
          push: { quantity: 2 },
        },
      },
      particles: {
        color: { value: ['#6C63FF', '#9D4EDD', '#00F5FF', '#3A86FF'] },
        links: {
          color: '#6C63FF',
          distance: 150,
          enable: true,
          opacity: 0.15,
          width: 1,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: { default: 'bounce' },
          random: true,
          speed: 0.8,
          straight: false,
        },
        number: {
          density: { enable: true, area: 900 },
          value: 80,
        },
        opacity: {
          value: { min: 0.2, max: 0.7 },
          animation: { enable: true, speed: 1, minimumValue: 0.1 },
        },
        shape: { type: 'circle' },
        size: {
          value: { min: 1, max: 3 },
          animation: { enable: true, speed: 2, minimumValue: 0.5 },
        },
        shadow: {
          enable: true,
          color: '#6C63FF',
          blur: 8,
        },
      },
      detectRetina: true,
    });
  } catch (e) {
    console.warn('tsParticles load error:', e);
  }
}

/* =========================================================
   7. NAVBAR
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Mobile toggle
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const spans = toggle.querySelectorAll('span');
      const isOpen = links.classList.contains('open');
      spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
      spans[1].style.opacity = isOpen ? '0' : '1';
      spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });

    links.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.querySelectorAll('span').forEach((s) => { s.style.transform = ''; s.style.opacity = '1'; });
      });
    });
  }

  // Active link highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 200) { current = s.getAttribute('id'); }
    });
    navLinks.forEach((l) => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  }, { passive: true });
}

/* =========================================================
   8. HERO SECTION ANIMATIONS
   ========================================================= */
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 0.2 });

  tl.to('.hero-tag', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to('#hero-line-1', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    .to('#hero-name', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
    .to('.typing-line', { opacity: 1, duration: 0.5 }, '-=0.2')
    .to('#hero-desc', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
    .to('.hero-buttons', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    .to('.hero-stats', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    .to('#scroll-indicator', { opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.2');
}

/* =========================================================
   9. TYPING ANIMATION
   ========================================================= */
function initTyping() {
  const phrases = [
    'Computer Engineering Student',
    'Developer & Hackathon Enthusiast',
    'Digital Forensics Explorer',
    'Python Developer',
    'Problem Solver',
  ];

  const typedEl = document.getElementById('typed-text');
  if (!typedEl) return;

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let delay = 120;

  function type() {
    const current = phrases[phraseIdx];

    if (deleting) {
      typedEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      typedEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      delay = 100;
    }

    if (!deleting && charIdx === current.length) {
      delay = 2000;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 1800);
}

/* =========================================================
   10. MAGNETIC BUTTONS
   ========================================================= */
function initMagneticButtons() {
  const magnetics = document.querySelectorAll('.magnetic-btn');

  magnetics.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: 'power3.out' });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

/* =========================================================
   11. COUNTER STATS
   ========================================================= */
function initCounterStats() {
  const statNums = document.querySelectorAll('.stat-num');
  let triggered = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      statNums.forEach((el) => {
        const target = parseInt(el.dataset.target, 10);
        gsap.to(el, {
          innerText: target,
          duration: 1.5,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate() { el.textContent = Math.floor(parseFloat(el.textContent)); },
        });
      });
    }
  }, { threshold: 0.5 });

  const statsEl = document.getElementById('hero-stats');
  if (statsEl) observer.observe(statsEl);
}

/* =========================================================
   12. STORY SECTION — GSAP ScrollTrigger
   ========================================================= */
function initStorySection() {
  const storyBlocks = document.querySelectorAll('.story-content');

  storyBlocks.forEach((block, i) => {
    gsap.to(block, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: block.closest('.story-block'),
        start: 'top 75%',
        end: 'top 30%',
        toggleActions: 'play none none reverse',
      },
    });

    // Parallax on the orb
    const orb = block.closest('.story-block')?.querySelector('.story-orb');
    if (orb) {
      gsap.to(orb, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: block.closest('.story-block'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }
  });

  // Story number parallax
  document.querySelectorAll('.story-number').forEach((num) => {
    gsap.to(num, {
      y: -40,
      ease: 'none',
      scrollTrigger: {
        trigger: num.closest('.story-block'),
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      },
    });
  });
}

/* =========================================================
   13. TIMELINE — Draw Line + Node Glow + Card Slide
   ========================================================= */
function initTimeline() {
  const lineFill = document.getElementById('timeline-line-fill');
  const nodes = document.querySelectorAll('.timeline-node');
  const cards = document.querySelectorAll('.timeline-card');
  const container = document.querySelector('.timeline-container');

  if (!lineFill || !container) return;

  // Draw timeline line
  gsap.to(lineFill, {
    height: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      start: 'top 70%',
      end: 'bottom 30%',
      scrub: 1,
    },
  });

  // Node glow on scroll
  nodes.forEach((node) => {
    ScrollTrigger.create({
      trigger: node,
      start: 'top 70%',
      onEnter: () => node.classList.add('active'),
      onLeaveBack: () => node.classList.remove('active'),
    });
  });

  // Card slide in
  cards.forEach((card) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 80%',
      onEnter: () => {
        card.classList.add('visible');
        gsap.to(card, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' });
      },
    });
  });
}

/* =========================================================
   14. PROJECTS — Scroll Reveal + Vanilla Tilt
   ========================================================= */
function initProjects() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: i * 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none',
        onEnter: () => card.classList.add('visible'),
      },
    });
  });

  // Vanilla Tilt — only on non-touch devices
  if (!('ontouchstart' in window)) {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      perspective: 1000,
      scale: 1.02,
    });
  }
}

/* =========================================================
   14.5 HACKATHONS — Scroll Reveal
   ========================================================= */
function initHackathons() {
  const cards = document.querySelectorAll('.hackathon-card');

  cards.forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      delay: i * 0.18,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none',
        onEnter: () => card.classList.add('visible'),
      },
    });
  });
}

/* =========================================================
   15. SKILLS — Float + Bar Reveal
   ========================================================= */
function initSkills() {
  // Skill bar fill on scroll
  const bars = document.querySelectorAll('.skill-bar-fill');
  const items = document.querySelectorAll('.skill-bar-item');

  items.forEach((item, i) => {
    const bar = item.querySelector('.skill-bar-fill');
    const targetWidth = bar?.dataset.width;

    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      onEnter: () => {
        items[i].classList.add('visible');
        if (bar && targetWidth) {
          gsap.to(bar, { width: targetWidth + '%', duration: 1.2, delay: i * 0.15, ease: 'power3.out' });
        }
      },
    });
  });

  // Skill badges — section reveal
  gsap.fromTo('.skill-badge',
    { opacity: 0, scale: 0.8, y: 20 },
    {
      opacity: 1, scale: 1, y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 70%',
      },
    }
  );
}

/* =========================================================
   16. SOCIAL CARDS
   ========================================================= */
function initSocial() {
  const cards = document.querySelectorAll('.social-card');

  cards.forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      x: 0,
      duration: 0.7,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        onEnter: () => card.classList.add('visible'),
      },
    });
  });
}

/* =========================================================
   17. FINAL SECTION
   ========================================================= */
function initFinalSection() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#contact-final',
      start: 'top 65%',
      toggleActions: 'play none none none',
    },
  });

  tl.to('#final-eyebrow', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to('#final-headline', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    .to('#final-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    .to('#contact-info-row', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
    .to('.final-buttons', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3');

  // Pulsing glow on final CTA
  const finalCta = document.getElementById('final-cta');
  if (finalCta) {
    gsap.to(finalCta, {
      boxShadow: '0 0 60px rgba(108,99,255,0.8), 0 0 120px rgba(0,245,255,0.4)',
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  // Final orbs float
  gsap.to('.final-orb-1', { y: -30, x: 20, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.final-orb-2', { y: 30, x: -20, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: -3 });
  gsap.to('.final-orb-3', { scale: 1.3, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: -5 });
}

/* =========================================================
   18. GENERAL SCROLL REVEAL
   ========================================================= */
(function initReveal() {
  // Section headers fade-in
  gsap.utils.toArray('.section-header').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%' },
      }
    );
  });
})();

/* =========================================================
   19. 3D PARALLAX on Mouse Move (Hero)
   ========================================================= */
(function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    gsap.to('.mesh-orb', {
      x: (i) => dx * [20, -15, 10, -25][i] || 0,
      y: (i) => dy * [15, -20, 25, -10][i] || 0,
      duration: 2,
      ease: 'power2.out',
    });
  });
})();

/* =========================================================
   20. PERFORMANCE — Pause particles when tab not visible
   ========================================================= */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    lenis?.stop();
  } else {
    lenis?.start();
  }
});

/* =========================================================
   21. RESIZE HANDLER
   ========================================================= */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});

/* =========================================================
   22. SECTION TRANSITIONS — Subtle glow on enter
   ========================================================= */
(function initSectionGlow() {
  const sections = document.querySelectorAll('section');
  sections.forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 60%',
      onEnter: () => gsap.to(sec, { duration: 0 }),
    });
  });
})();

console.log('%c⚡ Vaibhav Chavda Portfolio Loaded', 'background: linear-gradient(135deg, #6C63FF, #00F5FF); color: #fff; padding: 8px 16px; border-radius: 4px; font-weight: 700;');
