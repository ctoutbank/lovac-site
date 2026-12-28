/* Alianças: conteúdo acrescentado depois do que a página já tem, sem mexer nele (pedido do responsável em 28/12/2026):
   o que você recebe, situações com imagem de radar, valor estratégico e "Para equipes técnicas" (PT e ES).
   Vale para as dez páginas; a tabela técnica muda com o assunto: enchente (FLOOD), floresta (FOREST) ou modos de imagem (modes). Textos equivalentes têm o mesmo tamanho: node aliancas/validar.cjs. */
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
    f: [[["Formatos", "Formatos"], ["GeoTIFF e GeoJSON, prontos para SIG", "GeoTIFF y GeoJSON, listos para SIG"]], [["Acesso", "Acceso"], ["Painel na web ou integração por API", "Panel web o integración por API"]], [["Regiões", "Regiones"], ["Américas, Europa e Ásia-Pacífico", "América, Europa y Asia-Pacífico"]]],
    s: ["ICEYE, Flood Insights. Prazos e cobertura dependem do evento e do contrato", "ICEYE, Flood Insights. Los plazos y la cobertura dependen del evento y del contrato"]
  };

  /* Monitoramento de florestas, conferido na página da ICEYE em 28/12/2026 */
  var FOREST = {
    h: ["Dados de floresta", "Datos de bosque"],
    r: [[["Antes", "Antes"], ["Imagem de referência da área", "Imagen de referencia del área"], ["No início do acompanhamento", "Al inicio del seguimiento"], ["Mostra a cobertura antes da mudança e serve de base para a comparação", "Muestra la cobertura antes del cambio y sirve de base para comparar"]],
      [["Detecção", "Detección"], ["Novas áreas de mata aberta", "Nuevas áreas de bosque abierto"], ["Alertas em questão de horas", "Alertas en cuestión de horas"], ["Aberturas sucessivas, observadas de dia ou de noite, sob nuvens e fumaça", "Aperturas sucesivas, observadas de día o de noche, bajo nubes y humo"]],
      [["Depois", "Después"], ["Imagens de antes e depois", "Imágenes de antes y después"], ["A cada mudança detectada", "Con cada cambio detectado"], ["Registro que pode ser auditado e usado em relatórios e na fiscalização", "Registro que puede auditarse y usarse en informes y en inspecciones"]]],
    f: [[["Observação", "Observación"], ["Radar, sem depender de sol ou céu limpo", "Radar, sin depender de sol ni cielo limpio"]], [["Escala", "Escala"], ["Várias áreas protegidas ou grandes regiões ao mesmo tempo", "Varias áreas protegidas o grandes regiones a la vez"]], [["Uso em campo", "Uso en campo"], ["Conferência de licenças e envio de equipes", "Verificación de permisos y envío de equipos"]]],
    s: [[["ICEYE, Deforestation Solution", "ICEYE, Deforestation Solution"], "https://www.iceye.com/solutions/government/deforestation"], [["Comunicado de 3 de março de 2026", "Comunicado del 3 de marzo de 2026"], "https://www.iceye.com/newsroom/press-releases/iceye-launches-deforestation-monitoring-solution-to-accelerate-enforcement-against-illegal-tropical-forest-loss"]],
    n: ["Prazos e cobertura dependem da região e do contrato.", "Los plazos y la cobertura dependen de la región y del contrato."]
  };

  /* Modos de imagem, conferidos na página da ICEYE em 28/12/2026; u = para que cada modo serve no assunto da página (Scan, Strip, Spot, Dwell) */
  var modes = function (u) {
    return {
      h: ["Modos de imagem por radar", "Modos de imagen por radar"],
      c: [["Modo", "Modo"], ["Neste projeto", "En este proyecto"], ["Resolução no solo", "Resolución en el suelo"], ["Área por imagem", "Área por imagen"]],
      r: [[["Scan", "Scan"], u[0], ["15 ou 27 metros", "15 o 27 metros"], ["De 100 × 100 km a 200 × 600 km", "De 100 × 100 km a 200 × 600 km"]],
        [["Strip", "Strip"], u[1], ["3 metros", "3 metros"], ["30 × 50 km", "30 × 50 km"]],
        [["Spot", "Spot"], u[2], ["Até 50 centímetros", "Hasta 50 centímetros"], ["Até 15 × 15 km", "Hasta 15 × 15 km"]],
        [["Dwell", "Dwell"], u[3], ["25 cm, 50 cm ou 1 metro", "25 cm, 50 cm o 1 metro"], ["5 × 5 km", "5 × 5 km"]]],
      f: [[["Formatos", "Formatos"], ["GeoTIFF e NITF; SICD e SIDD para dados SAR", "GeoTIFF y NITF; SICD y SIDD para datos SAR"]], [["Acervo", "Archivo"], ["60 mil imagens, com catálogo no padrão STAC", "60 mil imágenes, con catálogo en estándar STAC"]], [["Acesso", "Acceso"], ["Pedido, situação e entrega de imagens por API", "Pedido, estado y entrega de imágenes por API"]]],
      s: [[["ICEYE, modos de imagem", "ICEYE, modos de imagen"], "https://www.iceye.com/defense-and-intelligence/imaging-modes"], [["API e acervo", "API y archivo"], "https://www.iceye.com/defense-and-intelligence/sar-data/api"], [["Formatos", "Formatos"], "https://www.iceye.com/defense-and-intelligence/isr-use-cases/port-monitoring"]],
      n: ["O modo e a frequência são definidos no contrato.", "El modo y la frecuencia se definen en el contrato."]
    };
  };

  var D = {
    "credito-seguros": {
      /* o que você recebe: chamada, o que o cliente informa, o que a LOVAC entrega [ícone, título, texto] */
      e: [["Você informa os endereços da carteira. A LOVAC mostra quais estão expostos à água.", "Usted informa las direcciones de la cartera. LOVAC muestra cuáles están expuestas al agua."],
        [[["Endereços", "Direcciones"], ["Os imóveis em garantia", "Inmuebles en garantía"]], [["Contratos", "Contratos"], ["Valor de cada operação", "Valor de cada operación"]], [["Contatos", "Contactos"], ["Quem recebe os alertas", "Quién recibe el aviso"]]],
        [["m", ["Mapa da carteira", "Mapa de la cartera"], ["Garantias dentro e fora da área inundada", "Garantías dentro y fuera de la zona inundada"]], ["l", ["Lista de expostos", "Lista de expuestos"], ["Clientes e contratos que a água pode atingir", "Clientes y contratos que el agua puede alcanzar"]], ["b", ["Alertas", "Alertas"], ["Aviso quando há risco em um dos endereços", "Aviso cuando hay riesgo en alguna dirección"]], ["d", ["Registro com data", "Registro con fecha"], ["Área alagada e profundidade estimada da água", "Zona inundada y profundidad estimada del agua"]]]],
      /* [título, situação, o que o satélite mostra, o que a equipe faz, legenda, marcações [x, y, larg, alt, rótulo, cor], link, tipo do link (0 estudo real, 1 evento da imagem, 2 trabalho real), arquivo] */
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
    },
    "inteligencia-esg": {
      e: [["Você informa unidades e fornecedores. A LOVAC mostra quais dependem da mesma área de risco.", "Usted informa instalaciones y proveedores. LOVAC muestra cuáles dependen de la misma zona de riesgo."],
        [[["Endereços", "Direcciones"], ["Unidades e fornecedores", "Plantas y proveedores"]], [["Atividade", "Actividad"], ["Setor e empregos", "Sector y empleos"]], [["Contatos", "Contactos"], ["Quem recebe os alertas", "Quién recibe el aviso"]]],
        [["m", ["Mapa de exposição", "Mapa de exposición"], ["Unidades, fornecedores e acessos na área de risco", "Plantas, proveedores y accesos en zona de riesgo"]], ["g", ["Painel por setor", "Panel por sector"], ["Empresas e empregos expostos em cada região", "Empresas y empleos expuestos en cada región"]], ["b", ["Alertas", "Alertas"], ["Aviso das unidades que pedem atenção primeiro", "Aviso de las plantas que piden atención primero"]], ["d", ["Relatório de impacto", "Informe de impacto"], ["Registro com data para prevenção e cobrança", "Registro con fecha para prevención y gestión"]]]],
      s: [[["E se as peças não chegarem?", "¿Y si no llegan las piezas?"],
          ["A fábrica tem peças para dois dias. O rio transbordou perto do depósito do fornecedor.", "La fábrica tiene piezas para dos días. Hay una crecida junto al almacén del proveedor."],
          ["A mancha azul indica se o depósito do fornecedor fica dentro ou fora da área inundada.", "La zona azul indica si el almacén del proveedor está dentro o fuera del área inundada."],
          ["Verifica se o estoque cobre o atraso e quando vale acionar o plano de contingência.", "Verifica si las reservas cubren el retraso y cuándo activar el plan de contingencia."],
          ["Enchente nos EUA após o furacão Helene, 2024", "Inundación en EE. UU. tras el huracán Helene, 2024"], [[14, 40, 26, 24, ["Área alagada", "Zona inundada"], ""], [62, 52, 32, 34, ["Fora da área", "Fuera del área"], ""]], "/cases/hurricane-helene-2024/", 1],
        [["A carga vai chegar a tempo?", "¿Llegará la carga a tiempo?"],
          ["Um caminhão sai para entregar alimentos a três mercados. A chuva inunda parte da rota.", "Un camión con alimentos abastece a tres mercados. La lluvia inunda parte del trayecto."],
          ["No mapa, a rodovia cruza a mancha azul nos trechos onde a água pode afetar o trânsito.", "El trazado de la carretera cruza la zona azul donde el agua podría afectar al tráfico."],
          ["Confirma os trechos com a equipe local e calcula como um desvio afeta as entregas.", "Confirma los tramos con el equipo local y calcula cómo un desvío afecta las entregas."],
          ["Área alagada em Tweed Heads, Austrália, 2025", "Zona inundada en Tweed Heads, Australia, 2025"], [[44, 36, 24, 26, ["Trecho exposto", "Tramo expuesto"], "r"]], "/cases/cyclone-alfred-2025/", 1],
        [["E se o vale alagar de novo?", "¿Y si se inunda este valle?"],
          ["Metade dos fornecedores fica no mesmo vale. A última enchente atingiu parte da região.", "La mitad de los proveedores está en el mismo valle. La última crecida alcanzó la zona."],
          ["A mancha da inundação revela quais fornecedores podem ser atingidos ao mesmo tempo.", "La zona azul en el mapa indica qué proveedores pueden verse afectados al mismo tiempo."],
          ["Lista o que faltaria primeiro se as entregas do vale parassem por sete dias seguidos.", "Lista qué faltaría primero si los envíos del valle se detuvieran durante una semana."],
          ["Europa Central após a tempestade Boris, 2024", "Europa Central tras la tormenta Boris, 2024"], [[37, 26, 46, 44, ["Área atingida", "Zona afectada"], ""]], "/cases/storm-boris-2024/", 1]],
      v: [["Empresas diferentes podem depender da mesma estrada, do mesmo vale ou do mesmo fornecedor. O projeto torna essa dependência visível por setor e região, antes que ela pare a produção.", "Empresas distintas pueden depender de la misma carretera, del mismo valle o del mismo proveedor. El proyecto hace visible esa dependencia por sector y región, antes de que detenga la producción."],
        ["Com esse retrato, a associação discute prevenção com as empresas e leva a bancos, seguradoras e governos estimativas de impacto por setor de atividade.", "Con ese retrato, la asociación analiza la prevención con las empresas y lleva a bancos, aseguradoras y gobiernos estimaciones de impacto por sector de actividad."]],
      t: FLOOD,
      p: [[["Cadastrar", "Registrar"], ["Unidades, fornecedores e CNPJ autorizados recebem um ponto no mapa.", "Plantas, proveedores y registros autorizados reciben un punto en el mapa."]],
        [["Cruzar", "Cruzar"], ["Os polígonos da inundação são comparados com os pontos e os acessos.", "Los polígonos de la inundación se comparan con los puntos y los accesos."]],
        [["Agregar", "Agregar"], ["Os resultados são somados por setor e região, sem expor cada empresa.", "Los resultados se suman por sector y región, sin exponer a cada empresa."]],
        [["Validar", "Validar"], ["Registros de campo confirmam o resultado, com acesso por perfil.", "Los registros de campo confirman el resultado, con acceso por perfil."]]],
      a: [[["Cadeia de fornecedores", "Cadena de proveedores"], ["Fornecedores de cidades diferentes dependem da mesma estrada.", "Proveedores de ciudades distintas dependen de la misma carretera."], ["Cruzar as rotas de entrega com o histórico de enchentes da região.", "Cruzar las rutas de entrega con el historial de inundaciones."]],
        [["Dados da região", "Datos de la región"], ["Endereços, mapas e empregos estão em sistemas separados.", "Direcciones, mapas y empleos están en sistemas separados."], ["Reunir inundação, registros públicos e empregos em um só painel.", "Reunir inundación, registros públicos y empleos en un solo panel."]],
        [["Comunicação", "Comunicación"], ["A equipe perde tempo até descobrir para qual unidade ligar primeiro.", "El equipo pierde tiempo hasta saber a qué planta llamar primero."], ["Indicar, nas áreas monitoradas, as unidades que pedem atenção.", "Indicar, en las zonas monitoreadas, las plantas que piden atención."]]],
      o: [[["Mapa de exposição econômica", "Mapa de exposición económica"], ["Painel por setor e região", "Panel por sector y región"], ["Inventário de ativos", "Inventario de activos"], ["Alertas das unidades expostas", "Alertas de las plantas expuestas"], ["Relatórios de impacto", "Informes de impacto"], ["Indicadores agregados e integração por API", "Indicadores agregados e integración por API"]],
        [["Ativos com localização no mapa", "Activos con ubicación en el mapa"], ["Cobertura de observação", "Cobertura de observación"], ["Tempo para identificar ativos expostos", "Tiempo para identificar activos expuestos"], ["Empresas atendidas", "Empresas atendidas"], ["Ações preventivas adotadas", "Acciones preventivas adoptadas"], ["Fornecedores mapeados", "Proveedores mapeados"]]],
      l: [["O mapa indica exposição, não parada. Quem confirma se a unidade parou é a própria empresa.", "El mapa indica exposición, no paralización. La propia empresa confirma si la planta se detuvo."],
        ["Os dados econômicos só entram com autorização e aparecem somados, nunca por empresa.", "Los datos económicos solo entran con autorización y aparecen sumados, nunca por empresa."],
        ["O radar trata do risco ambiental. Temas sociais e de governança exigem outras fontes.", "El radar trata el riesgo ambiental. Los temas sociales y de gobernanza exigen otras fuentes."]]
    },
    "certificacao-esg": {
      e: [["Você informa as áreas que prometeu conservar. A LOVAC registra o que mudou em cada uma.", "Usted informa las áreas que prometió conservar. LOVAC registra lo que cambió en cada una."],
        [[["Perímetros", "Perímetros"], ["Reservas, matas e imóveis", "Reservas, bosques y predios"]], [["Compromissos", "Compromisos"], ["Metas e prazos declarados", "Metas y plazos declarados"]], [["Documentos", "Documentos"], ["Licenças e planos de corte", "Licencias y planes de tala"]]],
        [["m", ["Mapa de perímetros", "Mapa de perímetros"], ["Cada área acompanhada, com seus limites", "Cada área en seguimiento, con sus límites"]], ["g", ["Série histórica", "Serie histórica"], ["Imagens da mesma área em datas diferentes", "Imágenes de la misma área en fechas distintas"]], ["b", ["Alertas de mudança", "Alertas de cambio"], ["Aviso dos pontos onde a cobertura mudou", "Aviso de los puntos donde cambió la cobertura"]], ["d", ["Dossiê territorial", "Expediente territorial"], ["Registros com data e fonte para o auditor", "Registros con fecha y fuente para el auditor"]]]],
      s: [[["Reserva de empresa de celulose", "Reserva de empresa de celulosa"],
          ["A empresa prometeu conservar uma mata. O auditor pede uma prova de que ela continua lá.", "La empresa prometió conservar un bosque. El auditor pide una prueba de que sigue ahí."],
          ["A mata em pé em cinza claro e as áreas abertas em tons escuros, com limites bem visíveis.", "El bosque en gris claro y las áreas abiertas en tonos oscuros, con límites bien visibles."],
          ["Anexa as imagens datadas ao relatório e envia técnicos só aos pontos que mudaram.", "Adjunta las imágenes fechadas al informe y envía técnicos solo a los puntos que cambiaron."],
          ["Floresta Amazônica", "Selva amazónica"], [[22, 27, 48, 26, ["Área aberta", "Área abierta"], "r"], [8, 60, 32, 32, ["Mata em pé", "Bosque en pie"], ""]]],
        [["Recuperação de área degradada", "Recuperación de área degradada"],
          ["Uma cooperativa quer recuperar um trecho de mata e precisa mostrar cada avanço obtido.", "Una cooperativa quiere recuperar un tramo de bosque y necesita mostrar cada avance."],
          ["Onde o solo foi mexido por mineração e quais trechos em volta ainda têm árvores em pé.", "Dónde la minería removió el suelo y qué tramos de alrededor aún tienen árboles en pie."],
          ["Define onde plantar primeiro e compara novas imagens com a de hoje a cada período.", "Define dónde plantar primero y compara las nuevas imágenes con la de hoy cada período."],
          ["Amazônia. Mining: mineração", "Amazonia. Mining: minería"], [[54, 60, 30, 24, ["Solo mexido", "Suelo removido"], "r"]]],
        [["Floresta dos chimpanzés, Gombe", "Bosque de chimpancés en Gombe"],
          ["Sob as árvores há uma antiga estação de pesquisa que o satélite óptico mal distingue.", "Bajo los árboles hay una antigua estación de estudio que el satélite óptico casi no ve."],
          ["A encosta com floresta e as construções. O radar também captou a estação sob as copas.", "La ladera con bosque y las construcciones. El radar captó la estación bajo las copas."],
          ["Confirma o que o radar enxerga e leva o método às florestas da Bacia do Congo.", "Confirma lo que el radar detecta y lleva el método a los bosques de la cuenca del Congo."],
          ["Parque Nacional de Gombe, Tanzânia", "Parque Nacional de Gombe, Tanzania"], [[68, 48, 22, 32, ["Construções", "Construcciones"], "r"], [18, 38, 34, 34, ["Encosta", "Ladera"], ""]], "/solucoes/desmatamento/", 2]],
      v: [["Um selo vale mais quando qualquer pessoa pode conferir o que ele afirma. O projeto junta a cada compromisso ambiental uma imagem com data, um limite no mapa e o histórico das mudanças.", "Un sello vale más cuando cualquiera puede comprobar lo que afirma. El proyecto une a cada compromiso ambiental una imagen con fecha, un límite en el mapa y el historial de los cambios."],
        ["A certificação fica mais fundamentada e aumenta a confiança de compradores, financiadores e auditores, sem prometer reconhecimento automático.", "La certificación queda mejor fundamentada y aumenta la confianza de compradores, financiadores y auditores, sin prometer reconocimiento automático."]],
      t: FOREST,
      p: [[["Delimitar", "Delimitar"], ["Cada reserva, plantio ou área em recuperação vira um perímetro no mapa.", "Cada reserva, plantación o área en recuperación se vuelve un perímetro."]],
        [["Fixar a base", "Fijar la base"], ["A primeira imagem registra a situação inicial e serve de comparação.", "La primera imagen registra la situación inicial y sirve de comparación."]],
        [["Comparar", "Comparar"], ["Cada nova imagem é confrontada com a base e a mudança é classificada.", "Cada nueva imagen se compara con la base y el cambio se clasifica."]],
        [["Documentar", "Documentar"], ["Data, fonte e área de cada mudança ficam guardadas para a auditoria.", "Fecha, fuente y área de cada cambio quedan guardadas para la auditoría."]]],
      a: [[["Relatório ambiental", "Informe ambiental"], ["O relatório declara a ação, mas não demonstra o resultado dela.", "El informe declara la acción, pero no demuestra su resultado."], ["Juntar imagens com data, perímetros e o histórico de alterações.", "Adjuntar imágenes con fecha, perímetros e historial de cambios."]],
        [["Verificação de campo", "Verificación de campo"], ["Vistoriar grandes propriedades exige tempo, viagem e céu aberto.", "Inspeccionar grandes predios exige tiempo, viajes y cielo abierto."], ["Observar por radar e enviar técnicos aos pontos que mudaram.", "Observar por radar y enviar técnicos a los puntos que cambiaron."]],
        [["Reputação", "Reputación"], ["Um problema em um fornecedor compromete a confiança e o contrato.", "Un problema en un proveedor compromete la confianza y el contrato."], ["Registrar a mudança, a investigação e a resposta dada a ela.", "Registrar el cambio, la investigación y la respuesta que se dio."]]],
      o: [[["Dossiê territorial", "Expediente territorial"], ["Mapa de perímetros", "Mapa de perímetros"], ["Registros com data e fonte", "Registros con fecha y fuente"], ["Série histórica de imagens", "Serie histórica de imágenes"], ["Alertas de mudanças", "Alertas de cambios"], ["Evidências de apoio a IFRS S2, GRI e ODS, quando pertinentes", "Evidencias de apoyo a IFRS S2, GRI y ODS, cuando proceda"]],
        [["Hectares acompanhados", "Hectáreas en seguimiento"], ["Frequência de observação", "Frecuencia de observación"], ["Alterações verificadas em campo", "Cambios verificados en campo"], ["Tempo de verificação", "Tiempo de verificación"], ["Metas com evidência territorial", "Metas con evidencia territorial"], ["Vistorias direcionadas", "Inspecciones dirigidas"]]],
      l: [["A mudança detectada não prova, sozinha, uma ilegalidade. A causa é confirmada em campo.", "El cambio detectado no prueba, por sí solo, una ilegalidad. La causa se confirma en campo."],
        ["A imagem cobre a parte ambiental. As avaliações social e de governança seguem à parte.", "La imagen cubre la parte ambiental. Las evaluaciones social y de gobernanza van aparte."],
        ["O selo é concedido pela certificadora. A LOVAC fornece a evidência, não a certificação.", "El sello lo concede la certificadora. LOVAC aporta la evidencia, no la certificación."]]
    },
    "mercados-internacionais": {
      e: [["Você informa de onde vem cada lote. A LOVAC mostra o que mudou naquela área de origem.", "Usted informa de dónde viene cada lote. LOVAC muestra qué cambió en esa área de origen."],
        [[["Áreas de origem", "Áreas de origen"], ["Fazendas e fornecedores", "Fincas y proveedores"]], [["Lotes", "Lotes"], ["Produto, volume e data", "Producto, volumen y fecha"]], [["Destino", "Destino"], ["País e exigências", "País y requisitos"]]],
        [["m", ["Mapa de fornecedores", "Mapa de proveedores"], ["Cada lote ligado à sua área de produção", "Cada lote unido a su área de producción"]], ["g", ["Histórico da área", "Historial del área"], ["Mudanças no uso do solo entre duas datas", "Cambios en el uso del suelo entre dos fechas"]], ["b", ["Alertas", "Alertas"], ["Aviso de abertura de mata em um fornecedor", "Aviso de tala en el área de un proveedor"]], ["d", ["Relatório de origem", "Informe de origen"], ["Imagens e documentos para o comprador", "Imágenes y documentos para el comprador"]]]],
      s: [[["Exportadora de soja em grão", "Exportadora de soja en grano"],
          ["O comprador europeu pergunta se a soja veio de uma área desmatada há pouco tempo.", "El comprador europeo pregunta si la soja vino de un área deforestada hace poco tiempo."],
          ["Clareiras já com cultivo e trechos com árvores derrubadas, contornados um a um.", "Claros que ya tienen cultivo y tramos con árboles derribados, marcados uno por uno."],
          ["Separa o lote suspeito, pede documentos ao fornecedor e libera só o que foi conferido.", "Aparta el lote dudoso, pide documentos al proveedor y libera solo lo que se verificó."],
          ["Amazônia. Planting: cultivo; Fallen trees: árvores derrubadas", "Amazonia. Planting: cultivo; Fallen trees: árboles derribados"], [[40, 50, 12, 21, ["Derrubada", "Tala"], "r"], [47, 85, 15, 14, ["Cultivo", "Cultivo"], ""]]],
        [["Frigorífico e suas fazendas", "Frigorífico y sus proveedores"],
          ["O frigorífico compra de muitas fazendas e não consegue visitar todas elas no ano.", "El frigorífico compra a muchas fincas y no consigue visitarlas todas durante el año."],
          ["As divisões do terreno, os caminhos e as áreas de uso rural, sem depender do sol.", "Las divisiones del terreno, los caminos y las áreas de uso rural, sin depender del sol."],
          ["Compara com a imagem anterior e visita somente as fazendas onde o terreno mudou.", "Compara con la imagen anterior y visita solamente las fincas donde el terreno cambió."],
          ["Área rural vista por radar", "Área rural vista por radar"], [[10, 66, 44, 26, ["Área de uso rural", "Área de uso rural"], ""]]],
        [["Exportadora de madeira nobre", "Exportadora de madera noble"],
          ["A empresa declara de onde tira a madeira. O cliente quer ver essa área com os olhos.", "La empresa declara de dónde saca la madera. El cliente quiere ver esa área con sus ojos."],
          ["A copa das árvores com detalhe, as clareiras e as construções no meio da floresta.", "La copa de los árboles con detalle, los claros y las construcciones dentro del bosque."],
          ["Cruza a imagem com a autorização de corte e leva o resultado à auditoria externa.", "Cruza la imagen con el permiso de tala y lleva el resultado a la auditoría externa."],
          ["Floresta com construções", "Bosque con construcciones"], [[44, 32, 13, 20, ["Construção", "Construcción"], "r"], [70, 18, 22, 40, ["Árvores", "Árboles"], ""]]]],
      v: [["Vender para fora passou a exigir prova de origem. O projeto prepara empresas exportadoras e seus fornecedores em conjunto, com a mesma base de documentos, mapas e imagens com data.", "Vender al exterior ahora exige prueba de origen. El proyecto prepara a empresas exportadoras y a sus proveedores en conjunto, con la misma base de documentos, mapas e imágenes con fecha."],
        ["A entidade parceira reduz o risco de exclusão comercial dos associados e ajuda produtores menores a atender compradores que antes estavam fora de alcance.", "La entidad aliada reduce el riesgo de exclusión comercial de sus miembros y ayuda a productores menores a atender a compradores que antes no alcanzaban."]],
      t: FOREST,
      p: [[["Mapear regras", "Mapear reglas"], ["Um especialista lista o que cada mercado exige para cada produto.", "Un especialista lista lo que cada mercado exige para cada producto."]],
        [["Vincular", "Vincular"], ["Lotes e documentos de origem são ligados ao polígono da produção.", "Lotes y documentos de origen se unen al polígono de producción."]],
        [["Comparar", "Comparar"], ["O histórico da área é revisto e as mudanças são classificadas.", "El historial del área se revisa y los cambios se clasifican."]],
        [["Investigar", "Investigar"], ["Cada alerta segue para diligência, com registro da conclusão.", "Cada alerta pasa a diligencia, con registro de la conclusión."]]],
      a: [[["Novas exigências", "Nuevos requisitos"], ["Regras de origem e uso da terra podem impedir a venda do produto.", "Reglas de origen y uso del suelo pueden impedir la venta."], ["Organizar as exigências por produto, país e comprador.", "Organizar los requisitos por producto, país y comprador."]],
        [["Rastreabilidade", "Trazabilidad"], ["O comprador quer a origem até dos fornecedores indiretos.", "El comprador quiere el origen hasta de proveedores indirectos."], ["Cadastrar as áreas produtivas e ligar lotes e documentos a elas.", "Registrar las áreas productivas y unir a ellas lotes y documentos."]],
        [["Evidência ambiental", "Evidencia ambiental"], ["Uma mudança não verificada afeta a reputação de toda a cadeia.", "Un cambio no verificado afecta la reputación de toda la cadena."], ["Comparar o uso do solo e encaminhar os alertas à investigação.", "Comparar el uso del suelo y derivar las alertas a investigación."]]],
      o: [[["Matriz de requisitos por mercado", "Matriz de requisitos por mercado"], ["Mapa de fornecedores", "Mapa de proveedores"], ["Relatório de origem", "Informe de origen"], ["Histórico de alterações da área", "Historial de cambios del área"], ["Registro de diligência", "Registro de diligencia"], ["Plano de adequação", "Plan de adecuación"]],
        [["Fornecedores com localização no mapa", "Proveedores con ubicación en el mapa"], ["Volume de lotes rastreáveis", "Volumen de lotes trazables"], ["Pendências verificadas", "Pendientes verificados"], ["Prazo de resposta a compradores", "Plazo de respuesta a compradores"], ["Contratos apoiados", "Contratos apoyados"], ["Documentos de origem completos", "Documentos de origen completos"]]],
      l: [["A conformidade depende de documentos e de análise jurídica. A imagem é uma das provas.", "El cumplimiento depende de documentos y de análisis jurídico. La imagen es una de las pruebas."],
        ["Normas sobre emissões pedem dados próprios. O radar não mede carbono nem poluentes.", "Las normas sobre emisiones piden datos propios. El radar no mide carbono ni contaminantes."],
        ["O radar mostra a área, não o lote. O vínculo entre os dois vem do cadastro da empresa.", "El radar muestra el área, no el lote. El vínculo entre ambos viene del registro de la empresa."]]
    },
    "investimentos": {
      e: [["Você informa o território e a obra. A LOVAC mostra o risco, o avanço e o resultado.", "Usted informa el territorio y la obra. LOVAC muestra el riesgo, el avance y el resultado."],
        [[["Território", "Territorio"], ["Área da obra e do entorno", "Área de la obra y entorno"]], [["Projeto", "Proyecto"], ["Metas, prazos e custos", "Metas, plazos y costos"]], [["Beneficiários", "Beneficiarios"], ["Bairros e serviços", "Barrios y servicios"]]],
        [["m", ["Diagnóstico do território", "Diagnóstico del territorio"], ["Riscos, obras e população no mesmo mapa", "Riesgos, obras y población en el mismo mapa"]], ["l", ["Carteira de projetos", "Cartera de proyectos"], ["Propostas organizadas por região e etapa", "Propuestas organizadas por región y etapa"]], ["g", ["Acompanhamento", "Seguimiento"], ["Imagens do antes, do durante e do depois", "Imágenes del antes, del durante y del después"]], ["d", ["Dossiê de evidências", "Expediente de evidencias"], ["Registros com data para o financiador", "Registros con fecha para el financiador"]]]],
      s: [[["Cidades e obras de drenagem", "Ciudades y obras de drenaje"],
          ["Um grupo de cidades quer verba para drenagem e precisa provar onde a água chega.", "Un grupo de ciudades quiere fondos para drenaje y debe probar hasta dónde llega el agua."],
          ["Os rios em azul escuro e, em azul claro, as áreas alagadas em volta das cidades.", "Los ríos en azul oscuro y, en azul claro, las áreas inundadas alrededor de las ciudades."],
          ["Escolhe os bairros que recebem obra primeiro e anexa o mapa ao pedido de verba.", "Elige los barrios que reciben la obra primero y adjunta el mapa a la solicitud."],
          ["Valência, Espanha, 2024", "Valencia, España, 2024"], [[40, 60, 22, 26, ["Área prioritária", "Área prioritaria"], "r"]], "/cases/dana-storm-2024/", 1],
        [["Área produtiva que alaga", "Zona productiva inundable"],
          ["Uma área produtiva alaga a cada cheia e busca crédito para proteger os acessos.", "Una zona productiva se inunda en cada crecida y busca crédito para proteger accesos."],
          ["Qual lado do canal alagou, qual ficou seco e quais construções a água alcançou.", "Qué lado del canal se inundó, cuál quedó seco y a qué edificios llegó el agua esa vez."],
          ["Calcula a obra pelo lado que alaga e usa a imagem para explicar o pedido ao banco.", "Calcula la obra por el lado que se inunda y usa la imagen para explicarla al banco."],
          ["Goshogawara, Japão, 2022", "Goshogawara, Japón, 2022"], [[26, 50, 34, 38, ["Lado alagado", "Lado inundado"], ""], [68, 13, 28, 31, ["Lado seco", "Lado seco"], ""]]],
        [["Recuperação de margens de rio", "Recuperación de orillas de río"],
          ["Um programa regional quer recuperar margens e proteger quem mora perto do rio.", "Un programa regional quiere recuperar orillas y proteger a quienes viven cerca del río."],
          ["O caminho do rio inteiro em uma só imagem e os pontos onde ele saiu do leito.", "El recorrido de todo el río en una sola imagen y los puntos donde salió de su cauce."],
          ["Divide o rio em trechos, define a ordem das obras e mede cada um depois de pronto.", "Divide el río en tramos, define el orden de obras y mide cada uno una vez terminado."],
          ["Poza Rica, México, 2025", "Poza Rica, México, 2025"], [[62, 13, 14, 17, ["Trecho 1", "Tramo 1"], ""], [43, 48, 14, 34, ["Trecho 2", "Tramo 2"], ""]], "/cases/poza-rica-mexico-2025/", 1]],
      v: [["Quem financia quer saber quem se beneficia, onde o recurso entra e o que mudou depois. O projeto organiza essas respostas em uma carteira única, com o território documentado.", "Quien financia quiere saber quién se beneficia, dónde entra el recurso y qué cambió después. El proyecto organiza esas respuestas en una cartera única, con el territorio documentado."],
        ["A entidade parceira articula municípios e empresas que, sozinhos, não teriam escala ou equipe para preparar um projeto financiável e demonstrar a sua evolução.", "La entidad aliada articula a municipios y empresas que, por sí solos, no tendrían escala o equipo para preparar un proyecto financiable y demostrar su evolución."]],
      t: modes([["Comparar toda a região antes de escolher a obra", "Comparar toda la región antes de elegir la obra"], ["Mapear bacias, estradas e áreas de intervenção", "Mapear cuencas, carreteras y zonas de intervención"], ["Acompanhar o canteiro e as construções vizinhas", "Seguir la obra y los edificios del entorno"], ["Examinar em detalhe uma ponte, barragem ou encosta", "Examinar en detalle un puente, una presa o una ladera"]]),
      p: [[["Diagnosticar", "Diagnosticar"], ["A linha de base reúne riscos, ativos expostos e população atendida.", "La línea base reúne riesgos, activos expuestos y población atendida."]],
        [["Estruturar", "Estructurar"], ["Metas, cronograma e custos são ligados a cada área de intervenção.", "Metas, cronograma y costos se unen a cada zona de intervención."]],
        [["Acompanhar", "Seguir"], ["Imagens em série mostram as mudanças visíveis em cada etapa da obra.", "Imágenes en serie muestran los cambios visibles en cada etapa."]],
        [["Prestar contas", "Rendir cuentas"], ["Os registros técnicos e financeiros formam o dossiê do financiador.", "Los registros técnicos y financieros forman el expediente."]]],
      a: [[["Diagnóstico", "Diagnóstico"], ["O investidor não vê quem se beneficia nem onde o recurso entra.", "El inversor no ve quién se beneficia ni dónde entra el recurso."], ["Reunir histórico de riscos, obras expostas e dados sociais.", "Reunir historial de riesgos, obras expuestas y datos sociales."]],
        [["Execução", "Ejecución"], ["Comprovar o avanço depende de visitas e relatórios declarados.", "Demostrar el avance depende de visitas e informes declarados."], ["Acompanhar por imagem as mudanças visíveis na área da obra.", "Seguir por imagen los cambios visibles en la zona de obra."]],
        [["Captação", "Captación"], ["Municípios e empresas menores não têm escala nem equipe.", "Municipios y empresas menores no tienen escala ni equipo."], ["Formar uma carteira coletiva por região, impacto e preparo.", "Formar una cartera colectiva por región, impacto y preparación."]]],
      o: [[["Carteira de projetos", "Cartera de proyectos"], ["Diagnóstico territorial", "Diagnóstico territorial"], ["Mapas de beneficiários e riscos", "Mapas de beneficiarios y riesgos"], ["Indicadores de resultado", "Indicadores de resultado"], ["Relatório de acompanhamento", "Informe de seguimiento"], ["Dossiê de evidências para financiadores", "Expediente de evidencias para financiadores"]],
        [["Projetos mapeados e elegíveis", "Proyectos mapeados y elegibles"], ["Propostas apresentadas", "Propuestas presentadas"], ["Área e população beneficiadas", "Área y población beneficiadas"], ["Metas físicas verificadas", "Metas físicas verificadas"], ["Recursos aprovados", "Recursos aprobados"], ["Etapas com imagem de comprovação", "Etapas con imagen de comprobación"]]],
      l: [["A análise do território não garante a aprovação do financiamento nem o retorno dele.", "El análisis del territorio no garantiza la aprobación del financiamiento ni su retorno."],
        ["O radar mostra mudanças na superfície. Etapas internas da obra exigem visita técnica.", "El radar muestra cambios en la superficie. Las etapas internas exigen visita técnica."],
        ["Viabilidade, projeto e custos cabem aos especialistas em engenharia e em finanças.", "Viabilidad, proyecto y costos corresponden a especialistas en ingeniería y finanzas."]]
    },
    "resiliencia-climatica": {
      e: [["Você informa o que precisa continuar funcionando. A LOVAC mostra o que a água pode atingir.", "Usted informa lo que debe seguir funcionando. LOVAC muestra lo que el agua puede alcanzar."],
        [[["Locais", "Lugares"], ["Lojas, hospitais, escolas", "Tiendas, hospitales, escuelas"]], [["Dependências", "Dependencias"], ["Acessos e fornecedores", "Accesos y proveedores"]], [["Contatos", "Contactos"], ["Quem age em cada local", "Quién actúa en cada lugar"]]],
        [["m", ["Mapa de risco", "Mapa de riesgo"], ["Locais, rotas e histórico de enchentes", "Lugares, rutas e historial de inundaciones"]], ["b", ["Alertas", "Alertas"], ["Aviso dos locais dentro da área prevista", "Aviso de los lugares en la zona prevista"]], ["l", ["Lista de prioridades", "Lista de prioridades"], ["Locais atingidos, para verificar primeiro", "Lugares afectados, para verificar primero"]], ["d", ["Relatório do evento", "Informe del evento"], ["Extensão e profundidade, com data e hora", "Extensión y profundidad, con fecha y hora"]]]],
      s: [[["Redes de supermercados", "Redes de supermercados"],
          ["Um furacão se aproxima do litoral, onde a rede tem lojas, depósitos e equipes.", "Un huracán se acerca a la costa, donde la red tiene tiendas, almacenes y equipos."],
          ["Onde a água do mar entrou e, em cores quentes, as construções mais atingidas.", "Dónde entró el agua del mar y, en colores cálidos, los edificios que más sufrieron."],
          ["Abre primeiro as lojas em área seca e manda água e comida para os outros bairros.", "Abre primero las tiendas en áreas secas y envía agua y comida a los demás barrios."],
          ["Furacão Milton, Flórida, EUA, 2024", "Huracán Milton, Florida, EE. UU., 2024"], [[46, 66, 26, 32, ["Mais atingidas", "Más afectadas"], "r"], [37, 14, 19, 38, ["Área seca", "Área seca"], ""]], "/cases/hurricane-milton-2024/", 1],
        [["Transportes na Austrália", "Carreteras en Australia"],
          ["O ciclone Alfred alagou rodovias e ferrovias, e o governo precisava medir o impacto.", "El ciclón Alfred inundó carreteras y vías férreas, y había que medir el impacto."],
          ["Os rios cheios em azul e as rodovias em linhas coloridas, no mesmo mapa da região.", "Los ríos crecidos en azul y las carreteras en líneas de color, en el mismo mapa."],
          ["Usa os dados nos painéis de resposta e compara com os próprios mapas de enchente.", "Usa los datos en sus paneles de respuesta y los compara con sus propios mapas."],
          ["Lismore, Austrália, março de 2025", "Lismore, Australia, marzo de 2025"], [[64, 32, 24, 30, ["Estrada alagada", "Vía inundada"], "r"]], "/cases/transport-nsw/"],
        [["Prefeitura de uma cidade", "Gobierno de una ciudad"],
          ["A cidade precisa saber quais escolas e postos de saúde ficaram isolados pela água.", "La ciudad necesita saber qué escuelas y centros de salud quedaron aislados por agua."],
          ["A largura que o rio tomou e os bairros nas duas margens, mesmo com céu fechado.", "El ancho que tomó el río y los barrios en ambas orillas, incluso con cielo cubierto."],
          ["Leva equipes aos pontos isolados e decide quais escolas podem servir de abrigo.", "Lleva equipos a los puntos aislados y decide qué escuelas pueden servir de refugio."],
          ["Bundaberg, Austrália, 2026", "Bundaberg, Australia, 2026"], [[40, 42, 24, 24, ["Bairros a verificar", "Barrios por verificar"], "r"]]]],
      v: [["Uma enchente não atinge só prédios: ela alcança estoques, estradas, fornecedores e salários. O projeto dá a empresas e serviços públicos o mesmo mapa antes, durante e depois do evento.", "Una inundación no afecta solo edificios: alcanza inventarios, carreteras, proveedores y salarios. El proyecto da a empresas y servicios públicos el mismo mapa antes, durante y después."],
        ["A entidade parceira ganha meios para proteger o setor produtivo, preservar postos de trabalho, orientar a assistência e apoiar a recuperação da economia regional.", "La entidad aliada gana medios para proteger el sector productivo, preservar puestos de trabajo, orientar la asistencia y apoyar la recuperación de la economía regional."]],
      t: FLOOD,
      p: [[["Cadastrar", "Registrar"], ["Instalações, rotas e dependências críticas entram no mapa.", "Instalaciones, rutas y dependencias críticas entran en el mapa."]],
        [["Prever", "Prever"], ["A área com risco de alagar é comparada com cada local.", "La zona con riesgo de inundarse se compara con cada lugar."]],
        [["Observar", "Observar"], ["O radar mede a extensão da água e a profundidade é estimada.", "El radar mide la extensión del agua y la profundidad se estima."]],
        [["Registrar", "Documentar"], ["Relatórios com data guardam o evento, o impacto e a retomada.", "Informes con fecha guardan el evento, el impacto y la reapertura."]]],
      a: [[["Antes: estoques", "Antes: inventarios"], ["O risco só é percebido com a mercadoria já dentro da água.", "El riesgo solo se percibe con la mercancía ya bajo el agua."], ["Usar a previsão e o histórico para agir com antecedência.", "Usar el pronóstico y el historial para actuar con antelación."]],
        [["Durante: acessos", "Durante: accesos"], ["Um local seco pode ficar isolado ou sem abastecimento.", "Un lugar seco puede quedar aislado o sin abastecimiento."], ["Cruzar a água observada com as vias e os pontos críticos.", "Cruzar el agua observada con las vías y los puntos críticos."]],
        [["Depois: retomada", "Después: reapertura"], ["Sem registro confiável, vistoria e seguro demoram mais.", "Sin registro fiable, la inspección y el seguro tardan más."], ["Entregar evidência com data, extensão e profundidade.", "Entregar evidencia con fecha, extensión y profundidad."]]],
      o: [[["Inventário de locais e dependências", "Inventario de lugares y dependencias"], ["Mapa de risco e de eventos passados", "Mapa de riesgo y de eventos pasados"], ["Alertas, quando há previsão disponível", "Alertas, cuando hay pronóstico disponible"], ["Extensão e profundidade estimada", "Extensión y profundidad estimada"], ["Lista de locais atingidos", "Lista de lugares afectados"], ["Relatório de impacto e de recuperação", "Informe de impacto y de recuperación"]],
        [["Tempo entre o evento e a lista de atingidos", "Tiempo entre el evento y la lista de afectados"], ["Locais e empregos expostos", "Lugares y empleos expuestos"], ["Ações preventivas realizadas", "Acciones preventivas realizadas"], ["Tempo de retomada", "Tiempo de reapertura"], ["Perdas comparadas com eventos anteriores", "Pérdidas comparadas con eventos anteriores"], ["Vistorias direcionadas", "Inspecciones dirigidas"]]],
      l: [["Os alertas complementam os avisos da Defesa Civil, que orienta a população e a evacuação.", "Las alertas complementan los avisos de Protección Civil, que orienta a la población."],
        ["A profundidade é uma estimativa. O nível exato em cada imóvel é confirmado no local.", "La profundidad es una estimación. El nivel exacto en cada inmueble se confirma en el lugar."],
        ["A previsão depende do evento e da região. Nem toda enchente rápida pode ser antecipada.", "El pronóstico depende del evento y la región. No toda crecida rápida puede anticiparse."]]
    },
    "inteligencia-setorial": {
      e: [["Você informa os ativos da operação. A LOVAC mostra o que mudou e onde inspecionar.", "Usted informa los activos de la operación. LOVAC muestra qué cambió y dónde inspeccionar."],
        [[["Ativos", "Activos"], ["Torres, estações, terminais", "Torres, estaciones, terminales"]], [["Dependências", "Dependencias"], ["Acessos e rede ligada", "Accesos y red conectada"]], [["Critérios", "Criterios"], ["O que é urgente para você", "Qué es urgente para usted"]]],
        [["m", ["Inventário no mapa", "Inventario en el mapa"], ["Ativos críticos, com os acessos de cada um", "Activos críticos, con los accesos de cada uno"]], ["g", ["Painel do setor", "Panel del sector"], ["Indicadores próprios de cada atividade", "Indicadores propios de cada actividad"]], ["l", ["Ordem de inspeção", "Orden de inspección"], ["Pontos a visitar primeiro, com o motivo", "Puntos a visitar primero, con el motivo"]], ["b", ["Alertas", "Alertas"], ["Aviso de evento ou mudança em um ativo", "Aviso de evento o cambio en un activo"]]]],
      s: [[["Concessionária de energia", "Concesionaria de energía"],
          ["A enchente avança sobre a rede e a concessionária precisa proteger as equipes.", "La inundación avanza sobre la red y la concesionaria debe proteger a sus equipos."],
          ["As linhas da rede sobre a água. Os trechos em vermelho cruzam a área alagada.", "Las líneas de la red sobre el agua. Los tramos en rojo cruzan el área inundada."],
          ["Desliga com segurança, manda equipes aos trechos críticos e prevê a religação.", "Corta con seguridad, envía equipos a los tramos críticos y prevé la reconexión."],
          ["Rede elétrica e enchente", "Red eléctrica e inundación"], [[23, 44, 13, 20, ["Trecho crítico", "Tramo crítico"], "r"], [74, 57, 20, 26, ["Trecho crítico", "Tramo crítico"], "r"]]],
        [["Mineradora a céu aberto", "Minería a cielo abierto"],
          ["A mina tem quilômetros de taludes e acessos. Vistoriar tudo a pé leva semanas.", "La mina tiene kilómetros de taludes y accesos. Recorrer todo a pie lleva semanas."],
          ["Os degraus da cava, as estradas internas e as encostas em volta, em relevo.", "Los escalones de la mina, los caminos internos y las laderas de alrededor, en relieve."],
          ["Compara duas datas, inspeciona o ponto que mudou e confere com os sensores.", "Compara dos fechas, inspecciona el punto que cambió y lo coteja con los sensores."],
          ["Mina a céu aberto", "Mina a cielo abierto"], [[36, 42, 32, 28, ["Cava", "Fosa"], ""], [70, 24, 16, 42, ["Taludes", "Taludes"], "r"]]],
        [["Terminal de contêineres", "Terminal de contenedores"],
          ["O terminal quer saber como está a ocupação do pátio e a fila de navios à noite.", "La terminal quiere saber cómo está la ocupación del patio y la fila de barcos."],
          ["As pilhas de contêineres em branco e os navios no canal, mesmo no escuro total.", "Las pilas de contenedores en blanco y los barcos en el canal, incluso a oscuras."],
          ["Ajusta turnos e berços e verifica no local qualquer mudança que não esperava.", "Ajusta turnos y muelles y verifica en el lugar cualquier cambio que no esperaba."],
          ["Porto de Roterdã, Países Baixos", "Puerto de Róterdam, Países Bajos"], [[12, 13, 34, 81, ["Contêineres", "Contenedores"], ""], [56, 13, 11, 27, ["Navios", "Barcos"], ""]]]],
      v: [["Uma subestação, um porto e uma estação de bombeamento não precisam da mesma análise. O projeto monta um módulo para cada setor, com ativos, critérios e indicadores próprios.", "Una subestación, un puerto y una estación de bombeo no necesitan el mismo análisis. El proyecto arma un módulo para cada sector, con activos, criterios e indicadores propios."],
        ["Assim, cada equipe recebe uma informação que usa no dia a dia, e a entidade parceira amplia a utilidade do programa nas decisões operacionais e financeiras.", "Así, cada equipo recibe una información que usa a diario, y la entidad aliada amplía la utilidad del programa en las decisiones operativas y financieras."]],
      t: modes([["Vigiar litoral, óleo no mar e navios em área ampla", "Vigilar costa, petróleo en el mar y barcos en zona amplia"], ["Percorrer linhas, rodovias, dutos e reservatórios", "Recorrer líneas, carreteras, ductos y embalses"], ["Acompanhar pátios, terminais e subestações", "Seguir patios, terminales y subestaciones"], ["Examinar em detalhe uma torre, um tanque ou um talude", "Examinar en detalle una torre, un tanque o un talud"]]),
      p: [[["Inventariar", "Inventariar"], ["Ativos e dependências entram no mapa, com a criticidade de cada um.", "Activos y dependencias entran en el mapa, con su nivel de criticidad."]],
        [["Configurar", "Configurar"], ["O modo de imagem e a periodicidade são definidos para cada área.", "El modo de imagen y la periodicidad se definen para cada zona."]],
        [["Analisar", "Analizar"], ["As camadas de água, mudança e exposição são cruzadas com os ativos.", "Las capas de agua, cambio y exposición se cruzan con los activos."]],
        [["Integrar", "Integrar"], ["O resultado chega por API ou relatório ao sistema de operação.", "El resultado llega por API o informe al sistema de operación."]]],
      a: [[["Rede dispersa", "Red dispersa"], ["Centenas de instalações distantes dificultam a inspeção.", "Cientos de instalaciones distantes dificultan la inspección."], ["Indicar as instalações atingidas e a ordem de atendimento.", "Indicar las instalaciones afectadas y el orden de atención."]],
        [["Dependências", "Dependencias"], ["Uma via interrompida pode parar toda a operação.", "Una vía interrumpida puede detener toda la operación."], ["Mapear os pontos críticos e cruzá-los com os eventos.", "Mapear los puntos críticos y cruzarlos con los eventos."]],
        [["Análise genérica", "Análisis genérico"], ["Um relatório igual para todos não serve a nenhum setor.", "Un informe igual para todos no sirve a ningún sector."], ["Configurar critérios e indicadores para cada atividade.", "Configurar criterios e indicadores para cada actividad."]]],
      o: [[["Inventário de ativos críticos", "Inventario de activos críticos"], ["Painel por atividade", "Panel por actividad"], ["Mapas de exposição", "Mapas de exposición"], ["Alertas e registro de eventos", "Alertas y registro de eventos"], ["Ordem de prioridade das inspeções", "Orden de prioridad de las inspecciones"], ["Relatórios integráveis aos seus sistemas", "Informes integrables a sus sistemas"]],
        [["Ativos monitorados", "Activos monitoreados"], ["Prazo para identificar impactos", "Plazo para identificar impactos"], ["Inspeções direcionadas", "Inspecciones dirigidas"], ["Disponibilidade dos dados", "Disponibilidad de los datos"], ["Tempo de interrupção", "Tiempo de interrupción"], ["Custo por área ou ativo", "Costo por área o activo"]]],
      l: [["A imagem orienta a inspeção, mas não a substitui. Normas de segurança seguem valendo.", "La imagen orienta la inspección, pero no la sustituye. Las normas de seguridad siguen vigentes."],
        ["O radar vê a superfície. Falhas internas de equipamentos dependem de outros sensores.", "El radar ve la superficie. Las fallas internas de equipos dependen de otros sensores."],
        ["Cada resultado é validado com os procedimentos de operação que o setor já utiliza.", "Cada resultado se valida con los procedimientos de operación que el sector ya utiliza."]]
    },
    "observatorio-esg": {
      e: [["Você informa a pergunta e a região. A LOVAC devolve mapas, séries e indicadores.", "Usted informa la pregunta y la región. LOVAC devuelve mapas, series e indicadores."],
        [[["Região", "Región"], ["Municípios ou bacias", "Municipios o cuencas"]], [["Tema", "Tema"], ["Água, solo ou floresta", "Agua, suelo o bosque"]], [["Bases oficiais", "Bases oficiales"], ["Dados que já utiliza", "Datos que ya utiliza"]]],
        [["m", ["Atlas de risco", "Atlas de riesgo"], ["Eventos e exposição em cada município", "Eventos y exposición en cada municipio"]], ["g", ["Indicadores", "Indicadores"], ["Séries comparáveis entre anos e regiões", "Series comparables entre años y regiones"]], ["d", ["Estudos e boletins", "Estudios y boletines"], ["Análises por tema, com fonte e método", "Análisis por tema, con fuente y método"]], ["l", ["Biblioteca de fontes", "Biblioteca de fuentes"], ["Origem, data e qualidade de cada dado", "Origen, fecha y calidad de cada dato"]]]],
      s: [[["Boletim pós-desastre", "Boletín tras un desastre"],
          ["Um furacão atravessa a região e todos pedem o tamanho do estrago ao mesmo tempo.", "Un huracán cruza la región y todos piden la dimensión del daño al mismo tiempo."],
          ["O território inteiro em um só mapa, com as áreas alagadas marcadas em verde.", "El territorio entero en un solo mapa, con las áreas inundadas marcadas en verde."],
          ["Publica um boletim com as cidades atingidas e leva os dados às autoridades.", "Publica un boletín con las ciudades afectadas y lleva los datos a las autoridades."],
          ["Furacão Melissa, Jamaica, 2025", "Huracán Melissa, Jamaica, 2025"], [[18, 42, 17, 18, ["Áreas alagadas", "Áreas inundadas"], ""], [48, 60, 28, 30, ["Áreas alagadas", "Áreas inundadas"], ""]]],
        [["Planejamento regional", "Planificación regional"],
          ["Vários municípios disputam recursos e falta um critério igual para comparar todos.", "Varios municipios disputan recursos y falta un criterio igual para compararlos."],
          ["Construções destruídas em vermelho e intactas em verde, dentro do mesmo limite.", "Edificios destruidos en rojo e intactos en verde, dentro de un mismo perímetro."],
          ["Compara as cidades com a mesma régua e propõe onde aplicar o recurso primeiro.", "Compara las ciudades con la misma vara y propone dónde aplicar el recurso primero."],
          ["Incêndio em Los Angeles, EUA, 2025", "Incendio en Los Ángeles, EE. UU., 2025"], [[66, 60, 18, 26, ["Mais danos", "Más daños"], "r"], [11, 46, 26, 36, ["Menos danos", "Menos daños"], ""]]],
        [["Guia para exportadores", "Guía para exportadores"],
          ["Uma nova regra exige prova de origem e as pequenas empresas não sabem começar.", "Una nueva norma exige prueba de origen y las pequeñas empresas no saben empezar."],
          ["O desenho da região: os rios, a mata em cinza claro e as áreas abertas escuras.", "El dibujo de la región: los ríos, el bosque en gris claro y las áreas abiertas oscuras."],
          ["Explica a regra em um guia simples e indica quais áreas pedem mais documentos.", "Explica la norma en una guía simple e indica qué áreas piden más documentación."],
          ["Kalimantan do Norte, Indonésia", "Kalimantan del Norte, Indonesia"], [[26, 45, 20, 31, ["Área aberta", "Área abierta"], "r"], [53, 34, 15, 56, ["Rio", "Río"], ""]], "", 0, "exemplo-radar"]],
      v: [["Decidir por uma região exige comparar cidades com a mesma régua e ao longo do tempo. O observatório reúne risco climático, território, economia e normas em uma estrutura permanente de estudos.", "Decidir por una región exige comparar ciudades con la misma vara y a lo largo del tiempo. El observatorio reúne clima, territorio, economía y normas en una estructura permanente."],
        ["A entidade parceira passa a falar com governos, investidores e empresas a partir de estudos próprios, com evidências que sustentam políticas públicas.", "La entidad aliada pasa a dialogar con gobiernos, inversores y empresas a partir de estudios propios, con evidencias que sustentan políticas públicas."]],
      t: modes([["Retratar um estado ou uma bacia em poucas imagens", "Retratar un estado o una cuenca en pocas imágenes"], ["Medir água, mata e área urbana em vários municípios", "Medir agua, bosque y área urbana en varios municipios"], ["Contar construções e ver o crescimento de um bairro", "Contar edificios y ver el crecimiento de un barrio"], ["Estudar em detalhe um ponto escolhido pela pesquisa", "Estudiar en detalle un punto elegido por la investigación"]]),
      p: [[["Catalogar", "Catalogar"], ["Cada fonte entra com origem, data, cobertura e nível de qualidade.", "Cada fuente entra con origen, fecha, cobertura y nivel de calidad."]],
        [["Processar", "Procesar"], ["Camadas do mapa são unidas a dados econômicos e regulatórios.", "Las capas del mapa se unen a datos económicos y regulatorios."]],
        [["Revisar", "Revisar"], ["O método fica documentado e o resultado passa por revisão técnica.", "El método queda documentado y el resultado pasa por revisión."]],
        [["Publicar", "Publicar"], ["Os indicadores saem somados, com versão e regras de acesso.", "Los indicadores salen sumados, con versión y reglas de acceso."]]],
      a: [[["Políticas públicas", "Políticas públicas"], ["Médias gerais escondem onde o risco se concentra.", "Los promedios ocultan dónde se concentra el riesgo."], ["Produzir mapas e estudos que mostrem as prioridades locais.", "Producir mapas y estudios que muestren las prioridades locales."]],
        [["Normas", "Normas"], ["Empresas menores não acompanham a mudança das regras.", "Las empresas menores no siguen el cambio de las reglas."], ["Reunir publicações oficiais e avisar cada setor atingido.", "Reunir publicaciones oficiales y avisar a cada sector afectado."]],
        [["Medição de impacto", "Medición de impacto"], ["Faltam números comparáveis de um ano para o outro.", "Faltan cifras que puedan compararse de un año a otro."], ["Criar séries de eventos, ativos expostos e avanços.", "Crear series de eventos, activos expuestos y avances."]]],
      o: [[["Observatório digital", "Observatorio digital"], ["Boletins por tema", "Boletines por tema"], ["Estudos por setor", "Estudios por sector"], ["Atlas de risco", "Atlas de riesgo"], ["Relatório anual ESG", "Informe anual ESG"], ["Biblioteca de fontes e de métodos", "Biblioteca de fuentes y de métodos"]],
        [["Frequência de atualização dos dados", "Frecuencia de actualización de los datos"], ["Estudos publicados", "Estudios publicados"], ["Instituições atendidas", "Instituciones atendidas"], ["Indicadores com fonte verificável", "Indicadores con fuente verificable"], ["Uso em decisões e projetos", "Uso en decisiones y proyectos"], ["Municípios com série histórica", "Municipios con serie histórica"]]],
      l: [["O satélite cobre a parte territorial. Dados sociais e econômicos vêm de bases oficiais.", "El satélite cubre la parte territorial. Los datos sociales y económicos vienen de bases oficiales."],
        ["A comparação entre anos exige o mesmo método. Quando ele muda, a série é revisada.", "La comparación entre años exige el mismo método. Cuando este cambia, la serie se revisa."],
        ["O indicador orienta a prioridade. A decisão sobre o recurso cabe ao poder público.", "El indicador orienta la prioridad. La decisión sobre el recurso corresponde al poder público."]]
    },
    "associativismo": {
      e: [["A entidade reúne os endereços. A LOVAC cobre todos com o mesmo serviço e avisa cada um.", "La entidad reúne las direcciones. LOVAC cubre todas con el mismo servicio y avisa a cada una."],
        [[["Associados", "Asociados"], ["Endereço de cada empresa", "Dirección de cada empresa"]], [["Nível de serviço", "Nivel de servicio"], ["O que cada um precisa", "Lo que cada uno necesita"]], [["Contatos", "Contactos"], ["Quem recebe os alertas", "Quién recibe el aviso"]]],
        [["m", ["Mapa dos associados", "Mapa de los asociados"], ["Todas as empresas em uma só cobertura", "Todas las empresas en una sola cobertura"]], ["b", ["Alertas", "Alertas"], ["Aviso só para quem está na área de risco", "Aviso solo para quien está en zona de riesgo"]], ["l", ["Lista de contato", "Lista de contacto"], ["Empresas atingidas, para apoiar primeiro", "Empresas afectadas, para apoyar primero"]], ["g", ["Painel de uso", "Panel de uso"], ["Adesão, uso e renovação do programa", "Adhesión, uso y renovación del programa"]]]],
      s: [[["Federação de empresas", "Federación de empresas"],
          ["Uma barragem se rompe e centenas de associados perguntam se serão atingidos.", "Una presa se rompe y cientos de asociados preguntan si van a resultar afectados."],
          ["Por onde a água desceu e até onde ela se espalhou, em um único mapa da região.", "Por dónde bajó el agua y hasta dónde se extendió, en un único mapa de la región."],
          ["Envia um só alerta a todos e indica quais associados estão perto da água.", "Envía una sola alerta a todos e indica qué asociados se encuentran cerca del agua."],
          ["Michigan, EUA, 2021", "Míchigan, EE. UU., 2021"], [[45, 30, 24, 36, ["Água espalhada", "Agua extendida"], ""], [72, 13, 24, 37, ["Área seca", "Área seca"], ""]], "/cases/michigan-2021/", 1],
        [["Cooperativa agrícola", "Cooperativa agrícola"],
          ["Pequenos produtores querem acompanhar suas áreas, mas um satélite sai caro.", "Pequeños productores quieren seguir sus áreas, pero un satélite resulta caro."],
          ["As divisas entre lavouras, os canais e até as torres de energia no terreno.", "Los límites entre cultivos, los canales y hasta las torres eléctricas del campo."],
          ["Divide o custo de uma imagem entre todos e entrega a cada um a sua parte.", "Reparte el costo de una imagen entre todos y entrega a cada uno la parte suya."],
          ["Área agrícola vista por radar", "Área agrícola vista por radar"], [[30, 13, 42, 31, ["Lavouras", "Cultivos"], ""], [76, 66, 8, 32, ["Torre", "Torre"], ""]]],
        [["Associação comercial", "Asociación comercial"],
          ["Choveu forte e a associação quer ajudar os lojistas, mas não sabe quem procurar.", "Llovió fuerte y la asociación quiere ayudar a comerciantes sin saber a quién llamar."],
          ["Rua por rua, a água em azul e os prédios atingidos com cor amarela no mapa.", "Calle por calle, el agua en azul y los edificios afectados en amarillo en el mapa."],
          ["Liga primeiro para os lojistas em amarelo e reúne apoio de bancos e parceiros.", "Llama primero a los comercios en amarillo y reúne apoyo de bancos y de socios."],
          ["Hallandale Beach, Flórida, EUA, 2024", "Hallandale Beach, Florida, EE. UU., 2024"], [[62, 14, 28, 44, ["Ligar primeiro", "Llamar primero"], "r"]], "/cases/south-florida-2024/", 1]],
      v: [["Uma empresa pequena dificilmente contrata um serviço de satélite sozinha. Juntas, as empresas dividem a mesma cobertura, e cada uma escolhe o nível de serviço de que precisa.", "Una empresa pequeña difícilmente contrata sola un servicio de satélite. Juntas, las empresas comparten la misma cobertura, y cada una elige el nivel de servicio que necesita."],
        ["A entidade oferece um benefício que o associado usa o ano todo e pode criar uma receita recorrente para sustentar os seus projetos institucionais.", "La entidad ofrece un beneficio que el asociado usa todo el año y puede crear un ingreso recurrente para sostener sus proyectos institucionales."]],
      t: FLOOD,
      p: [[["Aderir", "Adherir"], ["A entidade cadastra os associados e define a cobertura regional.", "La entidad registra a los asociados y define la cobertura regional."]],
        [["Separar", "Separar"], ["Cada empresa vê só os próprios dados, com permissão por perfil.", "Cada empresa ve solo sus propios datos, con permiso por perfil."]],
        [["Distribuir", "Distribuir"], ["Alertas e relatórios seguem conforme o nível de serviço escolhido.", "Alertas e informes se envían según el nivel de servicio elegido."]],
        [["Medir", "Medir"], ["Uso, custo e renovação são acompanhados para ajustar o programa.", "Uso, costo y renovación se siguen para ajustar el programa."]]],
      a: [[["Custo de acesso", "Costo de acceso"], ["Sozinha, a pequena empresa não tem escala para contratar.", "Sola, la pequeña empresa no tiene escala para contratar."], ["Negociar uma cobertura regional e dividir o custo por adesão.", "Negociar una cobertura regional y dividir el costo por adhesión."]],
        [["Valor ao associado", "Valor al asociado"], ["A entidade precisa mostrar utilidade durante o ano inteiro.", "La entidad debe mostrar utilidad durante todo el año."], ["Oferecer alertas, diagnósticos e apoio depois do evento.", "Ofrecer alertas, diagnósticos y apoyo después del evento."]],
        [["Continuidade", "Continuidad"], ["O programa para quando depende só de verba institucional.", "El programa se detiene si solo tiene fondos institucionales."], ["Combinar licenças, patrocínio e serviços, com contas abertas.", "Combinar licencias, patrocinio y servicios, con cuentas abiertas."]]],
      o: [[["Níveis de serviço definidos", "Niveles de servicio definidos"], ["Processo de adesão", "Proceso de adhesión"], ["Alertas e relatórios", "Alertas e informes"], ["Painel de utilização", "Panel de utilización"], ["Plano financeiro do programa", "Plan financiero del programa"], ["Regras comerciais auditáveis", "Reglas comerciales auditables"]],
        [["Taxa de adesão", "Tasa de adhesión"], ["Uso efetivo do serviço", "Uso efectivo del servicio"], ["Custo por empresa", "Costo por empresa"], ["Receita líquida do programa", "Ingreso neto del programa"], ["Renovação", "Renovación"], ["Empresas beneficiadas e patrocinadores", "Empresas beneficiadas y patrocinadores"]]],
      l: [["A distribuição aos associados segue a licença dos dados e o estatuto de cada entidade.", "La distribución a los asociados sigue la licencia de los datos y el estatuto de cada entidad."],
        ["Custos, níveis e regras são definidos antes da adesão e não têm um valor de tabela.", "Costos, niveles y reglas se definen antes de la adhesión y no tienen un precio de lista."],
        ["A receita do programa depende da adesão e da renovação, e não pode ser garantida.", "El ingreso del programa depende de la adhesión y la renovación, y no puede garantizarse."]]
    },
    "internacionalizacao": {
      e: [["Você informa o projeto e o país de interesse. A LOVAC prepara a base técnica da conversa.", "Usted informa el proyecto y el país de interés. LOVAC prepara la base técnica de la conversación."],
        [[["Projeto", "Proyecto"], ["Problema e área no mapa", "Problema y área en el mapa"]], [["País", "País"], ["Destino e instituições", "Destino e instituciones"]], [["Objetivo", "Objetivo"], ["Venda, pesquisa ou verba", "Venta, estudio o fondos"]]],
        [["l", ["Portfólio de projetos", "Cartera de proyectos"], ["Problema, benefício e dados necessários", "Problema, beneficio y datos necesarios"]], ["m", ["Casos com imagem", "Casos con imagen"], ["Exemplos reais ligados ao tema da reunião", "Ejemplos reales ligados al tema de la reunión"]], ["d", ["Proposta de cooperação", "Propuesta de cooperación"], ["Papéis, prazos e uso dos dados definidos", "Funciones, plazos y uso de los datos definidos"]], ["g", ["Plano de trabalho", "Plan de trabajo"], ["Metas e resultados que podem ser medidos", "Metas y resultados que se pueden medir"]]]],
      s: [[["Missão empresarial à Finlândia", "Misión empresarial a Finlandia"],
          ["Uma comitiva vai ao país de origem da tecnologia e quer uma pauta que interesse.", "Una comitiva va al país de origen de la tecnología y quiere una agenda de interés."],
          ["O gelo do mar no norte da Europa, que muda em um dia e decide a rota dos navios.", "El hielo marino en el norte de Europa, que cambia en un día y decide las rutas."],
          ["Usa o caso para abrir a conversa e propõe um projeto parecido para os nossos rios.", "Usa el caso para abrir la conversación y propone un proyecto similar para sus ríos."],
          ["Golfo de Bótnia, Mar Báltico", "Golfo de Botnia, Mar Báltico"], [[12, 13, 62, 45, ["Gelo no mar", "Hielo en el mar"], ""]]],
        [["Missão de empresas exportadoras", "Misión de empresas exportadoras"],
          ["Exportadores visitam um porto estrangeiro e querem mostrar seriedade ao comprador.", "Exportadores visitan un puerto extranjero y quieren mostrar seriedad al comprador."],
          ["Tanques e píer com tanto detalhe que dá para contar cada estrutura do terminal.", "Tanques y muelle con tanto detalle que se puede contar cada estructura del terminal."],
          ["Apresenta o próprio terminal do mesmo jeito e combina quais dados vai compartilhar.", "Presenta su propio terminal del mismo modo y acuerda qué datos va a compartir luego."],
          ["Porto de Roterdã, Países Baixos", "Puerto de Róterdam, Países Bajos"], [[5, 64, 88, 34, ["Tanques", "Tanques"], ""], [30, 22, 32, 22, ["Píer", "Muelle"], ""]]],
        [["Pesquisa entre universidades", "Estudios entre universidades"],
          ["Duas universidades querem estudar o clima juntas, mas estão em lados opostos.", "Dos universidades quieren estudiar el clima juntas, pero están en lados opuestos."],
          ["O gelo da Antártida em alta definição, em um lugar onde quase ninguém chega.", "El hielo de la Antártida en alta definición, en un lugar adonde casi nadie llega."],
          ["Trabalham sobre as mesmas imagens e publicam os resultados com método comum.", "Trabajan sobre las mismas imágenes y publican los resultados con un método común."],
          ["Antártida", "Antártida"], [[40, 13, 54, 37, ["Gelo", "Hielo"], ""]]]],
      v: [["Uma missão ao exterior rende mais quando leva um projeto concreto. A tecnologia representada pela LOVAC já é usada por governos, agências e seguradoras, o que dá um ponto de partida real.", "Una misión al exterior rinde más cuando lleva un proyecto concreto. La tecnología representada por LOVAC ya la usan gobiernos, agencias y aseguradoras, lo que da un punto de partida real."],
        ["A entidade parceira apresenta projetos brasileiros com dados e indicadores e amplia o diálogo com possíveis financiadores, compradores e parceiros científicos.", "La entidad aliada presenta proyectos brasileños con datos e indicadores y amplía el diálogo con posibles financiadores, compradores y socios científicos."]],
      t: modes([["Mostrar mares, gelo e rotas entre países", "Mostrar mares, hielo y rutas entre países"], ["Comparar bacias, costas e regiões agrícolas", "Comparar cuencas, costas y regiones agrícolas"], ["Apresentar um porto, uma cidade ou uma indústria", "Presentar un puerto, una ciudad o una industria"], ["Demonstrar o nível de detalhe em uma estrutura", "Demostrar el nivel de detalle en una estructura"]]),
      p: [[["Definir", "Definir"], ["Cada projeto recebe área, problema, orçamento e benefício esperado.", "Cada proyecto recibe área, problema, presupuesto y beneficio esperado."]],
        [["Documentar", "Documentar"], ["Mapas e imagens com data mostram a situação atual do território.", "Mapas e imágenes con fecha muestran la situación actual del territorio."]],
        [["Pactuar", "Acordar"], ["O acordo fixa direitos sobre os dados, sigilo e responsabilidades.", "El acuerdo fija derechos sobre los datos, reserva y responsabilidades."]],
        [["Medir", "Medir"], ["Indicadores comuns mostram aos dois países o que foi alcançado.", "Indicadores comunes muestran a los dos países lo que se alcanzó."]]],
      a: [[["Projetos locais", "Proyectos locales"], ["Boas propostas não chegam a quem poderia apoiá-las.", "Buenas propuestas no llegan a quien podría apoyarlas."], ["Organizar um portfólio com benefícios e evidências.", "Organizar una cartera con beneficios y evidencias."]],
        [["Redes de contato", "Redes de contacto"], ["Empresas menores têm pouco acesso a instituições no exterior.", "Las empresas menores acceden poco a instituciones externas."], ["Montar agendas coletivas com câmaras, embaixadas e agências.", "Armar agendas colectivas con cámaras, embajadas y agencias."]],
        [["Acordos", "Acuerdos"], ["A intenção perde força sem metas, prazos e responsáveis.", "La intención pierde fuerza sin metas, plazos ni responsables."], ["Definir tarefas, prazos e indicadores para cada relação.", "Definir tareas, plazos e indicadores para cada relación."]]],
      o: [[["Portfólio em mais de um idioma", "Cartera en más de un idioma"], ["Agenda de aproximação", "Agenda de aproximación"], ["Apresentação de casos", "Presentación de casos"], ["Propostas de cooperação", "Propuestas de cooperación"], ["Plano de trabalho", "Plan de trabajo"], ["Registro de compromissos e resultados", "Registro de compromisos y resultados"]],
        [["Instituições contatadas", "Instituciones contactadas"], ["Reuniões confirmadas", "Reuniones confirmadas"], ["Projetos iniciados", "Proyectos iniciados"], ["Empresas participantes", "Empresas participantes"], ["Acordos assinados", "Acuerdos firmados"], ["Resultados e recursos aprovados", "Resultados y recursos aprobados"]]],
      l: [["O uso da tecnologia por uma instituição não abre, por si só, uma porta junto a ela.", "El uso de la tecnología por una institución no abre, por sí solo, una puerta ante ella."],
        ["Reuniões, acordos e recursos dependem da decisão formal de cada um dos participantes.", "Reuniones, acuerdos y recursos dependen de la decisión formal de cada uno de los participantes."],
        ["Cada país tem regras próprias para dados e imagens, verificadas antes de cada projeto.", "Cada país tiene reglas propias para datos e imágenes, que se verifican antes de cada proyecto."]]
    }
  };

  var CH = [[["No painel", "En el panel"], ["Mapa e lista para consulta", "Mapa y lista para consulta"]], [["Por e-mail", "Por correo"], ["Alerta para cada contato", "Aviso para cada contacto"]], [["No seu sistema", "En su sistema"], ["Dados integrados por API", "Datos integrados por API"]]];
  var RI = { m: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13M15 6.5v13"/>', l: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>', b: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>', d: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', g: '<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>' };

  var CSS = ".mr{display:grid;grid-template-columns:1fr 2.1fr 1fr;border:1px solid #24405f;border-radius:14px;overflow:hidden;margin-top:30px;background:#081320}.lv-alliance .mr h3{display:flex;align-items:center;gap:12px;margin:0 0 20px;font-size:18px;font-weight:500;color:#fff}.mr h3 b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#74c2cf;color:#071018;font-size:14px;font-weight:600;flex:none}.mr-s,.mr-m{padding:28px 26px}.mr-m{background:linear-gradient(135deg,#17434c,#12293a)}.mr-s,.mr-s ul{display:flex;flex-direction:column}.mr-s ul{flex:1;list-style:none;margin:0;padding:0}.mr-s li{flex:1;display:flex;flex-direction:column;justify-content:center;margin:0;padding:13px 0;border-top:1px solid #1d3550}.mr strong{display:block;color:#fff;font-weight:500;font-size:16.5px}.mr li span,.mr-g span{display:block;color:#c4cde2;font-size:15px;line-height:1.5;margin-top:3px}.mr-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.mr-g>div{background:rgba(4,14,26,.5);border-radius:10px;padding:18px}.mr-g svg{display:block;width:28px;height:28px;color:#a9e3ed;margin-bottom:12px}" +
    "@media(max-width:480px){.mr-g{grid-template-columns:1fr}.mr-g>div{display:grid;grid-template-columns:28px 1fr;column-gap:14px}.mr-g svg{grid-row:span 2;margin:0}}" +
    ".tq-s{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin-top:30px}.tq-s article{display:flex;flex-direction:column;min-width:0}.tq-img{position:relative;border-radius:12px;overflow:hidden;background:#dfe5ea}.tq-img img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}.tq-mk{position:absolute;border:2px solid #1689c4;border-radius:4px}.tq-mk span{position:absolute;left:-2px;bottom:100%;white-space:nowrap;background:#1689c4;color:#fff;font-size:12px;line-height:1.2;padding:4px 7px;border-radius:4px 4px 4px 0}.tq-mk.r{border-color:#c93f2b}.tq-mk.r span{background:#c93f2b}" +
    ".lv-alliance .tq-cap{font-size:12.5px;color:#9fb0c9;margin:10px 0 0;line-height:1.5}.lv-alliance .tq-s h3{font-size:20px;font-weight:500;margin:16px 0 4px;color:#fff}.tq-s dl{margin:0}.tq-s dt{color:#8fb9d6;font-size:13px;margin:12px 0 2px}.tq-s dd{margin:0;color:#e3e9f3;font-size:16px;line-height:1.55}.tq-s dt.d{color:#86cf8f}.tq-s dd.d{color:#c9ecd7}.tq-s a{display:inline-block;margin-top:14px;color:#9ec5ff;font-size:15px}" +
    ".tq{background:#0a1522;border-top:1px solid #21364f;border-bottom:1px solid #21364f;margin-top:0;scroll-margin-top:0}.tq>.wrap{padding-top:70px!important;padding-bottom:70px!important}.lv-alliance .tq h2{margin:8px 0 14px}.lv-alliance .tq h3{font-size:clamp(21px,2.2vw,27px);font-weight:400;margin:54px 0 20px;color:#fff}.tq .al-label{color:#a9e3ed;font-size:14px}.lv-alliance .tq-lead{max-width:860px;font-size:18px}.lv-alliance .tq-lead a,.lv-alliance .tq-src a{color:#9ec5ff}" +
    ".tq table{width:100%;border-collapse:collapse;text-align:left}.tq thead th{font-weight:400;font-size:13.5px;color:#8fb9d6;padding:0 22px 12px 0;border-bottom:1px solid #2c4562}.tq tbody th,.tq td{vertical-align:top;padding:18px 22px 18px 0;border-bottom:1px solid #20344c;font-size:16px;line-height:1.5;color:#d2daea;font-weight:400}.tq tbody th{color:#a9e3ed;font-weight:500;white-space:nowrap}.tq tbody td{text-wrap:balance}.tq td.k{color:#fff;font-weight:500}.tq td.g{color:#c9ecd7}" +
    ".tq-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin:24px 0 0}.tq-f dt{color:#8fb9d6;font-size:13.5px}.tq-f dd{margin:4px 0 0;color:#fff;font-size:16px;line-height:1.5}.lv-alliance .tq-src{font-size:12.5px;line-height:1.55;color:#9fb0c9;margin:20px 0 0}" +
    ".tq-p{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px;counter-reset:q}.tq-p li{margin:0;padding-top:18px;border-top:2px solid #74c2cf;counter-increment:q}.tq-p strong{display:block;color:#fff;font-weight:500;font-size:18px;margin-bottom:6px}.tq-p strong:before{content:counter(q) '. ';color:#a9e3ed}.tq-p span{color:#d2daea;font-size:16px;line-height:1.55}" +
    ".tq-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px}.tq-2 ul,.tq-l{list-style:none;margin:0;padding:0}.tq-2 li{margin:0;padding:12px 0;border-bottom:1px solid #20344c;color:#d2daea;font-size:16px;line-height:1.5}.tq-l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}.tq-l li{margin:0;padding-left:18px;border-left:2px solid #f0b84a;color:#d2daea;font-size:16px;line-height:1.55}" +
    "@media(max-width:1000px){.mr{grid-template-columns:1fr}.mr-s,.mr-m{padding:24px 20px}.tq-s{grid-template-columns:1fr;gap:44px}.tq-p{grid-template-columns:1fr 1fr}.tq-l{grid-template-columns:1fr}}" +
    "@media(max-width:700px){.tq>.wrap{padding-top:46px!important;padding-bottom:46px!important}.tq-f,.tq-p,.tq-2{grid-template-columns:1fr}.tq thead{display:none}.tq tbody th,.tq td{display:block;border:0;padding:0 0 8px}.tq tr{display:block;padding:18px 0 10px;border-bottom:1px solid #20344c}.tq td[data-c]:before{content:attr(data-c);display:block;color:#8fb9d6;font-size:13px;font-weight:400}}";

  var table = function (head, rows, cls) {
    return "<table><thead><tr>" + head.map(function (h) { return '<th scope="col">' + e(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) {
      return "<tr>" + r.map(function (c, i) { return i ? '<td class="' + (cls[i] || "") + '" data-c="' + e(head[i]) + '">' + e(c) + "</td>" : '<th scope="row">' + e(c) + "</th>"; }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
  };
  var ul = function (cls, a) { return '<ul class="' + cls + '">' + a.map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ul>"; };

  window.LovacTecnico = {
    /* tudo o que entra depois do conteúdo atual */
    add: function (slug, s) { return D[slug] ? this.recv(slug, s) + this.situations(slug, s) + this.value(slug, s) + "</div>" + this.tech(slug, s) + '<div class="wrap al-detail">' : ""; },
    recv: function (slug, s) {
      es = s; var r = D[slug].e;
      var col = function (n, t, a) { return '<div class="mr-s"><h3><b>' + n + "</b>" + L(t) + "</h3><ul>" + a.map(function (x) { return "<li><strong>" + e(x[0]) + "</strong><span>" + e(x[1]) + "</span></li>"; }).join("") + "</ul></div>"; };
      return "<style>" + CSS + '</style><section class="al-block tq-rec"><h2>' + L(["O que você recebe", "Qué recibe usted"]) + '</h2><p class="tq-lead">' + e(r[0]) + '</p><div class="mr">' + col(1, ["Você informa", "Usted informa"], r[1]) +
        '<div class="mr-m"><h3><b>2</b>' + L(["A LOVAC entrega", "LOVAC entrega"]) + '</h3><div class="mr-g">' + r[2].map(function (x) { return '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + RI[x[0]] + "</svg><strong>" + e(x[1]) + "</strong><span>" + e(x[2]) + "</span></div>"; }).join("") + "</div></div>" +
        col(3, ["Como chega", "Cómo llega"], CH) + '</div><p class="tq-src">' + L(["As entregas, os canais e os prazos dependem do contrato, do evento e da cobertura.", "Las entregas, los canales y los plazos dependen del contrato, del evento y de la cobertura."]) + "</p></section>";
    },
    situations: function (slug, s) {
      es = s; var d = D[slug]; if (!d) return "";
      var lb = [["A situação", "La situación"], ["O que o satélite mostra", "Lo que muestra el satélite"], ["O que a equipe faz", "Lo que hace el equipo"]];
      return '<section class="al-block tq-sit"><h2>' + L(["Imagine esta situação", "Imagine esta situación"]) + '</h2><div class="tq-s">' + d.s.map(function (x, i) {
        return '<article><div class="tq-img"><img src="/midia/aliancas/' + slug + "/" + (x[8] || "exemplo-" + (i + 1)) + '.webp?v=2" width="1200" height="675" alt="' + e(x[4]) + '" loading="lazy" decoding="async">' +
          x[5].map(function (m) { return '<div class="tq-mk ' + m[5] + '" style="left:' + m[0] + "%;top:" + m[1] + "%;width:" + m[2] + "%;height:" + m[3] + '%"><span>' + e(m[4]) + "</span></div>"; }).join("") +
          '</div><p class="tq-cap">' + e(x[4]) + L([". Imagem: ICEYE.", ". Imagen: ICEYE."]) + "</p><h3>" + e(x[0]) + "</h3><dl>" +
          lb.map(function (l, j) { var c = j === 2 ? ' class="d"' : ""; return "<dt" + c + ">" + L(l) + "</dt><dd" + c + ">" + e(x[j + 1]) + "</dd>"; }).join("") + "</dl>" +
          (x[6] ? '<a href="' + x[6] + '">' + L([["Caso real: ler o estudo", "Caso real: leer el estudio"], ["Conheça o evento da imagem", "Conozca el evento de la imagen"], ["Caso real: conhecer o trabalho", "Caso real: conocer el trabajo"]][x[7] || 0]) + " ↗</a>" : "") + "</article>";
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
        h(t.h || ["Dados de enchente", "Datos de inundación"]) + table(t.c || [["Momento", "Momento"], ["Dado", "Dato"], ["Prazo", "Plazo"], ["Detalhe", "Detalle"]], t.r, ["", "k"]) +
        '<dl class="tq-f">' + t.f.map(function (x) { return "<div><dt>" + e(x[0]) + "</dt><dd>" + e(x[1]) + "</dd></div>"; }).join("") + '</dl><p class="tq-src">' + L(t.n ? ["Fontes: ", "Fuentes: "] : ["Fonte: ", "Fuente: "]) + (t.n ? t.s : [[t.s, FI]]).map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener noreferrer">' + e(x[0]) + " ↗</a>"; }).join(" · ") + (t.n ? ". " + L(t.n) : "") + "</p>" +
        h(["Como os dados são processados", "Cómo se procesan los datos"]) + '<ol class="tq-p">' + d.p.map(function (x) { return "<li><strong>" + e(x[0]) + "</strong><span>" + e(x[1]) + "</span></li>"; }).join("") + "</ol>" +
        h(["Onde a análise entra na operação", "Dónde entra el análisis en la operación"]) + table([["Etapa", "Etapa"], ["O problema", "El problema"], ["Como resolvemos", "Cómo lo resolvemos"]], d.a, ["", "", "g"]) +
        '<div class="tq-2"><div>' + h(["Entregáveis previstos", "Entregables previstos"]) + ul("", d.o[0]) + "</div><div>" + h(["Indicadores de resultado", "Indicadores de resultados"]) + ul("", d.o[1]) + "</div></div>" +
        h(["Limites do resultado", "Límites del resultado"]) + ul("tq-l", d.l) + "</div></section>";
    }
  };
})();
