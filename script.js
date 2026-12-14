/* =========================================================
   VAIBHAV CHAVDA — SPIDER-VERSE PORTFOLIO JAVASCRIPT
   GSAP + ScrollTrigger
   ========================================================= */

'use strict';

const FORM_ENDPOINT = 'https://formspree.io/f/REPLACE_ME';

function isSimpleView() {
  return document.documentElement.dataset.view === 'simple';
}

function toggleUniverse() {
  const root = document.documentElement;
  const next = root.dataset.universe === 'miles' ? 'classic' : 'miles';
  root.dataset.universe = next;
  try {
    localStorage.setItem('universe', next);
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }
  return next;
}
window.toggleUniverse = toggleUniverse;

function toggleView() {
  const root = document.documentElement;
  const next = root.dataset.view === 'simple' ? 'comic' : 'simple';
  root.dataset.view = next;
  try {
    localStorage.setItem('view', next);
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }
  if (next === 'comic' && !window.__comicReady) {
    location.reload();
  }
  return next;
}
window.toggleView = toggleView;

document.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('universe');
    document.documentElement.dataset.universe = saved === 'miles' ? 'miles' : 'classic';
    const savedView = localStorage.getItem('view');
    if (savedView === 'simple' || savedView === 'comic') {
      document.documentElement.dataset.view = savedView;
    } else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.dataset.view = 'simple';
    }
  } catch (e) {
    document.documentElement.dataset.universe = 'classic';
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  initLoader();
  initReveal();
  initParallax();
  initSectionGlow();
});

/* =========================================================
   1. LOADING SCREEN (Comic Cover + Spider-Sense Split)
   ========================================================= */
function initLoader() {
  const screen = document.getElementById('loading-screen');
  const bar = document.getElementById('loader-bar');
  const cover = screen?.querySelector('.loader-cover');
  const leftHalf = screen?.querySelector('.loader-left');
  const rightHalf = screen?.querySelector('.loader-right');
  const sense = screen?.querySelector('.loader-sense');
  const skipBtn = document.getElementById('loader-skip');

  if (!screen || !bar || isSimpleView()) {
    if (screen) screen.classList.add('hidden');
    document.body.style.overflow = '';
    initAll();
    return;
  }

  let finished = false;
  let progressInterval = null;
  let fallbackTimer = null;

  function finishLoader() {
    if (finished) return;
    finished = true;
    if (progressInterval) clearInterval(progressInterval);
    if (fallbackTimer) clearTimeout(fallbackTimer);
    screen.classList.add('hidden');
    document.body.style.overflow = '';
    initAll();
  }

  fallbackTimer = setTimeout(finishLoader, 3000);
  document.body.style.overflow = 'hidden';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  let seenBefore = false;
  try {
    seenBefore = sessionStorage.getItem('vc_loader_seen') === '1';
    sessionStorage.setItem('vc_loader_seen', '1');
  } catch (e) {
    // Ignore sessionStorage errors
  }

  function fadeOutQuick() {
    if (progressInterval) clearInterval(progressInterval);
    if (typeof gsap !== 'undefined') {
      gsap.to(screen, { opacity: 0, duration: 0.3, ease: 'power2.out', onComplete: finishLoader });
    } else {
      finishLoader();
    }
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', fadeOutQuick);
  }

  if (seenBefore) {
    bar.style.width = '100%';
    setTimeout(fadeOutQuick, 50);
    return;
  }

  let progress = 0;
  progressInterval = setInterval(() => {
    progress += 14;
    if (progress >= 100) {
      progress = 100;
      bar.style.width = '100%';
      clearInterval(progressInterval);
      progressInterval = null;

      if (reducedMotion || typeof gsap === 'undefined' || !cover || !leftHalf || !rightHalf) {
        fadeOutQuick();
        return;
      }

      const tl = gsap.timeline({ onComplete: finishLoader });
      if (sense) {
        tl.to(sense, { opacity: 1, duration: 0.08 });
      }
      tl.to(cover, { x: 'random(-6, 6)', duration: 0.05, repeat: 6, yoyo: true, ease: 'none' })
        .to(cover, { x: 0, opacity: 0, duration: 0.2 }, '+=0.02')
        .to(leftHalf, { xPercent: -100, duration: 0.45, ease: 'power3.inOut' }, '<')
        .to(rightHalf, { xPercent: 100, duration: 0.45, ease: 'power3.inOut' }, '<');
    } else {
      bar.style.width = progress + '%';
    }
  }, 70);
}

