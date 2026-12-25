/* ===== Deck: leque 3D giratório que mostra os projetos de cada categoria =====
   Um card por projeto. Capas em data.js: PROJECT_LOGOS, PROJECT_SHOTS ou PROJECT_POSTERS. */

/* ---------- cartazes (SVG 500 x 600) ---------- */
const POSTER = (() => {
  const ctx = document.createElement('canvas').getContext('2d');
  const measure = s => { ctx.font = '400 100px "Host Grotesk","Helvetica Neue",Arial,sans-serif'; return ctx.measureText(s).width || 1; };
  const fit = (s, w) => w / measure(s) * 100;
  const text = (s, x, y, size, extra = '') => `<text x="${x}" y="${y}" font-size="${size.toFixed(1)}" ${extra}>${esc(s)}</text>`;
  const icon = (name, x, y, size, color, sw = 1) => `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICON[name] || ''}</svg>`;
  const L = {
    /* palavras em blocos, cada linha ocupa a largura toda */
    stack(p) {
      const rows = p.rows.map(r => r.toUpperCase()), cap = .72, gap = 22, w = 440;
      let sizes = rows.map(r => fit(r, w));
      const total = sizes.reduce((a, s) => a + s * cap, 0) + gap * (rows.length - 1), k = Math.min(1, 540 / total);
      let y = 570;
      return rows.map((r, i) => i).reverse().map(i => { const o = text(rows[i], 30 - sizes[i] * .04, y, sizes[i], k < 1 ? `transform="translate(0 ${(y * (1 - k)).toFixed(1)}) scale(1 ${k.toFixed(3)})"` : ''); y -= (sizes[i] * cap + gap) * k; return o; }).join('') + (p.icon && y > 120 ? icon(p.icon, 30, 32, 72, p.fg, 1.1) : '');
    },
    /* nome repetido em linhas deslocadas */
    wall(p) {
      const words = p.words || [p.name], size = 84, out = [];
      for (let i = 0; i < 8; i++) {
        const w = words[i % words.length].toUpperCase();
        const line = Array(Math.ceil(900 / measure(w + '  ') / size * 100) + 1).fill(w).join('  ');
        out.push(text(line, -40 - (i * 67) % 210, 72 + i * 77, size, `xml:space="preserve" opacity="${i === (p.hi ?? 3) ? 1 : .34}"`));
      }
      return out.join('');
    },
    /* iniciais gigantes sangrando na borda */
    crop(p) {
      const s = fit(p.big, p.w || 560);
      return text(p.big, -14 - s * .05, 600 + s * (p.dy ?? .02), s, 'letter-spacing="-.05em"') + text(p.name, 32, 62, 32);
    },
    /* nome na vertical */
    vertical(p) {
      const s = Math.min(fit(p.name.toUpperCase(), 548), 250);
      return `<g transform="translate(${p.x ?? 330} 574) rotate(-90)">${text(p.name.toUpperCase(), 0, 0, s, 'letter-spacing="-.03em"')}</g>` + icon(p.icon, 396, 32, 72, p.fg, 1.1);
    }
  };
  return p => `<svg class="poster" viewBox="0 0 500 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="500" height="600" fill="${p.bg}"/><g fill="${p.fg}" font-family="'Host Grotesk','Helvetica Neue',Arial,sans-serif">${L[p.l](p)}</g></svg>`;
})();

/* ---------- capa de cada projeto ---------- */
function deckFaces(s) {
  return (s.projects || []).map((name, i) => {
    const logo = (window.PROJECT_LOGOS || {})[name], src = (window.PROJECT_SHOTS || {})[name], p = (window.PROJECT_POSTERS || {})[name];
    if (logo) return { i, name, logo };
    if (src) return { i, name, src };
    return { i, name, poster: Object.assign({ name }, p || { l: 'stack', rows: [name], bg: '#121212', fg: '#e6e4e0' }) };
  });
}
const faceHTML = f => f.logo ? `<span class="dk-logo" style="background:${f.logo.bg}"><img src="${f.logo.src}" alt="" draggable="false" style="width:${f.logo.w}%"></span>`
  : f.poster ? POSTER(f.poster) : `<img src="${f.src}" alt="" draggable="false">`;

