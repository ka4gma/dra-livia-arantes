/* Mergulho na pele: três camadas desenhadas uma única vez em canvas (nada redesenha na rolagem),
   um SVG com o que atravessa as camadas (pelo, glândula, vaso) e um medidor de profundidade. */
(() => {
  const sec = document.querySelector('.pausa'); if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => sec.querySelector(s);
  const epi = $('.mg-epi'), der = $('.mg-der'), hip = $('.mg-hip'), svg = $('.mg-svg'), prof = $('.mg-prof'), num = $('.mg-prof b'), txts = [...sec.querySelectorAll('.mg-nome > *, .mg-mm, .mg-que')];
  let W = 0, sm = false;
  const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const mix = (a, b, k) => a + (b - a) * k;
  const step = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  /* O lado do texto fica mais calmo que o lado do desenho */
  const calm = (x) => sm ? .55 : mix(.32, 1, step(.38, .68, x / W));

  const prep = (box, up, down) => {
    const cv = box.querySelector('canvas'), h = box.offsetHeight + up + down, d = Math.min(devicePixelRatio || 1, 1.5);
    cv.style.top = -up + 'px'; cv.style.height = h + 'px'; cv.width = W * d; cv.height = h * d;
    const c = cv.getContext('2d'); c.scale(d, d); return [c, h];
  };

  /* Malha de células encaixadas: favo com vértices deslocados, cantos arredondados */
  const cells = (rows, w, yOf, jit, inset, seed, paint) => {
    const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5453; return s - Math.floor(s); };
    const V = (u, v) => { const j1 = hash(u, v) - .5, j2 = hash(v + 9, u + 5) - .5; return [(u / 2 + j1 * jit) * w, yOf((v + j2 * jit) / 3)]; };
    for (let r = 0; r < rows; r++) for (let q = -1; q <= W / w + 1; q++) {
      const u = 2 * q + (r & 1), v = 3 * r;
      const P = [V(u, v - 2), V(u + 1, v - 1), V(u + 1, v + 1), V(u, v + 2), V(u - 1, v + 1), V(u - 1, v - 1)];
      const cx = P.reduce((s, p) => s + p[0], 0) / 6, cy = P.reduce((s, p) => s + p[1], 0) / 6;
      const Q = P.map((p) => [mix(cx, p[0], inset), mix(cy, p[1], inset)]);
      paint(cx, cy, Math.abs(Q[3][1] - Q[0][1]), hash(q, r), (c) => {
        c.beginPath();
        Q.forEach((p, i) => { const n = Q[(i + 1) % 6], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]; if (!i) { const l = Q[5]; c.moveTo((l[0] + p[0]) / 2, (l[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); });
        c.closePath();
      });
    }
  };

  /* Cristas da epiderme que entram na derme */
  const CR = () => sm ? 70 : 130;
  const crista = (x) => { const l = sm ? 105 : 175, k = .5 + .5 * Math.sin(x / l * 6.283 + Math.sin(x / l * 1.7) * 1.1); return 14 + (CR() - 30) * Math.pow(k, 1.5) * (.72 + .28 * Math.sin(x / 311)); };

  const drawEpi = () => {
    const up = 34, [c, h] = prep(epi, up, CR()), base = up + epi.offsetHeight, rnd = rng(7);
    const topo = (x) => up - 6 + Math.sin(x / 210) * 5 + Math.sin(x / 57) * 2;
    c.beginPath(); c.moveTo(0, topo(0));
    for (let x = 0; x <= W; x += 6) c.lineTo(x, topo(x));
    for (let x = W; x >= -4; x -= 4) c.lineTo(x, base + crista(x));
    c.closePath(); c.save(); c.clip();
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#eef1fc'); g.addColorStop(.3, '#dbe2fb'); g.addColorStop(1, '#a9bbff'); c.fillStyle = g; c.fillRect(0, 0, W, h);
    /* camada córnea: lâminas finas */
    for (let y = up - 8, i = 0; y < up + 92; y += 5.5, i++) for (let x = -rnd() * 120; x < W;) {
      const l = 70 + rnd() * 150, b = Math.sin(x / 210) * 5 * (1 - i / 20);
      c.strokeStyle = `rgba(47,79,216,${(.16 + rnd() * .3) * (1 - i / 26)})`; c.lineWidth = .8 + rnd() * 1.6;
      c.beginPath(); c.moveTo(x, y + b + rnd() * 2); c.quadraticCurveTo(x + l / 2, y + b + (rnd() - .5) * 9, x + l, y + b + rnd() * 3); c.stroke(); x += l + 5 + rnd() * 16;
    }
    /* células: achatadas em cima, altas embaixo; a pinta é um ninho de células escuras */
    const w = sm ? 40 : 54, H0 = h - up - 86, R = Math.round(H0 / (sm ? 27 : 34)), pinta = { x: W * (sm ? .78 : .6), y: base - (sm ? 60 : 70), a: sm ? 74 : 135, b: sm ? 60 : 96 };
    cells(R + 2, w, (r) => up + 86 + H0 * Math.pow(Math.max(0, r) / R, 1.45), .32, .93, 3, (x, y, ch, k, path) => {
      const a = calm(x), d = Math.hypot((x - pinta.x) / pinta.a, (y - pinta.y) / pinta.b) + (k - .5) * .35, n = d < 1;
      path(c); c.fillStyle = n ? `rgba(30,48,140,${.55 + k * .35})` : `rgba(255,255,255,${(.12 + k * .34) * a})`; c.fill();
      c.strokeStyle = `rgba(47,79,216,${n ? .5 : .34 * a})`; c.lineWidth = 1; c.stroke();
      if (ch > 11) { c.beginPath(); c.ellipse(x, y, Math.min(7, w * .13), Math.min(7, ch * .17), 0, 0, 6.283); c.fillStyle = n ? 'rgba(17,26,46,.75)' : `rgba(47,79,216,${.42 * a})`; c.fill(); }
    });
    /* camada basal: fileira de células em pé sobre a crista */
    let px = 0, py = base + crista(0), s = 0;
    for (let x = 2; x <= W; x += 2) {
      const y = base + crista(x); s += Math.hypot(x - px, y - py);
      if (s >= 13) { s = 0; const t = Math.atan2(base + crista(x + 3) - y, 3); c.save(); c.translate(x, y); c.rotate(t); c.beginPath(); c.ellipse(0, -13, 4.6, 10, 0, 0, 6.283); c.fillStyle = `rgba(38,62,176,${.45 + rnd() * .4})`; c.fill(); c.restore(); }
      px = x; py = y;
    }
    c.restore();
  };

  const drawDer = () => {
    const [c, h] = prep(der, 0, 0), rnd = rng(23), N = W * h / (sm ? 1900 : 2300);
    c.lineCap = 'round';
    /* feixes de colágeno: vários fios paralelos, cruzados */
    for (let i = 0; i < N; i++) {
      const x = rnd() * W * 1.1 - W * .05, y = rnd() * h, k = y / h, l = mix(70, 300, k) * (sm ? .7 : 1) * (.6 + rnd() * .8), t = (rnd() - .5) * .7 + (rnd() < .25 ? .6 : 0), b = (rnd() - .5) * l * .4, f = 3 + (rnd() * 4 | 0), a = calm(x + l / 2), claro = rnd() < .68;
      c.save(); c.translate(x, y); c.rotate(t); c.strokeStyle = claro ? `rgba(190,205,255,${(.05 + rnd() * .17) * a})` : `rgba(17,26,60,${(.07 + rnd() * .16) * a})`; c.lineWidth = mix(1.2, 3.2, k) * (.7 + rnd() * .7);
      for (let j = 0; j < f; j++) { const o = j * mix(3, 6, k); c.beginPath(); c.moveTo(0, o); c.bezierCurveTo(l * .3, o - b, l * .65, o + b, l, o + (rnd() - .5) * 5); c.stroke(); }
      c.restore();
    }
  };

  const drawHip = () => {
    const up = sm ? 46 : 80, [c, h] = prep(hip, up, 0), w = sm ? 84 : 132;
    const topo = (x) => up - Math.abs(Math.sin(x / w * 1.45 + Math.sin(x / 400))) * up * .7 - 4;
    c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= W + 4; x += 4) c.lineTo(x, topo(x)); c.lineTo(W, h); c.closePath(); c.clip();
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2b3a63'); g.addColorStop(.5, '#1d2844'); g.addColorStop(1, '#111a2e'); c.fillStyle = g; c.fillRect(0, 0, W, h);
    /* gordura: células grandes, encaixadas, núcleo encostado na borda */
    const rh = w * .84; 
    cells(Math.ceil(h / rh) + 2, w, (r) => r * rh, .36, .94, 11, (x, y, ch, k, path) => {
      const a = calm(x) * (1 - step(h * .55, h * .98, y));
      path(c); const q = c.createRadialGradient(x - w * .15, y - ch * .2, 4, x, y, w * .7); q.addColorStop(0, `rgba(200,212,255,${(.26 + k * .16) * a})`); q.addColorStop(1, `rgba(120,142,225,${(.1 + k * .1) * a})`); c.fillStyle = q; c.fill();
      c.strokeStyle = `rgba(190,205,255,${.42 * a})`; c.lineWidth = 1.3; c.stroke();
      c.beginPath(); c.ellipse(x + w * .33 * (k > .5 ? 1 : -1), y + ch * (k - .5) * .3, 3.4, 7.5, 0, 0, 6.283); c.fillStyle = `rgba(190,205,255,${.6 * a})`; c.fill();
    });
  };

  /* O que atravessa as camadas */
  const drawSvg = () => {
    const e0 = epi.offsetTop, d0 = der.offsetTop, dh = der.offsetHeight, d1 = d0 + dh, H = d1 + 60;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
    const X = W * (sm ? .91 : .8), k = sm ? .62 : 1, B = d0 + dh * (sm ? .5 : .52), r = 17 * k;
    const pelo = (x, len, dx) => `M${x} ${e0 + 8}q${dx * .15} ${-len * .55} ${dx} ${-len}`;
    const vx = W * (sm ? .62 : .58), topV = d0 + CR() + 40;
    const vaso = `M${vx - 60 * k} ${d1 + 50}C${vx + 120 * k} ${d1 - dh * .25} ${vx - 110 * k} ${d0 + dh * .5} ${vx + 20 * k} ${topV + 70}`;
    const alcas = [-1, 0, 1].map((i) => { const ax = vx + 20 * k + i * 74 * k; return `M${vx + 20 * k} ${topV + 70}C${ax} ${topV + 50} ${ax - 14} ${topV + 20} ${ax - 10} ${topV - 30}q10 -34 20 0q2 40 -4 74`; });
    const rot = (x, y, x2, y2, t, cor, fim) => W < 1100 ? '' : `<path d="M${x} ${y}L${x2} ${y2}" stroke="${cor}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="3.5" fill="${cor}"/><text x="${x2 + (fim ? -8 : 8)}" y="${y2 + 5}" fill="${cor}"${fim ? ' text-anchor="end"' : ''}>${t}</text>`;
    const pulso = reduce ? '' : [vaso, ...alcas].map((d, i) => Array.from({ length: i ? 2 : 9 }, (_, j) => { const T = i ? 4 : 13; return `<ellipse rx="${5 * k}" ry="${3.2 * k}" fill="#eef1f4"><animateMotion dur="${T}s" begin="${-j * T / (i ? 2 : 9)}s" repeatCount="indefinite" rotate="auto" path="${d}"/></ellipse>`; }).join('')).join('');
    svg.innerHTML = `<g fill="none" stroke-linecap="round">
      <g stroke="#7f97f5"><path d="${vaso}" stroke-width="${22 * k}" stroke-opacity=".5"/><path d="${vaso}" stroke="#1f37a6" stroke-width="${15 * k}"/>${alcas.map((d) => `<path d="${d}" stroke-width="${12 * k}" stroke-opacity=".5"/><path d="${d}" stroke="#1f37a6" stroke-width="${7 * k}"/>`).join('')}</g>
      <g stroke="none">${pulso}</g>
      <g class="mg-pelos" stroke="#c9d4ff" stroke-width="1.6">${(sm ? [.12, .4] : [.08, .23, .37, .55, .68]).map((f, i) => `<path d="${pelo(W * f, (54 + i % 3 * 22) * k, 26 + i % 2 * 14)}"/>`).join('')}</g>
      <path d="M${X - r * 2.1} ${e0 - 5}C${X - r * 1.1} ${e0 + 12} ${X - r} ${e0 + 40} ${X - r} ${e0 + 90}C${X - r * .8} ${d0} ${X - r * 1.1 - 20 * k} ${B - 160 * k} ${X - r * 1.4 - 30 * k} ${B - 40 * k}C${X - 80 * k} ${B + 46 * k} ${X + 26 * k} ${B + 50 * k} ${X - 4 * k} ${B - 40 * k}C${X + r * .6} ${B - 160 * k} ${X + r} ${d0} ${X + r} ${e0 + 90}C${X + r} ${e0 + 40} ${X + r * 1.1} ${e0 + 12} ${X + r * 2.1} ${e0 - 5}Z" fill="#c4d0ff" fill-opacity=".92" stroke="#1f37a6" stroke-width="1.5"/>
      <path d="M${X + r * .7} ${d0 + dh * .2}c${70 * k} ${-46 * k} ${118 * k} ${8 * k} ${92 * k} ${54 * k}c${26 * k} ${40 * k} ${-26 * k} ${78 * k} ${-58 * k} ${50 * k}c${-40 * k} ${22 * k} ${-62 * k} ${-30 * k} ${-38 * k} ${-56 * k}Z" fill="#dfe5ff" stroke="#1f37a6" stroke-width="1.5"/>
      ${[[40, 6], [72, 22], [50, 48], [80, 58], [28, 38]].map(([a, b]) => `<circle cx="${X + a * k}" cy="${d0 + dh * .2 + b * k}" r="${11 * k}" stroke="#2f4fd8" stroke-opacity=".5"/>`).join('')}
      <path d="M${X - 26 * k} ${B - 6 * k}C${X - 12 * k} ${B - 190 * k} ${X} ${d0} ${X} ${e0 - 4}" stroke="#111a2e" stroke-width="${8 * k}"/>
      <path d="M${X} ${e0 - 2}q${4 * k} ${-84 * k} ${46 * k} ${-182 * k}" stroke="#c9d4ff" stroke-width="${7 * k}"/>
      <ellipse cx="${X - 27 * k}" cy="${B - 2 * k}" rx="${17 * k}" ry="${22 * k}" fill="#111a2e"/>
      ${rot(W * .6 - 30, d0 - 96, W * .6 - 170, d0 - 190, 'pinta', '#111a2e', 1)}
      ${rot(X - 27, B - 2, X - 150, B + 96, 'raiz do pelo', '#fff', 1)}
      ${rot(X + 84, d0 + dh * .2 + 40, X + 122, d0 + dh * .2 + 150, 'glândula', '#fff')}
      ${rot(vx - 8, d0 + dh * .62, vx + 110, d0 + dh * .7, 'vaso', '#fff')}
    </g>`;
  };

  /* Medidor: lê a camada que está na linha do número */
  let last = '';
  const medir = () => {
    const y = prof.getBoundingClientRect().top + 40 - sec.getBoundingClientRect().top;
    const f = (b) => (y - b.offsetTop) / b.offsetHeight, e = f(epi), d = f(der), g = f(hip);
    const v = e < 0 ? 0 : e < 1 ? e * .1 : d < 1 ? .1 + d * 3.9 : 4 + Math.min(1, g) * 4, t = v.toFixed(v < .1 ? 2 : 1).replace('.', ',');
    if (t !== last) num.textContent = last = t;
    /* some enquanto um texto passa por baixo do número */
    const n = prof.getBoundingClientRect(), bate = txts.some((t) => { const r = t.getBoundingClientRect(); return r.right > n.left - 8 && r.bottom > n.top - 8 && r.top < n.bottom + 8; });
    prof.classList.toggle('on', e > 0 && g < .92 && !bate); prof.classList.toggle('claro', e > 0 && e < 1);
    prof.style.setProperty('--p', Math.min(1, Math.max(0, (y - epi.offsetTop) / (hip.offsetTop + hip.offsetHeight - epi.offsetTop))).toFixed(3));
  };

  let tick = 0, live = false;
  const onScroll = () => { if (!tick && live) tick = requestAnimationFrame(() => { tick = 0; medir(); }); };
  /* Um desenho por vez, em tempo ocioso, para não travar a rolagem */
  let fila = 0;
  const build = () => {
    W = sec.clientWidth; sm = W < 700; const id = ++fila, jobs = [drawEpi, drawSvg, drawDer, drawHip];
    const next = () => { if (id !== fila || !jobs.length) return; jobs.shift()(); setTimeout(next, 30); };
    next(); medir();
  };
  let booted = false, rz;
  const boot = () => {
    if (booted) return; booted = true; build();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { if (sec.clientWidth === W) return; clearTimeout(rz); rz = setTimeout(build, 180); });
    new IntersectionObserver(([e]) => { live = e.isIntersecting; if (svg.pauseAnimations) live ? svg.unpauseAnimations() : svg.pauseAnimations(); onScroll(); }).observe(sec);
  };
  /* Só desenha depois da primeira rolagem; com link direto a página já chega rolada */
  if (scrollY > 0) boot(); else addEventListener('scroll', boot, { passive: true, once: true });
})();
