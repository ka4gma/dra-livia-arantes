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

/* Mito ou verdade: palpite, revelação e placar */
(() => {
  const items = [...document.querySelectorAll('.qz')]; if (!items.length) return;
  document.documentElement.classList.add('js');
  const hitEl = document.querySelector('.qz-hit'), bars = [...document.querySelectorAll('.qz-bars i')], reset = document.querySelector('.qz-reset');
  const score = () => {
    const done = items.filter((q) => q.classList.contains('done')), hits = done.filter((q) => q.classList.contains('right'));
    hitEl.textContent = hits.length;
    bars.forEach((b, k) => { const c = items[k].classList; b.className = !c.contains('done') ? '' : c.contains('right') ? 'hit' : 'miss'; });
    reset.hidden = done.length < items.length;
  };
  /* A resposta cresce até a altura final em vez de empurrar a lista de uma vez */
  const abre = (q) => {
    const a = q.querySelector('.q-ans');
    if (!a.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gap = parseFloat(getComputedStyle(q).rowGap) || 0, pad = getComputedStyle(a).paddingTop, h = a.offsetHeight;
    a.style.overflow = 'hidden';
    a.animate([{ height: 0, paddingTop: 0, marginTop: -gap + 'px', opacity: 0 }, { opacity: 0, offset: .3 }, { height: h + 'px', paddingTop: pad, marginTop: 0, opacity: 1 }],
      { duration: 450, easing: 'cubic-bezier(.22, 1, .36, 1)' }).finished.finally(() => { a.style.overflow = ''; });
  };
  items.forEach((q) => q.querySelectorAll('.q-b').forEach((b) => b.addEventListener('click', () => {
    const ok = b.value === q.dataset.a;
    q.classList.add('done'); q.classList.toggle('right', ok);
    q.querySelectorAll('.q-b').forEach((x) => { x.disabled = true; x.classList.toggle('is-pick', x === b); });
    q.querySelector('.q-fb').textContent = ok ? 'Você acertou' : 'Não foi dessa vez';
    score(); abre(q);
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
    c.addEventListener('click', () => { if (c.classList.contains('is-on')) return; on(c); if (matchMedia('(max-width: 1100px)').matches) setTimeout(() => c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 620); }); /* toque no celular abre o card */
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on(c); } });
    c.addEventListener('pointerleave', () => clearTimeout(timer));
    c.addEventListener('focus', () => on(c));
  });
})();

/* Hero: ponto de exame. Mouse e foco abrem; toque e clique alternam; Esc fecha */
(() => {
  const b = document.querySelector('.exame'); if (!b) return;
  const set = (on) => b.setAttribute('aria-expanded', on);
  let viaToque = false;
  b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') set(true); });
  b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') set(false); });
  b.addEventListener('pointerdown', (e) => { viaToque = e.pointerType !== 'mouse'; });
  b.addEventListener('click', (e) => { if (viaToque || e.detail === 0) set(b.getAttribute('aria-expanded') !== 'true'); viaToque = false; });
  b.addEventListener('blur', () => set(false));
  b.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
})();

/* Mural: toque escolhe a faixa em destaque */
(() => {
  const li = [...document.querySelectorAll('.mu-faixas li')];
  li.forEach((x) => x.querySelector('button').addEventListener('click', () => li.forEach((y) => { y.classList.toggle('on', y === x); y.firstElementChild.setAttribute('aria-pressed', y === x); })));
})();