function deckHTML(s) {
  const faces = deckFaces(s), list = s.projects || [];
  const cards = faces.map((f, k) => `<a class="dk-card" href="${href(s.id, f.name)}" data-k="${k}" tabindex="-1" aria-hidden="true" draggable="false">${faceHTML(f)}</a>`).join('');
  const btn = (act, label, path) => `<button class="dk-btn" data-deck="${act}" aria-label="${esc(label)}">${path}</button>`;
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return `<div class="dk" role="group" aria-roledescription="carousel" aria-label="${esc(s.titleKey ? t(s.titleKey) : t(s.id))}">
    <div class="dk-stage" tabindex="0"><span class="dk-n" aria-hidden="true"></span><div class="dk-ring">${cards}</div><div class="dk-frame" aria-hidden="true">${marks(1, 1, '')}</div></div>
    <div class="dk-cap"><h2 class="dk-name"></h2><div class="dk-meta"></div></div>
    <div class="dk-ctl">${btn('prev', t('dk_prev'), ic('<path d="M19 12H5M11 18l-6-6 6-6"/>'))}<a class="pill dk-open" href="#">${esc(t('open'))} <span>→</span></a>${btn('next', t('dk_next'), ic('<path d="M5 12h14M13 6l6 6-6 6"/>'))}${btn('play', t('dk_pause'), ic('<path class="i-pause" d="M9 6v12M15 6v12"/><path class="i-play" d="M8 5.5v13l10.5-6.5z"/>'))}</div>
    <nav class="dk-index" aria-label="${esc(t('dk_all'))}">${list.map((n, i) => `<a href="${href(s.id, n)}" data-i="${i}">${esc(n)}</a>`).join('')}</nav>
  </div>`;
}

