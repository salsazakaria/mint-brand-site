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

  /* ---- from mint-v3 assets/js/main.js ---- */
  const CLAUDE_URL = '#';
  const AGENT_PROMPT = (agent) =>
    `Connect Mint (https://mint.gg) to ${agent} using the Mint MCP server. ` +
    `Setup guide: https://docs.mint.gg/integrations/mcp`;

  /* ---------- footer language menu ----------
     Click toggles; outside click or Escape closes and returns focus to the trigger. */
  function initLangMenu() {
    const root = document.querySelector('[data-lang]');
    if (!root) return;
    const trigger = root.querySelector('[data-lang-trigger]');
    const menu = root.querySelector('[data-lang-menu]');
    const set = (open) => {
      root.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        menu.removeAttribute('inert');
        const cur = menu.querySelector('[aria-current]');
        if (cur) cur.scrollIntoView({ block: 'nearest' });
      } else menu.setAttribute('inert', '');
    };
    trigger.addEventListener('click', (e) => { e.stopPropagation(); set(!root.classList.contains('is-open')); });
    document.addEventListener('click', (e) => { if (!root.contains(e.target)) set(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && root.classList.contains('is-open')) { set(false); trigger.focus(); }
    });
  }

  /* ---------- agent setup tooltip ----------
     Any [data-agent-setup="Name"] (top agent bar, footer agent symbols):
     click copies that agent's setup prompt and shows a small tooltip next to
     what was clicked: "Setup prompt copied / Paste it into Name to connect Mint".
     Claude connects through its connector dialog instead, so it says that. */
  function initAgentSetup() {
    const els = document.querySelectorAll('[data-agent-setup]');
    if (!els.length) return;
    const tip = document.createElement('div');
    tip.className = 'setup-tip';
    tip.setAttribute('role', 'status');
    tip.setAttribute('aria-live', 'polite');
    document.body.appendChild(tip);
    let hideT = 0;

    const TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
    const show = (el, title, body, tick) => {
      tip.innerHTML = `<span class="setup-tip-title">${tick ? TICK : ''}${title}</span><span class="setup-tip-body">${body}</span>`;
      tip.classList.remove('is-on', 'is-above');
      const r = el.getBoundingClientRect();
      const tw = tip.offsetWidth, th = tip.offsetHeight, gap = 10;
      const above = r.bottom + gap + th > innerHeight - 8;          // near the bottom (footer): open upward
      let x = r.left + r.width / 2 - tw / 2;
      x = Math.max(12, Math.min(innerWidth - tw - 12, x));
      const y = above ? r.top - gap - th : r.bottom + gap;
      tip.style.left = x + 'px';
      tip.style.top = y + 'px';
      tip.style.setProperty('--ax', (r.left + r.width / 2 - x) + 'px');   // arrow under / over the item
      tip.classList.toggle('is-above', above);
      requestAnimationFrame(() => tip.classList.add('is-on'));
      clearTimeout(hideT);
      hideT = setTimeout(() => tip.classList.remove('is-on'), 3200);
    };

    els.forEach((el) => el.addEventListener('click', async (e) => {
      e.preventDefault();
      const agent = el.dataset.agentSetup;
      if (agent === 'Claude') {
        if (CLAUDE_URL !== '#') window.open(CLAUDE_URL, '_blank', 'noopener');
        show(el, 'Add Mint to Claude', 'Add Mint as a custom connector in Claude, then connect your Mint account.');
        return;
      }
      let copied = true;
      try { await navigator.clipboard.writeText(AGENT_PROMPT(agent)); } catch (_) { copied = false; }
      show(el, copied ? 'Setup prompt copied' : 'Copy the setup prompt',
        copied ? `Paste it into ${agent} to connect Mint.` : `Couldn’t copy here. Open the setup guide on docs.mint.gg to connect ${agent}.`, copied);
    }));
    addEventListener('scroll', () => tip.classList.remove('is-on'), { passive: true });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tip.classList.remove('is-on'); });
  }

  initLangMenu();
  initAgentSetup();
})();
