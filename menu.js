/* Menu do site, igual ao mapa de navegação do CLAUDE.md.
   Fonte única: usado pela home (index.html) e pelas demais páginas (site.js).
   Cada item tem [português, inglês, URL, pronto]. Itens com pronto=false ficam fora do menu
   até a página existir; ao criar a página, troque para true. Uma seção sem itens prontos
   e sem página própria não aparece. */
/* Idiomas visíveis: português e espanhol (inglês oculto desde 05/12/2026). Em espanhol, carrega
   /lang-es.js, que troca os textos montados em português pelos do dicionário. */
(function () {
  var es = false;
  try { es = localStorage.getItem("lovac.site.lang") === "es"; } catch (e) {}
  if (!es || window.LV_T_READY || window.LV_ES_LOADING) return;
  window.LV_ES_LOADING = true;
  var src = "/lang-es.js?v=20261222-menu-aliancas";
  var cs = document.currentScript;
  if (document.readyState === "loading" && cs && !cs.async && !cs.defer && cs.getAttribute("src")) document.write('<script src="' + src + '"><\/script>');
  else { var s = document.createElement("script"); s.src = src; s.async = false; (document.head || document.documentElement).appendChild(s); }
})();
(function () {
  var MENU = [
    { l: ["Início", "Home"], href: "/", ready: true, groups: [] },
    { l: ["Soluções", "Solutions"], href: "/solucoes/", ready: true, groups: [{ items: [
      ["Enchentes e inundações", "Floods", "/solucoes/enchentes/", true],
      ["Desmatamento", "Deforestation", "/solucoes/desmatamento/", true],
      ["Queimadas e incêndios", "Wildfires", "/solucoes/queimadas/", true],
      ["Furacões e tempestades", "Hurricanes and storms", "/solucoes/furacoes/", true],
      ["Defesa e fronteiras", "Defence and borders", "/solucoes/defesa-fronteiras/", true],
      ["Monitoramento marítimo", "Maritime monitoring", "/solucoes/monitoramento-maritimo/", true],
      ["Monitoramento de ativos", "Asset monitoring", "/solucoes/monitoramento-ativos/", true],
      ["Movimentação de terrenos", "Ground movement", "/solucoes/movimentacao-terrenos/", true],
      ["Riscos climáticos e ambientais", "Climate and environmental risk", "/solucoes/riscos-climaticos/", true]
    ] }] },
    { l: ["Setores", "Industries"], href: "/setores/", ready: true, groups: [
      { l: ["Corporate", "Corporate"], href: "/setores/corporate/", items: [
        ["Bancos e instituições financeiras", "Banks and financial institutions", "/setores/bancos/", true],
        ["Seguros e resseguros", "Insurance and reinsurance", "/setores/seguros/", true],
        ["Energia elétrica", "Electric power", "/setores/energia/", true],
        ["Agronegócio", "Agribusiness", "/setores/agro/", false],
        ["Mineração", "Mining", "/setores/mineracao/", false],
        ["Petróleo e gás", "Oil and gas", "/setores/petroleo-gas/", true],
        ["Rodovias e ferrovias", "Roads and railways", "/setores/rodovias-ferrovias/", false],
        ["Portos e logística", "Ports and logistics", "/setores/portos-logistica/", true],
        ["Saneamento", "Water and sanitation", "/setores/saneamento/", false],
        ["Mercado imobiliário", "Real estate", "/setores/imobiliario/", true],
        ["Fundos e investimentos ESG", "ESG funds and investment", "/setores/esg/", false],
        ["Indústria", "Industry", "/setores/industria/", false]
      ] },
      { l: ["Government", "Government"], href: "/setores/government/", items: [
        ["Governos e defesa civil", "Government and civil protection", "/setores/government/", true],
        ["Defesa e segurança nacional", "Defence and national security", "/setores/defesa/", true]
      ] },
      { l: ["Alianças", "Alliances"], href: "/aliancas/", items: [
        ["Inteligência ESG", "ESG intelligence", "/aliancas/inteligencia-esg/", true],
        ["Certificação ESG", "ESG certification", "/aliancas/certificacao-esg/", true],
        ["Mercados internacionais", "International markets", "/aliancas/mercados-internacionais/", true],
        ["Investimentos sustentáveis", "Sustainable investment", "/aliancas/investimentos/", true],
        ["Crédito e seguros climáticos", "Climate credit and insurance", "/aliancas/credito-seguros/", true],
        ["Resiliência climática", "Climate resilience", "/aliancas/resiliencia-climatica/", true],
        ["Inteligência setorial", "Industry intelligence", "/aliancas/inteligencia-setorial/", true],
        ["Observatório ESG", "ESG observatory", "/aliancas/observatorio-esg/", true],
        ["Fortalecimento do associativismo", "Business associations", "/aliancas/associativismo/", true],
        ["Internacionalização", "International cooperation", "/aliancas/internacionalizacao/", true]
      ] }
    ] },
    { l: ["Clientes e parceiros", "Clients and partners"], href: "/clientes-parceiros/", ready: true, groups: [{ items: [
      ["Lista de clientes e parceiros", "Client and partner list", "/clientes-parceiros/", true],
      ["Todos os projetos", "All projects", "/projetos/", true],
      ["Projetos em defesa e fronteiras", "Defence and border projects", "/projetos/?tema=defence-borders", true],
      ["Projetos em enchentes", "Flood projects", "/projetos/?tema=floods", true],
      ["Projetos em seguros", "Insurance projects", "/projetos/?tema=insurance", true],
      ["Projetos em defesa civil", "Civil protection projects", "/projetos/?tema=civil-protection", true],
      ["Projetos em monitoramento marítimo", "Maritime monitoring projects", "/projetos/?tema=maritime", true],
      ["Projetos em tecnologia espacial", "Space technology projects", "/projetos/?tema=technology", true]
    ] }] },
    { l: ["Tecnologia", "Technology"], href: "/tecnologia/sar/", ready: true, groups: [{ items: [
      // Sem submenu (05/12/2026): o clique abre a página inteira de Tecnologia, para ser lida do início, sem saltos.
      ["Tecnologia SAR", "SAR technology", "/tecnologia/sar/", true],
      ["Constelação ICEYE", "ICEYE constellation", "/tecnologia/sar/#constelacao-iceye", false],
      ["Plataforma LOVAC", "LOVAC platform", "/tecnologia/plataforma/", false],
      ["Imagens e dados satelitais", "Satellite imagery and data", "/tecnologia/sar/#imagens-dados", false],
      ["Inteligência geoespacial", "Geospatial intelligence", "/tecnologia/sar/#inteligencia-geoespacial", false],
      ["Pedidos de imagens", "Image orders", "/tecnologia/sar/#integracoes-apis", false]
    ] }] },
    { l: ["Estudos de caso", "Case studies"], href: "/cases/", ready: true, groups: [{ items: [
      ["Todos os estudos", "All case studies", "/cases/", true],
      ["Artigos", "Articles", "/recursos/artigos/", false],
      ["Brasil", "Brazil", "/cases/brasil/", false],
      ["América do Norte", "North America", "/cases/america-do-norte/", true],
      ["América Latina", "Latin America", "/cases/america-latina/", true],
      ["Europa", "Europe", "/cases/europa/", true],
      ["Ásia", "Asia", "/cases/asia/", true],
      ["Oceania", "Oceania", "/cases/oceania/", true]
    ] }] },
    { l: ["Recursos", "Resources"], href: "/recursos/", ready: false, groups: [{ items: [
      ["Artigos", "Articles", "/recursos/artigos/", false],
      ["Relatórios técnicos", "Technical reports", "/recursos/relatorios-tecnicos/", false],
      ["Publicações científicas", "Scientific publications", "/recursos/publicacoes-cientificas/", false],
      ["Materiais institucionais", "Corporate materials", "/recursos/materiais-institucionais/", false],
      ["Perguntas frequentes", "FAQ", "/recursos/perguntas-frequentes/", false]
    ] }] },
    { l: ["Empresa", "Company"], href: "/empresa/", ready: true, groups: [{ items: [
      ["Sobre a LOVAC", "About LOVAC", "/empresa/", true],
      ["Parceria com a ICEYE", "Partnership with ICEYE", "/empresa/parceria-iceye/", false],
      ["Programa de parceiros", "Partner programme", "/empresa/programa-de-parceiros/", false]
    ] }] }
  ];

  function lang() {
    return 0; // inglês oculto: o menu sai em português e o /lang-es.js traduz quando o idioma é espanhol
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Seções visíveis, só com itens prontos.
  function sections() {
    var i = lang();
    return MENU.map(function (s) {
      var groups = s.groups.map(function (g) {
        return { label: g.l ? g.l[i] : "", href: g.href || "", items: g.items.filter(function (x) { return x[3]; }).map(function (x) { return { label: x[i], href: x[2] }; }) };
      }).filter(function (g) { return g.items.length; });
      return { label: s.l[i], href: s.href, ready: s.ready, groups: groups };
    }).filter(function (s) { return s.ready || s.groups.length; });
  }

  function active(href) {
    var path = location.pathname.replace(/\/+$/, "/");
    return href !== "/" && href.charAt(0) === "/" && href.indexOf("#") < 0 && path.indexOf(href) === 0;
  }

  // Menu de desktop: item principal com painel ao passar o mouse ou focar.
  function desktopHTML() {
    return sections().map(function (s) {
      var single = s.groups.length === 1 && s.groups[0].items.length === 1 && s.groups[0].items[0].href === s.href;
      var panel = single || !s.groups.length ? "" : '<div class="lvm-panel' + (s.groups.length > 1 ? " lvm-wide" : "") + '">' + s.groups.map(function (g) {
        return '<div class="lvm-group">' + (g.label ? '<a class="lvm-group-title" href="' + esc(g.href) + '">' + esc(g.label) + "</a>" : "") + g.items.map(function (x) {
          return '<a href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
        }).join("") + "</div>";
      }).join("") + "</div>";
      return '<div class="lvm-item' + (panel ? " lvm-has" : "") + '"><a class="lvm-top' + (active(s.href) ? " on" : "") + '" href="' + esc(s.href) + '">' + esc(s.label) + "</a>" + panel + "</div>";
    }).join("");
  }

  // Menu do celular: seções com os itens embaixo.
  function mobileHTML() {
    return sections().map(function (s) {
      return '<div class="lvm-msec"><a class="lvm-mtop" href="' + esc(s.href) + '">' + esc(s.label) + "</a>" + s.groups.map(function (g) {
        return (g.label ? '<a class="lvm-mgroup" href="' + esc(g.href) + '">' + esc(g.label) + "</a>" : "") + g.items.filter(function (x) { return x.href !== s.href; }).map(function (x) {
          return '<a class="lvm-mlink" href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
        }).join("");
      }).join("") + "</div>";
    }).join("");
  }

  var CSS = ".lvm.lvm{display:flex;gap:4px;align-items:center;font-size:13px}.lvm-item{position:relative}.lvm .lvm-top{display:block;padding:8px 10px;border-radius:999px;color:#b9c4dc;white-space:nowrap}.lvm .lvm-top:hover,.lvm .lvm-top.on,.lvm .lvm-on>.lvm-top,.lvm-item:focus-within .lvm-top{color:#fff}.lvm-has>.lvm-top:after{content:'';display:inline-block;width:5px;height:5px;margin-left:7px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:translateY(-2px) rotate(45deg);opacity:.7}.lvm-panel{position:absolute;top:100%;left:50%;transform:translateX(-50%);min-width:240px;padding:12px;margin-top:10px;border-radius:18px;background:#080c18;border:1px solid rgba(160,190,255,.16);box-shadow:0 30px 70px rgba(0,0,0,.55);opacity:0;visibility:hidden;transition:opacity .15s,visibility .15s;z-index:60}.lvm-panel:before{content:'';position:absolute;left:0;right:0;top:-12px;height:12px}.lvm-item:hover .lvm-panel,.lvm-item:focus-within .lvm-panel{opacity:1;visibility:visible}.lvm-wide{display:grid;grid-template-columns:repeat(2,minmax(220px,1fr));gap:8px;min-width:520px}.lvm-wide:has(>.lvm-group:nth-child(3)){grid-template-columns:repeat(3,minmax(210px,1fr));min-width:740px}.lvm .lvm-panel a{display:block;padding:8px 12px;border-radius:10px;color:#cfe1ff;font-size:13.5px;line-height:1.3;white-space:nowrap}.lvm .lvm-panel a:hover{background:rgba(127,166,255,.1);color:#fff}.lvm .lvm-panel a.lvm-group-title{font:400 11px 'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#7fa6ff;padding-top:6px}"
    + ".lv-mnav.is-open,.sp-h .sp-mnav.is-open{max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);overflow-y:auto;overscroll-behavior:contain}.lvm-mobile .lvm-msec{padding:6px 0;border-bottom:1px solid rgba(160,190,255,.1)}.lvm-mobile .lvm-msec a{display:block}.lvm-mobile .lvm-msec a.lvm-mtop{padding:10px 16px;font-size:15px;color:#fff}.lvm-mobile .lvm-msec a.lvm-mgroup{padding:8px 16px 4px;font:400 11px 'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#7fa6ff}.lvm-mobile .lvm-msec a.lvm-mlink{padding:7px 16px 7px 28px;font-size:14px;color:#b9c4dc}";

  function injectCSS() {
    var st = document.getElementById("lvm-css");
    if (!st) { st = document.createElement("style"); st.id = "lvm-css"; (document.head || document.documentElement).appendChild(st); }
    if (st.textContent !== CSS) st.textContent = CSS;
  }

  // Mesmos dados, no formato do template da home (x-dc não tem "if": esconde com style).
  function templateSections() {
    return sections().map(function (s) {
      var single = !s.groups.length || (s.groups.length === 1 && s.groups[0].items.length === 1 && s.groups[0].items[0].href === s.href);
      return { label: s.label, href: s.href, cls: (single ? "" : "lvm-has") + (active(s.href) ? " lvm-on" : ""), wide: s.groups.length > 1 ? "lvm-wide" : "", panelStyle: single ? "display:none" : "",
        groups: s.groups.map(function (g) { return { label: g.label, href: g.href || s.href, titleStyle: g.label ? "" : "display:none", items: g.items, mitems: g.items.filter(function (x) { return x.href !== s.href; }) }; }) };
    });
  }

  // Itens com submenu não abrem página: o clique só abre o submenu (desktop e celular).
  document.addEventListener("click", function (e) {
    var t = (e.composedPath && e.composedPath()[0]) || e.target; var a = t && t.closest && t.closest("a.lvm-top, a.lvm-mtop");
    if (!a) return;
    if (a.classList.contains("lvm-top")) {
      var it = a.closest(".lvm-item");
      if (!it || !it.classList.contains("lvm-has")) return;
      e.preventDefault(); a.focus();
    } else {
      var sec = a.closest(".lvm-msec");
      var subs = sec ? [].filter.call(sec.querySelectorAll("a"), function (x) { return x !== a && x.offsetParent !== null; }) : [];
      if (!subs.length) return;
      e.preventDefault(); e.stopPropagation();
    }
  }, true);

  window.LovacMenu = { sections: sections, templateSections: templateSections, desktopHTML: desktopHTML, mobileHTML: mobileHTML, injectCSS: injectCSS };
  injectCSS();
})();

/* Texto corrido alinhado à esquerda: justificado e com espaço entre parágrafos (regra fixa, 06/12/2026) */
(function () {
  if (typeof document === "undefined") return;
  var st = document.createElement("style");
  st.textContent = ".lv-just{text-align:justify!important}.lv-pgap{margin-bottom:1em!important}";
  (document.head || document.documentElement).appendChild(st);
  var SKIP = "header,footer,nav,[class*=hero],[class*=Hero],.lvc,.lv-contact,button,a,figcaption,blockquote,.cu-testi,[class*=quote]";
  function run() {
    var ps = document.querySelectorAll("p:not([data-lvj])");
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!p.offsetParent) continue;
      var t = (p.textContent || "").replace(/\s+/g, " ").trim();
      var n = p.nextElementSibling, nl = n && n.tagName === "P" && (n.textContent || "").replace(/\s+/g, " ").trim().length >= 160;
      if (t.length < 160 && !nl) continue;
      p.setAttribute("data-lvj", "1");
      if (p.closest(SKIP)) continue;
      var cs = getComputedStyle(p);
      if (!/^(start|left|justify)$/.test(cs.textAlign)) continue;
      if (p.getBoundingClientRect().width < 300) continue;
      if (t.length >= 160) p.classList.add("lv-just");
      if (n && n.tagName === "P" && parseFloat(cs.marginBottom) + parseFloat(getComputedStyle(n).marginTop) < parseFloat(cs.fontSize) * 0.6) p.classList.add("lv-pgap");
    }
  }
  var tm;
  function later() { clearTimeout(tm); tm = setTimeout(run, 250); }
  function start() {
    run();
    try { new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open", "hidden"] }); } catch (e) {}
    window.addEventListener("resize", function () { [].forEach.call(document.querySelectorAll("p[data-lvj]"), function (p) { p.removeAttribute("data-lvj"); p.classList.remove("lv-just", "lv-pgap"); }); later(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
