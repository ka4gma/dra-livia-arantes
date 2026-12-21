/* Motion v2: entrada do hero, revelações ao rolar, contagem, profundidade, luz, poeira e botão magnético.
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
  stagger('.sign-list > li', 90);
  stagger('.st-line, .st-sub', 140);
  stagger('.gal-grid figure', 110);
  stagger('.crit > li', 70);
  stagger('.abcde-result', 0);
  stagger('.proc-head p, .treat-head p, .abcde-intro p, .faq-head p', 0);
  stagger('.step', 90);
  stagger('.treat-list li', 80);
  stagger('.about-text > *', 60);
  stagger('.rev-stage', 0);
  stagger('.faq-list details', 70);
  stagger(".c-card, .contact-card", 110);
  document.querySelectorAll('.timeline li').forEach((li, k) => li.style.setProperty('--d', 200 + k * 120));
  const tl = document.querySelector('.timeline'); if (tl) tl.dataset.r = '';
  const col = document.querySelector('.about-media'); if (col) col.dataset.r = '';
  const score = document.querySelector('.rev-score'); if (score) score.dataset.r = '';
  const giant = document.querySelector('.f-giant'); if (giant) giant.dataset.r = '', giant.style.opacity = 1;
  if (tl) tl.style.opacity = 1, tl.style.translate = 'none';
  if (col) col.style.opacity = 1, col.style.translate = 'none';
  if (score) score.style.opacity = 1, score.style.translate = 'none';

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

    /* Lente sobre ARANTES: tinta cobalto revelada sob o cursor, com atraso suave */
    const mark = hero.querySelector('.hero-mark');
    if (mark) {
      const ink = document.createElement('span'); ink.className = 'mark-ink'; ink.setAttribute('aria-hidden', 'true'); ink.textContent = mark.textContent.trim(); mark.append(ink);
      const L = { x: -999, y: -999, tx: -999, ty: -999, r: 0, tr: 0 }; let run = false;
      const loop = () => {
        L.x += (L.tx - L.x) * .14; L.y += (L.ty - L.y) * .14; L.r += (L.tr - L.r) * .12;
        ink.style.setProperty('--lx', L.x.toFixed(1) + 'px'); ink.style.setProperty('--ly', L.y.toFixed(1) + 'px'); ink.style.setProperty('--lr', L.r.toFixed(1) + 'px');
        if (Math.abs(L.tx - L.x) + Math.abs(L.ty - L.y) + Math.abs(L.tr - L.r) > .3) requestAnimationFrame(loop); else run = false;
      };
      const kick = () => { if (!run) { run = true; requestAnimationFrame(loop); } };
      mark.addEventListener('pointermove', (e) => {
        const r = mark.getBoundingClientRect(); L.tx = e.clientX - r.left; L.ty = e.clientY - r.top;
        if (L.x < -900) { L.x = L.tx; L.y = L.ty; }
        L.tr = Math.max(90, r.height * .42); kick();
      });
      mark.addEventListener('pointerleave', () => { L.tr = 0; kick(); });
    }

    /* Botão magnético */
    document.querySelectorAll('.hero .btn, .abcde-result .btn, .contact-card .btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--bx', ((e.clientX - r.left) / r.width - .5) * 10 + 'px'); b.style.setProperty('--by', ((e.clientY - r.top) / r.height - .5) * 8 + 'px'); });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--bx', 0); b.style.setProperty('--by', 0); });
    });
  }

  /* Poeira azul: começa depois do carregamento, em tempo ocioso */
  const startDust = () => {
  /* Poeira azul (canvas, pausa fora da tela e com a aba oculta) */
  const cv = document.createElement('canvas'); cv.className = 'hero-dust'; cv.setAttribute('aria-hidden', 'true'); hero.prepend(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), parts = [], run = false, raf = 0;
  const size = () => { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const spawn = (fresh) => ({ x: Math.random() * W, y: fresh ? Math.random() * H : H + 10, r: .4 + Math.random() * 1.4, v: .12 + Math.random() * .35, a: .15 + Math.random() * .5, t: Math.random() * 6.28, s: .004 + Math.random() * .01 });
  size(); parts = Array.from({ length: W < 700 ? 28 : 64 }, () => spawn(true));
  addEventListener('resize', size);
  const frame = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.y -= p.v; p.t += p.s; p.x += Math.sin(p.t) * .25;
      if (p.y < -10) Object.assign(p, spawn(false));
      const tw = .5 + .5 * Math.sin(p.t * 3);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = `rgba(47, 79, 216, ${p.a * tw * .5})`; ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  };
  const toggle = (on) => { if (on === run) return; run = on; if (on) raf = requestAnimationFrame(frame); else cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => toggle(e.isIntersecting && !document.hidden)).observe(hero);
  document.addEventListener('visibilitychange', () => toggle(!document.hidden && hero.getBoundingClientRect().bottom > 0));
  setTimeout(() => cv.classList.add('on'), 900);
  };
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  const later = () => setTimeout(() => idle(startDust), 1200);
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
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
