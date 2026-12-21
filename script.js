// Marcações de prévia
const toggle = document.querySelector('.preview-toggle');
toggle?.addEventListener('click', () => {
  const hidden = document.body.classList.toggle('hide-tags');
  toggle.setAttribute('aria-pressed', String(!hidden));
  toggle.textContent = hidden ? 'Mostrar marcações' : 'Ocultar marcações';
});

// Botão: rótulo duplicado que rola no hover; a cópia é só visual
document.querySelectorAll('.btn').forEach((b) => {
  const html = b.innerHTML;
  b.innerHTML = `<span class="janela"><span class="rolo">${html}</span><span class="rolo copia" aria-hidden="true">${html}</span></span>`;
});

// Autoexame ABCDE: uma pinta só, que se transforma para mostrar cada critério.
// O contorno é uma lista de raios (um por ângulo) interpolada entre os estados.
(() => {
  const root = document.querySelector('.ab-stage'); if (!root) return;
  const N = 72, TAU = Math.PI * 2;
  const shape = (f) => Array.from({ length: N }, (_, i) => f(i / N * TAU));
  const S = {
    A: shape((t) => 36 + 16 * Math.pow(Math.max(0, Math.cos(t - .5)), 2) - 7 * Math.pow(Math.max(0, Math.cos(t + 2.4)), 2) + 3 * Math.sin(2 * t)),
    B: shape((t) => 38 + 5 * Math.sin(11 * t) + 3 * Math.sin(17 * t + 1) + 2 * Math.sin(5 * t)),
    C: shape((t) => 38 + 2 * Math.sin(3 * t)),
    D: shape((t) => 56 + 2.5 * Math.sin(3 * t + .4)),
    E: shape((t) => 50 + 7 * Math.sin(2 * t + .8) + 3 * Math.sin(5 * t)),
  };
  const CRIT = [
    { l: 'A', name: 'Assimetria', desc: 'Dobre a pinta ao meio pela linha: as duas metades não se espelham.' },
    { l: 'B', name: 'Bordas', desc: 'O contorno fica serrilhado, com pontas, ou se mistura com a pele em volta.' },
    { l: 'C', name: 'Cor', desc: 'Mais de um tom na mesma pinta: marrom, preto, vermelho ou azulado.' },
    { l: 'D', name: 'Diâmetro', desc: 'Maior que 6 mm, mais ou menos o tamanho de uma borracha de lápis.' },
    { l: 'E', name: 'Evolução', desc: 'A mesma pinta mudou de tamanho, cor ou forma de um mês para outro.' },
  ];
  const mole = root.querySelector('.ab-mole'), halo = root.querySelector('.ab-halo'), clip = root.querySelector('.ab-clip');
  const tabs = root.querySelector('.ab-tabs'), letter = root.querySelector('.ab-letter'), name = root.querySelector('.ab-name'), desc = root.querySelector('.ab-desc');
  const ansBtns = [...root.querySelectorAll('.ab-b')];
  const ans = Array(5).fill(null);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = S.A.slice(), idx = 0, raf = 0;

  const path = (r) => r.map((v, i) => { const t = i / N * TAU; return `${i ? 'L' : 'M'}${(100 + Math.cos(t) * v).toFixed(1)} ${(100 + Math.sin(t) * v).toFixed(1)}`; }).join('') + 'Z';
  const paint = (r) => { const d = path(r); mole.setAttribute('d', d); halo.setAttribute('d', d); clip.setAttribute('d', d); };
  const morph = (to) => {
    cancelAnimationFrame(raf);
    if (still) { cur = to.slice(); paint(cur); return; }
    const from = cur.slice(), t0 = performance.now(), D = 700;
    const step = (n) => {
      const k = Math.min(1, (n - t0) / D), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      cur = from.map((v, i) => v + (to[i] - v) * e); paint(cur);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  tabs.innerHTML = CRIT.map((c, i) => `<button type="button" role="tab" class="ab-tab" id="abt${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span>${c.l}</span><i aria-hidden="true"></i><span class="sr-only">${c.name}</span></button>`).join('');
  const tabEls = [...tabs.children];

  const resN = document.querySelector('.res-n'), resTitle = document.querySelector('.res-title'), resText = document.querySelector('.res-text');
  const result = () => {
    const n = ans.filter((v) => v === true).length, done = ans.filter((v) => v !== null).length;
    resN.textContent = n;
    document.querySelectorAll('.res-bars i').forEach((b, k) => { b.style.background = k < n ? 'var(--light-accent)' : ''; });
    if (done < 5 && n === 0) { resTitle.textContent = done ? `${done} de 5 respondidas` : 'Responda as cinco letras'; resText.textContent = 'Use boa luz e um espelho. Se tiver mais de uma pinta, repita para cada uma.'; }
    else if (n === 0) { resTitle.textContent = 'Nenhum sinal de atenção'; resText.textContent = 'Repita o autoexame uma vez por mês e fotografe a pinta para comparar depois.'; }
    else if (n === 1) { resTitle.textContent = 'Um sinal merece atenção'; resText.textContent = 'Provavelmente não é grave, mas vale mostrar essa pinta na consulta. Fotografe hoje para comparar depois.'; }
    else { resTitle.textContent = `${n} sinais na mesma pinta`; resText.textContent = 'Marque uma consulta nas próximas semanas. Com a dermatoscopia, o exame leva poucos minutos e tira a dúvida.'; }
    const r = document.querySelector('.abcde-result'); r.classList.toggle('alert', n > 1); r.classList.remove('bump'); void r.offsetWidth; r.classList.add('bump');
  };

  const go = (i, focus) => {
    idx = i; const c = CRIT[i];
    root.dataset.k = c.l;
    tabEls.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    letter.textContent = c.l; name.textContent = c.name; desc.textContent = c.desc;
    tabs.nextElementSibling.setAttribute('aria-labelledby', 'abt' + i);
    ansBtns.forEach((b) => b.setAttribute('aria-pressed', String(ans[i] === (b.value === 'sim'))));
    root.querySelector('.ab-body').classList.remove('swap'); void letter.offsetWidth; root.querySelector('.ab-body').classList.add('swap');
    morph(S[c.l]);
    if (focus) tabEls[i].focus();
  };
  tabEls.forEach((t, i) => {
    t.addEventListener('click', () => go(i));
    t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go((i + (e.key === 'ArrowRight' ? 1 : 4)) % 5, true); } });
  });
  ansBtns.forEach((b) => b.addEventListener('click', () => {
    ans[idx] = b.value === 'sim';
    tabEls[idx].dataset.a = b.value;
    ansBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    result();
    const next = ans.findIndex((v, k) => v === null && k > idx);
    if (next > -1) setTimeout(() => go(next), still ? 0 : 450);
  }));
  paint(cur); go(0);
})();

