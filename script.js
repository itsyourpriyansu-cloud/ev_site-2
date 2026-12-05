const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Light smooth wheel scrolling (touch stays native); skipped under reduced motion or if the CDN fails
const lenis = !reduceMotion && window.Lenis ? new Lenis({ lerp: 0.13 }) : null;
if (lenis) {
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // in-page links glide with Lenis; focus still moves to the target for keyboard users
  document.addEventListener('click', e => {
    // same-page links only (#x, or /solutions/#x while on /solutions/); other pages load normally
    const a = e.target.closest('a[href*="#"]:not([data-quote])'), t = a && a.pathname === location.pathname && a.hash.length > 1 && document.querySelector(a.hash);
    if (!t) return;
    e.preventDefault();
 
    lenis.scrollTo(t, { offset: -parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) });
    history.pushState(null, '', a.hash);
    if (!t.matches('a, button, input, select, textarea, [tabindex]')) t.tabIndex = -1;
    t.focus({ preventScroll: true });
  });
}

// Preloader: slow, smooth typing -> EV toggle switch -> pill engulfs text -> full-height color-shift zoom reveal
const curtain = document.getElementById('curtain');
if (!curtain || reduceMotion) {
  curtain?.classList.add('done');
  document.body.classList.add('ready');
} else {
  document.body.classList.add('curtain-lock');
  lenis?.stop();
  const caret = document.getElementById('cCaret');
  const pillFill = document.getElementById('cPillFill');
  const gradStops = [...curtain.querySelectorAll('#c-evg stop')];
  const caretStops = [252, 514, 762, 838, 1040, 1300, 1566]; // right edge offsets (relative to x=124) for e-n-v-i-z-o-n
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    curtain.classList.add('done');
    document.body.classList.remove('curtain-lock');
    lenis?.start();
    document.body.classList.add('ready');
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpRgb = (c0, c1, t) => `rgb(${Math.round(lerp(c0[0], c1[0], t))} ${Math.round(lerp(c0[1], c1[1], t))} ${Math.round(lerp(c0[2], c1[2], t))})`;
  const easeInOutQuart = p => (p < .5 ? 8 * p * p * p * p : 1 - Math.pow(-2 * p + 2, 4) / 2);
  const tweenRect = (from, to, dur, onStep) => {
    if (!pillFill) return;
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = easeInOutQuart(p);
      pillFill.setAttribute('x', lerp(from.x, to.x, e).toFixed(1));
      pillFill.setAttribute('y', lerp(from.y, to.y, e).toFixed(1));
      pillFill.setAttribute('width', lerp(from.w, to.w, e).toFixed(1));
      pillFill.setAttribute('height', lerp(from.h, to.h, e).toFixed(1));
      pillFill.setAttribute('rx', lerp(from.rx, to.rx, e).toFixed(1));
      onStep?.(e);
      if (p < 1 && !finished) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  // Compute SVG-unit bounds that guarantee 100% full viewport width + height on any screen aspect ratio
  const fullScreenRect = () => {
    const svg = curtain.querySelector('.curtain-logo');
    const r = svg ? svg.getBoundingClientRect() : { width: 380 };
    const unitPerPx = 2224 / Math.max(r.width, 1);
    const fullW = Math.ceil(innerWidth * unitPerPx) + 400;
    const fullH = Math.ceil(innerHeight * unitPerPx) + 400;
    return { x: 1234 - fullW / 2, y: 337 - fullH / 2, w: fullW, h: fullH, rx: 0 };
  };
  const cBrand = [[0, 166, 80], [22, 177, 76], [113, 191, 69]];   // #00A650 -> #16B14C -> #71BF45
  const cDeep  = [[5, 46, 28],  [10, 38, 26],  [14, 28, 24]];    // #052E1C -> #0A261A -> #0E1C18
  requestAnimationFrame(() => {
    curtain.classList.add('is-type');
    caretStops.forEach((dx, i) => setTimeout(() => {
      if (caret) caret.style.transform = `translateX(${dx}px)`;
    }, i * 95 + 25));
    setTimeout(() => curtain.classList.add('is-toggle'), 860);
    setTimeout(() => {
      curtain.classList.add('is-engulf');
      tweenRect(
        { x: 1720, y: 171, w: 624, h: 320, rx: 160 },
        { x: 124,  y: 146, w: 2220, h: 370, rx: 185 },
        680
      );
    }, 1880);
    setTimeout(() => {
      curtain.classList.add('is-zoom');
      tweenRect(
        { x: 124, y: 146, w: 2220, h: 370, rx: 185 },
        fullScreenRect(),
        860,
        e => gradStops.forEach((s, i) => s.setAttribute('stop-color', lerpRgb(cBrand[i], cDeep[i], e)))
      );
    }, 2600);
    setTimeout(() => {
      curtain.classList.add('is-fade');
      document.body.classList.add('ready');
    }, 3120);
    setTimeout(finish, 3720);
  });
  setTimeout(finish, 4600); // hard failsafe so curtain never blocks the page
}

// Header: shadow on scroll, mobile menu (the nav dropdowns open on hover/focus in CSS)
const header = document.getElementById('header'), subnav = document.querySelector('.subnav');
const burger = document.getElementById('burger'), mobileMenu = document.getElementById('mobileMenu');
const setMenu = open => { burger.setAttribute('aria-expanded', open); mobileMenu.classList.toggle('open', open); header.classList.toggle('menu-open', open); };
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
mobileMenu.querySelectorAll('a, button').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Background videos hold still for visitors who ask for reduced motion
if (reduceMotion) document.querySelectorAll('video').forEach(v => v.pause());

// Layers: pinned scroll progress 0..1 opens the stack and steps through the five layers
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const stepOf = (p, n) => Math.min(n - 1, Math.floor(p * n));
console.assert(stepOf(0, 5) === 0 && stepOf(0.5, 5) === 2 && stepOf(1, 5) === 4, 'stepOf');

// Layer stack geometry, same constants as envizon_ev/js/layers.js (MID, gaps, lift)
const MID = 280, GAP_CLOSED = 18, GAP_OPEN = 88, LIFT = 8;
function layoutStack(el, cur, spread) {
  const plates = el.querySelectorAll('.ev-plate'), half = (plates.length - 1) / 2;
  const gap = GAP_CLOSED + (GAP_OPEN - GAP_CLOSED) * spread;
  // plates sit in reverse DOM order: the last one (layer 1) is on top, so the stack reads top-down like the rail
  plates.forEach((pl, k) => {
    const on = plates.length - 1 - k === cur;
    pl.style.transform = `translateY(${MID + (half - k) * gap - (on ? LIFT * spread : 0)}px)`;
    pl.classList.toggle('is-active', on);
  });
  const spine = el.querySelector('.ev-spine');
  spine.setAttribute('y1', MID - half * gap);
  spine.setAttribute('y2', MID + half * gap);
  el.querySelector('.ev-stack').style.setProperty('--glyph', Math.max(0, (spread - 0.35) / 0.65).toFixed(3));
}

const sections = [...document.querySelectorAll('.scrolly')].map(el => ({ el, n: +el.dataset.steps, step: -1 }));

function measure(el) {
  const r = el.getBoundingClientRect(), vh = innerHeight, travel = r.height - vh;
  const pinned = r.height - el.firstElementChild.offsetHeight > 50; // sticky child shorter than section = pinned layout
  // pinned: progress across the sticky travel; stacked (small screens): progress while passing through view
  return { pinned, p: clamp(pinned ? -r.top / travel : (vh * 0.6 - r.top) / r.height, 0, 1) };
}

function setStep(s, step) {
  s.step = step;
  s.el.querySelectorAll('[data-item]').forEach(it => {
    const k = +it.dataset.item;
    it.classList.toggle('is-active', k === step);
    it.classList.toggle('is-done', k < step);
  });
  s.el.querySelectorAll('[data-go]').forEach(b => { const k = step + +b.dataset.go; b.disabled = k < 0 || k >= s.n; });
  s.onStep?.(step);
}

const whyCards = [...document.querySelectorAll('.why-card')], stacks = matchMedia('(min-width: 48rem)');
let lastY = scrollY;
function update() {
  header.classList.toggle('scrolled', scrollY > 40);
  if (subnav) header.classList.toggle('over-subnav', subnav.getBoundingClientRect().top < 73); // menu pinned at 0 or 72 px
  // hide while scrolling down, back on any scroll up; stays put near the top, with a menu open or with keyboard focus inside
  const dy = scrollY - lastY;
  if (Math.abs(dy) > 6) {
    header.classList.toggle('is-hidden', dy > 0 && scrollY > 120 && !header.classList.contains('menu-open') && !header.contains(document.activeElement) && !header.querySelector('.nav-item:hover'));
    lastY = scrollY;
  }
  for (const s of sections) {
    const r = s.el.getBoundingClientRect();
    if (r.bottom < -innerHeight || r.top > innerHeight * 2) continue; // off screen
    const { pinned, p } = measure(s.el);
    // pinned: first 25% opens the stack, then each slice activates a layer
    const spread = pinned ? Math.min(1, p / 0.25) : 1;
    const step = pinned ? clamp(Math.floor(((p - 0.2) / 0.7) * s.n), 0, s.n - 1) : s.held ?? stepOf(p, s.n); // stacked: the card in view
    if ('layers' in s.el.dataset) layoutStack(s.el, step, spread);
    if (step !== s.step || pinned !== s.pinned) { s.pinned = pinned; setStep(s, step); }
    s.el.style.setProperty('--p', p.toFixed(3)); // rail progress line
    s.onProgress?.(p, pinned);
  }
  // Why cards stack (sticky) from 48rem: the covered card dims to 20% while the next one slides from 60% of the viewport to the top
  whyCards.forEach((card, i) => {
    const next = whyCards[i + 1];
    if (!next) return;
    const t = next.getBoundingClientRect().top;
    card.style.setProperty('--dim', stacks.matches && !reduceMotion ? (clamp(1 - t / (innerHeight * 0.6), 0, 1) * 0.8).toFixed(3) : 0);
  });
}
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { update(); ticking = false; }); } }, { passive: true });
addEventListener('resize', update);
update();

