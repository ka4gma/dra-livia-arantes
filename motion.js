/* Motion v2: entrada do hero, revelações ao rolar, contagem, profundidade, luz e botão magnético.
   Só roda com html.m (definido no <head> quando não há "reduzir movimento"). */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('m')) return;
  const fine = matchMedia('(pointer: fine) and (min-width: 901px)').matches;

  /* Divide um título em palavras (preserva <em> e espaços não separáveis) */
  const words = (el, wrapLine) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.data.split(/( +)/).forEach((part) => {
            if (!part) return;
            if (/^ +$/.test(part)) { frag.append(' '); return; }
            const s = document.createElement('span');
            if (wrapLine) { s.className = 'ln'; const inner = document.createElement('span'); inner.textContent = part; s.append(inner); }
            else { s.className = 'w'; s.style.setProperty('--i', i); s.textContent = part; }
            i++; frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  };

  /* Hero */
  const hero = document.querySelector('.hero');
  const h1 = hero?.querySelector('h1');
  if (h1) { h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim()); words(h1, false); }

  /* Revelações ao rolar */
  document.querySelectorAll('main h2:not(.sr-only)').forEach((h) => { if (h.closest('.hero')) return; h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim()); words(h, true); h.dataset.t = ''; h.dataset.r = ''; });
  const narrow = matchMedia('(max-width: 900px)').matches;
  /* No celular as listas ficam empilhadas: cada item dispara sozinho, sem atraso em cascata */
  const stagger = (sel, step) => document.querySelectorAll(sel).forEach((el, k) => { el.dataset.r = ''; el.style.setProperty('--d', narrow ? 0 : k * step); });
  if (narrow) { stagger('.empathy-photo', 0); stagger('.empathy-text > *', 0); } else stagger('.empathy-card', 0);
  stagger('.sign-list', 0);
  stagger('.mu-frase p', 0);
  stagger('.proc-head p, .qx-head p, .faq-head p', 0);
  stagger('.mg-nome, .mg-fecho', 0);
  stagger('.qx-fim', 0);
  stagger('.about-lead, .about-k, .facts', 60);
  stagger('.rv', 120);
  stagger('.qz', 70);
  stagger(".c-card, .contact-card", 110);
  document.querySelectorAll('.timeline li').forEach((li, k) => li.style.setProperty('--d', 200 + k * 120));
  const tl = document.querySelector('.timeline'); if (tl) tl.dataset.r = '';
  const col = document.querySelector('.about-foto'); if (col) col.dataset.r = '';
  const score = document.querySelector('.rev-score'); if (score) score.dataset.r = '';
  const giant = document.querySelector('.f-giant'); if (giant) giant.dataset.r = '', giant.style.opacity = 1;
  if (tl) tl.style.opacity = 1, tl.style.translate = 'none';
  if (col) col.style.opacity = 1, col.style.translate = 'none';
  if (score) score.style.opacity = 1, score.style.translate = 'none';

  /* Sobre: cada termo médico se traduz quando chega à altura de leitura (62% da tela) */
  const jg = [...document.querySelectorAll('.jargao li')];
  if (jg.length) {
    jg.forEach((li) => { const b = li.querySelector('b'); b.innerHTML = `<span>${b.innerHTML}</span>`; });
    const jo = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top >= 0) return; /* 0 = seção ainda não desenhada (content-visibility) */
      e.target.classList.add('on'); jo.unobserve(e.target);
    }), { rootMargin: '0px 0px -38% 0px', threshold: .5 });
    jg.forEach((li) => jo.observe(li));
  }

  /* Estrelas uma a uma */
  const stars = score?.querySelector('.stars');
  if (stars) { stars.classList.add('stars-anim'); stars.innerHTML = [...stars.textContent.trim()].map((c, k) => `<span style="--d:${k * 120}">${c}</span>`).join(''); }

  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target === score) count(score.querySelector('.score'));
  }), { threshold: narrow ? .06 : .18, rootMargin: narrow ? '0px 0px -4% 0px' : '0px 0px -8% 0px' });
  document.querySelectorAll('[data-r]').forEach((el) => io.observe(el));

  /* Contagem 0,0 → nota (data-to) */
  function count(el) {
    const node = el?.firstChild; if (!node || node.nodeType !== 3) return;
    const s = performance.now(), to = parseFloat((el.dataset.to || '5').replace(',', '.'));
    const run = (n) => { const k = Math.min(1, (n - s) / 1000); node.data = (to * (1 - Math.pow(1 - k, 3))).toFixed(1).replace('.', ','); if (k < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run);
  }

  if (!hero) return;

  /* Profundidade com a rolagem */
  let ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { const y = Math.min(scrollY, innerHeight); hero.style.setProperty('--sy', y); ticking = false; }); };
  if (matchMedia('(min-width: 901px)').matches) addEventListener('scroll', onScroll, { passive: true });

  /* Luz e profundidade com o cursor */
  if (fine) {
    const light = document.createElement('div'); light.className = 'hero-light'; light.setAttribute('aria-hidden', 'true'); hero.prepend(light);
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      hero.style.setProperty('--mx', x * 100 + '%'); hero.style.setProperty('--my', y * 100 + '%');
      hero.style.setProperty('--px', (x - .5).toFixed(3)); hero.style.setProperty('--py', (y - .5).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });

    /* Botão magnético */
    document.querySelectorAll('.hero .btn, .contact-card .btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--bx', ((e.clientX - r.left) / r.width - .5) * 10 + 'px'); b.style.setProperty('--by', ((e.clientY - r.top) / r.height - .5) * 8 + 'px'); });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--bx', 0); b.style.setProperty('--by', 0); });
    });
  }

})();

