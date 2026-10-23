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
    phasesTitle: ["AO LONGO DO EVENTO", "ACROSS THE EVENT"],
    layersTitle: ["CAMADAS DE LEITURA", "READING LAYERS"],
    appsTitle: ["APLICAÇÕES", "APPLICATIONS"],
    foot: ["Inteligência SAR para decisões que protegem pessoas e patrimônios.", "SAR intelligence for decisions that protect people and assets."],
    copy: ["© 2026 LOVAC. TODOS OS SINAIS RESERVADOS.", "© 2026 LOVAC. ALL SIGNALS RESERVED."],
    allcases: ["Ver todos os cases", "See all cases"],
    openCase: ["Abrir estudo de caso", "Open case study"],
    pdf: ["Baixar PDF do case", "Download case PDF"],
    pdfShort: ["PDF", "PDF"],
    pdfNote: ["Documento público original da ICEYE, em inglês.", "Original public ICEYE document, in English."],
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
      accent: ["A água muda o mapa.", "Water changes the map."],
      lede: ["O LOVAC transforma extensão, profundidade e evolução da inundação em uma leitura operacional para preparar recursos, dimensionar perdas e agir com contexto.", "LOVAC turns flood extent, depth and evolution into an operational reading to prepare resources, size losses and act with context."],
      image: IMG.floodHealth,
      metric: ["24 h", "24 h"], metricLabel: ["janela de leitura operacional", "operational reading window"],
      observation: ["Mapeie a progressão da água, identifique áreas expostas e acompanhe o evento sem depender de céu aberto.", "Map the water's progression, identify exposed areas and follow the event without depending on clear skies."],
      phases: [
        { k: ["Antes", "Before"], p: ["Prepare a operação com sinais de risco, áreas prioritárias e exposição territorial antes da chegada da água.", "Prepare operations with risk signals, priority areas and territorial exposure before the water arrives."] },
        { k: ["Durante", "During"], p: ["Acompanhe a extensão e a mudança do evento para atualizar triagem, atendimento e posicionamento de equipes.", "Track the event's extent and change to update triage, service and team positioning."] },
        { k: ["Depois", "After"], p: ["Quantifique impacto por área e ativo para acelerar regulação, comunicação e próximos passos da carteira.", "Quantify impact by area and asset to speed up adjusting, communication and the portfolio's next steps."] },
      ],
      layers: [
        { name: ["EXTENSÃO", "EXTENT"], copy: ["Onde a água chegou e como o perímetro evolui.", "Where the water reached and how the perimeter evolves."] },
        { name: ["PROFUNDIDADE", "DEPTH"], copy: ["Qual o nível estimado em cada zona de interesse.", "The estimated level in each zone of interest."] },
        { name: ["DURAÇÃO", "DURATION"], copy: ["Por quanto tempo o território permanece sob influência.", "How long the territory stays under influence."] },
      ],
      applications: [["Triagem de sinistros", "Claims triage"], ["Dimensionamento de perdas", "Loss sizing"], ["Prevenção e subscrição", "Prevention and underwriting"], ["Resposta a eventos", "Event response"]],
    },
    queimadas: {
      eyebrow: ["02 / INTELIGÊNCIA DE INCÊNDIO", "02 / WILDFIRE INTELLIGENCE"],
      kicker: ["QUEIMADAS", "WILDFIRES"],
      title: ["Veja onde o fogo transforma o risco.", "See where fire reshapes the risk."],
      accent: ["O dano deixa sinais.", "Damage leaves signals."],
      lede: ["O LOVAC combina observação SAR, detecção de mudança e contexto territorial para localizar áreas afetadas, orientar inspeções e organizar a resposta mesmo sob fumaça.", "LOVAC combines SAR observation, change detection and territorial context to locate affected areas, guide inspections and organize the response even under smoke."],
      image: IMG.wildfireHealth,
      metric: ["30 m", "30 m"], metricLabel: ["escala de priorização", "prioritization scale"],
      observation: ["Leia perímetros, mudanças e ativos críticos em uma superfície comum para reduzir incerteza durante a operação.", "Read perimeters, changes and critical assets on a common surface to reduce uncertainty during operations."],
      phases: [
        { k: ["Antes", "Before"], p: ["Identifique zonas vulneráveis, ativos expostos e áreas que exigem atenção antes da expansão do fogo.", "Identify vulnerable zones, exposed assets and areas that require attention before the fire spreads."] },
        { k: ["Durante", "During"], p: ["Atualize o perímetro, localize mudanças e priorize equipes onde a evidência indica maior impacto.", "Update the perimeter, locate changes and prioritize teams where the evidence shows the greatest impact."] },
        { k: ["Depois", "After"], p: ["Organize a avaliação de danos, compare cenários e acelere a comunicação com áreas internas e segurados.", "Organize damage assessment, compare scenarios and speed up communication with internal teams and policyholders."] },
      ],
      layers: [
        { name: ["PERÍMETRO", "PERIMETER"], copy: ["Delimitação do evento para orientar a primeira leitura.", "Delimitation of the event to guide the first reading."] },
        { name: ["MUDANÇA", "CHANGE"], copy: ["Sinais de alteração territorial observados pelo radar.", "Signals of territorial change observed by radar."] },
        { name: ["ATIVOS", "ASSETS"], copy: ["Edificações e infraestruturas dentro da zona de atenção.", "Buildings and infrastructure within the zone of attention."] },
      ],
      applications: [["Avaliação de danos", "Damage assessment"], ["Regulação remota", "Remote adjusting"], ["Proteção de ativos", "Asset protection"], ["Gestão de crise", "Crisis management"]],
    },
    desmatamento: {
      eyebrow: ["05 / INTELIGÊNCIA DE COBERTURA", "05 / LAND-COVER INTELLIGENCE"],
      kicker: ["DESMATAMENTO", "DEFORESTATION"],
      title: ["Leia a mudança da floresta antes que ela amplifique o risco.", "Read the forest change before it amplifies the risk."],
      accent: ["O território guarda evidências.", "The territory keeps evidence."],
      lede: ["O LOVAC acompanha alterações de cobertura, pressão sobre áreas críticas e transformação do uso do solo para apoiar prevenção, fiscalização e gestão territorial.", "LOVAC tracks cover change, pressure on critical areas and land-use transformation to support prevention, enforcement and territorial management."],
      image: IMG.deforestation,
      metric: ["24 h", "24 h"], metricLabel: ["ciclo de leitura territorial", "territorial reading cycle"],
      observation: ["Use o radar para observar mudanças mesmo em regiões com nuvens persistentes e acesso de campo limitado.", "Use radar to observe changes even in regions with persistent clouds and limited field access."],
      phases: [
        { k: ["Antes", "Before"], p: ["Estabeleça uma linha de base e localize áreas sensíveis antes que a mudança se torne perda consolidada.", "Establish a baseline and locate sensitive areas before change becomes consolidated loss."] },
        { k: ["Durante", "During"], p: ["Compare sinais, acompanhe frentes de alteração e direcione equipes para os pontos mais relevantes.", "Compare signals, track fronts of change and direct teams to the most relevant points."] },
        { k: ["Depois", "After"], p: ["Documente evidências, organize histórico e apoie decisões de proteção, recuperação e conformidade.", "Document evidence, organize history and support protection, recovery and compliance decisions."] },
      ],
      layers: [
        { name: ["COBERTURA", "COVER"], copy: ["Leitura de alteração na superfície observada.", "Reading of change in the observed surface."] },
        { name: ["PRESSÃO", "PRESSURE"], copy: ["Áreas onde a mudança indica atenção ampliada.", "Areas where change indicates heightened attention."] },
        { name: ["HISTÓRICO", "HISTORY"], copy: ["Comparação temporal para contextualizar a decisão.", "Temporal comparison to contextualize the decision."] },
      ],
      applications: [["Monitoramento ambiental", "Environmental monitoring"], ["Conformidade territorial", "Territorial compliance"], ["Proteção de ativos", "Asset protection"], ["Gestão de áreas críticas", "Critical-area management"]],
    },
    furacoes: {
      eyebrow: ["03 / INTELIGÊNCIA DE TEMPESTADE", "03 / STORM INTELLIGENCE"],
      kicker: ["FURACÕES", "HURRICANES"],
      title: ["Leia o impacto enquanto a tempestade ainda se move.", "Read the impact while the storm is still moving."],
      accent: ["Vento e água, em uma visão.", "Wind and water, in one view."],
      lede: ["O LOVAC reúne contexto de trajetória, sinais de mudança e inteligência de inundação para orientar decisões no corredor completo do evento.", "LOVAC brings together track context, change signals and flood intelligence to guide decisions across the full event corridor."],
      image: IMG.hero,
      metric: ["360°", "360°"], metricLabel: ["visão do corredor afetado", "view of the affected corridor"],
      observation: ["Conecte o movimento da tempestade à exposição observada e responda antes que a operação perca visibilidade.", "Connect the storm's movement to observed exposure and respond before operations lose visibility."],
      phases: [
        { k: ["Antes", "Before"], p: ["Mapeie carteira, infraestrutura e zonas de risco para preparar equipes e estabelecer prioridades de resposta.", "Map portfolio, infrastructure and risk zones to prepare teams and set response priorities."] },
        { k: ["Durante", "During"], p: ["Acompanhe a evolução do vento, da água e das mudanças territoriais em uma leitura recorrente.", "Track the evolution of wind, water and territorial change in a recurring reading."] },
        { k: ["Depois", "After"], p: ["Dimensione o impacto, priorize inspeções e transforme a primeira evidência em ação rastreável.", "Size the impact, prioritize inspections and turn the first evidence into traceable action."] },
      ],
      layers: [
        { name: ["TRAJETÓRIA", "TRACK"], copy: ["Contexto do corredor para orientar a exposição.", "Corridor context to guide exposure."] },
        { name: ["VENTO", "WIND"], copy: ["Mudanças observadas após a passagem do sistema.", "Changes observed after the system passes."] },
        { name: ["ÁGUA", "WATER"], copy: ["Inundação e ativos atingidos na mesma leitura.", "Flooding and affected assets in the same reading."] },
      ],
      applications: [["Resposta a catástrofes", "Catastrophe response"], ["Carteira exposta", "Exposed portfolio"], ["Coordenação de campo", "Field coordination"], ["Sinistros de grande escala", "Large-scale claims"]],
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

  // Narrativa expandida por case (traduzida dos PDFs oficiais da ICEYE).
  function sec(hpt, hen, ppt, pen) { return { h: [hpt, hen], p: [ppt, pen] }; }
  function qt(tpt, ten, apt, aen) { return { t: [tpt, ten], a: [apt, aen] }; }
  var DETAILS = {
    "washington-2022": { body: [
      sec("O evento", "The event", "Entre 6 e 9 de janeiro de 2022, uma sequência de tempestades despejou de 75 a 125 mm de chuva, com picos locais de 200 mm, sobre o sudoeste de Washington. Os rios Newaukum, Skookumchuck e Chehalis transbordaram e inundaram planícies e corredores rodoviários.", "Between January 6 and 9, 2022, a sequence of storms dropped 75 to 125 mm of rain, with local peaks of 200 mm, over southwest Washington. The Newaukum, Skookumchuck and Chehalis rivers overflowed, flooding floodplains and road corridors."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera dia e noite, condições em que a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia, dimensionando o alcance real da inundação.", "Synthetic aperture radar cuts through clouds and operates day and night, conditions where optical imagery fails. From the returning echo, the SAR reading maps flood extent and estimates water depth as a reading, not a photograph, sizing the true reach of the flood."),
      sec("O impacto operacional", "The operational impact", "A inundação fechou 32 km da Interstate 5 e isolou temporariamente Seattle da malha rodoviária nacional. Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou.", "Flooding closed 32 km of Interstate 5 and temporarily cut Seattle off from the national road network. With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached."),
    ] },
    "red-river-2022": { body: [
      sec("O evento", "The event", "O degelo da primavera somado a rodadas de chuva elevou o Red River of the North, que corre entre os Estados Unidos e o Canadá. O resultado foi um alagamento agrícola extenso e a evacuação de mais de mil pessoas da Peguis First Nation.", "Spring thaw combined with rounds of rain raised the Red River of the North, which runs between the United States and Canada. The result was widespread agricultural flooding and the evacuation of more than a thousand people from Peguis First Nation."),
      sec("A leitura SAR", "The SAR reading", "A análise mapeou quase 4.000 km² de área inundada e separou, dentro da mancha, as regiões protegidas por diques das comunidades e fazendas mais expostas, uma distinção que muda a priorização da resposta.", "The analysis mapped nearly 4,000 km² of flooded area and separated, within the footprint, the areas protected by levees from the more exposed communities and farms, a distinction that changes response prioritization."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma bacia hidrográfica não respeita fronteiras. Uma leitura única e consistente da extensão e do nível médio da água permite dimensionar exposição e perdas de forma comparável dos dois lados da fronteira.", "A river basin does not respect borders. A single, consistent reading of extent and average water level makes it possible to size exposure and losses comparably on both sides of the border."),
    ] },
    "south-florida-2024": { body: [
      sec("O evento", "The event", "Após chuvas intensas em meados de junho de 2024, a Flórida enfrentou alagamentos de Miami-Dade e Broward a Manatee, Fort Myers, Palm Beach e Glades.", "After heavy rains in mid-June 2024, Florida faced flooding from Miami-Dade and Broward to Manatee, Fort Myers, Palm Beach and Glades."),
      sec("A leitura SAR", "The SAR reading", "Entre 10 e 20 de junho, seis liberações sucessivas combinaram imagem SAR e análise multifonte. Em vez de um retrato único, o evento foi acompanhado em série, mostrando como a inundação avançou e recuou ao longo de dez dias.", "Between June 10 and 20, six successive releases combined SAR imagery and multi-source analysis. Instead of a single snapshot, the event was followed as a series, showing how the flood advanced and receded over ten days."),
      sec("Por que importa para seguros", "Why it matters for insurance", "A leitura por edificação dimensiona quantos imóveis foram efetivamente atingidos em cada trecho da península, dando às seguradoras uma base objetiva para regulação e atendimento.", "Per-building reading sizes how many properties were actually affected in each part of the peninsula, giving insurers an objective basis for adjusting and service."),
    ] },
    "japan-kyushu-2022": { body: [
      sec("O evento", "The event", "Entre 17 e 20 de setembro de 2022, o Tufão Nanmadol trouxe chuva intensa ao sul do Japão. Em Kyushu, o evento provocou inundações, deslizamentos e evacuações.", "Between September 17 and 20, 2022, Typhoon Nanmadol brought heavy rain to southern Japan. In Kyushu, the event caused floods, landslides and evacuations."),
      sec("A leitura SAR", "The SAR reading", "A análise organizou extensão e profundidade por município (Miyazaki, Shintomi, Iwakuni e outras localidades) mesmo com o céu encoberto pelo sistema, quando sensores ópticos ficam cegos.", "The analysis organized extent and depth by municipality (Miyazaki, Shintomi, Iwakuni and other localities) even with the sky covered by the system, when optical sensors go blind."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Num país de desastres frequentes, uma leitura rápida e padronizada do evento é a base para acionar resposta e acelerar o pagamento de sinistros.", "In a country of frequent disasters, a fast, standardized reading of the event is the basis to trigger response and speed up claim payouts."),
    ] },
    "tc-narelle": { body: [
      sec("O evento", "The event", "Em março de 2026, o Ciclone Tropical Severo Narelle provocou inundações generalizadas em Queensland, no Território do Norte e na Austrália Ocidental, atingindo bacias como a do rio Mitchell, em QLD.", "In March 2026, Severe Tropical Cyclone Narelle triggered widespread flooding across Queensland, the Northern Territory and Western Australia, hitting basins such as the Mitchell River, in QLD."),
      sec("A leitura SAR", "The SAR reading", "O briefing mapeou a profundidade da água, de poucos centímetros a vários metros, ao longo dos rios afetados, apesar da extensão continental e das condições adversas do ciclone.", "The briefing mapped water depth, from a few centimetres to several metres, along the affected rivers, despite the continental scale and the adverse conditions of the cyclone."),
      sec("Por que importa", "Why it matters", "Em um território vasto e esparsamente monitorado, a mancha de inundação dá a autoridades e seguradoras uma visão comum para priorizar onde agir primeiro.", "Across a vast, sparsely monitored territory, the flood footprint gives authorities and insurers a shared view to prioritize where to act first."),
    ] },
    "transport-nsw": { body: [
      sec("O cliente e o desafio", "The client and the challenge", "A Transport for NSW é responsável pelos sistemas de transporte de Nova Gales do Sul: rodovias, trens e balsas. No início de 2025, o ex-Ciclone Tropical Alfred trouxe inundação histórica ao norte e centro do estado, submergindo corredores críticos e interrompendo serviços.", "Transport for NSW is responsible for New South Wales' transport systems: roads, rail and ferries. In early 2025, Ex-Tropical Cyclone Alfred brought historic flooding to the north and centre of the state, submerging critical corridors and disrupting services."),
      sec("A solução", "The solution", "A TfNSW já conhecia os dados do ICEYE desde 2022, num evento em Forbes e Parkes. Durante o Alfred, precisou integrar informação de inundação de várias fontes; o Flood Insights entregou modelagem de extensão quase em tempo real para validar os modelos internos.", "TfNSW had known ICEYE's data since 2022, in a Forbes and Parkes event. During Alfred, it needed to integrate flood information across sources; Flood Insights delivered near real-time extent modelling to validate internal models."),
      sec("O resultado", "The result", "Com uma leitura confiável do evento, a equipe ganhou consciência situacional e validação pós-evento, priorizando resposta e recuperação no sistema de transporte.", "With a reliable reading of the event, the team gained situational awareness and post-event validation, prioritizing response and recovery across the transport system."),
    ] },
    "fema-2024": { body: [
      sec("O cliente", "The client", "A FEMA coordena o papel do governo federal dos EUA na preparação e resposta a desastres. Desde 2021, o ICEYE, em parceria com a New Light Technologies, fornece à agência dados de inundação baseados em observação por satélite.", "FEMA coordinates the US federal government's role in disaster preparedness and response. Since 2021, ICEYE, in partnership with New Light Technologies, has provided the agency with satellite observation-based flood data."),
      sec("O desafio", "The challenge", "O Flood Insights alimenta o TEMPO, sistema de priorização da FEMA. A temporada de furacões de 2024 foi excepcionalmente ativa: 18 tempestades nomeadas e 11 furacões, cinco deles em terra. Milton atingiu a Flórida duas semanas após Helene, esticando recursos em todos os níveis.", "Flood Insights feeds TEMPO, FEMA's prioritization system. The 2024 hurricane season was exceptionally active: 18 named storms and 11 hurricanes, five of which made landfall. Milton struck Florida two weeks after Helene, stretching resources at every level."),
      sec("O impacto", "The impact", "Com dados de extensão e profundidade para quase duas dezenas de eventos, a FEMA pôde priorizar busca e salvamento, acelerar avaliações preliminares de dano e declarações de desastre, e organizar a coleta de imagens aéreas e marcas de nível em campo.", "With extent and depth data for nearly two dozen events, FEMA was able to prioritize search and rescue, speed up preliminary damage assessments and disaster declarations, and organize the collection of aerial imagery and high-water marks in the field."),
    ] },
    "tokio-marine": {
      body: [
        sec("O cliente e o desafio", "The client and the challenge", "A Tokio Marine & Nichido Fire Insurance (TMNF) é uma das maiores seguradoras do Japão. Após inundações severas em 2017 e 2018, precisava de uma avaliação de dano rápida e de alta resolução para acelerar o pagamento de sinistros, mesmo em terreno complexo e comunidades remotas.", "Tokio Marine & Nichido Fire Insurance (TMNF) is one of Japan's largest insurers. After severe flooding in 2017 and 2018, it needed a fast, high-resolution damage assessment to speed up claim payouts, even in complex terrain and remote communities."),
        sec("A solução", "The solution", "Soluções de satélite anteriores falhavam à noite ou sob nuvens. O SAR do ICEYE, que penetra nuvens, mudou a operação da TMNF: em vez de enviar peritos a campo, a seguradora passou a avaliar danos remotamente, com dados de observação por edificação quase em tempo real.", "Previous satellite solutions failed at night or under clouds. ICEYE's cloud-penetrating SAR reshaped TMNF's operations: instead of sending adjusters to the field, the insurer began assessing damage remotely, with near real-time building-level observation data."),
        sec("O resultado", "The result", "A parceria, iniciada em 2020, reduziu custos de inspeção presencial, acelerou o pagamento de sinistros e melhorou a experiência do cliente, evoluindo de uma relação fornecedor-cliente para uma aliança estratégica.", "The partnership, started in 2020, reduced on-site inspection costs, sped up claim payments and improved customer experience, evolving from a vendor-client relationship into a strategic alliance."),
      ],
      quote: qt("A capacidade única do ICEYE de fabricar e operar os próprios satélites SAR, somada à análise, ofereceu confiabilidade incomparável e fez da empresa o parceiro ideal para a TMNF.", "ICEYE's unique capability of manufacturing and operating their own SAR satellites alongside providing analysis offered unparalleled reliability, marking the company as an ideal partner for TMNF.", "Shu Ogihara, Deputy Manager, Tokio Marine & Nichido", "Shu Ogihara, Deputy Manager, Tokio Marine & Nichido"),
    },
    "arturo-suncorp": {
      body: [
        sec("O cliente e o desafio", "The client and the challenge", "A Suncorp é um grupo de seguros, banco e gestão de patrimônio na Austrália e na Nova Zelândia. Antes da parceria com a Arturo e o ICEYE, a resposta a catástrofes era manual e lenta, dependente de equipes em campo e de avisos de sinistro por telefone.", "Suncorp is an insurance, banking and wealth group in Australia and New Zealand. Before the partnership with Arturo and ICEYE, catastrophe response was manual and slow, relying on field teams and phone-in claim lodgments."),
        sec("A origem", "The beginning", "Tudo começou em 2020, após uma das maiores tempestades de granizo da história australiana. A Suncorp e a Arturo construíram em seis semanas uma plataforma que combina dados internos e externos, mapas de ameaça e a extensão e profundidade de inundação do ICEYE.", "It all began in 2020, after one of the biggest hailstorms in Australian history. Suncorp and Arturo built, in six weeks, a platform combining internal and external data, threat maps and ICEYE's flood extent and depth."),
        sec("O resultado", "The result", "Com dados observados por propriedade, a Suncorp acelerou o suporte ao cliente em pelo menos uma semana após eventos catastróficos, agindo com base em evidência, não em estimativa.", "With property-level observed data, Suncorp accelerated customer support by at least one week after catastrophic events, acting on evidence rather than estimates."),
      ],
      quote: qt("Conseguimos muito mais do que esperávamos. Foi como o Google numa garagem. Na época disseram que era tático; eu disse que era simplesmente incrível.", "We got more than what we bargained for. It was like Google in the garage! At the time, they said it was 'tactical'; I said it was truly amazing.", "Porta-voz da Suncorp", "Suncorp Spokesperson"),
    },
    "fema-nlt-2022": { body: [
      sec("O cliente", "The client", "Assim como na temporada seguinte, o ICEYE e a New Light Technologies forneceram à FEMA dados de impacto de inundação baseados em satélite, aqui para a temporada de furacões de 2022 nos EUA.", "As in the following season, ICEYE and New Light Technologies provided FEMA with satellite-based flood impact data, here for the 2022 US hurricane season."),
      sec("O desafio", "The challenge", "Durante grandes eventos da temporada de 2022, a FEMA precisava de uma leitura rápida e confiável da extensão e da profundidade da inundação para apoiar resposta e recuperação.", "During major events of the 2022 season, FEMA needed a fast, reliable reading of flood extent and depth to support response and recovery."),
      sec("O impacto", "The impact", "Integradas aos serviços da NLT, as camadas do ICEYE ajudaram a aumentar a consciência situacional e a direcionar atividades de resposta e recuperação onde o impacto foi maior.", "Integrated with NLT's services, ICEYE's layers helped increase situational awareness and direct response and recovery activities where the impact was greatest."),
    ] },
  };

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
    ".btn-solid,.btn-line{box-sizing:border-box}.sp img{max-width:100%}" +
    ".sp-burger{display:none;width:40px;height:36px;padding:0;border-radius:999px;border:1px solid rgba(160,190,255,.25);background:transparent;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:4px}" +
    ".sp-burger i{display:block;width:16px;height:1px;background:#cfe1ff}" +
    ".sp-h .sp-mnav{display:none}.sp-h>a{flex-shrink:0}" +
    "@media(max-width:960px){.sp-h nav.sp-nav{display:none}.sp-burger{display:flex}" +
    ".sp-h .sp-mnav.is-open{display:flex;flex-direction:column;gap:0;position:absolute;top:calc(100% + 10px);left:0;right:0;padding:10px;border-radius:22px;background:#080c18;border:1px solid rgba(160,190,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.5)}" +
    ".sp-h .sp-mnav a{padding:13px 16px;border-radius:14px;font-size:15px;color:#cfe1ff}.sp-h .sp-mnav a.on{color:#fff;background:rgba(127,166,255,.08)}" +
    ".sp .sp-mnav a.btn-solid{margin-top:6px;justify-content:center;color:#04050b}" +
    ".sp-2col{grid-template-columns:minmax(0,1fr)!important;gap:36px!important}.sp-sticky{position:static!important}}" +
    "@media(max-width:640px){header.sp-h{top:10px;width:calc(100% - 20px);padding:8px 8px 8px 16px;gap:10px}.sp-h img{height:22px!important}.sp-hcta{display:none!important}" +
    ".wrap{padding:0 20px}.sp-hero{padding:110px 20px 64px!important}.lede{font-size:17px}" +
    ".sp-pb{padding-bottom:64px!important}.sp-top{padding-top:120px!important}.card{padding:22px}" +
    ".footer{flex-direction:column;align-items:flex-start}.sp-quote{padding:22px!important}.sp-quote p{font-size:17px!important}}";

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
      '<nav class="sp-nav">' + links + "</nav>" +
      '<div style="display:flex;gap:10px;align-items:center">' +
      '<button class="btn-ghost" id="langToggle">' + (L() === "pt" ? "PT / EN" : "EN / PT") + "</button>" +
      '<a class="btn-solid sp-hcta" href="mailto:hello@lovac.space">' + esc(p(tg.contact)) + " <span>↗</span></a>" +
      '<button class="sp-burger" id="menuToggle" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      "</div>" +
      '<nav class="sp-mnav" id="mnav">' + links + '<a class="btn-solid" href="mailto:hello@lovac.space">' + esc(p(tg.contact)) + " ↗</a></nav>" +
      "</header>"
    );
  }
  function footer() {
    return (
      '<footer class="wrap footer" style="padding-top:40px;padding-bottom:40px">' +
      '<img src="' + IMG.logo + '" alt="LOVAC" style="height:22px;filter:brightness(0) invert(1)">' +
      '<p style="margin:0;font-size:13px;color:#9fabc6;max-width:280px">' + esc(p(tg.foot)) + "</p>" +
      '<span class="mono" style="font-size:10px;line-height:1.8;letter-spacing:.08em;color:#8a94a3;text-align:left">Av. Ipiranga, 40 · Praia de Belas<br>Porto Alegre - RS · 90160-090<br>Salas 1212 e 1201</span>' +
      '<span class="mono" style="font-size:10px;letter-spacing:.12em;color:#586483">' + esc(p(tg.copy)) + "</span>" +
      "</footer>"
    );
  }

  function sectLabel(t) {
    return '<div class="mono" style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#7d8aa6;margin-bottom:22px">' + esc(t) + "</div>";
  }
  function eventPage(ev) {
    var phases = ev.phases.map(function (ph) {
      return '<div class="card"><div class="mono" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7fa6ff;margin-bottom:12px">' + esc(p(ph.k)) + "</div>" +
        '<p style="margin:0;font-size:15px;line-height:1.65;color:#b9c4dc">' + esc(p(ph.p)) + "</p></div>";
    }).join("");
    var layers = ev.layers.map(function (ly) {
      return '<div style="padding:22px;border-radius:18px;border:1px solid rgba(160,190,255,.12);background:rgba(14,20,38,.4)"><div class="mono" style="font-size:11px;letter-spacing:.14em;color:#9fb4dc;margin-bottom:10px">' + esc(p(ly.name)) + "</div>" +
        '<p style="margin:0;font-size:14px;line-height:1.6;color:#9fabc6">' + esc(p(ly.copy)) + "</p></div>";
    }).join("");
    var apps = ev.applications.map(function (a) {
      return '<span class="mono" style="font-size:11px;letter-spacing:.08em;color:#cfe1ff;border:1px solid rgba(160,190,255,.25);border-radius:999px;padding:9px 16px">' + esc(p(a)) + "</span>";
    }).join("");
    return (
      '<section class="sp-hero" style="position:relative;min-height:92vh;display:flex;align-items:flex-end;padding:0 40px 90px;overflow:hidden">' +
      '<img src="' + ev.image + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85">' +
      '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,5,11,.45),rgba(4,5,11,.2) 40%,#04050b 100%)"></div>' +
      '<div class="wrap" style="position:relative;padding:0">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(ev.eyebrow)) + "</div>" +
      '<h1 class="h1">' + esc(p(ev.title)) + "</h1>" +
      '<p style="font-size:clamp(20px,3vw,30px);color:#a9c8ff;margin:18px 0 0;font-weight:200;letter-spacing:-.01em">' + esc(p(ev.accent)) + "</p>" +
      '<p class="lede">' + esc(p(ev.lede)) + "</p>" +
      '<div style="display:flex;gap:14px;flex-wrap:wrap"><a class="btn-solid" href="mailto:hello@lovac.space">' + esc(p(tg.risk)) + ' <span>↗</span></a>' +
      '<a class="btn-line" href="/cases">' + esc(p(tg.allcases)) + " <span>+</span></a></div>" +
      "</div></section>" +
      '<section class="wrap sp-2col sp-pb" style="padding-bottom:90px;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:60px;align-items:center">' +
      '<p style="font-size:20px;line-height:1.6;color:#dfe6f2;margin:0">' + esc(p(ev.observation)) + "</p>" +
      '<div class="card"><div style="font-weight:200;font-size:56px;line-height:1;letter-spacing:-.02em">' + esc(p(ev.metric)) + "</div>" +
      '<div class="mono" style="font-size:11px;letter-spacing:.12em;color:#7d8aa6;margin-top:10px">' + esc(p(ev.metricLabel)) + "</div></div></section>" +
      '<section class="wrap sp-pb" style="padding-bottom:90px">' + sectLabel(p(tg.phasesTitle)) +
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))">' + phases + "</div></section>" +
      '<section class="wrap sp-pb" style="padding-bottom:90px">' + sectLabel(p(tg.layersTitle)) +
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">' + layers + "</div></section>" +
      '<section class="wrap sp-pb" style="padding-bottom:130px">' + sectLabel(p(tg.appsTitle)) +
      '<div style="display:flex;gap:12px;flex-wrap:wrap">' + apps + "</div></section>"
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
      '<section class="wrap sp-top" style="padding-top:150px;padding-bottom:40px">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(["ESTUDOS DE CASO · ICEYE", "CASE STUDIES · ICEYE"])) + "</div>" +
      '<h1 class="h1">' + esc(p(["Quando a água avança,", "When the water advances,"])) + '<br><span style="color:#a9c8ff">' + esc(p(["cada minuto de informação importa.", "every minute of information matters."])) + "</span></h1>" +
      '<p class="lede">' + esc(p(["Estudos públicos mostram como extensão, profundidade, cronologia e contexto transformam dados de satélite em decisão, de briefings de inundação a parcerias com seguradoras e governos. Cada case traz o PDF original.", "Public studies show how extent, depth, timeline and context turn satellite data into decisions, from flood briefings to partnerships with insurers and governments. Each case links to the original PDF."])) + "</p></section>" +
      '<section class="wrap sp-pb" style="padding-bottom:120px"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))">' + cards + "</div></section>"
    );
  }

  function caseDetail(c) {
    return (
      '<section class="sp-hero" style="position:relative;min-height:70vh;display:flex;align-items:flex-end;padding:0 40px 70px;overflow:hidden">' +
      '<img src="' + c.image + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85">' +
      '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,5,11,.3),rgba(4,5,11,.2) 35%,#04050b 100%)"></div>' +
      '<div class="wrap" style="position:relative;padding:0">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(c.eyebrow)) + "</div>" +
      '<h1 class="h1" style="max-width:900px">' + esc(p(c.title)) + "</h1></div></section>" +
      '<section class="wrap sp-2col" style="padding-bottom:40px;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:60px;align-items:start">' +
      "<div>" +
      '<p style="font-size:19px;line-height:1.65;color:#dfe6f2;margin:0 0 34px">' + esc(p(c.copy)) + "</p>" +
      ((DETAILS[c.slug] && DETAILS[c.slug].body) || []).map(function (s) {
        return '<div style="margin-bottom:30px"><div class="mono" style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#7fa6ff;margin-bottom:12px">' + esc(p(s.h)) + "</div>" +
          '<p style="font-size:16px;line-height:1.75;color:#b9c4dc;margin:0">' + esc(p(s.p)) + "</p></div>";
      }).join("") +
      (DETAILS[c.slug] && DETAILS[c.slug].quote ?
        '<blockquote class="sp-quote" style="margin:36px 0 0;padding:28px 30px;border-left:2px solid #7fa6ff;background:rgba(127,166,255,.06);border-radius:0 14px 14px 0">' +
        '<p style="font-size:19px;line-height:1.5;color:#fff;margin:0 0 16px;font-weight:300">“' + esc(p(DETAILS[c.slug].quote.t)) + '”</p>' +
        '<cite class="mono" style="font-style:normal;font-size:11px;letter-spacing:.1em;color:#9fb4dc">' + esc(p(DETAILS[c.slug].quote.a)) + "</cite></blockquote>"
        : "") +
      "</div>" +
      '<div class="card sp-sticky" style="position:sticky;top:100px"><div style="display:grid;grid-template-columns:1fr;gap:18px">' +
      (c.stats || []).map(function (s) { return metric(p(s.v), p(s.l)); }).join("") +
      "</div>" +
      (c.pdf ? '<a href="' + c.pdf + '" target="_blank" rel="noreferrer" class="btn-solid" style="margin-top:22px;width:100%;justify-content:center">' + esc(p(tg.pdf)) + " ↓</a>" : "") +
      '<p class="mono" style="margin:14px 0 0;font-size:10px;line-height:1.6;letter-spacing:.08em;color:#586483">' + esc(p(tg.pdfNote)) + "</p></div></section>" +
      '<section class="wrap sp-pb" style="padding-bottom:120px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn-line" href="/cases">← ' + esc(p(tg.allcases)) + '</a> <a class="btn-solid" href="mailto:hello@lovac.space">' + esc(p(tg.talk)) + " ↗</a></section>"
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
    var mt = document.getElementById("menuToggle"), mn = document.getElementById("mnav");
    if (mt && mn) mt.addEventListener("click", function () {
      var open = mn.classList.toggle("is-open");
      mt.setAttribute("aria-expanded", open ? "true" : "false");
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