/* =========================================================
   2. MASTER INIT — called after loader hides
   ========================================================= */
function initAll() {
  if (!isSimpleView()) {
    window.__comicReady = true;
  }
  initCursor();
  initScrollProgress();
  initWebShooter();
  initEasterEgg();
  initWebCanvas();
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
   4. CUSTOM CURSOR — SVG Spider + Tingle Lines
   ========================================================= */
function initCursor() {
  const spider = document.getElementById('cursor-spider');
  const dot = document.getElementById('cursor-dot');
  if (!spider || !dot) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  if (!finePointer || reducedMotion || isSimpleView() || typeof gsap === 'undefined') return;

  const tingle = spider.querySelector('.cursor-tingle');
  const quickX = gsap.quickTo(spider, 'x', { duration: 0.2, ease: 'power3.out' });
  const quickY = gsap.quickTo(spider, 'y', { duration: 0.2, ease: 'power3.out' });

  document.addEventListener('mousemove', (e) => {
    if (document.hidden) return;
    quickX(e.clientX);
    quickY(e.clientY);
    gsap.set(dot, { x: e.clientX, y: e.clientY });
  });

  const interactives = document.querySelectorAll('a, button, input, textarea, label');
  interactives.forEach((el) => {
    const isTextInput = el.matches('input, textarea');
    el.addEventListener('mouseenter', () => {
      if (isTextInput) {
        spider.style.opacity = '0';
        dot.style.opacity = '0';
        return;
      }
      gsap.to(spider, { scale: 1.3, duration: 0.2, ease: 'back.out(2)' });
      if (tingle) gsap.to(tingle, { scale: 1.25, opacity: 1, duration: 0.2 });
    });
    el.addEventListener('mouseleave', () => {
      spider.style.opacity = '1';
      dot.style.opacity = '1';
      gsap.to(spider, { scale: 1, duration: 0.2 });
      if (tingle) gsap.to(tingle, { scale: 0.6, opacity: 0, duration: 0.2 });
    });
  });

  document.addEventListener('mousedown', () => gsap.to(dot, { scale: 0.7, duration: 0.1 }));
  document.addEventListener('mouseup', () => gsap.to(dot, { scale: 1, duration: 0.25, ease: 'elastic.out(1, 0.4)' }));
}

/* =========================================================
   5. SCROLL PROGRESS — Spider on a Thread
   ========================================================= */
function initScrollProgress() {
  if (isSimpleView()) return;
  const fill = document.getElementById('scroll-thread-fill');
  const spider = document.getElementById('scroll-spider');
  const bar = document.getElementById('scroll-progress-bar');
  if (!fill && !bar) return;

  let ticking = false;

  function updateProgress() {
    ticking = false;
    if (document.hidden) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (fill) fill.style.height = pct + '%';
    if (spider) spider.style.top = pct + '%';
    if (bar) bar.style.width = pct + '%';
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();
}

/* =========================================================
   5.5 WEB-SHOOTER CLICK
   ========================================================= */
function initWebShooter() {
  const svg = document.getElementById('web-shooter-svg');
  if (!svg || isSimpleView()) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  if (!finePointer || reducedMotion || isSimpleView() || typeof gsap === 'undefined') return;

  let activeLines = 0;
  const NS = 'http://www.w3.org/2000/svg';

  document.addEventListener('click', (e) => {
    if (document.hidden || activeLines >= 5) return;
    if (e.target.closest('a, button, input, textarea, select, label')) return;

    activeLines++;
    const x1 = 0;
    const y1 = window.innerHeight;
    const x2 = e.clientX;
    const y2 = e.clientY;
    const len = Math.max(1, Math.hypot(x2 - x1, y2 - y1));

    const group = document.createElementNS(NS, 'g');
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', '#ffffff');
    line.setAttribute('stroke-width', '1.8');
    line.setAttribute('stroke-linecap', 'round');

    const splat = document.createElementNS(NS, 'circle');
    splat.setAttribute('cx', x2);
    splat.setAttribute('cy', y2);
    splat.setAttribute('r', '5');
    splat.setAttribute('fill', '#ffffff');

    group.appendChild(line);
    group.appendChild(splat);
    svg.appendChild(group);

    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(splat, { scale: 0, transformOrigin: `${x2}px ${y2}px` });

    gsap.timeline({
      onComplete() {
        group.remove();
        activeLines = Math.max(0, activeLines - 1);
      },
    })
      .to(line, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' })
      .to(splat, { scale: 1, duration: 0.15, ease: 'back.out(2)' }, '-=0.05')
      .to(group, { opacity: 0, duration: 0.5, ease: 'power1.in' });
  });
}

/* =========================================================
   5.6 EASTER EGG ("spidey")
   ========================================================= */
function initEasterEgg() {
  if (isSimpleView()) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  let buffer = '';
  let lastTrigger = 0;

  function triggerEasterEgg() {
    const now = Date.now();
    if (now - lastTrigger < 6000) return;
    lastTrigger = now;

    const wrap = document.createElement('div');
    wrap.className = 'spidey-easter-egg';
    wrap.setAttribute('aria-hidden', 'true');

    const caption = document.createElement('div');
    caption.className = 'caption';
    caption.textContent = 'WITH GREAT POWER... COMES GREAT PORTFOLIO.';
    wrap.appendChild(caption);

    if (!reducedMotion && typeof gsap !== 'undefined') {
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('width', '100%');
      svg.setAttribute('height', '100%');
      svg.style.position = 'absolute';
      svg.style.inset = '0';

      const webLine = document.createElementNS(NS, 'line');
      webLine.setAttribute('x1', window.innerWidth / 2);
      webLine.setAttribute('y1', '0');
      webLine.setAttribute('stroke', '#ffffff');
      webLine.setAttribute('stroke-width', '2');

      const spider = document.createElementNS(NS, 'g');
      spider.innerHTML = '<circle cx="0" cy="-6" r="6" fill="var(--primary)" stroke="#000" stroke-width="2"/><ellipse cx="0" cy="4" rx="8" ry="9" fill="var(--primary)" stroke="#000" stroke-width="2"/><path d="M-7 -4 L-18 -10 M-8 0 L-19 0 M-7 5 L-17 13 M7 -4 L18 -10 M8 0 L19 0 M7 5 L17 13" stroke="#fff" stroke-width="2" stroke-linecap="round"/>';

      svg.appendChild(webLine);
      svg.appendChild(spider);
      wrap.appendChild(svg);

      const state = { t: 0 };
      const startX = -60;
      const endX = window.innerWidth + 60;

      gsap.to(state, {
        t: 1,
        duration: 1.8,
        ease: 'power1.inOut',
        onUpdate() {
          const x = startX + (endX - startX) * state.t;
          const y = 90 + Math.sin(state.t * Math.PI) * 160;
          webLine.setAttribute('x2', x);
          webLine.setAttribute('y2', y);
          spider.setAttribute('transform', `translate(${x}, ${y}) rotate(${(state.t - 0.5) * -35})`);
        },
      });
    }

    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 3000);
  }

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') || e.target.isContentEditable) return;
    if (e.key.length !== 1) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-6);
    if (buffer === 'spidey') {
      buffer = '';
      triggerEasterEgg();
    }
  });
}

