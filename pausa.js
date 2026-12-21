/* Pausa: corte da pele em camadas que sobem com a rolagem; o cursor ondula as camadas. */
(() => {
  const sec = document.querySelector('.pausa');
  if (!sec) return;
  const cv = sec.querySelector('.pausa-cv');
  const ctx = cv.getContext('2d');
  const words = [...sec.querySelectorAll('.pw')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0, prog = reduce ? 1 : 0, running = false, cells = [], fibers = [];
  const ptr = { x: -1e4, tx: -1e4, e: 0, te: 0 };

  /* Da superfície para o fundo: espessura relativa, cor, rótulo */
  const LAYERS = [
    { h: .09, fill: '#a9bbff', ink: '#111a2e', name: 'Epiderme', mm: 'a superfície que vemos · 0,1 mm', amp: 4, f: 1.3, sp: .5 },
    { h: .19, fill: '#2f4fd8', ink: '#eef1f4', name: 'Derme', mm: 'colágeno, vasos e nervos · até 4 mm', amp: 6, f: .9, sp: .35 },
    { h: .17, fill: '#26324d', ink: '#eef1f4', name: 'Hipoderme', mm: 'gordura que protege e amortece', amp: 8, f: .6, sp: .25 },
  ];
  const ease = (k) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);

  const build = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    cells = Array.from({ length: W < 700 ? 40 : 90 }, () => ({ x: rnd(), y: rnd(), r: 2 + rnd() * 5, s: rnd() }));
    fibers = Array.from({ length: W < 700 ? 14 : 28 }, () => ({ x: rnd(), y: rnd(), l: 40 + rnd() * 90, a: (rnd() - .5) * .6 }));
  };

  /* Linha de topo de uma camada: onda própria + ondulação em torno do cursor */
  const edge = (x, base, L, t) => {
    let y = base + Math.sin(x / W * 6.283 * L.f + t * L.sp) * L.amp * .6 + Math.sin(x / W * 6.283 * L.f * 2.3 - t * L.sp * 1.4) * L.amp * .4;
    const d = x - ptr.x; y += Math.exp(-(d * d) / 9000) * 14 * ptr.e * Math.sin(t * 4 - Math.abs(d) / 26);
    return y;
  };

  const draw = (now) => {
    const t = now / 1000;
    ptr.x += (ptr.tx - ptr.x) * .1; ptr.e += (ptr.te - ptr.e) * .06;
    ctx.clearRect(0, 0, W, H);
    let below = H; const tops = [];
    for (let i = LAYERS.length - 1; i >= 0; i--) {
      const k = ease((prog - .18 - (LAYERS.length - 1 - i) * .1) / .45);
      const top = below - LAYERS[i].h * H * k; tops[i] = { top, k }; below = top;
    }
    const step = W < 700 ? 8 : 12;
    // da superfície para o fundo: cada camada mais funda pinta por cima da anterior
    for (let i = 0; i < LAYERS.length; i++) {
      const L = LAYERS[i], { top, k } = tops[i]; if (k <= 0) continue;
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W + step; x += step) ctx.lineTo(x, edge(x, top, L, t));
      ctx.lineTo(W, H); ctx.closePath();
      ctx.fillStyle = L.fill; ctx.globalAlpha = .25 + .75 * k; ctx.fill(); ctx.globalAlpha = 1;
      ctx.save(); ctx.clip();
      if (i === 1) {
        ctx.strokeStyle = 'rgba(169,187,255,.35)'; ctx.lineWidth = 1.2;
        for (const f of fibers) { const fx = f.x * W + Math.sin(t * .4 + f.y * 9) * 12, fy = top + 20 + f.y * L.h * H; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.bezierCurveTo(fx + f.l * .3, fy + f.a * 40 + 10, fx + f.l * .7, fy + f.a * 40 - 10, fx + f.l, fy + f.a * f.l * .3); ctx.stroke(); }
      }
      if (i === 2) {
        ctx.strokeStyle = 'rgba(169,187,255,.22)'; ctx.lineWidth = 1;
        for (const c of cells) { const cx = c.x * W, cy = top + 14 + c.y * L.h * H, r = 14 + c.r * 3 + Math.sin(t * .8 + c.s * 6) * 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.stroke(); }
      }
      if (i === 0) {
        ctx.fillStyle = 'rgba(17,26,46,.18)';
        for (let x = (t * 6) % 18; x < W; x += 18) { ctx.beginPath(); ctx.arc(x, edge(x, top, L, t) + 8, 1.6, 0, 6.283); ctx.fill(); }
      }
      ctx.restore();
      // rótulo: nome grande + o que a camada é
      const sm = W < 700, lx = sm ? 16 : Math.max(24, W * .045), ly = edge(lx, top, L, t), band = L.h * H;
      const ny = ly + Math.min(band * .5, sm ? 30 : 40) + (sm ? 6 : 8);
      ctx.globalAlpha = Math.min(1, k * 1.4); ctx.fillStyle = L.ink;
      ctx.font = `400 ${sm ? 22 : 30}px "Instrument Serif", "Times New Roman", serif`; ctx.fillText(L.name, lx, ny);
      ctx.font = `500 ${sm ? 11 : 13}px "Instrument Sans", system-ui, sans-serif`; ctx.globalAlpha *= .85; ctx.fillText(L.mm, lx, ny + (sm ? 16 : 20));
      ctx.globalAlpha = 1;
    }
    // folículos: raiz na derme, pelo atravessando a superfície (é o que faz o corte ler como pele)
    if (tops[1].k > .3) {
      const a = Math.min(1, (tops[1].k - .3) / .5);
      for (const hx of (W < 700 ? [.72] : [.42, .66, .88])) {
        const x = hx * W, y0 = edge(x, tops[0].top, LAYERS[0], t), root = tops[1].top + LAYERS[1].h * H * .62, sway = Math.sin(t * .9 + hx * 9) * 4;
        ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(17,26,46,.55)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x - 4, root); ctx.lineTo(x, y0 + 4); ctx.stroke();
        ctx.fillStyle = '#111a2e'; ctx.beginPath(); ctx.ellipse(x - 4, root, 7, 9, 0, 0, 6.283); ctx.fill();
        ctx.strokeStyle = '#eef1f4'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - 4, root); ctx.quadraticCurveTo(x + sway, y0 - 10, x + 8 + sway * 2, y0 - 52); ctx.stroke();
        ctx.globalAlpha = 1; ctx.lineCap = 'butt';
      }
    }
  };

  const loop = (now) => { if (!running) return; draw(now); requestAnimationFrame(loop); };
  const start = () => { if (running || reduce) return; running = true; requestAnimationFrame(loop); };
  const stop = () => { running = false; };
  let seen = false;
  const gate = () => (seen && prog > .04 ? start() : stop()); // só anima depois que a rolagem começa a revelar as camadas

  const reveal = () => {
    if (reduce) return;
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    prog = Math.min(1, Math.max(0, -r.top / span));
    const pw = Math.min(1, prog / .45);
    words.forEach((w, i) => { const o = Math.min(1, Math.max(0, pw * words.length - i)); w.style.setProperty('--o', o.toFixed(3)); });
    gate();
  };

  sec.addEventListener('pointermove', (e) => { const b = cv.getBoundingClientRect(); ptr.tx = e.clientX - b.left; if (ptr.x < -1e3) ptr.x = ptr.tx; ptr.te = 1; });
  sec.addEventListener('pointerleave', () => { ptr.te = 0; });
  if (matchMedia('(hover: hover)').matches) { const h = sec.querySelector('.pausa-hint'); if (h) h.textContent = 'Role para ver a pele, camada por camada. O cursor toca a superfície.'; }
  /* Só prepara o canvas na primeira rolagem com a seção por perto: nada pesa no carregamento
     (com reduced motion, o quadro parado é desenhado quando a seção se aproxima) */
  let near = false, booted = false;
  const go = () => {
    if (booted || !near) return; booted = true; removeEventListener('scroll', onFirst);
    addEventListener('resize', () => { build(); if (reduce) draw(0); });
    addEventListener('scroll', reveal, { passive: true });
    build(); reveal(); if (reduce) draw(0);
    new IntersectionObserver(([v]) => { seen = v.isIntersecting; gate(); }).observe(sec);
  };
  const onFirst = () => go();
  if (!reduce) addEventListener('scroll', onFirst, { passive: true });
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (reduce) go(); else if (near && scrollY > 0) go(); }, { rootMargin: '50% 0px' }).observe(sec);
})();
