/* Alianças: situações com imagem de radar, valor estratégico e "Para equipes técnicas" (PT e ES).
   Vem depois da apresentação (material.js): o gestor entende o negócio e o técnico aprofunda na mesma página.
   Página sem dados aqui não muda. Textos equivalentes têm o mesmo tamanho (±10%): node aliancas/validar.cjs. */
(function () {
  "use strict";
  var es = false;
  var L = function (a) { return a[es ? 1 : 0]; };
  var esc = function (x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var e = function (a) { return esc(L(a)); };
  var FI = "https://www.iceye.com/solutions/flood-insights";

  /* Ficha do Flood Insights, conferida na página da ICEYE em 28/12/2026: [momento, dado, prazo, detalhe] */
  var FLOOD = {
    r: [[["Antes", "Antes"], ["Previsão da área que pode alagar", "Pronóstico de la zona inundable"], ["Duas vezes ao dia, até 4 dias antes", "Dos veces al día, hasta 4 días antes"], ["Modelos globais do tempo, propensão a cheias e histórico de observações", "Modelos globales del tiempo, propensión a crecidas e historial observado"]],
      [["Durante", "Durante"], ["Extensão e profundidade da água", "Extensión y profundidad del agua"], ["Atualização a cada 3 horas", "Actualización cada 3 horas"], ["Evolução da água, área acumulada e cobertura das observações de radar", "Evolución del agua, zona acumulada y cobertura de la observación por radar"]],
      [["Depois", "Después"], ["Extensão e profundidade máximas", "Extensión y profundidad máximas"], ["Até 24 horas após o pico da cheia", "Hasta 24 horas tras el pico"], ["Por edificação, em mapa com cerca de 3 a 5 metros por pixel e notas técnicas", "Por edificio, en un mapa de unos 3 a 5 metros por píxel y con notas técnicas"]]],
    f: [[["Formatos", "Formatos"], ["GeoTIFF e GeoJSON, prontos para SIG", "GeoTIFF y GeoJSON, listos para SIG"]], [["Acesso", "Acceso"], ["Painel na web ou integração por API", "Panel web o integración por API"]], [["Cobertura", "Cobertura"], ["Américas, Europa e Ásia-Pacífico", "América, Europa y Asia-Pacífico"]]],
    s: ["ICEYE, Flood Insights. Prazos e cobertura dependem do evento e do contrato", "ICEYE, Flood Insights. Los plazos y la cobertura dependen del evento y del contrato"]
  };

  var D = {
    "credito-seguros": {
      /* [título, situação, o que o satélite mostra, o que a equipe faz, legenda, marcações [x, y, larg, alt, rótulo, cor], caso real] */
      s: [[["Seguro por nível de água", "Seguro por nivel de agua"],
          ["A apólice prevê pagamento se a água passar de um nível combinado no endereço.", "La póliza prevé el pago si el agua supera un nivel acordado en la dirección asegurada."],
          ["A profundidade em tons de azul e um ponto colorido em cada construção atingida.", "La profundidad en tonos de azul y un punto de color en cada construcción afectada."],
          ["Compara a medida com a regra da apólice e reúne a prova para decidir o pagamento.", "Compara la medida con la regla de la póliza y reúne la prueba para decidir el pago."],
          ["Charleston, EUA, 2026", "Charleston, EE. UU., 2026"], [[60, 13, 26, 28, ["Atingidos", "Afectados"], "r"], [18, 48, 36, 26, ["Água", "Agua"], ""]]],
        [["Banco e suas garantias", "Banco con sus garantías"],
          ["O rio subiu no centro da cidade, onde o banco tem dezenas de imóveis em garantia.", "El río subió en el centro de la ciudad, donde el banco tiene decenas de garantías."],
          ["Cada prédio com uma cor: do amarelo, menos atingido, ao vermelho, mais atingido.", "Cada edificio con un color: del amarillo, menos afectado, al rojo, el más afectado."],
          ["Procura os clientes dos prédios em vermelho e oferece apoio antes de haver atraso.", "Busca a los clientes de los edificios en rojo y ofrece apoyo antes de que haya atraso."],
          ["Shrewsbury, Reino Unido, 2021", "Shrewsbury, Reino Unido, 2021"], [[60, 58, 33, 36, ["Centro atingido", "Centro afectado"], "r"]]],
        [["Tokio Marine, no Japão", "Tokio Marine, en Japón"],
          ["Após enchentes severas no Japão, a seguradora precisava avaliar danos com rapidez.", "Tras graves inundaciones en Japón, la aseguradora debía evaluar daños con rapidez."],
          ["A água em azul e cada prédio atingido com uma cor, mesmo sob nuvens ou à noite.", "El agua en azul y cada edificio afectado con un color, incluso con nubes o de noche."],
          ["Avalia danos a distância, com menos custo de vistoria e pagamento mais rápido.", "Evalúa daños a distancia, con menor costo de inspección y con pagos más rápidos."],
          ["Miyazaki, Japão, setembro de 2022", "Miyazaki, Japón, septiembre de 2022"], [], "/cases/tokio-marine/"]],
      v: [["A exposição territorial é uma variável financeira. O projeto põe bancos, seguradoras e empresas diante do mesmo mapa, com evidências para crédito, subscrição, sinistros e renegociação.", "La exposición territorial es una variable financiera. El proyecto pone a bancos, aseguradoras y empresas ante el mismo mapa, con evidencias para crédito, suscripción, siniestros y renegociación."],
        ["Isso permite negociar soluções coletivas de proteção financeira, ampliar o acesso a seguros adequados e apoiar a continuidade das empresas e de suas cadeias produtivas.", "Esto permite negociar soluciones colectivas de protección financiera, ampliar el acceso a seguros adecuados y apoyar la continuidad de las empresas y de sus cadenas productivas."]],
      t: FLOOD,
      p: [[["Localizar", "Localizar"], ["Cada garantia e cada contrato autorizado recebem um ponto no mapa.", "Cada garantía y cada contrato autorizado reciben un punto en el mapa."]],
        [["Cruzar", "Cruzar"], ["Os pontos são comparados com a extensão e a profundidade da água.", "Los puntos se comparan con la extensión y la profundidad del agua."]],
        [["Classificar", "Clasificar"], ["Cada ativo recebe um grau de exposição, revisto por um analista.", "Cada activo recibe un grado de exposición, revisado por un analista."]],
        [["Somar", "Sumar"], ["Os valores expostos são reunidos por operação, produto ou região.", "Los valores expuestos se reúnen por operación, producto o región."]]],
      a: [[["Concessão de crédito", "Concesión de crédito"], ["O imóvel é financiado sem que se conheça a exposição a inundações.", "El inmueble se financia sin que se conozca su exposición al agua."], ["Cruzar a carteira com o mapa de risco e o histórico, antes da concessão.", "Cruzar la cartera con el mapa de riesgo y el historial, antes de conceder."]],
        [["Garantias e inadimplência", "Garantías y morosidad"], ["O evento desvaloriza a garantia, interrompe a receita e eleva o atraso.", "El evento devalúa la garantía, corta los ingresos y eleva la morosidad."], ["Identificar os clientes atingidos para priorizar a reavaliação e o apoio.", "Identificar a los clientes afectados para priorizar revaluación y apoyo."]],
        [["Vistorias e sinistros", "Inspecciones y siniestros"], ["A vistoria é lenta e cara quando há milhares de imóveis sem acesso.", "La inspección es lenta y cara con miles de inmuebles sin acceso."], ["Fazer a triagem a distância, com a profundidade estimada da água.", "Hacer la clasificación a distancia, con la profundidad estimada."]]],
      o: [[["Mapa da carteira e das garantias", "Mapa de la cartera y las garantías"], ["Exposição financeira, com os valores fornecidos", "Exposición financiera, con los valores aportados"], ["Lista de ativos potencialmente atingidos", "Lista de activos potencialmente afectados"], ["Registros de inundação", "Registros de inundación"], ["Apoio a provisões e testes de estresse", "Apoyo a provisiones y pruebas de estrés"], ["Relatórios e integração por API", "Informes e integración por API"]],
        [["Tempo de triagem", "Tiempo de clasificación"], ["Ativos com exposição conhecida", "Activos con exposición conocida"], ["Vistorias direcionadas", "Inspecciones dirigidas"], ["Volume da carteira exposta", "Volumen de cartera expuesta"], ["Prazo de análise de sinistros", "Plazo de análisis de siniestros"], ["Custo por ativo monitorado", "Costo por activo monitoreado"]]],
      l: [["O resultado apoia a subscrição e a análise de crédito. A decisão continua com a equipe da instituição.", "El resultado apoya la suscripción y el análisis de crédito. La decisión sigue en manos de la institución."],
        ["No seguro paramétrico, o gatilho de pagamento depende da apólice e dos critérios acordados.", "En el seguro paramétrico, el disparador del pago depende de la póliza y de los criterios acordados."],
        ["Valor exposto não é perda. A perda depende da vistoria, do contrato e do dano em cada imóvel.", "Valor expuesto no es pérdida. La pérdida depende de la inspección, del contrato y del daño en cada inmueble."]]
    }
  };

  var CSS = ".tq-s{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin-top:30px}.tq-s article{display:flex;flex-direction:column;min-width:0}.tq-img{position:relative;border-radius:12px;overflow:hidden;background:#dfe5ea}.tq-img img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}.tq-mk{position:absolute;border:2px solid #1689c4;border-radius:4px}.tq-mk span{position:absolute;left:-2px;bottom:100%;white-space:nowrap;background:#1689c4;color:#fff;font-size:12px;line-height:1.2;padding:4px 7px;border-radius:4px 4px 4px 0}.tq-mk.r{border-color:#c93f2b}.tq-mk.r span{background:#c93f2b}" +
    ".lv-alliance .tq-cap{font-size:12.5px;color:#9fb0c9;margin:10px 0 0;line-height:1.5}.lv-alliance .tq-s h3{font-size:20px;font-weight:500;margin:16px 0 4px;color:#fff}.tq-s dl{margin:0}.tq-s dt{color:#8fb9d6;font-size:13px;margin:12px 0 2px}.tq-s dd{margin:0;color:#e3e9f3;font-size:16px;line-height:1.55}.tq-s dt.d{color:#86cf8f}.tq-s dd.d{color:#c9ecd7}.tq-s a{display:inline-block;margin-top:14px;color:#9ec5ff;font-size:15px}" +
    ".al-hero a.tq-top{display:inline-block;margin-top:10px;padding:0 0 4px;color:#cfe3ff;font-size:16px;text-decoration:none!important;border-bottom:1px solid rgba(207,227,255,.5)}.al-hero a.tq-top:hover{color:#fff;border-color:#fff}" +
    ".tq{background:#0a1522;border-top:1px solid #21364f;border-bottom:1px solid #21364f;margin-top:0;scroll-margin-top:0}.tq>.wrap{padding-top:70px!important;padding-bottom:70px!important}.lv-alliance .tq h2{margin:8px 0 14px}.lv-alliance .tq h3{font-size:clamp(21px,2.2vw,27px);font-weight:400;margin:54px 0 20px;color:#fff}.tq .al-label{color:#a9e3ed;font-size:14px}.lv-alliance .tq-lead{max-width:860px;font-size:18px}.lv-alliance .tq-lead a,.lv-alliance .tq-src a{color:#9ec5ff}" +
    ".tq table{width:100%;border-collapse:collapse;text-align:left}.tq thead th{font-weight:400;font-size:13.5px;color:#8fb9d6;padding:0 22px 12px 0;border-bottom:1px solid #2c4562}.tq tbody th,.tq td{vertical-align:top;padding:18px 22px 18px 0;border-bottom:1px solid #20344c;font-size:16px;line-height:1.5;color:#d2daea;font-weight:400}.tq tbody th{color:#a9e3ed;font-weight:500;white-space:nowrap}.tq tbody td{text-wrap:balance}.tq td.k{color:#fff;font-weight:500}.tq td.g{color:#c9ecd7}" +
    ".tq-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin:24px 0 0}.tq-f dt{color:#8fb9d6;font-size:13.5px}.tq-f dd{margin:4px 0 0;color:#fff;font-size:16px;line-height:1.5}.lv-alliance .tq-src{font-size:12.5px;line-height:1.55;color:#9fb0c9;margin:20px 0 0}" +
    ".tq-p{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px;counter-reset:q}.tq-p li{margin:0;padding-top:18px;border-top:2px solid #74c2cf;counter-increment:q}.tq-p strong{display:block;color:#fff;font-weight:500;font-size:18px;margin-bottom:6px}.tq-p strong:before{content:counter(q) '. ';color:#a9e3ed}.tq-p span{color:#d2daea;font-size:16px;line-height:1.55}" +
    ".tq-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px}.tq-2 ul,.tq-l{list-style:none;margin:0;padding:0}.tq-2 li{margin:0;padding:12px 0;border-bottom:1px solid #20344c;color:#d2daea;font-size:16px;line-height:1.5}.tq-l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}.tq-l li{margin:0;padding-left:18px;border-left:2px solid #f0b84a;color:#d2daea;font-size:16px;line-height:1.55}" +
    "@media(max-width:1000px){.tq-s{grid-template-columns:1fr;gap:44px}.tq-p{grid-template-columns:1fr 1fr}.tq-l{grid-template-columns:1fr}}" +
    "@media(max-width:700px){.tq>.wrap{padding-top:46px!important;padding-bottom:46px!important}.tq-f,.tq-p,.tq-2{grid-template-columns:1fr}.tq thead{display:none}.tq tbody th,.tq td{display:block;border:0;padding:0 0 8px}.tq tr{display:block;padding:18px 0 10px;border-bottom:1px solid #20344c}.tq td[data-c]:before{content:attr(data-c);display:block;color:#8fb9d6;font-size:13px;font-weight:400}}";

  var table = function (head, rows, cls) {
    return "<table><thead><tr>" + head.map(function (h) { return '<th scope="col">' + e(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) {
      return "<tr>" + r.map(function (c, i) { return i ? '<td class="' + (cls[i] || "") + '" data-c="' + e(head[i]) + '">' + e(c) + "</td>" : '<th scope="row">' + e(c) + "</th>"; }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
  };
  var ul = function (cls, a) { return '<ul class="' + cls + '">' + a.map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ul>"; };

  window.LovacTecnico = {
    has: function (slug) { return !!D[slug]; },
    /* atalho no topo, para o técnico ir direto */
    link: function (slug, s) { es = s; return D[slug] ? '<a class="tq-top" href="#tecnico">' + L(["Ir para as especificações técnicas", "Ir a las especificaciones técnicas"]) + " ↓</a>" : ""; },
    situations: function (slug, s) {
      es = s; var d = D[slug]; if (!d) return "";
      var lb = [["A situação", "La situación"], ["O que o satélite mostra", "Lo que muestra el satélite"], ["O que a equipe faz", "Lo que hace el equipo"]];
      return "<style>" + CSS + '</style><section class="al-block tq-sit"><h2>' + L(["Imagine esta situação", "Imagine esta situación"]) + '</h2><div class="tq-s">' + d.s.map(function (x, i) {
        return '<article><div class="tq-img"><img src="/midia/aliancas/' + slug + "/exemplo-" + (i + 1) + '.webp?v=2" width="1200" height="675" alt="' + e(x[4]) + '" loading="lazy" decoding="async">' +
          x[5].map(function (m) { return '<div class="tq-mk ' + m[5] + '" style="left:' + m[0] + "%;top:" + m[1] + "%;width:" + m[2] + "%;height:" + m[3] + '%"><span>' + e(m[4]) + "</span></div>"; }).join("") +
          '</div><p class="tq-cap">' + e(x[4]) + L([". Imagem: ICEYE.", ". Imagen: ICEYE."]) + "</p><h3>" + e(x[0]) + "</h3><dl>" +
          lb.map(function (l, j) { var c = j === 2 ? ' class="d"' : ""; return "<dt" + c + ">" + L(l) + "</dt><dd" + c + ">" + e(x[j + 1]) + "</dd>"; }).join("") + "</dl>" +
          (x[6] ? '<a href="' + x[6] + '">' + L(["Caso real: ler o estudo", "Caso real: leer el estudio"]) + " ↗</a>" : "") + "</article>";
      }).join("") + "</div></section>";
    },
    value: function (slug, s) {
      es = s; var d = D[slug]; if (!d) return "";
      return '<div class="al-highlight tq-v"><h2>' + L(["O valor estratégico da aliança", "El valor estratégico de la alianza"]) + "</h2>" + d.v.map(function (x) { return "<p>" + e(x) + "</p>"; }).join("<br>") + "</div>";
    },
    tech: function (slug, s) {
      es = s; var d = D[slug]; if (!d) return ""; var t = d.t;
      var h = function (a) { return "<h3>" + L(a) + "</h3>"; };
      return '<section class="tq" id="tecnico"><div class="wrap al-detail"><span class="al-label">' + L(["Para equipes técnicas", "Para equipos técnicos"]) + "</span><h2>" + L(["Especificações técnicas", "Especificaciones técnicas"]) + '</h2><p class="tq-lead">' +
        L(['Que dados chegam, como são processados e até onde vai o resultado. O funcionamento do radar está em <a href="/tecnologia/sar/">Tecnologia</a>.', 'Qué datos llegan, cómo se procesan y hasta dónde alcanza el resultado. El funcionamiento del radar está en <a href="/tecnologia/sar/">Tecnología</a>.']) + "</p>" +
        h(["Dados de enchente", "Datos de inundación"]) + table([["Momento", "Momento"], ["Dado", "Dato"], ["Prazo", "Plazo"], ["Detalhe", "Detalle"]], t.r, ["", "k"]) +
        '<dl class="tq-f">' + t.f.map(function (x) { return "<div><dt>" + e(x[0]) + "</dt><dd>" + e(x[1]) + "</dd></div>"; }).join("") + '</dl><p class="tq-src">' + L(["Fonte: ", "Fuente: "]) + '<a href="' + FI + '" target="_blank" rel="noopener noreferrer">' + e(t.s) + " ↗</a></p>" +
        h(["Como os dados são processados", "Cómo se procesan los datos"]) + '<ol class="tq-p">' + d.p.map(function (x) { return "<li><strong>" + e(x[0]) + "</strong><span>" + e(x[1]) + "</span></li>"; }).join("") + "</ol>" +
        h(["Onde a análise entra na operação", "Dónde entra el análisis en la operación"]) + table([["Etapa", "Etapa"], ["O problema", "El problema"], ["Como resolvemos", "Cómo lo resolvemos"]], d.a, ["", "", "g"]) +
        '<div class="tq-2"><div>' + h(["Entregáveis previstos", "Entregables previstos"]) + ul("", d.o[0]) + "</div><div>" + h(["Indicadores de resultado", "Indicadores de resultados"]) + ul("", d.o[1]) + "</div></div>" +
        h(["Limites do resultado", "Límites del resultado"]) + ul("tq-l", d.l) + "</div></section>";
    }
  };
})();