/* =========================================================
   6. HERO WEB CANVAS
   ========================================================= */
function initWebCanvas() {
  const canvas = document.getElementById('web-canvas');
  const hero = document.getElementById('hero');
  if (!canvas || !hero || isSimpleView()) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  const isMobile = () => window.innerWidth <= 768;

  let width = 0;
  let height = 0;
  let nodes = [];
  let pointer = { x: null, y: null };
  let rafId = null;
  let inView = true;

  function createNodes() {
    const count = isMobile() ? 35 : 70;
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.5 + 1,
    }));
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createNodes();
    if (reducedMotion) drawFrame(false);
  }

  function getPrimaryColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#e62429';
  }

  function drawFrame(step = true) {
    ctx.clearRect(0, 0, width, height);
    const primary = getPrimaryColor();

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (step) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0 || n.x >= width) n.vx *= -1;
        if (n.y <= 0 || n.y >= height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 120) * 0.45})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (pointer.x !== null && pointer.y !== null) {
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 160) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 160) * 0.85;
          ctx.strokeStyle = primary;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function loop() {
    if (!inView || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    drawFrame(true);
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!rafId && inView && !document.hidden && !reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  hero.addEventListener('mouseleave', () => {
    pointer.x = null;
    pointer.y = null;
  });

  hero.addEventListener('touchmove', (e) => {
    if (!e.touches[0]) return;
    const rect = hero.getBoundingClientRect();
    pointer.x = e.touches[0].clientX - rect.left;
    pointer.y = e.touches[0].clientY - rect.top;
  }, { passive: true });

  hero.addEventListener('touchend', () => {
    pointer.x = null;
    pointer.y = null;
  });

  const observer = new IntersectionObserver((entries) => {
    inView = entries[0]?.isIntersecting ?? true;
    if (inView) startLoop();
    else stopLoop();
  }, { threshold: 0.05 });
  observer.observe(hero);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  let canvasResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(canvasResizeTimer);
    canvasResizeTimer = setTimeout(resize, 200);
  });

  resize();
  if (reducedMotion) {
    drawFrame(false);
  } else {
    startLoop();
  }
}