/* Preloader: sobe a cortina quando a página carregou (mín. 1,9 s, máx. 4 s) */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('pl')) return;
  const t0 = performance.now();
  const done = () => {
    if (root.classList.contains('ready')) return;
    root.classList.add('ready'); sessionStorage.setItem('pl', '1');
    setTimeout(() => { document.querySelector('.preloader')?.remove(); root.classList.remove('pl', 'ready'); }, 1100);
  };
  const go = () => setTimeout(done, Math.max(0, 2500 - (performance.now() - t0)));
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
  setTimeout(done, 4500);
})();

/* FAQ: altura animada ao abrir/fechar */
(() => {
  if (!document.documentElement.classList.contains('m')) return;
  const narrowFaq = matchMedia('(max-width: 900px)').matches;
  document.querySelectorAll('.faq-list details').forEach((d) => {
    const s = d.querySelector('summary'); let anim = null;
    s.addEventListener('click', (e) => {
      e.preventDefault(); if (anim) anim.cancel();
      const from = d.offsetHeight;
      if (d.open) {
        d.classList.add('closing');
        const to = s.offsetHeight + parseFloat(getComputedStyle(d).borderTopWidth) * 2;
        anim = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
        anim.onfinish = () => { d.open = false; d.classList.remove('closing'); anim = null; };
      } else {
        /* No celular, abre uma por vez: fecha a que estava aberta */
        if (narrowFaq) d.parentElement.querySelectorAll('details[open]').forEach((o) => { if (o !== d) o.open = false; });
        d.open = true; d.classList.add('opening');
        const to = d.offsetHeight;
        requestAnimationFrame(() => d.classList.remove('opening'));
        anim = d.animate({ height: [from + 'px', to + 'px'] }, { duration: narrowFaq ? 380 : 480, easing: 'cubic-bezier(.16,1,.3,1)' });
        anim.onfinish = () => { anim = null; if (narrowFaq && d.getBoundingClientRect().top < 80) d.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
      }
      d.style.overflow = 'hidden'; anim.addEventListener('finish', () => (d.style.overflow = ''));
    });
  });
})();

/* Formulário: campos em sequência, máscara do WhatsApp, validação com tremida e estado de envio */
(() => {
  const f = document.querySelector('.contact-card'); if (!f) return;
  [...f.children].forEach((el, k) => el.style.setProperty('--f', k));
  const wa = f.querySelector('[name=whats]');
  wa?.addEventListener('input', () => {
    const d = wa.value.replace(/\D/g, '').slice(0, 11);
    wa.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  const valid = (el) => el.name === 'whats' ? el.value.replace(/\D/g, '').length >= 10 : el.value.trim() !== '';
  const fields = [...f.querySelectorAll('input, select')];
  fields.forEach((el) => {
    const lab = el.closest('label');
    const upd = () => { lab.classList.toggle('ok', valid(el)); if (valid(el)) lab.classList.remove('bad'); };
    el.addEventListener('input', upd); el.addEventListener('change', upd); el.addEventListener('blur', upd);
  });
  f.addEventListener('submit', (e) => {
    e.preventDefault(); e.stopImmediatePropagation();
    const msg = f.querySelector('.form-msg'), btn = f.querySelector('button');
    const bad = fields.filter((el) => !valid(el));
    fields.forEach((el) => el.closest('label').classList.remove('bad'));
    const say = (t, done) => { msg.textContent = t; msg.classList.toggle('done', !!done); msg.classList.remove('pop'); void msg.offsetWidth; msg.classList.add('pop'); };
    if (bad.length) {
      void f.offsetWidth; bad.forEach((el) => el.closest('label').classList.add('bad'));
      bad[0].focus(); say(`Falta preencher ${bad.length === 1 ? '1 campo' : bad.length + ' campos'}.`);
      return;
    }
    btn.classList.add('busy'); btn.setAttribute('aria-busy', 'true');
    setTimeout(() => { btn.classList.remove('busy'); btn.removeAttribute('aria-busy'); say('Tudo certo. Prévia de estudo: nada foi enviado.', true); }, 1100);
  }, true);
})();

/* Formulário no celular: observa cada campo; erro rola até o campo com folga do cabeçalho */
(() => {
  const f = document.querySelector('.contact-card');
  if (!f || !document.documentElement.classList.contains('m') || !matchMedia('(max-width: 900px)').matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
  [...f.children].forEach((el) => io.observe(el));
  f.addEventListener('submit', () => setTimeout(() => f.querySelector('label.bad')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 30));
  f.querySelectorAll('input, select').forEach((el) => el.addEventListener('focus', () => setTimeout(() => el.closest('label').scrollIntoView({ block: 'center', behavior: 'smooth' }), 300)));
})();

/* Mural: as faixas começam como linhas e se abrem enquanto a seção sobe */
(() => {
  const ul = document.querySelector('.mu-faixas');
  if (!ul || !document.documentElement.classList.contains('m')) return;
  let tick = 0, live = false;
  const ler = () => { tick = 0; const k = Math.min(1, Math.max(0, (innerHeight * .92 - ul.getBoundingClientRect().top) / (innerHeight * .8))); ul.style.setProperty('--o', (k * k * (3 - 2 * k)).toFixed(3)); };
  addEventListener('scroll', () => { if (live && !tick) tick = requestAnimationFrame(ler); }, { passive: true });
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (!tick) tick = requestAnimationFrame(ler); }, { rootMargin: '10% 0px' }).observe(ul);
})();

/* Queixas: acende o grupo que passa pela altura de leitura; mouse ou toque numa palavra escolhe outro */
(() => {
  const ul = document.querySelector('.qx');
  if (!ul || !document.documentElement.classList.contains('m')) return;
  const li = [...ul.children], w = li.map((x) => x.querySelector('.qx-w'));
  const on = (k) => li.forEach((x, i) => x.classList.toggle('on', i === k));
  let tick = 0, live = false, mx = -1, my = -1;
  const ler = () => {
    tick = 0;
    const y = innerHeight * (innerWidth > 900 ? .5 : .72);
    const topo = w.map((p) => p.getBoundingClientRect().top);
    let k = 0;
    topo.forEach((t, i) => { if (i && t < y) k = i; });
    on(k);
    ul.style.setProperty('--ft', Math.round(Math.max(0, Math.min(110, ul.getBoundingClientRect().top - 72))) + 'px');
  };
  addEventListener('scroll', () => { if (live && !tick) tick = requestAnimationFrame(ler); }, { passive: true });
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live && !tick) tick = requestAnimationFrame(ler); }).observe(ul);
  const pick = (e) => { const p = e.target.closest('.qx-w span')?.parentNode; if (p) on(w.indexOf(p)); };
  ul.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || (e.clientX === mx && e.clientY === my)) return; mx = e.clientX; my = e.clientY; pick(e); });
  ul.addEventListener('click', pick);
})();

