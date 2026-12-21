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

// Autoexame ABCDE: cada critério mostra um sinal comum (esq.) e um que pede atenção (dir.)
const T = 'font-family:Instrument Sans,sans-serif;font-size:6px;letter-spacing:.04em';
const mole = (id, c1, c2) => `<radialGradient id="${id}" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
const defs = (k) => `<defs>${mole(k + 'm', '#7a4a35', '#4a2a1d')}<filter id="${k}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`;
const CRIT = [
  { l: 'A', name: 'Assimetria', desc: 'Dobre a pinta ao meio: uma metade não espelha a outra.',
    svg: (k) => `${defs(k)}<circle cx="27" cy="28" r="12" fill="url(#${k}m)"/><path d="M27 11v34" stroke="#fff" stroke-width="1" stroke-dasharray="2.5 2"/>
      <path d="M66 17c8-3 13 2 12 9-1 5 7 9 4 15-3 5-10 4-15 2-6-2-10-7-9-13 1-7 3-11 8-13Z" fill="url(#${k}m)"/><path d="M70 9v38" stroke="#fff" stroke-width="1" stroke-dasharray="2.5 2"/>` },
  { l: 'B', name: 'Bordas', desc: 'Contorno serrilhado, com pontas ou que se mistura com a pele.',
    svg: (k) => `${defs(k)}<circle cx="27" cy="28" r="12" fill="url(#${k}m)"/>
      <path d="M70 14l3 5 5-2 0 6 6 1-3 5 4 5-6 1 1 6-6-2-3 5-3-5-6 2 1-6-6-2 4-4-3-6 6 0 0-6 5 2Z" fill="url(#${k}m)" filter="url(#${k}b)"/><path d="M70 17l3 4 4-1v5l5 1-2 4 3 4-5 1 1 5-5-2-3 4-2-4-5 1 1-5-5-1 3-4-2-4 5-1v-4l4 1Z" fill="url(#${k}m)"/>` },
  { l: 'C', name: 'Cor', desc: 'Mais de um tom na mesma pinta: marrom, preto, vermelho ou azulado.',
    svg: (k) => `${defs(k)}<circle cx="27" cy="28" r="12" fill="url(#${k}m)"/>
      <circle cx="70" cy="28" r="13" fill="#8a5a40"/><path d="M62 22c4-5 10-4 12 0s-2 8-7 8-7-4-5-8Z" fill="#241510"/><circle cx="76" cy="33" r="4.5" fill="#b05a4a" filter="url(#${k}b)"/><circle cx="66" cy="34" r="3.5" fill="#5d6b86" opacity=".9" filter="url(#${k}b)"/>` },
  { l: 'D', name: 'Diâmetro', desc: 'Maior que 6 mm, o tamanho de uma borracha de lápis.',
    svg: (k) => `${defs(k)}<circle cx="27" cy="27" r="5" fill="url(#${k}m)"/><path d="M22 40h10M22 38v4M32 38v4" stroke="#26324d" stroke-width=".7"/><text x="27" y="49" text-anchor="middle" fill="#4c576c" style="${T}">3 mm</text>
      <circle cx="70" cy="25" r="13" fill="url(#${k}m)"/><path d="M57 43h26M57 41v4M83 41v4" stroke="#2f4fd8" stroke-width=".8"/><text x="70" y="52" text-anchor="middle" fill="#2f4fd8" style="${T}">+6 mm</text>` },
  { l: 'E', name: 'Evolução', desc: 'A mesma pinta mudou de tamanho, cor ou forma em poucos meses.',
    svg: (k) => `${defs(k)}<circle cx="27" cy="27" r="7" fill="url(#${k}m)"/><text x="27" y="49" text-anchor="middle" fill="#4c576c" style="${T}">jan</text>
      <path d="M40 27h14m-4-3 4 3-4 3" stroke="#26324d" stroke-width=".8" fill="none"/>
      <path d="M68 13c9 0 15 6 14 14s-5 13-13 13-14-6-13-14 3-13 12-13Z" fill="url(#${k}m)"/><circle cx="73" cy="23" r="4" fill="#241510"/><text x="70" y="52" text-anchor="middle" fill="#2f4fd8" style="${T}">jun</text>` },
];
const critList = document.querySelector('.crit');
const resN = document.querySelector('.res-n');
const resTitle = document.querySelector('.res-title');
const resText = document.querySelector('.res-text');
if (critList) {
  CRIT.forEach((c, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" class="crit-btn" aria-pressed="false">
      <span class="crit-top"><span class="crit-letter" aria-hidden="true">${c.l}</span><span class="crit-box" aria-hidden="true"><svg viewBox="0 0 12 12" width="11" height="11"><path d="m2.5 6.3 2.3 2.2 4.7-5" fill="none" stroke="#fff" stroke-width="1.6"/></svg></span></span>
      <span class="crit-fig"><svg class="crit-svg" viewBox="0 0 100 60" aria-hidden="true" focusable="false">${c.svg('cr' + i)}</svg><span class="crit-legend" aria-hidden="true"><span>comum</span><span>atenção</span></span></span>
      <span class="crit-name">${c.name}</span><span class="crit-desc">${c.desc}</span>
    </button>`;
    critList.appendChild(li);
  });
  const btns = [...critList.querySelectorAll('.crit-btn')];
  const update = () => {
    const n = btns.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
    resN.textContent = n; document.querySelectorAll('.res-bars i').forEach((i, k) => { i.style.background = k < n ? 'var(--light-accent)' : ''; });
    if (n === 0) { resTitle.textContent = 'Nenhum sinal marcado'; resText.textContent = 'Repita o autoexame uma vez por mês, com boa luz e um espelho para as costas.'; }
    else if (n === 1) { resTitle.textContent = 'Um sinal merece atenção'; resText.textContent = 'Provavelmente não é grave, mas vale mostrar essa pinta na consulta. Fotografe hoje para comparar depois.'; }
    else { resTitle.textContent = `${n} sinais na mesma pinta`; resText.textContent = 'Marque uma consulta nas próximas semanas. Com a dermatoscopia, o exame leva poucos minutos e tira a dúvida.'; }
    const r = document.querySelector('.abcde-result'); r.classList.toggle('alert', n > 1); r.classList.remove('bump'); void r.offsetWidth; r.classList.add('bump');
  };
  btns.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); update(); }));
}

// Formulário de estudo: envio desativado (motion.js cuida da validação quando houver movimento)
document.querySelector('.contact-card')?.addEventListener('submit', (e) => {
  e.preventDefault();
  e.currentTarget.querySelector('.form-msg').textContent = 'Prévia de estudo: o envio está desativado. Nada foi enviado.';
});

/* Regra anti-órfãs: une as duas últimas palavras de cada bloco de texto */
(() => {
  const sel = 'h1,h2,h3,p,li,dd,dt,summary .q-t,.q-t,.q-x,figcaption,blockquote,label,.btn .rolo,.crit-desc';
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

/* Escala da lente da hero: 72 marcas, maiores a cada 6 */
(() => {
  const g = document.querySelector('.ln-ticks'); if (!g) return;
  let h = '';
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r1 = 97, r2 = i % 6 ? 93.5 : 89; h += `<line x1="${100 + Math.cos(a) * r1}" y1="${100 + Math.sin(a) * r1}" x2="${100 + Math.cos(a) * r2}" y2="${100 + Math.sin(a) * r2}"/>`; }
  g.innerHTML = h;
})();