// Rail rows jump the pinned scroll to the middle of that layer's slice (inverse of the step mapping in update)
const pOfStep = (k, n) => 0.2 + ((k + 0.5) / n) * 0.7;
console.assert(sections.length === 0 || [0, 2, 4].every(k => Math.floor(((pOfStep(k, 5) - 0.2) / 0.7) * 5) === k), 'pOfStep');
const jumpTo = (s, k) => {
  const top = s.el.getBoundingClientRect().top + scrollY + pOfStep(k, s.n) * (s.el.offsetHeight - innerHeight);
  lenis ? lenis.scrollTo(top) : scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
};
// Stacked layouts (no pinning): chapter and layer cards swipe sideways (style.css). The card in view is the section's
// step, so the layer stack lights the matching plate, and the [data-go] arrows step the carousel instead of the page.
for (const s of sections) {
  const track = s.el.querySelector('.tour-card, .layers-detail');
  if (!track) continue;
  if (!s.el.querySelector('[data-go]')) { // the tours have no arrows of their own
    const arrow = (d, label, path) => `<button type="button" class="nav-arrow" data-go="${d}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;
    track.insertAdjacentHTML('afterend', `<div class="card-nav">${arrow(-1, 'Previous chapter', 'M15 6l-6 6 6 6')}${arrow(1, 'Next chapter', 'M9 6l6 6-6 6')}</div>`);
  }
  const cards = track.children, last = cards.length - 1;
  const stride = () => cards[1].offsetLeft - cards[0].offsetLeft; // card + gap
  // the last card may never reach the left edge, so the end of the scroll counts as the last card
  const index = () => track.scrollLeft >= track.scrollWidth - track.clientWidth - 4 ? last : clamp(Math.round(track.scrollLeft / stride()), 0, last);
  s.held = 0;
  s.go = d => track.scrollTo({ left: clamp(s.held + d, 0, last) * stride(), behavior: reduceMotion ? 'auto' : 'smooth' });
  track.addEventListener('scroll', () => { const i = index(); if (i !== s.held) { s.held = i; update(); } }, { passive: true });
}
for (const s of sections) {
  s.el.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => jumpTo(s, +b.closest('[data-item]').dataset.item)));
  s.el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => (!s.pinned && s.go ? s.go(+b.dataset.go) : jumpTo(s, clamp(s.step + +b.dataset.go, 0, s.n - 1)))));
}

// Charger tour: each chapter moves the 3D camera to the part in focus
const MODEL = '/assets/3d/neo.glb'; // built by tools/build-neo-glb.py
const tour = sections.find(s => s.el.id === 'inside');
if (tour) {
  const stage = tour.el.querySelector('.tour-stage'), mv = stage.querySelector('model-viewer'), count = tour.el.querySelector('.tour-count b');
  tour.onStep = k => {
    // stacked (phones/tablets): every card is on screen at once, so hold one framed full view instead of zooming per chapter
    const [orbit, target, fov] = tour.pinned === false ? ['24deg 78deg auto', 'auto', 'auto'] : tour.el.querySelector(`.tour-card [data-item="${k}"]`).dataset.cam.split('|');
    mv.setAttribute('camera-orbit', orbit); // attributes, so they apply before and after model-viewer upgrades
    mv.setAttribute('camera-target', target);
    mv.setAttribute('field-of-view', fov);
    count.textContent = String(k + 1).padStart(2, '0');
  };
  tour.onStep(Math.max(0, tour.step));
  // the library and the model load in idle time after the page, so the hero and its LCP image go first;
  // a spinner holds the stage until the model lands, and a failure just leaves the stage empty (the card carries the content)
  stage.classList.add('wait-3d');
  const done = () => stage.classList.remove('wait-3d');
  mv.addEventListener('load', () => { stage.classList.add('is-3d'); done(); });
  mv.addEventListener('error', done);
  const start = () => { mv.setAttribute('src', MODEL); import('/assets/vendor/model-viewer.min.js').catch(done); }; // @google/model-viewer 3.5.0 (npm dist), served from this site
  addEventListener('load', () => window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200), { once: true });
}

// Exploded charger tour (/chargers/): the assembled charger turns to X-ray, then flies apart (scroll 0-0.19, before chapter 1);
// each chapter then frames and lights up its own parts. Part images and boxes: tools/build-explore.py
const xtour = sections.find(s => s.el.id === 'explode');
if (xtour) {
  const tour = xtour;
  const el = tour.el, stage = el.querySelector('.tour-stage'), canvas = stage.querySelector('.tour-canvas'), whole = canvas.querySelector('.tour-whole');
  const card = el.querySelector('.tour-card'), rail = el.querySelector('.tour-rail'), title = el.querySelector('.tour-title'), count = el.querySelector('.tour-count b');
  const parts = [...canvas.querySelectorAll('.tour-part')];
  const byName = Object.fromEntries(parts.map(p => [p.dataset.part, p]));
  // each part's box as canvas fractions, read back from its inline --x/--y/--w/--h
  const box = p => ['--x', '--y', '--w', '--h'].map(v => parseFloat(p.style.getPropertyValue(v)) / 100);
  const union = list => {
    const bs = list.map(box), x0 = Math.min(...bs.map(b => b[0])), y0 = Math.min(...bs.map(b => b[1]));
    return [x0, y0, Math.max(...bs.map(b => b[0] + b[2])) - x0, Math.max(...bs.map(b => b[1] + b[3])) - y0];
  };
  const ALL = union(parts);
  // fly-apart start: every part sits on the charger's centre (canvas middle, where assembled.webp stands)
  parts.forEach(p => {
    const [x, y, w, h] = box(p);
    p.style.setProperty('--fx', ((0.5 - x - w / 2) * 100).toFixed(2)); // in cqw: % of canvas width
    p.style.setProperty('--fy', ((0.5 - y - h / 2) * 50).toFixed(2)); // canvas is 2:1, so height % = half a cqw
  });
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  const ramp = (p, a, b) => clamp((p - a) / (b - a), 0, 1);

  // frame: fit a canvas box into the part of the stage not covered by the title, card or rail
  let framed = '';
  function frame(b, key) {
    if (key === framed) return;
    framed = key;
    const sr = stage.getBoundingClientRect(), W0 = canvas.offsetWidth, H0 = canvas.offsetHeight;
    const l = Math.max(0, card.getBoundingClientRect().right + 56 - sr.left), r = Math.min(sr.width, rail.getBoundingClientRect().left - 56 - sr.left); // 56: room for labels
    const t = Math.max(0, title.getBoundingClientRect().bottom + 24 - sr.top), btm = sr.height - 24;
    const [x, y, w, h] = b, vw = Math.max(120, r - l), vh = Math.max(120, btm - t);
    const s = Math.min(vw / (w * W0), vh / (h * H0), 2.4) * 0.9;
    const tx = l + (vw - w * W0 * s) / 2 - x * W0 * s, ty = t + (vh - h * H0 * s) / 2 - y * H0 * s;
    canvas.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
    canvas.style.setProperty('--zs', s.toFixed(4)); // labels counter-scale to stay one size
  }

  let intro = true;
  function light(k) {
    const on = intro ? [] : el.querySelector(`.tour-card [data-item="${k}"]`).dataset.parts.split(' ');
    parts.forEach(p => {
      const i = on.indexOf(p.dataset.part);
      p.classList.toggle('is-on', i >= 0);
      p.style.setProperty('--d', Math.max(0, i));
    });
    canvas.classList.toggle('has-focus', on.length > 0);
    if (!intro) frame(on.length ? union(on.map(n => byName[n])) : ALL, 'ch' + k); // the intro frames itself, per scroll frame
  }

  tour.onStep = k => {
    count.textContent = String(k + 1).padStart(2, '0');
    light(k);
  };
  tour.onProgress = (p, pinned) => {
    // stacked layouts hide the canvas and show a still, so only the pinned layout animates
    const q = pinned && !reduceMotion ? p : 1;
    const x = ramp(q, 0.04, 0.09), f = ramp(q, 0.09, 0.19);
    canvas.style.setProperty('--whole', (1 - ramp(f, 0, 0.6)).toFixed(3));
    canvas.style.setProperty('--xray', (x * (1 - ramp(f, 0, 0.6))).toFixed(3));
    canvas.style.setProperty('--fly', (1 - ease(f)).toFixed(4));
    canvas.style.setProperty('--parts', ramp(f, 0, 0.35).toFixed(3));
    const nowIntro = q < 0.2;
    canvas.classList.toggle('is-scrub', nowIntro); // no transform easing while scroll drives the zoom
    if (nowIntro && canvas.offsetWidth) {
      // zoom out from the whole charger to the full exploded view as the parts fly out
      const W0 = canvas.offsetWidth, H0 = canvas.offsetHeight, e = ease(f);
      const wb = [whole.offsetLeft / W0, whole.offsetTop / H0, whole.offsetWidth / W0, whole.offsetHeight / H0];
      frame(wb.map((v, i) => v + (ALL[i] - v) * e), 'i' + e.toFixed(3));
    }
    if (nowIntro !== intro) { intro = nowIntro; light(Math.max(0, tour.step)); }
  };
  addEventListener('resize', () => { framed = ''; light(Math.max(0, tour.step)); tour.onProgress(measure(el).p, measure(el).pinned); });
  tour.onProgress(measure(el).p, measure(el).pinned);
  tour.onStep(Math.max(0, tour.step));

  // pointer: parts drift with the mouse (nearer parts more) and lift when hovered; fine pointers only
  if (!reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    // 1/8-scale alpha masks, so hover follows the part's outline, not its box
    const masks = new Map();
    parts.forEach(p => {
      const img = p.querySelector('img');
      const build = () => {
        const c = document.createElement('canvas'), w = (c.width = Math.max(1, img.naturalWidth >> 3)), h = (c.height = Math.max(1, img.naturalHeight >> 3));
        const g = c.getContext('2d', { willReadFrequently: true });
        g.drawImage(img, 0, 0, w, h);
        masks.set(p, { w, h, a: g.getImageData(0, 0, w, h).data });
      };
      img.complete && img.naturalWidth ? build() : img.addEventListener('load', build, { once: true });
    });
    const hit = (fx, fy) => parts.findLast(p => {
      const [x, y, w, h] = box(p), m = masks.get(p);
      if (!m || fx < x || fx > x + w || fy < y || fy > y + h) return false;
      return m.a[(Math.floor(((fy - y) / h) * m.h) * m.w + Math.floor(((fx - x) / w) * m.w)) * 4 + 3] > 40;
    });
    let raf = 0, ev = null, hovered = null;
    stage.addEventListener('pointermove', e => {
      ev = e;
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        const sr = stage.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
        canvas.style.setProperty('--mx', (((ev.clientX - sr.left) / sr.width) * 2 - 1).toFixed(3));
        canvas.style.setProperty('--my', (((ev.clientY - sr.top) / sr.height) * 2 - 1).toFixed(3));
        const h = intro ? null : hit((ev.clientX - cr.left) / cr.width, (ev.clientY - cr.top) / cr.height) || null;
        if (h !== hovered) { hovered?.classList.remove('is-hover'); h?.classList.add('is-hover'); hovered = h; }
      });
    });
    stage.addEventListener('pointerleave', () => {
      hovered?.classList.remove('is-hover'); hovered = null;
      canvas.style.setProperty('--mx', 0); canvas.style.setProperty('--my', 0);
    });
  }
}

// Roving-focus tablists (feature tabs, charger picker): arrow keys move and select
function tablist(tabs, select, keys) {
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', e => {
      const d = keys[e.key];
      if (!d) return;
      e.preventDefault();
      const n = (i + d + tabs.length) % tabs.length;
      tabs[n].focus();
      select(n);
    });
  });
}

// Charger picker
const pickTabs = [...document.querySelectorAll('.picker-list [role="tab"]')];
const pick = k => pickTabs.forEach((t, i) => {
  t.setAttribute('aria-selected', i === k);
  t.tabIndex = i === k ? 0 : -1;
  document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-active', i === k);
});
tablist(pickTabs, pick, { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 });
const fromHash = pickTabs.findIndex(t => '#' + t.getAttribute('aria-controls') === location.hash);
pick(Math.max(0, fromHash));

// Reveal on enter (Why cards draw their divider rules on the same trigger)
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.addEventListener('transitionend', () => { e.target.style.transitionDelay = ''; }, { once: true }); // so later hovers aren't delayed
  io.unobserve(e.target);
}), { threshold: 0.15 });
// spec sheet: mark the group being read in the index, and keep that pill in view on the stacked strip
const sheetNav = document.querySelector('.sheet-side ol');
if (sheetNav) {
  const links = [...sheetNav.querySelectorAll('a')], groups = links.map(l => document.querySelector(l.hash));
  let cur = -1;
  const spy = () => {
    const line = innerHeight * 0.4;
    let i = 0;
    groups.forEach((g, n) => { if (g.getBoundingClientRect().top <= line) i = n; });
    if (i === cur) return;
    cur = i;
    links.forEach((l, n) => l.classList.toggle('is-on', n === i));
    links[i].setAttribute('aria-current', 'true');
    links.forEach((l, n) => n !== i && l.removeAttribute('aria-current'));
    if (sheetNav.scrollWidth > sheetNav.clientWidth) { const li = links[i].parentElement; sheetNav.scrollTo({ left: li.offsetLeft - (sheetNav.clientWidth - li.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' }); }
  };
  addEventListener('scroll', spy, { passive: true }); // six rect reads: cheap enough to run on every event
  spy();
}

// product anatomy: a pin and its list item select each other on hover, focus or tap
for (const a of document.querySelectorAll('.anat')) {
  const els = [...a.querySelectorAll('[data-anat]')];
  const on = i => els.forEach(el => el.classList.toggle('is-on', el.dataset.anat === i));
  for (const el of els) {
    const i = el.dataset.anat;
    el.addEventListener('pointerenter', () => on(i));
    el.addEventListener('focusin', () => on(i));
    el.addEventListener('click', () => {
      on(i);
      if (!el.closest('.anat-pins')) return;
      const item = a.querySelector(`.anat-list [data-anat="${i}"]`), r = item.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight) lenis ? lenis.scrollTo(item, { offset: -innerHeight / 3 }) : item.scrollIntoView({ block: 'center' }); // stacked layout: the list sits below the image
    });
  }
  on(els[0]?.dataset.anat);
}
document.querySelectorAll('.block .head-row, .sol-row, .picker, .why-intro, .step, .faq-intro, .faq-item, .faq-panel, .partners-in, .card, .pcard, .seg, .row, .stage, .feat, .spec-group, .flow li, .callout, .anat-list li, .figs > div, .prot-list li, .app, .rng, .lu-ladder').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 4) * 70 + 'ms';
  io.observe(el);
});
whyCards.forEach(c => io.observe(c));

// Sub-nav scroll-spy: the link for the section crossing the middle band of the viewport gets aria-current
const spyLinks = [...document.querySelectorAll('.subnav a[href^="#"]')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const a = spyLinks.find(l => l.hash === '#' + e.target.id);
  spyLinks.forEach(l => l.removeAttribute('aria-current'));
  if (!a) return; // back at the hero: nothing current
  a.setAttribute('aria-current', 'true');
  a.parentElement.parentElement.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
}), { rootMargin: '-45% 0px -50% 0px' });
spyLinks.forEach(l => { const t = document.getElementById(l.hash.slice(1)); if (t) spy.observe(t); });
if (spyLinks.length) spy.observe(document.getElementById('top'));

// Rotators: parallel lists take turns (.is-active slides in, .is-prev slides out); picking one restarts the clock
function cycle(groups, ms) {
  if (!groups[0].length) return () => {}; // rotator not on this page
  let k = 0, timer;
  const set = n => { groups.forEach(g => g.forEach((el, i) => { el.classList.toggle('is-prev', i === k && n !== k); el.classList.toggle('is-active', i === n); })); k = n; };
  const play = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => set((k + 1) % groups[0].length), ms); };
  set(0); play();
  return n => { set(n); play(); };
}
const all = s => [...document.querySelectorAll(s)];
cycle([all('.hero-words i')], 2600); // hero: to charge. / revenue. / uptime. / scale.
cycle([all('.ft-tagline p')], 3000); // footer banner (homepage.json footer.bannerTexts)
const solNames = all('.ft-sol-names a'), solDots = all('.ft-sol-dots button');
const pickSol = cycle([all('.ft-sol-ico span'), solNames, solDots, all('.ft-sol-sub p')], 5000);
solNames.forEach((a, i) => ['pointerenter', 'focus'].forEach(ev => a.addEventListener(ev, () => pickSol(i))));
solDots.forEach((b, i) => b.addEventListener('click', () => pickSol(i)));

// Dark surfaces: a liquid light follows the cursor. The lead blob is quick, the trail blob lags, both stretch along
// the motion; only the innermost dark surface under the pointer lights up. Mouse only, never with reduced motion.
if (!reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const hosts = all('.dark, .why-sec, .why-card, .inside .sticky, .partners, .footer, .faq-panel, .step-cta');
  hosts.forEach(h => {
    h.classList.add('fx-host');
    if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
    h.append(...[0, 1].map(() => Object.assign(document.createElement('span'), { className: 'fx-blob' })));
  });
  // k = share of the gap closed per 60 Hz frame; s = stretch, eased so it swells and settles instead of snapping
  const blobs = [{ k: 0.24, x: 0, y: 0, a: 0, s: 0 }, { k: 0.12, x: 0, y: 0, a: 0, s: 0 }];
  let cur = null, els = [], box = null, mx = 0, my = 0, raf = 0, last = 0;
  const tick = t => {
    raf = 0;
    if (!cur) return;
    const dt = Math.min((t - (last || t)) / 16.7, 3), tx = mx - box.left, ty = my - box.top; // same feel at 60/120 Hz
    last = t;
    let moving = false;
    blobs.forEach((b, i) => {
      const dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy), f = 1 - (1 - b.k) ** dt;
      b.x += dx * f; b.y += dy * f;
      if (d > 2) b.a = Math.atan2(dy, dx); // no angle flicker as it comes to rest
      b.s += (Math.min(d / 420, 0.35) - b.s) * f;
      els[i].style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.a}rad) scale(${1 + b.s}, ${1 - b.s * 0.4})`;
      moving ||= d > 0.3 || b.s > 0.004;
    });
    if (moving) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    const h = e.target.closest?.('.fx-host') || null;
    if (h !== cur) {
      cur?.classList.remove('fx-on');
      cur = h;
      if (cur) {
        box = cur.getBoundingClientRect();
        els = cur.querySelectorAll(':scope > .fx-blob');
        blobs.forEach(b => { b.x = mx - box.left; b.y = my - box.top; b.s = 0; });
        cur.classList.add('fx-on');
      }
    }
    kick();
  }, { passive: true });
  // the surface moves under a still cursor: one rect read per scroll, none per frame
  const reBox = () => { if (cur) { box = cur.getBoundingClientRect(); kick(); } };
  addEventListener('scroll', reBox, { passive: true });
  addEventListener('resize', reBox);
  document.documentElement.addEventListener('pointerleave', () => { cur?.classList.remove('fx-on'); cur = null; });
}

