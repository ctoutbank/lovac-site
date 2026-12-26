/* Alianças: textos e imagens do "Material LOVAC para o site" (26/12/2026), em PT e ES.
   SEC: setores. r: pergunta de risco; n: [número, texto]; o: para quem; rf: fonte; x: título do exemplo;
   p: pontos [nome PT, nome ES, x%, y%, cor (v exposto, a atenção, s fora da área), lado do rótulo]; m: três momentos [quando, recebe, avalia];
   al: alerta; c: lugar; a: título da aplicação; ref: [organização, texto]; q: três desafios; af: fonte; ai: imagem própria (com crédito).
   PAGE: o que cada página mostra. Imagens em /midia/aliancas/material/. */
(function () {
  "use strict";
  var es = false, B = "/midia/aliancas/material/";
  var L = function (a) { return typeof a === "string" ? a : a[es ? 1 : 0]; };
  var esc = function (x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var A96 = ["Antes · até 96 h", "Antes · hasta 96 h"], DU = ["Durante", "Durante"], DE = ["Depois", "Después"],
    AC = ["Acompanhar", "Seguir"], AV = ["Avisar", "Avisar"], RE = ["Registrar", "Registrar"],
    BID = ["BID, Banco Mundial e CEPAL. Inundações no RS, 2024.", "BID, Banco Mundial y CEPAL. Inundaciones en Rio Grande do Sul, 2024."],
    EXP = ["Imóvel exposto", "Inmueble expuesto"], FORA = ["Fora da área", "Fuera del área"];

  var SEC = {
    comercio: { f: "25-comercio", g: "26-comercio", t: ["Comércio", "Comercio"],
      r: ["Se a rua alagar, como o comércio se prepara?", "Si la calle se inunda, ¿cómo se prepara el comercio?"],
      n: ["46%", ["dos pequenos negócios afetados operavam normalmente um ano depois das cheias.", "de los pequeños negocios afectados operaba con normalidad un año después de las inundaciones."]],
      o: ["Empresas do comércio, associações comerciais e CDLs.", "Empresas de comercio, asociaciones comerciales y cámaras de tenderos."],
      rf: ["Sebrae RS, Pesquisa de Impacto 2025.", "Sebrae RS, Encuesta de Impacto 2025."],
      x: ["Quais empresas precisam de apoio?", "¿Qué empresas necesitan apoyo?"],
      p: [["Loja de calçados", "Zapatería", 32.1, 65.9], ["Farmácia", "Farmacia", 17.6, 73.2], ["Supermercado", "Supermercado", 28.0, 47.6], ["Depósito", "Almacén", 41.1, 8.2]],
      m: [[A96, ["Lojas na área prevista da cheia.", "Tiendas en la zona prevista de inundación."], ["Que estoques estão mais expostos.", "Qué existencias están más expuestas."]],
        [DU, ["Ruas inundadas identificadas.", "Calles inundadas identificadas."], ["Quais lojas contatar primeiro.", "Qué tiendas contactar primero."]],
        [DE, ["Nível estimado da água por endereço.", "Nivel estimado del agua por dirección."], ["Dados para o aviso de sinistro.", "Datos para el aviso de siniestro."]]],
      al: ["Sua loja pode alagar nas próximas 72 horas. O estoque no térreo está na área de risco.", "Su tienda puede inundarse en las próximas 72 horas. Las existencias de la planta baja están en la zona de riesgo."],
      c: "Lajeado, RS",
      a: ["Por onde começar a retomada?", "¿Por dónde empezar la recuperación?"],
      ref: [["Referência no RS", "Referencia en Rio Grande do Sul"], ["Em maio de 2024, imagens de satélite indicaram cerca de 33 mil estabelecimentos do comércio, dos serviços e da indústria na área alagada.", "En mayo de 2024, imágenes de satélite indicaron cerca de 33 mil establecimientos de comercio, servicios e industria en la zona inundada."]],
      q: [[["Quem pode precisar de apoio?", "¿Quién puede necesitar apoyo?"], ["A plataforma destaca lojas na área inundada.", "La plataforma destaca tiendas en la zona inundada."]],
        [["Que mercadorias estão em risco?", "¿Qué mercancías están en riesgo?"], ["O lojista identifica depósitos expostos.", "El comerciante identifica almacenes expuestos."]],
        [["O novo ponto comercial já alagou?", "¿El nuevo local ya se inundó?"], ["O histórico ajuda a comparar endereços.", "El historial ayuda a comparar direcciones."]]],
      af: ["Fecomércio-RS, maio de 2024, estimativa preliminar.", "Fecomércio-RS, mayo de 2024, estimación preliminar."] },

    industria: { f: "28-industria", g: "29-industria", t: ["Indústria", "Industria"],
      r: ["Se a entrega atrasar, por quanto tempo a fábrica opera?", "Si la entrega se retrasa, ¿cuánto tiempo opera la fábrica?"],
      n: ["63%", ["das indústrias atingidas ouvidas pela FIERGS pararam total ou parcialmente.", "de las industrias afectadas consultadas por FIERGS pararon total o parcialmente."]],
      o: ["Indústrias, polos e fornecedores.", "Industrias, polos industriales y proveedores."],
      rf: ["FIERGS, 12/06/2024.", "FIERGS, 12/06/2024."],
      x: ["Do fornecedor à linha de produção", "Del proveedor a la línea de producción"],
      p: [["Fornecedor A", "Proveedor A", 20.8, 79.0], ["Acesso principal", "Acceso principal", 85.4, 68.9, "L"], ["Depósito", "Almacén", 37.0, 50.0], ["Fábrica", "Fábrica", 72.0, 44.5]],
      m: [[A96, ["Fornecedores e acessos expostos.", "Proveedores y accesos expuestos."], ["Quanto tempo o estoque pode durar.", "Cuánto tiempo pueden durar las existencias."]],
        [DU, ["Vias inundadas identificadas.", "Vías inundadas identificadas."], ["Quais prazos podem mudar.", "Qué plazos pueden cambiar."]],
        [DE, ["Registro das áreas inundadas.", "Registro de las zonas inundadas."], ["Que etapas da produção podem atrasar.", "Qué etapas de la producción pueden retrasarse."]]],
      al: ["O acesso ao fornecedor A pode alagar em 72 h. A fábrica fica fora da área prevista de cheia.", "El acceso al proveedor A puede inundarse en 72 h. La fábrica queda fuera de la zona prevista de inundación."],
      c: "Canoas e Porto Alegre, RS",
      a: ["O que pode parar a produção?", "¿Qué puede detener la producción?"],
      ref: [["Enchente de 2024", "Inundación de 2024"], ["Em maio de 2024, os satélites da ICEYE identificaram por radar as áreas inundadas no estado.", "En mayo de 2024, los satélites de ICEYE identificaron por radar las zonas inundadas en el estado."]],
      q: [[["Quais peças podem faltar?", "¿Qué piezas pueden faltar?"], ["A equipe cruza fornecedores e estoques.", "El equipo cruza proveedores y existencias."]],
        [["Que máquinas estão expostas?", "¿Qué máquinas están expuestas?"], ["A plataforma indica setores para inspeção.", "La plataforma indica sectores para inspección."]],
        [["Como discutir o risco com a seguradora?", "¿Cómo tratar el riesgo con la aseguradora?"], ["O histórico de cheias complementa a análise da cobertura.", "El historial de inundaciones complementa el análisis de la cobertura."]]],
      af: ["ICEYE, 10/07/2025.", "ICEYE, 10/07/2025."] },

    agronegocio: { f: "31-agronegocio", g: "32-agronegocio", t: ["Agronegócio", "Agronegocio"],
      r: ["Quais lavouras ficam no caminho da cheia?", "¿Qué cultivos están en el camino de la crecida?"],
      n: ["206.604", ["propriedades rurais no RS sofreram efeitos diretos ou indiretos em 2024.", "propiedades rurales en Rio Grande do Sul sufrieron efectos directos o indirectos en 2024."]],
      o: ["Empresas rurais, cooperativas e armazenadoras.", "Empresas rurales, cooperativas y almacenadoras."],
      rf: ["Governo do RS, Painel do Agronegócio 2024, Sisperdas.", "Gobierno de Rio Grande do Sul, Panel del Agronegocio 2024, Sisperdas."],
      x: ["A cheia vista por propriedade", "La crecida vista por propiedad"],
      p: [["Lavoura de arroz", "Cultivo de arroz", 58.7, 47.6], ["Máquinas", "Máquinas", 17.4, 62.8], ["Silo", "Silo", 76.0, 15.5], ["Gado em área alta", "Ganado en zona alta", 52.2, 87.2]],
      m: [[A96, ["Lavouras, silos e acessos expostos.", "Cultivos, silos y accesos expuestos."], ["Quais áreas exigem mais atenção.", "Qué áreas exigen más atención."]],
        [DU, ["Área inundada identificada.", "Zona inundada identificada."], ["Que acessos confirmar em campo.", "Qué accesos confirmar en campo."]],
        [DE, ["Área inundada, com local e data.", "Zona inundada, con lugar y fecha."], ["Quais perdas precisam de vistoria e registro.", "Qué pérdidas necesitan inspección y registro."]]],
      al: ["Há risco de inundação na várzea em até 48 h. O alerta inclui a área de pastagem.", "Hay riesgo de inundación en la vega en hasta 48 h. La alerta incluye la zona de pastoreo."],
      c: "Cachoeira do Sul, RS",
      a: ["Onde avaliar as perdas no campo?", "¿Dónde evaluar las pérdidas en el campo?"],
      ref: [["Referência no RS", "Referencia en Rio Grande do Sul"], ["Em junho de 2025, a ICEYE mapeou a cheia do Jacuí entre Cachoeira do Sul e Rio Pardo.", "En junio de 2025, ICEYE cartografió la crecida del Jacuí entre Cachoeira do Sul y Rio Pardo."]],
      q: [[["Por qual propriedade começar?", "¿Por qué propiedad empezar?"], ["A plataforma indica áreas a vistoriar.", "La plataforma indica áreas a inspeccionar."]],
        [["Que parte da várzea está em risco?", "¿Qué parte de la vega está en riesgo?"], ["A previsão destaca os locais expostos.", "La previsión destaca los lugares expuestos."]],
        [["Como documentar a inundação?", "¿Cómo documentar la inundación?"], ["O registro vincula área e data.", "El registro vincula área y fecha."]]],
      af: ["ICEYE, 29/06/2025. A seca exige outros dados.", "ICEYE, 29/06/2025. La sequía exige otros datos."] },

    florestas: { f: "34-florestas-e-celulose", g: "35-florestas-e-celulose", t: ["Florestas e celulose", "Bosques y celulosa"],
      r: ["Como acompanhar cada área de plantio?", "¿Cómo seguir cada área de plantación?"],
      n: ["926.959", ["hectares de florestas plantadas no RS, segundo dados de 2022.", "hectáreas de bosques plantados en Rio Grande do Sul, según datos de 2022."]],
      o: ["Empresas florestais, produtores e indústrias de celulose.", "Empresas forestales, productores e industrias de celulosa."],
      rf: ["Ageflor, dados de 2022 sobre as florestas plantadas no RS.", "Ageflor, datos de 2022 sobre los bosques plantados en Rio Grande do Sul."],
      x: ["O que mudou em cada talhão?", "¿Qué cambió en cada parcela?"],
      p: [["Área a verificar", "Área a verificar", 19.5, 76.5], ["Acesso em análise", "Acceso en análisis", 73.9, 52.1, "L"], ["Área sem alteração", "Área sin cambios", 18.6, 15.5]],
      m: [[AC, ["Imagens de plantios e áreas nativas.", "Imágenes de plantaciones y áreas nativas."], ["Mudanças entre as datas.", "Cambios entre las fechas."]],
        [AV, ["Mudança na cobertura vegetal.", "Cambio en la cobertura vegetal."], ["Onde confirmar a alteração.", "Dónde confirmar la alteración."]],
        [RE, ["Série de imagens com data e área.", "Serie de imágenes con fecha y área."], ["Que registros levar à certificadora.", "Qué registros llevar a la certificadora."]]],
      al: ["O radar indica mudança na cobertura de cerca de 4 hectares do talhão 18. Causa a confirmar.", "El radar indica un cambio en la cobertura de cerca de 4 hectáreas de la parcela 18. Causa por confirmar."],
      c: ["Região de Barão do Triunfo, RS", "Región de Barão do Triunfo, RS"],
      a: ["Onde concentrar as vistorias?", "¿Dónde concentrar las inspecciones?"],
      ref: [["Referência no RS", "Referencia en Rio Grande do Sul"], ["As chuvas de maio de 2024 atingiram 571.655 plantas de eucalipto, segundo a Emater/RS.", "Las lluvias de mayo de 2024 afectaron a 571.655 plantas de eucalipto, según Emater/RS."]],
      q: [[["A cobertura mudou fora do plano de corte?", "¿La cobertura cambió fuera del plan de corta?"], ["A equipe compara a imagem com o plano.", "El equipo compara la imagen con el plan."]],
        [["A fumaça encobre o terreno?", "¿El humo cubre el terreno?"], ["O radar observa sob a fumaça.", "El radar observa bajo el humo."]],
        [["Como registrar uma mudança?", "¿Cómo registrar un cambio?"], ["As imagens indicam área e data.", "Las imágenes indican área y fecha."]]],
      af: ["Emater/RS-Ascar, dados de 30/04 a 24/05/2024.", "Emater/RS-Ascar, datos del 30/04 al 24/05/2024."] },

    mineracao: { f: "37-mineracao", g: "38-mineracao", t: ["Mineração", "Minería"],
      r: ["O terreno da mina se moveu?", "¿Se movió el terreno de la mina?"],
      n: ["6", ["barragens de mineração do RS tiveram a situação informada à ANM nas chuvas de maio de 2024.", "presas mineras de Rio Grande do Sul informaron su situación a la ANM en las lluvias de mayo de 2024."]],
      o: ["Mineradoras, pedreiras e empresas de engenharia.", "Mineras, canteras y empresas de ingeniería."],
      rf: ["Agência Nacional de Mineração, 24/05/2024. As seis foram informadas como estáveis.", "Agencia Nacional de Minería, 24/05/2024. Las seis se informaron como estables."],
      x: ["Sinais de mudança no terreno", "Señales de cambio en el terreno"],
      p: [["Talude em análise", "Talud en análisis", 26.1, 47.6], ["Água na cava", "Agua en el tajo", 56.1, 49.4], ["Acesso à cava", "Acceso al tajo", 61.4, 20.4]],
      m: [[AC, ["Imagens de cava, pilhas e taludes.", "Imágenes de tajo, pilas y taludes."], ["A evolução de cada área.", "La evolución de cada área."]],
        [AV, ["Sinais de possível deformação.", "Señales de posible deformación."], ["Que locais exigem medição em campo.", "Qué lugares exigen medición en campo."]],
        [RE, ["Histórico de mudança no terreno.", "Historial de cambios en el terreno."], ["Dados para a análise geotécnica.", "Datos para el análisis geotécnico."]]],
      al: ["Há indício de deslocamento no talude leste. A causa e a extensão dependem de verificação.", "Hay indicio de desplazamiento en el talud este. La causa y la extensión dependen de verificación."],
      c: "Candiota, RS",
      a: ["Onde medir em campo?", "¿Dónde medir en campo?"],
      ref: [["Pesquisa da UFRGS", "Investigación de la UFRGS"], ["A UFRGS analisou cerca de 18 mil km² por satélite após as chuvas de 2024 no RS.", "La UFRGS analizó cerca de 18 mil km² por satélite tras las lluvias de 2024 en Rio Grande do Sul."]],
      q: [[["Onde antecipar uma vistoria?", "¿Dónde anticipar una inspección?"], ["A série indica onde há mudança.", "La serie indica dónde hay cambios."]],
        [["Como acompanhar várias frentes?", "¿Cómo seguir varios frentes?"], ["A plataforma permite comparar áreas.", "La plataforma permite comparar áreas."]],
        [["E se a chuva impedir o voo?", "¿Y si la lluvia impide el vuelo?"], ["O radar também opera sob nuvens.", "El radar también opera bajo las nubes."]]],
      af: ["UFRGS, 2024. O uso exige validação técnica e não substitui o monitoramento obrigatório de barragens.", "UFRGS, 2024. El uso exige validación técnica y no sustituye el monitoreo obligatorio de presas."] },

    petroquimica: { f: "40-petroquimica-petroleo-e-gas", g: "41-petroquimica-petroleo-e-gas", t: ["Petroquímica, petróleo e gás", "Petroquímica, petróleo y gas"],
      r: ["Se o acesso ao polo alagar, o que pode parar?", "Si el acceso al polo se inunda, ¿qué puede detenerse?"],
      n: [["Interrupção", "Interrupción"], ["da produção nas unidades da Braskem em Triunfo, em maio de 2024, após chuvas e bloqueios.", "de la producción en las unidades de Braskem en Triunfo, en mayo de 2024, tras lluvias y bloqueos."]],
      o: ["Polos petroquímicos, refinarias, terminais e distribuidoras de gás.", "Polos petroquímicos, refinerías, terminales y distribuidoras de gas."],
      rf: ["Braskem, fato relevante, maio de 2024.", "Braskem, hecho relevante, mayo de 2024."],
      x: ["Acessos críticos para a operação", "Accesos críticos para la operación"],
      p: [["Acesso ao polo", "Acceso al polo", 46.7, 68.9], ["Terminal", "Terminal", 57.0, 82.3], ["Área de tanques", "Área de tanques", 35.8, 72.9, "L"], ["Unidade industrial", "Unidad industrial", 8.3, 90.2]],
      m: [[A96, ["Acessos, tanques e terminais expostos.", "Accesos, tanques y terminales expuestos."], ["Riscos para turnos e abastecimento.", "Riesgos para turnos y abastecimiento."]],
        [DU, ["Área inundada junto ao polo.", "Zona inundada junto al polo."], ["Quais rotas precisam de confirmação.", "Qué rutas necesitan confirmación."]],
        [DE, ["Locais com indícios de impacto.", "Lugares con indicios de impacto."], ["Onde cabe uma inspeção técnica.", "Dónde cabe una inspección técnica."]]],
      al: ["Há risco de inundação no acesso ao polo em até 72 h. A troca de turno pode ser afetada.", "Hay riesgo de inundación en el acceso al polo en hasta 72 h. El cambio de turno puede verse afectado."],
      c: "Triunfo, RS",
      a: ["O que pode afetar a operação?", "¿Qué puede afectar a la operación?"],
      ref: [["Triunfo em 2024", "Triunfo en 2024"], ["A Braskem relatou impacto das chuvas e dos bloqueios no suprimento de insumos.", "Braskem informó del impacto de las lluvias y los bloqueos en el suministro de insumos."]],
      q: [[["Que áreas podem ficar isoladas?", "¿Qué áreas pueden quedar aisladas?"], ["A previsão aponta acessos em risco.", "La previsión señala accesos en riesgo."]],
        [["Que turnos dependem do acesso?", "¿Qué turnos dependen del acceso?"], ["A equipe identifica as rotas.", "El equipo identifica las rutas."]],
        [["Há sinais de vazamento?", "¿Hay señales de fuga?"], ["O radar aponta manchas a investigar.", "El radar señala manchas a investigar."]]],
      af: ["Braskem, maio de 2024.", "Braskem, mayo de 2024."] },

    turismo: { f: "43-turismo-e-gastronomia", g: "44-turismo-e-gastronomia", t: ["Turismo e gastronomia", "Turismo y gastronomía"],
      r: ["O hotel está aberto, mas o hóspede consegue chegar?", "El hotel está abierto, pero ¿puede llegar el huésped?"],
      n: ["R$ 6,8 bi", ["de impacto na hospedagem e na alimentação no RS em 2024.", "(miles de millones) de impacto en hotelería y restauración en Rio Grande do Sul en 2024."]],
      o: ["Hotéis, restaurantes, parques e associações de turismo.", "Hoteles, restaurantes, parques y asociaciones de turismo."], rf: BID,
      x: ["O que informar ao hóspede?", "¿Qué informar al huésped?"],
      p: [["Restaurante", "Restaurante", 17.6, 61.3], ["Pousada", "Posada", 47.3, 76.5], ["Acesso ao vale", "Acceso al valle", 36.0, 50.6], ["Hotel na serra", "Hotel en la sierra", 79.5, 17.4, "L"]],
      m: [[A96, ["Estabelecimentos e acessos expostos.", "Establecimientos y accesos expuestos."], ["Quais hóspedes podem ser afetados.", "Qué huéspedes pueden verse afectados."]],
        [DU, ["Área inundada no último registro.", "Zona inundada en el último registro."], ["O que informar aos hóspedes.", "Qué informar a los huéspedes."]],
        [DE, ["Recuo da água por área.", "Retroceso del agua por área."], ["Que acessos podem ser reavaliados.", "Qué accesos pueden reevaluarse."]]],
      al: ["O acesso ao vale pode alagar em 48 horas. O hotel fica fora da área prevista de cheia.", "El acceso al valle puede inundarse en 48 horas. El hotel queda fuera de la zona prevista de inundación."],
      c: "Santa Tereza, RS",
      a: ["Que acessos o hóspede pode usar?", "¿Qué accesos puede usar el huésped?"],
      ref: [["Perdas em 2024", "Pérdidas en 2024"], ["A queda da atividade gerou R$ 4,75 bilhões em perdas, 70% do impacto.", "La caída de la actividad generó R$ 4.750 millones en pérdidas, el 70% del impacto."]],
      q: [[["O vale inteiro alagou?", "¿Se inundó todo el valle?"], ["A plataforma delimita o avanço da água.", "La plataforma delimita el avance del agua."]],
        [["Que acessos correm risco?", "¿Qué accesos corren riesgo?"], ["A plataforma destaca os trechos.", "La plataforma destaca los tramos."]],
        [["A estrada já reabriu?", "¿La carretera ya reabrió?"], ["A plataforma orienta a checagem local.", "La plataforma orienta la verificación local."]]],
      af: BID, ai: ["45-turismo-e-gastronomia-aplicacao", ["Encantado, RS. Satélite: Esri World Imagery.", "Encantado, RS. Satélite: Esri World Imagery."]] },

    bancos: { f: "46-bancos", g: "47-bancos", t: ["Bancos", "Bancos"],
      r: ["Quantas garantias estão expostas à mesma enchente?", "¿Cuántas garantías están expuestas a la misma inundación?"],
      n: ["R$ 2,2 bi", ["em parcelas de empréstimos foram renegociados pelo Banrisul após as cheias de 2024.", "(miles de millones) en cuotas de préstamos renegoció Banrisul tras las inundaciones de 2024."]],
      o: ["Bancos, financeiras e fundos.", "Bancos, financieras y fondos."],
      rf: ["S&P Global Ratings, agosto de 2024. Equivale a 4,1% da carteira do banco em junho de 2024.", "S&P Global Ratings, agosto de 2024. Equivale al 4,1% de la cartera del banco en junio de 2024."],
      x: ["A exposição da carteira", "La exposición de la cartera"],
      p: [["Imóvel em garantia", "Inmueble en garantía", 28.0, 44.5], ["Empresa cliente", "Empresa cliente", 55.0, 22.6], ["Obra financiada", "Obra financiada", 58.0, 36.9], ["Agência", "Sucursal", 52.3, 75.0]],
      m: [[A96, ["Clientes e garantias em risco.", "Clientes y garantías en riesgo."], ["Que regiões merecem atenção.", "Qué regiones merecen atención."]],
        [DU, ["Contratos na área inundada.", "Contratos en la zona inundada."], ["O valor total exposto.", "El valor total expuesto."]],
        [DE, ["Endereços por município.", "Direcciones por municipio."], ["Que clientes contatar.", "Qué clientes contactar."]]],
      al: ["Há 340 contratos ligados a endereços com risco de inundação nas próximas 96 h.", "Hay 340 contratos vinculados a direcciones con riesgo de inundación en las próximas 96 h."],
      c: "Porto Alegre, RS",
      a: ["Risco por endereço", "Riesgo por dirección"],
      ref: [["Referência no RS", "Referencia en Rio Grande do Sul"], ["Menos de 8% da carteira de crédito do Banrisul estaria em áreas muito afetadas pelas cheias de 2024, segundo estimativa.", "Menos del 8% de la cartera de crédito de Banrisul estaría en zonas muy afectadas por las inundaciones de 2024, según una estimación."]],
      q: [[["Quem pode precisar de contato após a cheia?", "¿A quién contactar tras la inundación?"], ["A plataforma localiza os clientes expostos.", "La plataforma localiza a los clientes expuestos."]],
        [["O imóvel já ficou em área inundada?", "¿El inmueble ya estuvo en zona inundada?"], ["A análise inclui o histórico local.", "El análisis incluye el historial local."]],
        [["Quanto está exposto?", "¿Cuánto está expuesto?"], ["O painel soma os valores dos contratos.", "El panel suma los valores de los contratos."]]],
      af: ["S&P Global Ratings, agosto de 2024.", "S&P Global Ratings, agosto de 2024."],
      ai: ["48-bancos-aplicacao", ["Porto Alegre, RS. Satélite: Esri World Imagery. Pontos ilustrativos.", "Porto Alegre, RS. Satélite: Esri World Imagery. Puntos ilustrativos."], [["v", EXP], ["s", FORA]]] },

    cooperativas: { f: "49-cooperativas-de-credito", g: "50-cooperativas-de-credito", t: ["Cooperativas de crédito", "Cooperativas de crédito"],
      r: ["Se a agência alagar, como a cooperativa atende?", "Si la sucursal se inunda, ¿cómo atiende la cooperativa?"],
      n: ["100+", ["agências do Sicredi sofreram os efeitos das enchentes de 2024.", "sucursales de Sicredi sufrieron los efectos de las inundaciones de 2024."]],
      o: ["Cooperativas, centrais e confederações.", "Cooperativas, centrales y confederaciones."],
      rf: ["Sistema OCB, relato do Sicredi sobre as enchentes de 2024.", "Sistema OCB, relato de Sicredi sobre las inundaciones de 2024."],
      x: ["Que agências e associados estão expostos?", "¿Qué sucursales y asociados están expuestos?"],
      p: [["Associado rural", "Asociado rural", 10.1, 50.6], ["Mercado do bairro", "Mercado del barrio", 45.2, 75.0], ["Agência", "Sucursal", 46.7, 59.1], ["Cooperado", "Cooperativista", 39.0, 21.6]],
      m: [[A96, ["Associados e agências expostos.", "Asociados y sucursales expuestos."], ["Quais associados avisar primeiro.", "A qué asociados avisar primero."]],
        [DU, ["Endereços na área inundada.", "Direcciones en la zona inundada."], ["Onde reforçar o atendimento.", "Dónde reforzar la atención."]],
        [DE, ["Exposição por cidade e setor.", "Exposición por ciudad y sector."], ["Que demandas analisar primeiro.", "Qué solicitudes analizar primero."]]],
      al: ["Há 58 associados na área com risco de inundação. A agência do centro também está exposta.", "Hay 58 asociados en la zona con riesgo de inundación. La sucursal del centro también está expuesta."],
      c: "Rio Pardo, RS",
      a: ["Como manter o atendimento local?", "¿Cómo mantener la atención local?"],
      ref: [["Apoio à retomada", "Apoyo a la recuperación"], ["Em 2024, o Sicredi liberou quase R$ 1,5 bilhão em crédito a empresas afetadas pelas cheias.", "En 2024, Sicredi otorgó casi R$ 1.500 millones en crédito a empresas afectadas por las inundaciones."]],
      q: [[["Quem precisa receber o alerta?", "¿Quién debe recibir la alerta?"], ["A equipe localiza associados na área.", "El equipo localiza asociados en la zona."]],
        [["E se a agência fechar?", "¿Y si la sucursal cierra?"], ["A plataforma apoia o plano de atendimento.", "La plataforma apoya el plan de atención."]],
        [["Onde se concentra a demanda?", "¿Dónde se concentra la demanda?"], ["A equipe estima a exposição por região.", "El equipo estima la exposición por región."]]],
      af: ["Portal do Cooperativismo Financeiro, agosto de 2024.", "Portal do Cooperativismo Financeiro, agosto de 2024."],
      ai: ["51-cooperativas-de-credito-aplicacao", ["Lajeado, RS. Satélite: Esri World Imagery. Pontos ilustrativos.", "Lajeado, RS. Satélite: Esri World Imagery. Puntos ilustrativos."], [["v", ["Associado exposto", "Asociado expuesto"]], ["s", FORA]]] },

    seguros: { f: "52-seguros", g: "53-seguros", t: ["Seguros", "Seguros"],
      r: ["Quais imóveis segurados merecem vistoria primeiro?", "¿Qué inmuebles asegurados merecen inspección primero?"],
      n: [["58 mil", "58 mil"], ["avisos no RS. Pedidos acima de R$ 6 bi. Infraestrutura e grandes operações superaram R$ 3,2 bi.", "avisos en Rio Grande do Sul. Solicitudes por más de R$ 6.000 millones. Infraestructura y grandes operaciones superaron R$ 3.200 millones."]],
      o: ["Seguradoras, resseguradoras e corretores.", "Aseguradoras, reaseguradoras y corredores."],
      rf: ["CNseg, setembro de 2024.", "CNseg, septiembre de 2024."],
      x: ["Prioridades de vistoria", "Prioridades de inspección"],
      p: [["Residência segurada", "Vivienda asegurada", 72.0, 81.1, "L"], ["Loja segurada", "Tienda asegurada", 72.4, 44.5], ["Galpão", "Nave", 64.4, 61.3, "L"], ["Fora da área", "Fuera del área", 31.0, 35.4]],
      m: [[A96, ["Apólices na área de risco.", "Pólizas en la zona de riesgo."], ["A demanda por avisos e vistorias.", "La demanda de avisos e inspecciones."]],
        [DU, ["Imóveis na área inundada.", "Inmuebles en la zona inundada."], ["A exposição por região.", "La exposición por región."]],
        [DE, ["Profundidade estimada por imóvel.", "Profundidad estimada por inmueble."], ["Que casos pedem inspeção.", "Qué casos requieren inspección."]]],
      al: ["Há 1.200 apólices ligadas a imóveis na área com risco de inundação. Estimativa inicial.", "Hay 1.200 pólizas vinculadas a inmuebles en la zona con riesgo de inundación. Estimación inicial."],
      c: "Eldorado do Sul, RS",
      a: ["Como organizar os avisos de sinistro?", "¿Cómo organizar los avisos de siniestro?"],
      ref: [["Suncorp, Austrália", "Suncorp, Australia"], ["A Suncorp antecipou o atendimento aos clientes em pelo menos uma semana.", "Suncorp adelantó la atención a los clientes en al menos una semana."]],
      q: [[["Quais imóveis precisam de inspeção?", "¿Qué inmuebles necesitan inspección?"], ["A área inundada ajuda a ordenar vistorias.", "La zona inundada ayuda a ordenar inspecciones."]],
        [["Quem pode ter sido afetado?", "¿Quién pudo verse afectado?"], ["A equipe localiza imóveis expostos.", "El equipo localiza inmuebles expuestos."]],
        [["A rua já alagou?", "¿La calle ya se inundó?"], ["O histórico local complementa a análise de risco.", "El historial local complementa el análisis de riesgo."]]],
      af: ["ICEYE, caso Suncorp.", "ICEYE, caso Suncorp."] },

    construcao: { f: "56-construcao-civil", g: "57-construcao-civil", t: ["Construção civil", "Construcción"],
      r: ["O terreno da obra já alagou?", "¿El terreno de la obra ya se inundó?"],
      n: ["32%", ["foi a queda do valor das vendas de imóveis novos em Porto Alegre no mês da enchente, em relação a abril de 2024. Obras pararam, e algumas foram alagadas.", "cayó el valor de las ventas de inmuebles nuevos en Porto Alegre en el mes de la inundación, frente a abril de 2024. Hubo obras paradas, y algunas se inundaron."]],
      o: ["Construtoras, incorporadoras e empresas de engenharia.", "Constructoras, promotoras y empresas de ingeniería."],
      rf: ["Sinduscon-RS, maio de 2024: de R$ 357 milhões para R$ 241 milhões. Obras: Jornal do Comércio, novembro de 2024.", "Sinduscon-RS, mayo de 2024: de R$ 357 millones a R$ 241 millones. Obras: Jornal do Comércio, noviembre de 2024."],
      x: ["O risco antes da compra", "El riesgo antes de la compra"],
      p: [["Terreno A", "Terreno A", 34.9, 53.7], ["Canteiro de obras", "Zona de obras", 28.0, 84.1], ["Terreno B", "Terreno B", 44.7, 70.4], ["Terreno C", "Terreno C", 80.3, 21.6, "L"]],
      m: [[["Na escolha", "En la elección"], ["Histórico de cheias no terreno.", "Historial de inundaciones del terreno."], ["Como o risco afeta o projeto.", "Cómo afecta el riesgo al proyecto."]],
        [["Durante a obra", "Durante la obra"], ["Risco de inundação em até 96 h.", "Riesgo de inundación en hasta 96 h."], ["A exposição dos materiais.", "La exposición de los materiales."]],
        [["Na entrega", "En la entrega"], ["Imagens do entorno em várias datas.", "Imágenes del entorno en varias fechas."], ["O que informar ao cliente.", "Qué informar al cliente."]]],
      al: ["O canteiro pode alagar em até 48 h. A parte mais baixa concentra os materiais expostos.", "La zona de obras puede inundarse en hasta 48 h. La parte más baja concentra los materiales expuestos."],
      c: "São Sebastião do Caí, RS",
      a: ["O risco entra no projeto", "El riesgo entra en el proyecto"],
      ref: [["Referência no RS", "Referencia en Rio Grande do Sul"], ["Após as chuvas de 2024, a UFRGS identificou 16.862 pontos de ruptura de encostas.", "Tras las lluvias de 2024, la UFRGS identificó 16.862 puntos de rotura de laderas."]],
      q: [[["O terreno já foi inundado?", "¿El terreno ya se inundó?"], ["O histórico ajuda a comparar lotes.", "El historial ayuda a comparar lotes."]],
        [["Que áreas do canteiro alagam?", "¿Qué áreas de la obra se inundan?"], ["A equipe localiza materiais expostos.", "El equipo localiza materiales expuestos."]],
        [["Como informar o comprador?", "¿Cómo informar al comprador?"], ["O registro mostra a área em cada data.", "El registro muestra el área en cada fecha."]]],
      af: ["Instituto de Geociências da UFRGS, 2024.", "Instituto de Geociencias de la UFRGS, 2024."] },

    imobiliario: { f: "59-mercado-imobiliario", g: "60-mercado-imobiliario", t: ["Mercado imobiliário", "Mercado inmobiliario"],
      r: ["O imóvel já esteve em uma área inundada?", "¿El inmueble ya estuvo en una zona inundada?"],
      n: ["388.732", ["moradias em 321 municípios sofreram impactos nas cheias de 2024.", "viviendas en 321 municipios sufrieron impactos en las inundaciones de 2024."]],
      o: ["Imobiliárias, gestoras, fundos e empresas de avaliação.", "Inmobiliarias, gestoras, fondos y empresas de tasación."], rf: BID,
      x: ["O histórico de cheias por endereço", "El historial de inundaciones por dirección"],
      p: [["Apartamento térreo", "Piso en planta baja", 55.0, 49.1], ["Casa à venda", "Casa en venta", 22.7, 44.5], ["Sala comercial", "Local comercial", 61.5, 59.8], ["Área elevada", "Zona elevada", 56.1, 88.7]],
      m: [[["Na negociação", "En la negociación"], ["Inundações anteriores na região.", "Inundaciones anteriores en la región."], ["O peso do risco no negócio.", "El peso del riesgo en el negocio."]],
        [["Durante a enchente", "Durante la inundación"], ["Imóveis na área inundada.", "Inmuebles en la zona inundada."], ["Quais moradores contatar.", "A qué residentes contactar."]],
        [DE, ["Nível estimado da água por prédio.", "Nivel estimado del agua por edificio."], ["Quais imóveis precisam de vistoria.", "Qué inmuebles necesitan inspección."]]],
      al: ["Em maio de 2024, a inundação atingiu esta quadra. A situação de cada imóvel requer confirmação.", "En mayo de 2024, la inundación alcanzó esta manzana. La situación de cada inmueble requiere confirmación."],
      c: "São Leopoldo, RS",
      a: ["O que verificar antes de fechar negócio?", "¿Qué verificar antes de cerrar el trato?"],
      ref: ["Landchecker", ["A Landchecker usa dados da ICEYE em consultas sobre o histórico de inundações.", "Landchecker usa datos de ICEYE en consultas sobre el historial de inundaciones."]],
      q: [[["O que saber antes de uma proposta?", "¿Qué saber antes de una oferta?"], ["A plataforma mostra o alcance das cheias.", "La plataforma muestra el alcance de las inundaciones."]],
        [["Como avaliar o risco da rua?", "¿Cómo evaluar el riesgo de la calle?"], ["O histórico apoia o laudo.", "El historial apoya el informe."]],
        [["Por onde começar os contatos?", "¿Por dónde empezar los contactos?"], ["A gestora localiza imóveis expostos.", "La gestora localiza inmuebles expuestos."]]],
      af: "ICEYE, Landchecker.",
      ai: ["61-mercado-imobiliario-aplicacao", ["São Leopoldo, RS. Satélite: Esri World Imagery. Pontos ilustrativos.", "São Leopoldo, RS. Satélite: Esri World Imagery. Puntos ilustrativos."], [["v", EXP], ["s", FORA]]] },

    energia: { f: "62-energia-eletrica", g: "63-energia-eletrica", t: ["Energia elétrica", "Energía eléctrica"],
      r: ["Quais subestações estão expostas à cheia?", "¿Qué subestaciones están expuestas a la crecida?"],
      n: [["560 mil", "560 mil"], ["usuários ficaram sem energia no pico da interrupção, em maio de 2024.", "usuarios quedaron sin energía en el pico de la interrupción, en mayo de 2024."]],
      o: ["Distribuidoras, geradoras e cooperativas de energia.", "Distribuidoras, generadoras y cooperativas de energía."], rf: BID,
      x: ["O risco na rede elétrica", "El riesgo en la red eléctrica"],
      p: [["Subestação", "Subestación", 19.7, 75.6], ["Acesso pela ponte", "Acceso por el puente", 15.2, 59.8], ["Casa de força", "Casa de máquinas", 39.8, 49.1], ["Base de equipes", "Base de equipos", 10.1, 7.9]],
      m: [[A96, ["Linhas e subestações expostas.", "Líneas y subestaciones expuestas."], ["Onde pode haver demanda por equipes.", "Dónde puede haber demanda de equipos."]],
        [DU, ["Instalações na área inundada.", "Instalaciones en la zona inundada."], ["Quais acessos precisam de verificação.", "Qué accesos necesitan verificación."]],
        [DE, ["Lista dos pontos expostos.", "Lista de los puntos expuestos."], ["A prioridade das inspeções técnicas.", "La prioridad de las inspecciones técnicas."]]],
      al: ["A subestação e o acesso pela ponte estão na área com risco de inundação em até 48 h.", "La subestación y el acceso por el puente están en la zona con riesgo de inundación en hasta 48 h."],
      c: ["Vale do Jacuí, RS", "Valle del Jacuí, RS"],
      a: ["Onde inspecionar a rede?", "¿Dónde inspeccionar la red?"],
      ref: [["Iberdrola, Espanha", "Iberdrola, España"], ["A Iberdrola escolheu a ICEYE para um piloto de 12 meses na rede da Espanha.", "Iberdrola eligió a ICEYE para un piloto de 12 meses en la red de España."]],
      q: [[["Que instalações podem ter alagado?", "¿Qué instalaciones pudieron inundarse?"], ["A plataforma indica onde confirmar impactos.", "La plataforma indica dónde confirmar impactos."]],
        [["Há risco no caminho da equipe?", "¿Hay riesgo en el camino del equipo?"], ["A equipe identifica acessos a verificar.", "El equipo identifica accesos a verificar."]],
        [["Que locais precisam de proteção?", "¿Qué lugares necesitan protección?"], ["O histórico permite comparar os locais.", "El historial permite comparar los lugares."]]],
      af: "ICEYE, 29/06/2026." },

    saneamento: { f: "66-saneamento", g: "67-saneamento", t: ["Saneamento", "Agua y saneamiento"],
      r: ["Se a estação parar, que bairros podem ficar sem água?", "Si la estación se detiene, ¿qué barrios pueden quedar sin agua?"],
      n: [["3,15 mi", "3,15 M"], ["de pessoas ficaram sem água potável nas cheias de 2024.", "de personas quedaron sin agua potable en las inundaciones de 2024."]],
      o: ["Companhias de saneamento, prefeituras e concessionárias.", "Compañías de saneamiento, ayuntamientos y concesionarias."], rf: BID,
      x: ["Da captação ao abastecimento", "De la captación al abastecimiento"],
      p: [["Captação", "Captación", 29.8, 56.7], ["Casa de bombas", "Casa de bombas", 37.3, 66.5], ["Estação de tratamento", "Planta de tratamiento", 68.1, 43.0, "L"], ["Reservatório", "Depósito de agua", 83.1, 9.5, "L"]],
      m: [[A96, ["Bombas e estações expostas.", "Bombas y estaciones expuestas."], ["Quais bairros dependem das estações.", "Qué barrios dependen de las estaciones."]],
        [DU, ["Acessos na área inundada.", "Accesos en la zona inundada."], ["Alternativas de acesso e abastecimento.", "Alternativas de acceso y abastecimiento."]],
        [DE, ["Nível estimado da água nas instalações.", "Nivel estimado del agua en las instalaciones."], ["Prioridades para a vistoria da rede.", "Prioridades para la inspección de la red."]]],
      al: ["Há risco de inundação na casa de bombas nas próximas 24 h. O acesso também pode ser afetado.", "Hay riesgo de inundación en la casa de bombas en las próximas 24 h. El acceso también puede verse afectado."],
      c: "Porto Alegre, RS",
      a: ["Onde o abastecimento é crítico?", "¿Dónde es crítico el abastecimiento?"],
      ref: [["Severn Trent, Reino Unido", "Severn Trent, Reino Unido"], ["A Severn Trent monitora a rede de esgoto com dados da ICEYE.", "Severn Trent monitorea la red de alcantarillado con datos de ICEYE."]],
      q: [[["Que bombas estão em risco?", "¿Qué bombas están en riesgo?"], ["A plataforma destaca as estações expostas.", "La plataforma destaca las estaciones expuestas."]],
        [["Que bairros podem ficar sem água?", "¿Qué barrios pueden quedar sin agua?"], ["A análise combina a rede e a inundação.", "El análisis combina la red y la inundación."]],
        [["Onde a água já atingiu a rede?", "¿Dónde alcanzó ya el agua la red?"], ["O histórico apoia projetos de proteção.", "El historial apoya proyectos de protección."]]],
      af: "ICEYE, 15/12/2025." },

    transporte: { f: "69-transporte-e-logistica", g: "70-transporte-e-logistica", t: ["Transporte e logística", "Transporte y logística"],
      r: ["Se a ponte fechar, quais entregas podem atrasar?", "Si el puente cierra, ¿qué entregas pueden retrasarse?"],
      n: ["128", ["trechos de 68 rodovias gaúchas tinham bloqueios às 9h de 04/05/2024.", "tramos de 68 carreteras de Rio Grande do Sul tenían bloqueos a las 9 h del 04/05/2024."]],
      o: ["Transportadoras, operadores logísticos e distribuidoras.", "Transportistas, operadores logísticos y distribuidoras."],
      rf: ["Governo do RS, boletim das 9h de 04/05/2024.", "Gobierno de Rio Grande do Sul, boletín de las 9 h del 04/05/2024."],
      x: ["A exposição de cada rota", "La exposición de cada ruta"],
      p: [["Rota principal", "Ruta principal", 49.3, 60.7], ["Ponte", "Puente", 49.3, 27.1, "L"], ["Centro de distribuição", "Centro de distribución", 89.5, 28.0, "L"], ["Rota alternativa", "Ruta alternativa", 64.4, 81.1]],
      m: [[A96, ["Rotas e depósitos expostos.", "Rutas y almacenes expuestos."], ["O impacto nos prazos de entrega.", "El impacto en los plazos de entrega."]],
        [DU, ["Trechos na área inundada.", "Tramos en la zona inundada."], ["Que desvios precisam de aval.", "Qué desvíos necesitan aprobación."]],
        [DE, ["Acessos ainda inundados.", "Accesos todavía inundados."], ["A retomada por região.", "La recuperación por región."]]],
      al: ["A rota principal pode alagar em até 24 h. A passagem pelo desvio depende de confirmação.", "La ruta principal puede inundarse en hasta 24 h. El paso por el desvío depende de confirmación."],
      c: "Porto Alegre, RS",
      a: ["Onde a entrega pode atrasar?", "¿Dónde puede retrasarse la entrega?"],
      ref: [["Transport for NSW, Austrália", "Transport for NSW, Australia"], ["Em 2025, o órgão usou dados da ICEYE para avaliar o impacto do ciclone Alfred.", "En 2025, el organismo usó datos de ICEYE para evaluar el impacto del ciclón Alfred."]],
      q: [[["Que trechos exigem confirmação?", "¿Qué tramos exigen confirmación?"], ["A plataforma indica onde checar bloqueios.", "La plataforma indica dónde verificar bloqueos."]],
        [["O pátio está exposto?", "¿El patio está expuesto?"], ["A plataforma mostra a área prevista de cheia.", "La plataforma muestra la zona prevista de inundación."]],
        [["Como comparar dois depósitos?", "¿Cómo comparar dos almacenes?"], ["O histórico mostra enchentes anteriores.", "El historial muestra inundaciones anteriores."]]],
      af: ["ICEYE, caso Transport for NSW.", "ICEYE, caso Transport for NSW."] },

    rodovias: { f: "72-rodovias", g: "73-rodovias", t: ["Rodovias", "Carreteras"],
      r: ["Que trechos exigem avaliação da equipe rodoviária?", "¿Qué tramos exigen evaluación del equipo vial?"],
      n: ["386", ["pontos da rede rodoviária tiveram danos estimados em R$ 1,98 bilhão em 2024.", "puntos de la red vial tuvieron daños estimados en R$ 1.980 millones en 2024."]],
      o: ["DAER, EGR, DNIT, demais órgãos rodoviários e concessionárias.", "DAER, EGR, DNIT, demás organismos viales y concesionarias."], rf: BID,
      x: ["Pontes e acessos sob atenção", "Puentes y accesos bajo atención"],
      p: [["Ponte do rio", "Puente del río", 52.5, 23.2], ["km 42", "km 42", 55.0, 76.5], ["Acostamento", "Arcén", 55.0, 46.0], ["Desvio", "Desvío", 79.5, 64.9]],
      m: [[A96, ["Vias e pontes em risco.", "Vías y puentes en riesgo."], ["Trechos que requerem sinalização.", "Tramos que requieren señalización."]],
        [DU, ["Trechos inundados da rodovia.", "Tramos inundados de la carretera."], ["Onde verificar as condições da pista.", "Dónde verificar las condiciones de la vía."]],
        [DE, ["Trechos na área inundada.", "Tramos en la zona inundada."], ["A sequência das vistorias.", "La secuencia de las inspecciones."]]],
      al: ["Há risco de inundação no km 42 e na ponte em até 48 h. Desvio ainda sem confirmação.", "Hay riesgo de inundación en el km 42 y en el puente en hasta 48 h. Desvío aún sin confirmar."],
      c: ["Lajeado e Estrela, RS", "Lajeado y Estrela, RS"],
      a: ["O que verificar antes da reabertura?", "¿Qué verificar antes de la reapertura?"],
      ref: [["Extensão da cheia", "Extensión de la inundación"], ["Em 2024, a área inundada no RS incluiu 11.392 km de estradas e rodovias.", "En 2024, la zona inundada en Rio Grande do Sul incluyó 11.392 km de caminos y carreteras."]],
      q: [[["Que trechos vistoriar primeiro?", "¿Qué tramos inspeccionar primero?"], ["A plataforma mostra os pontos expostos.", "La plataforma muestra los puntos expuestos."]],
        [["Quais acessos podem fechar?", "¿Qué accesos pueden cerrar?"], ["A previsão ajuda a avaliar desvios.", "La previsión ayuda a evaluar desvíos."]],
        [["Onde há risco recorrente?", "¿Dónde hay riesgo recurrente?"], ["A equipe compara cheias de várias datas.", "El equipo compara inundaciones de varias fechas."]]],
      af: BID },

    portos: { f: "75-portos-e-seguranca-maritima", g: "76-portos-e-seguranca-maritima", t: ["Portos e segurança marítima", "Puertos y seguridad marítima"],
      r: ["O que o terminal precisa saber sobre o seu entorno?", "¿Qué necesita saber el terminal sobre su entorno?"],
      n: ["R$ 156 mi", ["em danos estimados no porto de Porto Alegre nas cheias de 2024.", "(millones) en daños estimados en el puerto de Porto Alegre en las inundaciones de 2024."]],
      o: ["Autoridades portuárias, terminais e operadores.", "Autoridades portuarias, terminales y operadores."], rf: BID,
      x: ["Navios e possíveis manchas de óleo", "Buques y posibles manchas de petróleo"],
      p: [["Possível mancha de óleo", "Posible mancha de petróleo", 58.3, 53.7], ["Navio sem sinal", "Buque sin señal", 42.8, 90.9], ["Terminal", "Terminal", 28.0, 18.6]],
      m: [[AC, ["Navios detectados pelo radar.", "Buques detectados por el radar."], ["Se há sinal de identificação.", "Si hay señal de identificación."]],
        [AV, ["Indício de óleo ou navio sem sinal.", "Indicio de petróleo o buque sin señal."], ["Onde confirmar a ocorrência.", "Dónde confirmar el incidente."]],
        [RE, ["Imagem com data, hora e local.", "Imagen con fecha, hora y lugar."], ["O que incluir na apuração do caso.", "Qué incluir en la investigación del caso."]]],
      al: ["Possível mancha de óleo a 12 km do terminal. Navio próximo sem sinal de identificação.", "Posible mancha de petróleo a 12 km del terminal. Buque cercano sin señal de identificación."],
      c: "Rio Grande, RS",
      a: ["O que investigar no terminal?", "¿Qué investigar en el terminal?"],
      ref: [["Agência Europeia da Segurança Marítima", "Agencia Europea de Seguridad Marítima"], ["A EMSA usa radar para detectar navios e possíveis manchas de óleo no mar.", "La EMSA usa radar para detectar buques y posibles manchas de petróleo en el mar."]],
      q: [[["Onde surgiu a mancha?", "¿Dónde surgió la mancha?"], ["O radar indica a área a verificar.", "El radar indica el área a verificar."]],
        [["Há navios sem identificação?", "¿Hay buques sin identificación?"], ["A equipe compara imagens e sinais.", "El equipo compara imágenes y señales."]],
        [["O pátio corre risco de alagar?", "¿El patio corre riesgo de inundarse?"], ["A previsão indica áreas de carga expostas.", "La previsión indica áreas de carga expuestas."]]],
      af: "EMSA, CleanSeaNet." },

    telecom: { f: "78-telecomunicacoes", g: "79-telecomunicacoes", t: ["Telecomunicações", "Telecomunicaciones"],
      r: ["Quais torres podem perder o acesso por terra?", "¿Qué torres pueden perder el acceso por tierra?"],
      n: ["186", ["municípios relataram falhas ou interrupções na telefonia e na internet.", "municipios informaron de fallos o interrupciones en la telefonía e internet."]],
      o: ["Operadoras, provedores regionais e empresas de torres.", "Operadoras, proveedores regionales y empresas de torres."],
      rf: ["Câmara dos Deputados, Comissão Externa sobre as enchentes de 2024 no RS.", "Cámara de Diputados de Brasil, Comisión Externa sobre las inundaciones de 2024."],
      x: ["Quando uma torre fica isolada", "Cuando una torre queda aislada"],
      p: [["Torre 07", "Torre 07", 86.9, 17.1, "L"], ["Central de rede", "Central de red", 80.3, 76.5, "L"], ["Torre 12", "Torre 12", 73.7, 56.7, "L"], ["Torre 15", "Torre 15", 39.0, 26.2]],
      m: [[A96, ["Torres e centrais expostas.", "Torres y centrales expuestas."], ["Se o gerador tem autonomia suficiente.", "Si el generador tiene autonomía suficiente."]],
        [DU, ["Acessos com sinais de água.", "Accesos con señales de agua."], ["Que trechos verificar em campo.", "Qué tramos verificar en campo."]],
        [DE, ["Serviços ligados a cada torre.", "Servicios vinculados a cada torre."], ["A ordem dos reparos na rede.", "El orden de las reparaciones en la red."]]],
      al: ["A Torre 07 atende um hospital. Seu único acesso pode alagar nas próximas 48 horas.", "La Torre 07 da servicio a un hospital. Su único acceso puede inundarse en las próximas 48 horas."],
      c: "Encantado, RS",
      a: ["Prioridades de reparo", "Prioridades de reparación"],
      ref: [["Por que importa", "Por qué importa"], ["Sem sinal, hospitais e equipes de resgate podem perder contato.", "Sin señal, hospitales y equipos de rescate pueden perder el contacto."]],
      q: [[["Há água perto da torre?", "¿Hay agua cerca de la torre?"], ["A plataforma mostra a extensão da inundação.", "La plataforma muestra la extensión de la inundación."]],
        [["O gerador pode chegar a tempo?", "¿El generador puede llegar a tiempo?"], ["A previsão aponta vias em risco.", "La previsión señala vías en riesgo."]],
        [["Qual torre atende um hospital?", "¿Qué torre da servicio a un hospital?"], ["A plataforma liga torres a hospitais.", "La plataforma vincula torres y hospitales."]]],
      af: "",
      ai: ["80-telecomunicacoes-aplicacao", ["Encantado, RS. Satélite: Esri World Imagery. Dados ilustrativos.", "Encantado, RS. Satélite: Esri World Imagery. Datos ilustrativos."], [["v", ["Sinal em risco", "Señal en riesgo"]], ["s", ["Sinal mantido", "Señal mantenida"]]]] },

    saude: { f: "81-saude", g: "82-saude", t: ["Saúde", "Salud"],
      r: ["O hospital continua acessível durante a cheia?", "¿El hospital sigue accesible durante la crecida?"],
      n: ["415", ["unidades de saúde públicas e filantrópicas relataram danos, em 139 cidades.", "unidades de salud públicas y filantrópicas informaron daños, en 139 ciudades."]],
      o: ["Hospitais, clínicas, operadoras e distribuidores de medicamentos.", "Hospitales, clínicas, aseguradoras de salud y distribuidores de medicamentos."], rf: BID,
      x: ["O acesso ao hospital em risco", "El acceso al hospital en riesgo"],
      p: [["Hospital A", "Hospital A", 24.6, 33.8], ["Acesso da ambulância", "Acceso de la ambulancia", 69.0, 47.6, "L"], ["Farmácia central", "Farmacia central", 31.7, 64.0], ["Hospital B", "Hospital B", 48.6, 84.1]],
      m: [[A96, ["Unidades e acessos expostos.", "Unidades y accesos expuestos."], ["A continuidade do atendimento.", "La continuidad de la atención."]],
        [DU, ["Ruas com indícios de alagamento.", "Calles con indicios de inundación."], ["Quais acessos confirmar.", "Qué accesos confirmar."]],
        [DE, ["Unidades na área inundada.", "Unidades en la zona inundada."], ["O que verificar antes de reabrir.", "Qué verificar antes de reabrir."]]],
      al: ["A previsão indica risco de alagamento no acesso de ambulâncias ao Hospital A em até 72 horas.", "La previsión indica riesgo de inundación en el acceso de ambulancias al Hospital A en hasta 72 horas."],
      c: "Estrela, RS",
      a: ["Como manter o atendimento?", "¿Cómo mantener la atención?"],
      ref: ["Canoas, 2024", ["A água tomou todo o Hospital de Pronto Socorro de Canoas.", "El agua ocupó todo el Hospital de Pronto Socorro de Canoas."]],
      q: [[["Qual unidade pode ficar isolada?", "¿Qué unidad puede quedar aislada?"], ["A plataforma destaca acessos expostos.", "La plataforma destaca accesos expuestos."]],
        [["Onde há remédios em risco?", "¿Dónde hay medicamentos en riesgo?"], ["A equipe localiza os depósitos.", "El equipo localiza los almacenes."]],
        [["A ambulância tem passagem?", "¿Puede pasar la ambulancia?"], ["A plataforma destaca vias alagadas.", "La plataforma destaca vías inundadas."]]],
      af: BID, ai: ["83-saude-aplicacao", ["Canoas, RS. Satélite: Esri World Imagery. Área ilustrativa.", "Canoas, RS. Satélite: Esri World Imagery. Área ilustrativa."], [["v", ["Hospital", "Hospital"]], ["z", ["Área alagada", "Zona inundada"]]]] },

    governo: { f: "84-governo-e-defesa-civil", g: "85-governo-e-defesa-civil", t: ["Governo e Defesa Civil", "Gobierno y Protección Civil"],
      r: ["Onde concentrar os primeiros atendimentos?", "¿Dónde concentrar la primera atención?"],
      n: ["478", ["dos 497 municípios foram atingidos no RS em 2024.", "de los 497 municipios fueron afectados en Rio Grande do Sul en 2024."]],
      o: ["Estado, municípios, Defesa Civil e bombeiros.", "Estado, municipios, Protección Civil y bomberos."],
      rf: ["Defesa Civil do RS, balanço das enchentes de 2024.", "Protección Civil de Rio Grande do Sul, balance de las inundaciones de 2024."],
      x: ["Que bairros e serviços estão expostos?", "¿Qué barrios y servicios están expuestos?"],
      p: [["Bairro ribeirinho", "Barrio ribereño", 79.9, 58.2, "L"], ["Escola", "Escuela", 73.2, 32.3], ["Posto de saúde", "Centro de salud", 65.3, 43.0, "L"], ["Abrigo", "Refugio", 27.0, 75.0]],
      m: [[A96, ["Bairros e serviços expostos.", "Barrios y servicios expuestos."], ["Onde pode haver demanda por abrigo.", "Dónde puede haber demanda de refugio."]],
        [DU, ["Área inundada vista por radar.", "Zona inundada vista por radar."], ["Que pontos exigem atenção.", "Qué puntos exigen atención."]],
        [DE, ["Imóveis na área.", "Inmuebles en la zona."], ["Que cadastros conferir.", "Qué registros comprobar."]]],
      al: ["Há risco de inundação no bairro ribeirinho em até 72 horas. A escola fica na área prevista.", "Hay riesgo de inundación en el barrio ribereño en hasta 72 horas. La escuela está en la zona prevista."],
      c: "Cruzeiro do Sul, RS",
      a: ["Do resgate ao auxílio", "Del rescate a la ayuda"],
      q: [[["Por onde começar?", "¿Por dónde empezar?"], ["A plataforma destaca os locais expostos.", "La plataforma destaca los lugares expuestos."]],
        [["Que famílias podem ter perdas?", "¿Qué familias pueden tener pérdidas?"], ["A equipe cruza a área inundada com os cadastros.", "El equipo cruza la zona inundada con los registros."]],
        [["Como documentar o alcance?", "¿Cómo documentar el alcance?"], ["A plataforma registra a extensão.", "La plataforma registra la extensión."]]] }
  };

  /* blocos de cada página */
  var src = function (x) { return x && L(x) ? '<p class="mt-src">' + esc(L(["Fonte: ", "Fuente: "])) + esc(L(x)) + "</p>" : ""; };
  var h2 = function (x, sub) { return "<h2>" + esc(L(x)) + "</h2>" + (sub ? '<p class="mt-sub">' + esc(L(sub)) + "</p>" : ""); };
  var pic = function (f, cap, cls) { return '<figure class="mt-fig ' + (cls || "") + '"><img src="' + B + f + '.webp" alt="' + esc(L(cap)) + '" loading="lazy" decoding="async"><figcaption>' + esc(L(cap)) + "</figcaption></figure>"; };
  var sec = function (h) { return '<section class="mt-b">' + h + "</section>"; };
  var nums = function (a) { return '<ul class="mt-nums">' + a.map(function (x) { return "<li><strong>" + esc(L(x[0])) + "</strong><span>" + esc(L(x[1])) + "</span></li>"; }).join("") + "</ul>"; };
  var list = function (a, num) { return '<ol class="mt-list' + (num ? " mt-on" : "") + '">' + a.map(function (x) { return "<li><h3>" + esc(L(x[0])) + "</h3><p>" + esc(L(x[1])) + "</p></li>"; }).join("") + "</ol>"; };
  var side = function (img, body, flip) { return '<div class="mt-side' + (flip ? " mt-flip" : "") + '">' + img + "<div>" + body + "</div></div>"; };
  var dot = function (k, n) { return '<i class="mt-dot mt-' + k + '">' + (n || "") + "</i>"; };
  var col = function (n, i) { return n === 3 ? "vas"[i] : "vvas"[i]; };

  var sector = function (k, noPhoto) {
    var s = SEC[k], n = s.p.length;
    var map = s.p.map(function (p, i) { return '<span class="mt-pt' + (p[4] === "L" ? " mt-l" : "") + '" style="left:' + p[2] + "%;top:" + p[3] + '%">' + dot(col(n, i), i + 1) + "<b>" + esc(L(p)) + "</b></span>"; }).join("");
    var leg = s.p.map(function (p, i) { return "<li>" + dot(col(n, i), i + 1) + esc(L(p)) + "</li>"; }).join("");
    var a = s.ai;
    return '<div class="mt-risk' + (noPhoto ? " mt-plain" : "") + '">' + (noPhoto ? "" : '<img src="' + B + s.f + '-risco.webp" alt="" loading="lazy" decoding="async">') +
      '<div><span class="al-label">' + esc(L(s.t)) + "</span><h3>" + esc(L(s.r)) + '</h3><p class="mt-big"><strong>' + esc(L(s.n[0])) + "</strong><span>" + esc(L(s.n[1])) + '</span></p><p class="mt-for">' + esc(L(s.o)) + "</p>" + src(s.rf) + "</div></div>" +
      '<div class="mt-ex"><h3>' + esc(L(s.x)) + '</h3><div class="mt-exg"><div><div class="mt-map"><img src="' + B + s.g + '-exemplo.webp" alt="' + esc(L(s.x)) + '" loading="lazy" decoding="async">' + map + '</div><ul class="mt-leg">' + leg + '</ul><p class="mt-src">' + esc(L(s.c)) + ". " + esc(L(["Satélite: Esri World Imagery. Área e pontos ilustrativos.", "Satélite: Esri World Imagery. Área y puntos ilustrativos."])) + '</p><div class="mt-al"><span>' + L(["Exemplo de alerta", "Ejemplo de alerta"]) + "</span><p>" + esc(L(s.al)) + "</p></div></div>" +
      '<div class="mt-side2"><ol class="mt-mom">' + s.m.map(function (m) { return "<li><h4>" + esc(L(m[0])) + "</h4><dl><dt>" + L(["A equipe recebe", "El equipo recibe"]) + "</dt><dd>" + esc(L(m[1])) + "</dd><dt>" + L(["A equipe avalia", "El equipo evalúa"]) + "</dt><dd>" + esc(L(m[2])) + "</dd></dl></li>"; }).join("") + '</ol></div></div><p class="mt-src">' + L(["Exemplo. A previsão varia conforme o evento, a cobertura e o serviço contratado.", "Ejemplo. La previsión varía según el evento, la cobertura y el servicio contratado."]) + "</p></div>" +
      '<div class="mt-ap"><h3>' + esc(L(s.a)) + '</h3><div class="mt-apg' + (a ? " mt-wi" : s.ref ? "" : " mt-one") + '">' + (s.ref ? '<div class="mt-ref">' +
      (a ? '<figure class="mt-fig"><img src="' + B + a[0] + '.webp" alt="' + esc(L(a[1])) + '" loading="lazy" decoding="async"><figcaption>' + (a[2] ? '<span class="mt-key">' + a[2].map(function (x) { return "<span>" + dot(x[0]) + esc(L(x[1])) + "</span>"; }).join("") + "</span>" : "") + esc(L(a[1])) + "</figcaption></figure>" : "") +
      "<h4>" + esc(L(s.ref[0])) + "</h4><p>" + esc(L(s.ref[1])) + "</p>" + src(s.af) + "</div>" : "") + '<div class="mt-qa"><div class="mt-qh"><span>' + L(["Desafio", "Desafío"]) + "</span><span>" + L(["Com a LOVAC", "Con LOVAC"]) + "</span></div>" +
      s.q.map(function (q) { return "<div><h4>" + esc(L(q[0])) + "</h4><p>" + esc(L(q[1])) + "</p></div>"; }).join("") + "</div></div></div>";
  };
  var sectors = function (keys, hero) {
    if (keys.length < 2) return sec(sector(keys[0], keys[0] === hero));
    return '<section class="mt-b mt-tabs">' + h2(["Aplicações por setor", "Aplicaciones por sector"], ["Escolha o setor e veja o risco, o exemplo no mapa e o que a equipe recebe.", "Elija el sector y vea el riesgo, el ejemplo en el mapa y lo que recibe el equipo."]) +
      keys.map(function (k, i) { return '<input type="radio" name="mt-tab" id="mt-t-' + k + '"' + (i ? "" : " checked") + ">"; }).join("") +
      '<div class="mt-nav">' + keys.map(function (k) { return '<label for="mt-t-' + k + '">' + esc(L(SEC[k].t)) + "</label>"; }).join("") + '</div><div class="mt-panels">' +
      keys.map(function (k) { return "<div>" + sector(k, k === hero) + "</div>"; }).join("") + "</div></section>";
  };

  var PAGE = {
    "inteligencia-esg": { hero: "28-industria-risco", h: ["A ICEYE observa a Terra. A LOVAC cruza os dados com cada endereço.", "ICEYE observa la Tierra. LOVAC cruza los datos con cada dirección."],
      s: ["A plataforma LOVAC cruza as imagens da ICEYE com os endereços e a operação de cada cliente. O resultado são alertas, análises e provas datadas.", "La plataforma LOVAC cruza las imágenes de ICEYE con las direcciones y la operación de cada cliente. El resultado son alertas, análisis y pruebas con fecha."],
      b: function () { return sec(h2(["A plataforma LOVAC", "La plataforma LOVAC"]) + pic("14-a-plataforma-lovac", ["Tela da plataforma LOVAC: inundação em Lajeado, RS, com extensão, profundidade e camadas do território.", "Pantalla de la plataforma LOVAC: inundación en Lajeado, RS, con extensión, profundidad y capas del territorio."], "mt-wide")); },
      k: ["industria"], x: "industria" },

    "certificacao-esg": { hero: "34-florestas-e-celulose-risco", h: ["Como provar que uma área continua preservada?", "¿Cómo probar que un área sigue preservada?"],
      s: ["A empresa recebe alertas e um relatório com mapas e imagens de satélite que documentam as mudanças na área para auditorias ESG.", "La empresa recibe alertas y un informe con mapas e imágenes de satélite que documentan los cambios en el área para auditorías ESG."],
      b: function () {
        return sec(h2(["O que verificar em uma área preservada", "Qué verificar en un área preservada"]) +
          nums([["338,59 ha", ["desmatados que o radar detectou em 44 dias, em 2021. Caso real no Acre.", "deforestados que el radar detectó en 44 días, en 2021. Caso real en Acre."]]]) +
          list([[["Recuperação da vegetação", "Recuperación de la vegetación"], ["Acompanhar a recuperação da vegetação.", "Seguir la recuperación de la vegetación."]], [["Desmatamento", "Deforestación"], ["Identificar desmatamentos.", "Identificar deforestación."]], [["Obras e reservas", "Obras y reservas"], ["Verificar se uma obra avançou sobre uma reserva.", "Verificar si una obra avanzó sobre una reserva."]]]) +
          src(["ICEYE, estudo no Acre, 22/07 a 04/09/2021. Radar © ICEYE, marcações ilustrativas. A imagem complementa a auditoria técnica.", "ICEYE, estudio en Acre, 22/07 a 04/09/2021. Radar © ICEYE, marcas ilustrativas. La imagen complementa la auditoría técnica."])) +
          sec(h2(["Como funciona a auditoria espacial?", "¿Cómo funciona la auditoría espacial?"], ["Imagens de radar com data ajudam a conferir no território o que cada empresa declara.", "Las imágenes de radar con fecha ayudan a comprobar en el territorio lo que declara cada empresa."]) +
          side(pic("22-como-funciona-a-auditoria", ["Área aberta e mata em pé na Floresta Amazônica. Radar © ICEYE.", "Área abierta y bosque en pie en la Amazonia. Radar © ICEYE."]), list([
            [["Experiência europeia", "Experiencia europea"], ["EO-MA Track, projeto financiado pela Agência Espacial Europeia (ESA) para verificar informações ambientais por satélite.", "EO-MA Track, proyecto financiado por la Agencia Espacial Europea (ESA) para verificar información ambiental por satélite."]],
            [["Evidência independente", "Evidencia independiente"], ["Imagens datadas permitem confrontar as informações declaradas pelas empresas com as condições reais do território.", "Las imágenes con fecha permiten contrastar la información declarada por las empresas con las condiciones reales del territorio."]],
            [["Acompanhamento entre auditorias", "Seguimiento entre auditorías"], ["O monitoramento periódico identifica alterações no solo, na vegetação e nos recursos hídricos ao longo do ano.", "El monitoreo periódico identifica alteraciones en el suelo, la vegetación y los recursos hídricos a lo largo del año."]],
            [["Informação para crédito e seguro", "Información para crédito y seguro"], ["Bancos, seguradoras e investidores podem utilizar as mesmas evidências para avaliar riscos e fundamentar decisões.", "Bancos, aseguradoras e inversores pueden utilizar las mismas evidencias para evaluar riesgos y fundamentar decisiones."]]])) +
          src("ESA Space Solutions, EO-MA Track, 2026."));
      }, k: ["florestas", "mineracao"], x: "florestas" },

    "mercados-internacionais": { hero: "31-agronegocio-risco", h: ["A prova ambiental passa a pesar na venda para a Europa.", "La prueba ambiental empieza a pesar en la venta a Europa."],
      s: ["Imagens com data da área de origem e registro das mudanças na vegetação apoiam a comprovação ambiental de quem produz, exporta e toma crédito rural.", "Imágenes con fecha del área de origen y registro de los cambios en la vegetación apoyan la acreditación ambiental de quien produce, exporta y toma crédito rural."],
      b: function () {
        var c = function (k, d, x, y) { return '<div class="mt-date"><span class="al-label">' + esc(L(k)) + "</span><strong>" + esc(L(d)) + "</strong><p>" + esc(L(x)) + '</p><p class="mt-with"><b>' + L(["Com a LOVAC", "Con LOVAC"]) + "</b>" + esc(L(y)) + "</p></div>"; };
        return sec(h2(["A demanda por comprovação ambiental", "La demanda de acreditación ambiental"]) + side(pic("24-esg-aplicacao-3", ["Satélite: Esri World Imagery. Área ilustrativa.", "Satélite: Esri World Imagery. Área ilustrativa."]),
          c(["Venda para a Europa", "Venta a Europa"], "30/12/2026", ["A União Europeia passa a exigir que carne bovina, soja e madeira venham de áreas sem desmatamento após 2020.", "La Unión Europea pasa a exigir que la carne bovina, la soja y la madera provengan de áreas sin deforestación posterior a 2020."], ["Imagens com data da área de origem.", "Imágenes con fecha del área de origen."]) +
          c(["Crédito rural", "Crédito rural"], ["Janeiro de 2027", "Enero de 2027"], ["Bancos devem verificar se houve desmatamento antes de liberar crédito rural subsidiado, a começar pelos imóveis maiores.", "Los bancos deben verificar si hubo deforestación antes de otorgar crédito rural subsidiado, empezando por los inmuebles mayores."], ["Registro das mudanças na vegetação.", "Registro de los cambios en la vegetación."])) +
          src(["Regulamento (UE) 2025/2650: médias e grandes empresas. Resolução CMN 5.303/2026: consulta oficial pelo PRODES, do INPE. As imagens complementam as exigências oficiais.", "Reglamento (UE) 2025/2650: medianas y grandes empresas. Resolución CMN 5.303/2026: consulta oficial por PRODES, del INPE. Las imágenes complementan las exigencias oficiales."]));
      }, k: ["agronegocio"], x: "agronegocio" },

    "investimentos": { hero: "56-construcao-civil-risco", h: ["Como a prevenção reduz as perdas?", "¿Cómo reduce las pérdidas la prevención?"],
      s: ["O investimento fortalece a rede pública de monitoramento, ampliando a capacidade de antecipar eventos extremos, identificar áreas vulneráveis e orientar ações preventivas.", "La inversión fortalece la red pública de monitoreo y amplía la capacidad de anticipar eventos extremos, identificar zonas vulnerables y orientar acciones preventivas."],
      b: function () {
        var c = function (k, v, x) { return '<div class="mt-date"><span class="al-label">' + esc(L(k)) + "</span><p>" + L(["Cada <b>R$ 1</b> investido pode evitar até", "Cada <b>R$ 1</b> invertido puede evitar hasta"]) + "</p><strong>" + v + "</strong><p>" + L(["em perdas", "en pérdidas"]) + "</p><p class=\"mt-with\">" + esc(L(x)) + "</p></div>"; };
        return sec(h2(["O valor de investir antes", "El valor de invertir antes"]) + '<div class="mt-2">' +
          c(["Alerta antecipado", "Alerta anticipada"], "R$ 661", ["A Defesa Civil pode antecipar alertas à população e coordenar ações para proteger vidas e reduzir prejuízos.", "Protección Civil puede anticipar alertas a la población y coordinar acciones para proteger vidas y reducir pérdidas."]) +
          c(["Planejamento urbano", "Planificación urbana"], "R$ 14", ["Os mapas de risco orientam a ocupação do território e a escolha de áreas seguras para novas construções.", "Los mapas de riesgo orientan la ocupación del territorio y la elección de áreas seguras para nuevas construcciones."]) + "</div>" +
          src(["Agência Nacional de Águas e Saneamento Básico (ANA) e Instituto de Pesquisas Hidráulicas (IPH) da UFRGS, 22/03/2024. Valores máximos estimados. Os R$ 14 foram calculados em São Sebastião do Caí e Montenegro, no rio Caí. Não medem o retorno da LOVAC.", "Agencia Nacional de Aguas y Saneamiento Básico (ANA) e Instituto de Investigaciones Hidráulicas (IPH) de la UFRGS, 22/03/2024. Valores máximos estimados. Los R$ 14 se calcularon en São Sebastião do Caí y Montenegro, en el río Caí. No miden el retorno de LOVAC."])) +
          sec(h2(["O valor de agir a tempo", "El valor de actuar a tiempo"]) + nums([[["1,1 ponto percentual", "1,1 puntos porcentuales"], ["do PIB gaúcho. Foi a queda adicional que a ação do poder público ajudou a evitar, segundo estimativa do BID, do Banco Mundial e da CEPAL.", "del PIB de Rio Grande do Sul. Fue la caída adicional que la acción pública ayudó a evitar, según estimación del BID, el Banco Mundial y la CEPAL."]]]) + src(BID));
      }, k: ["construcao"], x: "construcao" },

    "credito-seguros": { hero: "46-bancos-risco", h: ["Quais clientes, contratos e imóveis a água pode atingir?", "¿A qué clientes, contratos e inmuebles puede llegar el agua?"],
      s: ["A plataforma cruza os endereços da carteira com a área inundada e envia listas e alertas para a equipe avaliar e decidir.", "La plataforma cruza las direcciones de la cartera con la zona inundada y envía listas y alertas para que el equipo evalúe y decida."],
      b: function () {
        return sec(h2(["Quanto crédito uma enchente expõe?", "¿Cuánto crédito expone una inundación?"]) + nums([["R$ 53 bi", ["de crédito a empresas e famílias expostos, direta e indiretamente", "(miles de millones) de crédito a empresas y familias expuestos, directa e indirectamente"]], ["54 mil", ["empresas a até 1 km das áreas inundadas", "empresas a menos de 1 km de las zonas inundadas"]], ["663 mil", ["empregos nessas empresas", "empleos en esas empresas"]]]) +
          src(["Banco Central, Relatório de Estabilidade Financeira, novembro de 2024, p. 66. Enchentes de 2024 no RS. Valores expostos, não perdas.", "Banco Central de Brasil, Relatório de Estabilidade Financeira, noviembre de 2024, p. 66. Inundaciones de 2024 en Rio Grande do Sul. Valores expuestos, no pérdidas."]));
      }, z: function () {
        var c = function (k, n, q, v) { return '<div class="mt-date"><span class="al-label">' + esc(L(k)) + "</span><strong>" + v + "</strong><p>" + q + '</p><div class="mt-grid" aria-hidden="true">' + new Array(101).join("x").split("").map(function (_, i) { return "<i" + (i < n ? ' class="on"' : "") + "></i>"; }).join("") + "</div></div>"; };
        return sec(h2(["Em 2025, o seguro cobriu menos de 50% das perdas", "En 2025, el seguro cubrió menos del 50% de las pérdidas"]) + nums([["US$ 220 bi", ["em perdas globais por desastres naturais", "(miles de millones) en pérdidas globales por desastres naturales"]], ["US$ 107 bi", ["com cobertura", "con cobertura"]], ["US$ 113 bi", ["sem cobertura de seguro", "sin cobertura de seguro"]]]) +
          src(["Swiss Re Institute, sigma 1/2026. Catástrofes naturais em 2025. Parcela sem cobertura calculada por diferença.", "Swiss Re Institute, sigma 1/2026. Catástrofes naturales en 2025. Parte sin cobertura calculada por diferencia."])) +
          sec(h2(["Depois da enchente, por onde a seguradora começa?", "Después de la inundación, ¿por dónde empieza la aseguradora?"], ["De 1.000 imóveis segurados, 300 foram atingidos. Cada vistoria custa R$ 500. A plataforma LOVAC indica quais imóveis vistoriar primeiro.", "De 1.000 inmuebles asegurados, 300 resultaron afectados. Cada inspección cuesta R$ 500. La plataforma LOVAC indica qué inmuebles inspeccionar primero."]) +
          '<div class="mt-2">' + c(["Sem a tecnologia LOVAC", "Sin la tecnología LOVAC"], 100, L(["1.000 vistorias", "1.000 inspecciones"]), "R$ 500 mil") + c(["Com a tecnologia LOVAC", "Con la tecnología LOVAC"], 30, L(["300 vistorias", "300 inspecciones"]), "R$ 150 mil") + "</div>" +
          nums([["R$ 350 mil", ["de economia potencial. Custo 70% menor e atendimento mais rápido a quem foi atingido.", "de ahorro potencial. Coste 70% menor y atención más rápida a quien resultó afectado."]]]) +
          '<p class="mt-src">' + L(["Exemplo com números fictícios, sem o custo da tecnologia. Cada quadro representa dez imóveis.", "Ejemplo con números ficticios, sin el coste de la tecnología. Cada cuadro representa diez inmuebles."]) + "</p>");
      }, k: ["bancos", "cooperativas", "seguros", "imobiliario"], x: "bancos" },

    "resiliencia-climatica": { hero: "84-governo-e-defesa-civil-risco", h: ["O que avaliar até 96 horas antes da cheia?", "¿Qué evaluar hasta 96 horas antes de la crecida?"],
      s: ["A análise muda a cada atualização da previsão: da região em atenção até os acessos e rotas que ainda têm risco.", "El análisis cambia con cada actualización de la previsión: de la región en atención a los accesos y rutas que aún tienen riesgo."],
      b: function () {
        var T = [["96 h", ["Área em atenção", "Zona en atención"], ["Regiões que podem alagar. Municípios em avaliação.", "Regiones que pueden inundarse. Municipios en evaluación."], ["Que região acompanhar.", "Qué región seguir."]],
          ["72 h", ["Local sob risco", "Lugar en riesgo"], ["Empresas na área exposta. Escolas também expostas.", "Empresas en la zona expuesta. Escuelas también expuestas."], ["Quem precisa de aviso.", "Quién necesita aviso."]],
          ["48 h", ["Ordem de avisos", "Orden de avisos"], ["Endereços por prioridade. Previsão já recalculada.", "Direcciones por prioridad. Previsión ya recalculada."], ["O que salvar primeiro.", "Qué salvar primero."]],
          ["24 h", ["Acessos e rotas", "Accesos y rutas"], ["Vias que ainda têm risco. Lista final dos alertas.", "Vías que aún tienen riesgo. Lista final de alertas."], ["Que caminho confirmar.", "Qué camino confirmar."]]];
        return sec(h2(["Quatro dias, quatro decisões", "Cuatro días, cuatro decisiones"]) + '<div class="mt-4">' + T.map(function (x) { return "<div><strong>" + x[0] + "</strong><h3>" + esc(L(x[1])) + "</h3><dl><dt>" + L(["No painel", "En el panel"]) + "</dt><dd>" + esc(L(x[2])) + "</dd><dt>" + L(["A equipe avalia", "El equipo evalúa"]) + "</dt><dd>" + esc(L(x[3])) + "</dd></dl></div>"; }).join("") + "</div>" +
          src(["ICEYE, Flood Insights. Previsão de até quatro dias, atualizada duas vezes ao dia. Os horários são ilustrativos. As orientações oficiais cabem à Defesa Civil.", "ICEYE, Flood Insights. Previsión de hasta cuatro días, actualizada dos veces al día. Los horarios son ilustrativos. Las orientaciones oficiales corresponden a Protección Civil."]));
      }, k: ["governo", "saude", "turismo"], x: "governo" },

    "inteligencia-setorial": { hero: "62-energia-eletrica-risco", h: ["Cada organização usa as imagens para responder a uma pergunta diferente.", "Cada organización usa las imágenes para responder a una pregunta diferente."],
      s: ["Energia, água, transporte, rodovias, telecomunicações e petroquímica: veja o que cada setor recebe e o que a equipe avalia.", "Energía, agua, transporte, carreteras, telecomunicaciones y petroquímica: vea qué recibe cada sector y qué evalúa el equipo."],
      b: function () { return ""; },
      z: function () {
        var g = [["z", ["Planejar", "Planificar"], [[["Novos projetos", "Nuevos proyectos"], ["Planejamento e estudo de viabilidade", "Planificación y estudio de viabilidad"]], [["Potencial energético", "Potencial energético"], ["Hidrelétrico, solar e eólico", "Hidroeléctrico, solar y eólico"]], [["Ativos da rede", "Activos de la red"], ["Torres, postes, painéis solares e aerogeradores", "Torres, postes, paneles solares y aerogeneradores"]]]],
          ["a", ["Reservatórios e barragens", "Embalses y presas"], [[["Bordas", "Bordes"], ["Novas construções, erosão e plantas aquáticas", "Nuevas construcciones, erosión y plantas acuáticas"]], [["Nível da água", "Nivel del agua"], ["Apoio na avaliação do deplecionamento", "Apoyo en la evaluación del descenso del nivel"]], [["Superfície", "Superficie"], ["Movimentação em reservatórios e barragens", "Movimiento en embalses y presas"]]]],
          ["s", ["Linhas, obras e alertas", "Líneas, obras y alertas"], [[["Faixas de servidão", "Franjas de servidumbre"], ["Uso do solo, invasões e queimadas", "Uso del suelo, invasiones y quemas"]], [["Obras", "Obras"], ["Acompanhamento do avanço", "Seguimiento del avance"]], [["Incêndios", "Incendios"], ["Alertas de focos", "Alertas de focos"]]]]];
        var n = 0, pts = [[23.4, 63.5], [38.1, 83.5], [51, 62.3], [39.8, 32.2], [62.3, 45.6], [81.8, 41.3], [80.6, 75.1], [62, 90.3], [93.8, 32.1]];
        return sec(h2(["Inteligência geográfica para energia", "Inteligencia geográfica para energía"], ["Reservatórios, barragens, linhas de transmissão e áreas de preservação ocupam grandes extensões. A LOVAC apoia as equipes de operação, segurança e meio ambiente na observação, na análise e na decisão.", "Embalses, presas, líneas de transmisión y áreas de preservación ocupan grandes extensiones. LOVAC apoya a los equipos de operación, seguridad y medio ambiente en la observación, el análisis y la decisión."]) +
          side('<figure class="mt-fig"><div class="mt-map mt-sqm"><img src="' + B + '64-energia-eletrica-usos.webp" alt="' + L(["Rio Jacuí, RS", "Río Jacuí, RS"]) + '" loading="lazy" decoding="async">' + pts.map(function (p, i) { return '<span class="mt-pt mt-num" style="left:' + p[0] + "%;top:" + p[1] + '%">' + dot("zas"[Math.floor(i / 3)], i + 1) + "</span>"; }).join("") + "</div><figcaption>" + L(["Rio Jacuí, RS. Satélite: Esri World Imagery. Marcações ilustrativas.", "Río Jacuí, RS. Satélite: Esri World Imagery. Marcas ilustrativas."]) + "</figcaption></figure>",
            g.map(function (x) { return '<div class="mt-uses"><h3>' + esc(L(x[1])) + "</h3><ul>" + x[2].map(function (y) { return "<li>" + dot(x[0], ++n) + "<div><b>" + esc(L(y[0])) + "</b><span>" + esc(L(y[1])) + "</span></div></li>"; }).join("") + "</ul></div>"; }).join("")) +
          '<p class="mt-src">' + L(["Deplecionamento: descida do nível do reservatório. Faixa de servidão: área reservada ao longo das linhas. As imagens complementam a inspeção em campo e o monitoramento obrigatório de barragens.", "Franja de servidumbre: área reservada a lo largo de las líneas. Las imágenes complementan la inspección en campo y el monitoreo obligatorio de presas."]) + "</p>");
      }, k: ["energia", "saneamento", "transporte", "rodovias", "telecom", "petroquimica"], x: "energia" },

    "observatorio-esg": { hero: "87-municipios-risco", h: ["Para onde a cidade está crescendo?", "¿Hacia dónde está creciendo la ciudad?"],
      s: ["A plataforma compara imagens de datas diferentes. A equipe confirma a mudança em campo.", "La plataforma compara imágenes de fechas diferentes. El equipo confirma el cambio en campo."],
      b: function () {
        var it = [["a", ["Novas construções", "Nuevas construcciones"], ["Identificar obras que surgiram entre duas datas.", "Identificar obras que surgieron entre dos fechas."], 24.7, 10.9], ["a", ["Aterros sanitários e lixões", "Vertederos y basurales"], ["Acompanhar o avanço e apoiar a fiscalização.", "Seguir el avance y apoyar la fiscalización."], 32.2, 51.8], ["a", ["Infrações ambientais", "Infracciones ambientales"], ["Indicar corte de vegetação em APPs e UCs.", "Indicar corte de vegetación en áreas protegidas."], 56.8, 9.6], ["z", ["Planejamento urbano", "Planificación urbana"], ["Ver para onde a cidade cresce e orientar obras.", "Ver hacia dónde crece la ciudad y orientar obras."], 9.5, 8.9], ["a", ["Crescimento desordenado", "Crecimiento desordenado"], ["Localizar bairros clandestinos ainda no início.", "Localizar barrios irregulares en su inicio."], 46, 84.5], ["z", ["Uso do solo", "Uso del suelo"], ["Registrar mudanças em mata, lavoura e cidade.", "Registrar cambios en bosque, cultivo y ciudad."], 83.4, 49.6]];
        return sec(nums([[["7 vezes", "7 veces"], ["foi o aumento da área urbana em terrenos íngremes no RS entre 1985 e 2024.", "aumentó el área urbana en terrenos empinados en Rio Grande do Sul entre 1985 y 2024."]]]) + src(["MapBiomas, áreas urbanizadas de 1985 a 2024.", "MapBiomas, áreas urbanizadas de 1985 a 2024."])) +
          sec(h2(["Inteligência geográfica para municípios", "Inteligencia geográfica para municipios"]) + '<figure class="mt-fig mt-wide"><div class="mt-map"><img src="' + B + '88-municipios-aplicacao.webp" alt="' + L(["Vale do Taquari, RS", "Valle del Taquari, RS"]) + '" loading="lazy" decoding="async">' + it.map(function (x, i) { return '<span class="mt-pt mt-num" style="left:' + x[3] + "%;top:" + x[4] + '%">' + dot(x[0], i + 1) + "</span>"; }).join("") + '</div><figcaption><span class="mt-key"><span>' + dot("a") + L(["Mudança a verificar", "Cambio a verificar"]) + "</span><span>" + dot("z") + L(["Área acompanhada", "Área en seguimiento"]) + "</span></span>" + L(["Vale do Taquari, RS. Satélite: Esri World Imagery. Marcações ilustrativas.", "Valle del Taquari, RS. Satélite: Esri World Imagery. Marcas ilustrativas."]) + "</figcaption></figure>" +
          '<div class="mt-uses mt-cols"><ul>' + it.map(function (x, i) { return "<li>" + dot(x[0], i + 1) + "<div><b>" + esc(L(x[1])) + "</b><span>" + esc(L(x[2])) + "</span></div></li>"; }).join("") + '</ul></div><p class="mt-src">' + L(["APP: área de preservação permanente. UC: unidade de conservação. A imagem não define, sozinha, se há infração.", "La imagen no define, por sí sola, si hay infracción."]) + "</p>") +
          sec(h2(["O alcance das enchentes de maio de 2024", "El alcance de las inundaciones de mayo de 2024"]) + pic("02-maio-de-2024", ["Áreas inundadas no Rio Grande do Sul em maio de 2024. Imagem da plataforma LOVAC.", "Zonas inundadas en Rio Grande do Sul en mayo de 2024. Imagen de la plataforma LOVAC."], "mt-wide") +
          nums([["478", ["dos 497 municípios gaúchos atingidos", "de los 497 municipios del estado afectados"]], [["2,4 mi", "2,4 M"], ["de pessoas afetadas", "de personas afectadas"]], ["63%", ["das indústrias afetadas tiveram paralisações", "de las industrias afectadas tuvieron paradas"]]]) +
          src(["Defesa Civil do RS e FIERGS, 2024. Os 63% incluem paradas totais e parciais entre as indústrias afetadas da amostra.", "Protección Civil de Rio Grande do Sul y FIERGS, 2024. El 63% incluye paradas totales y parciales entre las industrias afectadas de la muestra."])) +
          sec(h2(["O custo das cheias no RS", "El coste de las inundaciones en Rio Grande do Sul"], ["R$ 88,9 bilhões em danos, perdas e custos adicionais estimados em 2024. O setor produtivo concentrou 69% do impacto.", "R$ 88.900 millones en daños, pérdidas y costes adicionales estimados en 2024. El sector productivo concentró el 69% del impacto."]) +
          '<ul class="mt-bars">' + [[["Setores produtivos", "Sectores productivos"], "R$ 61 bi", 100], [["Setores sociais", "Sectores sociales"], "R$ 19 bi", 31.1], [["Infraestrutura", "Infraestructura"], "R$ 7 bi", 11.5], [["Meio ambiente", "Medio ambiente"], "R$ 1,6 bi", 2.6]].map(function (x) { return "<li><span>" + esc(L(x[0])) + "</span><strong>" + x[1] + '</strong><i style="width:' + x[2] + '%"></i></li>'; }).join("") + "</ul>" +
          src(["BID, Banco Mundial e CEPAL, 2024. Os valores por setor são arredondados.", "BID, Banco Mundial y CEPAL, 2024. bi: miles de millones. Los valores por sector están redondeados."]));
      }, k: [], x: "" },

    "associativismo": { hero: "25-comercio-risco", h: ["Quais empresas precisariam de apoio para reabrir?", "¿Qué empresas necesitarían apoyo para reabrir?"],
      s: ["Para uma associação empresarial, agir a tempo começa por saber quais associados podem precisar de apoio.", "Para una asociación empresarial, actuar a tiempo empieza por saber qué asociados pueden necesitar apoyo."],
      b: function () {
        var c = [[["Há risco de cheia na região.", "Hay riesgo de inundación en la región."], ["Há 214 empresas na área que pode alagar nas próximas 72 horas.", "Hay 214 empresas en la zona que puede inundarse en las próximas 72 horas."]], [["Vias em risco.", "Vías en riesgo."], ["Dois acessos ao hospital podem alagar.", "Dos accesos al hospital pueden inundarse."]], [["A água chegou ao bairro.", "El agua llegó al barrio."], ["Nestes endereços, a profundidade estimada é de 40 cm.", "En estas direcciones, la profundidad estimada es de 40 cm."]]];
        return sec(h2(["Quanto tempo leva a retomada?", "¿Cuánto tarda la recuperación?"]) + nums([["93%", ["das perdas podem ter ficado sem cobertura de seguro", "de las pérdidas pudo quedar sin cobertura de seguro"]], [["64 dias", "64 días"], ["de interrupção, em média, entre os que pararam", "de interrupción, en promedio, entre los que pararon"]], ["63,4%", ["das micro, pequenas e médias indústrias não tinham seguro para cheias", "de las micro, pequeñas y medianas industrias no tenía seguro contra inundaciones"]]]) +
          src(["Susep, 2024. Os 93% são o limite estimado. Sebrae RS, 2025, com 1.058 participantes. FIERGS, junho de 2024.", "Susep, 2024. El 93% es el límite estimado. Sebrae RS, 2025, con 1.058 participantes. FIERGS, junio de 2024."])) +
          sec(h2(["Como a LOVAC identifica empresas expostas", "Cómo LOVAC identifica empresas expuestas"]) +
          '<div class="mt-ex2"><span class="al-label">' + L(["Exemplo", "Ejemplo"]) + "</span>" + list([[["Sexta à noite", "Viernes por la noche"], ["O radar registra até onde a água chegou.", "El radar registra hasta dónde llegó el agua."]], [["Sábado", "Sábado"], ["A associação vê os endereços na área mapeada.", "La asociación ve las direcciones en la zona cartografiada."]], [["Segunda", "Lunes"], ["A equipe confirma as necessidades com os associados.", "El equipo confirma las necesidades con los asociados."]]]) +
          '<p class="mt-src">' + L(["Exemplo sem prazo garantido. A entrega depende do evento, da cobertura e do contrato.", "Ejemplo sin plazo garantizado. La entrega depende del evento, la cobertura y el contrato."]) + "</p></div>") +
          sec(h2(["O que muda quando o alerta traz o endereço?", "¿Qué cambia cuando la alerta trae la dirección?"]) + '<div class="mt-qa mt-cmp"><div class="mt-qh"><span>' + L(["Alerta regional", "Alerta regional"]) + "</span><span>" + L(["Detalhe local", "Detalle local"]) + "</span></div>" + c.map(function (x) { return "<div><h4>" + esc(L(x[0])) + "</h4><p>" + esc(L(x[1])) + "</p></div>"; }).join("") + '</div><p class="mt-src">' + L(["Exemplos e números fictícios.", "Ejemplos y números ficticios."]) + "</p>");
      }, k: ["comercio"], x: "comercio" },

    "internacionalizacao": { hero: "75-portos-e-seguranca-maritima-risco", h: ["A maior constelação de satélites de radar do mundo.", "La mayor constelación de satélites de radar del mundo."],
      s: ["No Brasil, a LOVAC transforma essa capacidade em inteligência para organizações e governos.", "En Brasil, LOVAC transforma esa capacidad en inteligencia para organizaciones y gobiernos."],
      b: function () {
        return sec(h2(["A ICEYE em números", "ICEYE en números"]) + side(pic("11-a-iceye-em-numeros", ["Satélites de radar em órbita. Imagem: ICEYE.", "Satélites de radar en órbita. Imagen: ICEYE."]),
          nums([["87", ["satélites lançados. A soma inclui satélites da ICEYE e de clientes.", "satélites lanzados. La suma incluye satélites de ICEYE y de clientes."]], ["50 → 100", ["satélites por ano: a ICEYE prevê ampliar a produção anual em 2027.", "satélites al año: ICEYE prevé ampliar la producción anual en 2027."]], ["+3", ["satélites de radar colocados em órbita pela missão de 4 de dezembro de 2026.", "satélites de radar puestos en órbita por la misión del 4 de diciembre de 2026."]]])) + src(["ICEYE, comunicado de 4 de dezembro de 2026.", "ICEYE, comunicado del 4 de diciembre de 2026."])) +
          sec(h2(["Quem usa dados de satélite?", "¿Quién usa datos de satélite?"], ["Para uma seguradora, importa saber quais imóveis a água atingiu. Para o poder público, quais bairros podem precisar de ajuda.", "Para una aseguradora importa saber qué inmuebles alcanzó el agua. Para el poder público, qué barrios pueden necesitar ayuda."]) +
          list([[["Países", "Países"], ["Alemanha, Polônia, Finlândia, Suécia, Países Baixos, Portugal, Grécia, Emirados Árabes Unidos, Japão e Austrália.", "Alemania, Polonia, Finlandia, Suecia, Países Bajos, Portugal, Grecia, Emiratos Árabes Unidos, Japón y Australia."]], [["Seguros e resseguros", "Seguros y reaseguros"], ["Swiss Re, AXA e Sompo Japan.", "Swiss Re, AXA y Sompo Japan."]]]));
      }, k: ["portos"], x: "portos" }
  };

  /* "O que você recebe": lead, o que o cliente informa (2 + contatos) e quatro entregas [ícone, título, texto] */
  var AL = ["b", ["Alertas", "Alertas"], ["Aviso quando há risco em um dos endereços", "Aviso cuando hay riesgo en alguna dirección"]];
  var AM = ["b", ["Alertas", "Alertas"], ["Aviso quando o radar indica uma mudança", "Aviso cuando el radar indica algún cambio"]];
  var RG = ["d", ["Registro com data", "Registro con fecha"], ["Área alagada e profundidade estimada da água", "Zona inundada y profundidad estimada del agua"]];
  var RECV = {
    "inteligencia-esg": [["Você informa os endereços da operação. A LOVAC mostra quais podem ficar na área alagada.", "Usted informa las direcciones de la operación. LOVAC muestra cuáles pueden quedar en la zona inundada."],
      [[["Unidades", "Unidades"], ["Fábricas e depósitos", "Fábricas y almacenes"]], [["Fornecedores", "Proveedores"], ["Endereços de cada um", "Direcciones de origen"]]],
      [["m", ["Mapa da operação", "Mapa de la operación"], ["Unidades e fornecedores na área de risco", "Plantas y proveedores en la zona de riesgo"]], ["l", ["Lista de expostos", "Lista de expuestos"], ["Endereços que a água da cheia pode atingir", "Direcciones a las que puede llegar el agua"]], AL, RG]],
    "certificacao-esg": [["Você informa as áreas. A LOVAC registra o que mudou em cada uma.", "Usted informa las áreas. LOVAC registra qué cambió en cada una."],
      [[["Áreas", "Áreas"], ["Limites de cada área", "Límites de cada área"]], [["Compromissos", "Compromisos"], ["O que deve ser mantido", "Lo que debe mantenerse"]]],
      [["m", ["Mapa das áreas", "Mapa de las áreas"], ["Limites e mudanças marcados sobre a imagem", "Límites y cambios marcados sobre la imagen"]], ["l", ["Lista de mudanças", "Lista de cambios"], ["Local, data e tamanho de cada alteração", "Lugar, fecha y tamaño de cada alteración"]], AM, ["d", ["Relatório", "Informe"], ["Mapas e imagens com data para a auditoria", "Mapas e imágenes fechadas para auditoría"]]]],
    "mercados-internacionais": [["Você informa a origem do produto. A LOVAC registra as mudanças em cada área.", "Usted informa el origen del producto. LOVAC registra los cambios en cada área."],
      [[["Propriedades", "Predios"], ["Limites de cada área", "Límites de cada predio"]], [["Lotes", "Lotes"], ["Origem de cada produto", "Origen de cada producto"]]],
      [["m", ["Mapa de origem", "Mapa de origen"], ["Áreas de produção ligadas a cada produto", "Áreas de producción vinculadas al producto"]], ["l", ["Lista de pendências", "Lista de pendientes"], ["Áreas que pedem verificação em documentos", "Áreas que piden verificación documental"]], AM, ["d", ["Registro com data", "Registro con fecha"], ["Imagens que mostram a vegetação no tempo", "Imágenes de la vegetación en varias fechas"]]]],
    "investimentos": [["Você informa o projeto. A LOVAC mostra o risco da área e acompanha a obra.", "Usted informa el proyecto. LOVAC muestra el riesgo del área y sigue la obra."],
      [[["Projeto", "Proyecto"], ["Local e área da obra", "Lugar y área de la obra"]], [["Etapas", "Etapas"], ["Datas para acompanhar", "Fechas de seguimiento"]]],
      [["m", ["Mapa de risco", "Mapa de riesgo"], ["Histórico de cheias na área do projeto", "Historial de crecidas en el área de obra"]], ["l", ["Lista de prioridades", "Lista de prioridades"], ["Locais que mais precisam de prevenção", "Lugares que más necesitan de prevención"]], ["b", ["Alertas", "Alertas"], ["Aviso quando há risco de cheia na obra", "Aviso cuando hay riesgo de crecida en obra"]], ["d", ["Registro com data", "Registro con fecha"], ["Imagens da evolução da obra e do entorno", "Imágenes del avance de la obra y su entorno"]]]],
    "credito-seguros": [["Você informa os endereços da carteira. A LOVAC mostra quais estão expostos à água.", "Usted informa las direcciones de la cartera. LOVAC muestra cuáles están expuestas al agua."],
      [[["Endereços", "Direcciones"], ["Os imóveis em garantia", "Inmuebles en garantía"]], [["Contratos", "Contratos"], ["Valor de cada operação", "Valor de cada operación"]]],
      [["m", ["Mapa da carteira", "Mapa de la cartera"], ["Garantias dentro e fora da área inundada", "Garantías dentro y fuera de la zona inundada"]], ["l", ["Lista de expostos", "Lista de expuestos"], ["Clientes e contratos que a água pode atingir", "Clientes y contratos que el agua puede alcanzar"]], AL, RG]],
    "resiliencia-climatica": [["Você informa os locais essenciais. A LOVAC mostra quais a água pode atingir.", "Usted informa los lugares esenciales. LOVAC muestra a cuáles puede llegar el agua."],
      [[["Locais", "Lugares"], ["Escolas, abrigos e ruas", "Escuelas y albergues"]], [["Equipes", "Equipos"], ["Quem atua em cada área", "Quién actúa en la zona"]]],
      [["b", ["Previsão", "Previsión"], ["Áreas que podem alagar em até 96 horas", "Zonas que pueden inundarse en 96 horas"]], ["m", ["Mapa da cheia", "Mapa de la crecida"], ["Extensão e profundidade, a cada 3 horas", "Extensión y profundidad, cada 3 horas"]], ["l", ["Lista de locais", "Lista de lugares"], ["Escolas, abrigos e acessos que têm risco", "Escuelas, refugios y accesos en riesgo"]], ["d", ["Registro final", "Registro final"], ["Área máxima em até 24 horas após o pico", "Zona máxima hasta 24 horas tras el pico"]]]],
    "inteligencia-setorial": [["Você informa a rede. A LOVAC mostra quais pontos podem ficar expostos.", "Usted informa la red. LOVAC muestra qué puntos pueden quedar expuestos."],
      [[["Ativos", "Activos"], ["Estações, torres e vias", "Plantas, torres y vías"]], [["Prioridades", "Prioridades"], ["O que não pode falhar", "Lo que no puede fallar"]]],
      [["m", ["Mapa da rede", "Mapa de la red"], ["Instalações dentro e fora da área alagada", "Instalaciones dentro y fuera del área inundada"]], ["l", ["Lista de inspeção", "Lista de inspección"], ["Pontos a verificar em campo, por prioridade", "Puntos para verificar en campo, por prioridad"]], AL, RG]],
    "observatorio-esg": [["Você informa o território. A LOVAC mostra o que mudou entre duas datas.", "Usted informa el territorio. LOVAC muestra qué cambió entre dos fechas."],
      [[["Território", "Territorio"], ["Municípios ou bairros", "Municipios o barrios"]], [["Temas", "Temas"], ["Obras, mata ou cheias", "Obras, bosque o agua"]]],
      [["m", ["Mapa de mudanças", "Mapa de cambios"], ["Locais que mudaram entre duas imagens", "Lugares que cambiaron entre dos imágenes"]], ["l", ["Lista para vistoria", "Lista de inspección"], ["Pontos que a equipe confirma em campo", "Puntos que el equipo confirma en campo"]], ["g", ["Indicadores", "Indicadores"], ["Números por bairro, município ou região", "Cifras por barrio, municipio o región"]], ["d", ["Registro com data", "Registro con fecha"], ["Histórico de imagens da mesma localidade", "Historial de imágenes del mismo lugar"]]]],
    "associativismo": [["A associação informa os endereços. A LOVAC mostra quais associados a água pode atingir.", "La asociación informa las direcciones. LOVAC muestra a qué asociados puede llegar el agua."],
      [[["Associados", "Asociados"], ["Endereços participantes", "Direcciones y nombres"]], [["Grupos", "Grupos"], ["Cidade, polo ou setor", "Ciudad, polo o sector"]]],
      [["m", ["Mapa dos associados", "Mapa de los asociados"], ["Empresas dentro e fora da área que alagou", "Empresas dentro y fuera de la zona inundada"]], ["l", ["Lista de contato", "Lista de contacto"], ["Empresas que a equipe pode avisar primeiro", "Empresas que el equipo puede avisar primero"]], AL, RG]],
    "internacionalizacao": [["Você informa o projeto. A LOVAC reúne os dados de radar para apresentá-lo.", "Usted informa el proyecto. LOVAC reúne los datos de radar para presentarlo."],
      [[["Projeto", "Proyecto"], ["Tema e país de interesse", "Tema y país de interés"]], [["Área", "Área"], ["Local que será observado", "Lugar que se observará"]]],
      [["m", ["Mapa da área", "Mapa del área"], ["Imagens de radar do local de interesse", "Imágenes de radar del lugar de interés"]], ["l", ["Lista de eventos", "Lista de eventos"], ["Navios, manchas e mudanças a verificar", "Buques, manchas y cambios por verificar"]], AM, ["d", ["Relatório", "Informe"], ["Mapas com data para apresentar o projeto", "Mapas con fecha para presentar el proyecto"]]]]
  };
  var RI = { m: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13M15 6.5v13"/>', l: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>', b: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>', d: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', g: '<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>' };
  var recv = function (slug) {
    var r = RECV[slug];
    var col = function (n, t, a) { return '<div class="mr-s"><h3><b>' + n + "</b>" + esc(L(t)) + "</h3><ul>" + a.map(function (x) { return "<li><strong>" + esc(L(x[0])) + "</strong><span>" + esc(L(x[1])) + "</span></li>"; }).join("") + "</ul></div>"; };
    return sec(h2(["O que você recebe", "Qué recibe usted"], r[0]) + '<div class="mr">' +
      col(1, ["Você informa", "Usted informa"], r[1].concat([[["Contatos", "Contactos"], ["Quem recebe os alertas", "Quién recibe el aviso"]]])) +
      '<div class="mr-m"><h3><b>2</b>' + L(["A LOVAC entrega", "LOVAC entrega"]) + '</h3><div class="mr-g">' + r[2].map(function (x) { return '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + RI[x[0]] + "</svg><strong>" + esc(L(x[1])) + "</strong><span>" + esc(L(x[2])) + "</span></div>"; }).join("") + "</div></div>" +
      col(3, ["Como chega", "Cómo llega"], [[["No painel", "En el panel"], ["Mapa e lista para consulta", "Mapa y lista para consulta"]], [["Por mensagem", "Por mensaje"], ["E-mail, SMS ou aplicativo", "Correo, SMS o aplicación"]], [["No seu sistema", "En su sistema"], ["Dados integrados por API", "Datos integrados por API"]]]) +
      '</div><p class="mt-src">' + L(["As entregas, os canais e os prazos dependem do contrato, do evento e da cobertura.", "Las entregas, los canales y los plazos dependen del contrato, del evento y de la cobertura."]) + "</p>");
  };

  var CSS = ".lv-alliance .mt-b{padding:64px 0;border-bottom:1px solid #253349}.mt-b h2{max-width:900px;text-wrap:balance}.lv-alliance .mt-sub{max-width:860px;font-size:18px}.lv-alliance .mt-src{font-size:12.5px;line-height:1.55;color:#9fb0c9;margin:16px 0 0;max-width:1000px}" +
    ".mt-fig{margin:26px 0 0}.mt-fig>img,.mt-map img{display:block;width:100%;height:auto;border-radius:12px}.mt-fig figcaption{font-size:12.5px;line-height:1.55;color:#9fb0c9;margin-top:10px}.mt-wide>img{max-height:78vh;object-fit:cover;object-position:50% 40%}" +
    ".mt-nums{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:28px}.mt-nums li{border-left:3px solid #74c2cf;padding-left:20px;margin:0}.mt-nums strong{display:block;font-size:clamp(32px,4vw,52px);font-weight:500;line-height:1.15;color:#a9e3ed;letter-spacing:-.02em}.mt-nums span{display:block;margin-top:8px;color:#d2daea;font-size:16px;line-height:1.55;max-width:620px}" +
    ".mt-list{list-style:none;margin:30px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;counter-reset:m}.mt-list li{background:#0f1b2b;border:1px solid #26374f;border-radius:12px;padding:22px;margin:0;counter-increment:m}.lv-alliance .mt-list h3{font-size:18px;margin:0 0 8px}.lv-alliance .mt-list p{font-size:15.5px;line-height:1.6}.mt-on li:before{content:counter(m);display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#74c2cf;color:#071018;font-weight:600;margin-bottom:14px}" +
    ".mt-side{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:start}.mt-side .mt-list,.mt-side .mt-nums{grid-template-columns:1fr;margin-top:26px}.mt-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:26px}.mt-3 img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px}.mt-sq img{aspect-ratio:1/1}.lv-alliance .mt-3 h3{font-size:18px;margin:16px 0 6px}.lv-alliance .mt-3 p{font-size:15.5px;line-height:1.6}" +
    ".mt-2,.mt-4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin-top:28px}.mt-4{grid-template-columns:repeat(4,minmax(0,1fr))}.mt-date,.mt-4>div{background:#0f1b2b;border:1px solid #26374f;border-radius:12px;padding:26px}.mt-side .mt-date{margin-top:26px}.mt-side .mt-date+.mt-date{margin-top:18px}.mt-date strong,.mt-4 strong{display:block;font-size:clamp(28px,3.4vw,44px);font-weight:500;color:#a9e3ed;line-height:1.2;margin:6px 0 10px}.lv-alliance .mt-date p{font-size:16px;line-height:1.6}.lv-alliance .mt-date .mt-with{margin-top:14px;padding-top:14px;border-top:1px solid #26374f}.mt-with b{display:block;color:#86cf8f;font-weight:500}.lv-alliance .mt-4 h3{font-size:18px}" +
    ".mt-b dl{margin:0}.mt-b dt{color:#8fb9d6;font-size:12.5px;margin:0}.mt-b dd{margin:2px 0 10px;color:#e3e9f3;font-size:15.5px;line-height:1.5}.mt-b dd:last-child{margin-bottom:0}.mt-grid{display:grid;grid-template-columns:repeat(20,1fr);gap:4px;margin-top:18px}.mt-grid i{aspect-ratio:1;border-radius:2px;background:#24344a}.mt-grid .on{background:#74c2cf}" +
    ".mt-tabs>input{position:absolute;opacity:0;pointer-events:none}.mt-nav{display:flex;flex-wrap:wrap;gap:10px;margin:28px 0 26px}.mt-nav label{cursor:pointer;border:1px solid #3a516f;border-radius:999px;padding:11px 20px;font-size:15px;color:#d2daea}.mt-nav label:hover{border-color:#a9e3ed}.mt-panels>div{display:none}" +
    [1, 2, 3, 4, 5, 6].map(function (i) { return ".mt-tabs>input:nth-of-type(" + i + "):checked~.mt-panels>:nth-child(" + i + "){display:block}.mt-tabs>input:nth-of-type(" + i + "):checked~.mt-nav>:nth-child(" + i + "){background:#74c2cf;border-color:#74c2cf;color:#071018;font-weight:500}.mt-tabs>input:nth-of-type(" + i + "):focus-visible~.mt-nav>:nth-child(" + i + "){outline:2px solid #fff;outline-offset:3px}"; }).join("") +
    ".mt-risk{position:relative;overflow:hidden;border-radius:14px;min-height:480px;display:flex;align-items:flex-end;background:#0f1b2b}.mt-risk>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.mt-risk:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,8,14,.9),rgba(4,8,14,.62) 48%,rgba(4,8,14,.05) 85%)}.mt-risk>div{position:relative;z-index:1;max-width:660px;padding:clamp(24px,4vw,48px)}.mt-plain{min-height:0;background:linear-gradient(120deg,#1d4650,#18222a)}.mt-plain:after{display:none}.mt-plain>div{max-width:900px}.lv-alliance .mt-risk h3{font-size:clamp(26px,3.2vw,40px);font-weight:400;line-height:1.18;margin:10px 0 22px;text-wrap:balance}.mt-risk .al-label{color:#a9e3ed;font-size:13px;letter-spacing:.08em;text-transform:uppercase}.lv-alliance .mt-big{color:#eef2f8;line-height:1.5}.mt-big strong{display:block;font-size:clamp(36px,5vw,62px);font-weight:500;line-height:1.1;color:#a9e3ed;letter-spacing:-.02em;margin-bottom:8px}.lv-alliance .mt-for{font-size:15px;margin-top:16px;color:#d2daea}.lv-alliance .mt-risk .mt-src{color:#c3cede;margin-top:10px}" +
    ".mt-ex,.mt-ap{margin-top:46px}.lv-alliance .mt-map img{aspect-ratio:910/560;object-fit:cover}.lv-alliance .mt-map.mt-sqm img{aspect-ratio:1}.lv-alliance .mt-ex>h3,.lv-alliance .mt-ap>h3{font-size:clamp(23px,2.6vw,31px);font-weight:400;margin:0 0 20px}.mt-exg{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:28px;align-items:start}.mt-map{position:relative}.mt-pt{position:absolute;width:0;height:0}.mt-dot{display:inline-grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;border:2.5px solid #fff;font:600 11px/1 inherit;font-style:normal;font-size:11px;color:#071018;box-sizing:border-box}.mt-v{background:#ee7a5c}.mt-a{background:#f0b84a}.mt-s{background:#86cf8f}.mt-z{background:#74c2cf}.mt-pt .mt-dot{position:absolute;left:-11px;top:-11px}.mt-pt b{position:absolute;left:17px;top:-12px;white-space:nowrap;background:rgba(13,20,28,.93);color:#fff;font-size:12.5px;font-weight:500;line-height:24px;padding:0 9px}.mt-l b{left:auto;right:17px}.mt-num .mt-dot{width:30px;height:30px;left:-15px;top:-15px;font-size:14px}.mt-leg{display:none;list-style:none;margin:14px 0 0;padding:0;grid-template-columns:1fr 1fr;gap:10px 14px;font-size:14px;color:#e3e9f3}.mt-leg li{display:flex;gap:8px;align-items:center;margin:0}" +
    ".mt-mom{list-style:none;margin:0;padding:0;display:grid;gap:12px}.mt-mom li{background:#0f1b2b;border:1px solid #26374f;border-radius:12px;padding:16px 20px;margin:0}.mt-mom h4{margin:0 0 8px;font-size:16px;font-weight:500;color:#a9e3ed}.mt-mom dd{font-size:15px;margin-bottom:6px}.mt-al{margin-top:18px;border-left:4px solid #f0b84a;background:#221d12;border-radius:0 12px 12px 0;padding:16px 20px}.mt-al span{color:#f0b84a;font-size:13px}.lv-alliance .mt-al p{font-size:15.5px;line-height:1.5;color:#fff;margin-top:4px}" +
    ".mt-apg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr);gap:36px;align-items:start}.mt-one{grid-template-columns:1fr}.mt-wi{grid-template-columns:repeat(2,minmax(0,1fr))}.mt-ref .mt-fig{margin:0 0 20px}.mt-ref h4{margin:0 0 8px;font-size:19px;font-weight:500;color:#fff}.mt-key{display:flex;flex-wrap:wrap;gap:6px 18px;margin-bottom:6px;color:#e3e9f3;font-size:14px}.mt-key>span{display:inline-flex;gap:8px;align-items:center}.mt-key .mt-dot{width:15px;height:15px;border-width:2px}.mt-qa>div{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:18px 0;border-bottom:1px solid #26374f}.mt-qa>.mt-qh{padding:0 0 10px;font-size:13px;color:#8fb9d6}.mt-qh span+span{color:#86cf8f}.mt-qa h4{margin:0;font-size:16.5px;font-weight:500;line-height:1.45;color:#fff}.lv-alliance .mt-qa p{font-size:16px;line-height:1.5;color:#c9ecd7}.mt-cmp{margin-top:26px;max-width:1000px}" +
    ".lv-alliance .mt-uses h3{font-size:18px;margin:26px 0 12px;color:#a9e3ed}.mt-uses ul{list-style:none;margin:0;padding:0;display:grid;gap:13px}.mt-uses li{display:flex;gap:13px;margin:0}.mt-uses .mt-dot{width:28px;height:28px;font-size:13px}.mt-uses b{display:block;font-weight:500;color:#fff;font-size:16px}.mt-uses li span{color:#c4cde2;font-size:15px;line-height:1.5}.mt-cols{margin-top:28px}.mt-cols ul{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 30px}.mt-ex2{margin-top:34px;background:linear-gradient(120deg,#1d4650,#18222a);border-radius:14px;padding:clamp(20px,3vw,34px)}.mt-ex2 .mt-list{margin-top:16px}.mt-ex2 .mt-list li{background:rgba(8,16,24,.5);border-color:transparent}.lv-alliance .mt-ex2 .mt-src{color:#c3cede}" +
    ".mt-bars{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:18px;max-width:1000px}.mt-bars li{display:grid;grid-template-columns:1fr auto;gap:6px 20px;margin:0;color:#d2daea}.mt-bars strong{color:#a9e3ed;font-weight:500}.mt-bars i{grid-column:1/-1;height:12px;border-radius:6px;background:#74c2cf}" +
    ".mr{display:grid;grid-template-columns:1fr 2.1fr 1fr;border:1px solid #24405f;border-radius:14px;overflow:hidden;margin-top:30px;background:#081320}.lv-alliance .mr h3{display:flex;align-items:center;gap:12px;margin:0 0 20px;font-size:18px;font-weight:500;color:#fff}.mr h3 b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#74c2cf;color:#071018;font-size:14px;font-weight:600;flex:none}.mr-s,.mr-m{padding:28px 26px}.mr-m{background:linear-gradient(135deg,#17434c,#12293a)}.mr-s,.mr-s ul{display:flex;flex-direction:column}.mr-s ul{flex:1;list-style:none;margin:0;padding:0}.mr-s li{flex:1;display:flex;flex-direction:column;justify-content:center;margin:0;padding:13px 0;border-top:1px solid #1d3550}.mr strong{display:block;color:#fff;font-weight:500;font-size:16.5px}.mr li span,.mr-g span{display:block;color:#c4cde2;font-size:15px;line-height:1.5;margin-top:3px}.mr-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.mr-g>div{background:rgba(4,14,26,.5);border-radius:10px;padding:18px}.mr-g svg{display:block;width:28px;height:28px;color:#a9e3ed;margin-bottom:12px}" +
    "@media(max-width:480px){.mr-g{grid-template-columns:1fr}.mr-g>div{display:grid;grid-template-columns:28px 1fr;column-gap:14px}.mr-g svg{grid-row:span 2;margin:0}}" +
    "@media(max-width:1000px){.mr{grid-template-columns:1fr}.mr-s,.mr-m{padding:24px 20px}.mt-exg,.mt-apg,.mt-side{grid-template-columns:1fr}.mt-4{grid-template-columns:1fr 1fr}.mt-cols ul{grid-template-columns:1fr 1fr}.mt-mom{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.lv-alliance .mt-b{padding:44px 0}.mt-3,.mt-2,.mt-4,.mt-cols ul,.mt-mom{grid-template-columns:1fr}.mt-pt b{display:none}.mt-num .mt-dot{width:23px;height:23px;left:-11.5px;top:-11.5px;font-size:12px}.mt-leg{display:grid}.mt-risk{min-height:0}.mt-risk>img{opacity:.6}.mt-qa>div{grid-template-columns:1fr;gap:6px}.mt-qa>.mt-qh{display:none}.mt-side{gap:0}.mt-nav label{padding:9px 15px;font-size:14px}}@media(max-width:400px){.mt-map .mt-pt:not(.mt-num) .mt-dot{width:17px;height:17px;left:-8.5px;top:-8.5px;border-width:2px;font-size:10px}}";

  window.LovacMaterial = {
    hero: function (slug) { return B + PAGE[slug].hero + ".webp"; },
    head: function (slug, e) { es = e; return [L(PAGE[slug].h), L(PAGE[slug].s)]; },
    body: function (slug, e) { es = e; var g = PAGE[slug]; return "<style>" + CSS + "</style>" + g.b() + (g.k.length ? sectors(g.k, g.x) : "") + (g.z ? g.z() : ""); },
    recv: function (slug, e) { es = e; return recv(slug); }
  };
})();
