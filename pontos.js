/* Depoimentos: 212 avaliações, 212 pontos. De longe formam o 4,9; na rolagem se soltam e viram poros,
   e um ponto cresce ao lado de cada depoimento. Coordenadas geradas por docs/pontos-49.cjs. */
(() => {
  const sec = document.querySelector('.reviews'), num = sec?.querySelector('.rev-num'), cv = sec?.querySelector('.rv-cv'); if (!cv) return;
  const P = [196,0,224,0,532,0,560,0,588,0,616,0,644,0,182,24,210,24,518,24,546,24,574,24,602,24,630,24,658,24,168,48,196,48,504,48,532,48,644,48,672,48,154,73,182,73,490,73,518,73,658,73,686,73,140,97,168,97,476,97,504,97,532,97,644,97,672,97,700,97,126,121,154,121,462,121,490,121,518,121,658,121,686,121,714,121,112,145,140,145,196,145,224,145,476,145,504,145,532,145,644,145,672,145,700,145,98,170,126,170,182,170,210,170,462,170,490,170,518,170,658,170,686,170,714,170,84,194,112,194,168,194,196,194,224,194,476,194,504,194,532,194,644,194,672,194,700,194,70,218,98,218,182,218,210,218,490,218,518,218,658,218,686,218,714,218,56,242,84,242,168,242,196,242,224,242,504,242,532,242,644,242,672,242,700,242,42,267,70,267,182,267,210,267,518,267,546,267,630,267,658,267,686,267,28,291,56,291,168,291,196,291,224,291,532,291,560,291,588,291,616,291,644,291,672,291,700,291,14,315,42,315,70,315,98,315,126,315,154,315,182,315,210,315,238,315,266,315,574,315,630,315,658,315,686,315,0,339,28,339,56,339,84,339,112,339,140,339,168,339,196,339,224,339,252,339,280,339,644,339,672,339,14,364,42,364,70,364,98,364,126,364,154,364,182,364,210,364,238,364,266,364,630,364,658,364,168,388,196,388,224,388,616,388,644,388,182,412,210,412,602,412,630,412,168,436,196,436,224,436,336,436,364,436,392,436,588,436,616,436,182,461,210,461,322,461,350,461,378,461,406,461,546,461,574,461,602,461,112,485,140,485,168,485,196,485,224,485,252,485,336,485,364,485,392,485,504,485,532,485,560,485,588,485,126,509,154,509,182,509,210,509,238,509,266,509,350,509,378,509,406,509,490,509,518,509,546,509,364,533,392,533,350,558,378,558,336,582,364,582,322,606,350,606], W = 714, PASSO = 28, N = P.length / 2;
  const anima = document.documentElement.classList.contains('m');
  sec.classList.add('pontos');
  const poros = [...sec.querySelectorAll('.rv-poro')], ctx = cv.getContext('2d');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  /* Sorteia a ordem; os 3 primeiros são os que crescem, os 15 últimos não deram cinco estrelas */
  const ordem = Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; }
  /* Os que crescem saem da borda esquerda do 4: descem reto, sem cruzar as frases */
  const esq = Array.from({ length: N }, (_, i) => i).sort((a, b) => P[a * 2] - P[b * 2]);
  [0, 3, 6].forEach((e, i) => { const j = ordem.indexOf(esq[e]); [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; });
  const pts = ordem.map((o, i) => ({ u: P[o * 2], v: P[o * 2 + 1], g: i % 3, big: i < 3, claro: i >= N - 15, at: rnd() }));
  const prog = [0, 0, 0];
  let w = 0, vh = 0, esc = 1, raf = 0, visivel = false;

  const medir = () => {
    const s = sec.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    w = s.width; vh = cv.clientHeight; cv.width = w * dpr; cv.height = vh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = num.getBoundingClientRect(); esc = n.width / (W + PASSO);
    pts.forEach((p) => { p.x0 = n.left - s.left + (p.u + PASSO / 2) * esc; p.y0 = n.top - s.top + (p.v + PASSO / 2) * esc; });
    if (!anima) return;
    poros.forEach((el, g) => {
      const r = el.getBoundingClientRect(), L = r.left - s.left, T = r.top - s.top, R = Math.min(r.width, r.height) * .3, postos = [];
      el._y = T; seed = 101 + g * 13;
      const cx = L + r.width * (r.width > r.height * 2 ? .14 : .42), cy = T + r.height * .5;
      pts.filter((p) => p.g === g).forEach((p) => {
        p.raio = p.big ? R * .62 : 0;
        if (p.big) { p.x1 = cx; p.y1 = cy; return; }
        let melhor = null, dist = -1; /* melhor de 10 sorteios: espaçamento irregular, como poros */
        for (let k = 0; k < 10; k++) {
          const x = L + rnd() * r.width, y = T + rnd() * r.height;
          const d = Math.min(Math.hypot(x - cx, y - cy) - R * .75, ...postos.map((q) => Math.hypot(x - q[0], y - q[1])));
          if (d > dist) { dist = d; melhor = [x, y]; }
        }
        postos.push(melhor); [p.x1, p.y1] = melhor;
      });
    });
  };

  const suave = (t) => t * t * (3 - 2 * t);
  const quadro = () => {
    raf = 0; const topo = sec.getBoundingClientRect().top, off = Math.min(Math.max(-topo, 0), Math.max(sec.offsetHeight - vh, 0)); let mexe = false;
    ctx.clearRect(0, 0, w, vh);
    if (anima) poros.forEach((el, g) => {
      const alvo = Math.min(1, Math.max(0, (innerHeight * .92 - (el._y + topo)) / (innerHeight * .42)));
      const d = alvo - prog[g]; prog[g] += Math.abs(d) < .002 ? d : d * .14; if (d) mexe = true;
    });
    const r0 = PASSO * .4 * esc;
    for (const p of pts) {
      const t = suave(Math.min(1, Math.max(0, prog[p.g] * 1.4 - p.at * .4)));
      const x = t ? p.x0 + (p.x1 - p.x0) * t : p.x0, y = (t ? p.y0 + (p.y1 - p.y0) * t : p.y0) - off;
      const r = p.big ? r0 + (p.raio - r0) * t : r0 + (Math.min(r0, 3) - r0) * t;
      if (y < -r || y > vh + r) continue;
      ctx.globalAlpha = p.big && w > 600 ? 1 : (p.big ? 1 : 1 - .5 * t) * (1 - .8 * Math.sin(Math.PI * t)); /* quase some no trajeto, para não sujar o texto */ ctx.fillStyle = p.claro ? '#a9bbff' : '#2f4fd8';
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    if (mexe && visivel) pedir();
  };
  const pedir = () => { if (!raf) raf = requestAnimationFrame(quadro); };
  const refazer = () => { medir(); pedir(); };
  new IntersectionObserver((e) => { visivel = e[0].isIntersecting; if (visivel) refazer(); }, { rootMargin: '200px' }).observe(sec);
  new ResizeObserver(() => { if (visivel) refazer(); }).observe(sec);
  addEventListener('scroll', () => { if (visivel) pedir(); }, { passive: true });

  /* A frase abre quando chega à altura de leitura */
  if (anima) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top >= 0) return;
      e.target.classList.add('on'); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -32% 0px', threshold: .15 });
    sec.querySelectorAll('.rv-txt').forEach((el) => io.observe(el));
  }
})();
