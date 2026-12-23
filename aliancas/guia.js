/* Alianças: "O produto em resumo", diferenciais do radar e "Imagine esta situação" (PT e ES).
   Situações do dia a dia e casos reais publicados (7º item: logo, nome e página do caso); imagens reais da ICEYE em /midia/aliancas/<slug>/exemplo-<1..3>.webp
   (docs/tools/aliancas-satelite.py). Textos equivalentes têm o mesmo tamanho (±10%): confira com node aliancas/validar.cjs. */
(function () {
  "use strict";
  var es = false;
  var L = function (a) { return a[es ? 1 : 0]; };
  var esc = function (x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };

  /* r: [que produto é, para que serve, onde usar, como usar] em [PT, ES]
     choices: seletor opcional de cenários. labels: três perguntas de cada cenário.
     s: [título, situação, o que o satélite mostra, o que a equipe faz, legenda, marcações [x, y, larg, alt, rótulo, cor]] */
  var G = {
    "inteligencia-esg": {
      r: [["Um painel que mostra no mapa fábricas, depósitos e fornecedores em áreas sujeitas a enchentes.", "Un panel que ubica en un mapa fábricas, almacenes y proveedores en zonas que pueden inundarse."],
        ["Para identificar quais empresas, atividades e empregos podem ser afetados pela mesma enchente.", "Para saber qué empresas, actividades y empleos pueden verse afectados por la misma inundación."],
        ["Na análise de uma cadeia de fornecedores, de um polo industrial ou das empresas de uma região.", "En el análisis de una red de proveedores, un distrito industrial o las empresas de una región."],
        ["Você informa os endereços. A LOVAC cruza os dados com imagens de radar e gera mapas e alertas.", "Usted envía las direcciones. LOVAC cruza la lista con datos de radar y genera mapas y alertas."]],
      choices: [["Produção", "Fábricas"], ["Entregas", "Entregas"], ["Estoques", "Reservas"]],
      labels: [["O que está em jogo", "Lo que está en juego"], ["O que o mapa mostra", "Lo que muestra el mapa"], ["O que a equipe pode avaliar", "Qué puede evaluar el equipo"]],
      s: [[["E se as peças não chegarem?", "¿Y si no llegan las piezas?"],
          ["A fábrica tem peças para dois dias. O rio transbordou perto do depósito do fornecedor.", "La fábrica tiene piezas para dos días. Hay una crecida junto al almacén del proveedor."],
          ["A mancha azul indica se o depósito do fornecedor fica dentro ou fora da área inundada.", "La zona azul indica si el almacén del proveedor está dentro o fuera del área inundada."],
          ["Se o estoque cobre o atraso e em que momento o plano de contingência poderia ser útil.", "Si las reservas cubren el retraso y en qué momento el plan de contingencia sería útil."],
          ["Enchente nos EUA após o furacão Helene", "Tras el huracán Helene, Estados Unidos"], [[14, 40, 26, 24, ["Área alagada", "Zona inundada"], ""], [62, 52, 32, 34, ["Fora da área", "Fuera del área"], "g"]]],
        [["A carga vai chegar a tempo?", "¿Llegará la carga a tiempo?"],
          ["Um caminhão sai para entregar alimentos a três mercados. A chuva inunda parte da rota.", "Un camión con alimentos abastece a tres mercados. La lluvia inunda parte del trayecto."],
          ["No mapa, a rodovia cruza a mancha azul nos trechos onde a água pode afetar o trânsito.", "El trazado de la carretera cruza la zona azul donde el agua podría afectar al tráfico."],
          ["Quais trechos vale verificar com a equipe local e como um desvio afetaria as entregas.", "Qué tramos cabe verificar con el equipo local y cómo un desvío afectaría las entregas."],
          ["Área alagada em Tweed Heads, Austrália", "Área anegada en Tweed Heads, Australia"], [[44, 36, 24, 26, ["Trecho exposto", "Tramo expuesto"], "y"]]],
        [["E se o vale alagar de novo?", "¿Y si se inunda este valle?"],
          ["Metade dos fornecedores fica no mesmo vale. A última enchente atingiu parte da região.", "La mitad de los proveedores está en el mismo valle. La última crecida alcanzó la zona."],
          ["A mancha da inundação revela quais fornecedores poderiam ser atingidos ao mesmo tempo.", "La zona azul en el mapa indica qué proveedores pueden verse afectados al mismo tiempo."],
          ["Quais produtos poderiam faltar primeiro se as entregas do vale parassem por sete dias.", "Qué productos podrían faltar primero si los envíos del valle se detuvieran una semana."],
          ["Europa Central após a tempestade Boris", "La tormenta Boris sobre Europa Central"], [[37, 26, 46, 44, ["Área atingida", "Zona afectada"], ""]]]] },
    "certificacao-esg": {
      r: [["Um dossiê com imagens de satélite datadas que mostra como cada área ambiental evolui no tempo.", "Un dossier con imágenes satelitales fechadas que muestra cómo evoluciona cada área ambiental."],
        ["Provar a auditores, clientes e financiadores que o compromisso ambiental está sendo cumprido.", "Probar a auditores, clientes y financiadores que el compromiso ambiental se está cumpliendo."],
        ["Em reservas, áreas de compensação, florestas plantadas, obras e propriedades de fornecedores.", "En reservas, áreas de compensación, bosques plantados, obras y predios de los proveedores."],
        ["Você informa os limites da área. A LOVAC acompanha as mudanças e entrega o histórico datado.", "Usted informa los límites del área. LOVAC sigue los cambios y entrega el historial fechado."]],
      s: [[["Reserva de empresa de celulose", "Reserva de empresa de celulosa"],
          ["A empresa prometeu conservar uma mata. O auditor pede uma prova de que ela continua lá.", "La empresa prometió conservar un bosque. El auditor pide una prueba de que sigue ahí."],
          ["A mata em pé em cinza claro e as áreas abertas em tons escuros, com limites bem visíveis.", "El bosque en gris claro y las áreas abiertas en tonos oscuros, con límites bien visibles."],
          ["Anexa as imagens datadas ao relatório e envia técnicos só aos pontos que mudaram.", "Adjunta las imágenes fechadas al informe y envía técnicos solo a los puntos que cambiaron."],
          ["Floresta Amazônica", "Selva Amazónica"], [[22, 27, 48, 26, ["Área aberta", "Área abierta"], "y"], [8, 60, 32, 32, ["Mata em pé", "Bosque en pie"], "g"]]],
        [["Recuperação de área degradada", "Recuperación de área degradada"],
          ["Uma cooperativa quer recuperar um trecho de mata e precisa mostrar cada avanço obtido.", "Una cooperativa quiere recuperar un tramo de bosque y necesita mostrar cada avance."],
          ["Onde o solo foi mexido por mineração e quais trechos em volta ainda têm árvores em pé.", "Dónde la minería removió el suelo y qué tramos de alrededor aún tienen árboles en pie."],
          ["Define onde plantar primeiro e compara novas imagens com a de hoje a cada período.", "Define dónde plantar primero y compara las nuevas imágenes con la de hoy cada período."],
          ["Amazônia · Mining: mineração", "Amazonia · Mining: minería"], [[54, 60, 30, 24, ["Solo mexido", "Suelo removido"], "y"]]],
        [["Floresta dos chimpanzés, Gombe", "Bosque de chimpancés en Gombe"],
          ["Sob as árvores há uma antiga estação de pesquisa que o satélite óptico mal distingue.", "Bajo los árboles hay una antigua estación de estudio que el satélite óptico casi no ve."],
          ["A encosta com floresta e as construções. O radar também captou a estação sob as copas.", "La ladera con bosque y las construcciones. El radar captó la estación bajo las copas."],
          ["Confirma o que o radar enxerga e leva o método às florestas da Bacia do Congo.", "Confirma lo que el radar detecta y lleva el método a los bosques de la cuenca del Congo."],
          ["Parque Nacional de Gombe, Tanzânia", "Parque Nacional de Gombe, Tanzania"], [[68, 48, 22, 32, ["Construções", "Construcciones"], "y"], [18, 38, 34, 34, ["Encosta", "Ladera"], "g"]],
          { logo: "/2021_JGI_LOGO_SIGNATURE_GREEN_420.png", nome: "Jane Goodall Institute", href: "/solucoes/desmatamento/" }]] },
    "mercados-internacionais": {
      r: [["Um passaporte de origem: documentos do fornecedor ligados a imagens de satélite da propriedade.", "Un pasaporte de origen: documentos del proveedor unidos a imágenes satelitales de su predio."],
        ["Responder ao comprador estrangeiro de onde vem o produto e se houve desmatamento na área.", "Responder al comprador extranjero de dónde viene el producto y si hubo deforestación."],
        ["Em cadeias de soja, carne, couro, café, madeira e celulose que vendem para outros países.", "En cadenas de soja, carne, cuero, café, madera y celulosa que venden a otros países."],
        ["Você cadastra fornecedores e propriedades. A LOVAC aponta quais áreas pedem verificação.", "Usted registra proveedores y predios. LOVAC señala qué áreas necesitan una verificación."]],
      s: [[["Exportadora de soja em grão", "Exportadora de soja en grano"],
          ["O comprador europeu pergunta se a soja veio de uma área desmatada há pouco tempo.", "El comprador europeo pregunta si la soja vino de un área deforestada hace poco tiempo."],
          ["Clareiras já com cultivo e trechos com árvores derrubadas, contornados um a um.", "Claros que ya tienen cultivo y tramos con árboles derribados, marcados uno por uno."],
          ["Separa o lote suspeito, pede documentos ao fornecedor e libera só o que foi conferido.", "Aparta el lote dudoso, pide documentos al proveedor y libera solo lo que se verificó."],
          ["Amazônia · Planting: cultivo; Fallen trees: árvores derrubadas", "Amazonia · Planting: cultivo; Fallen trees: árboles derribados"], [[40, 50, 12, 21, ["Derrubada", "Tala"], "y"], [47, 85, 15, 14, ["Cultivo", "Cultivo"], ""]]],
        [["Frigorífico e suas fazendas", "Frigorífico y sus proveedores"],
          ["O frigorífico compra de muitas fazendas e não consegue visitar todas elas no ano.", "El frigorífico compra a muchas fincas y no consigue visitarlas todas durante el año."],
          ["As divisões do terreno, os caminhos e as áreas de uso rural, sem depender do sol.", "Las divisiones del terreno, los caminos y las áreas de uso rural, sin depender del sol."],
          ["Compara com a imagem anterior e visita somente as fazendas onde o terreno mudou.", "Compara con la imagen anterior y visita solamente las fincas donde el terreno cambió."],
          ["Área rural vista por radar", "Área rural vista por radar"], [[10, 66, 44, 26, ["Área de uso rural", "Área de uso rural"], ""]]],
        [["Exportadora de madeira nobre", "Exportadora de madera noble"],
          ["A empresa declara de onde tira a madeira. O cliente quer ver essa área com os olhos.", "La empresa declara de dónde saca la madera. El cliente quiere ver esa área con sus ojos."],
          ["A copa das árvores com detalhe, as clareiras e as construções no meio da floresta.", "La copa de los árboles con detalle, los claros y las construcciones dentro del bosque."],
          ["Cruza a imagem com a autorização de corte e leva o resultado à auditoria externa.", "Cruza la imagen con el permiso de tala y lleva el resultado a la auditoría externa."],
          ["Floresta com construções", "Bosque con construcciones"], [[44, 32, 13, 20, ["Construção", "Construcción"], "y"], [70, 18, 22, 40, ["Árvores", "Árboles"], "g"]]]] },
    "investimentos": {
      r: [["Um dossiê técnico com mapas do antes e do depois para projetos que buscam financiamento.", "Un dossier técnico con mapas del antes y el después para proyectos que buscan financiación."],
        ["Mostrar ao financiador onde está o problema, quem será atendido e o que a obra mudou.", "Mostrar al financiador dónde está el problema, a quién atiende y qué cambió con la obra."],
        ["Em drenagem, saneamento, habitação, contenção de encostas e recuperação de rios.", "En drenaje, saneamiento, vivienda, contención de laderas y en recuperación de ríos."],
        ["Você define a área e a meta. A LOVAC mapeia o risco e acompanha a obra até o resultado.", "Usted define el área y la meta. LOVAC mapea el riesgo y sigue la obra hasta el resultado."]],
      s: [[["Cidades e obras de drenagem", "Ciudades y obras de drenaje"],
          ["Um grupo de cidades quer verba para drenagem e precisa provar onde a água chega.", "Un grupo de ciudades quiere fondos para drenaje y debe probar hasta dónde llega el agua."],
          ["Os rios em azul escuro e, em azul claro, as áreas alagadas em volta das cidades.", "Los ríos en azul oscuro y, en azul claro, las áreas inundadas alrededor de las ciudades."],
          ["Escolhe os bairros que recebem obra primeiro e anexa o mapa ao pedido de verba.", "Elige los barrios que reciben la obra primero y adjunta el mapa a la solicitud."],
          ["Valência, Espanha, 2024", "Valencia, España, 2024"], [[40, 60, 22, 26, ["Área prioritária", "Área prioritaria"], "y"]]],
        [["Distrito industrial alagado", "Distrito industrial inundado"],
          ["Um distrito industrial alaga a cada cheia e busca crédito para proteger os acessos.", "Un distrito industrial se inunda en cada crecida y busca crédito para proteger accesos."],
          ["Qual lado do canal alagou, qual ficou seco e quais construções a água alcançou.", "Qué lado del canal se inundó, cuál quedó seco y a qué edificios llegó el agua esa vez."],
          ["Calcula a obra pelo lado que alaga e usa a imagem para explicar o pedido ao banco.", "Calcula la obra por el lado que se inunda y usa la imagen para explicarla al banco."],
          ["Goshogawara, Japão, 2022", "Goshogawara, Japón, 2022"], [[26, 50, 34, 38, ["Lado alagado", "Lado inundado"], ""], [68, 10, 28, 34, ["Lado seco", "Lado seco"], "g"]]],
        [["Recuperação de margens de rio", "Recuperación de orillas de río"],
          ["Um programa regional quer recuperar margens e proteger quem mora perto do rio.", "Un programa regional quiere recuperar orillas y proteger a quienes viven cerca del río."],
          ["O caminho do rio inteiro em uma só imagem e os pontos onde ele saiu do leito.", "El recorrido de todo el río en una sola imagen y los puntos donde salió de su cauce."],
          ["Divide o rio em trechos, define a ordem das obras e mede cada um depois de pronto.", "Divide el río en tramos, define el orden de obras y mide cada uno una vez terminado."],
          ["Poza Rica, México, 2025", "Poza Rica, México, 2025"], [[62, 5, 14, 24, ["Trecho 1", "Tramo 1"], "y"], [43, 48, 14, 34, ["Trecho 2", "Tramo 2"], "y"]]]] },
    "credito-seguros": {
      r: [["Um mapa da carteira: imóveis em garantia e bens segurados sobre a água vista do espaço.", "Un mapa de la cartera: inmuebles en garantía y bienes asegurados sobre el agua observada."],
        ["Saber quais contratos foram atingidos e atender primeiro quem mais precisa de ajuda.", "Saber qué contratos fueron afectados y atender primero a quien más necesita de ayuda."],
        ["Em bancos, cooperativas de crédito, seguradoras, corretoras e fundos com bens em garantia.", "En bancos, cooperativas de crédito, aseguradoras, corredoras y fondos con garantías."],
        ["Você envia os endereços da carteira. A LOVAC devolve a lista de bens na área atingida.", "Usted envía las direcciones de la cartera. LOVAC devuelve la lista de bienes afectados."]],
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
          ["Miyazaki, Japão, setembro de 2022", "Miyazaki, Japón, septiembre de 2022"], [],
          { logo: "/logo-tokio-marine_logo-1.png.webp", nome: "Tokio Marine", href: "/cases/tokio-marine/" }]] },
    "resiliencia-climatica": {
      r: [["Um serviço de mapas e alertas que acompanha a enchente antes, durante e depois do evento.", "Un servicio de mapas y alertas que sigue la inundación antes, durante y después del evento."],
        ["Proteger pessoas e estoques, manter o que puder funcionar e voltar a operar mais cedo.", "Proteger personas e inventarios, mantener lo que pueda operar y volver a abrir antes."],
        ["Em redes de lojas, hospitais, farmácias, transporte, energia e serviços de uma cidade.", "En redes de tiendas, hospitales, farmacias, transporte, energía y servicios urbanos."],
        ["Você cadastra as unidades. A LOVAC avisa quais estão em risco e quais foram atingidas.", "Usted registra las unidades. LOVAC avisa cuáles están en riesgo y cuáles se afectaron."]],
      s: [[["Redes de supermercados", "Redes de supermercados"],
          ["Um furacão se aproxima do litoral, onde a rede tem lojas, depósitos e equipes.", "Un huracán se acerca a la costa, donde la red tiene tiendas, almacenes y equipos."],
          ["Onde a água do mar entrou e, em cores quentes, as construções mais atingidas.", "Dónde entró el agua del mar y, en colores cálidos, los edificios que más sufrieron."],
          ["Abre primeiro as lojas em área seca e manda água e comida para os outros bairros.", "Abre primero las tiendas en áreas secas y envía agua y comida a los demás barrios."],
          ["Furacão Milton, Flórida, EUA, 2024", "Huracán Milton, Florida, EE. UU., 2024"], [[46, 66, 26, 32, ["Mais atingidas", "Más afectadas"], "r"], [37, 14, 19, 38, ["Lojas a verificar", "Por verificar"], "y"]]],
        [["Transportes na Austrália", "Carreteras en Australia"],
          ["O ciclone Alfred alagou rodovias e ferrovias, e o governo precisava medir o impacto.", "El ciclón Alfred inundó carreteras y vías férreas, y había que medir el impacto."],
          ["Os rios cheios em azul e as rodovias em linhas coloridas, no mesmo mapa da região.", "Los ríos crecidos en azul y las carreteras en líneas de color, en el mismo mapa."],
          ["Usa os dados nos painéis de resposta e compara com os próprios mapas de enchente.", "Usa los datos en sus paneles de respuesta y los compara con sus propios mapas."],
          ["Lismore, Austrália, março de 2025", "Lismore, Australia, marzo de 2025"], [[64, 32, 24, 30, ["Estrada alagada", "Vía inundada"], "r"]],
          { logo: "/logos/nsw-government.svg", nome: "Transport for NSW", href: "/cases/transport-nsw/" }],
        [["Prefeitura de uma cidade", "Gobierno de una ciudad"],
          ["A cidade precisa saber quais escolas e postos de saúde ficaram isolados pela água.", "La ciudad necesita saber qué escuelas y centros de salud quedaron aislados por agua."],
          ["A largura que o rio tomou e os bairros nas duas margens, mesmo com céu fechado.", "El ancho que tomó el río y los barrios en ambas orillas, incluso con cielo cubierto."],
          ["Leva equipes aos pontos isolados e decide quais escolas podem servir de abrigo.", "Lleva equipos a los puntos aislados y decide qué escuelas pueden servir de refugio."],
          ["Bundaberg, Austrália, 2026", "Bundaberg, Australia, 2026"], [[40, 42, 24, 24, ["Bairros a verificar", "Barrios por verificar"], "y"]]]] },
    "inteligencia-setorial": {
      r: [["Módulos de monitoramento por satélite prontos para a rotina de cada setor da economia.", "Módulos de monitoreo satelital listos para la rutina de cada sector de la economía local."],
        ["Vigiar ativos espalhados e enviar a equipe de campo só aonde algo de fato aconteceu.", "Vigilar activos dispersos y enviar al equipo de campo solo adonde algo ocurrió de verdad."],
        ["Em redes de energia e água, minas, portos, ferrovias, telecomunicações e indústrias.", "En redes de energía y agua, minas, puertos, ferrocarriles, telecomunicaciones e industrias."],
        ["Você escolhe os ativos e o risco. A LOVAC ajusta o mapa, o alerta e o relatório ao setor.", "Usted elige los activos y el riesgo. LOVAC ajusta el mapa, la alerta y el informe al sector."]],
      s: [[["Concessionária de energia", "Concesionaria de energía"],
          ["A enchente avança sobre a rede e a concessionária precisa proteger as equipes.", "La inundación avanza sobre la red y la concesionaria debe proteger a sus equipos."],
          ["As linhas da rede sobre a água. Os trechos em vermelho cruzam a área alagada.", "Las líneas de la red sobre el agua. Los tramos en rojo cruzan el área inundada."],
          ["Desliga com segurança, manda equipes aos trechos críticos e prevê a religação.", "Corta con seguridad, envía equipos a los tramos críticos y prevé la reconexión."],
          ["Rede elétrica e enchente", "Red eléctrica e inundación"], [[23, 44, 13, 20, ["Trecho crítico", "Tramo crítico"], "r"], [81, 57, 12, 26, ["Trecho crítico", "Tramo crítico"], "r"]]],
        [["Mineradora a céu aberto", "Minería a cielo abierto"],
          ["A mina tem quilômetros de taludes e acessos. Vistoriar tudo a pé leva semanas.", "La mina tiene kilómetros de taludes y accesos. Recorrer todo a pie lleva semanas."],
          ["Os degraus da cava, as estradas internas e as encostas em volta, em relevo.", "Los escalones de la mina, los caminos internos y las laderas de alrededor, en relieve."],
          ["Compara duas datas, inspeciona o ponto que mudou e confere com os sensores.", "Compara dos fechas, inspecciona el punto que cambió y lo coteja con los sensores."],
          ["Mina a céu aberto", "Mina a cielo abierto"], [[36, 42, 32, 28, ["Cava", "Fosa"], ""], [66, 24, 18, 42, ["Taludes", "Taludes"], "y"]]],
        [["Terminal de contêineres", "Terminal de contenedores"],
          ["O terminal quer saber como está a ocupação do pátio e a fila de navios à noite.", "La terminal quiere saber cómo está la ocupación del patio y la fila de barcos."],
          ["As pilhas de contêineres em branco e os navios no canal, mesmo no escuro total.", "Las pilas de contenedores en blanco y los barcos en el canal, incluso a oscuras."],
          ["Ajusta turnos e berços e verifica no local qualquer mudança que não esperava.", "Ajusta turnos y muelles y verifica en el lugar cualquier cambio que no esperaba."],
          ["Porto de Roterdã, Países Baixos", "Puerto de Róterdam, Países Bajos"], [[12, 4, 34, 90, ["Contêineres", "Contenedores"], ""], [56, 3, 11, 36, ["Navios", "Barcos"], "y"]]]] },
    "observatorio-esg": {
      r: [["Um centro de estudos que transforma imagens de satélite em boletins e indicadores regionais.", "Un centro de estudios que convierte imágenes satelitales en boletines e indicadores."],
        ["Dar números confiáveis a quem decide sobre obras, crédito, normas e desenvolvimento.", "Dar cifras confiables a quien decide sobre obras, crédito, normas y desarrollo local."],
        ["Em entidades empresariais, universidades, governos, bancos e organismos multilaterais.", "En entidades empresariales, universidades, gobiernos, bancos y entes multilaterales."],
        ["A entidade escolhe os temas. A LOVAC fornece os mapas e a equipe publica os resultados.", "La entidad elige los temas. LOVAC aporta los mapas y el equipo publica los resultados."]],
      s: [[["Boletim pós-desastre", "Boletín tras un desastre"],
          ["Um furacão atravessa a região e todos pedem o tamanho do estrago ao mesmo tempo.", "Un huracán cruza la región y todos piden la dimensión del daño al mismo tiempo."],
          ["O território inteiro em um só mapa, com as áreas alagadas marcadas em verde.", "El territorio entero en un solo mapa, con las áreas inundadas marcadas en verde."],
          ["Publica um boletim com as cidades atingidas e leva os dados às autoridades.", "Publica un boletín con las ciudades afectadas y lleva los datos a las autoridades."],
          ["Furacão Melissa, Jamaica, 2025", "Huracán Melissa, Jamaica, 2025"], [[18, 42, 17, 18, ["Áreas alagadas", "Áreas inundadas"], ""], [48, 60, 28, 30, ["Áreas alagadas", "Áreas inundadas"], ""]]],
        [["Planejamento regional", "Planificación regional"],
          ["Vários municípios disputam recursos e falta um critério igual para comparar todos.", "Varios municipios disputan recursos y falta un criterio igual para compararlos."],
          ["Construções destruídas em vermelho e intactas em verde, dentro do mesmo limite.", "Edificios destruidos en rojo e intactos en verde, dentro de un mismo perímetro."],
          ["Compara as cidades com a mesma régua e propõe onde aplicar o recurso primeiro.", "Compara las ciudades con la misma vara y propone dónde aplicar el recurso primero."],
          ["Incêndio em Los Angeles, EUA, 2025", "Incendio en Los Ángeles, EE. UU., 2025"], [[66, 60, 18, 26, ["Mais danos", "Más daños"], "r"], [11, 46, 26, 36, ["Menos danos", "Menos daños"], "g"]]],
        [["Guia para exportadores", "Guía para exportadores"],
          ["Uma nova regra exige prova de origem e as pequenas empresas não sabem começar.", "Una nueva norma exige prueba de origen y las pequeñas empresas no saben empezar."],
          ["O desenho da região: matas, pastos, estradas e áreas que foram abertas há pouco.", "El dibujo de la región: bosques, pastos, caminos y áreas que se abrieron hace poco."],
          ["Explica a regra em um guia simples e indica quais áreas pedem mais documentos.", "Explica la norma en una guía simple e indica qué áreas piden más documentación."],
          ["Imagem óptica de área rural na Amazônia", "Imagen óptica de área rural en la Amazonia"], [[49, 13, 17, 14, ["Solo exposto", "Suelo expuesto"], "y"], [2, 58, 18, 24, ["Mata", "Bosque"], "g"]]]] },
    "associativismo": {
      r: [["Uma assinatura coletiva de satélite: a entidade contrata e todos os associados usam juntos.", "Una suscripción satelital colectiva: la entidad contrata y todos los asociados la usan."],
        ["Dar à pequena empresa a mesma informação de risco que hoje só as grandes conseguem.", "Dar a la pequeña empresa la misma información de riesgo que hoy solo tienen las grandes."],
        ["Em federações, associações comerciais, cooperativas, sindicatos e cadeias produtivas.", "En federaciones, asociaciones comerciales, cooperativas, gremios y cadenas productivas."],
        ["A entidade define a região. Cada empresa cadastra seu endereço e escolhe o nível de uso.", "La entidad define la región. Cada empresa registra su dirección y elige el nivel de uso."]],
      s: [[["Federação de empresas", "Federación de empresas"],
          ["Uma barragem se rompe e centenas de associados perguntam se serão atingidos.", "Una presa se rompe y cientos de asociados preguntan si van a resultar afectados."],
          ["Por onde a água desceu e até onde ela se espalhou, em um único mapa da região.", "Por dónde bajó el agua y hasta dónde se extendió, en un único mapa de la región."],
          ["Envia um só alerta a todos e indica quais associados estão perto da água.", "Envía una sola alerta a todos e indica qué asociados se encuentran cerca del agua."],
          ["Michigan, EUA, 2021", "Míchigan, EE. UU., 2021"], [[45, 30, 24, 36, ["Água espalhada", "Agua extendida"], ""], [72, 10, 24, 40, ["Área seca", "Área seca"], "g"]]],
        [["Cooperativa agrícola", "Cooperativa agrícola"],
          ["Pequenos produtores querem acompanhar suas áreas, mas um satélite sai caro.", "Pequeños productores quieren seguir sus áreas, pero un satélite resulta caro."],
          ["As divisas entre lavouras, os canais e até as torres de energia no terreno.", "Los límites entre cultivos, los canales y hasta las torres eléctricas del campo."],
          ["Divide o custo de uma imagem entre todos e entrega a cada um a sua parte.", "Reparte el costo de una imagen entre todos y entrega a cada uno la parte suya."],
          ["Área agrícola vista por radar", "Área agrícola vista por radar"], [[30, 8, 42, 36, ["Lavouras", "Cultivos"], "g"], [76, 66, 8, 32, ["Torre", "Torre"], "y"]]],
        [["Associação comercial", "Asociación comercial"],
          ["Choveu forte e a associação quer ajudar os lojistas, mas não sabe quem procurar.", "Llovió fuerte y la asociación quiere ayudar a comerciantes sin saber a quién llamar."],
          ["Rua por rua, a água em azul e os prédios atingidos com cor amarela no mapa.", "Calle por calle, el agua en azul y los edificios afectados en amarillo en el mapa."],
          ["Liga primeiro para os lojistas em amarelo e reúne apoio de bancos e parceiros.", "Llama primero a los comercios en amarillo y reúne apoyo de bancos y de socios."],
          ["Hallandale Beach, Flórida, EUA, 2024", "Hallandale Beach, Florida, EE. UU., 2024"], [[62, 14, 28, 44, ["Ligar primeiro", "Llamar primero"], "y"]]]] },
    "internacionalizacao": {
      r: [["Um programa de cooperação internacional apoiado em casos reais de satélite de outros países.", "Un programa de cooperación internacional apoyado en casos reales de satélite de otros países."],
        ["Abrir conversas com governos, empresas e universidades levando algo concreto à mesa.", "Abrir conversaciones con gobiernos, empresas y universidades con algo concreto en mano."],
        ["Em missões empresariais, fóruns, acordos de pesquisa e projetos entre dois ou mais países.", "En misiones empresariales, foros, acuerdos de investigación y proyectos entre países."],
        ["A entidade escolhe o tema e o país. A LOVAC prepara os casos, os mapas e a agenda técnica.", "La entidad elige el tema y el país. LOVAC prepara los casos, los mapas y la agenda técnica."]],
      s: [[["Missão empresarial à Finlândia", "Misión empresarial a Finlandia"],
          ["Uma comitiva vai ao país de origem da tecnologia e quer uma pauta que interesse.", "Una comitiva va al país de origen de la tecnología y quiere una agenda de interés."],
          ["O gelo do mar no norte da Europa, que muda em um dia e decide a rota dos navios.", "El hielo marino en el norte de Europa, que cambia en un día y decide las rutas."],
          ["Usa o caso para abrir a conversa e propõe um projeto parecido para os nossos rios.", "Usa el caso para abrir la conversación y propone un proyecto similar para sus ríos."],
          ["Golfo de Bótnia, Mar Báltico", "Golfo de Botnia, Mar Báltico"], [[12, 8, 62, 50, ["Gelo no mar", "Hielo en el mar"], ""]]],
        [["Missão de empresas exportadoras", "Misión de empresas exportadoras"],
          ["Exportadores visitam um porto estrangeiro e querem mostrar seriedade ao comprador.", "Exportadores visitan un puerto extranjero y quieren mostrar seriedad al comprador."],
          ["Tanques e píer com tanto detalhe que dá para contar cada estrutura do terminal.", "Tanques y muelle con tanto detalle que se puede contar cada estructura del terminal."],
          ["Apresenta o próprio terminal do mesmo jeito e combina quais dados vai compartilhar.", "Presenta su propio terminal del mismo modo y acuerda qué datos va a compartir luego."],
          ["Porto de Roterdã, Países Baixos", "Puerto de Róterdam, Países Bajos"], [[5, 64, 88, 34, ["Tanques", "Tanques"], ""], [30, 22, 32, 22, ["Píer", "Muelle"], "y"]]],
        [["Pesquisa entre universidades", "Estudios entre universidades"],
          ["Duas universidades querem estudar o clima juntas, mas estão em lados opostos.", "Dos universidades quieren estudiar el clima juntas, pero están en lados opuestos."],
          ["O gelo da Antártida em alta definição, em um lugar onde quase ninguém chega.", "El hielo de la Antártida en alta definición, en un lugar adonde casi nadie llega."],
          ["Trabalham sobre as mesmas imagens e publicam os resultados com método comum.", "Trabajan sobre las mismas imágenes y publican los resultados con un método común."],
          ["Antártida", "Antártida"], [[40, 6, 54, 44, ["Gelo", "Hielo"], ""]]]] }
  };

  var Q = [["Que produto é esse?", "¿Qué producto es?"], ["Para que serve?", "¿Para qué sirve?"], ["Onde posso usar?", "¿Dónde puedo usarlo?"], ["Como usar?", "¿Cómo se usa?"]];
  var OPT = [[["Satélite óptico", "Satélite óptico"], ["Funciona como uma câmera fotográfica no espaço. Depende da luz do sol e de céu limpo: à noite ou com nuvens, não mostra o solo.", "Funciona como una cámara fotográfica en el espacio. Depende de la luz del sol y del cielo despejado: de noche o con nubes, no muestra el suelo."]],
    [["Satélite SAR (radar de abertura sintética)", "Satélite SAR (radar de apertura sintética)"], ["Não fotografa: envia ondas de radar e forma a imagem com o sinal que volta do solo. Funciona de dia, à noite e através das nuvens.", "No fotografía: envía ondas de radar y forma la imagen con la señal que vuelve del suelo. Funciona de día, de noche y a través de las nubes."]]];
  var CSS = ".gx-sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid #294764;border-radius:14px;overflow:hidden;background:#0b1728}.gx-sum>div{padding:26px 24px 28px;border-left:1px solid #1e3852}.gx-sum>div:first-child{border-left:0}.al-detail .gx-sum h3{font-size:19px;margin:0 0 10px;color:#8edcff}.al-detail .gx-sum p{font-size:16px;line-height:1.6;color:#e1e9f5}" +
    ".gx-dif{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin-top:30px}.gx-dif svg{display:block;width:28px;height:28px;fill:none;stroke:#8edcff;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;margin-bottom:14px}.al-detail .gx-dif h3{font-size:18px;margin:0 0 8px}.al-detail .gx-dif p{font-size:15.5px;line-height:1.6}" +
    ".gx-near{margin-top:18px}.gx-near figure{margin:0}.gx-near .gx-img{aspect-ratio:21/9}.al-detail p.gx-src{font-size:12.5px;line-height:1.5;color:#93a5be;margin:10px 0 0}.gx-pair{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:6px}.gx-pair figure{margin:0}.gx-img{position:relative;aspect-ratio:16/9;overflow:hidden;border-radius:10px;background:#050d17}.gx-in{position:absolute;inset:0;animation:gx-zoom 16s ease-in-out infinite alternate}.gx-in img{display:block;width:100%;height:100%;object-fit:cover}.lv-alliance figcaption.gx-cap{font-size:13px;line-height:1.5;color:#bbc8dc;margin-top:10px}" +
    ".gx-mk{position:absolute;--c:#8edcff;border:1.5px solid var(--c);border-radius:3px;box-shadow:0 0 0 1px rgba(4,12,22,.6),inset 0 0 0 1px rgba(4,12,22,.35)}.gx-mk.y{--c:#ffcf6b}.gx-mk.g{--c:#6fe3a8}.gx-mk.r{--c:#ff8f74}.gx-mk span{position:absolute;left:-1.5px;top:-1.5px;font-size:12.5px;line-height:1;font-weight:500;color:#07121e;background:var(--c);padding:5px 8px;border-radius:3px 0 3px 0;white-space:nowrap}" +
    ".gx-sit{margin-top:56px}.al-detail .gx-sit>h3{font-size:clamp(23px,2.8vw,31px);font-weight:400;margin:0 0 10px}.gx-ex{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(24px,3.6vw,48px);align-items:center;padding:34px 0;border-bottom:1px solid #24354c}.gx-ex:last-child{border:0;padding-bottom:0}.gx-ex figure{margin:0;min-width:0}.al-detail .gx-ex h4{font-size:21px;font-weight:500;line-height:1.3;margin:0 0 16px;color:#fff}.gx-ex dl{margin:0}.gx-ex dt{font-size:14px;color:#8edcff;margin:0 0 3px}.gx-ex dd{margin:0 0 15px;font-size:16px;line-height:1.55;color:#d2daea}.gx-ex dd:last-child{margin:0}.gx-ex dt.d{color:#6fdca0}.gx-ex dd.d{color:#c9ecd7}" +
    ".gx-two{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0 0 22px}.al-detail .gx-two h3{font-size:19px;color:#8edcff;margin:0 0 8px}.al-detail .gx-two p{font-size:16px;line-height:1.6}.gx-real{display:flex;align-items:center;gap:16px;margin:0 0 16px}.gx-real img{display:block;width:auto;height:auto;max-width:150px;max-height:44px;object-fit:contain;filter:brightness(0) invert(1)}.gx-real span{font-size:13px;color:#07121e;background:#8edcff;border-radius:3px;padding:4px 9px;white-space:nowrap}.lv-alliance a.gx-more{display:inline-block;margin-top:18px;font-size:15px;color:#8edcff}" +
    "@keyframes gx-zoom{to{transform:scale(1.05)}}@media(prefers-reduced-motion:reduce){.gx-in{animation:none}}@media(max-width:900px){.gx-sum,.gx-dif{grid-template-columns:1fr 1fr}.gx-sum>div:nth-child(3){border-left:0}.gx-sum>div:nth-child(n+3){border-top:1px solid #1e3852}.gx-ex{grid-template-columns:1fr}}@media(max-width:560px){.gx-sum,.gx-dif,.gx-pair,.gx-two{grid-template-columns:1fr}.gx-near .gx-img{aspect-ratio:16/9}.gx-sum>div{border-left:0;padding:20px}.gx-sum>div+div{border-top:1px solid #1e3852}.gx-dif{gap:24px}.gx-mk span{font-size:11px;padding:4px 6px}}";

  var pic = function (src, alt, mk, cap) {
    return '<figure><div class="gx-img"><div class="gx-in"><img src="/midia/aliancas/' + src + '.webp?v=2" width="1200" height="675" alt="' + esc(alt) + '" loading="lazy" decoding="async">' +
      mk.map(function (m) { return '<div class="gx-mk ' + m[5] + '" style="left:' + m[0] + "%;top:" + m[1] + "%;width:" + m[2] + "%;height:" + m[3] + '%"><span>' + esc(L(m[4])) + "</span></div>"; }).join("") + '</div></div><figcaption class="gx-cap">' + esc(cap) + "</figcaption></figure>";
  };
  /* resumo do produto + diferenciais: vêm logo abaixo do topo */
  function summary(slug, spanish) {
    es = !!spanish; var g = G[slug]; if (!g) return "";
    var P1 = ["Satélite óptico", "Satélite óptico"], P2 = ["Satélite SAR", "Satélite SAR"], P3 = ["SAR de perto", "SAR de cerca"];
    return "<style>" + CSS + '</style><section class="gx-sum" aria-label="' + esc(L(["O produto em resumo", "El producto en resumen"])) + '">' + g.r.map(function (x, i) { return "<div><h3>" + L(Q[i]) + "</h3><p>" + esc(L(x)) + "</p></div>"; }).join("") + "</section>";
  }
  /* A seleção é manual. Os rádios também permitem navegar com as setas do teclado. */
  var scenariosCSS = `
    .gx-stories{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
    .gx-stories>input{position:absolute;width:1px;height:1px;clip-path:inset(50%);margin:0}
    .gx-stories>label{display:flex;align-items:center;justify-content:center;gap:12px;min-height:60px;padding:12px 4px;color:#b7c8df;cursor:pointer;border-bottom:2px solid #2b415b;font-size:17px;font-weight:500}
    .gx-stories svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
    .gx-stories>label:hover{color:#fff;background:#0c1829}
    .gx-stories>input:focus-visible+label{outline:2px solid #fff;outline-offset:-3px}
    .gx-stories>input:checked+label{border-color:#8edcff;color:#8edcff;background:linear-gradient(transparent,#102639)}
    .gx-story{grid-area:2/1/3/-1;visibility:hidden;min-width:0}
    .gx-stories>input:checked+label+.gx-story{visibility:visible}
    .gx-story .gx-in{animation:none}
    .gx-story .gx-ex{height:100%;align-content:start}
    .al-detail .gx-story h4{font-size:clamp(22px,2.1vw,29px);margin-bottom:20px;text-wrap:balance}
    .gx-story dd{text-wrap:pretty}
    .gx-story dt.d,.gx-story dd.d{border-left:2px solid #6fdca0;padding-left:15px}
    .gx-story dt.d{margin-bottom:0;padding-bottom:3px}
    @media(prefers-reduced-motion:no-preference){
      .gx-stories>input:checked+label+.gx-story{animation:gx-enter .25s ease-out}
      .gx-stories>input:checked+label+.gx-story .gx-mk{animation:gx-enter .32s .12s ease-out backwards}
      @keyframes gx-enter{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
    }
    @media(max-width:900px){
      .gx-story .gx-ex{padding-top:22px;gap:18px}
      .al-detail .gx-story h4{margin-bottom:15px}
    }
    @media(max-width:560px){
      .gx-stories>label{flex-direction:column;gap:6px;font-size:14px}
      .gx-stories svg{width:20px;height:20px}
    }
    @media print{
      .gx-stories{display:block}
      .gx-stories>label,.gx-stories>input{display:none}
      .gx-story{visibility:visible;break-inside:avoid}
    }`;
  var scenarioIcons = [
    "M3 21V4h4v9l7-5v5l7-5v13H3Zm4-4h1m4 0h1m4 0h1",
    "M2 17V5h13v12H9M2 17h2m11-8h4l3 4v4h-2m-5 0h1M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm11.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
    "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5V14"
  ];
  function choice(name, i, content) {
    var id = "gx-choice-" + (i + 1);
    return '<input type="radio" name="gx-choice" id="' + id + '" aria-controls="' + id + '-panel"' + (i ? "" : " checked") + '>' +
      '<label for="' + id + '"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + scenarioIcons[i] + '"/></svg>' + esc(L(name)) + '</label>' +
      '<div class="gx-story" id="' + id + '-panel">' + content + '</div>';
  }
  function situations(slug, spanish) {
    es = !!spanish; var g = G[slug]; if (!g) return "";
    var labels = g.labels || [["A situação", "La situación"], ["O que o satélite mostra", "Lo que muestra el satélite"], ["O que a equipe faz", "Lo que hace el equipo"]];
    var items = g.s.map(function (x, i) {
      var fields = labels.map(function (label, j) {
        var cls = j === 2 ? ' class="d"' : "";
        return "<dt" + cls + ">" + esc(L(label)) + "</dt><dd" + cls + ">" + esc(L(x[j + 1])) + "</dd>";
      }).join("");
      var real = x[6] ? '<div class="gx-real"><img class="gx-logo" src="' + x[6].logo + '" alt="' + esc(x[6].nome) + '"><span>' + L(["Caso real", "Caso real"]) + "</span></div>" : "";
      var more = x[6] ? '<a class="gx-more" href="' + x[6].href + '">' + L(["Saiba mais sobre este caso", "Conozca más sobre este caso"]) + " ↗</a>" : "";
      var photo = pic(slug + "/exemplo-" + (i + 1), L(x[4]), x[5], L(["Na imagem: ", "En la imagen: "]) + L(x[4]));
      var article = '<article class="gx-ex">' + photo + "<div>" + real + "<h4>" + esc(L(x[0])) + "</h4><dl>" + fields + "</dl>" + more + "</div></article>";
      return g.choices ? choice(g.choices[i], i, article) : article;
    }).join("");
    if (g.choices) {
      items = "<style>" + scenariosCSS + '</style><div class="gx-stories" role="group" aria-label="' +
        L(["Escolha um cenário", "Elija un escenario"]) + '">' + items + "</div>";
    }
    return '<div class="gx-sit"><h2>' + L(["Imagine esta situação", "Imagine esta situación"]) + "</h2>" + items + "</div>";
  }
  window.LovacGuide = { summary: summary, situations: situations, data: G };
})();