/* =========================================================
   7. NAVBAR
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  const universeBtn = document.getElementById('universe-toggle');
  const viewBtns = document.querySelectorAll('#view-toggle, #view-toggle-mobile');

  if (!navbar) return;

  // Simple View button label sync
  function syncViewButtons() {
    const simple = isSimpleView();
    viewBtns.forEach((btn) => {
      btn.textContent = simple ? 'COMIC VIEW' : 'SIMPLE VIEW';
      btn.setAttribute('aria-pressed', simple ? 'true' : 'false');
    });
  }
  syncViewButtons();
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleView();
      syncViewButtons();
    });
  });

  // Universe button label sync
  function syncUniverseLabel() {
    if (!universeBtn) return;
    universeBtn.textContent = document.documentElement.dataset.universe === 'miles' ? '1610' : '616';
  }
  syncUniverseLabel();
  if (universeBtn) {
    universeBtn.addEventListener('click', () => {
      toggleUniverse();
      syncUniverseLabel();
    });
  }

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Mobile toggle
  if (toggle && links) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();

    function closeMenu(returnFocus = false) {
      if (!links.classList.contains('open')) return;
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.querySelectorAll('span').forEach((s) => { s.style.transform = ''; s.style.opacity = '1'; });
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', () => {
      const isOpen = !links.classList.contains('open');
      if (!isOpen) {
        closeMenu(true);
        return;
      }
      links.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';

      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';

      const items = links.querySelectorAll('li');
      if (!reducedMotion && !isSimpleView() && typeof gsap !== 'undefined') {
        gsap.fromTo(items,
          { y: -120, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'elastic.out(1, 0.6)', stagger: 0.08 }
        );
      }

      links.querySelector('a, button')?.focus();
    });

    links.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu(true);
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
  if (isSimpleView() || typeof gsap === 'undefined') return;
  const tl = gsap.timeline({ delay: 0.1 });

  tl.to(['.hero-tag', '#hero-line-1'], { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' })
    .fromTo('#hero-name', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.25')
    .to(['.typing-line', '#hero-desc', '.hero-buttons', '.hero-stats'], {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.3')
    .to('#scroll-indicator', { opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2');
}

/* =========================================================
   9. TYPING ANIMATION
   ========================================================= */
function initTyping() {
  const phrases = [
    'Student.',
    'Backend Dev.',
    'Hackathon Hero.',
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
  if (isSimpleView() || typeof gsap === 'undefined') {
    statNums.forEach((el) => { el.textContent = el.dataset.target; });
    return;
  }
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
   12. STORY SECTION — Comic Panels GSAP ScrollTrigger
   ========================================================= */
function initStorySection() {
  const panels = document.querySelectorAll('.story-panel');
  const grid = document.querySelector('.story-comic-grid');
  if (!panels.length || !grid) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  if (reducedMotion || typeof gsap === 'undefined') return;

  gsap.from(panels, {
    y: 60,
    rotate: -3,
    opacity: 0,
    duration: 0.6,
    ease: 'back.out(1.7)',
    stagger: 0.15,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: grid,
      start: 'top 85%',
      once: true,
    },
  });
}

/* =========================================================
   13. TIMELINE — Chapters Comic Strip + Web Thread
   ========================================================= */
function initTimeline() {
  const lineFill = document.getElementById('timeline-line-fill');
  const cards = document.querySelectorAll('.timeline-card');
  const container = document.querySelector('.timeline-container');
  if (!container) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  if (reducedMotion || typeof gsap === 'undefined') return;

  // Scrub web-thread draw (horizontal on desktop, vertical on <=1024px)
  if (lineFill) {
    const isVertical = window.innerWidth <= 1024;
    gsap.fromTo(lineFill,
      isVertical ? { scaleY: 0 } : { scaleX: 0 },
      {
        ...(isVertical ? { scaleY: 1 } : { scaleX: 1 }),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: 1,
        },
      }
    );
  }

  // Chapter panels pop in once
  if (cards.length) {
    gsap.from(cards, {
      y: 40,
      scale: 0.92,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      stagger: 0.15,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        once: true,
      },
    });
  }

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

