/* Pré-renderiza páginas do site.js em HTML estático, para aparecerem antes do site.js carregar.
   Uso: node docs/tools/prerender.js clientes-parceiros
   Rode de novo sempre que mudar o site.js, o menu.js ou o conteúdo da página.
   O site.js continua carregando (defer) e substitui o conteúdo pelo mesmo HTML, ligando os
   eventos (menu, busca, idioma). Requer Playwright. */
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..", "..");
const pages = process.argv.slice(2);
// Endereço versionado do site.js, lido do <link rel="preload"> da própria página.
const SITE = h => (h.match(/href="(\/site\.js[^"]*)"/) || [, "/site.js"])[1];
if (!pages.length) { console.error("informe a página, ex.: clientes-parceiros"); process.exit(1); }
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".ico": "image/x-icon" };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});

server.listen(0, async () => {
  const port = server.address().port;
  const browser = await chromium.launch();
  for (const page of pages) {
    const file = path.join(ROOT, page, "index.html");
    let html = fs.readFileSync(file, "utf8");
    const clean = html.replace(/<!--pre:css-->[\s\S]*?<!--\/pre:css-->/, "<!--pre:css--><!--/pre:css-->").replace(/<div id="app"[\s\S]*?<!--\/pre:app-->/, '<div id="app"></div><script src="/menu.js"></script><script src="' + SITE(html) + '"></script><!--/pre:app-->');
    const snaps = {};
    for (const lang of ["pt"]) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      await ctx.addInitScript(l => { try { localStorage.setItem("lovac.site.lang", l); } catch (e) {} }, lang);
      // Abre a versão sem pré-renderização (o site.js monta tudo do zero).
      await ctx.route("**/" + page + "/", r => r.fulfill({ contentType: "text/html", body: clean }));
      const pg = await ctx.newPage();
      await pg.goto("http://localhost:" + port + "/" + page + "/", { waitUntil: "networkidle" });
      // Logos brancos redesenhados no navegador (lvWhiteLogos) voltam ao arquivo original: o data: não entra no HTML.
      await pg.evaluate(() => document.querySelectorAll("img[data-lvsrc]").forEach(i => { i.src = i.dataset.lvsrc; i.removeAttribute("data-lvsrc"); i.removeAttribute("data-lvw"); i.style.removeProperty("filter"); }));
      snaps[lang] = await pg.evaluate(() => ({
        // Só as regras usadas nesta página; o site.js recoloca o CSS completo ao carregar.
        css: (function prune(rules) {
          let out = "";
          for (const r of rules) {
            if (r.selectorText !== undefined) {
              const keep = r.selectorText.split(",").some(sel => {
                const base = sel.replace(/::?(hover|focus|focus-visible|focus-within|active|visited|before|after|placeholder|first-child|last-child|not\([^)]*\)|nth-child\([^)]*\)|-webkit-[a-z-]+)/g, "").trim() || "*";
                try { return !!document.querySelector(base); } catch (e) { return true; }
              });
              if (keep) out += r.cssText;
            } else if (r.cssRules) {
              const inner = prune(r.cssRules);
              if (inner) out += r.cssText.slice(0, r.cssText.indexOf("{") + 1) + inner + "}";
            } else out += r.cssText;
          }
          return out;
        })(document.getElementById("lv-site-css").sheet.cssRules),
        menu: (document.getElementById("lvm-css") || {}).textContent || "",
        app: document.getElementById("app").innerHTML
      }));
      await ctx.close();
    }
    // Português é o padrão (inglês oculto desde 05/12/2026); em espanhol o /lang-es.js traduz depois que o menu.js carrega.
    const css = "<!--pre:css--><style id=\"lv-site-css\">" + snaps.pt.css + "</style><style id=\"lvm-css\">" + snaps.pt.menu + "</style><!--/pre:css-->";
    const app = '<div id="app" class="sp">' + snaps.pt.app + '</div>'
      + '<script>requestAnimationFrame(function(){setTimeout(function(){["/menu.js",' + JSON.stringify(SITE(html)) + ',"/contact-form.js"].forEach(function(u){var s=document.createElement("script");s.src=u;s.async=false;document.body.appendChild(s)})},0)})</script><!--/pre:app-->';
    html = html.replace(/<!--pre:css-->[\s\S]*?<!--\/pre:css-->/, css);
    html = html.replace(/<div id="app"[\s\S]*?<!--\/pre:app-->/, app);
    fs.writeFileSync(file, html);
    console.log(page + ": " + Math.round(html.length / 1024) + " KB");
  }
  await browser.close();
  server.close();
});
