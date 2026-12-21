/* Pausa: grade de poros + lente de dermatoscopia que segue o cursor; frase revelada pela rolagem. */
(() => {
  const sec = document.querySelector('.pausa');
  if (!sec) return;
  const cv = sec.querySelector('.pausa-cv');
  const ctx = cv.getContext('2d');
  const words = [...sec.querySelectorAll('.pw')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0, dots = [], pintas = [], running = false, t0 = performance.now();
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, active: false };

  const build = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gap = W < 700 ? 18 : 22; dots = [];
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2 + ((y / gap) % 2) * gap / 2; x < W; x += gap) dots.push([x, y, .6 + Math.random() * .9]);
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    pintas = Array.from({ length: W < 700 ? 5 : 9 }, () => ({ x: rnd() * W, y: rnd() * H, r: 3 + rnd() * 4, k: rnd() }));
    if (!ptr.active) { ptr.x = ptr.tx = W * .5; ptr.y = ptr.ty = H * .5; }
  };

  const draw = (now) => {
    const R = Math.max(90, Math.min(180, W * .16)), Z = 2.1;
    if (!ptr.active && !reduce) { const s = (now - t0) / 1000; ptr.tx = W * (.5 + .32 * Math.sin(s * .45)); ptr.ty = H * (.5 + .28 * Math.sin(s * .7 + 1)); }
    ptr.x += (ptr.tx - ptr.x) * .12; ptr.y += (ptr.ty - ptr.y) * .12;
    ctx.clearRect(0, 0, W, H);
    // fora da lente
    ctx.fillStyle = 'rgba(169,187,255,.22)';
    for (const [x, y, r] of dots) {
      const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy);
      if (d < R) continue;
      const push = d < R * 1.6 ? (1 - (d - R) / (R * .6)) * 6 : 0;
      ctx.beginPath(); ctx.arc(x + dx / d * push, y + dy / d * push, r, 0, 6.283); ctx.fill();
    }
    for (const p of pintas) { const d = Math.hypot(p.x - ptr.x, p.y - ptr.y); if (d < R) continue; ctx.fillStyle = 'rgba(169,187,255,.38)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * .6, 0, 6.283); ctx.fill(); }
    // dentro da lente (ampliado)
    ctx.save(); ctx.beginPath(); ctx.arc(ptr.x, ptr.y, R, 0, 6.283); ctx.clip();
    const g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, R); g.addColorStop(0, 'rgba(47,79,216,.35)'); g.addColorStop(1, 'rgba(17,26,46,.2)');
    ctx.fillStyle = g; ctx.fillRect(ptr.x - R, ptr.y - R, R * 2, R * 2);
    ctx.fillStyle = 'rgba(238,241,244,.75)';
    for (const [x, y, r] of dots) { const dx = x - ptr.x, dy = y - ptr.y; if (Math.abs(dx) * Z > R + 8 || Math.abs(dy) * Z > R + 8) continue; ctx.beginPath(); ctx.arc(ptr.x + dx * Z, ptr.y + dy * Z, r * Z * .8, 0, 6.283); ctx.fill(); }
    for (const p of pintas) {
      const dx = p.x - ptr.x, dy = p.y - ptr.y; if (Math.hypot(dx, dy) * Z > R + 30) continue;
      const cx = ptr.x + dx * Z, cy = ptr.y + dy * Z, rr = p.r * Z * 1.6;
      ctx.fillStyle = p.k > .7 ? '#a9bbff' : '#2f4fd8'; ctx.beginPath();
      for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.283, w = rr * (1 + .18 * Math.sin(a * 3 + p.k * 9)); ctx.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * w); }
      ctx.fill();
    }
    ctx.restore();
    // aro da lente
    ctx.strokeStyle = 'rgba(238,241,244,.85)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ptr.x, ptr.y, R, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = 'rgba(238,241,244,.25)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(ptr.x, ptr.y, R + 6, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = 'rgba(238,241,244,.5)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ptr.x - 10, ptr.y); ctx.lineTo(ptr.x + 10, ptr.y); ctx.moveTo(ptr.x, ptr.y - 10); ctx.lineTo(ptr.x, ptr.y + 10); ctx.stroke();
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