// Formulário de estudo: envio desativado (motion.js cuida da validação quando houver movimento)
document.querySelector('.contact-card')?.addEventListener('submit', (e) => {
  e.preventDefault();
  e.currentTarget.querySelector('.form-msg').textContent = 'Prévia de estudo: o envio está desativado. Nada foi enviado.';
});

/* Regra anti-órfãs: une as duas últimas palavras de cada bloco de texto */
(() => {
  const sel = 'h1,h2,h3,p,li,dd,dt,summary .q-t,.q-t,.q-x,figcaption,blockquote,label,.btn .rolo,.ab-desc';
  const fix = (el) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null, n;
    while ((n = w.nextNode())) if (n.data.trim()) last = n;
    if (!last) return;
    const t = last.data.replace(/\s+$/, '');
    const i = t.lastIndexOf(' ');
    if (i > 0 && t.slice(i + 1).length < 16) last.data = t.slice(0, i) + '\u00A0' + t.slice(i + 1) + last.data.slice(t.length);
  };
  document.querySelectorAll(sel).forEach(fix);
})();

/* Depoimentos: seletor + troca automática (pausa em hover/foco; sem auto com reduced motion) */
(() => {
  const pick = [...document.querySelectorAll('.rp')]; if (!pick.length) return;
  const stage = document.querySelector('.rev-stage');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DUR = 7000; let i = 0, t0 = 0, held = false, seen = false, raf;
  const show = (n) => {
    i = (n + pick.length) % pick.length; t0 = performance.now();
    pick.forEach((b, k) => {
      const on = k === i, fig = document.getElementById(b.getAttribute('aria-controls'));
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
      fig.hidden = !on; fig.classList.toggle('is-on', on);
      b.querySelector('.rp-bar').style.transform = on && !still ? 'scaleX(0)' : '';
    });
  };
  pick.forEach((b, k) => b.addEventListener('click', () => { show(k); }));
  if (still) return;
  ['pointerenter', 'focusin'].forEach((e) => stage.addEventListener(e, () => { held = true; }));
  ['pointerleave', 'focusout'].forEach((e) => stage.addEventListener(e, () => { held = false; t0 = performance.now() - (parseFloat(stage.dataset.p) || 0) * DUR; }));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { t0 = performance.now() - (parseFloat(stage.dataset.p) || 0) * DUR; if (!raf) raf = requestAnimationFrame(tick); } }).observe(stage);
  function tick(n) {
    if (seen && !held && !document.hidden) {
      const p = Math.min(1, (n - t0) / DUR); stage.dataset.p = p;
      pick[i].querySelector('.rp-bar').style.transform = `scaleX(${p})`;
      if (p >= 1) show(i + 1);
    } else if (held || !seen) t0 = n - (parseFloat(stage.dataset.p) || 0) * DUR;
    raf = seen ? requestAnimationFrame(tick) : 0; // fora da tela, o laço para
  }
  show(0);
})();