// Quote dialog: every [data-quote] button opens it with the enquiry type preset
const dlg = document.getElementById('quote'), form = document.getElementById('quoteForm');
const body = form.querySelector('.quote-body'), doneView = form.querySelector('.quote-done');
const titles = { PRODUCT_QUOTE: 'Request a Quote', SITE_ASSESSMENT: 'Book a Site Assessment', FLEET: 'Fleet Charging', PARTNERSHIP: 'Become a Partner', GENERAL: 'Talk to an Expert' };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-quote]');
  if (!t) return;
  e.preventDefault();
  const type = t.dataset.quote;
  form.reset();
  body.hidden = false; doneView.hidden = true;
  document.getElementById('formError').textContent = '';
  form.querySelectorAll('[aria-invalid]').forEach(f => f.removeAttribute('aria-invalid'));
  document.getElementById('quoteType').value = type;
  if (t.dataset.product) document.getElementById('quoteCharger').value = t.dataset.product;
  document.getElementById('quote-title').textContent = titles[type] || titles.GENERAL;
  dlg.showModal();
  lenis?.stop();
});
const closeDlg = () => { dlg.close(); lenis?.start(); };
dlg.addEventListener('close', () => lenis?.start()); // Esc closes without our buttons
document.getElementById('quoteClose').addEventListener('click', closeDlg);
document.getElementById('quoteDone').addEventListener('click', closeDlg);
dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); }); // backdrop click

form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = [...form.querySelectorAll('input, select, textarea')];
  fields.forEach(f => f.setAttribute('aria-invalid', !f.checkValidity()));
  const bad = fields.find(f => !f.checkValidity());
  if (bad) {
    document.getElementById('formError').textContent = bad.name === 'consent' ? 'Please agree to be contacted so we can reply.' : 'Please check the highlighted fields.';
    bad.focus();
    return;
  }
  // shortcut: submission is mocked (envizon_ev blueprint §9.4 BLOCKED); POST to the lead endpoint once it exists
  const btn = document.getElementById('quoteSubmit');
  btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true');
  setTimeout(() => {
    btn.classList.remove('is-loading'); btn.removeAttribute('aria-busy');
    body.hidden = true; doneView.hidden = false;
  }, 900); // loading state stands in for the real request time
});