/* Consulta: a linha das etapas (--l) e a volta do Retorno ao Exame (--v).
   Desktop: a tela fica presa e a linha anda de etapa em etapa, com pausa em cada uma.
   Até 900px: a ponta da linha acompanha a altura de leitura. Tela larga e baixa: tudo desenhado. */
(() => {
  const box = document.querySelector('.tempos'), sec = box?.closest('.process');
  if (!box || !document.documentElement.classList.contains('m')) return;
  const tp = [...box.querySelectorAll('.tp')], fio = box.querySelector('.tp-linha');
  const presa = matchMedia('(min-width: 901px) and (min-height: 620px)'), pe = matchMedia('(max-width: 900px)');
  const lim = (n) => Math.min(1, Math.max(0, n));
  let raf = 0, live = false, l = 0, v = 0, antes = 0;
  const alvo = () => {
    const vh = innerHeight;
    if (presa.matches) {
      const p = lim(-sec.getBoundingClientRect().top / (sec.offsetHeight - vh));
      let a = 0;
      for (let k = 0; k < 3; k++) a += lim((p - .06 - k * .22) / .15) / 3;
      return [a, lim((p - .73) / .13)];
    }
    if (pe.matches) {
      const f = fio.getBoundingClientRect(), y = vh * .72;
      return [lim((y - f.top) / f.height), lim((y - f.bottom - 20) / (vh * .1))];
    }
    return [1, 1];
  };
  const passo = (t) => {
    raf = 0;
    const [al, bruto] = alvo(), av = l > .985 || bruto < v ? bruto : v, k = 1 - Math.exp(-Math.min(50, antes ? t - antes : 16) / 160);
    antes = t;
    l += (al - l) * k; v += (av - v) * k;
    if (Math.abs(al - l) < .001) l = al;
    if (Math.abs(av - v) < .001) v = av;
    box.style.setProperty('--l', l.toFixed(4));
    box.style.setProperty('--v', v.toFixed(4));
    const ini = presa.matches ? sec.getBoundingClientRect().top < innerHeight * .25 : box.getBoundingClientRect().top < innerHeight * .72;
    tp.forEach((x, n) => x.classList.toggle('on', n ? l * 3 >= n - .03 : ini || l > 0));
    if (live && (l !== al || v !== bruto)) raf = requestAnimationFrame(passo);
  };
  const pede = () => { if (live && !raf) { antes = 0; raf = requestAnimationFrame(passo); } };
  addEventListener('scroll', pede, { passive: true });
  addEventListener('resize', pede);
  new IntersectionObserver(([e]) => { live = e.isIntersecting; pede(); }, { rootMargin: '10% 0px' }).observe(sec);
})();

