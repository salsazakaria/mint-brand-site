/* Mint brand kit — page behaviour. Black & white only; every effect has a reduced-motion version. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- nav: hairline once scrolled ---- */
  const nav = document.querySelector('[data-nav]');
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', scrollY > 4);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile drawer ---- */
  const drawer = document.querySelector('[data-drawer]');
  const opener = document.querySelector('[data-drawer-open]');
  const setDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    opener.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) drawer.querySelector('a')?.focus(); else opener.focus({ preventScroll: true });
  };
  opener?.addEventListener('click', () => setDrawer(true));
  drawer?.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => setDrawer(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer?.classList.contains('is-open')) setDrawer(false); });

  /* ---- scroll reveal: 900ms ease-out, once ---- */
  const revealed = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const d = Number(e.target.dataset.revealDelay || 0);
        e.target.style.transitionDelay = d ? d + 'ms' : '';
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealed.forEach((el) => io.observe(el));
  } else revealed.forEach((el) => el.classList.add('is-in'));

  /* ---- swatches: click to copy ---- */
  const status = document.querySelector('[data-copy-status]');
  document.querySelectorAll('.swatch[data-hex]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hex = btn.dataset.hex;
      const label = btn.querySelector('.swatch-hex');
      try { await navigator.clipboard.writeText(hex); } catch { return; }
      label.textContent = 'Copied';
      label.classList.add('swatch-copied');
      if (status) status.textContent = hex + ' copied';
      setTimeout(() => { label.textContent = hex; label.classList.remove('swatch-copied'); }, 1200);
    });
  });

  /* ---- shared canvas helper: DPR sizing, pause off-screen, follow reduced motion ---- */
  function field(canvas, { setup, draw, still }) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const state = { w: 0, h: 0, mx: -1e4, my: -1e4, visible: false, raf: 0 };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      state.w = r.width; state.h = r.height;
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setup(state);
      if (reduce.matches || !state.visible) still(ctx, state);
    };
    const loop = () => { draw(ctx, state); state.raf = requestAnimationFrame(loop); };
    const start = () => { if (!state.raf && state.visible && !reduce.matches) loop(); };
    const stop = () => { cancelAnimationFrame(state.raf); state.raf = 0; };
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; state.visible ? start() : stop(); }).observe(canvas);
    const host = canvas.parentElement;
    host.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); state.mx = e.clientX - r.left; state.my = e.clientY - r.top; });
    host.addEventListener('pointerleave', () => { state.mx = state.my = -1e4; });
    reduce.addEventListener('change', () => { if (reduce.matches) { stop(); still(ctx, state); } else start(); });
  }

  /* ---- M field: pixels swarm into the Mint m as the cursor nears (closing CTA) ---- */
  const M_CELLS = [[0,0],[0,1],[0,2],[0,3],[1,0],[2,1],[2,2],[2,3],[3,0],[4,1],[4,2],[4,3]]; // the 5×4 mark
  field(document.querySelector('[data-m-field]'), {
    setup(s) {
      const sub = 4;                                     // each mark square = 4×4 small pixels
      const px = Math.max(6, Math.min(12, Math.floor(s.h / 28)));
      const cell = px * sub;
      const ox = s.w > 900 ? s.w - 5 * cell - Math.max(48, (s.w - 1280) / 2 + 48) : (s.w - 5 * cell) / 2;
      const oy = (s.h - 4 * cell) / 2;
      s.px = px; s.cx = ox + 2.5 * cell; s.cy = oy + 2 * cell;
      s.pts = [];
      for (const [c, r] of M_CELLS) for (let i = 0; i < sub; i++) for (let j = 0; j < sub; j++) {
        const tx = ox + c * cell + i * px, ty = oy + r * cell + j * px;
        const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * Math.max(s.w, s.h) * 0.5;
        const hx = s.cx + Math.cos(a) * d, hy = s.cy + Math.sin(a) * d * 0.6;
        s.pts.push({ tx, ty, hx, hy, x: hx, y: hy });
      }
      s.pull = 0;
    },
    draw(ctx, s) {
      const dist = Math.hypot(s.mx - s.cx, s.my - s.cy);
      const target = Math.max(0, Math.min(1, 1 - (dist - 80) / 520));
      s.pull += (target - s.pull) * 0.06;
      ctx.clearRect(0, 0, s.w, s.h);
      const g = Math.round(0x5c + (0xff - 0x5c) * s.pull);
      ctx.fillStyle = `rgb(${g},${g},${g})`;
      for (const p of s.pts) {
        const gx = p.hx + (p.tx - p.hx) * s.pull, gy = p.hy + (p.ty - p.hy) * s.pull;
        p.x += (gx - p.x) * 0.12; p.y += (gy - p.y) * 0.12;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), s.px - 1, s.px - 1);
      }
    },
    still(ctx, s) {                                     // reduced motion: mark drawn once, fully formed
      ctx.clearRect(0, 0, s.w, s.h);
      ctx.fillStyle = '#ffffff';
      for (const p of s.pts) { p.x = p.tx; p.y = p.ty; ctx.fillRect(p.tx, p.ty, s.px - 1, s.px - 1); }
      s.pull = 1;
    },
  });

  /* ---- Pixel field: faint 8px grid that lights up around the cursor (footer) ---- */
  field(document.querySelector('[data-pixel-field]'), {
    setup(s) { s.cols = Math.ceil(s.w / 8); s.rows = Math.ceil(s.h / 8); s.heat = new Float32Array(s.cols * s.rows); },
    draw(ctx, s) {
      ctx.clearRect(0, 0, s.w, s.h);
      const R = 90;
      for (let y = 0; y < s.rows; y++) for (let x = 0; x < s.cols; x++) {
        const i = y * s.cols + x, cx = x * 8 + 4, cy = y * 8 + 4;
        const d = Math.hypot(cx - s.mx, cy - s.my);
        const t = d < R ? 1 - d / R : 0;
        s.heat[i] = Math.max(t, s.heat[i] * 0.94);
        const a = 0.035 + s.heat[i] * 0.22;
        if (a < 0.04 && (x + y) % 2) continue;
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        ctx.fillRect(x * 8 + 2, y * 8 + 2, 4, 4);
      }
    },
    still(ctx, s) {                                     // reduced motion: idle grid only
      ctx.clearRect(0, 0, s.w, s.h);
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      for (let y = 0; y < s.rows; y++) for (let x = (y % 2); x < s.cols; x += 2) ctx.fillRect(x * 8 + 2, y * 8 + 2, 4, 4);
    },
  });
})();