/* =========================================================
   14. PROJECTS — Missions Grid + POW Burst
   ========================================================= */
function initProjects() {
  const grid = document.getElementById('projects-grid');
  const cards = document.querySelectorAll('.project-card');
  if (!grid || !cards.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  const canHover = window.matchMedia('(hover: hover)').matches;

  if (!reducedMotion && typeof gsap !== 'undefined') {
    gsap.from(cards, {
      y: 80,
      opacity: 0,
      rotate: -2,
      duration: 0.65,
      ease: 'back.out(1.7)',
      stagger: 0.15,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: grid,
        start: 'top 85%',
        once: true,
      },
    });

    if (canHover) {
      cards.forEach((card) => {
        const burst = card.querySelector('.card-burst');
        if (!burst) return;

        const showBurst = () => {
          gsap.fromTo(burst,
            { scale: 0, rotate: -20, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, ease: 'back.out(3)', duration: 0.35, overwrite: 'auto' }
          );
        };

        const hideBurst = () => {
          if (card.matches(':hover') || card.matches(':focus-within')) return;
          gsap.to(burst, { scale: 0, rotate: -20, opacity: 0, duration: 0.2, ease: 'power2.in', overwrite: 'auto' });
        };

        card.addEventListener('mouseenter', showBurst);
        card.addEventListener('mouseleave', hideBurst);
        card.addEventListener('focusin', showBurst);
        card.addEventListener('focusout', () => setTimeout(hideBurst, 0));
      });
    }
  }

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

/* =========================================================
   14.5 HACKATHONS — Battle Reports
   ========================================================= */
function initHackathons() {
  const cards = document.querySelectorAll('.hackathon-card');
  if (!cards.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  if (reducedMotion || typeof gsap === 'undefined') return;

  cards.forEach((card, i) => {
    gsap.from(card, {
      x: i % 2 === 0 ? -60 : 60,
      opacity: 0,
      duration: 0.65,
      ease: 'back.out(1.7)',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        once: true,
      },
    });
  });

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

/* =========================================================
   15. SKILLS — Hanging Badges + Velocity Swing
   ========================================================= */
function initSkills() {
  const hangs = document.querySelectorAll('.skill-hang');
  const section = document.getElementById('skills');
  if (!hangs.length || !section) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  const isTouch = 'ontouchstart' in window || window.matchMedia('(hover: none)').matches;
  if (reducedMotion || typeof gsap === 'undefined') return;

  gsap.from(hangs, {
    y: -80,
    opacity: 0,
    duration: 0.85,
    ease: 'elastic.out(1, 0.6)',
    stagger: 0.05,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      once: true,
    },
  });

  if (!isTouch && typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        const angle = Math.max(-8, Math.min(8, self.getVelocity() / 250));
        gsap.to(hangs, {
          rotation: angle,
          transformOrigin: 'top center',
          duration: 0.2,
          overwrite: 'auto',
          onComplete() {
            gsap.to(hangs, {
              rotation: 0,
              duration: 0.8,
              ease: 'elastic.out(1, 0.4)',
              overwrite: 'auto',
            });
          },
        });
      },
    });
  }

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

/* =========================================================
   16. SOCIAL CARDS (Allies + Web-Shoot Line)
   ========================================================= */