/* Consultório: o recorte começa na porta da foto e cresce até a tela inteira, empurrando as palavras */
(() => {
  const sec = document.querySelector('.porta');
  if (!sec || !document.documentElement.classList.contains('m')) return;
  const palco = sec.querySelector('.pt-palco'), foto = sec.querySelector('.pt-foto'), img = foto.querySelector('img');
  const [a, b] = sec.querySelectorAll('.pt-w');
  /* Foto 2000 x 1334: batente da porta */
  const IW = 2000, IH = 1334, P = { x: 897, y: 522, w: 150, h: 316 };
  const mix = (p, q, t) => p + (q - p) * t;
  let g, tick = 0, live = false;
  const medir = () => {
    const W = palco.clientWidth, H = palco.clientHeight, col = W <= 900;
    const fs = parseFloat(getComputedStyle(a).fontSize), wa = a.offsetWidth, wb = b.offsetWidth;
    const gap = col ? fs * .1 : fs * .16;
    /* Início: só a porta */
    const s0 = H * (col ? .36 : .46) / P.h, dw = P.w * s0, dh = P.h * s0;
    const x0 = col ? (W - dw) / 2 : (W - (wa + wb + dw + gap * 2)) / 2 + wa + gap, y0 = H * .54 - dh / 2;
    /* Fim: foto cobre a tela, com a porta e a árvore no quadro */
    const s1 = Math.max(W / IW, H / IH), vw = W / s1, vh = H / s1;
    const l1 = Math.max(0, Math.min(IW - vw, 975 - vw * .8)), t1 = (IH - vh) * .5;
    g = { W, H, col, fs, wa, wb, gap, s0, dw, dh, x0, y0, s1, ix0: x0 - P.x * s0, iy0: y0 - P.y * s0, ix1: -l1 * s1, iy1: -t1 * s1 };
  };
  const ler = () => {
    tick = 0; if (!g) medir();
    const t = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / (sec.offsetHeight - g.H)));
    const k = Math.min(1, t / .78), e = k * k * (3 - 2 * k);
    const l = mix(g.x0, 0, e), r = mix(g.x0 + g.dw, g.W, e), tp = mix(g.y0, 0, e), bt = mix(g.y0 + g.dh, g.H, e);
    foto.style.clipPath = `inset(${tp.toFixed(1)}px ${(g.W - r).toFixed(1)}px ${(g.H - bt).toFixed(1)}px ${l.toFixed(1)}px)`;
    img.style.transform = `translate(${mix(g.ix0, g.ix1, e).toFixed(2)}px, ${mix(g.iy0, g.iy1, e).toFixed(2)}px) scale(${mix(g.s0, g.s1, e).toFixed(5)})`;
    if (g.col) {
      a.style.transform = `translate(${(g.W - g.wa) / 2}px, ${tp - g.gap - g.fs}px)`;
      b.style.transform = `translate(${(g.W - g.wb) / 2}px, ${bt + g.gap * .4}px)`;
    } else {
      const y = g.y0 + g.dh - g.fs * .845;
      a.style.transform = `translate(${l - g.gap - g.wa}px, ${y}px)`;
      b.style.transform = `translate(${r + g.gap}px, ${y}px)`;
    }
    sec.classList.toggle('aberta', t > .74);
  };
  const pedir = () => { if (!tick) tick = requestAnimationFrame(ler); };
  addEventListener('scroll', () => { if (live) pedir(); }, { passive: true });
  new ResizeObserver(() => { g = null; pedir(); }).observe(palco);
  document.fonts?.ready.then(() => { g = null; pedir(); });
  new IntersectionObserver(([e]) => { live = e.isIntersecting; pedir(); }, { rootMargin: '20% 0px' }).observe(sec);
})();
