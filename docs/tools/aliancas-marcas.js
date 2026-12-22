/* Confere "Como funciona na prática" das Alianças: marcações fora da imagem, atrás do título ou dos cartões, e bloco maior que a tela.
   Uso: python3 -m http.server 8765 (na raiz do repositório) e node docs/tools/aliancas-marcas.js [pasta para as imagens] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const OUT = process.argv[2], DIR = path.join(__dirname, "../../aliancas");
const A = fs.readdirSync(DIR, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const T = [["pt", 1680, 770], ["es", 1366, 680], ["pt", 1920, 1080], ["es", 1200, 800], ["es", 1000, 800], ["pt", 390, 800]];
(async () => {
  const b = await chromium.launch(), J = A.flatMap(s => T.map(t => [s, ...t])); let i = 0, n = 0, bad = 0;
  const run = async ([s, l, w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
    await c.addInitScript(l => localStorage.setItem("lovac.site.lang", l), l);
    const p = await c.newPage(); p.on("pageerror", e => { bad++; console.log(s, "ERRO", e.message); });
    await p.route(/unpkg|iceye\.com|cloudflareinsights/, r => r.abort());
    await p.goto("http://localhost:8765/aliancas/" + s + "/"); await p.waitForSelector(".alm");
    await p.addStyleTag({ content: ".alm *{transition:none!important}" }); await p.waitForTimeout(500);
    for (const k of [1, 2, 3]) {
      await p.evaluate(k => { document.querySelector(`.alm-step[data-go="${k}"]`).click(); scrollTo({ top: scrollY + document.querySelector(".alm-scene").getBoundingClientRect().top - 92, behavior: "instant" }); }, k);
      await p.waitForFunction(k => { const i = document.querySelector(`.l${k} img`); return i.complete && i.naturalWidth; }, k); await p.waitForTimeout(150);
      const o = await p.evaluate(k => {
        const q = x => document.querySelector(x).getBoundingClientRect(), v = q(".alm-view"), f = [], hit = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
        const text = [...document.querySelectorAll(".alm-top h2,.alm-top p")].map(e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }), cards = q(".alm-steps");
        const m = [...document.querySelectorAll(`.l${k} .alm-mk:not(.alm-scan):not(.alm-svg)`)].flatMap(e => [e, ...e.querySelectorAll("span")]);
        /* setas: confere pontos da linha, não o retângulo em volta */
        const pts = [...document.querySelectorAll(`.l${k} .alm-svg .f`)].flatMap(e => { const T = e.getScreenCTM(), n = e.getTotalLength(); return Array.from({ length: 21 }, (_, i) => { const a = e.getPointAtLength(n * i / 20).matrixTransform(T); return { left: a.x - 8, right: a.x + 8, top: a.y - 8, bottom: a.y + 8 }; }); });
        const chips = [...document.querySelectorAll(`.l${k} .alm-chip,.l${k} .alm-leg`)].map(e => e.getBoundingClientRect());
        if (pts.some(a => a.top < v.top || a.bottom > v.bottom || hit(a, cards) || text.some(t => hit(a, t)) || chips.some(t => hit(a, t)))) f.push("seta encoberta");
        const name = e => (e.textContent || e.className) + " ";
        for (const e of m) { const a = e.getBoundingClientRect(); if (!a.width) continue;
          if (a.left < v.left - 1 || a.right > v.right + 1 || a.top < v.top - 1 || a.bottom > v.bottom + 1) f.push("fora: " + name(e));
          if (text.some(t => hit(a, t))) f.push("sob o título: " + name(e)); if (hit(a, cards)) f.push("sob os cartões: " + name(e)); }
        const lab = [...document.querySelectorAll(`.l${k} .alm-mk span,.l${k} .alm-chip,.l${k} .alm-leg`)].map(e => [e, e.getBoundingClientRect()]);
        lab.forEach(([e, a], i) => lab.slice(i + 1).forEach(([g, c]) => { if (hit(a, c)) f.push("rótulos juntos: " + name(e) + "/ " + name(g)); }));
        if (innerWidth > 850 && q(".alm-play").bottom > innerHeight) f.push("não cabe na tela: " + Math.round(q(".alm-play").bottom));
        if (document.documentElement.scrollWidth > innerWidth) f.push("rolagem lateral");
        return f; }, k);
      n++; if (o.length) { bad++; console.log(s, l, w + "x" + h, "passo " + k + ":", o.join(" · ")); }
      if (OUT) await p.screenshot({ path: path.join(OUT, `marcas-${s}-${w}-${k}.png`) });
    }
    await c.close();
  };
  await Promise.all(Array.from({ length: 6 }, async () => { while (i < J.length) await run(J[i++]); }));
  await b.close(); console.log(n + " telas conferidas, " + bad + " com problema"); process.exitCode = bad ? 1 : 0;
})();
