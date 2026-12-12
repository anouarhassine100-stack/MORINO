/**
 * MORINO — interaction layer (vanilla, no dependencies).
 * Header states, mobile menu, scroll reveals, parallax, lookbook rails,
 * hover image previews and scroll-linked text.
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* ---------- Header: solid on scroll, hide on scroll down ---------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const menuOpen = root.classList.contains('menu-open');
    const goingDown = y > lastY && y > window.innerHeight * 0.6;
    if (!menuOpen && !header.contains(document.activeElement)) header.classList.toggle('is-hidden', goingDown);
    lastY = y;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  update();
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const label = document.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !menu) return;

  const setOpen = (open: boolean) => {
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (label) label.textContent = open ? 'Close' : 'Menu';
    menu.setAttribute('aria-hidden', String(!open));
    menu.toggleAttribute('inert', !open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) document.querySelector<HTMLElement>('[data-header]')?.classList.remove('is-hidden');
    if (open) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  };

  toggle.addEventListener('click', () => setOpen(!root.classList.contains('menu-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

/* ---------- Scroll reveals ---------- */
function initReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Parallax (transform only, visible elements only) ---------- */
function initParallax() {
  if (reduceMotion) return;
  const items = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].map((el) => ({
    el,
    speed: parseFloat(el.dataset.parallax || '0'),
    visible: false,
  }));
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const item = items.find((i) => i.el === e.target);
      if (item) item.visible = e.isIntersecting;
    }
  });
  items.forEach((i) => io.observe(i.el));

  const vh = () => window.innerHeight;
  const frame = () => {
    for (const item of items) {
      if (!item.visible) continue;
      const rect = item.el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - vh() / 2;
      item.el.style.transform = `translate3d(0, ${(-center * item.speed).toFixed(2)}px, 0)`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* ---------- Horizontal lookbook rails ---------- */
function initRails() {
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach((rail) => {
    const track = rail.querySelector<HTMLElement>('[data-rail-track]');
    const prev = rail.querySelector<HTMLButtonElement>('[data-rail-prev]');
    const next = rail.querySelector<HTMLButtonElement>('[data-rail-next]');
    const count = rail.querySelector<HTMLElement>('[data-rail-count]');
    const bar = rail.querySelector<HTMLElement>('[data-rail-bar]');
    if (!track) return;
    const slides = [...track.children] as HTMLElement[];

    const step = () => (slides[0]?.getBoundingClientRect().width || 300) + parseFloat(getComputedStyle(track).columnGap || '0');
    prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      const idx = Math.min(slides.length, Math.round(p * (slides.length - 1)) + 1);
      if (count) count.textContent = String(idx).padStart(2, '0');
      if (bar) bar.style.transform = `scaleX(${Math.max(0.08, p)})`;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max - 2;
    };
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();

    // Drag to scroll with a mouse
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      down = false;
      track.classList.remove('is-dragging');
    });
    track.addEventListener('click', (e) => moved && e.preventDefault(), true);
  });
}

/* ---------- Hover list with floating image preview ---------- */
function initHoverPreview() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-hover-list]').forEach((list) => {
    const preview = list.querySelector<HTMLElement>('[data-hover-preview]');
    if (!preview) return;
    const frames = [...preview.querySelectorAll<HTMLElement>('[data-hover-frame]')];
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;

    const loop = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      preview.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    list.addEventListener('pointerenter', (e) => {
      const r = list.getBoundingClientRect();
      x = cx = e.clientX - r.left;
      y = cy = e.clientY - r.top;
      preview.classList.add('is-active');
      if (!reduceMotion) raf = requestAnimationFrame(loop);
    });
    list.addEventListener('pointermove', (e) => {
      const r = list.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (reduceMotion) preview.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    });
    list.addEventListener('pointerleave', () => {
      preview.classList.remove('is-active');
      cancelAnimationFrame(raf);
    });
    list.querySelectorAll<HTMLElement>('[data-hover-item]').forEach((item) => {
      item.addEventListener('pointerenter', () => {
        const key = item.dataset.hoverItem;
        frames.forEach((f) => f.classList.toggle('is-current', f.dataset.hoverFrame === key));
      });
    });
  });
}

/* ---------- Scroll-linked word highlighting ---------- */
function initScrollText() {
  const blocks = document.querySelectorAll<HTMLElement>('[data-scroll-text]');
  if (!blocks.length) return;
  blocks.forEach((block) => {
    const words = [...block.querySelectorAll<HTMLElement>('.w')];
    if (reduceMotion) {
      words.forEach((w) => w.classList.add('on'));
      return;
    }
    const update = () => {
      const r = block.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < lit));
    };
    window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    update();
  });
}

/* ---------- Diptych hero: focus the hovered side ---------- */
function initDiptych() {
  document.querySelectorAll<HTMLElement>('[data-diptych]').forEach((el) => {
    el.querySelectorAll<HTMLElement>('[data-side]').forEach((side) => {
      side.addEventListener('pointerenter', () => el.setAttribute('data-focus', side.dataset.side || ''));
      side.addEventListener('pointerleave', () => el.removeAttribute('data-focus'));
      side.addEventListener('focusin', () => el.setAttribute('data-focus', side.dataset.side || ''));
      side.addEventListener('focusout', () => el.removeAttribute('data-focus'));
    });
  });
}

initHeader();
initMenu();
initReveals();
initParallax();
initRails();
initHoverPreview();
initScrollText();
initDiptych();
root.classList.add('is-ready');