function initSocial() {
  const section = document.getElementById('social');
  const cards = document.querySelectorAll('.social-card');
  const line = document.getElementById('social-web-line');
  if (!section || !cards.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();
  const canHover = window.matchMedia('(hover: hover)').matches;

  if (!reducedMotion && typeof gsap !== 'undefined') {
    gsap.from(cards, {
      y: 60,
      opacity: 0,
      duration: 0.65,
      ease: 'back.out(1.7)',
      stagger: 0.12,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        once: true,
      },
    });

    if (canHover && line) {
      let activeIcon = null;

      function getCoords(iconEl, clientX, clientY) {
        const secRect = section.getBoundingClientRect();
        const iconRect = iconEl.getBoundingClientRect();
        return {
          x1: iconRect.left + iconRect.width / 2 - secRect.left,
          y1: iconRect.top + iconRect.height / 2 - secRect.top,
          x2: clientX - secRect.left,
          y2: clientY - secRect.top,
        };
      }

      cards.forEach((card) => {
        const icon = card.querySelector('.social-card-icon');
        if (!icon) return;

        card.addEventListener('mouseenter', (e) => {
          activeIcon = icon;
          const { x1, y1, x2, y2 } = getCoords(icon, e.clientX, e.clientY);
          const len = Math.max(1, Math.hypot(x2 - x1, y2 - y1));
          line.setAttribute('x1', x1);
          line.setAttribute('y1', y1);
          line.setAttribute('x2', x2);
          line.setAttribute('y2', y2);
          gsap.killTweensOf(line);
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
          gsap.to(line, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' });
        });

        card.addEventListener('mousemove', (e) => {
          if (activeIcon !== icon) return;
          const { x1, y1, x2, y2 } = getCoords(icon, e.clientX, e.clientY);
          const len = Math.max(1, Math.hypot(x2 - x1, y2 - y1));
          line.setAttribute('x1', x1);
          line.setAttribute('y1', y1);
          line.setAttribute('x2', x2);
          line.setAttribute('y2', y2);
          line.style.strokeDasharray = len;
        });

        card.addEventListener('mouseleave', () => {
          activeIcon = null;
          const len = parseFloat(line.style.strokeDasharray) || 100;
          gsap.to(line, {
            strokeDashoffset: len,
            opacity: 0,
            duration: 0.2,
            ease: 'power2.in',
          });
        });
      });
    }
  }

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

/* =========================================================
   17. FINAL SECTION (Send a Signal + THWIP!)
   ========================================================= */
function initFinalSection() {
  const form = document.getElementById('signal-form');
  const submitBtn = document.getElementById('signal-submit');
  const errorEl = document.getElementById('signal-error');
  const statusEl = document.getElementById('signal-status');
  const thwipWord = document.getElementById('thwip-word');
  const thwipFlash = document.getElementById('thwip-flash');

  if (!form || !submitBtn || !statusEl) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || isSimpleView();

  function playThwip() {
    if (reducedMotion || typeof gsap === 'undefined' || !thwipWord || !thwipFlash) return;
    gsap.timeline()
      .fromTo(thwipFlash, { opacity: 0 }, { opacity: 0.15, duration: 0.1, ease: 'power1.out' })
      .to(thwipFlash, { opacity: 0, duration: 0.25, ease: 'power1.in' })
      .fromTo(thwipWord, { scale: 0, opacity: 0, rotate: -10 }, { scale: 1, opacity: 1, rotate: -4, duration: 0.35, ease: 'back.out(3)' }, 0)
      .to(thwipWord, { opacity: 0, scale: 1.15, duration: 0.35, delay: 0.35, ease: 'power2.in' });
  }

  function showStatus(msg) {
    statusEl.textContent = msg;
    statusEl.hidden = false;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = '';
    statusEl.hidden = true;

    const name = form.elements.name?.value.trim() || '';
    const email = form.elements.email?.value.trim() || '';
    const message = form.elements.message?.value.trim() || '';

    if (!name) {
      if (errorEl) errorEl.textContent = 'Please enter your name.';
      form.elements.name?.focus();
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errorEl) errorEl.textContent = 'Please enter a valid email address.';
      form.elements.email?.focus();
      return;
    }
    if (!message) {
      if (errorEl) errorEl.textContent = 'Please enter a message.';
      form.elements.message?.focus();
      return;
    }

    if (FORM_ENDPOINT.includes('REPLACE_ME')) {
      showStatus('Form not connected yet.');
      return;
    }

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = 'SENDING...';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error('Request failed');

      form.reset();
      playThwip();
      showStatus('Signal received. Your friendly neighborhood dev will reply soon.');
    } catch (err) {
      showStatus('Signal lost. Please try again or use LinkedIn.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

/* =========================================================
   18. GENERAL SCROLL REVEAL
   ========================================================= */
function initReveal() {
  if (isSimpleView() || typeof gsap === 'undefined') return;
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
}

/* =========================================================
   19. 3D PARALLAX on Mouse Move (Hero)
   ========================================================= */
function initParallax() {
  const hero = document.getElementById('hero');
  const orbs = document.querySelectorAll('.mesh-orb');
  if (!hero || !orbs.length) return;

  hero.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    gsap.to(orbs, {
      x: (i) => dx * [20, -15, 10, -25][i] || 0,
      y: (i) => dy * [15, -20, 25, -10][i] || 0,
      duration: 2,
      ease: 'power2.out',
    });
  });
}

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
function initSectionGlow() {
  const sections = document.querySelectorAll('section');
  sections.forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 60%',
      onEnter: () => gsap.to(sec, { duration: 0 }),
    });
  });
}