/* Mito ou verdade: palpite, revelação e placar */
(() => {
  const items = [...document.querySelectorAll('.qz')]; if (!items.length) return;
  document.documentElement.classList.add('js');
  const hitEl = document.querySelector('.qz-hit'), bars = [...document.querySelectorAll('.qz-bars i')], reset = document.querySelector('.qz-reset');
  const score = () => {
    const done = items.filter((q) => q.classList.contains('done')), hits = done.filter((q) => q.classList.contains('right'));
    hitEl.textContent = hits.length;
    bars.forEach((b, k) => { b.className = k < hits.length ? 'hit' : k < done.length ? 'miss' : ''; });
    reset.hidden = done.length < items.length;
  };
  items.forEach((q) => q.querySelectorAll('.q-b').forEach((b) => b.addEventListener('click', () => {
    const ok = b.value === q.dataset.a;
    q.classList.add('done'); q.classList.toggle('right', ok);
    q.querySelectorAll('.q-b').forEach((x) => { x.disabled = true; x.classList.toggle('is-pick', x === b); });
    q.querySelector('.q-fb').textContent = ok ? 'Você acertou' : 'Não foi dessa vez';
    score();
  })));
  reset.addEventListener('click', () => {
    items.forEach((q) => { q.classList.remove('done', 'right'); q.querySelector('.q-fb').textContent = ''; q.querySelectorAll('.q-b').forEach((x) => { x.disabled = false; x.classList.remove('is-pick'); }); });
    score(); items[0].querySelector('.q-b').focus();
  });
})();

/* Sinais: o card em foco (mouse ou teclado) expande e mostra a foto */
(() => {
  const cards = [...document.querySelectorAll('.sign-list li')]; if (!cards.length) return;
  const on = (c) => cards.forEach((x) => x.classList.toggle('is-on', x === c));
  /* Intenção do cursor: só abre se ele ficar 250 ms no card (passar por cima não dispara) */
  let timer = 0;
  cards.forEach((c) => {
    c.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => on(c), 250); });
    c.addEventListener('click', () => { if (c.classList.contains('is-on')) return; on(c); if (matchMedia('(max-width: 900px)').matches) setTimeout(() => c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 620); }); /* toque no celular abre o card */
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on(c); } });
    c.addEventListener('pointerleave', () => clearTimeout(timer));
    c.addEventListener('focus', () => on(c));
  });
})();


/* Recorte do ARANTES em volta da cabeça da médica */
(()=>{const m=document.querySelector('.hero-mark'),i=document.querySelector('.hero-pessoa img');if(!m||!i)return;
const HX=.545,HY=.18,HR=.165;
const f=()=>{const a=m.getBoundingClientRect(),b=i.getBoundingClientRect();if(!b.width)return;
m.style.setProperty('--hx',(b.left+b.width*HX-a.left)+'px');m.style.setProperty('--hy',(b.top+b.height*HY-a.top)+'px');m.style.setProperty('--hr',(b.width*HR)+'px');m.classList.add('wrap');};
i.complete?f():i.addEventListener('load',f);addEventListener('resize',f);})();
