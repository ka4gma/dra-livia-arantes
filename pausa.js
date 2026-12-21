/* Pausa: trama de sulcos da pele + lente de dermatoscopia que segue o cursor; frase revelada pela rolagem. */
(() => {
  const sec = document.querySelector('.pausa');
  if (!sec) return;
  const cv = sec.querySelector('.pausa-cv');
  const ctx = cv.getContext('2d');
  const words = [...sec.querySelectorAll('.pw')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0, verts = [], edges = [], pintas = [], bg = null, running = false, t0 = performance.now();
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, active: false };

  /* Trama de sulcos da pele: malha de losangos irregular, como a superfície vista de perto */
  const build = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const gap = W < 700 ? 26 : 32, cols = Math.ceil(W / gap) + 2, rows = Math.ceil(H / gap) + 2;
    verts = []; edges = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) verts.push([(i - .5 + (j % 2) * .5) * gap + (rnd() - .5) * gap * .55, (j - .5) * gap * .82 + (rnd() - .5) * gap * .45, rnd()]);
    const at = (i, j) => j * cols + i;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      if (i < cols - 1 && rnd() > .25) edges.push([at(i, j), at(i + 1, j)]);
      if (j < rows - 1) edges.push([at(i, j), at(i, j + 1)]);
      if (j < rows - 1) { const k = j % 2 ? i + 1 : i - 1; if (k >= 0 && k < cols) edges.push([at(i, j), at(k, j + 1)]); }
    }
    pintas = Array.from({ length: W < 700 ? 4 : 7 }, () => ({ x: rnd() * W, y: rnd() * H, r: 3 + rnd() * 3, k: rnd() }));
    bg = document.createElement('canvas'); bg.width = W * dpr; bg.height = H * dpr;
    const b = bg.getContext('2d'); b.setTransform(dpr, 0, 0, dpr, 0, 0);
    b.strokeStyle = 'rgba(169,187,255,.09)'; b.lineWidth = 1; b.beginPath();
    for (const [p, q] of edges) { b.moveTo(verts[p][0], verts[p][1]); b.lineTo(verts[q][0], verts[q][1]); }
    b.stroke();
    b.fillStyle = 'rgba(169,187,255,.28)';
    for (const p of pintas) { b.beginPath(); b.arc(p.x, p.y, p.r * .55, 0, 6.283); b.fill(); }
    if (!ptr.active) { ptr.x = ptr.tx = W * .5; ptr.y = ptr.ty = H * .5; }
  };

  const draw = (now) => {
    const R = Math.max(90, Math.min(170, W * .15)), Z = 2.4;
    if (!ptr.active && !reduce) { const s = (now - t0) / 1000; ptr.tx = W * (.5 + .32 * Math.sin(s * .4)); ptr.ty = H * (.55 + .25 * Math.sin(s * .65 + 1)); }
    ptr.x += (ptr.tx - ptr.x) * .12; ptr.y += (ptr.ty - ptr.y) * .12;
    ctx.clearRect(0, 0, W, H);
    if (bg) ctx.drawImage(bg, 0, 0, W, H);
    const X = (x) => ptr.x + (x - ptr.x) * Z, Y = (y) => ptr.y + (y - ptr.y) * Z, near = (x, y, m) => Math.abs(x - ptr.x) * Z < R + m && Math.abs(y - ptr.y) * Z < R + m;

    /* Dentro da lente: imagem de dermatoscopia, pele em tom quente ampliada */
    ctx.save(); ctx.beginPath(); ctx.arc(ptr.x, ptr.y, R, 0, 6.283); ctx.clip();
    const g = ctx.createRadialGradient(ptr.x - R * .2, ptr.y - R * .25, 0, ptr.x, ptr.y, R);
    g.addColorStop(0, '#9a6650'); g.addColorStop(.7, '#7d5040'); g.addColorStop(1, '#5e3a2f');
    ctx.fillStyle = g; ctx.fillRect(ptr.x - R, ptr.y - R, R * 2, R * 2);
    ctx.strokeStyle = 'rgba(40,20,14,.35)'; ctx.lineWidth = 1.4; ctx.beginPath();
    for (const [p, q] of edges) { const a = verts[p], c = verts[q]; if (!near(a[0], a[1], 60)) continue; ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(c[0]), Y(c[1])); }
    ctx.stroke();
    ctx.fillStyle = 'rgba(35,18,12,.45)';
    for (const v of verts) { if (v[2] < .45 || !near(v[0], v[1], 10)) continue; ctx.beginPath(); ctx.arc(X(v[0]), Y(v[1]), 1.4 + v[2] * 1.4, 0, 6.283); ctx.fill(); }
    for (const p of pintas) {
      if (!near(p.x, p.y, 40)) continue;
      const cx = X(p.x), cy = Y(p.y), rr = p.r * Z * 2, odd = p.k > .6;
      ctx.save(); ctx.beginPath();
      for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, w = rr * (1 + (odd ? .22 * Math.sin(a * 3 + p.k * 9) + .1 * Math.sin(a * 7) : .05 * Math.sin(a * 2))); ctx.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * w); }
      const mg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr * 1.2);
      mg.addColorStop(0, odd ? '#1c0e0a' : '#3e2219'); mg.addColorStop(.6, odd ? '#3a1f17' : '#4e2d21'); mg.addColorStop(1, 'rgba(70,40,30,.4)');
      ctx.fillStyle = mg; ctx.fill(); ctx.clip();
      /* rede de pigmento */
      ctx.strokeStyle = odd ? 'rgba(10,5,3,.6)' : 'rgba(25,12,8,.4)'; ctx.lineWidth = odd ? 1.6 : 1;
      const st = odd ? 7 : 6;
      for (let yy = -rr; yy < rr; yy += st) for (let xx = -rr; xx < rr; xx += st) { ctx.beginPath(); ctx.arc(cx + xx + (yy / st % 2) * st / 2, cy + yy, st * .38, 0, 6.283); ctx.stroke(); }
      if (odd) { ctx.fillStyle = 'rgba(90,110,150,.35)'; ctx.beginPath(); ctx.arc(cx + rr * .3, cy + rr * .2, rr * .35, 0, 6.283); ctx.fill(); }
      ctx.restore();
    }
    const v = ctx.createRadialGradient(ptr.x, ptr.y, R * .7, ptr.x, ptr.y, R);
    v.addColorStop(0, 'rgba(17,26,46,0)'); v.addColorStop(1, 'rgba(17,26,46,.55)');
    ctx.fillStyle = v; ctx.fillRect(ptr.x - R, ptr.y - R, R * 2, R * 2);
    ctx.restore();

    /* Aro do dermatoscópio com escala */
    ctx.strokeStyle = 'rgba(238,241,244,.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ptr.x, ptr.y, R, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = 'rgba(169,187,255,.55)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283 - 1.571, l = i % 6 ? 4 : 9; ctx.moveTo(ptr.x + Math.cos(a) * (R + 5), ptr.y + Math.sin(a) * (R + 5)); ctx.lineTo(ptr.x + Math.cos(a) * (R + 5 + l), ptr.y + Math.sin(a) * (R + 5 + l)); }
    ctx.stroke();
    ctx.fillStyle = 'rgba(238,241,244,.8)'; ctx.font = '600 11px "Instrument Sans", system-ui, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('10×', ptr.x + R * .72 + 12, ptr.y + R * .72 + 16);
  };

  const loop = (now) => { if (!running) return; draw(now); requestAnimationFrame(loop); };
  const start = () => { if (running || reduce) return; running = true; requestAnimationFrame(loop); };
  const stop = () => { running = false; };

  const reveal = () => {
    if (reduce) return;
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    const prog = Math.min(1, Math.max(0, -r.top / (span * .7)));
    words.forEach((w, i) => { const o = Math.min(1, Math.max(0, prog * words.length - i)); w.style.setProperty('--o', o.toFixed(3)); });
  };

  sec.addEventListener('pointermove', (e) => { const b = cv.getBoundingClientRect(); ptr.active = true; ptr.tx = e.clientX - b.left; ptr.ty = e.clientY - b.top; });
  sec.addEventListener('pointerleave', () => { ptr.active = false; t0 = performance.now(); });
  addEventListener('resize', () => { build(); if (reduce) draw(0); });
  addEventListener('scroll', reveal, { passive: true });
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(sec);
  if (matchMedia('(hover: none)').matches) { const h = sec.querySelector('.pausa-hint'); if (h) h.textContent = 'A lente percorre a pele como na consulta: poro por poro.'; }
  build(); reveal(); if (reduce) draw(0);
})();
