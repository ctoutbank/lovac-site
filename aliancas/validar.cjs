/* Valida as páginas de Alianças: textos nos dois idiomas, imagens existentes e sem repetição na página, quadros e organizações. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const code = ["animacoes.js", "material.js", "tecnico.js", "aliancas.js"].map(f => fs.readFileSync(path.join(__dirname, f), "utf8"));
const plain = v => v.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const chars = v => Array.from(plain(v).normalize("NFC")).length;
const images = h => [...h.matchAll(/<img src="([^"]+)"/g)].map(m => m[1].split("?")[0]);
let sectors = 0;
for (const lang of ["pt", "es"]) {
  const c = { window: {}, localStorage: { getItem: () => lang } };
  vm.createContext(c);
  code.forEach(x => vm.runInContext(x, c));
  const api = c.window.LovacAlliances;
  const cards = h => [...h.matchAll(/<a class="al-card" href="\/aliancas\/([^"/]+)\/"><img src="([^"]+)"[^>]*><div class="al-body"><h3>([^<]+)<\/h3><p>([^<]+)/g)];
  const list = cards(api.page(""));
  assert.equal(list.length, 10, "Dez projetos na listagem");
  assert.equal(cards(api.section()).length, 10);
  assert.equal(new Set(list.map(m => m[2])).size, 10, "Imagens dos cartões diferentes");
  for (const n of [3, 4]) { const s = list.map(m => chars(m[n])); assert(Math.min(...s) >= Math.max(...s) * .9, "Cartões com textos desiguais " + lang + " " + s); }
  const seen = new Set();
  for (const [, slug] of list) {
    const page = api.page(slug), imgs = images(page), mat = imgs.filter(x => x.includes("/material/"));
    assert(!/undefined|\[object|NaN/.test(page), "Texto ausente: " + slug + " " + lang);
    assert(!/FEDERASUL/i.test(page), "FEDERASUL depende de autorização: " + slug);
    assert.equal(new Set(mat).size, mat.length, "Imagem repetida na página: " + slug);
    for (const x of imgs) assert(fs.existsSync(path.join(root, x.slice(1))), "Imagem ausente: " + x);
    for (const x of mat) { assert(!seen.has(x), "Imagem em duas páginas: " + x); seen.add(x); }
    assert.equal(imgs.filter(x => x.includes("/satelite-")).length, 3, "Como funciona na prática, com três imagens: " + slug);
    const steps = [...page.matchAll(/<em>([^<]+)<\/em>/g)].map(x => chars(x[1]));
    assert(steps.length === 3 && Math.min(...steps) >= Math.max(...steps) * .9, "Passos: " + slug + " " + steps);
    const rec = page.match(/<div class="mr">[\s\S]*?<\/section>/)[0];
    for (const c of [[...rec.matchAll(/<li><strong>[^<]+<\/strong><span>([^<]+)/g)].slice(0, 3), [...rec.matchAll(/<\/svg><strong>[^<]+<\/strong><span>([^<]+)/g)]]) { const n = c.map(x => chars(x[1])); assert(n.length >= 3 && Math.min(...n) >= Math.max(...n) * .9, "O que você recebe: " + slug + " " + lang + " " + n); }
    const pos = ["al-pres", 'class="alm', 'class="mr"', "al-wt", "al-org"].map(x => page.lastIndexOf("</style>") < 0 ? 0 : page.indexOf(x, page.indexOf("<article")));
    assert(pos.every((x, i) => x > 0), "Seção ausente: " + slug + " " + pos);
    const tq = page.match(/<section class="tq"[\s\S]*?<\/section>/);
    if (tq) {
      const even = (name, a) => { const n = a.map(chars); assert(n.length >= 3 && Math.min(...n) >= Math.max(...n) * .85, name + " desigual: " + slug + " " + lang + " " + n); };
      const sit = page.match(/<section class="al-block tq-sit">[\s\S]*?<\/section>/)[0];
      [0, 1, 2].forEach(k => even("Situações", [...sit.matchAll(/<article>[\s\S]*?<\/article>/g)].map(a => [...a[0].matchAll(/<dd[^>]*>([^<]+)/g)][k][1])));
      even("Processamento", [...tq[0].matchAll(/<\/strong><span>([^<]+)/g)].map(x => x[1]));
      even("Limites", [...tq[0].match(/<ul class="tq-l">[\s\S]*?<\/ul>/)[0].matchAll(/<li>([^<]+)/g)].map(x => x[1]));
      assert(page.includes('href="#tecnico"') && page.indexOf("al-org") < page.indexOf('id="tecnico"'), "Parte técnica depois da apresentação: " + slug);
    }
    const maps = (page.match(/class="mt-ex"/g) || []).length;
    sectors += maps;
    assert.equal((page.match(/class="mt-mom"/g) || []).length, maps);
    assert.equal((page.match(/class="mt-al"/g) || []).length, maps);
    const boards = [...page.matchAll(/<ul class="al-wt[\s\S]*?<\/ul>/g)].map(x => [...x[0].matchAll(/<span>([^<]+)/g)].map(y => chars(y[1])));
    assert.equal(boards.length, 2, "Quadros de clientes e parceiros: " + slug);
    for (const b of boards) assert(Math.max(...b) <= Math.min(...b) * 1.15, "Quadro desigual: " + slug);
    const orgs = [...page.matchAll(/<div class="al-org">[\s\S]*?<\/article>/g)];
    assert(orgs.length && orgs.every(o => (o[0].match(/<strong>/g) || []).length === 3 && (o[0].match(/<a /g) || []).length === 2), "Organizações: " + slug);
  }
}
assert.equal(sectors, 40, "Vinte setores com exemplo no mapa, em dois idiomas");
console.log("Alianças: dez páginas, vinte setores com mapa, português e espanhol, imagens conferidas.");
