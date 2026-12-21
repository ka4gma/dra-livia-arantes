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
const SKIN = '#e9c3ae', MOLE = '#5a3527', DARK = '#2b1712';
const CRIT = [
  { l: 'A', name: 'Assimetria', desc: 'Uma metade não espelha a outra.',
    svg: `<circle cx="28" cy="30" r="11" fill="${MOLE}"/><path d="M70 18c10-2 16 6 13 14s-4 13-12 12-15-2-14-11 4-13 13-15Z" fill="${MOLE}"/>` },
  { l: 'B', name: 'Bordas', desc: 'Contorno irregular, serrilhado ou borrado.',
    svg: `<circle cx="28" cy="30" r="11" fill="${MOLE}"/><path d="M72 18l4 4 5-1 1 5 4 3-3 4 2 5-5 1-2 5-5-2-4 3-3-4-5-1 1-5-3-4 4-3 0-5 5 0 3-4Z" fill="${MOLE}"/>` },
  { l: 'C', name: 'Cor', desc: 'Mais de um tom: marrom, preto, vermelho ou azulado.',
    svg: `<circle cx="28" cy="30" r="11" fill="${MOLE}"/><circle cx="72" cy="30" r="13" fill="${MOLE}"/><circle cx="68" cy="26" r="5" fill="${DARK}"/><circle cx="77" cy="34" r="4" fill="#a24a3c"/><circle cx="74" cy="25" r="2.5" fill="#4b5a73"/>` },
  { l: 'D', name: 'Diâmetro', desc: 'Maior que 6 mm, o tamanho de uma borracha de lápis.',
    svg: `<circle cx="28" cy="30" r="6" fill="${MOLE}"/><circle cx="72" cy="30" r="14" fill="${MOLE}"/><path d="M58 50h28M58 47v6M86 47v6" stroke="currentColor" stroke-width="1"/>` },
  { l: 'E', name: 'Evolução', desc: 'Mudou de tamanho, cor ou forma, coça ou sangra.',
    svg: `<circle cx="28" cy="30" r="9" fill="${MOLE}"/><path d="M42 30h12m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1" fill="none"/><path d="M71 17c9 0 15 6 14 14s-6 13-14 12-14-5-13-13 4-13 13-13Z" fill="${MOLE}"/><circle cx="75" cy="26" r="4" fill="${DARK}"/>` },
];
const critList = document.querySelector('.crit');
const resN = document.querySelector('.res-n');
const resTitle = document.querySelector('.res-title');
const resText = document.querySelector('.res-text');
if (critList) {
  CRIT.forEach((c) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" class="crit-btn" aria-pressed="false">
      <span class="crit-top"><span class="crit-letter" aria-hidden="true">${c.l}</span><span class="crit-box" aria-hidden="true"><svg viewBox="0 0 12 12" width="11" height="11"><path d="m2.5 6.3 2.3 2.2 4.7-5" fill="none" stroke="#1a1011" stroke-width="1.6"/></svg></span></span>
      <svg class="crit-svg" viewBox="0 0 100 60" aria-hidden="true" focusable="false"><rect width="100" height="60" rx="8" fill="${SKIN}" opacity=".16"/>${c.svg}</svg>
      <span><span class="crit-name">${c.name}</span><span class="crit-desc"> ${c.desc}</span></span>
    </button>`;
    critList.appendChild(li);
  });
  const btns = [...critList.querySelectorAll('.crit-btn')];
  const update = () => {
    const n = btns.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
    resN.textContent = n;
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
  const sel = 'h1,h2,h3,p,li,dd,dt,summary .q-t,figcaption,blockquote,label,.btn .rolo,.crit-desc';
  document.querySelectorAll(sel).forEach((el) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null, n;
    while ((n = w.nextNode())) if (n.data.trim()) last = n;
    if (!last) return;
    const t = last.data.replace(/\s+$/, '');
    const i = t.lastIndexOf(' ');
    if (i > 0 && t.slice(i + 1).length < 16) last.data = t.slice(0, i) + '\u00A0' + t.slice(i + 1) + last.data.slice(t.length);
  });
})();
