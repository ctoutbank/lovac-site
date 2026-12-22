/* Valida a identidade visual e a uniformidade textual das alianças. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");

const root = path.resolve(__dirname, "..");
const code = fs.readFileSync(path.join(__dirname, "aliancas.js"), "utf8");
const titles = 28, descriptions = 60;
const plain = value => value.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const chars = value => Array.from(plain(value).normalize("NFC")).length;
const imagePaths = html => [...html.matchAll(/<img src="([^"]+)"/g)].map(m => plain(m[1]));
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
  vm.runInNewContext(code,context);
  const api = context.window.LovacAlliances;
  const directory = api.page("");
  const cards = validateCards(directory);
  const sectorCards = validateCards(api.section());
  assert.deepEqual(cards.map(m=>m[2]),sectorCards.map(m=>m[2]),"O mesmo projeto conserva a imagem na listagem dos setores");
  const general = imagePaths(directory)[0];
  const seen = new Map([[general,"Alianças"]]);
  for (const m of cards) {
    const slug = m[1].split("/").filter(Boolean).pop();
    const page = api.page(slug);
    const assets = imagePaths(page);
    assert.equal(assets.length,4,"Cada projeto deve ter uma abertura e três imagens de aplicação");
    assert.equal(new Set(assets).size,4,"Repetição dentro do projeto "+slug);
    assert.equal(assets[0],m[2],"Cartão e abertura apresentam exatamente o mesmo projeto");
    for(const asset of assets){
      assert(!seen.has(asset),"Imagem repetida em temas diferentes: "+asset);
      seen.set(asset,slug);
    }
  }
  assert.equal(seen.size,41,"41 imagens distintas, incluindo abertura geral");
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
console.log("Alianças: 10 cartões por idioma, títulos de 28 e textos de 60 caracteres, 41 imagens únicas e válidas.");
