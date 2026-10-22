/* Sub-páginas do lovac.space no estilo da home (eventos + cases).
   Renderiza header/footer, toggle PT/EN e o conteúdo da rota atual.
   O destino do contato continua via mailto (interceptado por contact-form.js). */
(function () {
  "use strict";
  var M = "/manus-storage/";
  var IMG = {
    hero: M + "lovac-hero-orbit_6afe3ca7.png",
    sar: M + "lovac-sar-split_590c98e1.png",
    forecast: M + "lovac-flood-insurance_6d86f99a.png",
    wildfire: M + "lovac-wildfire-insurance_47d090b4.png",
    response: M + "lovac-damage-intelligence_eb53ba18.png",
    deforestation: M + "lovac-deforestation-impact_1787f6a7.png",
    floodHealth: M + "lovac-flood-health_38332dd0.png",
    wildfireHealth: M + "lovac-wildfire-health_f6ae1b18.png",
    logo: M + "lovac-logo-transparent-final_e8a5cc70.png",
  };
  var ICEYE = {
    washington: "https://www.iceye.com/hs-fs/hubfs/ICEYE_FEW_Before.jpg?width=1862&height=1768&name=ICEYE_FEW_Before.jpg",
    redriver: "https://www.iceye.com/hs-fs/hubfs/ICEYE_FRI_During.jpg?width=1948&height=1772&name=ICEYE_FRI_During.jpg",
    florida: "https://www.iceye.com/hs-fs/hubfs/ICEYE_FI_After.jpg?width=1986&height=1770&name=ICEYE_FI_After.jpg",
  };

  function L() {
    try { return localStorage.getItem("lovac.site.lang") === "en" ? "en" : "pt"; }
    catch (e) { return "pt"; }
  }
  function p(o) {
    if (Array.isArray(o)) return L() === "en" ? o[1] : o[0];
    return o[L()];
  }

  var nav = [
    ["Início", "Home", "/"],
    ["Enchentes", "Floods", "/eventos/enchentes"],
    ["Queimadas", "Wildfires", "/eventos/queimadas"],
    ["Desmatamento", "Deforestation", "/eventos/desmatamento"],
    ["Furacões", "Hurricanes", "/eventos/furacoes"],
    ["Cases", "Cases", "/cases"],
  ];
  var tg = {
    contact: ["Contato", "Contact"],
    back: ["Voltar à home", "Back to home"],
    talk: ["Conversar com o LOVAC", "Talk to LOVAC"],
    risk: ["Conversar sobre este risco", "Talk about this risk"],
    foot: ["Inteligência SAR para decisões que protegem pessoas e patrimônios.", "SAR intelligence for decisions that protect people and assets."],
    copy: ["© 2026 LOVAC. TODOS OS SINAIS RESERVADOS.", "© 2026 LOVAC. ALL SIGNALS RESERVED."],
    allcases: ["Ver todos os cases", "See all cases"],
    openCase: ["Abrir estudo de caso", "Open case study"],
    pdf: ["Baixar PDF do case", "Download case PDF"],
    pdfShort: ["PDF", "PDF"],
    extRef: ["Material público de referência", "Public reference material"],
    m1: ["extensão observada", "observed extent"],
    m2: ["nível médio", "average level"],
    m3: ["janela do briefing", "briefing window"],
  };

  // ---- Conteúdo das páginas de evento ----
  var EVENTS = {
    enchentes: {
      eyebrow: ["01 / INTELIGÊNCIA DE INUNDAÇÃO", "01 / FLOOD INTELLIGENCE"],
      kicker: ["ENCHENTES", "FLOODS"],
      title: ["Entenda a água antes que ela alcance a apólice.", "See the water before it reaches the policy."],
      lede: ["O LOVAC transforma extensão, profundidade e evolução da inundação em uma leitura operacional para preparar recursos, dimensionar perdas e agir com contexto.", "LOVAC turns flood extent, depth and evolution into an operational reading to prepare resources, size losses and act with context."],
      image: IMG.floodHealth,
      note: ["ÁGUA / EVOLUÇÃO DO EVENTO", "WATER / EVENT EVOLUTION"],
      points: [
        [["Extensão observada", "Observed extent"], ["Camadas de inundação mostram as áreas atingidas, não estimativas isoladas.", "Flood layers show affected areas, not isolated estimates."]],
        [["Profundidade estimada", "Estimated depth"], ["Leitura de lâmina d'água para priorizar apólices e inspeções.", "Water-depth reading to prioritize policies and inspections."]],
        [["Evolução do evento", "Event evolution"], ["Acompanhamento ao longo do tempo para mobilizar no momento certo.", "Tracking over time to mobilize at the right moment."]],
      ],
    },
    queimadas: {
      eyebrow: ["02 / INTELIGÊNCIA DE INCÊNDIO", "02 / WILDFIRE INTELLIGENCE"],
      kicker: ["QUEIMADAS", "WILDFIRES"],
      title: ["Veja onde o fogo transforma o risco.", "See where fire reshapes the risk."],
      lede: ["O LOVAC combina observação SAR, detecção de mudança e contexto territorial para localizar áreas afetadas, orientar inspeções e organizar a resposta mesmo sob fumaça.", "LOVAC combines SAR observation, change detection and territorial context to locate affected areas, guide inspections and organize the response even under smoke."],
      image: IMG.wildfireHealth,
      note: ["FUMAÇA / ÁREA DE INFLUÊNCIA", "SMOKE / AREA OF INFLUENCE"],
      points: [
        [["Área queimada", "Burned area"], ["Delimitação das zonas atingidas para priorizar recursos.", "Delimitation of affected zones to prioritize resources."]],
        [["Leitura por edificação", "Per-building reading"], ["Localiza os pontos mais atingidos mesmo com fumaça densa.", "Locates the most affected points even under dense smoke."]],
        [["Dispersão da fumaça", "Smoke dispersion"], ["Antecipa zonas de atenção e comunica risco com contexto.", "Anticipates zones of attention and communicates risk with context."]],
      ],
    },
    desmatamento: {
      eyebrow: ["05 / INTELIGÊNCIA DE COBERTURA", "05 / LAND-COVER INTELLIGENCE"],
      kicker: ["DESMATAMENTO", "DEFORESTATION"],
      title: ["Leia a mudança da floresta antes que ela amplifique o risco.", "Read the forest change before it amplifies the risk."],
      lede: ["O LOVAC acompanha alterações de cobertura, pressão sobre áreas críticas e transformação do uso do solo para apoiar prevenção, fiscalização e gestão territorial.", "LOVAC tracks cover change, pressure on critical areas and land-use transformation to support prevention, enforcement and territorial management."],
      image: IMG.deforestation,
      note: ["COBERTURA / MUDANÇA TERRITORIAL", "COVER / TERRITORIAL CHANGE"],
      points: [
        [["Alteração de cobertura", "Cover change"], ["A perda vegetal muda o solo, a água e a exposição do território.", "Vegetation loss changes soil, water and territorial exposure."]],
        [["Pressão em áreas críticas", "Pressure on critical areas"], ["Identifica onde a mudança avança sobre zonas sensíveis.", "Identifies where change advances over sensitive zones."]],
        [["Contexto para decisão", "Context for decision"], ["Evidência geoespacial para prevenção e carteira.", "Geospatial evidence for prevention and portfolio."]],
      ],
    },
    furacoes: {
      eyebrow: ["03 / INTELIGÊNCIA DE TEMPESTADE", "03 / STORM INTELLIGENCE"],
      kicker: ["FURACÕES", "HURRICANES"],
      title: ["Leia o impacto enquanto a tempestade ainda se move.", "Read the impact while the storm is still moving."],
      lede: ["O LOVAC reúne contexto de trajetória, sinais de mudança e inteligência de inundação para orientar decisões no corredor completo do evento, mesmo sob nuvens densas.", "LOVAC brings together track context, change signals and flood intelligence to guide decisions across the full event corridor, even under dense clouds."],
      image: IMG.hero,
      note: ["TEMPESTADE / CORREDOR DO EVENTO", "STORM / EVENT CORRIDOR"],
      points: [
        [["Progressão da tempestade", "Storm progression"], ["Acompanha o avanço para organizar a resposta a tempo.", "Follows the advance to organize the response in time."]],
        [["Áreas afetadas", "Affected areas"], ["Identifica impacto mesmo com o céu fechado.", "Identifies impact even with a closed sky."]],
        [["Inundação associada", "Associated flooding"], ["Camadas de água para dimensionar a perda pós-evento.", "Water layers to size the post-event loss."]],
      ],
    },
  };

  // ---- Cases ----
  function st(vpt, ven, lpt, len) { return { v: [vpt, ven], l: [lpt, len] }; }
  var CASES = [
    {
      slug: "washington-2022", n: "01", pdf: "/pdf-cases/washington-2022.pdf",
      eyebrow: ["WASHINGTON / EUA · JAN 2022", "WASHINGTON / USA · JAN 2022"],
      title: ["Quando a chuva interrompe a infraestrutura.", "When rain interrupts infrastructure."],
      copy: ["Uma sequência de tempestades atingiu o sudoeste de Washington entre 6 e 9 de janeiro. Chuvas de 75–125 mm, com picos locais de 200 mm, elevaram os rios Newaukum, Skookumchuck e Chehalis; a inundação fechou 32 km da Interstate 5 e isolou temporariamente Seattle da rede rodoviária do país.", "A sequence of storms hit southwest Washington between January 6 and 9. Rainfall of 75–125 mm, with local peaks of 200 mm, raised the Newaukum, Skookumchuck and Chehalis rivers; flooding closed 32 km of Interstate 5 and temporarily cut Seattle off from the national road network."],
      image: ICEYE.washington,
      stats: [st("323 km²", "323 km²", "extensão observada", "observed extent"), st("0,54 m", "0.54 m", "nível médio", "average level"), st("06–12 JAN", "06–12 JAN", "janela do briefing", "briefing window")],
    },
    {
      slug: "red-river-2022", n: "02", pdf: "/pdf-cases/red-river-2022.pdf",
      eyebrow: ["RED RIVER / EUA + CANADÁ · 2022", "RED RIVER / USA + CANADA · 2022"],
      title: ["Uma bacia não termina na fronteira.", "A basin does not end at the border."],
      copy: ["O degelo da primavera, combinado a rodadas de chuva, elevou o Red River of the North. Houve alagamento agrícola amplo e evacuação de mais de mil pessoas da Peguis First Nation. A leitura separou áreas protegidas por diques de comunidades e fazendas mais expostas.", "Spring thaw, combined with rounds of rain, raised the Red River of the North. There was widespread agricultural flooding and the evacuation of more than a thousand people from Peguis First Nation. The reading separated areas protected by levees from more exposed communities and farms."],
      image: ICEYE.redriver,
      stats: [st("3.998 km²", "3,998 km²", "extensão observada", "observed extent"), st("33 cm", "33 cm", "nível médio", "average level"), st("26 ABR–13 MAI", "26 APR–13 MAY", "janela do briefing", "briefing window")],
    },
    {
      slug: "south-florida-2024", n: "03", pdf: "/pdf-cases/south-florida-2024.pdf",
      eyebrow: ["SOUTH FLORIDA / EUA · JUN 2024", "SOUTH FLORIDA / USA · JUN 2024"],
      title: ["Seis leituras para acompanhar uma península.", "Six readings to follow a peninsula."],
      copy: ["Após chuvas intensas em meados de junho, a análise acompanhou Miami-Dade, Broward, Manatee, Fort Myers, Palm Beach e Glades. Entre 10 e 20 de junho, seis liberações sucessivas combinaram imagem SAR e análise multifonte para dimensionar edifícios impactados em diferentes trechos da Flórida.", "After heavy rains in mid-June, the analysis followed Miami-Dade, Broward, Manatee, Fort Myers, Palm Beach and Glades. Between June 10 and 20, six successive releases combined SAR imagery and multi-source analysis to size impacted buildings across different parts of Florida."],
      image: ICEYE.florida,
      stats: [st("1.105 km²", "1,105 km²", "extensão observada", "observed extent"), st("0,10 m", "0.10 m", "nível médio", "average level"), st("10–20 JUN", "10–20 JUN", "janela do briefing", "briefing window")],
    },
    {
      slug: "japan-kyushu-2022", n: "04", pdf: "/pdf-cases/japan-kyushu-2022.pdf",
      eyebrow: ["JAPÃO / KYUSHU · SET 2022", "JAPAN / KYUSHU · SEP 2022"],
      title: ["Depois do tufão, a água ainda escreve o mapa.", "After the typhoon, the water still writes the map."],
      copy: ["O Tufão Nanmadol trouxe chuva intensa ao sul do Japão entre 17 e 20 de setembro. Em Kyushu, o evento provocou inundações, deslizamentos e evacuações; a análise inicial organizou a extensão e a profundidade por Miyazaki, Shintomi, Iwakuni e outras localidades afetadas.", "Typhoon Nanmadol brought heavy rain to southern Japan between September 17 and 20. In Kyushu, the event caused floods, landslides and evacuations; the initial analysis organized extent and depth across Miyazaki, Shintomi, Iwakuni and other affected localities."],
      image: IMG.sar,
      stats: [st("165,8 km²", "165.8 km²", "extensão observada", "observed extent"), st("0,41 m", "0.41 m", "nível médio", "average level"), st("12–21 SET", "12–21 SEP", "janela do briefing", "briefing window")],
    },
    {
      slug: "tc-narelle", n: "05", pdf: "/pdf-cases/tc-narelle.pdf",
      eyebrow: ["AUSTRÁLIA / CICLONE NARELLE · MAR 2026", "AUSTRALIA / CYCLONE NARELLE · MAR 2026"],
      title: ["O ciclone que inundou o norte e o oeste da Austrália.", "The cyclone that flooded northern and western Australia."],
      copy: ["O Ciclone Tropical Severo Narelle provocou inundações generalizadas em Queensland, no Território do Norte e na Austrália Ocidental. O briefing mapeou a profundidade da água, de centímetros a vários metros, ao longo de rios como o Mitchell, em Queensland.", "Severe Tropical Cyclone Narelle triggered widespread flooding across Queensland, the Northern Territory and Western Australia. The briefing mapped water depth, from centimetres to several metres, along rivers such as the Mitchell, in Queensland."],
      image: IMG.forecast,
      stats: [st("QLD · NT · WA", "QLD · NT · WA", "regiões afetadas", "affected regions"), st("até 5 m", "up to 5 m", "profundidade mapeada", "mapped depth"), st("MAR 2026", "MAR 2026", "janela do briefing", "briefing window")],
    },
    {
      slug: "transport-nsw", n: "06", pdf: "/pdf-cases/transport-nsw.pdf",
      eyebrow: ["AUSTRÁLIA / CICLONE ALFRED · FEV 2025", "AUSTRALIA / CYCLONE ALFRED · FEB 2025"],
      title: ["Consciência situacional durante o Ciclone Alfred.", "Situational awareness during Cyclone Alfred."],
      copy: ["O Flood Insights do ICEYE apoiou a Transport for NSW com consciência situacional e validação pós-evento durante o ex-Ciclone Tropical Alfred, em fevereiro de 2025, ajudando a priorizar a resposta no sistema de transporte.", "ICEYE Flood Insights supported Transport for NSW with situational awareness and post-event validation during Ex-Tropical Cyclone Alfred, in February 2025, helping prioritize the response across the transport system."],
      image: IMG.hero,
      stats: [st("Transport for NSW", "Transport for NSW", "cliente", "client"), st("Ciclone Alfred", "Cyclone Alfred", "evento", "event"), st("FEV 2025", "FEB 2025", "período", "period")],
    },
    {
      slug: "fema-2024", n: "07", pdf: "/pdf-cases/fema-2024.pdf",
      eyebrow: ["EUA / FEMA · TEMPORADA 2024", "USA / FEMA · 2024 SEASON"],
      title: ["Dados de inundação quase em tempo real para a FEMA.", "Near real-time flood data for FEMA."],
      copy: ["Em colaboração com a New Light Technologies, o ICEYE entregou à FEMA dados geoespaciais de impacto de inundação quase em tempo real para grandes eventos nos EUA durante a temporada de furacões de 2024, apoiando resposta e recuperação.", "In collaboration with New Light Technologies, ICEYE delivered near real-time geospatial flood impact data to FEMA for major US events during the 2024 Atlantic hurricane season, supporting response and recovery."],
      image: IMG.response,
      stats: [st("FEMA / NLT", "FEMA / NLT", "parceria", "partnership"), st("2024", "2024", "temporada", "season"), st("EUA", "USA", "cobertura", "coverage")],
    },
    {
      slug: "tokio-marine", n: "08", pdf: "/pdf-cases/tokio-marine.pdf",
      eyebrow: ["JAPÃO / SEGUROS · 2023", "JAPAN / INSURANCE · 2023"],
      title: ["Flood insights para agilizar o pagamento de sinistros.", "Flood insights to speed up claim payouts."],
      copy: ["Após inundações severas no Japão em 2017 e 2018, a Tokio Marine & Nichido Fire Insurance buscou uma forma mais rápida e confiável de avaliar danos. A colaboração com o ICEYE, iniciada em 2020, usa dados de satélite para acelerar a gestão de sinistros.", "After severe flooding in Japan in 2017 and 2018, Tokio Marine & Nichido Fire Insurance sought a faster and more reliable way to assess damage. The collaboration with ICEYE, started in 2020, uses satellite data to speed up claims management."],
      image: IMG.sar,
      stats: [st("Tokio Marine", "Tokio Marine", "cliente", "client"), st("Desde 2020", "Since 2020", "parceria", "partnership"), st("Japão", "Japan", "cobertura", "coverage")],
    },
    {
      slug: "arturo-suncorp", n: "09", pdf: "/pdf-cases/arturo-suncorp.pdf",
      eyebrow: ["AUSTRÁLIA / SEGUROS · 2023", "AUSTRALIA / INSURANCE · 2023"],
      title: ["Resposta rápida a catástrofes para a Suncorp.", "Rapid catastrophe response for Suncorp."],
      copy: ["A parceria da Suncorp com a Arturo e o ICEYE acelerou o suporte ao cliente em pelo menos uma semana, combinando dados de satélite e inteligência por propriedade para agir mais rápido após eventos catastróficos.", "Suncorp's partnership with Arturo and ICEYE accelerated customer support by at least one week, combining satellite data and property intelligence to act faster after catastrophic events."],
      image: IMG.floodHealth,
      stats: [st("Suncorp / Arturo", "Suncorp / Arturo", "parceria", "partnership"), st("+1 semana", "+1 week", "mais rápido", "faster"), st("Austrália", "Australia", "cobertura", "coverage")],
    },
    {
      slug: "fema-nlt-2022", n: "10", pdf: "/pdf-cases/fema-nlt-2022.pdf",
      eyebrow: ["EUA / FEMA · TEMPORADA 2022", "USA / FEMA · 2022 SEASON"],
      title: ["Soluções de governo: inteligência de inundação para resposta.", "Government solutions: flood intelligence for response."],
      copy: ["O ICEYE entregou à FEMA dados de impacto de inundação quase em tempo real para grandes eventos nos EUA durante a temporada de furacões de 2022, em colaboração com a New Light Technologies, apoiando atividades de resposta e recuperação.", "ICEYE delivered near real-time flood impact data to FEMA for major US events during the 2022 Atlantic hurricane season, in collaboration with New Light Technologies, supporting response and recovery activities."],
      image: IMG.forecast,
      stats: [st("FEMA / NLT", "FEMA / NLT", "parceria", "partnership"), st("2022", "2022", "temporada", "season"), st("EUA", "USA", "cobertura", "coverage")],
    },
  ];

  // ---------- estilos ----------
  var CSS =
    "*{box-sizing:border-box}body{margin:0}" +
    ".sp{background:#04050b;color:#e8ecf5;font-family:'Manrope',sans-serif;font-weight:300;min-height:100vh;overflow-x:hidden}" +
    ".sp a{color:#cfe1ff;text-decoration:none}.sp a:hover{color:#fff}" +
    ".mono{font-family:'JetBrains Mono',monospace}" +
    ".wrap{max-width:1160px;margin:0 auto;padding:0 40px}" +
    "header.sp-h{position:fixed;top:16px;left:50%;transform:translateX(-50%);width:min(1160px,calc(100% - 32px));z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 14px 10px 22px;border-radius:999px;background:rgba(8,12,24,.62);backdrop-filter:blur(18px);border:1px solid rgba(160,190,255,.14)}" +
    ".sp-h nav{display:flex;gap:26px;font-size:13px;flex-wrap:wrap;justify-content:center}" +
    ".sp-h nav a{color:#b9c4dc}.sp-h nav a.on{color:#fff}" +
    ".btn-ghost{font:400 11px 'JetBrains Mono',monospace;letter-spacing:.1em;color:#cfe1ff;background:transparent;border:1px solid rgba(160,190,255,.25);border-radius:999px;padding:9px 12px;cursor:pointer}" +
    ".btn-solid{display:inline-flex;align-items:center;gap:10px;background:#f2f5fb;border-radius:999px;padding:12px 22px;font-size:13px;font-weight:500}" +
    ".sp a.btn-solid,.sp a.btn-solid:hover{color:#04050b}" +
    ".btn-line{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(160,190,255,.3);border-radius:999px;padding:12px 22px;font-size:13px;color:#e8ecf5}" +
    ".eyebrow{font:400 11px 'JetBrains Mono',monospace;letter-spacing:.16em;color:#9fb4dc;display:flex;align-items:center;gap:10px;margin-bottom:22px}" +
    ".dot{width:6px;height:6px;border-radius:50%;background:#7fe3a8}" +
    ".h1{font-weight:200;font-size:clamp(38px,6vw,82px);line-height:1.02;letter-spacing:-.025em;margin:0}" +
    ".h2{font-weight:200;font-size:clamp(30px,4vw,52px);line-height:1.1;letter-spacing:-.02em;margin:0 0 20px}" +
    ".lede{font-size:19px;line-height:1.6;color:#b9c4dc;max-width:620px;margin:26px 0 34px}" +
    ".card{padding:26px;border-radius:20px;border:1px solid rgba(160,190,255,.12);background:linear-gradient(180deg,rgba(20,30,56,.5),rgba(8,12,24,.5))}" +
    ".grid{display:grid;gap:18px}" +
    ".footer{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;border-top:1px solid rgba(160,190,255,.1);margin-top:40px}" +
    ".case-card{border-radius:26px;overflow:hidden;background:#080c18;border:1px solid rgba(160,190,255,.14);display:flex;flex-direction:column}" +
    "@media(max-width:720px){.sp-h nav{display:none}}";

  function esc(s) { return String(s == null ? "" : s).replace(/[<>&]/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]; }); }

  function header() {
    var path = location.pathname;
    var links = nav.map(function (n) {
      var on = (n[2] === "/" ? path === "/" : path.indexOf(n[2]) === 0) ? " on" : "";
      return '<a class="' + on.trim() + '" href="' + n[2] + '">' + esc(p({ pt: n[0], en: n[1] })) + "</a>";
    }).join("");
    return (
      '<header class="sp-h">' +
      '<a href="/"><img src="' + IMG.logo + '" alt="LOVAC" style="height:26px;display:block;filter:brightness(0) invert(1)"></a>' +
      "<nav>" + links + "</nav>" +
      '<div style="display:flex;gap:10px;align-items:center">' +
      '<button class="btn-ghost" id="langToggle">' + (L() === "pt" ? "PT / EN" : "EN / PT") + "</button>" +
      '<a class="btn-solid" href="mailto:hello@lovac.space">' + esc(p(tg.contact)) + " <span>↗</span></a>" +
      "</div></header>"
    );
  }
  function footer() {
    return (
      '<footer class="wrap footer" style="padding-top:40px;padding-bottom:40px">' +
      '<img src="' + IMG.logo + '" alt="LOVAC" style="height:22px;filter:brightness(0) invert(1)">' +
      '<p style="margin:0;font-size:13px;color:#9fabc6">' + esc(p(tg.foot)) + "</p>" +
      '<span class="mono" style="font-size:10px;letter-spacing:.12em;color:#586483">' + esc(p(tg.copy)) + "</span>" +
      "</footer>"
    );
  }

  function eventPage(ev) {
    var pts = ev.points.map(function (pt) {
      return '<div class="card"><div style="font-size:18px;margin-bottom:8px">' + esc(p({ pt: pt[0][0], en: pt[0][1] })) + "</div>" +
        '<p style="margin:0;font-size:14px;line-height:1.6;color:#9fabc6">' + esc(p({ pt: pt[1][0], en: pt[1][1] })) + "</p></div>";
    }).join("");
    return (
      '<section style="position:relative;min-height:92vh;display:flex;align-items:flex-end;padding:0 40px 90px;overflow:hidden">' +
      '<img src="' + ev.image + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5">' +
      '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,5,11,.45),rgba(4,5,11,.2) 40%,#04050b 100%)"></div>' +
      '<div class="wrap" style="position:relative;padding:0">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(ev.eyebrow)) + "</div>" +
      '<h1 class="h1">' + esc(p(ev.title)) + "</h1>" +
      '<p class="lede">' + esc(p(ev.lede)) + "</p>" +
      '<div style="display:flex;gap:14px;flex-wrap:wrap"><a class="btn-solid" href="mailto:hello@lovac.space">' + esc(p(tg.risk)) + ' <span>↗</span></a>' +
      '<a class="btn-line" href="/cases">' + esc(p(tg.allcases)) + " <span>+</span></a></div>" +
      "</div></section>" +
      '<section class="wrap" style="padding-bottom:120px"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">' + pts + "</div></section>"
    );
  }

  function casesIndex() {
    var cards = CASES.map(function (c) {
      return (
        '<article class="case-card">' +
        '<div style="position:relative;height:220px"><img src="' + c.image + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block"><div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,#080c18)"></div>' +
        '<div class="mono" style="position:absolute;top:16px;left:18px;font-size:10px;letter-spacing:.14em;color:#fff;background:rgba(4,5,11,.6);padding:6px 10px;border-radius:999px">CASE / ' + c.n + "</div></div>" +
        '<div style="padding:10px 26px 26px;display:flex;flex-direction:column;gap:12px;flex:1">' +
        '<span class="mono" style="font-size:10px;letter-spacing:.14em;color:#7fa6ff">' + esc(p(c.eyebrow)) + "</span>" +
        '<h3 style="font-weight:300;font-size:22px;line-height:1.2;margin:0">' + esc(p(c.title)) + "</h3>" +
        '<p style="margin:0;font-size:14px;line-height:1.6;color:#9fabc6;flex:1">' + esc(p(c.copy).slice(0, 150)) + "…</p>" +
        '<div style="display:flex;gap:16px;align-items:center"><a href="/cases/' + c.slug + '" style="font-size:13px">' + esc(p(tg.openCase)) + " ↗</a>" +
        (c.pdf ? '<a href="' + c.pdf + '" target="_blank" rel="noreferrer" class="mono" style="font-size:11px;letter-spacing:.1em;color:#9fb4dc">' + esc(p(tg.pdfShort)) + " ↓</a>" : "") +
        "</div></div></article>"
      );
    }).join("");
    return (
      '<section class="wrap" style="padding-top:150px;padding-bottom:40px">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(["ESTUDOS DE CASO · ICEYE", "CASE STUDIES · ICEYE"])) + "</div>" +
      '<h1 class="h1">' + esc(p(["Quando a água avança,", "When the water advances,"])) + '<br><span style="color:#a9c8ff">' + esc(p(["cada minuto de informação importa.", "every minute of information matters."])) + "</span></h1>" +
      '<p class="lede">' + esc(p(["Estudos públicos mostram como extensão, profundidade, cronologia e contexto transformam dados de satélite em decisão, de briefings de inundação a parcerias com seguradoras e governos. Cada case traz o PDF original.", "Public studies show how extent, depth, timeline and context turn satellite data into decisions, from flood briefings to partnerships with insurers and governments. Each case links to the original PDF."])) + "</p></section>" +
      '<section class="wrap" style="padding-bottom:120px"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))">' + cards + "</div></section>"
    );
  }

  function caseDetail(c) {
    return (
      '<section style="position:relative;min-height:70vh;display:flex;align-items:flex-end;padding:0 40px 70px;overflow:hidden">' +
      '<img src="' + c.image + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55">' +
      '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,5,11,.3),rgba(4,5,11,.2) 35%,#04050b 100%)"></div>' +
      '<div class="wrap" style="position:relative;padding:0">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(c.eyebrow)) + "</div>" +
      '<h1 class="h1" style="max-width:900px">' + esc(p(c.title)) + "</h1></div></section>" +
      '<section class="wrap" style="padding-bottom:40px;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:60px">' +
      '<p style="font-size:17px;line-height:1.7;color:#c4cde2;margin:0">' + esc(p(c.copy)) + "</p>" +
      '<div class="card" style="align-self:start"><div style="display:grid;grid-template-columns:1fr;gap:18px">' +
      (c.stats || []).map(function (s) { return metric(p(s.v), p(s.l)); }).join("") +
      "</div>" +
      (c.pdf ? '<a href="' + c.pdf + '" target="_blank" rel="noreferrer" class="btn-solid" style="margin-top:22px;width:100%;justify-content:center">' + esc(p(tg.pdf)) + " ↓</a>" : "") +
      '<a href="https://www.iceye.com/solutions/flood-insights" target="_blank" rel="noreferrer" class="mono" style="display:inline-block;margin-top:16px;font-size:11px;letter-spacing:.1em;color:#9fb4dc">' + esc(p(tg.extRef)) + " ↗</a></div></section>" +
      '<section class="wrap" style="padding-bottom:120px"><a class="btn-line" href="/cases">← ' + esc(p(tg.allcases)) + '</a> <a class="btn-solid" style="margin-left:10px" href="mailto:hello@lovac.space">' + esc(p(tg.talk)) + " ↗</a></section>"
    );
  }
  function metric(v, l) {
    return '<div><strong style="display:block;font-weight:200;font-size:30px;margin-bottom:4px">' + esc(v) + "</strong><span class=\"mono\" style=\"font-size:11px;letter-spacing:.1em;color:#6f7c99\">" + esc(l) + "</span></div>";
  }

  function route() {
    var path = location.pathname.replace(/\/+$/, "");
    var m;
    if ((m = path.match(/^\/eventos\/([a-z]+)$/)) && EVENTS[m[1]]) return eventPage(EVENTS[m[1]]);
    if (path === "/cases") return casesIndex();
    if ((m = path.match(/^\/cases\/([a-z0-9-]+)$/))) {
      var c = CASES.filter(function (x) { return x.slug === m[1]; })[0];
      if (c) return caseDetail(c);
    }
    // fallback: índice de cases
    return casesIndex();
  }

  function render() {
    var app = document.getElementById("app");
    app.className = "sp";
    app.innerHTML = header() + '<main style="padding-top:0">' + route() + "</main>" + footer();
    var lt = document.getElementById("langToggle");
    if (lt) lt.addEventListener("click", function () {
      try { localStorage.setItem("lovac.site.lang", L() === "pt" ? "en" : "pt"); } catch (e) {}
      render();
    });
  }

  function init() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    if (!document.getElementById("app")) {
      var d = document.createElement("div"); d.id = "app"; document.body.appendChild(d);
    }
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