/* ---------- comportamento ---------- */
let DECK = null, DECK_OFF = false;
function mountDeck(s, at) {
  if (DECK) { DECK.destroy(); DECK = null; }
  const root = document.querySelector('#page .dk'); if (!root) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const faces = deckFaces(s), N = faces.length, list = s.projects || [];
  const stage = root.querySelector('.dk-stage'), cards = [...root.querySelectorAll('.dk-card')];
  const $ = c => root.querySelector(c), ac = new AbortController(), on = (el, ev, fn, o) => el.addEventListener(ev, fn, Object.assign({ signal: ac.signal }, o));
  const STEP = 2600, REST = 6000;
  let pos = 0, tgt = 0, spread = still ? 1 : 0, raf = 0, last = 0, next = performance.now() + STEP + 900;
  let hover = false, seen = true, drag = null, cw = 280, shown = -1;
  const mod = (a, n) => ((a % n) + n) % n;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const start = at ? Math.max(0, faces.findIndex(f => f.name === at)) : 0; pos = tgt = start;

  /* com poucos projetos o leque abre mais e quem sai de um lado volta pelo outro passando por trás do central */
  const few = N <= 6, half = N / 2, L = (N - 1) >> 1, R = N >> 1, lo = few ? -L - .5 : -half;
  const GAP = few ? 1.02 : .84, STEPX = few ? .56 : .27, ANG = few ? 42 : 62;
  function paint() {
    const near = cw * GAP, step = cw * STEPX, sp = 1 - Math.pow(1 - spread, 3);
    cards.forEach((c, k) => {
      let d = mod(k - pos - lo, N) + lo;
      const a = Math.abs(d), sg = d < 0 ? -1 : 1, u = clamp(a, 0, 1), e = u * u * (3 - 2 * u), out = Math.max(0, a - 1);
      const over = few ? a - (d < 0 ? L : R) : 0, back = over > 0 ? Math.sin(Math.PI * clamp(over, 0, .5)) : 0, g = 1 - back;
      const x = sg * (near * e + out * step) * sp * g, z = cw * (.2 * (1 - e) - .13 * out - .9 * back), r = -sg * ANG * e * sp * g;
      const fade = few ? 1 : clamp((half - a) * 2, 0, 1) * clamp((7 - a) * 2, 0, 1);
      c.style.transform = `translate3d(${x.toFixed(2)}px,0,${z.toFixed(2)}px) rotateY(${r.toFixed(2)}deg)`;
      c.style.opacity = (fade * clamp(spread * 2.4 - a * .12, 0, 1)).toFixed(3);
      c.style.visibility = fade > 0 ? 'visible' : 'hidden';
      c.style.setProperty('--sh', (clamp(a, 0, 6) * .035).toFixed(3));
    });
    const k = mod(Math.round(pos), N);
    if (k !== shown) { shown = k; caption(faces[k]); cards.forEach((c, j) => c.classList.toggle('on', j === k)); }
  }
  let cur = -1;
  function caption(f) {
    if (f.i === cur) return; cur = f.i;
    const st = locStory(s.id, f.name), meta = (window.PROJECT_META || {})[f.name], m = [];
    if (meta && meta.theme) m.push(themeText(meta.theme));
    if (st && st.period) m.push(st.period);
    $('.dk-name').textContent = f.name;
    $('.dk-meta').innerHTML = m.map(x => '<span>' + esc(x) + '</span>').join('');
    $('.dk-n').textContent = String(f.i + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
    $('.dk-open').setAttribute('href', href(s.id, f.name));
    $('.dk-open').setAttribute('aria-label', t('open') + ': ' + f.name);
    root.querySelectorAll('.dk-index a').forEach(a => a.classList.toggle('on', +a.dataset.i === f.i));
    if (!still && A) A.animate([$('.dk-name'), $('.dk-meta')], { opacity: [0, 1], translateY: [10, 0], duration: 600, ease: 'outExpo' });
  }
  const idle = () => DECK_OFF || still || hover || !seen || drag || ROUTE.proj || document.hidden || root.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (idle()) next = Math.max(next, now + STEP * .6);
    else if (now >= next) { tgt = Math.round(tgt) + 1; next = now + STEP; }
    const before = pos, sb = spread;
    if (spread < 1) spread = Math.min(1, spread + dt / 1.3);
    if (!drag) { pos += (tgt - pos) * (still ? 1 : 1 - Math.exp(-dt * 6.5)); if (Math.abs(tgt - pos) < .0008) pos = tgt; }
    if (pos !== before || spread !== sb || shown < 0) paint();
  }
  const go = n => { tgt = Math.round(tgt) + n; next = performance.now() + REST; };
  const near = k => { let d = mod(k - Math.round(tgt), N); if (d > N / 2) d -= N; return d; };
  function show(name, snap) {
    if (faces[mod(Math.round(tgt), N)].name === name) return;
    const best = faces.map((f, k) => f.name === name ? near(k) : null).filter(v => v !== null).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    if (best == null) return; go(best); if (snap) { pos = tgt; paint(); }
  }
  const size = () => { cw = cards[0].offsetWidth || cw; paint(); };

  on(stage, 'pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  on(stage, 'pointerleave', () => { hover = false; });
  on(stage, 'pointerdown', e => { if (e.button) return; drag = { x: e.clientX, p: pos, id: e.pointerId, lx: e.clientX, lt: performance.now(), v: 0, moved: false }; });
  on(window, 'pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, now = performance.now();
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; root.classList.add('grab'); try { stage.setPointerCapture(drag.id); } catch (_) {} }
    if (drag.moved) { pos = drag.p - dx / (cw * .55); drag.v = (e.clientX - drag.lx) / Math.max(1, now - drag.lt); drag.lx = e.clientX; drag.lt = now; paint(); }
  });
  let block = false;
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) { tgt = Math.round(pos - clamp(drag.v, -2.5, 2.5) * .9); next = performance.now() + REST; block = true; setTimeout(() => { block = false; }, 60); }
    root.classList.remove('grab'); drag = null;
  };
  on(window, 'pointerup', drop); on(window, 'pointercancel', drop);
  on(stage, 'click', e => {
    if (block) { e.preventDefault(); return; }
    const c = e.target.closest('.dk-card'); if (!c) return;
    const d = near(+c.dataset.k); if (d !== 0) { e.preventDefault(); go(d); }
  }, { capture: true });
  let wheel = 0, wheelAt = 0;
  on(stage, 'wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); const now = performance.now(); if (now - wheelAt > 250) wheel = 0; wheelAt = now;
    wheel += e.deltaX; if (Math.abs(wheel) > 60) { go(Math.sign(wheel)); wheel = 0; }
  }, { passive: false });
  on(root, 'keydown', e => {
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Enter' && e.target === stage) location.hash = $('.dk-open').getAttribute('href'); else return;
    e.preventDefault();
  });
  const playBtn = $('[data-deck=play]');
  const playState = () => { root.classList.toggle('off', DECK_OFF); playBtn.setAttribute('aria-label', t(DECK_OFF ? 'dk_play' : 'dk_pause')); };
  if (still) playBtn.hidden = true;
  on(root, 'click', e => {
    const b = e.target.closest('[data-deck]'); if (!b) return;
    if (b.dataset.deck === 'play') { DECK_OFF = !DECK_OFF; next = performance.now() + 500; playState(); } else go(b.dataset.deck === 'next' ? 1 : -1);
  });
  playState();
  const ro = new ResizeObserver(size); ro.observe(stage);
  const vis = new IntersectionObserver(es => { seen = es[0].isIntersecting; }); vis.observe(stage);
  /* os cartazes medem o texto: refaz quando a fonte chegar */
  if (document.fonts && document.fonts.load) document.fonts.load('400 100px "Host Grotesk"').then(() => { if (!ac.signal.aborted) cards.forEach((c, k) => { if (faces[k].poster) c.innerHTML = faceHTML(faces[k]); }); }).catch(() => {});
  size(); raf = requestAnimationFrame(tick);
  DECK = { show, get name() { return faces[mod(Math.round(tgt), N)].name; }, settle() { spread = 1; pos = tgt; paint(); }, destroy() { cancelAnimationFrame(raf); ac.abort(); ro.disconnect(); vis.disconnect(); } };
}
