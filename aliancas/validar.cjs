/* Valida a identidade visual e a uniformidade textual das alianças. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");

const root = path.resolve(__dirname, "..");
const code = fs.readFileSync(path.join(__dirname, "aliancas.js"), "utf8");
const guideCode = fs.readFileSync(path.join(__dirname, "guia.js"), "utf8");
const motionCode = fs.readFileSync(path.join(__dirname, "animacoes.js"), "utf8");
const titles = 28, descriptions = 60;
const plain = value => value.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const chars = value => Array.from(plain(value).normalize("NFC")).length;
const allImages = html => [...html.matchAll(/<img src="([^"]+)"/g)].map(m => plain(m[1]));
const imagePaths = html => allImages(html).filter(x => !/\/(satelite|exemplo|par)-/.test(x)); // imagens reais (animação, exemplos e diferencial) são conferidas à parte
const same = (what, list) => { const n=list.map(chars); assert(Math.min(...n)>=Math.max(...n)*.9,"Textos com tamanhos diferentes: "+what+" "+n); };
const cardRows = html => [...html.matchAll(/<a class="al-card" href="([^"]+)"><img src="([^"]+)"[^>]*><div class="al-body"><h3>([^<]+)<\/h3><p>([^<]+)<\/p>/g)];
const validateCards = html => {
  const cards = cardRows(html);
  assert.equal(cards.length,10,"Dez projetos devem estar na listagem");
  assert.equal(new Set(cards.map(m=>m[2])).size,10,"As imagens dos dez cartões devem ser diferentes");
  for (const m of cards) {
    assert.equal(chars(m[3]),titles, "Título fora do padrão: "+m[1]);
    assert.equal(chars(m[4]),descriptions, "Descrição fora do padrão: "+m[1]);
  }
  return cards;
};
const hashes = new Map();
for (const lang of ["pt","es"]) {
  const context = {window:{},localStorage:{getItem:()=>lang}};
  vm.createContext(context);
  vm.runInContext(motionCode,context);
  vm.runInContext(guideCode,context);
  vm.runInContext(code,context);
  const api = context.window.LovacAlliances;
  const directory = api.page("");
  const cards = validateCards(directory);
  const sectorCards = validateCards(api.section());
  assert.deepEqual(cards.map(m=>m[2]),sectorCards.map(m=>m[2]),"O mesmo projeto conserva a imagem na listagem dos setores");
  const general = imagePaths(directory)[0];
  const seen = new Map([[general,"Alianças"],...cards.map(m=>[m[2],"Cartão "+m[1]])]);
  const variants = new Set();
  for (const m of cards) {
    const slug = m[1].split("/").filter(Boolean).pop();
    const page = api.page(slug);
    const variant = page.match(/data-motion="([^"]+)"/);
    assert(variant && !variants.has(variant[1]),"Animação deve ser exclusiva: "+slug);
    variants.add(variant[1]);
    const steps = [...page.matchAll(/<em>([^<]+)<\/em>/g)].map(x=>chars(x[1]));
    assert.equal(steps.length,3,"A animação explica três passos: "+slug);
    assert(Math.min(...steps)>=Math.max(...steps)*.9,"Explicações com tamanhos diferentes: "+slug+" "+lang+" "+steps);
    const situations = [...page.matchAll(/<article class="gx-ex">([\s\S]*?)<\/article>/g)].map(x=>x[1]);
    assert.equal(situations.length,3,"São necessárias três situações por projeto: "+slug);
    same(slug+" títulos "+lang,situations.map(x=>x.match(/<h4>([^<]+)/)[1]));
    for (const n of [0,1,2]) same(slug+" exemplo, campo "+(n+1)+" "+lang,situations.map(x=>[...x.matchAll(/<dd[^>]*>([^<]+)/g)][n][1]));
    const summary = [...page.match(/<section class="gx-sum"[\s\S]*?<\/section>/)[0].matchAll(/<p>([^<]+)/g)].map(x=>x[1]);
    assert.equal(summary.length,4,"O resumo responde quatro perguntas: "+slug);
    same(slug+" resumo "+lang,summary);
    const samples = allImages(page).filter(x => x.includes("/exemplo-"));
    assert.equal(new Set(samples).size,3,"Três exemplos: "+slug);
    const pair = allImages(page).filter(x => x.includes("/par-"));
    assert.equal(pair.length,3,"Óptico, radar e detalhe: "+slug);
    for (const x of pair) {
      const h = crypto.createHash("sha256").update(fs.readFileSync(path.join(root,x.slice(1).split("?")[0]))).digest("hex");
      assert(!hashes.has(h)||hashes.get(h)===x,"Par óptico/radar repetido entre páginas: "+x);
      hashes.set(h,x);
    }
    const P = context.window.LovacGuide.pairs[slug];
    for (const k of [3,4,5]) assert(Math.abs(chars(P[k][0])-chars(P[k][1]))<=5,"Legenda PT/ES desigual: "+slug+" "+k);
    same(slug+" legendas do par "+lang,[3,4].map(k=>"Satélite óptico: "+P[k][lang==="es"?1:0]));
    for (const x of samples) assert(fs.existsSync(path.join(root,x.slice(1).split("?")[0])),"Imagem ausente: "+x);
    const real = allImages(page).filter(x => x.includes("/satelite-"));
    assert.equal(real.length,3,"A animação usa três imagens reais de satélite: "+slug);
    for (const x of real) assert(fs.existsSync(path.join(root,x.slice(1).split("?")[0])),"Imagem ausente: "+x);
    const assets = imagePaths(page);
    assert.equal(assets.length,1,"Fora das imagens reais, cada projeto tem só a abertura");
    assert.notEqual(assets[0],m[2],"Abertura e cartão precisam de imagens próprias");
    for(const asset of assets){
      assert(!seen.has(asset),"Imagem repetida em temas diferentes: "+asset);
      seen.set(asset,slug);
    }
  }
  assert.equal(seen.size,21,"21 imagens distintas: abertura geral, dez cartões e dez aberturas");
  for (const asset of seen.keys()) {
    assert(asset.startsWith("/midia/aliancas/"),"Imagem fora da coleção de alianças");
    const f=path.join(root,asset.slice(1));
    const content=fs.readFileSync(f);
    assert.equal(content.toString("ascii",0,4),"RIFF",asset+" não é WebP");
    assert.equal(content.toString("ascii",8,12),"WEBP",asset+" não é WebP");
    const hash=crypto.createHash("sha256").update(content).digest("hex");
    const previous=hashes.get(hash);
    assert(!previous||previous===asset,"Mesmo conteúdo visual em arquivos diferentes: "+previous+" e "+asset);
    hashes.set(hash,asset);
  }
}
console.log("Alianças: 10 cartões por idioma, títulos de 28 e textos de 60 caracteres, 21 imagens de abertura e 90 imagens reais conferidas.");
