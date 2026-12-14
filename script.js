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
  if (!spider) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion || isSimpleView() || typeof gsap === 'undefined') return;

  const tingle = spider.querySelector('.cursor-tingle');
  const quickX = gsap.quickTo(spider, 'x', { duration: 0.2, ease: 'power3.out' });
  const quickY = gsap.quickTo(spider, 'y', { duration: 0.2, ease: 'power3.out' });

  document.addEventListener('mousemove', (e) => {
    if (document.hidden) return;
    quickX(e.clientX);
    quickY(e.clientY);
  });

  const interactives = document.querySelectorAll('a, button, input, textarea, label');
  interactives.forEach((el) => {
    const isTextInput = el.matches('input, textarea');
    el.addEventListener('mouseenter', () => {
      if (isTextInput) {
        spider.style.opacity = '0';
        return;
      }
      gsap.to(spider, { scale: 1.3, duration: 0.2, ease: 'back.out(2)' });
      if (tingle) gsap.to(tingle, { scale: 1.25, opacity: 1, duration: 0.2 });
    });
    el.addEventListener('mouseleave', () => {
      spider.style.opacity = '1';
      gsap.to(spider, { scale: 1, duration: 0.2 });
      if (tingle) gsap.to(tingle, { scale: 0.6, opacity: 0, duration: 0.2 });
    });
  });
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
   6. FULL-PAGE 3D WEB BACKGROUND (#web-bg)
   ========================================================= */
function initWebCanvas() {
  const canvas = document.getElementById('web-bg');
  if (!canvas || isSimpleView()) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.innerWidth <= 768;
  const FOV = 520;
  const MAX_DISP = 28;

  let width = 0;
  let height = 0;
  let docHeight = 0;
  let webs = [];
  let pointer = { x: null, y: null };
  let curRotX = 0;
  let curRotY = 0;
  let targetRotX = 0;
  let targetRotY = 0;
  let idleAngle = 0;
  let rafId = null;
  let scrollRafPending = false;

  function buildWeb(radials, rings, maxRadius, cx, pageY, baseZ, zTilt, scrollFactor, rotOffset, alphaScale, dewCount) {
    const verts = [];
    for (let r = 0; r < radials; r++) {
      const angle = rotOffset + (r * Math.PI * 2) / radials;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const ringList = [];
      for (let k = 0; k < rings; k++) {
        const t = (k + 1) / rings;
        const rad = maxRadius * t;
        ringList.push({
          rx: cosA * rad,
          ry: sinA * rad,
          rz: baseZ + (t * 2 - 1) * zTilt,
          dx: 0, dy: 0, dz: 0,
          vx: 0, vy: 0, vz: 0,
          px: 0, py: 0, pz: 0,
          scale: 1,
          nearMouse: false,
        });
      }
      verts.push(ringList);
    }

    const dewdrops = [];
    for (let i = 0; i < dewCount; i++) {
      dewdrops.push({
        r: Math.floor(Math.random() * radials),
        k: Math.min(rings - 1, Math.floor(2 + Math.random() * (rings - 2))),
        radius: 1.5 + Math.random(),
      });
    }

    return {
      radials,
      rings,
      cx,
      pageY,
      boundR: maxRadius * 1.15,
      scrollFactor,
      alphaScale,
      hub: { rx: 0, ry: 0, rz: baseZ - zTilt, px: cx, py: pageY, pz: baseZ - zTilt, scale: 1 },
      verts,
      dewdrops,
    };
  }

  function createWebs() {
    const mobile = isMobile();
    const radials = mobile ? 10 : 14;
    const rings = mobile ? 7 : 10;
    const step = mobile ? 850 : 700;
    const minR = mobile ? 180 : 260;
    const maxR = mobile ? 300 : 520;
    docHeight = Math.max(document.documentElement.scrollHeight, window.innerHeight);

    const list = [];
    const count = Math.max(2, Math.ceil(docHeight / step));

    for (let i = 0; i < count; i++) {
      const isLeft = i % 2 === 0;
      const depthT = (i % 3) / 2; // 0 = near, 0.5 = mid, 1 = far
      const scrollFactor = 1 - depthT * 0.45; // 1.0 (near) down to 0.55 (far)
      const radius = maxR - depthT * (maxR - minR);
      const baseZ = 10 + depthT * 130;
      const zTilt = 55 - depthT * 20;
      const alphaScale = 1 - depthT * 0.45; // Subtle: 0.55 to 1.0
      const edgeOffset = width * (0.04 + ((i * 7) % 10) * 0.008);
      const cx = isLeft ? edgeOffset : width - edgeOffset;
      const pageY = i * step + (i === 0 ? 180 : 260);
      const rotOffset = (i * 0.47) % (Math.PI * 2);
      const dewCount = mobile ? 0 : 6;

      list.push(buildWeb(radials, rings, radius, cx, pageY, baseZ, zTilt, scrollFactor, rotOffset, alphaScale, dewCount));
    }

    webs = list;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createWebs();
    if (reducedMotion) drawFrame(false);
    else startLoop();
  }

  function getColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      primary: styles.getPropertyValue('--primary').trim() || '#e62429',
      text: styles.getPropertyValue('--text').trim() || '#f1f5f9',
    };
  }

  function projectPoint(rx, ry, rz, cx, cy, cosX, sinX, cosY, sinY, out) {
    const x1 = rx * cosY - rz * sinY;
    const z1 = rx * sinY + rz * cosY;
    const y2 = ry * cosX - z1 * sinX;
    const z2 = ry * sinX + z1 * cosX;
    const denom = Math.max(60, FOV + z2);
    const scale = FOV / denom;
    out.px = cx + x1 * scale;
    out.py = cy + y2 * scale;
    out.pz = z2;
    out.scale = scale;
  }

  function centerFadeFactor(x) {
    // Attenuate webs overlapping the center 50% of viewport width
    if (width <= 0) return 1;
    const norm = Math.abs(x - width * 0.5) / (width * 0.25);
    return norm < 1 ? 0.3 + 0.7 * norm : 1;
  }

  function updateAndDrawWeb(web, screenY, step, cosX, sinX, cosY, sinY, colors) {
    projectPoint(web.hub.rx, web.hub.ry, web.hub.rz, web.cx, screenY, cosX, sinX, cosY, sinY, web.hub);

    const hasPointer = pointer.x !== null && pointer.y !== null;

    for (let r = 0; r < web.radials; r++) {
      const ringList = web.verts[r];
      for (let k = 0; k < web.rings; k++) {
        const v = ringList[k];
        if (step) {
          v.vx = (v.vx - v.dx * 0.08) * 0.88;
          v.vy = (v.vy - v.dy * 0.08) * 0.88;
          v.vz = (v.vz - v.dz * 0.08) * 0.88;
          v.dx = Math.max(-MAX_DISP, Math.min(MAX_DISP, v.dx + v.vx));
          v.dy = Math.max(-MAX_DISP, Math.min(MAX_DISP, v.dy + v.vy));
          v.dz = Math.max(-45, Math.min(45, v.dz + v.vz));
        }

        projectPoint(
          v.rx + v.dx,
          v.ry + v.dy,
          v.rz + v.dz,
          web.cx,
          screenY,
          cosX, sinX, cosY, sinY,
          v
        );

        v.nearMouse = false;
        if (step && hasPointer) {
          const pdx = v.px - pointer.x;
          const pdy = v.py - pointer.y;
          const dist = Math.hypot(pdx, pdy);
          if (dist < 140) {
            v.nearMouse = true;
            const force = (1 - dist / 140) * 1.4;
            const inv = dist > 1 ? 1 / dist : 0;
            v.vx += pdx * inv * force;
            v.vy += pdy * inv * force;
            v.vz += force * 2.2;
          }
        }
      }
    }

    // Draw radial threads
    for (let r = 0; r < web.radials; r++) {
      const ringList = web.verts[r];
      let prev = web.hub;
      for (let k = 0; k < web.rings; k++) {
        const curr = ringList[k];
        const depth = Math.max(0.25, Math.min(1.2, curr.scale));
        const fade = centerFadeFactor((prev.px + curr.px) * 0.5);
        ctx.strokeStyle = curr.nearMouse ? colors.primary : colors.text;
        ctx.globalAlpha = (curr.nearMouse ? 0.55 : 0.24 * depth) * fade * web.alphaScale;
        ctx.lineWidth = curr.nearMouse ? 1.4 : 0.85 * depth;
        ctx.beginPath();
        ctx.moveTo(prev.px, prev.py);
        ctx.lineTo(curr.px, curr.py);
        ctx.stroke();
        prev = curr;
      }
    }

    // Draw sagging ring curves
    for (let k = 0; k < web.rings; k++) {
      for (let r = 0; r < web.radials; r++) {
        const v1 = web.verts[r][k];
        const v2 = web.verts[(r + 1) % web.radials][k];
        const midX = (v1.px + v2.px) * 0.5;
        const midY = (v1.py + v2.py) * 0.5;
        const ctrlX = midX + (web.hub.px - midX) * 0.08;
        const ctrlY = midY + (web.hub.py - midY) * 0.08;
        const depth = Math.max(0.25, Math.min(1.2, (v1.scale + v2.scale) * 0.5));
        const fade = centerFadeFactor(midX);
        const hi = v1.nearMouse || v2.nearMouse;

        ctx.strokeStyle = hi ? colors.primary : colors.text;
        ctx.globalAlpha = (hi ? 0.5 : 0.2 * depth) * fade * web.alphaScale;
        ctx.lineWidth = hi ? 1.3 : 0.75 * depth;
        ctx.beginPath();
        ctx.moveTo(v1.px, v1.py);
        ctx.quadraticCurveTo(ctrlX, ctrlY, v2.px, v2.py);
        ctx.stroke();
      }
    }

    // Draw dewdrops (desktop only)
    if (web.dewdrops.length) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 6;
      for (let i = 0; i < web.dewdrops.length; i++) {
        const d = web.dewdrops[i];
        const v = web.verts[d.r][d.k];
        ctx.globalAlpha = 0.6 * centerFadeFactor(v.px) * web.alphaScale;
        ctx.beginPath();
        ctx.arc(v.px, v.py, d.radius * Math.max(0.7, v.scale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawFrame(step = true) {
    ctx.clearRect(0, 0, width, height);
    if (step) {
      idleAngle += 0.0004;
      curRotX += (targetRotX - curRotX) * 0.05;
      curRotY += (targetRotY - curRotY) * 0.05;
    }

    const scrollY = window.scrollY;
    const maxDrawn = isMobile() ? 3 : 6;
    const colors = getColors();
    let drawn = 0;

    ctx.save();
    for (let i = 0; i < webs.length; i++) {
      if (drawn >= maxDrawn) break;
      const web = webs[i];
      const screenY = web.pageY - scrollY * web.scrollFactor;
      if (screenY + web.boundR < -40 || screenY - web.boundR > height + 40) continue;

      const rx = curRotX * web.scrollFactor;
      const ry = curRotY * web.scrollFactor + idleAngle;
      updateAndDrawWeb(
        web,
        screenY,
        step,
        Math.cos(rx),
        Math.sin(rx),
        Math.cos(ry),
        Math.sin(ry),
        colors
      );
      drawn++;
    }
    ctx.restore();
    return drawn;
  }

  function loop() {
    if (document.hidden || reducedMotion || isSimpleView()) {
      rafId = null;
      return;
    }
    const drawn = drawFrame(true);
    if (drawn === 0) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!rafId && !document.hidden && !reducedMotion && !isSimpleView()) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function updatePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    const nx = width > 0 ? (clientX / width) * 2 - 1 : 0;
    const ny = height > 0 ? (clientY / height) * 2 - 1 : 0;
    targetRotY = Math.max(-0.35, Math.min(0.35, nx * 0.35));
    targetRotX = Math.max(-0.35, Math.min(0.35, -ny * 0.35));
  }

  window.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  window.addEventListener('mouseleave', () => {
    pointer.x = null;
    pointer.y = null;
    targetRotX = 0;
    targetRotY = 0;
  });

  window.addEventListener('touchmove', (e) => {
    if (!e.touches[0]) return;
    updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    pointer.x = null;
    pointer.y = null;
    targetRotX = 0;
    targetRotY = 0;
  });

  window.addEventListener('scroll', () => {
    if (reducedMotion) {
      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(() => {
          scrollRafPending = false;
          drawFrame(false);
        });
      }
    } else {
      startLoop();
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else if (!reducedMotion) startLoop();
  });

  let canvasResizeTimer;
  function scheduleRebuild() {
    clearTimeout(canvasResizeTimer);
    canvasResizeTimer = setTimeout(resize, 200);
  }
  window.addEventListener('resize', scheduleRebuild);

  if (typeof ResizeObserver !== 'undefined') {
    const bodyObserver = new ResizeObserver(() => {
      if (Math.abs(document.documentElement.scrollHeight - docHeight) > 40) {
        scheduleRebuild();
      }
    });
    bodyObserver.observe(document.body);
  }

  window.addEventListener('load', scheduleRebuild);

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
