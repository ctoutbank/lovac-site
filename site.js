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
    try { return localStorage.getItem("lovac.site.lang") === "pt" ? "pt" : "en"; }
    catch (e) { return "en"; }
  }
  function p(o) {
    if (Array.isArray(o)) return L() === "en" ? o[1] : o[0];
    return o[L()];
  }

  var nav = [
    ["Início", "Home", "/"],
    ["Soluções","Solutions","/solucoes/"],
    ["Corporate","Corporate","/setores/corporate/"],["Government","Government","/setores/government/"],["Setores","Industries","/setores/"],
    ["Tecnologia","Technology","/tecnologia"],
    ["Estudos de caso","Case studies","/cases"],
    ["Contato", "Contact", "/#contact"],
  ];
  var tg = {
    contact: ["Contato", "Contact"],
    access: ["Acesso", "Access"],
    back: ["Voltar à home", "Back to home"],
    talk: ["Conversar com o LOVAC", "Talk to LOVAC"],
    risk: ["Conversar sobre este risco", "Talk about this risk"],
    phasesTitle: ["AO LONGO DO EVENTO", "ACROSS THE EVENT"],
    layersTitle: ["CAMADAS DE LEITURA", "READING LAYERS"],
    appsTitle: ["APLICAÇÕES", "APPLICATIONS"],
    foot: ["Inteligência SAR para decisões que protegem pessoas e patrimônios.", "SAR intelligence for decisions that protect people and assets."],
    copy: ["© 2026 LOVAC. TODOS OS DIREITOS RESERVADOS.", "© 2026 LOVAC. ALL RIGHTS RESERVED."],
    allcases: ["Ver todos os cases", "See all cases"],
    openCase: ["Abrir estudo de caso", "Open case study"],
    pdf: ["Baixar PDF do case", "Download case PDF"],
    pdfShort: ["PDF", "PDF"],
    pdfNote: ["Documento público original da ICEYE, em inglês.", "Original public ICEYE document, in English."],
    pdfSrcNote: ["Briefing público original da ICEYE. Abre no site oficial.", "Original public ICEYE briefing. Opens on the official site."],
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
      title: ["Monitoramento de enchentes e avaliação de impactos.","Flood monitoring and impact assessment."],
      accent: ["Extensão, profundidade e evolução da inundação.","Flood extent, depth and progression."],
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
      title: ["Monitoramento de incêndios e áreas queimadas.","Wildfire and burned-area monitoring."],
      accent: ["Identificação de áreas e ativos expostos.","Identification of exposed areas and assets."],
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
      title: ["Monitoramento de desmatamento e cobertura vegetal.","Deforestation and vegetation cover monitoring."],
      accent: ["Evidências para fiscalização ambiental.","Evidence for environmental enforcement."],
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
      title: ["Monitoramento de impactos de furacões.","Hurricane impact monitoring."],
      accent: ["Exposição territorial e avaliação de danos.","Territorial exposure and damage assessment."],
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
      slug: "brazil-minas-2026", n: "01", src: "https://www.iceye.com/government/solutions/zona-da-mata-minas-gerais-brazil-flood-briefing",
      eyebrow: ["MINAS GERAIS / BRASIL · FEV 2026", "MINAS GERAIS / BRAZIL · FEB 2026"],
      title: ["Inundações na Zona da Mata mineira","Flooding in Minas Gerais"],
      copy: ["Entre 22 e 24 de fevereiro de 2026, Juiz de Fora acumulou 229,9 mm de chuva, mais do que a média de fevereiro inteiro (170,3 mm). Enchentes, deslizamentos e desabamentos causaram 72 mortes em Juiz de Fora e Ubá, segundo a Polícia Civil de Minas Gerais. Este estudo de caso mostra o que a observação por radar pode e o que não pode responder em um evento assim.", "Between February 22 and 24, 2026, Juiz de Fora received 229.9 mm of rain, more than the average for the whole of February (170.3 mm). Floods, landslides and building collapses caused 72 deaths in Juiz de Fora and Ubá, according to the Minas Gerais Civil Police. This case shows what radar observation can and cannot answer in an event like this."],
      image: IMG.sar,
      stats: [st("229,9 mm", "229.9 mm", "chuva em Juiz de Fora, 22 a 24 de fev.", "rain in Juiz de Fora, Feb 22 to 24"), st("170,3 mm", "170.3 mm", "média de fevereiro inteiro", "average for all of February"), st("FEV 2026", "FEB 2026", "período", "period")],
    },
    {
      slug: "fema-2024", n: "02", pdf: "/pdf-cases/fema-2024.pdf",
      eyebrow: ["EUA / FEMA · TEMPORADA 2024", "USA / FEMA · 2024 SEASON"],
      title: ["FEMA: análise de inundação em menos de 24 horas","FEMA: flood analysis in under 24 hours"],
      copy: ["Na temporada de furacões de 2024, Milton chegou à Flórida menos de duas semanas depois de Helene, com recursos já no limite em todos os níveis de governo. A ICEYE, em parceria com a New Light Technologies (NLT), entregou à FEMA a primeira análise de inundação em menos de 24 horas a partir do pico de cada cheia.", "In the 2024 hurricane season, Milton reached Florida less than two weeks after Helene, with resources already stretched at every level of government. ICEYE, in partnership with New Light Technologies (NLT), delivered its first flood analysis to FEMA in under 24 hours from the peak of each flood."],
      image: IMG.response,
      stats: [st("< 24 h", "< 24 h", "do pico da cheia à primeira análise", "from flood peak to first analysis"), st("≈ 39 mil km²", "≈ 15,000 sq mi", "inundação mapeada", "flooding mapped"), st("14", "14", "estados atingidos", "states affected"), st("5", "5", "furacões que tocaram terra", "landfalling hurricanes")],
    },
    {
      slug: "transport-nsw", n: "03", pdf: "/pdf-cases/transport-nsw.pdf",
      eyebrow: ["AUSTRÁLIA / CICLONE ALFRED · FEV 2025", "AUSTRALIA / CYCLONE ALFRED · FEB 2025"],
      title: ["Transport for NSW: validação de mapas de inundação","Transport for NSW: flood map validation"],
      copy: ["Durante o ex-Ciclone Tropical Alfred, no início de 2025, a Transport for NSW já tinha modelagem própria de extensão da inundação, mas precisava confirmá-la com uma fonte externa. A observação por satélite da ICEYE entrou como referência independente, compartilhada entre agências.", "During Ex-Tropical Cyclone Alfred, in early 2025, Transport for NSW already had its own flood extent modelling but needed to confirm it with an external source. ICEYE's satellite observation came in as an independent reference, shared across agencies."],
      image: IMG.hero,
      stats: [st("Transport for NSW", "Transport for NSW", "cliente", "client"), st("Ciclone Alfred", "Cyclone Alfred", "evento", "event"), st("2022 e 2025", "2022 and 2025", "eventos com uso do dado", "events using the data")],
    },
    {
      slug: "fema-nlt-2022", n: "04", pdf: "/pdf-cases/fema-nlt-2022.pdf",
      eyebrow: ["EUA / FEMA · TEMPORADA 2022", "USA / FEMA · 2022 SEASON"],
      title: ["FEMA: monitoramento de inundações em 2022","FEMA: flood monitoring in 2022"],
      copy: ["Em 2022, a FEMA enfrentou enchentes em Kentucky, no Alasca, em Porto Rico e na Flórida. Em cada lugar, a coleta tradicional de dados esbarrava em um obstáculo diferente. A ICEYE, com a New Light Technologies (NLT), entregou a primeira análise em menos de 24 horas a partir do pico de cada cheia.", "In 2022, FEMA faced floods in Kentucky, Alaska, Puerto Rico and Florida. In each place, traditional data gathering ran into a different obstacle. ICEYE, with New Light Technologies (NLT), delivered its first analysis in under 24 hours from the peak of each flood."],
      image: IMG.forecast,
      stats: [st("< 24 h", "< 24 h", "do pico da cheia à primeira análise", "from flood peak to first analysis"), st("4", "4", "cenários descritos no estudo", "scenarios described in the study"), st("II, IV e X", "II, IV and X", "regiões da FEMA que também usaram", "FEMA regions that also used it")],
    },
    {
      slug: "washington-2022", n: "05", pdf: "/pdf-cases/washington-2022.pdf",
      eyebrow: ["WASHINGTON / EUA · JAN 2022", "WASHINGTON / USA · JAN 2022"],
      title: ["Washington: avaliação da profundidade da inundação","Washington: flood depth assessment"],
      copy: ["Em janeiro de 2022, a análise da ICEYE no sudoeste de Washington mapeou 323 km² de inundação e 5.515 edificações atingidas. Chehalis e Centralia tiveram quase o mesmo número de prédios afetados, mas 41% estavam na categoria mais alta de profundidade em Chehalis, contra 3% em Centralia.", "In January 2022, ICEYE's analysis of southwest Washington mapped 323 km² of flooding and 5,515 affected buildings. Chehalis and Centralia had almost the same number of affected buildings, but 41% were in the highest depth category in Chehalis, against 3% in Centralia."],
      image: ICEYE.washington,
      stats: [st("323 km²", "323 km²", "extensão observada", "observed extent"), st("5.515", "5,515", "edificações atingidas", "affected buildings"), st("926", "926", "na categoria mais alta", "in the highest category"), st("0,54 m", "0.54 m", "nível médio estimado por edificação", "estimated average at building level")],
    },
    {
      slug: "south-florida-2024", n: "06", pdf: "/pdf-cases/south-florida-2024.pdf",
      eyebrow: ["SOUTH FLORIDA / EUA · JUN 2024", "SOUTH FLORIDA / USA · JUN 2024"],
      title: ["Sul da Flórida: seis análises de inundação","South Florida: six flood assessments"],
      copy: ["Em junho de 2024, chuvas intensas alagaram o sul da Flórida. A ICEYE começou a monitorar em 10 de junho, entregou a primeira análise em 13 de junho e a sexta em 20 de junho. A cada versão, mais áreas afetadas entraram na conta, até 1.105 km² e 7.605 edificações.", "In June 2024, heavy rains flooded South Florida. ICEYE began monitoring on June 10, delivered its first analysis on June 13 and its sixth on June 20. With each version, more affected areas were added, reaching 1,105 km² and 7,605 buildings."],
      image: ICEYE.florida,
      stats: [st("6", "6", "análises sucessivas", "successive analyses"), st("1.105 km²", "1,105 km²", "extensão na versão final", "extent in the final version"), st("7.605", "7,605", "edificações atingidas", "affected buildings"), st("0,1 m", "0.1 m", "nível médio estimado por edificação", "estimated average at building level")],
    },
    {
      slug: "red-river-2022", n: "07", pdf: "/pdf-cases/red-river-2022.pdf",
      eyebrow: ["RED RIVER / EUA + CANADÁ · 2022", "RED RIVER / USA + CANADA · 2022"],
      title: ["Red River: inundação transfronteiriça","Red River: cross-border flooding"],
      copy: ["O degelo da primavera, combinado a rodadas de chuva, elevou o Red River of the North. Houve alagamento agrícola amplo e evacuação de mais de mil pessoas da Peguis First Nation. A leitura separou áreas protegidas por diques de comunidades e fazendas mais expostas.", "Spring thaw, combined with rounds of rain, raised the Red River of the North. There was widespread agricultural flooding and the evacuation of more than a thousand people from Peguis First Nation. The reading separated areas protected by levees from more exposed communities and farms."],
      image: ICEYE.redriver,
      stats: [st("3.998 km²", "3,998 km²", "extensão observada", "observed extent"), st("33 cm", "33 cm", "nível médio", "average level"), st("26 ABR–13 MAI", "26 APR–13 MAY", "janela do briefing", "briefing window")],
    },
    {
      slug: "japan-kyushu-2022", n: "08", pdf: "/pdf-cases/japan-kyushu-2022.pdf",
      eyebrow: ["JAPÃO / KYUSHU · SET 2022", "JAPAN / KYUSHU · SEP 2022"],
      title: ["Japão: inundações após o tufão Nanmadol","Japan: flooding after Typhoon Nanmadol"],
      copy: ["O Tufão Nanmadol trouxe chuva intensa ao sul do Japão entre 17 e 20 de setembro. Em Kyushu, o evento provocou inundações, deslizamentos e evacuações; a análise inicial organizou a extensão e a profundidade por Miyazaki, Shintomi, Iwakuni e outras localidades afetadas.", "Typhoon Nanmadol brought heavy rain to southern Japan between September 17 and 20. In Kyushu, the event caused floods, landslides and evacuations; the initial analysis organized extent and depth across Miyazaki, Shintomi, Iwakuni and other affected localities."],
      image: IMG.sar,
      stats: [st("165,8 km²", "165.8 km²", "extensão observada", "observed extent"), st("0,41 m", "0.41 m", "nível médio", "average level"), st("12–21 SET", "12–21 SEP", "janela do briefing", "briefing window")],
    },
    {
      slug: "tc-narelle", n: "09", pdf: "/pdf-cases/tc-narelle.pdf",
      eyebrow: ["AUSTRÁLIA / CICLONE NARELLE · MAR 2026", "AUSTRALIA / CYCLONE NARELLE · MAR 2026"],
      title: ["Austrália: impactos do ciclone Narelle","Australia: Cyclone Narelle impacts"],
      copy: ["O Ciclone Tropical Severo Narelle provocou inundações generalizadas em Queensland, no Território do Norte e na Austrália Ocidental. O briefing mapeou a profundidade da água, de centímetros a vários metros, ao longo de rios como o Mitchell, em Queensland.", "Severe Tropical Cyclone Narelle triggered widespread flooding across Queensland, the Northern Territory and Western Australia. The briefing mapped water depth, from centimetres to several metres, along rivers such as the Mitchell, in Queensland."],
      image: IMG.forecast,
      stats: [st("QLD · NT · WA", "QLD · NT · WA", "regiões afetadas", "affected regions"), st("até 5 m", "up to 5 m", "profundidade mapeada", "mapped depth"), st("MAR 2026", "MAR 2026", "janela do briefing", "briefing window")],
    },
    {
      slug: "tokio-marine", n: "10", pdf: "/pdf-cases/tokio-marine.pdf",
      eyebrow: ["JAPÃO / SEGUROS · 2023", "JAPAN / INSURANCE · 2023"],
      title: ["Tokio Marine: avaliação remota de sinistros","Tokio Marine: remote claims assessment"],
      copy: ["Após inundações severas no Japão em 2017 e 2018, a Tokio Marine & Nichido Fire Insurance buscou uma forma mais rápida e confiável de avaliar danos. A colaboração com a ICEYE, iniciada em 2020, usa dados de satélite para acelerar a gestão de sinistros.", "After severe flooding in Japan in 2017 and 2018, Tokio Marine & Nichido Fire Insurance sought a faster and more reliable way to assess damage. The collaboration with ICEYE, started in 2020, uses satellite data to speed up claims management."],
      image: IMG.sar,
      stats: [st("Tokio Marine", "Tokio Marine", "cliente", "client"), st("Desde 2020", "Since 2020", "parceria", "partnership"), st("Japão", "Japan", "cobertura", "coverage")],
    },
    {
      slug: "arturo-suncorp", n: "11", pdf: "/pdf-cases/arturo-suncorp.pdf",
      eyebrow: ["AUSTRÁLIA / SEGUROS · 2023", "AUSTRALIA / INSURANCE · 2023"],
      title: ["Suncorp: resposta a eventos catastróficos","Suncorp: catastrophe response"],
      copy: ["A parceria da Suncorp com a Arturo e a ICEYE acelerou o suporte ao cliente em pelo menos uma semana, combinando dados de satélite e inteligência por propriedade para agir mais rápido após eventos catastróficos.", "Suncorp's partnership with Arturo and ICEYE accelerated customer support by at least one week, combining satellite data and property intelligence to act faster after catastrophic events."],
      image: IMG.floodHealth,
      stats: [st("Suncorp / Arturo", "Suncorp / Arturo", "parceria", "partnership"), st("+1 semana", "+1 week", "mais rápido", "faster"), st("Austrália", "Australia", "cobertura", "coverage")],
    },
    {
      slug: "la-fire-2026", n: "12", src: "https://www.iceye.com/government/solutions/los-angeles-fire-briefing-2026",
      eyebrow: ["LOS ANGELES / EUA · AGO 2026", "LOS ANGELES / USA · AUG 2026"],
      title: ["Los Angeles: avaliação de áreas queimadas","Los Angeles: burned-area assessment"],
      copy: ["Os incêndios de Palisades e Eaton consumiram bairros inteiros da região de Los Angeles. A ICEYE usou observação por satélite para mapear a extensão das áreas queimadas e apoiar a avaliação de danos em escala urbana.", "The Palisades and Eaton fires consumed entire neighborhoods across the Los Angeles area. ICEYE used satellite observation to map the extent of the burned areas and support damage assessment at urban scale."],
      image: IMG.wildfireHealth,
      stats: [st("LOS ANGELES / EUA", "LOS ANGELES / USA", "regi\u00e3o", "region"), st("Incêndios Palisades e Eaton", "Palisades & Eaton fires", "evento", "event"), st("AGO 2026", "AUG 2026", "per\u00edodo", "period")],
    },
    {
      slug: "halong-alaska-2026", n: "13", src: "https://www.iceye.com/solutions-government-alaska-flood-briefing-2025",
      eyebrow: ["ALASCA / EUA · MAR 2026", "ALASKA / USA · MAR 2026"],
      title: ["Alasca: inundações associadas ao tufão Halong","Alaska: flooding associated with Typhoon Halong"],
      copy: ["Os remanescentes do Tufão Halong provocaram inundações em comunidades costeiras do oeste do Alasca. A ICEYE mapeou a extensão da água em uma região remota, onde a observação de campo é difícil e o céu, frequentemente encoberto.", "The remnants of Typhoon Halong caused flooding in coastal communities of western Alaska. ICEYE mapped the water's extent across a remote region, where field observation is hard and skies are often overcast."],
      image: ICEYE.redriver,
      stats: [st("ALASCA / EUA", "ALASKA / USA", "regi\u00e3o", "region"), st("Restos do Tufão Halong", "Typhoon Halong remnants", "evento", "event"), st("MAR 2026", "MAR 2026", "per\u00edodo", "period")],
    },
    {
      slug: "new-zealand-2026", n: "14", src: "https://www.iceye.com/government/solutions/new-zealand-flood-briefing-2026",
      eyebrow: ["NOVA ZELÂNDIA · JAN 2026", "NEW ZEALAND · JAN 2026"],
      title: ["Nova Zelândia: monitoramento de inundações","New Zealand: flood monitoring"],
      copy: ["Tempestades de verão provocaram inundações em várias regiões da Nova Zelândia. A ICEYE acompanhou a extensão da água para apoiar autoridades e seguradoras em um território insular de relevo acidentado.", "Summer storms caused flooding across several regions of New Zealand. ICEYE tracked the water's extent to support authorities and insurers in an island territory of rugged terrain."],
      image: IMG.floodHealth,
      stats: [st("NOVA ZELÂNDIA", "NEW ZEALAND", "regi\u00e3o", "region"), st("Enchentes em Aotearoa", "Aotearoa flooding", "evento", "event"), st("JAN 2026", "JAN 2026", "per\u00edodo", "period")],
    },
    {
      slug: "spain-portugal-2026", n: "15", src: "https://www.iceye.com/solutions/spain-and-portugal-flood-briefing-january-february-2026",
      eyebrow: ["ESPANHA + PORTUGAL · JAN 2026", "SPAIN + PORTUGAL · JAN 2026"],
      title: ["Espanha e Portugal: inundações","Spain and Portugal: flooding"],
      copy: ["Chuvas fortes no início de 2026 provocaram inundações na Espanha e em Portugal. A leitura SAR da ICEYE cobriu áreas dos dois países em uma única base consistente, útil para dimensionar exposição além das fronteiras.", "Heavy rains in early 2026 caused flooding in Spain and Portugal. ICEYE's SAR reading covered areas of both countries on a single consistent base, useful for sizing exposure across borders."],
      image: IMG.forecast,
      stats: [st("ESPANHA + PORTUGAL", "SPAIN + PORTUGAL", "regi\u00e3o", "region"), st("Enchentes ibéricas", "Iberian flooding", "evento", "event"), st("JAN 2026", "JAN 2026", "per\u00edodo", "period")],
    },
    {
      slug: "pacific-northwest-2026", n: "16", src: "https://www.iceye.com/government/solutions/pacific-northwest-flood-briefing-2026",
      eyebrow: ["PACIFIC NORTHWEST / EUA · DEZ 2025", "PACIFIC NORTHWEST / USA · DEC 2025"],
      title: ["Noroeste dos EUA: inundações por rios atmosféricos","US Northwest: atmospheric river flooding"],
      copy: ["Rios atmosféricos despejaram grande volume de chuva sobre o noroeste dos Estados Unidos no fim de 2025, elevando rios e inundando vales. A ICEYE mapeou a extensão da inundação mesmo sob tempo fechado.", "Atmospheric rivers dumped heavy rainfall over the US Pacific Northwest in late 2025, raising rivers and flooding valleys. ICEYE mapped the flood extent even under heavy weather."],
      image: IMG.response,
      stats: [st("PACIFIC NORTHWEST / EUA", "PACIFIC NORTHWEST / USA", "regi\u00e3o", "region"), st("Enchentes de inverno", "Winter flooding", "evento", "event"), st("DEZ 2025", "DEC 2025", "per\u00edodo", "period")],
    },
    {
      slug: "poza-rica-mexico-2025", n: "17", src: "https://www.iceye.com/solutions/poza-rica-flood-briefing-mexico-2025",
      eyebrow: ["POZA RICA / MÉXICO · OUT 2025", "POZA RICA / MEXICO · OCT 2025"],
      title: ["México: inundação em Poza Rica","Mexico: flooding in Poza Rica"],
      copy: ["O transbordamento do rio Cazones inundou Poza Rica, no estado de Veracruz, no México. A ICEYE dimensionou a extensão e a profundidade da água na área urbana para apoiar a resposta.", "The overflow of the Cazones River flooded Poza Rica, in Mexico's Veracruz state. ICEYE sized the water's extent and depth across the urban area to support the response."],
      image: IMG.sar,
      stats: [st("POZA RICA / MÉXICO", "POZA RICA / MEXICO", "regi\u00e3o", "region"), st("Enchente em Poza Rica", "Poza Rica flooding", "evento", "event"), st("OUT 2025", "OCT 2025", "per\u00edodo", "period")],
    },
    {
      slug: "texas-hill-country-2025", n: "18", src: "https://www.iceye.com/government/solutions/texas-hill-country-flood-briefing-2025",
      eyebrow: ["TEXAS / EUA · JUL 2025", "TEXAS / USA · JUL 2025"],
      title: ["Texas: inundação do rio Guadalupe","Texas: Guadalupe River flooding"],
      copy: ["Uma enchente repentina elevou o rio Guadalupe no Hill Country do Texas em questão de minutos, com impacto severo em comunidades ribeirinhas. A ICEYE mapeou a extensão da inundação para apoiar busca, resgate e avaliação.", "A flash flood raised the Guadalupe River in the Texas Hill Country within minutes, with severe impact on riverside communities. ICEYE mapped the flood extent to support search, rescue and assessment."],
      image: IMG.hero,
      stats: [st("TEXAS / EUA", "TEXAS / USA", "regi\u00e3o", "region"), st("Enchente no Hill Country", "Hill Country flooding", "evento", "event"), st("JUL 2025", "JUL 2025", "per\u00edodo", "period")],
    },
    {
      slug: "cyclone-alfred-2025", n: "19", src: "https://www.iceye.com/ex-tropical-cyclone-alfred-flood-briefing",
      eyebrow: ["QUEENSLAND / AUSTRÁLIA · MAR 2025", "QUEENSLAND / AUSTRALIA · MAR 2025"],
      title: ["Austrália: impactos do ciclone Alfred","Australia: Cyclone Alfred impacts"],
      copy: ["O ex-Ciclone Tropical Alfred trouxe chuva e inundação ao sudeste de Queensland e ao norte de Nova Gales do Sul. A ICEYE acompanhou a extensão da água no corredor afetado, apoiando autoridades e operadores de infraestrutura.", "Ex-Tropical Cyclone Alfred brought rain and flooding to southeast Queensland and northern New South Wales. ICEYE tracked the water's extent along the affected corridor, supporting authorities and infrastructure operators."],
      image: ICEYE.washington,
      stats: [st("QUEENSLAND / AUSTRÁLIA", "QUEENSLAND / AUSTRALIA", "regi\u00e3o", "region"), st("Ex-Ciclone Alfred", "Ex-Cyclone Alfred", "evento", "event"), st("MAR 2025", "MAR 2025", "per\u00edodo", "period")],
    },
    {
      slug: "dana-storm-2024", n: "20", src: "https://www.iceye.com/lp/dana-storm-flood-briefing",
      eyebrow: ["VALÊNCIA / ESPANHA · NOV 2024", "VALENCIA / SPAIN · NOV 2024"],
      title: ["Espanha: inundações associadas à DANA","Spain: DANA-related flooding"],
      copy: ["A tempestade DANA provocou enchentes-relâmpago catastróficas na região de Valência, na Espanha, em um dos piores desastres do país em décadas. A ICEYE mapeou rapidamente a extensão da água para orientar resposta e avaliação de danos.", "The DANA storm triggered catastrophic flash floods in Spain's Valencia region, one of the country's worst disasters in decades. ICEYE rapidly mapped the water's extent to guide response and damage assessment."],
      image: ICEYE.redriver,
      stats: [st("VALÊNCIA / ESPANHA", "VALENCIA / SPAIN", "regi\u00e3o", "region"), st("Tempestade DANA", "DANA storm", "evento", "event"), st("NOV 2024", "NOV 2024", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-milton-2024", n: "21", src: "https://www.iceye.com/lp/hurricane-milton-usa-flood-briefing",
      eyebrow: ["FLÓRIDA / EUA · OUT 2024", "FLORIDA / USA · OCT 2024"],
      title: ["Flórida: impactos do furacão Milton","Florida: Hurricane Milton impacts"],
      copy: ["O Furacão Milton atingiu a Flórida duas semanas depois de Helene, com inundação em Tampa, Cape Coral e no condado de Hillsborough. A ICEYE mapeou a extensão e a profundidade da água enquanto os equipes de resposta ainda estavam mobilizadas.", "Hurricane Milton struck Florida two weeks after Helene, with flooding in Tampa, Cape Coral and Hillsborough County. ICEYE mapped the water's extent and depth while response resources were still stretched."],
      image: ICEYE.florida,
      stats: [st("FLÓRIDA / EUA", "FLORIDA / USA", "regi\u00e3o", "region"), st("Furacão Milton", "Hurricane Milton", "evento", "event"), st("OUT 2024", "OCT 2024", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-helene-2024", n: "22", src: "https://www.iceye.com/lp/hurricane-helene-usa-flood-briefing",
      eyebrow: ["SUDESTE DOS EUA · SET 2024", "SOUTHEAST USA · SEP 2024"],
      title: ["EUA: impactos do furacão Helene","USA: Hurricane Helene impacts"],
      copy: ["O Furacão Helene provocou inundações devastadoras do Golfo até os Apalaches, atingindo com força o oeste da Carolina do Norte e a região de Asheville. A ICEYE mapeou a extensão da água em um terreno montanhoso de difícil acesso.", "Hurricane Helene caused devastating flooding from the Gulf to the Appalachians, hitting western North Carolina and the Asheville area hard. ICEYE mapped the water's extent across hard-to-reach mountainous terrain."],
      image: IMG.floodHealth,
      stats: [st("SUDESTE DOS EUA", "SOUTHEAST USA", "regi\u00e3o", "region"), st("Furacão Helene", "Hurricane Helene", "evento", "event"), st("SET 2024", "SEP 2024", "per\u00edodo", "period")],
    },
    {
      slug: "storm-boris-2024", n: "23", src: "https://www.iceye.com/lp/storm-boris-flood-briefing",
      eyebrow: ["EUROPA CENTRAL · SET 2024", "CENTRAL EUROPE · SEP 2024"],
      title: ["Europa Central: tempestade Boris","Central Europe: Storm Boris"],
      copy: ["A tempestade Boris despejou chuva recorde sobre Áustria, Chéquia, Polônia e Romênia, elevando rios como o Danúbio e o Oder. A ICEYE acompanhou a extensão da inundação em vários países a partir de uma base comum.", "Storm Boris dumped record rainfall over Austria, Czechia, Poland and Romania, raising rivers such as the Danube and the Oder. ICEYE tracked the flood extent across several countries from a common base."],
      image: IMG.forecast,
      stats: [st("EUROPA CENTRAL", "CENTRAL EUROPE", "regi\u00e3o", "region"), st("Tempestade Boris", "Storm Boris", "evento", "event"), st("SET 2024", "SEP 2024", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-debby-2024", n: "24", src: "https://www.iceye.com/lp/hurricane-debby-usa-flood-briefing",
      eyebrow: ["SUDESTE DOS EUA · AGO 2024", "SOUTHEAST USA · AUG 2024"],
      title: ["EUA: inundações associadas ao furacão Debby","USA: Hurricane Debby flooding"],
      copy: ["O Furacão Debby trouxe chuva prolongada e inundação à Flórida, Geórgia e às Carolinas. A ICEYE mapeou a extensão da água ao longo do corredor da tempestade para apoiar resposta e seguros.", "Hurricane Debby brought prolonged rain and flooding to Florida, Georgia and the Carolinas. ICEYE mapped the water's extent along the storm corridor to support response and insurance."],
      image: IMG.response,
      stats: [st("SUDESTE DOS EUA", "SOUTHEAST USA", "regi\u00e3o", "region"), st("Furacão Debby", "Hurricane Debby", "evento", "event"), st("AGO 2024", "AUG 2024", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-beryl-2024", n: "25", src: "https://www.iceye.com/lp/hurricane-beryl-usa-flood-briefing",
      eyebrow: ["TEXAS / EUA · JUL 2024", "TEXAS / USA · JUL 2024"],
      title: ["Texas: impactos do furacão Beryl","Texas: Hurricane Beryl impacts"],
      copy: ["Depois de atravessar o Caribe, o Furacão Beryl atingiu a costa do Texas, com inundação na região de Houston. A ICEYE mapeou a extensão da água na área metropolitana afetada.", "After crossing the Caribbean, Hurricane Beryl made landfall on the Texas coast, with flooding in the Houston area. ICEYE mapped the water's extent across the affected metro region."],
      image: IMG.sar,
      stats: [st("TEXAS / EUA", "TEXAS / USA", "regi\u00e3o", "region"), st("Furacão Beryl", "Hurricane Beryl", "evento", "event"), st("JUL 2024", "JUL 2024", "per\u00edodo", "period")],
    },
    {
      slug: "midwest-usa-2024", n: "26", src: "https://www.iceye.com/lp/midwest-usa-flood-briefing",
      eyebrow: ["MIDWEST / EUA · JUL 2024", "MIDWEST / USA · JUL 2024"],
      title: ["Meio-Oeste dos EUA: inundações fluviais","US Midwest: river flooding"],
      copy: ["Chuvas intensas elevaram rios no norte do Meio-Oeste dos Estados Unidos, com inundação em Iowa, Minnesota e Dakota do Sul. A ICEYE mapeou a extensão da água em áreas agrícolas e urbanas.", "Heavy rains raised rivers in the northern US Midwest, with flooding in Iowa, Minnesota and South Dakota. ICEYE mapped the water's extent across farmland and towns."],
      image: IMG.hero,
      stats: [st("MIDWEST / EUA", "MIDWEST / USA", "regi\u00e3o", "region"), st("Enchentes no Meio-Oeste", "Midwest flooding", "evento", "event"), st("JUL 2024", "JUL 2024", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-idalia-2023", n: "27", src: "https://www.iceye.com/lp/hurricane-idalia-flood-briefing",
      eyebrow: ["SUDESTE DOS EUA · SET 2023", "SOUTHEAST USA · SEP 2023"],
      title: ["EUA: inundações associadas ao furacão Idalia","USA: Hurricane Idalia flooding"],
      copy: ["O Furacão Idalia atingiu a costa do Big Bend da Flórida e avançou pela Geórgia e Carolinas, com inundação costeira e fluvial. A ICEYE mapeou a extensão da água no corredor do evento.", "Hurricane Idalia hit Florida's Big Bend coast and moved through Georgia and the Carolinas, with coastal and river flooding. ICEYE mapped the water's extent along the event corridor."],
      image: ICEYE.washington,
      stats: [st("SUDESTE DOS EUA", "SOUTHEAST USA", "regi\u00e3o", "region"), st("Furacão Idalia", "Hurricane Idalia", "evento", "event"), st("SET 2023", "SEP 2023", "per\u00edodo", "period")],
    },
    {
      slug: "northeast-usa-2023", n: "28", src: "https://www.iceye.com/lp/northeast-us-flood-briefing",
      eyebrow: ["NORDESTE DOS EUA · JUL 2023", "NORTHEAST USA · JUL 2023"],
      title: ["Vermont: inundações de verão","Vermont: summer flooding"],
      copy: ["Chuvas extremas provocaram inundações severas no nordeste dos Estados Unidos, com forte impacto em Vermont. A ICEYE mapeou a extensão da água em vales e centros urbanos.", "Extreme rainfall caused severe flooding in the US Northeast, hitting Vermont hard. ICEYE mapped the water's extent across valleys and town centers."],
      image: ICEYE.redriver,
      stats: [st("NORDESTE DOS EUA", "NORTHEAST USA", "regi\u00e3o", "region"), st("Enchentes no Nordeste", "Northeast flooding", "evento", "event"), st("JUL 2023", "JUL 2023", "per\u00edodo", "period")],
    },
    {
      slug: "california-ar-2023", n: "29", src: "https://www.iceye.com/lp/atmospheric-river-california-flood-briefing",
      eyebrow: ["CALIFÓRNIA / EUA · MAR 2023", "CALIFORNIA / USA · MAR 2023"],
      title: ["Califórnia: inundações por rios atmosféricos","California: atmospheric river flooding"],
      copy: ["Uma série de rios atmosféricos despejou chuva e neve sobre a Califórnia no início de 2023, rompendo diques e inundando o Vale Central. A ICEYE mapeou a extensão da água em áreas agrícolas e urbanas.", "A series of atmospheric rivers dumped rain and snow over California in early 2023, breaching levees and flooding the Central Valley. ICEYE mapped the water's extent across farmland and towns."],
      image: ICEYE.florida,
      stats: [st("CALIFÓRNIA / EUA", "CALIFORNIA / USA", "regi\u00e3o", "region"), st("Rios atmosféricos", "Atmospheric rivers", "evento", "event"), st("MAR 2023", "MAR 2023", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-ian-2022", n: "30", src: "https://www.iceye.com/lp/hurricane-ian-florida-flood-briefing",
      eyebrow: ["FLÓRIDA / EUA · SET 2022", "FLORIDA / USA · SEP 2022"],
      title: ["Flórida: impactos do furacão Ian","Florida: Hurricane Ian impacts"],
      copy: ["O Furacão Ian atingiu o sudoeste da Flórida como um dos furacões mais destrutivos da história recente dos Estados Unidos, com inundação severa em Fort Myers e Cape Coral. A ICEYE mapeou a extensão e a profundidade da água logo após a passagem.", "Hurricane Ian struck southwest Florida as one of the most destructive hurricanes in recent US history, with severe flooding in Fort Myers and Cape Coral. ICEYE mapped the water's extent and depth soon after landfall."],
      image: IMG.floodHealth,
      stats: [st("FLÓRIDA / EUA", "FLORIDA / USA", "regi\u00e3o", "region"), st("Furacão Ian", "Hurricane Ian", "evento", "event"), st("SET 2022", "SEP 2022", "per\u00edodo", "period")],
    },
    {
      slug: "hurricane-fiona-2022", n: "31", src: "https://www.iceye.com/lp/-hurricane-fiona-puerto-rico-flood-briefing",
      eyebrow: ["PORTO RICO · SET 2022", "PUERTO RICO · SEP 2022"],
      title: ["Porto Rico: impactos do furacão Fiona","Puerto Rico: Hurricane Fiona impacts"],
      copy: ["O Furacão Fiona provocou inundações generalizadas em Porto Rico e derrubou a rede elétrica da ilha. A ICEYE mapeou a extensão da água em um território onde a observação de campo ficou comprometida.", "Hurricane Fiona caused widespread flooding across Puerto Rico and knocked out the island's power grid. ICEYE mapped the water's extent in a territory where field observation was compromised."],
      image: IMG.forecast,
      stats: [st("PORTO RICO", "PUERTO RICO", "regi\u00e3o", "region"), st("Furacão Fiona", "Hurricane Fiona", "evento", "event"), st("SET 2022", "SEP 2022", "per\u00edodo", "period")],
    },
    {
      slug: "kentucky-2022", n: "32", src: "https://www.iceye.com/lp/kentucky-usa-flood-briefing",
      eyebrow: ["KENTUCKY / EUA · AGO 2022", "KENTUCKY / USA · AUG 2022"],
      title: ["Kentucky: inundações repentinas","Kentucky: flash flooding"],
      copy: ["Chuvas torrenciais provocaram enchentes-relâmpago devastadoras no leste do Kentucky, nos vales dos Apalaches. A ICEYE mapeou a extensão da água em um relevo estreito e de difícil acesso.", "Torrential rain caused devastating flash floods in eastern Kentucky's Appalachian valleys. ICEYE mapped the water's extent across narrow, hard-to-reach terrain."],
      image: IMG.response,
      stats: [st("KENTUCKY / EUA", "KENTUCKY / USA", "regi\u00e3o", "region"), st("Enchente-relâmpago", "Flash flooding", "evento", "event"), st("AGO 2022", "AUG 2022", "per\u00edodo", "period")],
    },
    {
      slug: "nsw-2022", n: "33", src: "https://www.iceye.com/lp/new-south-wales-australia-flood-briefing",
      eyebrow: ["NOVA GALES DO SUL / AUSTRÁLIA · JUL 2022", "NEW SOUTH WALES / AUSTRALIA · JUL 2022"],
      title: ["Sydney: inundações recorrentes","Sydney: recurring flooding"],
      copy: ["Chuvas recordes provocaram novas inundações na região de Sydney e em Nova Gales do Sul, poucos meses depois de eventos anteriores. A ICEYE mapeou a extensão da água nas bacias afetadas.", "Record rainfall caused fresh flooding around Sydney and across New South Wales, months after earlier events. ICEYE mapped the water's extent in the affected basins."],
      image: IMG.sar,
      stats: [st("NOVA GALES DO SUL / AUSTRÁLIA", "NEW SOUTH WALES / AUSTRALIA", "regi\u00e3o", "region"), st("Enchentes em NSW", "NSW flooding", "evento", "event"), st("JUL 2022", "JUL 2022", "per\u00edodo", "period")],
    },
    {
      slug: "queensland-nsw-2022", n: "34", src: "https://www.iceye.com/lp/queensland-new-south-wales-australia-flood-briefing",
      eyebrow: ["QUEENSLAND + NSW / AUSTRÁLIA · MAR 2022", "QUEENSLAND + NSW / AUSTRALIA · MAR 2022"],
      title: ["Queensland e Nova Gales do Sul: inundações","Queensland and New South Wales: flooding"],
      copy: ["Um sistema de chuvas persistentes provocou inundações históricas em Queensland e Nova Gales do Sul, de Brisbane a Lismore. A ICEYE mapeou a extensão da água no corredor costeiro.", "A persistent rain system caused historic flooding across Queensland and New South Wales, from Brisbane to Lismore. ICEYE mapped the water's extent along the coastal corridor."],
      image: IMG.hero,
      stats: [st("QUEENSLAND + NSW / AUSTRÁLIA", "QUEENSLAND + NSW / AUSTRALIA", "regi\u00e3o", "region"), st("Enchentes do leste", "Eastern floods", "evento", "event"), st("MAR 2022", "MAR 2022", "per\u00edodo", "period")],
    },
    {
      slug: "storm-franklin-2022", n: "35", src: "https://www.iceye.com/lp/uk-storm-franklin-flood-briefing",
      eyebrow: ["REINO UNIDO · MAR 2022", "UNITED KINGDOM · MAR 2022"],
      title: ["Reino Unido: tempestade Franklin","United Kingdom: Storm Franklin"],
      copy: ["A tempestade Franklin chegou logo após Dudley e Eunice, elevando rios e inundando cidades da Inglaterra e do País de Gales. A ICEYE mapeou a extensão da água no fim de uma sequência intensa.", "Storm Franklin arrived right after Dudley and Eunice, raising rivers and flooding towns across England and Wales. ICEYE mapped the water's extent at the end of an intense run."],
      image: ICEYE.washington,
      stats: [st("REINO UNIDO", "UNITED KINGDOM", "regi\u00e3o", "region"), st("Tempestade Franklin", "Storm Franklin", "evento", "event"), st("MAR 2022", "MAR 2022", "per\u00edodo", "period")],
    },
    {
      slug: "spain-france-2021", n: "36", src: "https://www.iceye.com/lp/northern-spain-france-flood-briefing",
      eyebrow: ["ESPANHA + FRANÇA · DEZ 2021", "SPAIN + FRANCE · DEC 2021"],
      title: ["Espanha e França: inundações transfronteiriças","Spain and France: cross-border flooding"],
      copy: ["Chuvas de fim de ano provocaram inundações no norte da Espanha e no sul da França. A ICEYE mapeou a extensão da água dos dois lados da fronteira em uma base única.", "Year-end rains caused flooding in northern Spain and southern France. ICEYE mapped the water's extent on both sides of the border on a single base."],
      image: ICEYE.redriver,
      stats: [st("ESPANHA + FRANÇA", "SPAIN + FRANCE", "regi\u00e3o", "region"), st("Enchentes do norte", "Northern flooding", "evento", "event"), st("DEZ 2021", "DEC 2021", "per\u00edodo", "period")],
    },
    {
      slug: "us-canada-2021", n: "37", src: "https://www.iceye.com/lp/us-canada-border-flood-briefing",
      eyebrow: ["BC / CANADÁ + EUA · NOV 2021", "BC / CANADA + USA · NOV 2021"],
      title: ["Canadá e EUA: inundações por rio atmosférico","Canada and USA: atmospheric river flooding"],
      copy: ["Um rio atmosférico provocou inundações catastróficas na Colúmbia Britânica e no norte do estado de Washington, isolando comunidades. A ICEYE mapeou a extensão da água no corredor transfronteiriço.", "An atmospheric river caused catastrophic flooding in British Columbia and northern Washington State, cutting off communities. ICEYE mapped the water's extent across the cross-border corridor."],
      image: ICEYE.florida,
      stats: [st("BC / CANADÁ + EUA", "BC / CANADA + USA", "regi\u00e3o", "region"), st("Enchentes na fronteira", "Border flooding", "evento", "event"), st("NOV 2021", "NOV 2021", "per\u00edodo", "period")],
    },
    {
      slug: "thailand-dianmu-2021", n: "38", src: "https://www.iceye.com/lp/thailand-dianmu-flood-briefing",
      eyebrow: ["TAILÂNDIA · SET 2021", "THAILAND · SEP 2021"],
      title: ["Tailândia: impactos da tempestade Dianmu","Thailand: Tropical Storm Dianmu impacts"],
      copy: ["A tempestade tropical Dianmu provocou inundações em dezenas de províncias da Tailândia. A ICEYE mapeou a extensão da água em planícies agrícolas e áreas urbanas.", "Tropical storm Dianmu caused flooding across dozens of Thai provinces. ICEYE mapped the water's extent over agricultural plains and urban areas."],
      image: IMG.floodHealth,
      stats: [st("TAILÂNDIA", "THAILAND", "regi\u00e3o", "region"), st("Tempestade Dianmu", "Storm Dianmu", "evento", "event"), st("SET 2021", "SEP 2021", "per\u00edodo", "period")],
    },
    {
      slug: "gard-france-2021", n: "39", src: "https://www.iceye.com/lp/gard-flood-briefing",
      eyebrow: ["GARD / FRANÇA · SET 2021", "GARD / FRANCE · SEP 2021"],
      title: ["França: inundações no departamento de Gard","France: flooding in Gard"],
      copy: ["Um episódio de chuva mediterrânea intensa provocou enchentes-relâmpago no departamento do Gard, no sul da França. A ICEYE mapeou a extensão da água nos vales afetados.", "An intense Mediterranean rain episode caused flash floods in the Gard department of southern France. ICEYE mapped the water's extent across the affected valleys."],
      image: IMG.forecast,
      stats: [st("GARD / FRANÇA", "GARD / FRANCE", "regi\u00e3o", "region"), st("Enchente no Gard", "Gard flooding", "evento", "event"), st("SET 2021", "SEP 2021", "per\u00edodo", "period")],
    },
    {
      slug: "ida-nj-pa-2021", n: "40", src: "https://www.iceye.com/lp/ida-nj-pa-flood-briefing",
      eyebrow: ["NJ + PA / EUA · SET 2021", "NJ + PA / USA · SEP 2021"],
      title: ["Nordeste dos EUA: impactos do furacão Ida","Northeastern USA: Hurricane Ida impacts"],
      copy: ["Os remanescentes do Furacão Ida despejaram chuva recorde sobre Nova Jersey e Pensilvânia, com enchentes-relâmpago mortais na região metropolitana de Nova York. A ICEYE mapeou a extensão da água em áreas densamente urbanizadas.", "The remnants of Hurricane Ida dumped record rain over New Jersey and Pennsylvania, with deadly flash floods in the New York metro area. ICEYE mapped the water's extent across densely urban areas."],
      image: IMG.response,
      stats: [st("NJ + PA / EUA", "NJ + PA / USA", "regi\u00e3o", "region"), st("Restos do Furacão Ida", "Hurricane Ida remnants", "evento", "event"), st("SET 2021", "SEP 2021", "per\u00edodo", "period")],
    },
    {
      slug: "ida-louisiana-2021", n: "41", src: "https://www.iceye.com/lp/ida-louisiana-flood-briefing",
      eyebrow: ["LOUISIANA / EUA · AGO 2021", "LOUISIANA / USA · AUG 2021"],
      title: ["Louisiana: impactos do furacão Ida","Louisiana: Hurricane Ida impacts"],
      copy: ["O Furacão Ida atingiu a Louisiana como uma tempestade de categoria 4, com inundação e destruição no sudeste do estado. A ICEYE mapeou a extensão da água logo após a passagem.", "Hurricane Ida struck Louisiana as a Category 4 storm, with flooding and destruction across the state's southeast. ICEYE mapped the water's extent soon after landfall."],
      image: IMG.sar,
      stats: [st("LOUISIANA / EUA", "LOUISIANA / USA", "regi\u00e3o", "region"), st("Furacão Ida", "Hurricane Ida", "evento", "event"), st("AGO 2021", "AUG 2021", "per\u00edodo", "period")],
    },
    {
      slug: "kyushu-2021", n: "42", src: "https://www.iceye.com/lp/kyushu-flood-briefing",
      eyebrow: ["KYUSHU / JAPÃO · AGO 2021", "KYUSHU / JAPAN · AUG 2021"],
      title: ["Japão: inundações em Kyushu","Japan: flooding in Kyushu"],
      copy: ["Chuvas sazonais intensas provocaram inundações e deslizamentos no sul do Japão, na ilha de Kyushu. A ICEYE mapeou a extensão da água apesar da cobertura densa de nuvens.", "Intense seasonal rains caused flooding and landslides in southern Japan, on the island of Kyushu. ICEYE mapped the water's extent despite dense cloud cover."],
      image: IMG.hero,
      stats: [st("KYUSHU / JAPÃO", "KYUSHU / JAPAN", "regi\u00e3o", "region"), st("Enchentes em Kyushu", "Kyushu flooding", "evento", "event"), st("AGO 2021", "AUG 2021", "per\u00edodo", "period")],
    },
    {
      slug: "maharashtra-2021", n: "43", src: "https://www.iceye.com/lp/maharashtra-flood-briefing",
      eyebrow: ["MAHARASHTRA / ÍNDIA · JUL 2021", "MAHARASHTRA / INDIA · JUL 2021"],
      title: ["Índia: inundações em Maharashtra","India: flooding in Maharashtra"],
      copy: ["Chuvas de monção provocaram inundações e deslizamentos no estado de Maharashtra, na costa oeste da Índia. A ICEYE mapeou a extensão da água em áreas rurais e urbanas.", "Monsoon rains caused flooding and landslides in Maharashtra state, on India's west coast. ICEYE mapped the water's extent across rural and urban areas."],
      image: ICEYE.washington,
      stats: [st("MAHARASHTRA / ÍNDIA", "MAHARASHTRA / INDIA", "regi\u00e3o", "region"), st("Enchentes das monções", "Monsoon flooding", "evento", "event"), st("JUL 2021", "JUL 2021", "per\u00edodo", "period")],
    },
    {
      slug: "western-europe-2021", n: "44", src: "https://www.iceye.com/lp/europe-flood-briefing",
      eyebrow: ["EUROPA OCIDENTAL · JUL 2021", "WESTERN EUROPE · JUL 2021"],
      title: ["Europa Ocidental: inundações de 2021","Western Europe: 2021 flooding"],
      copy: ["Chuvas extremas provocaram enchentes catastróficas na Alemanha, Bélgica e países vizinhos, com forte impacto no vale do rio Ahr. A ICEYE mapeou a extensão da água em um dos piores desastres da Europa recente.", "Extreme rainfall caused catastrophic floods in Germany, Belgium and neighboring countries, hitting the Ahr valley especially hard. ICEYE mapped the water's extent in one of recent Europe's worst disasters."],
      image: ICEYE.redriver,
      stats: [st("EUROPA OCIDENTAL", "WESTERN EUROPE", "regi\u00e3o", "region"), st("Enchentes históricas", "Historic floods", "evento", "event"), st("JUL 2021", "JUL 2021", "per\u00edodo", "period")],
    },
    {
      slug: "gippsland-2021", n: "45", src: "https://www.iceye.com/lp/gippsland-flood-briefing",
      eyebrow: ["GIPPSLAND / AUSTRÁLIA · JUN 2021", "GIPPSLAND / AUSTRALIA · JUN 2021"],
      title: ["Austrália: inundações em Gippsland","Australia: flooding in Gippsland"],
      copy: ["Uma tempestade intensa provocou inundações na região de Gippsland, no estado de Victoria, Austrália. A ICEYE mapeou a extensão da água em áreas rurais afetadas.", "A severe storm caused flooding in the Gippsland region of Victoria, Australia. ICEYE mapped the water's extent across affected rural areas."],
      image: ICEYE.florida,
      stats: [st("GIPPSLAND / AUSTRÁLIA", "GIPPSLAND / AUSTRALIA", "regi\u00e3o", "region"), st("Enchente em Gippsland", "Gippsland flooding", "evento", "event"), st("JUN 2021", "JUN 2021", "per\u00edodo", "period")],
    },
    {
      slug: "canterbury-nz-2021", n: "46", src: "https://www.iceye.com/lp/canterbury-nz-flood-briefing",
      eyebrow: ["CANTERBURY / NOVA ZELÂNDIA · JUN 2021", "CANTERBURY / NEW ZEALAND · JUN 2021"],
      title: ["Nova Zelândia: inundações em Canterbury","New Zealand: flooding in Canterbury"],
      copy: ["Chuvas intensas elevaram rios na região de Canterbury, na Ilha Sul da Nova Zelândia, inundando áreas agrícolas. A ICEYE mapeou a extensão da água nas planícies afetadas.", "Heavy rains raised rivers in the Canterbury region of New Zealand's South Island, flooding farmland. ICEYE mapped the water's extent across the affected plains."],
      image: IMG.floodHealth,
      stats: [st("CANTERBURY / NOVA ZELÂNDIA", "CANTERBURY / NEW ZEALAND", "regi\u00e3o", "region"), st("Enchente em Canterbury", "Canterbury flooding", "evento", "event"), st("JUN 2021", "JUN 2021", "per\u00edodo", "period")],
    },
    {
      slug: "louisiana-2021", n: "47", src: "https://www.iceye.com/lp/louisiana-flood-briefing",
      eyebrow: ["LOUISIANA / EUA · MAI 2021", "LOUISIANA / USA · MAY 2021"],
      title: ["Louisiana: inundações em Lake Charles","Louisiana: flooding in Lake Charles"],
      copy: ["Chuvas torrenciais provocaram enchentes-relâmpago em Lake Charles e East Baton Rouge, na Louisiana. A ICEYE mapeou a extensão da água em cidades já marcadas por eventos recentes.", "Torrential rain caused flash floods in Lake Charles and East Baton Rouge, Louisiana. ICEYE mapped the water's extent in cities already marked by recent events."],
      image: IMG.forecast,
      stats: [st("LOUISIANA / EUA", "LOUISIANA / USA", "regi\u00e3o", "region"), st("Enchente-relâmpago", "Flash flooding", "evento", "event"), st("MAI 2021", "MAY 2021", "per\u00edodo", "period")],
    },
    {
      slug: "michigan-2021", n: "48", src: "https://www.iceye.com/lp/michigan-flood-briefing",
      eyebrow: ["MICHIGAN / EUA · MAI 2021", "MICHIGAN / USA · MAY 2021"],
      title: ["Michigan: inundação após ruptura de barragem","Michigan: flooding after dam failure"],
      copy: ["O rompimento das barragens de Edenville e Sanford inundou o condado de Midland, no Michigan, forçando milhares a evacuar. A ICEYE mapeou a extensão da água a jusante das estruturas rompidas.", "The failure of the Edenville and Sanford dams flooded Midland County, Michigan, forcing thousands to evacuate. ICEYE mapped the water's extent downstream of the breached structures."],
      image: IMG.response,
      stats: [st("MICHIGAN / EUA", "MICHIGAN / USA", "regi\u00e3o", "region"), st("Rompimento de barragem", "Dam breach", "evento", "event"), st("MAI 2021", "MAY 2021", "per\u00edodo", "period")],
    },
    {
      slug: "philippines-surigae-2021", n: "49", src: "https://www.iceye.com/lp/philippines-surigae-flood-briefing",
      eyebrow: ["ILHAS SAMAR / FILIPINAS · ABR 2021", "SAMAR ISLANDS / PHILIPPINES · APR 2021"],
      title: ["Filipinas: impactos do tufão Surigae","Philippines: Typhoon Surigae impacts"],
      copy: ["O supertufão Surigae passou perto das Filipinas, trazendo chuva e inundação às Ilhas Samar. A ICEYE mapeou a extensão da água em um arquipélago de difícil cobertura óptica.", "Supertyphoon Surigae passed near the Philippines, bringing rain and flooding to the Samar Islands. ICEYE mapped the water's extent across an archipelago hard to cover optically."],
      image: IMG.sar,
      stats: [st("ILHAS SAMAR / FILIPINAS", "SAMAR ISLANDS / PHILIPPINES", "regi\u00e3o", "region"), st("Tufão Surigae", "Typhoon Surigae", "evento", "event"), st("ABR 2021", "APR 2021", "per\u00edodo", "period")],
    },
    {
      slug: "nw-sydney-2021-p2", n: "50", src: "https://www.iceye.com/lp/australia-flood-briefing-part-2",
      eyebrow: ["NOROESTE DE SYDNEY / AUSTRÁLIA · MAR 2021", "NW SYDNEY / AUSTRALIA · MAR 2021"],
      title: ["Hawkesbury-Nepean: segunda análise de inundação","Hawkesbury-Nepean: second flood assessment"],
      copy: ["Na continuação do evento de março de 2021, a ICEYE acompanhou a inundação nos subúrbios a noroeste de Sydney, na bacia do Hawkesbury-Nepean. A segunda leitura mostrou como a mancha evoluiu.", "Continuing the March 2021 event, ICEYE tracked flooding in the suburbs northwest of Sydney, in the Hawkesbury-Nepean basin. The second reading showed how the footprint evolved."],
      image: IMG.hero,
      stats: [st("NOROESTE DE SYDNEY / AUSTRÁLIA", "NW SYDNEY / AUSTRALIA", "regi\u00e3o", "region"), st("Enchente NSW · Parte 2", "NSW flood · Part 2", "evento", "event"), st("MAR 2021", "MAR 2021", "per\u00edodo", "period")],
    },
    {
      slug: "nsw-2021-p1", n: "51", src: "https://www.iceye.com/lp/australia-flood-briefing-part-1",
      eyebrow: ["NOVA GALES DO SUL / AUSTRÁLIA · MAR 2021", "NEW SOUTH WALES / AUSTRALIA · MAR 2021"],
      title: ["Nova Gales do Sul: inundações de 2021","New South Wales: 2021 flooding"],
      copy: ["Em março de 2021, chuvas excepcionais provocaram a maior enchente em décadas em Nova Gales do Sul, com evacuações em massa. A ICEYE mapeou a extensão da água na primeira leitura do evento.", "In March 2021, exceptional rainfall caused the worst flooding in decades across New South Wales, with mass evacuations. ICEYE mapped the water's extent in the event's first reading."],
      image: ICEYE.washington,
      stats: [st("NOVA GALES DO SUL / AUSTRÁLIA", "NEW SOUTH WALES / AUSTRALIA", "regi\u00e3o", "region"), st("Enchente NSW · Parte 1", "NSW flood · Part 1", "evento", "event"), st("MAR 2021", "MAR 2021", "per\u00edodo", "period")],
    },
    {
      slug: "kentucky-2021", n: "52", src: "https://www.iceye.com/lp/kentucky-flood-briefing",
      eyebrow: ["KENTUCKY / EUA · MAR 2021", "KENTUCKY / USA · MAR 2021"],
      title: ["Kentucky: inundações fluviais","Kentucky: river flooding"],
      copy: ["Chuvas de fim de inverno elevaram rios no leste do Kentucky, inundando cidades ribeirinhas. A ICEYE mapeou a extensão da água nos vales afetados.", "Late-winter rains raised rivers in eastern Kentucky, flooding riverside towns. ICEYE mapped the water's extent across the affected valleys."],
      image: ICEYE.redriver,
      stats: [st("KENTUCKY / EUA", "KENTUCKY / USA", "regi\u00e3o", "region"), st("Enchente no Kentucky", "Kentucky flooding", "evento", "event"), st("MAR 2021", "MAR 2021", "per\u00edodo", "period")],
    },
    {
      slug: "storm-christoph-2021", n: "53", src: "https://www.iceye.com/lp/uk-christoph-flood-briefing",
      eyebrow: ["REINO UNIDO · JAN 2021", "UNITED KINGDOM · JAN 2021"],
      title: ["Inglaterra: impactos da tempestade Christoph","England: Storm Christoph impacts"],
      copy: ["A tempestade Christoph provocou inundações no norte da Inglaterra e no País de Gales, com evacuações em Manchester e arredores. A ICEYE mapeou a extensão da água no inverno britânico.", "Storm Christoph caused flooding in northern England and Wales, with evacuations around Manchester. ICEYE mapped the water's extent in the British winter."],
      image: ICEYE.florida,
      stats: [st("REINO UNIDO", "UNITED KINGDOM", "regi\u00e3o", "region"), st("Tempestade Christoph", "Storm Christoph", "evento", "event"), st("JAN 2021", "JAN 2021", "per\u00edodo", "period")],
    },
    {
      slug: "storm-dennis-2021", n: "54", src: "https://www.iceye.com/lp/uk-dennis-flood-briefing",
      eyebrow: ["SHREWSBURY / REINO UNIDO · JAN 2021", "SHREWSBURY / UK · JAN 2021"],
      title: ["Shrewsbury: inundação do rio Severn","Shrewsbury: River Severn flooding"],
      copy: ["O rio Severn transbordou em Shrewsbury, na Inglaterra, após a passagem da tempestade Dennis. A ICEYE mapeou a extensão da água na cidade ribeirinha.", "The River Severn overflowed at Shrewsbury, England, following Storm Dennis. ICEYE mapped the water's extent across the riverside town."],
      image: IMG.floodHealth,
      stats: [st("SHREWSBURY / REINO UNIDO", "SHREWSBURY / UK", "regi\u00e3o", "region"), st("Tempestade Dennis", "Storm Dennis", "evento", "event"), st("JAN 2021", "JAN 2021", "per\u00edodo", "period")],
    },
    {
      slug: "honduras-iota-2020", n: "55", src: "https://www.iceye.com/lp/honduras-iota-flood-briefing",
      eyebrow: ["VALE DO SULA / HONDURAS · DEZ 2020", "SULA VALLEY / HONDURAS · DEC 2020"],
      title: ["Honduras: impactos do furacão Iota","Honduras: Hurricane Iota impacts"],
      copy: ["O Furacão Iota atingiu a América Central logo após Eta, inundando o Vale do Sula, em Honduras. A ICEYE mapeou a extensão da água em uma região duplamente castigada.", "Hurricane Iota struck Central America right after Eta, flooding the Sula Valley in Honduras. ICEYE mapped the water's extent in a region hit twice over."],
      image: IMG.forecast,
      stats: [st("VALE DO SULA / HONDURAS", "SULA VALLEY / HONDURAS", "regi\u00e3o", "region"), st("Furacão Iota", "Hurricane Iota", "evento", "event"), st("DEZ 2020", "DEC 2020", "per\u00edodo", "period")],
    },
    {
      slug: "vietnam-linfa-2020", n: "56", src: "https://www.iceye.com/lp/vietnam-linfa-flood-briefing",
      eyebrow: ["QUANG TRI / VIETNÃ · OUT 2020", "QUANG TRI / VIETNAM · OCT 2020"],
      title: ["Vietnã: impactos da tempestade Linfa","Vietnam: Tropical Storm Linfa impacts"],
      copy: ["A tempestade tropical Linfa provocou inundações severas no centro do Vietnã, na província de Quang Tri. A ICEYE mapeou a extensão da água em um dos primeiros briefings de inundação da empresa.", "Tropical storm Linfa caused severe flooding in central Vietnam's Quang Tri province. ICEYE mapped the water's extent in one of the company's earliest flood briefings."],
      image: IMG.response,
      stats: [st("QUANG TRI / VIETNÃ", "QUANG TRI / VIETNAM", "regi\u00e3o", "region"), st("Tempestade Linfa", "Storm Linfa", "evento", "event"), st("OUT 2020", "OCT 2020", "per\u00edodo", "period")],
    },
  ];

  // Narrativa expandida por case (traduzida dos PDFs oficiais da ICEYE).
  function sec(hpt, hen, ppt, pen) { return { h: [hpt, hen], p: [ppt, pen] }; }
  function qt(tpt, ten, apt, aen) { return { t: [tpt, ten], a: [apt, aen] }; }
  var DETAILS = {
    "washington-2022": { body: [
      sec("O evento", "The event", "Até 7 de janeiro, tempestades sucessivas somaram de 75 a 125 mm de chuva em grande parte do sudoeste do estado, com até 200 mm nos contrafortes das Cascades. Os rios Newaukum, Skookumchuck e Chehalis transbordaram, com ao menos duas mortes. Um trecho de 32 km da Interstate 5 foi fechado e, somado a bloqueios por neve, isolou Seattle por um período da rede rodoviária do país.", "By January 7, successive storms had dropped 75 to 125 mm of rain across much of the state's southwest, with up to 200 mm in the Cascade foothills. The Newaukum, Skookumchuck and Chehalis rivers flooded, with at least two deaths. A 32 km stretch of Interstate 5 was closed and, together with snow closures, briefly cut Seattle off from the national highway network."),
      sec("Quanto tempo levou", "How long it took", "O monitoramento começou em 6 de janeiro. A primeira aquisição foi em 7 de janeiro, no início do pico, e a última em 9 de janeiro, no fim dele. A primeira análise saiu em 11 de janeiro e a final em 12 de janeiro.", "Monitoring began on January 6. The first acquisition was on January 7, at the start of the peak, and the last on January 9, at its end. The first analysis came out on January 11 and the final one on January 12."),
      sec("O que o número revela", "What the number reveals", "Das 5.515 edificações, 926 ficaram na categoria alta, 906 na média e 3.683 na baixa. Chehalis teve 1.452 atingidas, 600 delas na categoria alta. Centralia teve 1.442, só 41 na categoria alta. Contando apenas prédios, as duas cidades pareceriam iguais. Com a profundidade, a diferença de prioridade aparece.", "Of the 5,515 buildings, 926 were in the high category, 906 in medium and 3,683 in low. Chehalis had 1,452 affected, 600 of them in the high category. Centralia had 1,442, only 41 in the high category. Counting buildings alone, the two cities would look the same. With depth, the difference in priority becomes clear."),
      sec("O que esse dado permite decidir", "What this data allows you to decide", "O briefing não relata como as autoridades locais usaram a análise, então aqui não se afirma esse uso. O que o dado permite é dimensionar equipes e abrigos de forma diferente em cada cidade, começar a avaliação de danos pelas áreas mais fundas e separar locais de possível resgate de locais de limpeza e apoio.", "The briefing does not report how local authorities used the analysis, so no such use is claimed here. What the data allows is sizing teams and shelters differently for each city, starting damage assessment in the deepest areas and separating possible rescue sites from cleanup and support sites."),
      sec("Limites da análise", "Limits of the analysis", "A profundidade é uma estimativa, não uma medição em régua. A própria análise avisa que se concentra nas regiões mais afetadas e que algumas áreas atingidas podem não estar nos dados. Vale decidir com o mapa sabendo que ele pode estar incompleto.", "Depth is an estimate, not a gauge measurement. The analysis itself warns that it focuses on the most affected regions and that some impacted areas may not be in the data. Decisions should be made knowing the map may be incomplete."),
      sec("Trazendo para a realidade brasileira", "Bringing it to the Brazilian context", "O mesmo raciocínio vale entre bairros de um município ou entre municípios de uma bacia. Na plataforma LOVAC, a mancha é cruzada com ativos e população por município, para que a comparação não pare na contagem total de atingidos.", "The same reasoning applies between neighborhoods in a municipality or municipalities in a basin. On the LOVAC platform, the footprint is crossed with assets and population by municipality, so the comparison does not stop at the total count of affected buildings."),
    ] },
    "red-river-2022": { body: [
      sec("O evento", "The event", "O degelo da primavera somado a rodadas de chuva elevou o Red River of the North, que corre entre os Estados Unidos e o Canadá. O resultado foi um alagamento agrícola extenso e a evacuação de mais de mil pessoas da Peguis First Nation.", "Spring thaw combined with rounds of rain raised the Red River of the North, which runs between the United States and Canada. The result was widespread agricultural flooding and the evacuation of more than a thousand people from Peguis First Nation."),
      sec("A leitura SAR", "The SAR reading", "A análise mapeou quase 4.000 km² de área inundada e separou, dentro da mancha, as regiões protegidas por diques das comunidades e fazendas mais expostas, uma distinção que muda a priorização da resposta.", "The analysis mapped nearly 4,000 km² of flooded area and separated, within the footprint, the areas protected by levees from the more exposed communities and farms, a distinction that changes response prioritization."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma bacia hidrográfica não respeita fronteiras. Uma leitura única e consistente da extensão e do nível médio da água permite dimensionar exposição e perdas de forma comparável dos dois lados da fronteira.", "A river basin does not respect borders. A single, consistent reading of extent and average water level makes it possible to size exposure and losses comparably on both sides of the border."),
    ] },
    "south-florida-2024": { body: [
      sec("Por que uma única imagem não basta", "Why one image is not enough", "Um evento não se revela de uma vez. As análises foram cobrindo mais áreas nas costas leste e oeste da Flórida, entre Miami-Dade, Broward, Manatee e Fort Myers. Quem decide no primeiro dia precisa saber que aquele número é parcial, e um boletim com versão e data deixa isso claro.", "An event does not reveal itself all at once. The analyses covered more areas on Florida's east and west coasts, across Miami-Dade, Broward, Manatee and Fort Myers. Whoever decides on day one needs to know that number is partial, and a report with a version and date makes that clear."),
      sec("A cronologia", "The timeline", "Em 10 de junho, início do monitoramento. Em 11 de junho, primeira imagem SAR. Em 13 de junho, ativação do evento e primeira análise. Em 16 de junho, fim do pico. Em 20 de junho, análise final, com informações coletadas até aquela data.", "June 10, monitoring begins. June 11, first SAR image. June 13, event activated and first analysis. June 16, end of peak. June 20, final analysis, with information collected up to that date."),
      sec("Onde está a gravidade", "Where the severity lies", "O quadro por faixa traz 7.227 edificações até 0,6 m, 367 de 0,6 a 1,5 m e 13 de 1,5 a 2,4 m. Miami Beach somou 309 atingidas, quase todas na faixa mais baixa (306). O entorno do aeroporto de Fort Lauderdale somou 102, mas com 75 na faixa média e 10 na de 1,5 a 2,4 m. O local com menos edificações atingidas era o que tinha água mais funda.", "The breakdown shows 7,227 buildings up to 2 ft, 367 from 2 to 5 ft and 13 from 5 to 8 ft. Miami Beach had 309 affected, almost all in the lowest band (306). The Fort Lauderdale airport area had 102, but with 75 in the medium band and 10 in the 5 to 8 ft band. The place with fewer affected buildings had the deeper water."),
      sec("Limites da análise", "Limits of the analysis", "A análise combina imagens de radar com outras fontes (multifonte), então não é só observação de satélite. O próprio briefing avisa que algumas áreas atingidas podem não estar representadas. O briefing não relata como as autoridades usaram os dados, então este case mostra o que eles permitem fazer, não uma decisão documentada.", "The analysis combines radar imagery with other sources (multi-source), so it is not satellite observation alone. The briefing itself warns that some impacted areas may not be represented. It does not report how authorities used the data, so this case shows what the data allows, not a documented decision."),
      sec("Trazendo para a realidade brasileira", "Bringing it to the Brazilian context", "Em um alagamento urbano prolongado, a tendência é somar atingidos e perder de vista onde está o risco maior. Atualizações sucessivas, com faixas de profundidade por localidade, ajudam a redirecionar equipes durante o evento e a mostrar à população e à imprensa o que mudou entre um boletim e outro.", "In prolonged urban flooding, the tendency is to add up those affected and lose sight of where the greatest risk lies. Successive updates, with depth bands by locality, help redirect teams during the event and show the public and press what changed between one report and the next."),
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
    "transport-nsw": {
      body: [
      sec("O problema", "The problem", "O Alfred sobrecarregou rodovias e ferrovias de Nova Gales do Sul, com corredores críticos submersos. A agência tinha uma ferramenta central de modelagem quase em tempo real, mas, com a escala do evento, precisava validar esses modelos com fontes externas para entender a situação real no terreno.", "Alfred overwhelmed New South Wales' roads and railways, with critical corridors under water. The agency had a core near real-time modelling tool, but given the scale of the event it needed to validate those models against external sources to understand conditions on the ground."),
      sec("Como entrou na operação", "How it entered operations", "Os dados foram incorporados aos painéis internos das equipes de resposta e operações e ajudaram a definir limites da inundação e a verificar impactos. Gerentes, analistas de geoprocessamento, especialistas em dados e coordenadores de crise usaram a informação em relatórios de situação, formando um quadro operacional comum dos impactos no transporte.", "The data was incorporated into the internal dashboards of response and operations teams and helped determine flood boundaries and verify impacts. Managers, GIS analysts, data specialists and crisis coordinators used it in situational awareness reports, building a shared operating picture of transport impacts."),
      sec("Uma referência entre agências", "A reference across agencies", "O estudo não aponta o número de usuários como o principal ganho, e sim a adoção como base comum. Além da própria agência, acessaram os dados a Resilience NSW (hoje NSW Reconstruction Authority) e o Department of Customer Service, o que ajudou a dar consistência a relatórios, decisões e coordenação entre órgãos.", "The study does not point to user numbers as the main gain, but to adoption as a common baseline. Beyond the agency itself, the data was accessed by Resilience NSW (now the NSW Reconstruction Authority) and the Department of Customer Service, which helped bring consistency to reporting, decisions and cross-agency coordination."),
      sec("Na recuperação", "During recovery", "O uso continuou depois da água baixar: ao avaliar danos em infraestrutura ou demandas regionais, a agência tinha um parâmetro independente para confrontar relatos. A relação vinha de antes: os dados já tinham sido usados em 2022, em Forbes e Parkes, para validar modelos internos e fontes de terceiros.", "Use continued after the water receded: when assessing infrastructure damage or regional claims, the agency had an independent benchmark to check reports against. The relationship went back further: the data had been used in 2022, in Forbes and Parkes, to validate internal models and third-party feeds."),
      sec("Trazendo para a realidade brasileira", "Bringing it to the Brazilian context", "Em um grande evento, Defesa Civil, Bombeiros, órgãos de estradas, concessionárias e prefeituras costumam chegar à mesa com números diferentes. Este estudo de caso não mostra o satélite substituindo essas fontes. Mostra uma observação independente servindo de referência para esclarecer onde elas divergem.", "In a major event, civil defense, fire services, road agencies, utilities and city governments often arrive at the table with different numbers. This case does not show satellites replacing those sources. It shows an independent observation serving as a reference to clarify where they diverge."),
      ],
      quote: qt("Vemos a ICEYE com um papel de apoio tanto na resposta a emergências quanto na recuperação.", "We see ICEYE playing a supporting role in both emergency response and recovery", "Sharad Joshi, Senior Manager, ESCEM Insights & Solutions, Transport for NSW (tradução livre)", "Sharad Joshi, Senior Manager, ESCEM Insights & Solutions, Transport for NSW"),
    },
    "fema-2024": { body: [
      sec("A decisão em jogo", "The decision at stake", "A temporada teve 18 tempestades nomeadas e 11 furacões, cinco deles com chegada a terra. Com eventos sobrepostos, a FEMA precisava definir para onde enviar busca e salvamento, onde começar as avaliações de dano e como sustentar as declarações de desastre.", "The season had 18 named storms and 11 hurricanes, five of which made landfall. With overlapping events, FEMA had to decide where to send search and rescue, where to start damage assessments and how to support disaster declarations."),
      sec("Como o dado chega a quem decide", "How the data reaches decision-makers", "A análise não chegava como uma imagem solta. Ela alimentava o TEMPO, sistema de apoio à decisão desenvolvido pela NLT para a FEMA, que combina dados de ameaça com dados de base e análise geoespacial para mostrar o efeito sobre pessoas e infraestrutura. O dado ajuda mais quando entra no sistema que a sala de situação já usa.", "The analysis did not arrive as a standalone image. It fed TEMPO, a decision support system developed by NLT for FEMA, which combines hazard data with foundational data and geospatial analytics to show the effect on people and infrastructure. Data helps most when it enters the system the situation room already uses."),
      sec("O que foi feito com o dado", "What was done with the data", "Segundo o estudo, a análise foi um dos principais conjuntos de dados na aprovação das declarações de desastre dos cinco furacões. Também foi usada para enviar recursos de resposta e recuperação, priorizar avaliações de dano e busca e salvamento, informar a liderança, definir rotas de imagem aérea de órgãos como a NOAA e validar modelos preditivos.", "According to the study, the analysis was a primary data set in approving disaster declarations for all five hurricanes. It was also used to deploy response and recovery resources, prioritize damage assessments and search and rescue, inform leadership, define aerial imagery routes for agencies such as NOAA and validate predictive models."),
      sec("Como ler este resultado", "How to read this result", "As 24 horas contam a partir do pico da cheia, não do início da chuva: é dado para resposta, não alerta antecipado. O estudo foi publicado pela ICEYE e a afirmação de que as declarações saíram em velocidade quase recorde é dela, sem medição comparativa no documento.", "The 24 hours count from the flood peak, not from the start of the rain: this is response data, not early warning. The study was published by ICEYE, and the statement that declarations came at near-record speed is ICEYE's own, with no comparative measurement in the document."),
      sec("Trazendo para a realidade brasileira", "Bringing it to the Brazilian context", "No Brasil, a decisão equivalente é o decreto de situação de emergência ou calamidade e o pedido de reconhecimento federal pelo S2iD. Uma mancha observada, com edificações atingidas por faixa de profundidade, pode ajudar a orientar o levantamento de campo e a organizar as informações do FIDE. Ela complementa esse levantamento, não o substitui.", "In Brazil, the equivalent decision is the emergency or calamity decree and the request for federal recognition through S2iD. An observed footprint, with affected buildings by depth band, can help guide field surveys and organize the information for the FIDE disaster form. It complements that survey and does not replace it."),
    ] },
    "tokio-marine": {
      body: [
        sec("O cliente e o desafio", "The client and the challenge", "A Tokio Marine & Nichido Fire Insurance (TMNF) é uma das maiores seguradoras do Japão. Após inundações severas em 2017 e 2018, precisava de uma avaliação de dano rápida e de alta resolução para acelerar o pagamento de sinistros, mesmo em terreno complexo e comunidades remotas.", "Tokio Marine & Nichido Fire Insurance (TMNF) is one of Japan's largest insurers. After severe flooding in 2017 and 2018, it needed a fast, high-resolution damage assessment to speed up claim payouts, even in complex terrain and remote communities."),
        sec("A solução", "The solution", "Soluções de satélite anteriores falhavam à noite ou sob nuvens. O SAR da ICEYE, que penetra nuvens, mudou a operação da TMNF: em vez de enviar peritos a campo, a seguradora passou a avaliar danos remotamente, com dados de observação por edificação quase em tempo real.", "Previous satellite solutions failed at night or under clouds. ICEYE's cloud-penetrating SAR reshaped TMNF's operations: instead of sending adjusters to the field, the insurer began assessing damage remotely, with near real-time building-level observation data."),
        sec("O resultado", "The result", "A parceria, iniciada em 2020, reduziu custos de inspeção presencial, acelerou o pagamento de sinistros e melhorou a experiência do cliente, evoluindo de uma relação fornecedor-cliente para uma aliança estratégica.", "The partnership, started in 2020, reduced on-site inspection costs, sped up claim payments and improved customer experience, evolving from a vendor-client relationship into a strategic alliance."),
      ],
      quote: qt("A capacidade única da ICEYE de fabricar e operar os próprios satélites SAR, somada à análise, ofereceu confiabilidade incomparável e fez da empresa o parceiro ideal para a TMNF.", "ICEYE's unique capability of manufacturing and operating their own SAR satellites alongside providing analysis offered unparalleled reliability, marking the company as an ideal partner for TMNF.", "Shu Ogihara, Deputy Manager, Tokio Marine & Nichido", "Shu Ogihara, Deputy Manager, Tokio Marine & Nichido"),
    },
    "arturo-suncorp": {
      body: [
        sec("O cliente e o desafio", "The client and the challenge", "A Suncorp é um grupo de seguros, banco e gestão de patrimônio na Austrália e na Nova Zelândia. Antes da parceria com a Arturo e a ICEYE, a resposta a catástrofes era manual e lenta, dependente de equipes em campo e de avisos de sinistro por telefone.", "Suncorp is an insurance, banking and wealth group in Australia and New Zealand. Before the partnership with Arturo and ICEYE, catastrophe response was manual and slow, relying on field teams and phone-in claim lodgments."),
        sec("A origem", "The beginning", "Tudo começou em 2020, após uma das maiores tempestades de granizo da história australiana. A Suncorp e a Arturo construíram em seis semanas uma plataforma que combina dados internos e externos, mapas de ameaça e a extensão e profundidade de inundação da ICEYE.", "It all began in 2020, after one of the biggest hailstorms in Australian history. Suncorp and Arturo built, in six weeks, a platform combining internal and external data, threat maps and ICEYE's flood extent and depth."),
        sec("O resultado", "The result", "Com dados observados por propriedade, a Suncorp acelerou o suporte ao cliente em pelo menos uma semana após eventos catastróficos, agindo com base em evidência, não em estimativa.", "With property-level observed data, Suncorp accelerated customer support by at least one week after catastrophic events, acting on evidence rather than estimates."),
      ],
      quote: qt("Conseguimos muito mais do que esperávamos. Foi como o Google numa garagem. Na época disseram que era tático; eu disse que era simplesmente incrível.", "We got more than what we bargained for. It was like Google in the garage! At the time, they said it was 'tactical'; I said it was truly amazing.", "Porta-voz da Suncorp", "Suncorp Spokesperson"),
    },
    "fema-nlt-2022": { body: [
      sec("Quatro eventos, quatro bloqueios", "Four events, four obstacles", "Em Kentucky, o terreno complexo, o isolamento e a comunicação precária atrapalhavam a resposta, e a ICEYE foi a principal fonte baseada em observação. No Alasca, a distância dificultava entender o impacto. Em Porto Rico, a condição de ilha e os dias de céu fechado complicavam equipes em campo e voos de imagem. Na Flórida, com o furacão Ian, a escala dificultava saber quem foi atingido e onde priorizar.", "In Kentucky, complex terrain, isolation and poor communications hampered the response, and ICEYE was the primary observation-based source. In Alaska, distance made the impact hard to understand. In Puerto Rico, being an island and days of overcast skies complicated field teams and imagery flights. In Florida, with Hurricane Ian, the scale made it hard to know who was hit and where to prioritize."),
      sec("O que o dado permitiu fazer", "What the data made possible", "Combinada ao TEMPO, que cruza a ameaça com dados demográficos e de infraestrutura crítica, a análise ajudou a acionar forças de busca e salvamento urbano e a agilizar avaliações preliminares de dano. Regiões da FEMA também a usaram para organizar recursos e entender o impacto sobre edificações e população.", "Combined with TEMPO, which crosses the hazard with demographic and critical infrastructure data, the analysis helped task urban search and rescue forces and expedite preliminary damage assessments. FEMA regions also used it to organize resources and understand the impact on buildings and population."),
      sec("O satélite orienta o campo", "Satellites guide the field", "O dado também serviu para planejar a coleta de imagens aéreas e o levantamento de marcas de cheia em terra. Ou seja, a observação orbital não encerrou o trabalho de campo: indicou onde fazê-lo. Segundo o estudo, publicado pela ICEYE, isso permitiu decidir alocação de recursos e aplicação de verbas de socorro em dias, em vez de semanas.", "The data was also used to plan aerial imagery collection and on-ground high-water mark surveys. In other words, orbital observation did not end field work: it showed where to do it. According to the study, published by ICEYE, this allowed decisions on resource allocation and relief funding in days rather than weeks."),
      sec("Trazendo para a realidade brasileira", "Bringing it to the Brazilian context", "Municípios com acesso cortado, comunidades ribeirinhas e encostas sem sinal de celular têm os mesmos bloqueios de informação. Nesses casos, a observação por radar pode dar a primeira visão da extensão da água antes de a equipe chegar. O que ela não informa é a situação de cada família, que continua dependendo de quem está no local.", "Municipalities with cut-off access, riverside communities and hillsides without mobile signal face the same information barriers. There, radar observation can provide a first view of water extent before teams arrive. What it does not show is the situation of each family, which still depends on people on the ground."),
    ] },
    "la-fire-2026": { body: [
      sec("O evento", "The event", "Ventos fortes espalharam os incêndios de Palisades e Eaton por encostas e bairros residenciais da região de Los Angeles, destruindo milhares de estruturas.", "Strong winds spread the Palisades and Eaton fires across hillsides and residential neighborhoods of the Los Angeles area, destroying thousands of structures."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética detecta a mudança na superfície mesmo sob fumaça densa, quando o satélite óptico não enxerga. A leitura delimita a extensão das áreas queimadas para orientar a avaliação de danos.", "Synthetic aperture radar detects surface change even under dense smoke, when optical satellites cannot see. The reading delineates the extent of the burned areas to guide damage assessment."),
      sec("O impacto operacional", "The operational impact", "Com a área queimada delimitada, seguradoras e autoridades priorizam vistorias, estimam perdas e organizam a recuperação a partir de evidência observada, não de relato.", "With the burned area delineated, insurers and authorities prioritize inspections, estimate losses and organize recovery from observed evidence, not hearsay."),
    ] },
    "halong-alaska-2026": { body: [
      sec("O evento", "The event", "Os remanescentes do Tufão Halong alcançaram o oeste do Alasca e empurraram água do mar e dos rios sobre comunidades costeiras pouco monitoradas.", "The remnants of Typhoon Halong reached western Alaska and pushed sea and river water over sparsely monitored coastal communities."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "brazil-minas-2026": { body: [
      sec("O que as equipes enfrentaram", "What the teams faced", "Os balanços divulgados até 2 de março somavam 51 pessoas resgatadas com vida em Juiz de Fora e 145 em Ubá, mais de 500 pessoas em abrigos públicos e mais de 8 mil desalojadas na casa de parentes ou amigos. As buscas seguiram dia e noite, com cães e drones, em vários pontos ao mesmo tempo.", "Reports published up to March 2 counted 51 people rescued alive in Juiz de Fora and 145 in Ubá, more than 500 people in public shelters and more than 8,000 displaced to the homes of relatives or friends. Searches ran day and night, with dogs and drones, at several sites at once."),
      sec("A pergunta que o mapa responde", "The question the map answers", "Quando vários bairros são atingidos ao mesmo tempo, o gestor precisa saber onde há água agora, onde ela está mais funda e quais acessos ainda funcionam. Sob céu fechado, o satélite óptico não enxerga o solo. O radar de abertura sintética (SAR) observa através de nuvens, de dia e de noite, e permite mapear a extensão da água e estimar sua profundidade.", "When several neighborhoods are hit at once, managers need to know where the water is now, where it is deepest and which access routes still work. Under overcast skies, optical satellites cannot see the ground. Synthetic aperture radar (SAR) observes through clouds, day and night, making it possible to map water extent and estimate its depth."),
      sec("O que o briefing traz", "What the briefing contains", "A ICEYE publicou um briefing sobre o evento, em português, inglês e espanhol. Segundo a descrição da própria ICEYE, ele traz a extensão total e a profundidade da inundação, além das áreas mais atingidas. Os números do briefing não estão reproduzidos nesta página: o acesso é pelo link ao lado, mediante cadastro no site da ICEYE.", "ICEYE published a briefing on the event in Portuguese, English and Spanish. According ta ICEYE's own description, it covers total flood extent and depth, plus the most affected areas. The briefing's figures are not reproduced on this page: access is through the link alongside, with registration on ICEYE's site."),
      sec("O que o radar não resolve", "What radar does not solve", "Parte das mortes neste evento veio de soterramentos e desabamentos. Um mapa de inundação não é um mapa de risco de deslizamento e não deve ser lido como tal. O satélite observa em passagens, não de forma contínua, e uma enxurrada pode subir e baixar entre elas. Relevo acidentado e área urbana densa também dificultam a leitura. Por isso, ausência de água no mapa não significa área não atingida.", "Some of the deaths in this event came from burials and building collapses. A flood map is not a landslide risk map and should not be read as one. Satellites observe in passes, not continuously, and a flash flood can rise and fall between them. Steep terrain and dense urban areas also make the reading harder. So the absence of water on the map does not mean an area was not affected."),
      sec("O que muda na sua operação", "What changes in your operation", "Na plataforma LOVAC, a mancha de inundação é cruzada com ativos e população por município, e o resultado vira mapa, indicador e relatório. Isso não substitui a vistoria nem a medição em campo. Serve para decidir aonde as equipes vão primeiro e para registrar a base dessa decisão.", "On the LOVAC platform, the flood footprint is crossed with assets and population by municipality, and the result becomes maps, indicators and reports. This does not replace field inspection or measurement. It helps decide where teams go first and records the basis for that decision."),
      sec("Fontes", "Sources", "Polícia Civil de Minas Gerais, Corpo de Bombeiros e Instituto Nacional de Meteorologia, conforme publicado pelo Portal de Prefeitura em 2 de março de 2026. Descrição do briefing: site da ICEYE.", "Minas Gerais Civil Police, Fire Department and Brazil's National Institute of Meteorology, as published by Portal de Prefeitura on March 2, 2026. Briefing description: ICEYE's website."),
    ] },
    "new-zealand-2026": { body: [
      sec("O evento", "The event", "Sistemas de tempestade de verão despejaram chuva intensa sobre a Nova Zelândia, elevando rios e alagando áreas urbanas e rurais em várias regiões.", "Summer storm systems dumped heavy rain over New Zealand, raising rivers and flooding urban and rural areas across several regions."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "spain-portugal-2026": { body: [
      sec("O evento", "The event", "Frentes chuvosas sucessivas sobre a Península Ibérica elevaram rios e provocaram alagamentos em áreas urbanas da Espanha e de Portugal.", "Successive rain fronts over the Iberian Peninsula raised rivers and caused flooding in urban areas of Spain and Portugal."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "pacific-northwest-2026": { body: [
      sec("O evento", "The event", "Rios atmosféricos encharcaram o noroeste dos Estados Unidos, elevando rios e inundando vales em poucas horas.", "Atmospheric rivers soaked the US Pacific Northwest, raising rivers and flooding valleys within hours."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "poza-rica-mexico-2025": { body: [
      sec("O evento", "The event", "O rio Cazones subiu rapidamente e transbordou sobre Poza Rica, em Veracruz, invadindo ruas e casas da área urbana.", "The Cazones River rose quickly and overflowed into Poza Rica, in Veracruz, flooding streets and homes across the urban area."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "texas-hill-country-2025": { body: [
      sec("O evento", "The event", "Uma chuva torrencial sobre o Hill Country fez o rio Guadalupe subir vários metros em minutos, surpreendendo comunidades ribeirinhas de madrugada.", "Torrential rain over the Hill Country made the Guadalupe River rise several meters in minutes, catching riverside communities off guard before dawn."),
      sec("A leitura SAR", "The SAR reading", "Em uma enchente-relâmpago, a água sobe e recua em horas. O radar de abertura sintética capta o evento no auge, atravessando nuvens, e registra a extensão antes que a lâmina baixe e apague os sinais no terreno.", "In a flash flood, water rises and recedes within hours. Synthetic aperture radar captures the event at its peak, cutting through clouds, and records the extent before the water drops and erases the signals on the ground."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "cyclone-alfred-2025": { body: [
      sec("O evento", "The event", "O ex-Ciclone Tropical Alfred estacionou sobre o sudeste de Queensland e o norte de NSW, somando vento, maré e chuva prolongada sobre o corredor costeiro.", "Ex-Tropical Cyclone Alfred stalled over southeast Queensland and northern NSW, combining wind, surge and prolonged rain over the coastal corridor."),
      sec("A leitura SAR", "The SAR reading", "Durante um ciclone, nuvem e chuva cobrem o céu por dias. O radar de abertura sintética atravessa o sistema e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a cyclone, cloud and rain cover the sky for days. Synthetic aperture radar cuts through the system and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "dana-storm-2024": { body: [
      sec("O evento", "The event", "Uma DANA concentrou chuva de meses em poucas horas sobre a região de Valência, transformando ramblas secas em torrentes mortais.", "A DANA concentrated months of rain into a few hours over the Valencia region, turning dry ravines into deadly torrents."),
      sec("A leitura SAR", "The SAR reading", "Em uma enchente-relâmpago, a água sobe e recua em horas. O radar de abertura sintética capta o evento no auge, atravessando nuvens, e registra a extensão antes que a lâmina baixe e apague os sinais no terreno.", "In a flash flood, water rises and recedes within hours. Synthetic aperture radar captures the event at its peak, cutting through clouds, and records the extent before the water drops and erases the signals on the ground."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "hurricane-milton-2024": { body: [
      sec("O evento", "The event", "Milton tocou o solo na costa oeste da Flórida com maré de tempestade e chuva intensa, poucos dias depois de Helene ter atingido a região.", "Milton made landfall on Florida's west coast with storm surge and heavy rain, just days after Helene had struck the region."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "hurricane-helene-2024": { body: [
      sec("O evento", "The event", "Helene levou chuva extrema do Golfo até os Apalaches, onde o relevo íngreme transformou a água em enxurradas que isolaram cidades inteiras.", "Helene carried extreme rain from the Gulf to the Appalachians, where steep terrain turned the water into flash floods that cut off entire towns."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "storm-boris-2024": { body: [
      sec("O evento", "The event", "Boris estacionou sobre a Europa Central e despejou chuva recorde sobre bacias como as do Danúbio e do Oder, forçando evacuações em quatro países.", "Boris stalled over Central Europe and dumped record rain over basins such as the Danube and the Oder, forcing evacuations in four countries."),
      sec("A leitura SAR", "The SAR reading", "Com o céu encoberto pela tempestade, a imagem óptica falha. O radar de abertura sintética atravessa as nuvens e mapeia a extensão da inundação, de dia ou de noite.", "With the sky covered by the storm, optical imagery fails. Synthetic aperture radar cuts through the clouds and maps the flood's extent, day or night."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "hurricane-debby-2024": { body: [
      sec("O evento", "The event", "Debby avançou lentamente pelo sudeste dos Estados Unidos, despejando chuva prolongada sobre Flórida, Geórgia e Carolinas.", "Debby crept across the US Southeast, dumping prolonged rain over Florida, Georgia and the Carolinas."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "hurricane-beryl-2024": { body: [
      sec("O evento", "The event", "Depois de devastar o Caribe, Beryl tocou o solo na costa do Texas e alagou a região de Houston com chuva e maré.", "After devastating the Caribbean, Beryl made landfall on the Texas coast and flooded the Houston area with rain and surge."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "midwest-usa-2024": { body: [
      sec("O evento", "The event", "Chuvas persistentes elevaram rios no norte do Meio-Oeste, rompendo recordes em Iowa, Minnesota e Dakota do Sul e alagando terras agrícolas.", "Persistent rains raised rivers in the northern Midwest, breaking records in Iowa, Minnesota and South Dakota and flooding farmland."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "hurricane-idalia-2023": { body: [
      sec("O evento", "The event", "Idalia tocou o solo no Big Bend da Flórida e seguiu pela Geórgia e Carolinas, somando maré de tempestade e inundação fluvial.", "Idalia made landfall in Florida's Big Bend and moved through Georgia and the Carolinas, combining storm surge and river flooding."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "northeast-usa-2023": { body: [
      sec("O evento", "The event", "Tempestades de verão estacionaram sobre o nordeste dos Estados Unidos, com chuva extrema que devastou vales de Vermont.", "Summer storms stalled over the US Northeast, with extreme rain that devastated Vermont's valleys."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "california-ar-2023": { body: [
      sec("O evento", "The event", "Uma sucessão de rios atmosféricos despejou chuva e neve sobre a Califórnia, rompendo diques e inundando o Vale Central.", "A run of atmospheric rivers dumped rain and snow over California, breaching levees and flooding the Central Valley."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "hurricane-ian-2022": { body: [
      sec("O evento", "The event", "Ian tocou o solo no sudoeste da Flórida como categoria 4, com maré de tempestade que inundou Fort Myers, Cape Coral e a costa vizinha.", "Ian made landfall in southwest Florida as a Category 4, with storm surge that flooded Fort Myers, Cape Coral and the neighboring coast."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "hurricane-fiona-2022": { body: [
      sec("O evento", "The event", "Fiona despejou chuva torrencial sobre Porto Rico, provocando deslizamentos, transbordamento de rios e o colapso da rede elétrica da ilha.", "Fiona dumped torrential rain over Puerto Rico, triggering landslides, river overflow and the collapse of the island's power grid."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "kentucky-2022": { body: [
      sec("O evento", "The event", "Chuvas torrenciais sobre o leste do Kentucky fizeram riachos de montanha transbordar à noite, inundando vales estreitos dos Apalaches.", "Torrential rain over eastern Kentucky sent mountain creeks over their banks at night, flooding the narrow Appalachian valleys."),
      sec("A leitura SAR", "The SAR reading", "Em uma enchente-relâmpago, a água sobe e recua em horas. O radar de abertura sintética capta o evento no auge, atravessando nuvens, e registra a extensão antes que a lâmina baixe e apague os sinais no terreno.", "In a flash flood, water rises and recedes within hours. Synthetic aperture radar captures the event at its peak, cutting through clouds, and records the extent before the water drops and erases the signals on the ground."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "nsw-2022": { body: [
      sec("O evento", "The event", "Mais uma rodada de chuva recorde sobre Nova Gales do Sul elevou rios já cheios, inundando novamente a região de Sydney.", "Another round of record rain over New South Wales raised already-full rivers, flooding the Sydney region once again."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "queensland-nsw-2022": { body: [
      sec("O evento", "The event", "Um sistema de chuva persistente despejou volumes históricos sobre o leste australiano, de Brisbane a Lismore, elevando rios a níveis recordes.", "A persistent rain system dumped historic volumes over eastern Australia, from Brisbane to Lismore, raising rivers to record levels."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "storm-franklin-2022": { body: [
      sec("O evento", "The event", "Franklin fechou uma sequência rápida de tempestades sobre o Reino Unido, elevando rios já saturados por Dudley e Eunice.", "Franklin closed a rapid run of storms over the UK, raising rivers already saturated by Dudley and Eunice."),
      sec("A leitura SAR", "The SAR reading", "Com o céu encoberto pela tempestade, a imagem óptica falha. O radar de abertura sintética atravessa as nuvens e mapeia a extensão da inundação, de dia ou de noite.", "With the sky covered by the storm, optical imagery fails. Synthetic aperture radar cuts through the clouds and maps the flood's extent, day or night."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "spain-france-2021": { body: [
      sec("O evento", "The event", "Chuvas de fim de ano elevaram rios no norte da Espanha e no sul da França, alagando vales dos dois lados da fronteira.", "Year-end rains raised rivers in northern Spain and southern France, flooding valleys on both sides of the border."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "us-canada-2021": { body: [
      sec("O evento", "The event", "Um rio atmosférico despejou chuva recorde sobre a Colúmbia Britânica e o norte de Washington, rompendo estradas e isolando cidades.", "An atmospheric river dumped record rain over British Columbia and northern Washington, breaking roads and cutting off towns."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "thailand-dianmu-2021": { body: [
      sec("O evento", "The event", "A tempestade Dianmu despejou chuva de monção sobre dezenas de províncias tailandesas, alagando planícies agrícolas e cidades.", "Storm Dianmu dumped monsoon rain over dozens of Thai provinces, flooding agricultural plains and towns."),
      sec("A leitura SAR", "The SAR reading", "Com o céu encoberto pela tempestade, a imagem óptica falha. O radar de abertura sintética atravessa as nuvens e mapeia a extensão da inundação, de dia ou de noite.", "With the sky covered by the storm, optical imagery fails. Synthetic aperture radar cuts through the clouds and maps the flood's extent, day or night."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "gard-france-2021": { body: [
      sec("O evento", "The event", "Um episódio mediterrâneo concentrou chuva intensa sobre o Gard, no sul da França, provocando enchentes-relâmpago em poucas horas.", "A Mediterranean episode concentrated heavy rain over the Gard, in southern France, causing flash floods within hours."),
      sec("A leitura SAR", "The SAR reading", "Em uma enchente-relâmpago, a água sobe e recua em horas. O radar de abertura sintética capta o evento no auge, atravessando nuvens, e registra a extensão antes que a lâmina baixe e apague os sinais no terreno.", "In a flash flood, water rises and recedes within hours. Synthetic aperture radar captures the event at its peak, cutting through clouds, and records the extent before the water drops and erases the signals on the ground."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "ida-nj-pa-2021": { body: [
      sec("O evento", "The event", "Os restos de Ida chegaram ao Nordeste e despejaram chuva recorde sobre Nova Jersey e Pensilvânia, com enchentes-relâmpago na área de Nova York.", "Ida's remnants reached the Northeast and dumped record rain over New Jersey and Pennsylvania, with flash floods across the New York area."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "ida-louisiana-2021": { body: [
      sec("O evento", "The event", "Ida tocou o solo na Louisiana como categoria 4, com maré e chuva que inundaram o sudeste do estado e derrubaram a rede elétrica.", "Ida made landfall in Louisiana as a Category 4, with surge and rain that flooded the state's southeast and knocked out the power grid."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "kyushu-2021": { body: [
      sec("O evento", "The event", "Chuvas sazonais intensas sobre Kyushu saturaram encostas e elevaram rios, provocando inundações e deslizamentos no sul do Japão.", "Intense seasonal rains over Kyushu saturated slopes and raised rivers, causing floods and landslides in southern Japan."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "maharashtra-2021": { body: [
      sec("O evento", "The event", "Chuvas de monção concentradas sobre a costa oeste da Índia elevaram rios e provocaram deslizamentos em Maharashtra.", "Monsoon rains concentrated over India's west coast raised rivers and triggered landslides in Maharashtra."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "western-europe-2021": { body: [
      sec("O evento", "The event", "Chuva extrema sobre a Alemanha e a Bélgica transformou o vale do Ahr e rios vizinhos em torrentes, em uma das piores enchentes da Europa recente.", "Extreme rain over Germany and Belgium turned the Ahr valley and neighboring rivers into torrents, in one of recent Europe's worst floods."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "gippsland-2021": { body: [
      sec("O evento", "The event", "Uma tempestade intensa despejou chuva sobre Gippsland, no sudeste de Victoria, elevando rios e alagando áreas rurais.", "A severe storm dumped rain over Gippsland, in southeast Victoria, raising rivers and flooding rural areas."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "canterbury-nz-2021": { body: [
      sec("O evento", "The event", "Chuvas intensas sobre os Alpes do Sul elevaram rios da região de Canterbury, alagando planícies agrícolas da Ilha Sul.", "Heavy rain over the Southern Alps raised rivers in the Canterbury region, flooding farmland on the South Island."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "louisiana-2021": { body: [
      sec("O evento", "The event", "Chuvas torrenciais sobre Lake Charles e East Baton Rouge provocaram enchentes-relâmpago em cidades já marcadas por eventos recentes.", "Torrential rain over Lake Charles and East Baton Rouge caused flash floods in cities already marked by recent events."),
      sec("A leitura SAR", "The SAR reading", "Em uma enchente-relâmpago, a água sobe e recua em horas. O radar de abertura sintética capta o evento no auge, atravessando nuvens, e registra a extensão antes que a lâmina baixe e apague os sinais no terreno.", "In a flash flood, water rises and recedes within hours. Synthetic aperture radar captures the event at its peak, cutting through clouds, and records the extent before the water drops and erases the signals on the ground."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "michigan-2021": { body: [
      sec("O evento", "The event", "Chuva intensa levou ao rompimento das barragens de Edenville e Sanford, liberando uma onda de água sobre o condado de Midland.", "Heavy rain led to the failure of the Edenville and Sanford dams, releasing a wave of water over Midland County."),
      sec("A leitura SAR", "The SAR reading", "Quando uma barragem cede, a água avança a jusante em pouco tempo. O radar de abertura sintética mapeia a extensão atingida mesmo sob tempo fechado, separando a área alagada do terreno seco.", "When a dam gives way, water advances downstream within a short time. Synthetic aperture radar maps the affected extent even under heavy weather, separating flooded ground from dry land."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "philippines-surigae-2021": { body: [
      sec("O evento", "The event", "O supertufão Surigae passou ao largo das Filipinas, empurrando chuva e maré sobre as Ilhas Samar.", "Supertyphoon Surigae passed off the Philippines, pushing rain and surge over the Samar Islands."),
      sec("A leitura SAR", "The SAR reading", "Sob um tufão, o céu permanece fechado e os sensores ópticos ficam cegos. O radar de abertura sintética atravessa o sistema e mapeia a extensão da água no solo, mesmo em ilhas de difícil cobertura.", "Under a typhoon, the sky stays closed and optical sensors go blind. Synthetic aperture radar cuts through the system and maps the water's extent on the ground, even across islands that are hard to cover."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "nw-sydney-2021-p2": { body: [
      sec("O evento", "The event", "Na segunda fase do evento de março de 2021, a água permaneceu alta na bacia do Hawkesbury-Nepean, a noroeste de Sydney.", "In the second phase of the March 2021 event, water stayed high in the Hawkesbury-Nepean basin, northwest of Sydney."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "nsw-2021-p1": { body: [
      sec("O evento", "The event", "Chuvas excepcionais sobre Nova Gales do Sul elevaram rios a níveis não vistos em décadas, forçando evacuações em massa.", "Exceptional rains over New South Wales raised rivers to levels not seen in decades, forcing mass evacuations."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "kentucky-2021": { body: [
      sec("O evento", "The event", "Chuvas de fim de inverno elevaram rios no leste do Kentucky, que transbordaram sobre cidades ribeirinhas.", "Late-winter rains raised rivers in eastern Kentucky, which overflowed into riverside towns."),
      sec("A leitura SAR", "The SAR reading", "O radar de abertura sintética atravessa nuvens e opera de dia e de noite, quando a imagem óptica falha. A partir do eco de retorno, a leitura SAR mapeia a extensão e estima a profundidade da lâmina d'água como uma leitura, não uma fotografia.", "Synthetic aperture radar cuts through clouds and operates day and night, when optical imagery fails. From the returning echo, the SAR reading maps extent and estimates water depth as a reading, not a photograph."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "storm-christoph-2021": { body: [
      sec("O evento", "The event", "Christoph despejou chuva prolongada sobre o norte da Inglaterra e o País de Gales, elevando rios e forçando evacuações perto de Manchester.", "Christoph dumped prolonged rain over northern England and Wales, raising rivers and forcing evacuations near Manchester."),
      sec("A leitura SAR", "The SAR reading", "Com o céu encoberto pela tempestade, a imagem óptica falha. O radar de abertura sintética atravessa as nuvens e mapeia a extensão da inundação, de dia ou de noite.", "With the sky covered by the storm, optical imagery fails. Synthetic aperture radar cuts through the clouds and maps the flood's extent, day or night."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "storm-dennis-2021": { body: [
      sec("O evento", "The event", "Após Dennis, o rio Severn subiu além das defesas e transbordou sobre Shrewsbury, no oeste da Inglaterra.", "After Dennis, the River Severn rose past its defenses and overflowed into Shrewsbury, in western England."),
      sec("A leitura SAR", "The SAR reading", "Com o céu encoberto pela tempestade, a imagem óptica falha. O radar de abertura sintética atravessa as nuvens e mapeia a extensão da inundação, de dia ou de noite.", "With the sky covered by the storm, optical imagery fails. Synthetic aperture radar cuts through the clouds and maps the flood's extent, day or night."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
    ] },
    "honduras-iota-2020": { body: [
      sec("O evento", "The event", "Iota atingiu a América Central sobre um solo já encharcado por Eta, inundando o Vale do Sula, em Honduras.", "Iota hit Central America over ground already soaked by Eta, flooding the Sula Valley in Honduras."),
      sec("A leitura SAR", "The SAR reading", "Durante um furacão, o céu fica encoberto por dias e a imagem óptica fica cega. O radar de abertura sintética atravessa a tempestade e lê a água no solo logo após a passagem, separando a inundação da terra firme.", "During a hurricane, skies stay overcast for days and optical imagery goes blind. Synthetic aperture radar cuts through the storm and reads water on the ground right after it passes, separating flood from dry land."),
      sec("O impacto operacional", "The operational impact", "Com a mancha mapeada, equipes de resposta e seguradoras priorizam inspeções, estimam perdas e organizam recursos onde a água de fato chegou, em vez de depender de estimativa.", "With the footprint mapped, response teams and insurers prioritize inspections, estimate losses and organize resources where the water actually reached, rather than relying on estimates."),
    ] },
    "vietnam-linfa-2020": { body: [
      sec("O evento", "The event", "A tempestade Linfa despejou chuva intensa sobre o centro do Vietnã, elevando rios na província de Quang Tri.", "Storm Linfa dumped heavy rain over central Vietnam, raising rivers in Quang Tri province."),
      sec("A leitura SAR", "The SAR reading", "Com o céu encoberto pela tempestade, a imagem óptica falha. O radar de abertura sintética atravessa as nuvens e mapeia a extensão da inundação, de dia ou de noite.", "With the sky covered by the storm, optical imagery fails. Synthetic aperture radar cuts through the clouds and maps the flood's extent, day or night."),
      sec("Por que importa para seguros", "Why it matters for insurance", "Uma leitura única e consistente da extensão transforma um evento confuso em base objetiva para acionar resposta, dimensionar exposição e acelerar o pagamento de sinistros.", "A single, consistent reading of extent turns a chaotic event into an objective basis to trigger response, size exposure and speed up claim payouts."),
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
    "@media(max-width:720px){.sp-h nav{display:none}}" +
    ".btn-ghost{white-space:nowrap}.btn-solid,.btn-line{box-sizing:border-box}.sp img{max-width:100%}.sp-burger{display:none;width:40px;height:36px;padding:0;border-radius:999px;border:1px solid rgba(160,190,255,.25);background:transparent;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:4px;flex-shrink:0}.sp-burger i{display:block;width:16px;height:1px;background:#cfe1ff}.sp-h .sp-mnav{display:none}.sp-h>a{flex-shrink:0}@media(max-width:960px){.sp-h nav.sp-nav{display:none}.sp-burger{display:flex}.sp-h .sp-mnav.is-open{display:flex;flex-direction:column;gap:0;position:absolute;top:calc(100% + 10px);left:0;right:0;padding:10px;border-radius:22px;background:#080c18;border:1px solid rgba(160,190,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.5)}.sp-h .sp-mnav a{padding:13px 16px;border-radius:14px;font-size:15px;color:#cfe1ff}.sp-h .sp-mnav a.on{color:#fff;background:rgba(127,166,255,.08)}.sp .sp-mnav a.btn-solid{margin-top:6px;justify-content:center;color:#04050b}.sp [style*=\"minmax(0,7fr) minmax(0,4fr)\"],.sp [style*=\"minmax(0,5fr) minmax(0,7fr)\"],.sp [style*=\"minmax(0,1fr) minmax(0,1fr)\"]{grid-template-columns:minmax(0,1fr)!important;gap:36px!important}.sp [style*=\"position:sticky\"]{position:static!important}}@media(max-width:640px){header.sp-h{top:10px;width:calc(100% - 20px);padding:8px 8px 8px 16px;gap:10px}.sp-h img{height:22px!important}.sp-hcta{display:none!important}.wrap{padding-left:20px!important;padding-right:20px!important}.wrap .wrap,.sp-hero .wrap{padding-left:0!important;padding-right:0!important}.sp-hero{padding:110px 20px 64px!important}.lede{font-size:17px}.sp section.wrap[style*=\"padding-bottom:90px\"],.sp section.wrap[style*=\"padding-bottom:120px\"],.sp section.wrap[style*=\"padding-bottom:130px\"]{padding-bottom:64px!important}.sp section.wrap[style*=\"padding-top:150px\"]{padding-top:120px!important}.card{padding:22px}.footer{flex-direction:column;align-items:flex-start}.sp blockquote{padding:22px!important}.sp blockquote p{font-size:17px!important}}";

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
      '<a class="btn-solid sp-hcta" href="https://app.lovac.space/login" target="_blank" rel="noreferrer">' + esc(p(tg.access)) + " <span>↗</span></a>" +
      '<button class="sp-burger" id="menuToggle" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      "</div>" +
      '<nav class="sp-mnav" id="mnav">' + links + '<a class="btn-solid" href="https://app.lovac.space/login" target="_blank" rel="noreferrer">' + esc(p(tg.access)) + " ↗</a></nav>" +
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
function eventExtras(ev){var slug=location.pathname.split("/").filter(Boolean).pop();var d=[["desmatamento","Detecção de alterações na cobertura vegetal.","Vegetation cover change detection.","Compare observações do território, identifique alterações na cobertura e acompanhe áreas de interesse para apoiar fiscalização, conservação e gestão ambiental.","Compare territorial observations, identify cover changes and follow areas of interest to support enforcement, conservation and environmental management."],["enchentes","Monitoramento da extensão e evolução das inundações.","Monitoring flood extent and progression.","Acompanhe a extensão da inundação, a profundidade estimada e a evolução das áreas afetadas para orientar medidas de proteção, mobilização e resposta.","Follow flood extent, estimated depth and the evolution of affected areas to guide protection, mobilization and response."],["queimadas","Identificação de áreas afetadas por incêndios.","Identification of wildfire-affected areas.","Identifique alterações na superfície, delimite áreas afetadas e avalie a exposição de infraestrutura e regiões prioritárias.","Identify surface changes, delimit affected areas and assess the exposure of infrastructure and priority regions."]].find(function(x){return x[0]===slug});var out=d?'<section class="wrap" style="padding-bottom:80px"><h2>'+esc(p(d.slice(1,3)))+'</h2><p class="lede">'+esc(p(d.slice(3)))+'</p></section>':"";if(slug==="enchentes"){out+='<section id="telas" class="wrap" style="padding-bottom:90px;scroll-margin-top:110px"><h2 class="h1" style="font-size:36px">'+p(["Da extensão da inundação aos seus impactos.","From flood extent to its impacts."])+'</h2><p class="lede">'+p(["Mapeamento de áreas inundadas, profundidade estimada, visualização 3D e exposição de edificações, população e ativos.","Flood extent mapping, estimated depth, 3D visualization and exposure of buildings, population and assets."])+'</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))">'+[["lovac-plat-rs-sar.webp","Observação por SAR · Rio Grande do Sul","SAR observation · Rio Grande do Sul","Mapeamento da extensão da inundação em escala estadual, mesmo sob nuvens e condições meteorológicas adversas.","Mapping flood extent at statewide scale, even under clouds and adverse weather."],["lovac-plat-lajeado-3d.webp","Profundidade da inundação em 3D","Flood depth in 3D","Visualização tridimensional do terreno e da profundidade estimada da água, permitindo identificar as áreas mais afetadas.","Three-dimensional view of the terrain and estimated water depth, revealing the most affected areas."],["lovac-plat-lajeado-edif.webp","Edificações expostas em 3D","Exposed buildings in 3D","Identificação de imóveis situados nas áreas inundadas, com visualização individual das edificações e de sua exposição à água.","Identification of properties within flooded areas, with individual visualization of buildings and their exposure to water."],["lovac-plat-central.webp","Central de monitoramento","Monitoring center","Indicadores de área inundada, profundidade da água, população atingida e perdas financeiras estimadas, organizados por região e bairro.","Indicators of flooded area, water depth, affected population and estimated financial losses, organized by region and district."]].map(function(x){return '<article class="card"><img src="/manus-storage/'+x[0]+'" style="width:100%;height:auto" alt="'+esc(p(x.slice(1,3)))+'"><h3>'+esc(p(x.slice(1,3)))+'</h3><p>'+esc(p(x.slice(3)))+'</p></article>'}).join("")+'</div></section><section class="wrap" style="padding-bottom:90px"><h2>'+p(["Recursos da plataforma","Platform capabilities"])+'</h2><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">'+[["Áreas de interesse","Areas of interest","Delimite regiões diretamente no mapa ou importe arquivos geoespaciais.","Delimit regions directly on the map or import geospatial files."],["Monitoramento SAR","SAR monitoring","Observe o território por radar, mesmo sob nuvens ou durante a noite.","Observe the territory by radar, even under clouds or at night."],["Extensão e profundidade","Extent and depth","Visualize áreas inundadas e estimativas da lâmina d’água.","View flooded areas and water-depth estimates."],["Visualização tridimensional","3D visualization","Analise o relevo e a distribuição da inundação em 3D.","Analyze relief and flood distribution in 3D."],["Evolução temporal","Temporal evolution","Compare diferentes observações para identificar o avanço ou recuo da água.","Compare different observations to identify the advance or retreat of water."],["Classificação de risco","Risk classification","Identifique áreas e ativos conforme a gravidade do evento.","Identify areas and assets according to event severity."],["Cobertura do solo","Land cover","Consulte informações territoriais integradas ao MapBiomas.","Consult territorial information integrated with MapBiomas."],["Impacto financeiro","Financial impact","Estime as perdas econômicas e as pessoas atingidas por região, bairro e ativo.","Estimate economic losses and affected people by region, district and asset."],["Dados populacionais","Population data","Estime a população atingida cruzando a mancha com domicílios e setores do Censo 2022 do IBGE.","Estimate the affected population by crossing the footprint with IBGE 2022 Census households and sectors."],["Níveis de alerta","Alert levels","Classifique a lâmina d’água em Atenção, Alerta, Inundação e Emergência.","Classify water depth as Attention, Alert, Flood and Emergency."],["Atualização contínua","Continuous updates","As áreas monitoradas são atualizadas automaticamente a cada novo ciclo de observação.","Monitored areas are updated automatically at each new observation cycle."],["Relatórios operacionais","Operational reports","Organize resultados e exporte informações para análise e documentação.","Organize results and export information for analysis and documentation."],["Observação por radar","Radar observation","Monitoramento territorial com tecnologia SAR.","Territorial monitoring with SAR technology."],["Independência de luz solar","Independent of sunlight","Aquisição de dados durante o dia, à noite e sob cobertura de nuvens.","Data acquisition during the day, at night and under cloud cover."],["Cobertura territorial","Territorial coverage","Análise de grandes extensões e identificação de áreas críticas.","Analysis of large extents and identification of critical areas."],["Inteligência aplicada","Applied intelligence","Informações geoespaciais organizadas para prevenção, gestão de riscos e resposta operacional.","Geospatial information organized for prevention, risk management and operational response."]].map(function(x){return '<article class="card"><h3>'+esc(p(x.slice(0,2)))+'</h3><p>'+esc(p(x.slice(2)))+'</p></article>'}).join("")+'</div></section>'}return out;}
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
      '<section class="wrap" style="padding-bottom:90px;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:60px;align-items:center">' +
      '<p style="font-size:20px;line-height:1.6;color:#dfe6f2;margin:0">' + esc(p(ev.observation)) + "</p>" +
      '<div class="card"><div style="font-weight:200;font-size:56px;line-height:1;letter-spacing:-.02em">' + esc(p(ev.metric)) + "</div>" +
      '<div class="mono" style="font-size:11px;letter-spacing:.12em;color:#7d8aa6;margin-top:10px">' + esc(p(ev.metricLabel)) + "</div></div></section>" +
      '<section class="wrap" style="padding-bottom:90px">' + sectLabel(p(tg.phasesTitle)) +
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))">' + phases + "</div></section>" +
      '<section class="wrap" style="padding-bottom:90px">' + sectLabel(p(tg.layersTitle)) +
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">' + layers + "</div></section>" +
      '<section class="wrap" style="padding-bottom:130px">' + sectLabel(p(tg.appsTitle)) +
      '<div style="display:flex;gap:12px;flex-wrap:wrap">' + apps + "</div></section>"
    );
  }

  function casesIndex() {
    var cards = CASES.map(c=>photoCard("/cases/"+c.slug,c.image,p(c.eyebrow),p(c.title),p(c.copy).slice(0,150)+"…",p(tg.openCase))).join("");
    return (
      '<section class="wrap" style="padding-top:150px;padding-bottom:40px">' +
      '<div class="eyebrow"><i class="dot"></i>' + esc(p(["ESTUDOS DE CASO · ICEYE", "CASE STUDIES · ICEYE"])) + "</div>" +
      '<h1 class="h1" style="font-size:clamp(22px,3.2vw,38px);line-height:1.14">' + esc(p(["Quando a água avança,", "When the water advances,"])) + '<br><span style="color:#a9c8ff">' + esc(p(["cada minuto de informação importa.", "every minute of information matters."])) + "</span></h1>" +
      '<p class="lede">' + esc(p(["Estudos públicos mostram como extensão, profundidade, cronologia e contexto transformam dados de satélite em decisão, de briefings de inundação a parcerias com seguradoras e governos. Cada case traz o PDF original.", "Public studies show how extent, depth, timeline and context turn satellite data into decisions, from flood briefings to partnerships with insurers and governments. Each case links to the original PDF."])) + "</p></section>" +
      '<section class="wrap" style="padding-bottom:120px"><div class="lv-photo-grid">' + cards + "</div></section>"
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
      '<section class="wrap" style="padding-bottom:40px;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:60px;align-items:start">' +
      "<div>" +
      '<p style="font-size:19px;line-height:1.65;color:#dfe6f2;margin:0 0 34px">' + esc(p(c.copy)) + "</p>" +
      ((DETAILS[c.slug] && DETAILS[c.slug].body) || []).map(function (s) {
        return '<div style="margin-bottom:30px"><div class="mono" style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#7fa6ff;margin-bottom:12px">' + esc(p(s.h)) + "</div>" +
          '<p style="font-size:16px;line-height:1.75;color:#b9c4dc;margin:0">' + esc(p(s.p)) + "</p></div>";
      }).join("") +
      (DETAILS[c.slug] && DETAILS[c.slug].quote ?
        '<blockquote style="margin:36px 0 0;padding:28px 30px;border-left:2px solid #7fa6ff;background:rgba(127,166,255,.06);border-radius:0 14px 14px 0">' +
        '<p style="font-size:19px;line-height:1.5;color:#fff;margin:0 0 16px;font-weight:300">“' + esc(p(DETAILS[c.slug].quote.t)) + '”</p>' +
        '<cite class="mono" style="font-style:normal;font-size:11px;letter-spacing:.1em;color:#9fb4dc">' + esc(p(DETAILS[c.slug].quote.a)) + "</cite></blockquote>"
        : "") +
      "</div>" +
      '<div class="card" style="position:sticky;top:100px"><div style="display:grid;grid-template-columns:1fr;gap:18px">' +
      (c.stats || []).map(function (s) { return metric(p(s.v), p(s.l)); }).join("") +
      "</div>" +
      (c.pdf ? '<a href="' + c.pdf + '" target="_blank" rel="noreferrer" class="btn-solid" style="margin-top:22px;width:100%;justify-content:center">' + esc(p(tg.pdf)) + " ↓</a>" : (c.src ? '<a href="' + c.src + '" target="_blank" rel="noreferrer" class="btn-line" style="margin-top:22px;width:100%;justify-content:center">' + esc(p(tg.extRef)) + " ↗</a>" : "")) +
      '<p class="mono" style="margin:14px 0 0;font-size:10px;line-height:1.6;letter-spacing:.08em;color:#586483">' + esc(p(c.pdf ? tg.pdfNote : tg.pdfSrcNote)) + "</p></div></section>" +
      '<section class="wrap" style="padding-bottom:120px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn-line" href="/cases">← ' + esc(p(tg.allcases)) + '</a> <a class="btn-solid" href="mailto:hello@lovac.space">' + esc(p(tg.talk)) + " ↗</a></section>"
    );
  }
  function metric(v, l) {
    return '<div><strong style="display:block;font-weight:200;font-size:30px;margin-bottom:4px">' + esc(v) + "</strong><span class=\"mono\" style=\"font-size:11px;letter-spacing:.1em;color:#6f7c99\">" + esc(l) + "</span></div>";
  }

const industryData=[["bancos","Bancos e crédito","Banking and credit","Proteja suas garantias. Identifique riscos antes que se transformem em inadimplência.","Protect collateral. Identify risks before they become defaults.","Inteligência territorial aplicada ao crédito","Monitoramento dos ativos, garantias e propriedades vinculados às operações financeiras, desde a concessão do crédito até sua liquidação.","Análise de risco territorial antes da concessão de crédito|Monitoramento de imóveis dados em garantia|Monitoramento de propriedades financiadas|Identificação de exposição a enchentes e incêndios|Identificação de alterações ambientais em propriedades rurais|Acompanhamento de obras financiadas|Monitoramento de carteiras de crédito imobiliário e rural|Subsídios para reavaliação de garantias|Indicadores de risco climático e ambiental|Identificação antecipada de potenciais impactos na capacidade de pagamento","Bancos, cooperativas de crédito, fundos de crédito e instituições de desenvolvimento","Diretorias de crédito, riscos, agronegócio, garantias e sustentabilidade","Licença anual, consultas via API e cobrança por ativo monitorado","Quanto vale identificar que uma garantia de R$ 50 milhões sofreu uma alteração relevante antes de renovar uma operação de crédito?","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Banking"],["seguros","Seguros e resseguros","Insurance and reinsurance","Conheça os riscos antes da apólice e a dimensão dos danos antes dos primeiros avisos de sinistro.","Understand risks before underwriting and damage before claims.","Inteligência territorial para seguros","Avaliação de exposição e danos ao longo do ciclo da apólice.","Análise territorial antes da emissão de apólices|Monitoramento de carteiras de imóveis segurados|Identificação de concentração geográfica de riscos|Estimativa preliminar de danos|Evidências complementares para regulação de sinistros|Identificação de possíveis inconsistências em sinistros|Monitoramento de profundidade, extensão e duração de inundações|Monitoramento de áreas agrícolas seguradas|Dados para desenvolvimento de seguros paramétricos|Apoio à precificação de riscos","Seguradoras, resseguradoras e corretoras","Diretorias de riscos, subscrição e sinistros","Licença anual, API e cobrança por evento","Quanto vale conhecer a dimensão dos danos antes dos avisos de sinistro?","https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Insurance"],["energia","Energia elétrica","Electric power","Proteja infraestruturas críticas e antecipe ameaças à continuidade das operações.","Protect critical infrastructure and operational continuity.","Continuidade do fornecimento","Monitoramento de redes e instalações de geração, transmissão e distribuição.","Monitoramento de linhas de transmissão|Monitoramento de subestações|Monitoramento de usinas hidrelétricas|Monitoramento de reservatórios|Identificação de exposição a inundações|Monitoramento de alterações nas faixas de servidão|Identificação de movimentações de terreno mediante análise interferométrica adequada|Monitoramento de parques solares e eólicos|Apoio à priorização de inspeções|Acompanhamento de obras de expansão energética","Geradoras, transmissoras e distribuidoras","Diretorias de operação, ativos e riscos","Licença anual por área ou ativo","Quanto custa uma interrupção evitável?","https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Energy"],["agro","Agronegócio","Agriculture","Conheça as condições do território que sustenta sua produção, seus investimentos e seus resultados.","Understand the land supporting production and investment.","Monitoramento de propriedades rurais","Observação territorial para apoiar decisões produtivas e ambientais.","Monitoramento de propriedades rurais|Identificação de áreas agrícolas inundadas|Monitoramento de alterações no uso do solo|Análise de exposição a riscos ambientais|Acompanhamento de áreas irrigadas e reservatórios|Verificação de áreas vinculadas ao crédito rural|Monitoramento ambiental de fornecedores|Apoio à avaliação de perdas agrícolas|Monitoramento de expansão de áreas produtivas|Relatórios territoriais para aquisição de propriedades","Produtores, cooperativas, tradings e agroindústrias","Diretorias agrícolas, riscos e sustentabilidade","Licença por propriedade ou área","Quanto vale antecipar riscos à produção?","https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Agro"],["mineracao","Mineração","Mining","Identifique alterações no terreno e monitore riscos ambientais e operacionais.","Identify terrain changes and operational risks.","Monitoramento de áreas de mineração","Observação de alterações territoriais e apoio a inspeções especializadas.","Monitoramento de barragens de rejeitos|Monitoramento de movimentações de terreno|Monitoramento de taludes|Acompanhamento de expansão de minas|Monitoramento de áreas interditadas|Monitoramento ambiental de concessões|Identificação de alterações associadas à mineração irregular|Monitoramento de áreas em recuperação ambiental|Identificação de inundações em áreas operacionais|Documentação histórica de alterações territoriais","Mineradoras e operadores de barragens","Diretorias de operação, segurança e meio ambiente","Licença por área e análises específicas","Quanto vale identificar uma alteração antes de uma interrupção?","https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Mining"],["petroleo-gas","Petróleo e gás","Oil and gas","Amplie a visibilidade sobre operações marítimas, instalações e corredores estratégicos.","Expand visibility over maritime operations and strategic facilities.","Visibilidade operacional","Monitoramento de instalações remotas e áreas marítimas.","Identificação de possíveis manchas de óleo no mar|Monitoramento de terminais petrolíferos|Monitoramento de áreas portuárias|Monitoramento de corredores de oleodutos e gasodutos|Acompanhamento de áreas operacionais|Identificação de alterações territoriais|Monitoramento de exposição a riscos naturais|Documentação de ocorrências ambientais|Apoio a operações de resposta a incidentes","Operadoras, concessionárias e terminais","Diretorias de operação, segurança e meio ambiente","Licença por área e coleta","Quanto vale reduzir a incerteza sobre ativos remotos?","https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Oil & Gas"],["rodovias-ferrovias","Rodovias e ferrovias","Roads and railways","Antecipe riscos aos corredores logísticos e reduza a exposição a interrupções.","Anticipate risks to transport corridors.","Disponibilidade dos corredores","Monitoramento de infraestrutura linear e eventos naturais.","Monitoramento de rodovias e ferrovias|Monitoramento de áreas sujeitas a inundações|Identificação de alterações em encostas|Monitoramento de faixas de domínio|Acompanhamento de obras|Identificação de alterações no entorno das concessões|Monitoramento de ocupações em áreas de interesse|Apoio à fiscalização de contratos de infraestrutura|Histórico de evolução física das obras|Priorização de inspeções técnicas","Concessionárias e operadores ferroviários","Diretorias de engenharia, operação e riscos","Licença por corredor","Quanto custa uma interdição prolongada?","https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Infrastructure"],["portos-logistica","Portos e logística","Ports and logistics","Monitore instalações, operações e ameaças que comprometem o fluxo de mercadorias.","Monitor threats to the flow of goods.","Continuidade logística","Observação de terminais e infraestrutura de acesso.","Terminais|Armazéns|Acessos rodoviários|Eventos naturais|Operações marítimas","Portos, terminais e operadores logísticos","Diretorias de operação e infraestrutura","Licença por instalação ou área","Quanto vale preservar o fluxo de mercadorias?","https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Logistics"],["saneamento","Saneamento","Water and sanitation","Proteja os recursos hídricos e a infraestrutura essencial ao abastecimento.","Protect water resources and essential infrastructure.","Segurança hídrica","Monitoramento de bacias e infraestrutura de abastecimento.","Monitoramento da extensão superficial de reservatórios|Monitoramento de bacias hidrográficas|Monitoramento de áreas de captação|Acompanhamento de inundações|Monitoramento de estações de tratamento expostas|Identificação de alterações no entorno de barragens|Monitoramento de áreas de proteção de mananciais|Apoio ao planejamento de contingência|Acompanhamento da expansão de obras de saneamento","Companhias de saneamento e concessionárias","Diretorias de operação e recursos hídricos","Licença anual por área","Quanto vale antecipar ameaças ao abastecimento?","https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Water"],["imobiliario","Mercado imobiliário","Real estate","Conheça os riscos que o endereço de um imóvel não revela.","Understand risks an address cannot reveal.","Proteção patrimonial","Análise territorial de imóveis e empreendimentos.","Análise territorial antes da aquisição de imóveis|Histórico de inundações|Exposição a riscos ambientais|Acompanhamento de empreendimentos imobiliários|Monitoramento de terrenos|Monitoramento de patrimônio de fundos imobiliários|Acompanhamento da expansão urbana|Identificação de alterações nas proximidades de ativos|Análise territorial para instalação de centros logísticos e industriais","Incorporadoras, gestoras e fundos imobiliários","Diretorias de investimento e riscos","Consultas e licença por carteira","Quanto vale conhecer o risco antes de adquirir um imóvel?","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Real Estate"],["esg","Fundos e investimentos ESG","ESG funds and investments","Transforme compromissos ambientais em resultados territorialmente verificáveis.","Turn environmental commitments into verifiable territorial results.","Evidências ambientais","Monitoramento territorial para apoiar diligência e acompanhamento de investimentos.","Monitoramento de projetos ambientais financiados|Verificação de compromissos de conservação florestal|Monitoramento de propriedades integrantes de fundos|Evidências complementares para auditorias ESG|Monitoramento ambiental de cadeias produtivas|Acompanhamento de projetos de recuperação ambiental|Monitoramento de ativos vinculados a títulos verdes|Produção de relatórios independentes de alterações territoriais|Apoio à verificação de projetos de créditos de carbono|Monitoramento de recursos destinados à conservação","Fundos, gestoras e investidores institucionais","Diretorias de investimentos e sustentabilidade","Licença por carteira ou área","Quanto vale comprovar territorialmente um investimento ambiental?","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC ESG"],["industria","Indústria","Industry","Proteja instalações, patrimônio e cadeias de abastecimento.","Protect facilities, assets and supply chains.","Continuidade produtiva","Monitoramento de instalações e ameaças externas.","Fábricas|Exposição a enchentes e incêndios|Acessos|Fornecedores|Obras","Indústrias e grupos empresariais","Diretorias de operação, patrimônio e riscos","Licença por instalação","Quanto custa uma parada de produção?","https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Industry"],["defesa","Defesa e fronteiras","Defence and borders","Amplie a capacidade de observação do território, de dia ou à noite.","Expand territorial observation day and night.","Observação territorial","Dados de radar para apoiar instituições autorizadas na observação do território.","Monitoramento de regiões fronteiriças|Observação de alterações territoriais|Monitoramento de infraestrutura estratégica|Monitoramento de áreas marítimas|Identificação de alterações físicas em áreas remotas|Apoio à fiscalização ambiental|Fornecimento de imagens SAR sob demanda|Capacidade dedicada de observação conforme contrato|Estudos de viabilidade de missões satelitais soberanas","Órgãos de defesa e segurança autorizados","Áreas de planejamento e inteligência geoespacial","Contratos institucionais por capacidade e área","Quanto vale ampliar a disponibilidade de informações territoriais?","https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Defense"],["defesa-civil","Defesa civil","Emergency management","Conheça a dimensão de um desastre enquanto ele acontece.","Understand disaster extent as it happens.","Resposta a desastres","Monitoramento de eventos naturais para apoiar preparação, resposta e recuperação.","Alertas antecipados de enchentes|Monitoramento da evolução das inundações|Extensão e profundidade da água|Identificação de imóveis atingidos|Identificação de hospitais, escolas e creches expostos|Monitoramento de rodovias, pontes e vias urbanas|Identificação de infraestrutura de energia e saneamento afetada|Apoio ao planejamento de evacuações|Relatórios de impacto econômico|Documentação técnica para recuperação e reconstrução","Defesas civis e órgãos de emergência","Coordenações de defesa civil e gestão de riscos","Licença anual e monitoramento por evento","Quanto vale conhecer a dimensão de um desastre a tempo de agir?","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Flood"],["meio-ambiente","Meio ambiente","Environment","Identifique alterações ambientais mesmo onde as nuvens impedem a observação convencional.","Identify environmental changes even under cloud cover.","Monitoramento ambiental","Observação de alterações na cobertura vegetal e apoio à fiscalização.","Monitoramento de desmatamento|Monitoramento de unidades de conservação|Identificação de abertura de novas estradas|Identificação de alterações associadas a atividades de mineração|Monitoramento de áreas de preservação permanente|Monitoramento de reservas legais|Monitoramento de concessões florestais|Verificação ambiental de fornecedores|Acompanhamento de áreas de reflorestamento|Monitoramento de projetos de conservação financiados","Órgãos ambientais e organizações de conservação","Diretorias de fiscalização e conservação","Licença por área monitorada","Quanto vale identificar alterações ambientais mais cedo?","https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Forest"],["gestao-publica","Gestão pública","Public administration","Transforme conhecimento territorial em melhores decisões para a população.","Turn territorial knowledge into better public decisions.","Planejamento territorial","Informações territoriais para apoiar investimentos e serviços públicos.","Infraestrutura|Habitação|Planejamento urbano|Riscos naturais|Recuperação e investimentos","Prefeituras, governos estaduais e consórcios públicos","Secretarias de planejamento, infraestrutura e meio ambiente","Licença anual territorial","Quanto vale direcionar recursos públicos com melhores evidências?","https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=70&fm=webp","LOVAC Public Management"]];
const divisions=[["corporate","LOVAC Corporate","Mercado empresarial","Proteção de investimentos, ativos e operações.",[["Mercado financeiro e investimentos",[0,1,10]],["Energia e recursos naturais",[2,4,5,8]],["Produção e indústria",[3,11]],["Infraestrutura e patrimônio",[6,7,9]]]],["government","LOVAC Government","Mercado público","Proteção da população, do território e da infraestrutura pública.",[["Defesa e segurança territorial",[12]],["Proteção da população",[13]],["Meio ambiente e recursos naturais",[14]],["Gestão e desenvolvimento público",[15]]]]];
function divisionHero(title,copy,img){return '<section class="sp-hero" style="position:relative;min-height:100vh;display:flex;align-items:flex-end;overflow:hidden"><img src="'+img+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,5,11,.45),rgba(4,5,11,.18) 35%,#04050b 100%)"></div><div class="wrap" style="position:relative;width:100%;padding-top:140px;padding-bottom:100px"><div class="eyebrow">LOVAC / INTELIGÊNCIA TERRITORIAL</div><h1 class="h1">'+esc(title)+'</h1><p class="lede">'+esc(copy)+'</p></div></section>'}
function photoCard(url,img,label,title,copy,action){return '<a class="lv-photo-card" href="'+esc(url)+'"><img src="'+esc(img)+'" alt="" loading="lazy" decoding="async"><div class="lv-photo-copy"><i></i><span class="lv-photo-label">'+esc(label)+'</span><h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p><span class="lv-photo-action">'+esc(action)+' ↗</span></div></a>'}
function sectorCard(a){return photoCard("/setores/"+a[0]+"/",a[12],a[13],p(a.slice(1,3)),p(a.slice(3,5)),p(["Conheça as soluções","Explore solutions"]))}
function governmentHero(d){const items=[{i:12,img:industryData[12][12],title:["Proteja o território nacional.","Protect national territory."],copy:["Observação territorial por radar satelital para apoiar órgãos públicos na proteção de fronteiras e infraestrutura estratégica.","Satellite radar observation to support public institutions in protecting borders and strategic infrastructure."]},{i:13,img:IMG.floodHealth,title:["Proteja a população antes, durante e depois dos desastres.","Protect communities before, during and after disasters."],copy:["Acompanhe a evolução das inundações, identifique áreas atingidas e priorize recursos de resposta e recuperação.","Track flood progression, identify affected areas and prioritize response and recovery resources."]},{i:14,img:IMG.deforestation,title:["Proteja as florestas mesmo sob as nuvens.","Protect forests even under cloud cover."],copy:["Identifique alterações na cobertura vegetal e apoie a fiscalização, a conservação e o acompanhamento de áreas protegidas.","Identify vegetation changes and support environmental oversight and conservation."]},{i:15,img:industryData[15][12],title:["Conheça o território para governar melhor.","Understand the territory to govern better."],copy:["Informações territoriais para planejar investimentos públicos, acompanhar obras e proteger serviços essenciais.","Territorial information to plan public investment, monitor works and protect essential services."]}];const first=items[0];return '<section class="lv-gov-hero"><img id="govHeroImage" class="lv-gov-bg" src="'+first.img+'" alt=""><div class="lv-gov-shade"></div><div class="wrap lv-gov-content"><div class="eyebrow">LOVAC GOVERNMENT / <span id="govHeroLabel">'+esc(p(industryData[first.i].slice(1,3)))+'</span></div><h1 class="h1" id="govHeroTitle">'+esc(p(first.title))+'</h1><p class="lede" id="govHeroCopy">'+esc(p(first.copy))+'</p><a class="btn-line" id="govHeroLink" href="/setores/'+industryData[first.i][0]+'/">'+p(["Conheça as soluções","Explore solutions"])+' ↗</a><div class="lv-government-cards lv-gov-selectors">'+items.map((v,k)=>{const a=industryData[v.i];return '<button type="button" class="lv-photo-card lv-gov-selector" aria-pressed="'+(k===0)+'" data-img="'+esc(v.img)+'" data-title="'+esc(p(v.title))+'" data-copy="'+esc(p(v.copy))+'" data-label="'+esc(p(a.slice(1,3)))+'" data-href="/setores/'+a[0]+'/"><img src="'+esc(v.img)+'" alt=""><div class="lv-photo-copy"><i></i><h2>'+esc(p(a.slice(1,3)))+'</h2><p>'+esc(p(a.slice(3,5)))+'</p></div></button>'}).join("")+'</div></div></section>'}
function divisionPage(d){const gov=d[0]==="government";const title=gov?p(["Conhecer o território. Proteger a população.","Understand the territory. Protect communities."]):p(["Antecipe riscos. Proteja seus investimentos.","Anticipate risks. Protect your investments."]);const intro=gov?p(["Inteligência territorial para governos, defesa civil e instituições públicas. Informações para planejar, fiscalizar e direcionar recursos onde são necessários.","Territorial intelligence for governments, civil protection and public institutions."]):p(["Inteligência territorial para empresas e instituições financeiras. Conheça a exposição de seus ativos, proteja garantias e reduza riscos à continuidade das operações.","Territorial intelligence for companies and financial institutions. Protect assets and operational continuity."]);const benefits=gov?[["Proteção da população","Apoio à preparação, resposta e recuperação de desastres."],["Gestão de recursos públicos","Evidências territoriais para priorizar investimentos e intervenções."],["Conservação e fiscalização","Acompanhamento de alterações ambientais e infraestrutura pública."]]:[["Proteção do capital","Avaliação territorial de garantias, investimentos e carteiras."],["Continuidade operacional","Monitoramento de ativos e exposição a eventos naturais."],["Eficiência das inspeções","Informações para direcionar equipes e reduzir incertezas."]];return (gov?governmentHero(d):divisionHero(d[1],title+" "+intro,industryData[0][12]))+'<section class="wrap" style="padding-top:64px;padding-bottom:80px"><div class="eyebrow">'+d[2]+'</div><h2 class="h1" style="font-size:38px">'+esc(title)+'</h2><p class="lede">'+esc(intro)+'</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:24px;margin:36px 0 60px">'+benefits.map(x=>'<article class="card"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join("")+'</div>'+(gov?'':d[4].map(g=>'<h2 style="margin:40px 0 24px">'+esc(g[0])+'</h2><div class="lv-photo-grid">'+g[1].map(i=>sectorCard(industryData[i])).join("")+'</div>').join(""))+'<h2>'+(gov?"Inteligência para decisões públicas":"Inteligência para decisões empresariais")+'</h2><p>'+(gov?"Conheça as modalidades de cobertura territorial para sua instituição.":"Conheça as modalidades de monitoramento por ativo, carteira ou área operacional.")+'</p><a class="btn-line" href="/#contact">'+(gov?"Fale com nossa equipe de atendimento governamental":"Fale com nossa equipe comercial")+' ↗</a></section>'}
function divisionIndex(){return divisionHero(p(["Encontre a divisão certa para sua organização","Find the right division for your organization"]),p(["Selecione seu mercado para conhecer as aplicações específicas.","Select your market to explore dedicated applications."]),IMG.hero)+'<section class="wrap" style="padding-top:60px;padding-bottom:80px"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:0">'+photoCard("/setores/corporate/",industryData[0][12],"Mercado empresarial","LOVAC Corporate","Para empresas, instituições financeiras e investidores.","Acessar Corporate")+photoCard("/setores/government/",IMG.floodHealth,"Mercado público","LOVAC Government","Para governos, municípios e instituições públicas.","Acessar Government")+'</div></section>'}
function solutionsIndex(){const cards=[["enchentes","Enchentes e desastres naturais","Floods and natural disasters",IMG.floodHealth,"Acompanhe extensão, profundidade e evolução das inundações.","Track flood extent, depth and progression."],["desmatamento","Florestas e desmatamento","Forests and deforestation",IMG.deforestation,"Identifique alterações na cobertura florestal.","Identify forest cover changes."],["queimadas","Incêndios e queimadas","Wildfires",IMG.wildfireHealth,"Identifique áreas afetadas e ativos expostos.","Identify affected areas and exposed assets."]];return divisionHero(p(["Soluções de inteligência territorial","Territorial intelligence solutions"]),p(["Monitoramento por radar satelital para antecipar riscos, proteger ativos e orientar decisões.","Satellite radar monitoring to anticipate risks, protect assets and support decisions."]),IMG.sar)+'<section class="wrap" style="padding-top:64px;padding-bottom:80px"><h2>'+p(["Monitoramento de eventos naturais","Natural hazard monitoring"])+'</h2><div class="lv-photo-grid">'+cards.map(a=>photoCard("/eventos/"+a[0],a[3],"LOVAC",p(a.slice(1,3)),p(a.slice(4,6)),p(["Conheça a solução","Explore solution"]))).join("")+'</div><h2 style="margin-top:64px">'+p(["Aplicações especializadas","Specialized applications"])+'</h2><div class="lv-photo-grid">'+[0,1,2,4,5,6,8,12,14].map(i=>sectorCard(industryData[i])).join("")+'</div><p><a href="/setores/">'+p(["Explore todos os setores","Explore all industries"])+' ↗</a></p></section>'}
function sectorsIndex(){return '<section class="wrap" style="padding-top:150px;padding-bottom:80px"><h1 class="h1">'+p(["Soluções por setor","Industry solutions"])+'</h1><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px">'+industryData.map(a=>'<a class="card" style="display:flex;flex-direction:column;text-decoration:none;overflow:hidden;padding:0" href="/setores/'+a[0]+'/"><img src="'+a[12]+'" alt="" loading="lazy" style="width:100%;height:180px;object-fit:cover"><div style="padding:24px;flex:1;display:flex;flex-direction:column"><h2>'+esc(p(a.slice(1,3)))+'</h2><p style="flex:1">'+esc(p(a.slice(3,5)))+'</p><span>'+p(["Conheça as soluções","Explore solutions"])+' ↗</span></div></a>').join("")+'</div></section>'}
const industryNotes={"mineracao":"O monitoramento interferométrico depende de validação geotécnica e complementa os instrumentos obrigatórios de segurança de barragens.","agro":"Integração com dados meteorológicos, imagens ópticas, informações agronômicas e bases fundiárias conforme o projeto.","esg":"Evidências territoriais complementam auditorias e não substituem certificações ambientais ou validação integral de créditos de carbono.","meio-ambiente":"Em março de 2026, a ICEYE anunciou uma solução de monitoramento de desmatamento para florestas tropicais.","defesa-civil":"Coberturas estaduais, municipais e regionais conforme a licença contratada."}; function industryPage(a){return '<section style="position:relative;min-height:100vh;display:flex;align-items:flex-end;overflow:hidden"><img src="'+a[12]+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div style="position:absolute;inset:0;background:linear-gradient(0deg,#04050b,transparent)"></div><div class="wrap" style="position:relative;width:100%;padding-top:140px;padding-bottom:100px"><div class="eyebrow">'+esc(a[13])+' / SETORES</div><h1 class="h1">'+esc(a[1])+'</h1><p style="font-size:24px;max-width:850px">'+esc(a[3])+'</p></div></section><section class="wrap" style="padding-top:60px;padding-bottom:80px"><h2>'+esc(a[5])+'</h2><p>'+esc(a[6])+'</p><h2>Aplicações e soluções</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px">'+a[7].split("|").map(t=>'<article class="card">'+esc(t)+'</article>').join("")+'</div><h2>Quem atendemos</h2><p>'+esc(a[8])+'</p><h2>Áreas de atuação</h2><p>'+esc(a[9])+'</p><h2>Modalidades de contratação</h2><p>'+esc(a[10])+'</p><h2>'+esc(a[11])+'</h2>'+(a[0]==="bancos"?'<p>A ICEYE desenvolveu uma solução destinada ao setor bancário, voltada à redução dos riscos de crédito decorrentes de catástrofes naturais.</p><a href="https://www.iceye.com/solutions/banking" target="_blank" rel="noopener">Conheça a solução ICEYE ↗</a>':'')+(industryNotes[a[0]]?'<p>'+esc(industryNotes[a[0]])+'</p>':'')+'<p><a class="btn-line" href="/#contact">Conheça as aplicações para o seu setor ↗</a></p><a href="/setores/">Todos os setores</a></section>'}
function nasaPage(){return '<section class="sp-hero" style="position:relative;min-height:78vh;box-sizing:border-box;display:flex;align-items:flex-end;padding:180px 40px 90px;overflow:hidden"><img src="https://images-assets.nasa.gov/image/as17-148-22727/as17-148-22727~large.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 48%"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,5,11,.25),rgba(4,5,11,.45) 40%,#04050b 100%)"></div><img src="https://www.nasa.gov/wp-content/themes/nasa/assets/images/nasa-logo.svg" alt="NASA" style="position:absolute;top:clamp(110px,17vh,180px);right:max(24px,calc((100% - 1160px)/2));width:clamp(80px,11vw,160px);height:auto;z-index:1"><div class="wrap" style="position:relative;width:100%;padding:0"><div class="eyebrow">NASA / ICEYE / CSDA</div><h1 class="h1">'+p(["Radar satelital a serviço da ciência da Terra.","Satellite radar supporting Earth science."])+'</h1><p style="font-size:20px;max-width:960px;color:#e0e8f5;line-height:1.7">'+p(["A ICEYE US fornece dados de radar de abertura sintética ao programa de aquisição de dados comerciais da NASA, complementando observações da Terra para pesquisa científica.","ICEYE US supplies synthetic aperture radar data to NASA’s commercial data acquisition program, complementing Earth observations for scientific research."])+'</p></div></section><section style="background:#e9edf2;color:#151d29"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));align-items:stretch;padding-top:0;padding-bottom:0;gap:0"><div style="padding:clamp(32px,5vw,72px) 32px 48px 0"><h2 style="font-weight:300;font-size:36px">'+p(["O programa de aquisição de dados comerciais da NASA","NASA commercial data acquisition program"])+'</h2><p style="color:#364354;line-height:1.75;max-width:850px">'+p(["O Commercial SmallSat Data Acquisition (CSDA) é um programa da NASA que integra dados de satélites comerciais às atividades de pesquisa em ciências da Terra. A iniciativa complementa as missões próprias da agência e amplia as possibilidades de observação da superfície terrestre.","NASA’s Commercial SmallSat Data Acquisition (CSDA) program integrates commercial satellite data into Earth science research. It complements the agency’s own missions and expands opportunities for observing the Earth’s surface."])+'</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:24px;margin:32px 0 0"><article style="border-top:1px solid #526b94;padding:24px 0"><h3 style="color:#243c59;font-size:21px;font-weight:400">'+p(["Observação contínua","Continuous observation"])+'</h3><p style="color:#364354;line-height:1.7">'+p(["Radar capaz de adquirir imagens de dia ou à noite, mesmo sob cobertura de nuvens.","Radar can acquire imagery day or night, even through cloud cover."])+'</p></article><article style="border-top:1px solid #526b94;padding:24px 0"><h3 style="color:#243c59;font-size:21px;font-weight:400">'+p(["Pesquisa científica","Scientific research"])+'</h3><p style="color:#364354;line-height:1.7">'+p(["Dados comerciais complementam as observações das missões científicas da NASA.","Commercial data complements observations from NASA scientific missions."])+'</p></article><article style="border-top:1px solid #526b94;padding:24px 0"><h3 style="color:#243c59;font-size:21px;font-weight:400">'+p(["Análise temporal","Temporal analysis"])+'</h3><p style="color:#364354;line-height:1.7">'+p(["Observações sucessivas ajudam a investigar mudanças na superfície terrestre.","Repeated observations help investigate changes in the Earth’s surface."])+'</p></article></div></div><figure style="margin:0;position:relative;min-height:360px;background:#101722"><img src="https://images-assets.nasa.gov/image/iss040e090540/iss040e090540~large.jpg" alt="" style="position:absolute;width:100%;height:100%;object-fit:cover"><figcaption style="position:absolute;bottom:0;left:0;right:0;padding:20px;background:#101722;color:white">NASA / '+p(["Observação da Terra","Earth observation"])+'</figcaption></figure></div></section><section style="background:#111923"><div class="wrap" style="padding-top:56px;padding-bottom:56px"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:24px;margin:0"><article class="card" style="padding:24px;border:0;border-left:1px solid #536070;background:transparent;border-radius:0;box-shadow:none"><div style="font-size:clamp(30px,3.5vw,48px);color:#a9c8ff;font-weight:200">'+p(["US$ 7 milhões","US$7 million"])+'</div><p style="color:#b9c4dc">'+p(["Limite por ordem no acordo de 2023","Per-order cap under the 2023 agreement"])+'</p></article><article class="card" style="padding:24px;border:0;border-left:1px solid #536070;background:transparent;border-radius:0;box-shadow:none"><div style="font-size:clamp(30px,3.5vw,48px);color:#a9c8ff;font-weight:200">'+p(["US$ 476 milhões","US$476 million"])+'</div><p style="color:#b9c4dc">'+p(["Teto coletivo do contrato de 2024","Shared ceiling of the 2024 contract"])+'</p></article><article class="card" style="padding:24px;border:0;border-left:1px solid #536070;background:transparent;border-radius:0;box-shadow:none"><div style="font-size:clamp(30px,3.5vw,48px);color:#a9c8ff;font-weight:200">'+p(["14","14"])+'</div><p style="color:#b9c4dc">'+p(["Pesquisadores principais na avaliação","Principal investigators in the evaluation"])+'</p></article></div></div></section><section class="wrap" style="padding-top:72px;padding-bottom:72px"><article style="max-width:960px;margin:0 0 48px;padding-bottom:32px;border-bottom:1px solid #354a6b"><h2 style="font-weight:300;font-size:30px">'+p(["Como a ICEYE foi selecionada","How ICEYE was selected"])+'</h2><p style="font-size:17px;line-height:1.8;color:#b9c4dc">'+p(["Em março de 2023, a NASA anunciou um acordo de aquisição com fornecedor único para dados SAR da ICEYE US, com vigência de cinco anos e limite de US$ 7 milhões por ordem. Em setembro de 2024, a ICEYE integrou o grupo de oito empresas selecionadas em uma contratação de múltiplos fornecedores.","In March 2023, NASA announced a five-year sole-source purchase agreement for ICEYE US SAR data, with a ceiling of US$7 million per order. In September 2024, ICEYE joined eight companies selected for a multiple-award contract."])+'</p><a href="https://www.nasa.gov/news-release/nasa-awards-agreement-for-synthetic-aperture-radar-commercial-data/" target="_blank" rel="noopener noreferrer">'+p(["Documento oficial da NASA","Official NASA document"])+' ↗</a></article><article style="max-width:960px;margin:0 0 48px;padding-bottom:32px;border-bottom:1px solid #354a6b"><h2 style="font-weight:300;font-size:30px">'+p(["Avaliação científica da tecnologia","Scientific evaluation"])+'</h2><p style="font-size:17px;line-height:1.8;color:#b9c4dc">'+p(["Quatorze pesquisadores principais e suas equipes avaliaram os dados ICEYE em áreas como recursos hídricos, ecossistemas, criosfera, dinâmica terrestre e riscos naturais. O relatório destacou a resolução espacial, a frequência de revisita e a rapidez de entrega, além de identificar oportunidades de melhoria na geolocalização.","Fourteen principal investigators and their teams evaluated ICEYE data across water resources, ecosystems, cryosphere, solid Earth and natural hazards. The report highlighted spatial resolution, revisit frequency and delivery speed while identifying geolocation improvement opportunities."])+'</p><a href="https://ntrs.nasa.gov/citations/20250004663" target="_blank" rel="noopener noreferrer">'+p(["Documento oficial da NASA","Official NASA document"])+' ↗</a></article><article style="max-width:960px;margin:0 0 48px;padding-bottom:32px;border-bottom:1px solid #354a6b"><h2 style="font-weight:300;font-size:30px">'+p(["Ampliação do programa em 2026","Program expansion in 2026"])+'</h2><p style="font-size:17px;line-height:1.8;color:#b9c4dc">'+p(["Após avaliação técnica, a NASA anunciou novos acordos de acesso a imagens SAR em fevereiro de 2026. Em junho, a ICEYE também integrou a relação de fornecedores existentes com novos produtos no programa CSDA.","Following technical evaluation, NASA announced new SAR imagery access agreements in February 2026. In June, ICEYE was also listed among existing suppliers with new products in the CSDA program."])+'</p><a href="https://science.nasa.gov/science-research/earth-science/csda-selects-eight-commercial-satellite-data-providers-for-on-ramp-2-contract-awards/" target="_blank" rel="noopener noreferrer">'+p(["Documento oficial da NASA","Official NASA document"])+' ↗</a></article><h2 style="font-weight:300;font-size:36px;margin-top:48px">'+p(["Evolução dos acordos","Agreement milestones"])+'</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:24px;margin:40px 0 80px">'+[[ "2023","Acordo de aquisição de dados SAR e primeira ordem de fornecimento.","SAR data acquisition agreement and initial order for data delivery.","https://www.nasa.gov/news-release/nasa-awards-agreement-for-synthetic-aperture-radar-commercial-data/"],["2024","Seleção para contrato coletivo com vigência até novembro de 2028.","Selection for a shared contract effective through November 2028.","https://www.nasa.gov/news-release/nasa-selects-companies-for-commercial-smallsat-services-award/"],["2026","Novo acordo de acesso a imagens SAR de alta resolução para ciência.","New agreement for access to high-resolution SAR imagery for science.","https://science.nasa.gov/science-research/earth-science/csda-program-announces-eight-new-data-agreements/"]].map(function(a){return '<article class="card" style="display:flex;flex-direction:column;height:100%;box-sizing:border-box;padding:32px;min-height:250px;background:#151e29;border:0;border-left:1px solid #536070;border-radius:0;box-shadow:none"><h2 style="font-size:clamp(42px,5vw,64px);font-weight:200;color:#a9c8ff;margin:0 0 24px">'+a[0]+'</h2><p style="flex:1;line-height:1.6;min-height:3.2em">'+esc(p(a.slice(1,3)))+'</p><a style="margin-top:auto;padding-top:24px;border-top:1px solid #354a6b;color:#d5e5ff" href="'+a[3]+'" target="_blank" rel="noopener noreferrer">'+p(["Fonte oficial NASA","Official NASA source"])+' ↗</a></article>'}).join("")+'</div></section><section style="background:#e9edf2;color:#151d29"><div class="wrap" style="padding-top:64px;padding-bottom:64px"><h2>'+p(["Aplicações científicas","Scientific applications"])+'</h2><p>'+p(["Os dados de radar satelital da ICEYE ampliam a capacidade de observação da Terra e apoiam pesquisas sobre mudanças ambientais, dinâmica da superfície terrestre e impactos de eventos naturais.","ICEYE satellite radar data expands Earth observation capabilities and supports research into environmental change, land surface dynamics and the impacts of natural events."])+'</p><a class="btn-line" style="color:#17283d;border-color:#536070" href="/setores">'+p(["Explore aplicações setoriais","Explore industry applications"])+' ↗</a></div></section>'}
  function route() {
    var path = location.pathname.replace(/\/+$/, "");
    var m;
    if(path === "/solucoes") return solutionsIndex(); if(path === "/setores") return divisionIndex(); if(path==="/setores/corporate")return divisionPage(divisions[0]);if(path==="/setores/government")return divisionPage(divisions[1]); if(path.startsWith("/setores/")){const a=industryData.find(x=>path==="/setores/"+x[0]);if(a)return industryPage(a); }
    if(path === "/projetos/nasa") return nasaPage();
    if ((m = path.match(/^\/eventos\/([a-z]+)$/)) && EVENTS[m[1]]) return eventPage(EVENTS[m[1]]) + eventExtras(EVENTS[m[1]]);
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
    document.querySelectorAll(".lv-gov-selector").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".lv-gov-selector").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));document.getElementById("govHeroImage").src=btn.dataset.img;document.getElementById("govHeroTitle").textContent=btn.dataset.title;document.getElementById("govHeroCopy").textContent=btn.dataset.copy;document.getElementById("govHeroLabel").textContent=btn.dataset.label;document.getElementById("govHeroLink").href=btn.dataset.href;}));var mt = document.getElementById("menuToggle"), mn = document.getElementById("mnav");
    if (mt && mn) mt.addEventListener("click", function () {
      var open = mn.classList.toggle("is-open");
      mt.setAttribute("aria-expanded", open ? "true" : "false");
    });
    var lt = document.getElementById("langToggle");
    if (lt) lt.addEventListener("click", function () {
      try { localStorage.setItem("lovac.site.lang", L() === "pt" ? "en" : "pt"); } catch (e) {}
      render();
    });
  }

  function init() {
    var st = document.createElement("style");
    st.textContent = CSS + ".lv-photo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin:24px 0 48px}.lv-photo-card{position:relative;isolation:isolate;display:flex;align-items:flex-end;justify-content:center;min-height:460px;aspect-ratio:3/4;overflow:hidden;text-decoration:none!important;color:white!important;background:#101923;border:0;border-radius:0}.lv-photo-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s ease}.lv-photo-card:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.04) 10%,rgba(0,0,0,.18) 35%,rgba(0,0,0,.8) 78%,rgba(0,0,0,.92));z-index:0}.lv-photo-copy{position:relative;z-index:1;text-align:center;width:100%;padding:32px 24px 48px;box-sizing:border-box}.lv-photo-copy i{display:block;width:24px;height:2px;background:#a9c8ff;margin:0 auto 16px}.lv-photo-label{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#d1deef}.lv-photo-copy h2{font-size:clamp(23px,2.5vw,34px);font-weight:400;line-height:1.15;margin:12px 0;color:#fff}.lv-photo-copy p{font-size:14px;line-height:1.55;color:#e1e7ef;margin:0 auto 18px;max-width:280px}.lv-photo-action{font-size:12px;color:#c6dcff}.lv-photo-card:hover>img,.lv-photo-card:focus-visible>img{transform:scale(1.045)}@media(max-width:850px){.lv-photo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lv-photo-card{min-height:400px}}@media(max-width:540px){.lv-photo-grid{grid-template-columns:1fr}.lv-photo-card{min-height:390px;aspect-ratio:4/5}}@media(prefers-reduced-motion:reduce){.lv-photo-card>img{transition:none}}";
    st.textContent += ".lv-government-overlap{position:relative;z-index:2;margin-top:-110px!important;padding-bottom:0}.lv-government-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0}.lv-government-cards .lv-photo-card{min-height:360px;aspect-ratio:3/4}.lv-government-cards .lv-photo-copy{padding:24px 16px 28px}.lv-government-cards .lv-photo-copy h2{font-size:clamp(20px,2vw,28px)}@media(max-width:850px){.lv-government-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.lv-government-overlap{margin-top:-65px!important}}@media(max-width:540px){.lv-government-cards{grid-template-columns:1fr}.lv-government-overlap{margin-top:-35px!important}}"; st.textContent += ".lv-gov-hero{position:relative;isolation:isolate;min-height:85vh;padding:130px 0 0;box-sizing:border-box;overflow:visible}.lv-gov-bg,.lv-gov-shade{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1}.lv-gov-shade{background:linear-gradient(180deg,rgba(4,5,11,.55),rgba(4,5,11,.35) 35%,#04050b 100%)}.lv-gov-content{position:relative}.lv-gov-content .h1{font-size:clamp(32px,4.6vw,64px);max-width:960px;margin:16px 0}.lv-gov-content .lede{max-width:850px;min-height:3em;margin-bottom:24px}.lv-gov-selectors{margin-top:36px;transform:translateY(24px)}.lv-gov-selectors .lv-gov-selector{font:inherit;cursor:pointer;width:100%;min-height:260px;aspect-ratio:4/5;max-height:340px;border:1px solid transparent}.lv-gov-selectors .lv-gov-selector[aria-pressed=true]{border-color:#a9c8ff}.lv-gov-selectors .lv-photo-copy p{font-size:13px}.lv-gov-selectors .lv-photo-copy h2{font-size:clamp(19px,2vw,26px)}@media(max-width:850px){.lv-gov-hero{padding-top:110px}.lv-gov-selectors{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:540px){.lv-gov-selectors .lv-gov-selector{min-height:200px;aspect-ratio:auto}.lv-gov-selectors .lv-photo-copy{padding:16px 10px}.lv-gov-selectors .lv-photo-copy p{display:none}}"; document.head.appendChild(st);
    if (!document.getElementById("app")) {
      var d = document.createElement("div"); d.id = "app"; document.body.appendChild(d);
    }
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
