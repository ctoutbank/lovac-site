/* Animações didáticas das Alianças: uma história em três passos por projeto (SVG + CSS, PT e ES).
   Classes de visibilidade na cena: o1/o2/o3 = só naquele passo; o12 = passos 1 e 2; f2/f3 = a partir do passo.
   Cores fixas em todas as cenas: azul = água, vermelho = em risco, amarelo = a verificar, verde = seguro ou confirmado. */
(function () {
  "use strict";
  var SECS = 7, es = false;
  var L = function (pt, sp) { return es ? sp : pt; };
  var esc = function (x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var RISK = "#ff7a5c", OK = "#5fd39a", WARN = "#f5c15d", LINE = "#8edcff", INK = "#dbe7f7", BODY = "#1d3a55", WATER = "#2f7fb0";

  /* ---------- peças de desenho ---------- */
  var at = function (x, y, inner, cls, d) { return '<g transform="translate(' + x + " " + y + ')"><g' + (cls ? ' class="' + cls + '"' : "") + (d != null ? ' style="--d:' + d + 's"' : "") + ">" + inner + "</g></g>"; };
  var g = function (cls, inner) { return '<g class="' + cls + '">' + inner + "</g>"; };
  var tx = function (x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || "middle") + '" fill="' + (o.c || INK) + '" font-size="' + (o.s || 14) + '">' + esc(s) + "</text>"; };
  var S = 'stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  var house = function (c) { return '<path d="M-13 0V-15L0-27L13-15V0Z" fill="' + (c || BODY) + '" ' + S + '/><path d="M-4 0V-10H4V0" fill="none" ' + S + "/>"; };
  var factory = function () { return '<path d="M-24 0V-22L-10-14V-22L4-14V-22L18-14V-36H25V0Z" fill="' + BODY + '" ' + S + '/><path d="M-16-6H-10M-3-6H3M10-6H16" fill="none" ' + S + "/>"; };
  var depot = function () { return '<path d="M-20 0V-16L0-25L20-16V0Z" fill="' + BODY + '" ' + S + '/><path d="M-11 0V-11H11V0M-11-6H11" fill="none" ' + S + "/>"; };
  var store = function () { return '<path d="M-17 0V-14H17V0Z" fill="' + BODY + '" ' + S + '/><path d="M-20-14L-16-24H16L20-14Z" fill="#2b5878" ' + S + '/><path d="M-4 0V-9H5V0" fill="none" ' + S + "/>"; };
  var tower = function () { return '<path d="M-17 0V-46H17V0Z" fill="' + BODY + '" ' + S + '/><path d="M-9-37H-4M4-37H9M-9-27H-4M4-27H9M-9-17H-4M4-17H9M-4 0V-9H4V0" fill="none" ' + S + "/>"; };
  var truck = function () { return '<path d="M-17-4V-17H4V-4ZM4-4V-13H11L16-8V-4Z" fill="#2b5878" ' + S + '/><circle cx="-9" cy="-3" r="3.6" fill="#07121e" ' + S + '/><circle cx="9" cy="-3" r="3.6" fill="#07121e" ' + S + "/>"; };
  var tree = function () { return '<path d="M0 0V-7" ' + S + '/><path d="M-9-6L0-26L9-6Z" fill="#2f7d5b" stroke="#79dcae" stroke-width="1.3" stroke-linejoin="round"/>'; };
  var pylon = function () { return '<path d="M-14 0L-4-46H4L14 0M-10-18L9-30M10-18L-9-30M-20-34H20M-15-42H15" fill="none" ' + S + "/>"; };
  var pump = function () { return '<path d="M-24 0V-20A12 6 0 0 1 0-20V0Z" fill="' + BODY + '" ' + S + '/><path d="M0-9H14V-26H24" fill="none" stroke="' + LINE + '" stroke-width="4"/><path d="M-24-20A12 6 0 0 0 0-20" fill="none" ' + S + "/>"; };
  var crane = function () { return '<path d="M-20 0V-40H24M-8 0V-40M-20-20L-8-40M14-40V-24M8-24H20V-14H8Z" fill="none" ' + S + "/>"; };
  var ship = function () { return '<path d="M-34-12H34L25 2H-27Z" fill="' + BODY + '" ' + S + '/><path d="M-22-12V-23H-10V-12M-10-12V-23H2V-12M2-12V-23H14V-12" fill="#2b5878" ' + S + '/><path d="M19-12V-30H28V-12" fill="' + BODY + '" ' + S + "/>"; };
  var person = function (c) { return '<circle cy="-19" r="5.5" fill="' + (c || "#2b5878") + '" ' + S + '/><path d="M-9 0V-5A9 8 0 0 1 9-5V0Z" fill="' + (c || "#2b5878") + '" ' + S + "/>"; };
  var sat = function () { return '<g class="alm-sat"><rect x="-8" y="-7" width="16" height="14" rx="2" fill="#2b5878" ' + S + '/><path d="M-30-5H-12V5H-30ZM12-5H30V5H12ZM-12 0H-8M8 0H12M-21-5V5M21-5V5" fill="#163049" ' + S + "/></g>"; };
  /* satélite com feixe: o feixe desce de (x,y) até a base x1..x2 na altura yb */
  var radar = function (x, y, x1, x2, yb) {
    var arc = ""; [0, 1, 2].forEach(function (i) { arc += '<path class="alm-wave" style="--d:' + i * .7 + 's;--dy:' + (yb - y - 24) + "px;--k:" + ((x2 - x1) / 24).toFixed(1) + '" d="M-10 0Q0 5 10 0" fill="none" stroke="' + LINE + '" stroke-width="2" vector-effect="non-scaling-stroke"/>'; });
    return '<path d="M' + x + " " + (y + 8) + "L" + x1 + " " + yb + "H" + x2 + 'Z" fill="' + LINE + '" opacity=".13"/><g transform="translate(' + (x + (x1 + x2) / 2) / 2 + " " + (y + 16) + ')">' + arc + "</g>" + at(x, y, sat());
  };
  var ring = function (c, r) { return '<circle class="alm-ring" cy="-12" r="' + (r || 25) + '" fill="' + c + '" fill-opacity=".14" stroke="' + c + '" stroke-width="2.4"/>'; };
  var dot = function (c, s) { return '<circle r="10.5" fill="' + c + '"/><text y="4.8" text-anchor="middle" font-size="13.5" font-weight="700" fill="#07121e" class="alm-nh">' + s + "</text>"; };
  var ok = function (c) { return '<circle r="10.5" fill="' + (c || OK) + '"/><path d="M-4.6.3L-1.2 3.8L5-3.4" fill="none" stroke="#07121e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var no = function () { return '<circle r="10.5" fill="' + RISK + '"/><path d="M-4-4L4 4M4-4L-4 4" stroke="#07121e" stroke-width="2.6" stroke-linecap="round"/>'; };
  var cloud = function () { return '<path d="M-28 8A11 11 0 0 1-24-12A16 16 0 0 1 6-16A13 13 0 0 1 26-6A8 8 0 0 1 26 8Z" fill="#8fa6bd" fill-opacity=".5" stroke="#c9d8ea" stroke-width="1.2"/>'; };
  /* etiqueta: caixa com texto centrado */
  var tag = function (w, s, c, solid) { return '<rect x="' + -w / 2 + '" y="-12" width="' + w + '" height="24" rx="6" fill="' + (solid ? c : "#0a1a2a") + '" stroke="' + (c || LINE) + '" stroke-width="1.4"/><text y="4.8" text-anchor="middle" font-size="13.5" fill="' + (solid ? "#07121e" : INK) + '" class="alm-nh"' + (solid ? ' font-weight="600"' : "") + ">" + esc(s) + "</text>"; };
  /* ficha com título e linhas [marcador, texto] */
  var sheet = function (w, h, title, rows) { return '<rect width="' + w + '" height="' + h + '" rx="9" fill="#0d2235" stroke="' + LINE + '" stroke-width="1.5"/>' + tx(w / 2, 23, title, { s: 14 }) + '<path d="M12 33H' + (w - 12) + '" stroke="#2c4a66"/>' + rows.map(function (r, i) { return at(25, 53 + i * 28, r[0]) + tx(44, 58 + i * 28, r[1], { a: "start", s: 13.5 }); }).join(""); };
  var link = function (d, cls, c) { return '<path class="' + (cls || "") + '" d="' + d + '" fill="none" stroke="' + (c || LINE) + '" stroke-width="2" stroke-dasharray="5 6"/>'; };
  var ground = '<rect width="480" height="340" fill="#081624"/><path d="M0 85H480M0 170H480M0 255H480M96 0V340M192 0V340M288 0V340M384 0V340" stroke="#12293e" stroke-width="1"/>';
  
  /* ---------- histórias ---------- */
  var ST = {
    "inteligencia-esg": {
      v: "portfolio",
      q: ["Quais partes do negócio uma enchente pode atingir?", "¿Qué partes del negocio puede afectar una inundación?"],
      s: [["A empresa marca no mapa a fábrica, os depósitos e os fornecedores dos quais ela depende.", "La empresa marca en el mapa la fábrica, los depósitos y los proveedores de los que depende."],
        ["O radar mostra até onde a água chegou. O que está dentro da mancha aparece em vermelho.", "El radar muestra hasta dónde llegó el agua. Lo que queda dentro de la mancha sale en rojo."],
        ["A lista indica a ordem de ação: primeiro o depósito, depois a rota e, então, o fornecedor.", "La lista indica el orden de acción: primero el depósito, luego la ruta y, después, el proveedor."]],
      k: ["w", "r", "l"],
      d: function () {
        return '<path d="M0 290Q120 262 240 288T480 282V340H0Z" fill="' + WATER + '"/>' + g("f2 rise", '<path d="M0 226Q90 182 190 214Q250 236 330 214Q420 196 480 236V340H0Z" fill="' + WATER + '" opacity=".6"/>') +
          link("M150 122L100 236", "", "#6f8fae") + link("M150 122L250 250", "", "#6f8fae") + link("M150 122L262 92", "", "#6f8fae") +
          g("f2", link("M150 122L250 250", "", RISK)) +
          at(100, 240, ring(RISK, 28), "f2") + at(250, 254, ring(RISK), "f2") +
          at(150, 130, factory(), "pop", 0) + at(100, 240, depot(), "pop", .5) + at(250, 254, house(), "pop", 1) + at(262, 96, house(), "pop", 1.5) +
          tx(150, 148, L("Fábrica", "Fábrica")) + tx(100, 260, L("Depósito", "Depósito")) + tx(250, 274, L("Fornecedor A", "Proveedor A")) + tx(262, 114, L("Fornecedor B", "Proveedor B")) +
          tx(420, 322, L("Rio", "Río"), { c: "#bfe6ff" }) + g("o2", radar(200, 32, 40, 400, 214)) +
          g("f3", at(124, 214, dot(INK, "1")) + at(206, 190, dot(INK, "2")) + at(276, 230, dot(INK, "3")) + at(332, 62, sheet(138, 124, L("O que fazer", "Qué hacer"), [[dot(INK, "1"), L("Depósito", "Depósito")], [dot(INK, "2"), L("Rota", "Ruta")], [dot(INK, "3"), L("Fornecedor A", "Proveedor A")]])));
      }
    },
    "certificacao-esg": {
      v: "audit",
      q: ["Como provar que uma área continua preservada?", "¿Cómo probar que un área sigue conservada?"],
      s: [["O limite da área é registrado com uma imagem inicial, que passa a ser a referência.", "El límite del área se registra con una imagen inicial, que pasa a ser la referencia."],
        ["O radar volta a observar, mesmo com nuvens, e aponta em amarelo o trecho que mudou.", "El radar vuelve a observar, incluso con nubes, y marca en amarillo la parte que cambió."],
        ["Um técnico confere o local. Imagem, vistoria e registro formam a prova para o auditor.", "Un técnico revisa el lugar. Imagen, inspección y registro forman la prueba para el auditor."]],
      k: ["o", "y", "l"],
      d: function () {
        var T = [[84, 178], [124, 162], [164, 172], [98, 216], [140, 208], [182, 214], [84, 254], [124, 250], [166, 258], [206, 172], [212, 256]], C = [[246, 180], [284, 186], [250, 218], [290, 222], [258, 256]];
        return '<path d="M46 150L186 124L330 146L318 276L70 284Z" fill="#12382f"/><path class="alm-draw" pathLength="100" d="M46 150L186 124L330 146L318 276L70 284Z" fill="none" stroke="' + OK + '" stroke-width="3" stroke-linejoin="round"/>' +
          T.map(function (a) { return at(a[0], a[1], tree()); }).join("") + g("o1", C.map(function (a) { return at(a[0], a[1], tree()); }).join("")) +
          g("f2", '<path class="alm-ring" d="M230 148L312 156L306 264L234 268Z" fill="' + WARN + '" fill-opacity=".2" stroke="' + WARN + '" stroke-width="2.6"/>' + C.map(function (a) { return '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="5" ry="2.6" fill="#8c6b3f"/>'; }).join("")) +
          at(188, 308, tag(190, L("Limite registrado", "Límite registrado"), OK), "o1") + at(188, 308, tag(190, L("Trecho que mudou", "Parte que cambió"), WARN), "o2") + at(188, 308, tag(190, L("Conferência no local", "Revisión en el lugar"), OK), "o3") +
          g("o2", radar(190, 34, 60, 320, 140) + at(120, 88, cloud()) + at(262, 92, cloud())) +
          at(270, 226, person("#2f7d5b"), "o3 walk") +
          g("f3", at(344, 84, sheet(126, 124, L("Prova", "Prueba"), [[ok(), L("Imagem", "Imagen")], [ok(), L("Vistoria", "Inspección")], [ok(), L("Registro", "Registro")]])));
      }
    },
    "mercados-internacionais": {
      v: "supply",
      q: ["Como mostrar ao comprador de onde vem o produto?", "¿Cómo mostrar al comprador de dónde viene el producto?"],
      s: [["O comprador no exterior informa o que exige: origem, situação da área e documentos.", "El comprador en el exterior informa lo que exige: origen, estado del área y documentos."],
        ["Cada lote é ligado à fazenda de origem. A que tem sinal de mudança fica em análise.", "Cada lote se vincula a su finca de origen. La que tiene señal de cambio queda en análisis."],
        ["Os lotes conferidos seguem com seu dossiê. O que está em análise espera a verificação.", "Los lotes revisados siguen con su expediente. El que está en análisis espera verificación."]],
      k: ["o", "y", "l"],
      d: function () {
        var farm = function (y, c) { return '<path d="M-32-20L26-24L34 14L-28 18Z" fill="#17402f" stroke="' + c + '" stroke-width="2.4"/><path d="M-22-12L24-15M-22-2L27-5M-21 8L29 5" transform="translate(0 0)" stroke="#5fae86" stroke-width="2"/>'; };
        return '<path d="M296 262Q340 254 380 262T480 258V340H296Z" fill="' + WATER + '" opacity=".75"/>' +
          at(62, 70, farm(0, OK), "pop", 0) + at(62, 162, farm(0, OK), "pop", .4) + at(62, 254, farm(0, OK), "pop", .8) + tx(62, 108, L("Fazenda A", "Finca A")) + tx(62, 200, L("Fazenda B", "Finca B")) + tx(62, 292, L("Fazenda C", "Finca C")) +
          g("f2", link("M100 68L196 150", "flow") + link("M100 160L190 160", "flow") + link("M100 250L196 172", "", WARN) + '<path class="alm-ring" d="M30 234L88 230L96 268L34 272Z" fill="' + WARN + '" fill-opacity=".25" stroke="' + WARN + '" stroke-width="2.6"/>' + at(104, 44, ok()) + at(104, 136, ok()) + at(104, 228, dot(WARN, "?"))) +
          at(222, 180, depot()) + tx(222, 200, L("Exportador", "Exportador")) +
          at(426, 112, tower()) + tx(426, 132, L("Comprador", "Comprador")) +
          g("o1", at(226, 26, sheet(142, 124, L("Exigências", "Exigencias"), [[dot(LINE, "1"), L("Origem", "Origen")], [dot(LINE, "2"), L("Área", "Área")], [dot(LINE, "3"), L("Documentos", "Documentos")]])) + link("M402 88H374", "flow")) +
          g("o2", radar(252, 34, 20, 104, 230)) +
          at(330, 258, ship(), "sail") +
          g("f3", link("M246 172Q290 190 308 230", "flow") + link("M392 236Q424 200 426 146", "flow", OK) + at(300, 90, tag(106, L("Dossiê", "Expediente"), OK) + at(53, -12, ok())) + link("M354 90H402", "flow", OK) + at(160, 300, tag(120, L("Em análise", "En análisis"), WARN)));
      }
    },
    "investimentos": {
      v: "progress",
      q: ["Como acompanhar uma obra do diagnóstico ao resultado?", "¿Cómo seguir una obra del diagnóstico al resultado?"],
      s: [["O histórico de enchentes mostra quais casas e vias são atingidas e onde agir primeiro.", "El historial de inundaciones muestra qué casas y vías se afectan y dónde actuar primero."],
        ["Especialistas desenham a obra e definem custo, prazo e meta para apresentar ao banco.", "Los especialistas diseñan la obra y definen costo, plazo y meta para presentar al banco."],
        ["Com a obra pronta, novas imagens permitem comparar a área atingida antes e depois.", "Con la obra lista, nuevas imágenes permiten comparar el área afectada antes y después."]],
      k: null,
      kk: [[WATER, "Água", "Agua"], [RISK, "Em risco", "En riesgo"], [WARN, "Em projeto", "En proyecto"], [OK, "Depois da obra", "Después de la obra"]],
      d: function () {
        var H = [[60, 150], [120, 142], [180, 150], [240, 142], [90, 204], [150, 200], [210, 204], [268, 198]];
        return '<path d="M0 270Q90 254 170 268T340 262Q410 258 480 266V340H0Z" fill="' + WATER + '"/>' + g("o1 rise", '<path d="M0 182Q90 160 170 176T340 170Q410 164 480 178V340H0Z" fill="' + WATER + '" opacity=".6"/>') + g("o3", '<path d="M0 244Q90 232 170 242T340 236Q410 232 480 240V340H0Z" fill="' + WATER + '" opacity=".6"/>') +
          H.map(function (h, i) { return (i > 3 ? at(h[0], h[1], ring(RISK, 22), "o1") + at(h[0], h[1], ring(OK, 22), "o3") : "") + at(h[0], h[1], house(), "pop", i * .12); }).join("") +
          tx(160, 106, L("Bairro", "Barrio")) + tx(60, 318, L("Rio", "Río"), { c: "#bfe6ff" }) +
          '<path class="o2 alm-dash" d="M20 226Q110 214 180 224T330 218" fill="none" stroke="' + WARN + '" stroke-width="5" stroke-dasharray="10 8"/>' + '<path class="o3" d="M20 226Q110 214 180 224T330 218" fill="none" stroke="#c9d8ea" stroke-width="7" stroke-linecap="round"/>' +
          at(174, 254, tag(148, L("Obra planejada", "Obra planificada"), WARN), "o2") + at(174, 256, tag(148, L("Obra concluída", "Obra terminada"), OK), "o3") +
          g("o1", radar(190, 34, 20, 320, 176) + at(358, 118, sheet(112, 96, L("Diagnóstico", "Diagnóstico"), [[dot(RISK, "!"), L("Casas", "Casas")], [dot(RISK, "!"), L("Vias", "Vías")]]))) +
          g("o2", at(352, 104, sheet(118, 124, L("Projeto", "Proyecto"), [[dot(WARN, "$"), L("Custo", "Costo")], [dot(WARN, "2"), L("Prazo", "Plazo")], [dot(WARN, "3"), L("Meta", "Meta")]]).replace(">2<", ">◷<").replace(">3<", ">◎<"))) +
          g("o3", at(352, 96, '<rect width="118" height="150" rx="9" fill="#0d2235" stroke="' + LINE + '" stroke-width="1.5"/>' + tx(59, 22, L("Área atingida", "Área afectada"), { s: 13 }) + '<rect class="alm-bar" x="20" y="40" width="30" height="82" rx="3" fill="' + RISK + '"/><rect class="alm-bar" x="68" y="92" width="30" height="30" rx="3" fill="' + OK + '"/>' + tx(35, 140, L("Antes", "Antes"), { s: 13 }) + tx(83, 140, L("Depois", "Después"), { s: 13 })));
      }
    },
    "credito-seguros": {
      v: "risk",
      q: ["Como a altura da água orienta o banco e a seguradora?", "¿Cómo la altura del agua orienta al banco y a la aseguradora?"],
      s: [["O banco localiza cada imóvel dado em garantia e vê quais ficam em terreno mais baixo.", "El banco ubica cada inmueble dado en garantía y ve cuáles están en terreno más bajo."],
        ["A profundidade da água é medida. Se passar da linha do contrato, o gatilho é atingido.", "Se mide la profundidad del agua. Si supera la línea del contrato, se alcanza el gatillo."],
        ["Cada imóvel recebe um encaminhamento: vistoria, avaliação da garantia ou sem impacto.", "Cada inmueble recibe un tratamiento: inspección, revisión de la garantía o sin impacto."]],
      k: ["w", "r", "y", "o"],
      d: function () {
        return g("o2 rise", '<rect x="0" y="186" width="480" height="130" fill="' + WATER + '" opacity=".75"/>') + g("o1", '<rect x="0" y="288" width="480" height="28" fill="' + WATER + '"/>') + g("o3", '<rect x="0" y="268" width="480" height="50" fill="' + WATER + '" opacity=".75"/>') +
          at(150, 250, house(), "pop alm-big", 0) + at(270, 212, factory(), "pop alm-big", .4) + at(400, 150, tower(), "pop alm-big", .8) +
          '<path d="M0 296H84L104 250H198L218 212H326L346 150H480V340H0Z" fill="#1b2f3f" stroke="#4d6b85" stroke-width="2"/>' +
          g("o2 rise", '<path d="M0 186H338L326 212H218L198 250H104L84 296H0Z" fill="' + WATER + '" opacity=".45"/>') +
          tx(150, 270, L("Casa", "Casa")) + tx(272, 234, L("Indústria", "Industria")) + tx(410, 172, L("Prédio", "Edificio")) +
          g("f2", '<path d="M40 296V170" stroke="' + INK + '" stroke-width="3"/><path d="M34 280H46M34 258H46M34 236H46M34 214H46M34 192H46M34 170H46" stroke="' + INK + '" stroke-width="2"/><path d="M28 206H338" stroke="' + WARN + '" stroke-width="2.6" stroke-dasharray="8 5"/>') +
          at(92, 152, tag(150, L("Linha do contrato", "Línea del contrato"), WARN), "f2") +
          g("o1", at(150, 178, tag(82, L("Garantia", "Garantía"), LINE)) + at(270, 130, tag(82, L("Garantia", "Garantía"), LINE)) + at(400, 60, tag(82, L("Garantia", "Garantía"), LINE))) +
          g("o2", radar(200, 32, 60, 330, 186) + at(262, 92, tag(140, L("Gatilho atingido", "Gatillo alcanzado"), RISK, 1))) +
          g("f3", at(160, 196, tag(84, L("Vistoria", "Inspección"), RISK, 1)) + at(274, 130, tag(130, L("Avaliar garantia", "Revisar garantía"), WARN, 1)) + at(400, 60, tag(104, L("Sem impacto", "Sin impacto"), OK, 1)));
      }
    },
    "resiliencia-climatica": {
      v: "water",
      q: ["O que uma rede de lojas faz antes, durante e depois?", "¿Qué hace una red de tiendas antes, durante y después?"],
      s: [["Com o alerta, a loja perto do rio transfere produtos para o depósito em área segura.", "Con la alerta, la tienda junto al río traslada productos al depósito en zona segura."],
        ["O radar enxerga através da chuva e mostra quais lojas e acessos a água já alcançou.", "El radar ve a través de la lluvia y muestra qué tiendas y accesos ya alcanzó el agua."],
        ["A água recua. Cada loja passa por vistoria e só reabre quando a equipe confirma.", "El agua retrocede. Cada tienda pasa por revisión y solo reabre cuando el equipo confirma."]],
      k: ["w", "r", "y", "o"],
      d: function () {
        return '<path d="M0 262Q120 236 240 262T480 254V300H0Z" fill="' + WATER + '"/>' + g("o2 rise", '<path d="M0 182Q110 156 230 180Q300 196 350 220Q420 240 480 236V300H0Z" fill="' + WATER + '" opacity=".65"/>') + g("f3", '<path d="M0 236Q120 214 240 238T480 240V300H0Z" fill="' + WATER + '" opacity=".35"/>') +
          '<path d="M96 214Q170 150 250 120T420 96" fill="none" stroke="#3d566d" stroke-width="9" stroke-linecap="round"/><path d="M96 214Q170 150 250 120T420 96" fill="none" stroke="#a9bfd4" stroke-width="1.4" stroke-dasharray="7 7"/><path d="M250 120L268 214" stroke="#3d566d" stroke-width="7"/>' +
          at(92, 220, ring(RISK, 27), "o2") + at(268, 222, ring(RISK, 27), "o2") + at(92, 220, ring(WARN, 27), "o3") + at(268, 222, ring(OK, 27), "o3") +
          at(92, 220, store(), "pop", 0) + at(268, 222, store(), "pop", .4) + at(420, 96, depot(), "pop", .8) + tx(92, 240, L("Loja 1", "Tienda 1")) + tx(268, 242, L("Loja 2", "Tienda 2")) + tx(414, 118, L("Depósito seguro", "Depósito seguro")) +
          g("o1", '<g class="alm-truck">' + truck() + "</g>" + at(88, 150, tag(90, L("Alerta", "Alerta"), WARN, 1)) + '<g class="alm-truck" style="--d:-3.5s">' + truck() + "</g>") +
          g("o2", radar(150, 30, 30, 330, 180) + at(236, 66, cloud()) + at(80, 82, cloud()) + '<path class="alm-rain" d="M60 98l-5 14M80 98l-5 14M100 98l-5 14M216 84l-5 14M236 84l-5 14M256 84l-5 14" stroke="#9fd4f5" stroke-width="2" stroke-linecap="round"/>' + at(160, 160, no())) +
          g("f3", at(92, 176, tag(104, L("Em vistoria", "En revisión"), WARN, 1)) + at(280, 178, tag(88, L("Reaberta", "Reabierta"), OK, 1))) +
          '<path d="M80 320H400" stroke="#3d566d" stroke-width="3"/>' + [[80, L("Antes", "Antes")], [240, L("Durante", "Durante")], [400, L("Depois", "Después")]].map(function (a, i) { return at(a[0], 320, tag(88, a[1], "#4d6b85")) + at(a[0], 320, tag(88, a[1], LINE, 1), "o" + (i + 1)); }).join("");
      }
    },
    "inteligencia-setorial": {
      v: "network",
      q: ["Por que cada setor precisa de uma leitura própria?", "¿Por qué cada sector necesita una lectura propia?"],
      s: [["Cada setor lista o que não pode parar: subestações, bombas de água, pátios e acessos.", "Cada sector lista lo que no puede parar: subestaciones, bombas de agua, patios y accesos."],
        ["A mesma passagem do satélite responde a uma pergunta diferente em cada um dos setores.", "El mismo paso del satélite responde a una pregunta diferente en cada uno de los sectores."],
        ["A resposta chega à equipe de operação, que sabe qual local deve inspecionar primeiro.", "La respuesta llega al equipo de operación, que sabe qué lugar debe inspeccionar primero."]],
      k: ["r", "o", "l"],
      d: function () {
        var X = [84, 240, 396], N = [L("Energia", "Energía"), L("Saneamento", "Saneamiento"), L("Porto", "Puerto")], I = [pylon(), pump(), crane()], Q = [L("Há acesso?", "¿Hay acceso?"), L("Alagou?", "¿Se inundó?"), L("Pátio livre?", "¿Patio libre?")];
        return X.map(function (x, i) {
          return '<rect x="' + (x - 68) + '" y="126" width="136" height="92" rx="10" fill="#0d2235" stroke="#2c4a66" stroke-width="1.5"/>' + at(x, 190, I[i], "pop", i * .4) + tx(x, 210, N[i]) + at(x, 106, tag(118, Q[i], LINE), "f2");
        }).join("") + '<rect x="134" y="254" width="212" height="64" rx="10" fill="#0d2235" stroke="' + LINE + '" stroke-width="1.6"/>' + tx(240, 276, L("Central de operação", "Central de operación")) + at(240, 298, tag(188, L("Aguardando dados", "A la espera de datos"), "#4d6b85"), "o12") +
          g("o2", at(240, 30, sat()) + X.map(function (x) { return '<path class="alm-blink" d="M240 40L' + (x - 50) + " 94H" + (x + 50) + 'Z" fill="' + LINE + '" opacity=".16"/>'; }).join("")) +
          g("f3", '<rect x="172" y="126" width="136" height="92" rx="10" fill="' + RISK + '" fill-opacity=".12" stroke="' + RISK + '" stroke-width="2.6" class="alm-ring"/>' + at(144, 132, ok()) + at(456, 132, ok()) + at(300, 132, dot(RISK, "!")) + link("M84 220V250Q84 276 130 276", "flow") + link("M240 220V252", "flow", RISK) + link("M396 220V250Q396 276 350 276", "flow") +
            at(240, 298, tag(188, L("Inspecionar bomba 1º", "Revisar bomba 1.º"), RISK, 1))) +
          at(240, 60, tag(230, L("O que não pode parar", "Lo que no puede parar"), LINE), "o1");
      }
    },
    "observatorio-esg": {
      v: "dashboard",
      q: ["Como dados soltos viram informação para decidir?", "¿Cómo los datos sueltos se vuelven información para decidir?"],
      s: [["Imagens de radar, dados ambientais, economia e normas chegam de fontes diferentes.", "Imágenes de radar, datos ambientales, economía y normas llegan de fuentes diferentes."],
        ["O observatório organiza tudo por região e período e explica como cada número foi feito.", "El observatorio ordena todo por región y período y explica cómo se hizo cada número."],
        ["O boletim leva a mesma informação a governos, empresas e bancos, sem dados sigilosos.", "El boletín lleva la misma información a gobiernos, empresas y bancos, sin datos privados."]],
      k: ["l", "o"],
      d: function () {
        var F = [L("Radar", "Radar"), L("Ambiente", "Ambiente"), L("Economia", "Economía"), L("Normas", "Normas")], P = [L("Governos", "Gobiernos"), L("Empresas", "Empresas"), L("Bancos", "Bancos")];
        return F.map(function (f, i) { var y = 70 + i * 66; return link("M112 " + y + "Q150 " + y + " 172 " + (128 + i * 28), i < 9 ? "flow" : "") + at(62, y, tag(100, f, LINE), "pop", i * .35); }).join("") +
          '<rect x="172" y="84" width="140" height="172" rx="12" fill="#0d2235" stroke="' + LINE + '" stroke-width="1.8"/>' + tx(242, 108, L("Observatório", "Observatorio")) +
          g("o1", [[204, 150], [236, 138], [272, 156], [214, 188], [252, 184], [284, 206], [226, 224], [262, 230]].map(function (a, i) { return '<rect class="alm-jit" style="--d:' + i * -.4 + 's" x="' + a[0] + '" y="' + a[1] + '" width="11" height="11" rx="2" fill="' + [LINE, OK, WARN, "#b9a5f2"][i % 4] + '"/>'; }).join("")) +
          g("f2", [30, 46, 62, 78].map(function (h, i) { return '<rect class="alm-bar" style="--d:' + i * .2 + 's" x="' + (192 + i * 26) + '" y="' + (218 - h) + '" width="18" height="' + h + '" rx="2" fill="' + [LINE, OK, WARN, "#b9a5f2"][i] + '"/>'; }).join("") + '<path d="M186 219H298" stroke="' + INK + '" stroke-width="1.6"/>' + tx(242, 240, L("Por região", "Por región"), { s: 13 })) +
          at(242, 288, tag(176, L("Fonte e método claros", "Fuente y método claros"), OK), "o2") +
          g("f3", P.map(function (f, i) { var y = 96 + i * 74; return link("M312 170Q344 " + (170 + (y - 170) * .4) + " 366 " + y, "flow", OK) + at(416, y, tag(98, f, OK)); }).join("") + at(242, 288, tag(150, L("Boletim mensal", "Boletín mensual"), OK, 1)));
      }
    },
    "associativismo": {
      v: "collective",
      q: ["Como pequenas empresas dividem um serviço de satélite?", "¿Cómo las pequeñas empresas comparten un servicio satelital?"],
      s: [["Sozinha, cada empresa não tem escala. Juntas, contratam uma só cobertura da região.", "Sola, cada empresa no tiene escala. Juntas, contratan una sola cobertura de la región."],
        ["Cada uma escolhe seu nível: só alertas, acompanhar unidades ou integrar aos sistemas.", "Cada una elige su nivel: solo alertas, seguir sus unidades o integrar con sus sistemas."],
        ["A entidade acompanha quem usa, quanto custa e quem renova, e mais empresas aderem.", "La entidad sigue quién lo usa, cuánto cuesta y quién renueva, y más empresas se suman."]],
      k: null,
      kk: [[LINE, "Essencial", "Esencial"], [WARN, "Empresarial", "Empresarial"], [OK, "Corporativo", "Corporativo"]],
      d: function () {
        var A = [[92, 196], [150, 176], [214, 170], [264, 198], [116, 246], [186, 238], [246, 254]], C = [LINE, LINE, WARN, LINE, WARN, OK, LINE], B = [[62, 238], [176, 284], [296, 234]];
        var mk = function (a, c) { return at(a[0], a[1], '<circle cy="-12" r="22" fill="' + c + '" fill-opacity=".22" stroke="' + c + '" stroke-width="2.4"/>', "f2"); };
        return '<ellipse class="alm-cover" cx="180" cy="218" rx="156" ry="88" fill="' + LINE + '" fill-opacity=".1" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="7 6"/>' + g("o1", radar(180, 32, 30, 330, 190)) +
          A.map(function (a, i) { return mk(a, C[i]) + at(a[0], a[1], store(), "pop", i * .15); }).join("") + g("f3", B.map(function (a, i) { return '<g transform="translate(' + a[0] + " " + a[1] + ')"><g class="popin" style="--d:' + i * .4 + 's"><circle cy="-12" r="22" fill="' + LINE + '" fill-opacity=".22" stroke="' + LINE + '" stroke-width="2.4"/>' + store() + "</g></g>"; }).join("")) +
          at(180, 324, tag(210, L("Uma cobertura para todos", "Una cobertura para todos"), LINE), "o1") + at(180, 324, tag(210, L("Cada uma no seu nível", "Cada una en su nivel"), LINE), "o2") + at(180, 324, tag(210, L("Novas empresas entram", "Se suman más empresas"), OK), "o3") +
          g("o2", at(344, 60, sheet(128, 124, L("Níveis", "Niveles"), [[dot(LINE, "1"), L("Alertas", "Alertas")], [dot(WARN, "2"), L("Unidades", "Unidades")], [dot(OK, "3"), L("Sistemas", "Sistemas")]]))) +
          g("f3", at(344, 60, sheet(128, 124, L("Entidade mede", "La entidad mide"), [[ok(), L("Uso", "Uso")], [ok(), L("Custo", "Costo")], [ok(), L("Renovação", "Renovación")]])));
      }
    },
    "internacionalizacao": {
      v: "routes",
      q: ["Como um projeto local vira cooperação internacional?", "¿Cómo un proyecto local se vuelve cooperación internacional?"],
      s: [["Projetos do Brasil são reunidos em uma pasta, com objetivo, custo e benefício claros.", "Los proyectos de Brasil se reúnen en una carpeta, con objetivo, costo y beneficio claros."],
        ["Uma missão leva a pasta a reuniões técnicas com instituições interessadas de fora.", "Una misión lleva la carpeta a reuniones técnicas con instituciones interesadas de fuera."],
        ["O acordo define quem faz o quê, o prazo e os indicadores para acompanhar o projeto.", "El acuerdo define quién hace qué, el plazo y los indicadores para seguir el proyecto."]],
      k: ["l", "o"],
      d: function () {
        var arc = "M120 236Q170 70 330 104";
        return '<circle cx="225" cy="176" r="146" fill="#0c2236" stroke="#3d6485" stroke-width="1.8"/><g fill="#1a4256" stroke="#2f6179" stroke-width="1.2" stroke-linejoin="round"><path d="M94 194L126 186L164 214L152 250L132 288L117 300L109 262L90 226Z"/><path d="M266 134L282 106L312 74L340 70L356 96L342 122L362 156L306 162L272 156Z"/><path d="M240 178L300 174L324 208L300 238L288 286L266 276L258 228L234 206Z"/></g><g fill="none" stroke="#24455f" stroke-width="1.2"><ellipse cx="225" cy="176" rx="58" ry="146"/><ellipse cx="225" cy="176" rx="112" ry="146"/><path d="M225 30V322M79 176H371M98 104H352M98 248H352"/></g>' +
          at(120, 236, '<circle class="alm-ring" r="17" fill="' + OK + '" fill-opacity=".2" stroke="' + OK + '" stroke-width="2"/><circle r="6" fill="' + OK + '"/>') + tx(120, 272, "Brasil", { s: 15 }) +
          g("f2", '<path class="alm-draw2" pathLength="100" d="' + arc + '" fill="none" stroke="' + LINE + '" stroke-width="2.6"/>' + at(330, 104, '<circle class="alm-ring" r="17" fill="' + LINE + '" fill-opacity=".2" stroke="' + LINE + '" stroke-width="2"/><circle r="6" fill="' + LINE + '"/>') + tx(318, 140, L("Finlândia", "Finlandia"), { s: 15 })) +
          g("o1", [[0, L("Resiliência", "Resiliencia")], [1, "ESG"], [2, L("Crédito", "Crédito")]].map(function (a) { return at(214, 132 + a[0] * 32, tag(104, a[1], LINE), "alm-file", a[0] * .5); }).join("") + link("M160 164Q136 180 126 214", "flow", OK) + tx(214, 108, L("Pasta de projetos", "Carpeta de proyectos"))) +
          g("o2", '<g class="alm-go"><rect x="-13" y="-10" width="26" height="20" rx="3" fill="' + WARN + '"/><path d="M-13-5H13" stroke="#07121e" stroke-width="1.6"/></g>' + at(404, 210, person()) + at(428, 210, person("#2f7d5b")) + at(452, 210, person()) + '<path d="M390 214H466" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/>' + tx(424, 238, L("Reunião", "Reunión")) + link("M344 118Q400 130 416 176", "flow")) +
          g("f3", at(346, 168, sheet(126, 124, L("Acordo", "Acuerdo"), [[ok(), L("Quem faz", "Quién hace")], [ok(), L("Prazo", "Plazo")], [ok(), L("Indicadores", "Indicadores")]])) + '<path class="alm-dash" d="' + arc + '" fill="none" stroke="' + OK + '" stroke-width="3.4" stroke-dasharray="8 8"/>');
      }
    }
  };

  var KEY = { w: [WATER, "Água", "Agua"], r: [RISK, "Em risco", "En riesgo"], y: [WARN, "A verificar", "Por verificar"], o: [OK, "Seguro ou confirmado", "Seguro o confirmado"], l: [LINE, "Dados e conexões", "Datos y conexiones"] };

  var CSS = ".alm{margin-top:28px;border:1px solid #294764;border-radius:14px;overflow:hidden;background:#0b1728}.alm-top{padding:22px 26px 18px;border-bottom:1px solid #1e3852}.alm .alm-top h3{margin:0;font-size:22px;line-height:1.3}" +
    ".alm-main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)}.alm-scene{background:#081624;display:flex;align-items:center}.alm-scene svg{display:block;width:100%;height:auto}.alm-scene text{font-family:Manrope,system-ui,sans-serif;paint-order:stroke;stroke:#081624;stroke-width:4px;stroke-linejoin:round}.alm-scene text.alm-nh{stroke:none}" +
    ".alm-steps{list-style:none;margin:0;padding:10px;display:flex;flex-direction:column;justify-content:center;gap:6px;border-left:1px solid #1e3852}.alm-steps li{margin:0}.alm-step{position:relative;display:grid;grid-template-columns:30px 1fr;gap:13px;width:100%;box-sizing:border-box;padding:14px 16px 17px;border:0;border-radius:10px;background:none;color:#a9bbd2;text-align:left;font:inherit;cursor:pointer;overflow:hidden;transition:background .3s,color .3s}.alm-step:hover{background:#10233a}.alm-step:focus-visible,.alm-play:focus-visible{outline:2px solid #b5d4ff;outline-offset:-2px}" +
    ".alm-step b{display:grid;place-items:center;width:30px;height:30px;box-sizing:border-box;border:1.5px solid #4d6b85;border-radius:50%;font-weight:500;font-size:14px}.alm-step strong{display:block;font-weight:500;font-size:16px;line-height:1.35;color:#d5e2f2}.alm-step em{display:block;margin-top:5px;font-style:normal;font-size:14.5px;line-height:1.5}.alm-step[aria-current=step]{background:#15304c;color:#e4eefb}.alm-step[aria-current=step] strong{color:#fff}.alm-step[aria-current=step] b{background:#8edcff;border-color:#8edcff;color:#07121e}.alm-step i{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#8edcff;transform:scaleX(0);transform-origin:0 50%}.alm-step[aria-current=step] i{transform:scaleX(var(--p,0))}" +
    ".alm-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 22px;padding:13px 26px;border-top:1px solid #1e3852;font-size:13px;color:#bbc8dc}.alm-key{display:flex;flex-wrap:wrap;gap:8px 18px}.alm-key span{display:flex;align-items:center;gap:7px}.alm-key span:before{content:'';width:11px;height:11px;border-radius:3px;background:var(--c)}.alm-play{min-width:104px;padding:9px 16px;border:1px solid #4d6b85;border-radius:999px;background:none;color:#e4eefb;font:inherit;cursor:pointer}.alm-play:hover{background:#15304c}.alm-note{flex-basis:100%;font-size:12px;color:#93a6bf}" +
    /* visibilidade por passo */
    ".alm .o1,.alm .o12,.alm .o2,.alm .o3,.alm .f2,.alm .f3{opacity:0;visibility:hidden;transition:opacity .7s,visibility .7s}.alm[data-step='1'] .o1,.alm[data-step='1'] .o12,.alm[data-step='2'] .o12,.alm[data-step='2'] .o2,.alm[data-step='3'] .o3,.alm[data-step='2'] .f2,.alm[data-step='3'] .f2,.alm[data-step='3'] .f3{opacity:1;visibility:visible}" +
    ".alm .rise{transform:translateY(70px);transition:opacity .7s,visibility .7s,transform 2.4s ease-out}.alm[data-step='1'] .rise.o1,.alm[data-step='2'] .rise.o2,.alm[data-step='2'] .rise.f2,.alm[data-step='3'] .rise.f2{transform:none}.alm .sail{transition:transform 2.8s ease-in-out}.alm[data-step='3'] .sail{transform:translateX(66px)}.alm .alm-big{scale:1.35}" +
    /* movimento */
    ".alm-run[data-step='1'] .pop,.alm-run[data-step='3'] .popin,.alm-run[data-step='1'] .alm-file{animation:alm-pop .55s var(--d,0s) both}.alm-run .alm-ring{animation:alm-ring 1.9s ease-in-out infinite}.alm-wave{opacity:0}.alm-run .alm-wave{animation:alm-wave 2.1s var(--d,0s) linear infinite}.alm-run .flow,.alm-run .alm-dash{animation:alm-flow 1.1s linear infinite}.alm-run .alm-sat{animation:alm-sat 4s ease-in-out infinite}.alm-run .alm-rain{animation:alm-rain .7s linear infinite}.alm-run .alm-blink{animation:alm-ring 1.9s ease-in-out infinite}.alm-run .alm-jit{animation:alm-jit 3s var(--d,0s) ease-in-out infinite}" +
    ".alm-truck{offset-path:path('M96 214Q170 150 250 120T420 96');offset-rotate:0deg;offset-distance:22%}.alm-truck+g+.alm-truck{offset-distance:60%}.alm-run .alm-truck{animation:alm-go 7s var(--d,0s) linear infinite}.alm-go{offset-path:path('M120 236Q170 70 330 104');offset-rotate:0deg;offset-distance:50%}.alm-run[data-step='2'] .alm-go{animation:alm-go 5s ease-in-out infinite}" +
    ".alm-draw,.alm-draw2{stroke-dasharray:100;stroke-dashoffset:0}.alm-run[data-step='1'] .alm-draw,.alm-run[data-step='2'] .alm-draw2{animation:alm-draw 2.4s ease-out both}.alm-bar{transform-box:fill-box;transform-origin:50% 100%}.alm-run[data-step='2'] .f2 .alm-bar,.alm-run[data-step='3'] .o3 .alm-bar{animation:alm-bar 1.2s var(--d,0s) ease-out both}.alm-cover{transform-box:fill-box;transform-origin:center}.alm-run[data-step='1'] .alm-cover{animation:alm-pop 1.6s .4s ease-out both}" +
    "@keyframes alm-pop{from{opacity:0;transform:scale(.4)}}@keyframes alm-ring{50%{opacity:.5}}@keyframes alm-wave{0%{opacity:0;transform:scale(.6)}15%{opacity:.9}85%{opacity:.5}100%{opacity:0;transform:translateY(var(--dy)) scale(var(--k),1.6)}}@keyframes alm-flow{to{stroke-dashoffset:-22}}@keyframes alm-sat{50%{transform:translateX(9px)}}@keyframes alm-rain{from{transform:translate(2px,-6px)}to{transform:translate(-3px,9px);opacity:.2}}@keyframes alm-jit{50%{transform:translate(7px,-9px)}}@keyframes alm-go{from{offset-distance:4%}to{offset-distance:96%}}@keyframes alm-draw{from{stroke-dashoffset:100}}@keyframes alm-bar{from{transform:scaleY(0)}}" +
    "@media(max-width:850px){.alm-main{grid-template-columns:1fr}.alm-steps{border-left:0;border-top:1px solid #1e3852}.alm-top,.alm-foot{padding-left:18px;padding-right:18px}.alm .alm-top h3{font-size:20px}}";

  function html(slug, titles, spanish) {
    var s = ST[slug]; if (!s) return "";
    es = !!spanish;
    var key = s.kk || s.k.map(function (k) { return KEY[k]; });
    return "<style>" + CSS + '</style><div class="alm alm-scene-' + s.v + '" data-step="3" data-motion="' + s.v + '"><div class="alm-top"><h3>' + esc(L(s.q[0], s.q[1])) + '</h3></div><div class="alm-main"><div class="alm-scene"><svg viewBox="0 0 480 340" aria-hidden="true">' + ground + s.d() + '</svg></div><ol class="alm-steps">' +
      s.s.map(function (x, i) { return '<li><button type="button" class="alm-step" data-go="' + (i + 1) + '"' + (i === 2 ? ' aria-current="step"' : "") + "><b>" + (i + 1) + "</b><span><strong>" + esc(titles[i]) + "</strong><em>" + esc(L(x[0], x[1])) + "</em></span><i></i></button></li>"; }).join("") +
      '</ol></div><div class="alm-foot"><div class="alm-key">' + key.map(function (k) { return '<span style="--c:' + k[0] + '">' + esc(L(k[1], k[2])) + "</span>"; }).join("") + '</div><button type="button" class="alm-play" data-on="' + L("Pausar", "Pausar") + '" data-off="' + L("Reproduzir", "Reproducir") + '">' + L("Reproduzir", "Reproducir") + '</button><div class="alm-note">' + L("Animação conceitual. Não representa coleta real de radar.", "Animación conceptual. No representa captura real de radar.") + "</div></div></div>";
  }
  window.LovacMotion = { html: html, stories: ST };

  /* ---------- reprodução: começa no passo 1 quando a cena aparece; pausa fora da tela ---------- */
  if (typeof document === "undefined" || !document.addEventListener) return;
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(el, n) { el.setAttribute("data-step", n); el._t = 0; el.style.setProperty("--p", 0); [].forEach.call(el.querySelectorAll(".alm-step"), function (b) { if (+b.getAttribute("data-go") === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); }
  function play(el, on) { el._on = on; el.classList.toggle("alm-run", on); var b = el.querySelector(".alm-play"); b.textContent = b.getAttribute(on ? "data-on" : "data-off"); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".alm-step,.alm-play"); if (!b) return;
    var el = b.closest(".alm"); el._seen = true;
    if (b.classList.contains("alm-play")) { if (!el._on && calm && !el._t) go(el, 1); play(el, !el._on); }
    else { go(el, +b.getAttribute("data-go")); if (!calm) play(el, true); }
  });
  var last = Date.now();
  setInterval(function () {
    var now = Date.now(), dt = Math.min(.5, (now - last) / 1000); last = now;
    if (document.hidden) return;
    [].forEach.call(document.querySelectorAll(".alm"), function (el) {
      var r = el.querySelector(".alm-scene").getBoundingClientRect(), vis = r.height && r.top < innerHeight * .8 && r.bottom > innerHeight * .15;
      if (!vis) return;
      if (!el._seen) { el._seen = true; if (calm) return; go(el, 1); play(el, true); }
      if (!el._on) return;
      el._t = (el._t || 0) + dt; el.style.setProperty("--p", Math.min(1, el._t / SECS).toFixed(3));
      if (el._t >= SECS) go(el, +el.getAttribute("data-step") % 3 + 1);
    });
  }, 100);
})();
