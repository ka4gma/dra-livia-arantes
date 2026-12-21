// Cole no console: lista blocos cuja última linha tem uma palavra só e elementos que vazam a largura
(() => {
  const out = [];
  document.querySelectorAll('h1,h2,h3,p,li,dd,dt,.q-t,blockquote,label,.crit-desc,.res-title,.res-text').forEach((el) => {
    if (!el.offsetParent || el.querySelector('p,li,h3,label')) return;
    const r = document.createRange(); r.selectNodeContents(el);
    const rects = [...r.getClientRects()].filter((x) => x.width > 1);
    if (rects.length < 2) return;
    const lastTop = Math.max(...rects.map((x) => Math.round(x.top)));
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, words = [];
    while ((n = tw.nextNode())) n.data.split(/[ \n]+/).forEach((w, i) => { if (!w) return; const idx = n.data.indexOf(w); const rr = document.createRange(); rr.setStart(n, idx); rr.setEnd(n, idx + w.length); const b = rr.getClientRects()[0]; if (b) words.push([w, Math.round(b.top)]); });
    const tops = [...new Set(words.map((w) => w[1]))].sort((a, b) => a - b);
    if (tops.length < 2) return;
    const last = words.filter((w) => Math.abs(w[1] - tops[tops.length - 1]) < 4);
    if (last.length === 1 && !/\u00a0/.test(last[0][0])) out.push(el.tagName + '.' + el.className + ': ' + last[0][0]);
  });
  const ov = [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.f-giant,.preloader')).map((e) => e.tagName + '.' + e.className).slice(0, 10);
  return { w: innerWidth, orfas: out, overflow: ov, scrollW: document.documentElement.scrollWidth };
})();
