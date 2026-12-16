/* Conteúdo comercial exclusivo da página de bancos. Preserva o renderizador comum, navegação, rodapé e os casos existentes. */
(function () {
  'use strict';
  const base = '/midia/corporate/bancos/';
  const images = {
    'mapa-credito': base + 'mapa-credito.webp',
    'mapa-ativos': base + 'mapa-ativos.webp',
    'mapa-monitoramento': base + 'mapa-monitoramento.webp',
    'mapa-garantias': base + 'mapa-garantias.webp',
    'mapa-inadimplencia': base + 'mapa-inadimplencia.webp',
    'mapa-carteira': base + 'mapa-carteira.webp',
    'mapa-inspecoes': base + 'mapa-inspecoes.webp',
    'mapa-capital': base + 'mapa-capital.webp',
    'mapa-esg': base + 'mapa-esg.webp',
    exposicao: base + 'apoio-exposicao.webp',
    impacto: base + 'impacto-porto-alegre.webp',
    risco: base + 'mapa-capital.webp',
    sar: base + 'mapa-monitoramento.webp',
    garantias: base + 'mapa-garantias.webp',
    antes: '/midia/seguros/enchentes/antes.jpg',
    durante: '/midia/seguros/enchentes/durante.jpg',
    depois: '/midia/seguros/enchentes/depois.jpg',
    satelite: base + 'constelacao.jpg',
    mapa: '/midia/defesa-civil/impacto-de-enchentes/topo.jpg'
  };
  const authority = ['https://www.iceye.com/newsroom/press-releases/iceye-us-selected-by-nasa-to-provide-radar-satellite-imagery-in-support-of-earth-science-and-research','https://www.iceye.com/newsroom/press-releases/iceye-to-provide-sar-satellite-data-to-the-situation-center-at-nato','https://www.iceye.com/newsroom/press-releases/iceye-and-us-army-to-pursue-collaborative-research-and-development'];
  const source = 'https://www.bcb.gov.br/content/publicacoes/ref/202410/RELESTAB202410-refPub.pdf#page=65';
  const data = {
    pt: {
      title: 'Proteja sua carteira de crédito antes, durante e depois das enchentes',
      lead: 'Saiba quais imóveis e empresas estão expostos, identifique os ativos atingidos e apoie decisões de crédito, garantias e recuperação com dados de radar satelital.',
      labels: ['Problema','Consequência','Nossa solução','O que você recebe','Ilustração conceitual','Solicite uma análise da sua carteira','Conheça nossas soluções'],
      impact: ['O impacto financeiro das enchentes no Brasil','R$ 53 bilhões','em exposições diretas e indiretas de crédito nas enchentes de 2024 no Rio Grande do Sul.','R$ 8,1 bilhões','capital adicional estimado para reenquadramento regulatório no cenário extremo simulado.','54 mil','empresas estimadas em um raio de 1 km das áreas inundadas.','Os valores são estimativas de exposição e de um exercício de estresse, não perdas realizadas. O Banco Central registrou impacto observado mais moderado que o cenário simulado.','Fonte: Banco Central do Brasil, Relatório de Estabilidade Financeira, novembro de 2024, p. 65.'],
      challenges: ['Sete problemas que afetam o mercado financeiro','Entenda como o risco territorial chega à carteira de crédito e quais decisões a LOVAC pode apoiar.',[
        ['Crédito concedido sem conhecer o risco territorial','Imóveis e empresas são financiados sem informação suficiente sobre sua exposição a inundações.','Riscos subestimados na concessão e na formação de preços.','Dados históricos e análise de exposição territorial para complementar a avaliação antes da concessão.','mapa-credito'],
        ['Desvalorização das garantias','Imóveis usados como garantia podem sofrer danos sem que o credor tenha conhecimento imediato.','O valor de recuperação pode ser menor que o previsto na operação.','Identificação de imóveis atingidos e estimativa da profundidade da água para subsidiar a reavaliação.','mapa-garantias'],
        ['Aumento da inadimplência','Empresas e famílias atingidas podem perder receita ou renda e interromper atividades.','Atrasos, renegociações e possíveis perdas de crédito.','Identificação de clientes potencialmente afetados para priorizar contato e análise de medidas de apoio.','mapa-inadimplencia'],
        ['Exposição desconhecida da carteira','A instituição nem sempre sabe quais ativos e operações estão concentrados em áreas de risco ou atingidas.','Incerteza sobre o volume financeiro exposto e dificuldade de definir prioridades.','Cruzamento dos dados da carteira com mapas de risco e inundações observadas.','mapa-carteira'],
        ['Inspeções demoradas e caras','Verificar presencialmente ativos dispersos e regiões com acesso comprometido exige tempo e recursos.','Aumento do custo operacional e atraso na avaliação das garantias.','Observação remota para direcionar inspeções aos imóveis que exigem atenção.','mapa-inspecoes'],
        ['Incerteza sobre provisões e capital','Modelos de perdas e cenários dependem de informações que podem estar incompletas após o desastre.','Dificuldade de dimensionar perdas potenciais, provisões e capital.','Evidências de extensão e profundidade de inundação para complementar modelos e testes de estresse.','mapa-capital'],
        ['Comprovação de risco climático e ESG','Relatórios ambientais e financeiros precisam de informações rastreáveis sobre exposição e impactos.','Maior dificuldade de fundamentar avaliações perante investidores, auditores e reguladores.','Registros territoriais e dados observados para subsidiar relatórios e auditorias.','mapa-esg']
      ]],
      phases: ['Atuamos em todas as fases do evento','A inteligência territorial tem valor antes de um desastre, durante sua evolução e após a água recuar.',[
        ['Antes da enchente','Prevenção e planejamento',['Histórico de inundações','Análise da exposição de imóveis e empresas','Apoio à concessão de crédito','Alertas preditivos, conforme cobertura contratada'],'antes'],
        ['Durante a enchente','Monitoramento e resposta',['Identificação de imóveis atingidos','Extensão observada e profundidade estimada','Exposição financeira da carteira','Acompanhamento da evolução do evento'],'durante'],
        ['Depois da enchente','Avaliação e recuperação',['Evidências do impacto territorial','Apoio à reavaliação de garantias','Priorização de inspeções e renegociações','Calibração de modelos de risco'],'depois']
      ]],
      products: ['O que sua instituição pode contratar','Produtos e serviços configurados de acordo com a carteira, a região e a cobertura disponível.',[
        ['Análise de risco territorial','Apoie a avaliação de imóveis, empresas e garantias antes da concessão de crédito.','Mapas e informações de exposição territorial.'],
        ['Monitoramento de garantias','Acompanhe ativos vinculados às operações de financiamento.','Identificação geográfica dos ativos e registros de observações disponíveis.'],
        ['Predição de inundações','Antecipe possíveis impactos para preparar a resposta.','Alertas e áreas de potencial inundação, quando disponíveis na região.'],
        ['Monitoramento de eventos','Acompanhe inundações enquanto acontecem.','Mapas de extensão de inundação e atualizações conforme o plano contratado.'],
        ['Avaliação de impactos','Identifique ativos atingidos e a severidade estimada.','Lista de ativos cruzados, mapas e estimativas de profundidade conforme disponibilidade.'],
        ['Inteligência histórica','Complemente modelos de risco com eventos anteriores.','Acervo histórico e dados de inundação disponíveis para a área.'],
        ['Relatórios de impacto','Fundamente decisões operacionais e financeiras.','Relatórios, mapas e evidências que apoiam a análise de exposição.'],
        ['Integração por API','Incorpore a inteligência territorial aos sistemas existentes.','Dados estruturados e integração definida no projeto.']
      ],'Frequência, resolução, prazo de entrega, extensão territorial e formatos dependem do produto, região, evento e contrato. A reavaliação patrimonial, provisões e decisões de crédito permanecem sob responsabilidade da instituição.'],
      flow: ['Como funciona na prática','Da carteira da instituição à informação que apoia a decisão.',[
        ['O cliente informa ativos','A instituição envia endereços ou coordenadas dos imóveis, empresas e garantias que pretende acompanhar.','mapa-ativos'],
        ['Monitoramos o território','Combinamos dados históricos e radar satelital para monitorar a região, conforme a cobertura disponível.','mapa-monitoramento'],
        ['Mapeamos ativos afetados','Cruzamos as áreas inundadas com os ativos da carteira para identificar os imóveis e empresas atingidos.','mapa-garantias'],
        ['Entregamos dados e mapas','Entregamos mapas, dados e relatórios de impactos para apoiar decisões, com opção de integração por API.','mapa-carteira']
      ]],
      audiences: ['Soluções para diferentes instituições financeiras','O mesmo conhecimento territorial pode apoiar decisões distintas em cada segmento.',[
        ['Bancos','Carteira de crédito, imóveis em garantia e capacidade de pagamento.'],['Cooperativas de crédito','Operações financeiras, produtores e associados nas regiões atendidas.'],['Fundos de investimento','Exposição territorial dos ativos e empresas investidas.'],['FIDCs','Exposição geográfica de devedores e recebíveis quando vinculados a ativos identificáveis.'],['Fundos imobiliários','Imóveis, continuidade de operações e potencial impacto nas receitas.'],['Financeiras','Ativos vinculados aos financiamentos e risco de crédito.'],['Gestoras de patrimônio','Análise territorial das exposições patrimoniais identificáveis.'],['Securitizadoras','Exposição territorial dos ativos que compõem o lastro das operações.']
      ]],
      diff: ['Por que a observação por radar satelital faz diferença','Métodos convencionais','Inteligência territorial da LOVAC',[
        ['Inspeção presencial de cada imóvel','Triagem remota para priorizar inspeções.'],['Amostragem de ativos','Cruzamento de ativos em escala, conforme dados disponíveis.'],['Limitações de visibilidade em imagens ópticas','Radar observa de dia ou à noite, inclusive sob nuvens e fumaça.'],['Informações predominantemente declaradas','Evidências territoriais independentes.'],['Avaliações pontuais','Possibilidade de observações recorrentes conforme cobertura.'],['Modelos baseados em projeções','Complementação com eventos efetivamente observados.'],['Análises apenas regionais','Avaliação por localização de imóveis, sujeita à precisão dos dados.']
      ],'Potencial de reduzir custos de inspeção, agilizar a triagem de ativos, melhorar a estimativa de exposição e apoiar a prevenção de perdas. O resultado econômico depende da carteira e das ações da instituição.'],
      detail: ['Aplicações para crédito, capital e risco climático','Da projeção de riscos à comprovação dos impactos','Observação de garantias mesmo sob nuvens e fumaça','Identifique garantias e tomadores atingidos','Veja como a observação territorial funciona','Tecnologia e experiência internacional','A LOVAC conecta o mercado brasileiro à tecnologia de radar satelital da ICEYE. Sua atuação internacional abrange setores financeiros, espaciais, de defesa e governamentais, incluindo relações com NASA, OTAN e Exército americano. Essas referências institucionais não representam clientes bancários da LOVAC.','Conheça a tecnologia SAR','Clientes, parceiros e relações institucionais','Estudos de caso e aplicações reais']
    },
    es: {
      title: 'Proteja su cartera de crédito antes, durante y después de las inundaciones',
      lead: 'Conozca qué inmuebles y empresas están expuestos, identifique activos afectados y apoye las decisiones de crédito, garantías y recuperación con datos de radar satelital.',
      labels: ['Problema','Consecuencia','Nuestra solución','Qué recibe','Ilustración conceptual','Solicite un análisis de su cartera','Conozca nuestras soluciones'],
      impact: ['El impacto financiero de las inundaciones en Brasil','R$ 53 mil millones','en exposiciones crediticias directas e indirectas durante las inundaciones de 2024 en Rio Grande do Sul.','R$ 8,1 mil millones','de capital adicional estimado para volver a cumplir los requisitos regulatorios en el escenario extremo simulado.','54 mil','empresas estimadas a un radio de 1 km de las áreas inundadas.','Son estimaciones de exposición y de una prueba de estrés, no pérdidas realizadas. El impacto observado fue más moderado que el escenario simulado.','Fuente: Banco Central de Brasil, Informe de Estabilidad Financiera, noviembre de 2024, p. 65.'],
      challenges: ['Siete problemas que afectan al mercado financiero','Comprenda cómo el riesgo territorial afecta a la cartera de crédito y qué decisiones puede apoyar LOVAC.',[
        ['Crédito sin conocer el riesgo territorial','Se financian inmuebles y empresas sin información suficiente sobre su exposición a inundaciones.','Riesgos subestimados al conceder y fijar precios.','Datos históricos y análisis territorial para complementar la evaluación previa.','mapa-credito'],
        ['Devaluación de garantías','Los inmuebles dados en garantía pueden sufrir daños sin conocimiento inmediato del acreedor.','El valor de recuperación puede ser inferior al previsto.','Identificación de inmuebles afectados y profundidad estimada del agua para apoyar su revaluación.','mapa-garantias'],
        ['Aumento de la morosidad','Empresas y familias afectadas pueden perder ingresos o interrumpir sus actividades.','Atrasos, renegociaciones y posibles pérdidas crediticias.','Identificación de clientes potencialmente afectados para priorizar contacto y apoyo.','mapa-inadimplencia'],
        ['Exposición desconocida de la cartera','No siempre se conoce la concentración de activos en áreas de riesgo o afectadas.','Incertidumbre sobre la exposición financiera y las prioridades.','Cruce de datos de la cartera con mapas de riesgo e inundaciones observadas.','mapa-carteira'],
        ['Inspecciones lentas y costosas','Verificar activos dispersos y regiones inaccesibles exige tiempo y recursos.','Mayor costo operativo y retrasos.','Observación remota para priorizar inspecciones.','mapa-inspecoes'],
        ['Incertidumbre sobre provisiones y capital','Los modelos pueden depender de información incompleta tras el desastre.','Dificultad para estimar pérdidas, provisiones y capital.','Evidencias de extensión y profundidad para complementar modelos y pruebas de estrés.','mapa-capital'],
        ['Verificación de riesgos climáticos y ESG','Los informes requieren datos trazables sobre exposición e impactos.','Dificultad para fundamentar evaluaciones ante inversores, auditores y reguladores.','Registros territoriales y datos observados para informes y auditorías.','mapa-esg']
      ]],
      phases: ['Actuamos en todas las fases del evento','La inteligencia territorial aporta valor antes, durante y después del desastre.',[
        ['Antes de la inundación','Prevención y planificación',['Historial de inundaciones','Exposición de inmuebles y empresas','Apoyo a la concesión de crédito','Alertas predictivas según cobertura contratada'],'antes'],
        ['Durante la inundación','Monitoreo y respuesta',['Identificación de inmuebles afectados','Extensión observada y profundidad estimada','Exposición financiera de la cartera','Evolución del evento'],'durante'],
        ['Después de la inundación','Evaluación y recuperación',['Evidencias del impacto territorial','Apoyo a la revaluación de garantías','Priorización de inspecciones y renegociaciones','Calibración de modelos de riesgo'],'depois']
      ]],
      products: ['Qué puede contratar su institución','Productos y servicios configurados según la cartera, región y cobertura disponible.',[
        ['Análisis de riesgo territorial','Apoye la evaluación de inmuebles y empresas antes de conceder crédito.','Mapas e información de exposición territorial.'],
        ['Monitoreo de garantías','Siga los activos vinculados a las financiaciones.','Localización de activos y registros de observaciones disponibles.'],
        ['Predicción de inundaciones','Anticipe posibles impactos para preparar la respuesta.','Alertas y áreas de inundación potencial cuando estén disponibles.'],
        ['Monitoreo de eventos','Siga las inundaciones mientras ocurren.','Mapas de extensión y actualizaciones según el plan contratado.'],
        ['Evaluación de impactos','Identifique activos afectados y su severidad estimada.','Lista de activos, mapas y profundidad estimada según disponibilidad.'],
        ['Inteligencia histórica','Complemente modelos de riesgo con eventos anteriores.','Archivo y datos históricos disponibles para el área.'],
        ['Informes de impacto','Fundamente decisiones operativas y financieras.','Informes, mapas y evidencias que apoyan el análisis de exposición.'],
        ['Integración por API','Incorpore inteligencia territorial a los sistemas existentes.','Datos estructurados e integración definida en el proyecto.']
      ],'Frecuencia, resolución, plazos, cobertura y formatos dependen del producto, región, evento y contrato. Las decisiones crediticias, provisiones y revaluación corresponden a la institución.'],
      flow: ['Cómo funciona en la práctica','De la cartera de la institución a la información para decidir.',[
        ['El cliente aporta activos','La institución envía direcciones o coordenadas de los inmuebles, empresas y garantías que desea seguir.','mapa-ativos'],
        ['Observamos toda la región','Combinamos datos históricos y radar satelital para monitorear la región, según la cobertura disponible.','mapa-monitoramento'],
        ['Mapeamos bienes afectados','Cruzamos zonas inundadas con los activos de la cartera para identificar inmuebles y empresas afectados.','mapa-garantias'],
        ['Entregamos los resultados','Entregamos mapas, datos e informes de impacto para apoyar decisiones, con integración opcional por API.','mapa-carteira']
      ]],
      audiences: ['Soluciones para diferentes instituciones financieras','La inteligencia territorial apoya decisiones diferentes en cada segmento.',[
        ['Bancos','Carteras de crédito, garantías y capacidad de pago.'],['Cooperativas de crédito','Operaciones financieras, productores y asociados.'],['Fondos de inversión','Exposición territorial de activos y empresas.'],['FIDCs','Exposición geográfica de deudores y cuentas por cobrar vinculados a activos identificables.'],['Fondos inmobiliarios','Inmuebles, continuidad e ingresos.'],['Financieras','Activos financiados y riesgo crediticio.'],['Gestoras de patrimonio','Exposición territorial de activos identificables.'],['Titulizadoras','Exposición de activos subyacentes a las operaciones.']
      ]],
      diff: ['Por qué el radar satelital marca la diferencia','Métodos convencionales','Inteligencia territorial de LOVAC',[
        ['Inspección presencial de cada inmueble','Evaluación remota para priorizar inspecciones.'],['Muestreo de activos','Cruce de activos a escala según los datos disponibles.'],['Visibilidad limitada en imágenes ópticas','Radar de día o noche, incluso bajo nubes y humo.'],['Información declarada','Evidencias territoriales independientes.'],['Evaluaciones puntuales','Observaciones recurrentes según cobertura.'],['Modelos basados en proyecciones','Complemento con eventos observados.'],['Análisis regionales','Evaluación por ubicación según precisión de los datos.']
      ],'Potencial de reducir costos de inspección, agilizar la evaluación de activos y mejorar la estimación de exposición. El resultado económico depende de la cartera y las acciones de la institución.'],
      detail: ['Aplicaciones para crédito, capital y riesgo climático','De la proyección de riesgos a la comprobación de impactos','Observación de garantías aun bajo nubes y humo','Identifique garantías y prestatarios afectados','Vea cómo funciona la observación territorial','Tecnología y experiencia internacional','LOVAC conecta al mercado brasileño con la tecnología de radar satelital de ICEYE. Su actuación internacional abarca sectores financieros, espaciales, de defensa y gubernamentales, incluidas relaciones con NASA, OTAN y el Ejército de Estados Unidos. Estas referencias no representan clientes bancarios de LOVAC.','Conozca la tecnología SAR','Clientes, socios y relaciones institucionales','Casos y aplicaciones reales']
    }
  };
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const im = (key,alt,label) => '<figure class="lv-bank-image"><img loading="lazy" decoding="async" src="'+images[key]+'" alt="'+escape(alt)+'" width="1400" height="788">'+((key.startsWith('mapa-') || ['exposicao','risco','sar','garantias'].includes(key))?'<figcaption>'+escape(label)+'</figcaption>':'')+'</figure>';
  const section = (id,heading,lead,body,light=false) => '<section id="'+id+'" class="lv-bank '+(light?'lv-bank-light':'')+'"><div class="wrap"><h2>'+escape(heading)+'</h2>'+(lead?'<p class="lv-bank-lead">'+escape(lead)+'</p>':'')+body+'</div></section>';
  const text = s=>escape(s);
  const title = s=>'<h3>'+text(s)+'</h3>';
  const line = (label,s)=>'<p><b>'+text(label)+'</b> '+text(s)+'</p>';
  const cta = d=>'<a href="/#contact" class="lv-bank-action">'+text(d.labels[5])+' <span aria-hidden="true">↗</span></a>';
  function markup(d) {
    const i=d.impact, c=d.challenges, p=d.phases, pr=d.products, f=d.flow, a=d.audiences, x=d.diff;
    return section('impacto-financeiro',i[0],'','<div class="lv-bank-impact">'+im('impacto',i[0],d.labels[4])+'<div class="lv-bank-metrics">'+[1,3,5].map(k=>'<div><strong>'+text(i[k])+'</strong><p>'+text(i[k+1])+'</p></div>').join('')+'</div></div><p class="lv-bank-note">'+text(i[7])+' <a href="'+source+'" target="_blank" rel="noopener noreferrer">'+text(i[8])+' ↗</a></p>',true)
      +section('desafios',c[0],c[1],'<div class="lv-bank-challenges">'+c[2].map((v,j)=>'<article>'+im(v[4],v[0],d.labels[4])+'<div>'+title(v[0])+line(d.labels[0],v[1])+line(d.labels[1],v[2])+'<div class="lv-bank-solution">'+line(d.labels[2],v[3])+'</div></div></article>').join('')+'</div>')
      +section('fases',p[0],p[1],'<div class="lv-bank-three">'+p[2].map(v=>'<article>'+im(v[3],v[0],d.labels[4])+'<div>'+title(v[0])+'<strong>'+text(v[1])+'</strong><ul>'+v[2].map(z=>'<li>'+text(z)+'</li>').join('')+'</ul></div></article>').join('')+'</div>',true)
      +section('produtos',pr[0],pr[1],'<div class="lv-bank-product">'+pr[2].map(v=>'<article>'+title(v[0])+'<p>'+text(v[1])+'</p><div>'+line(d.labels[3],v[2])+'</div></article>').join('')+'</div><p class="lv-bank-note">'+text(pr[3])+'</p>'+cta(d))
      +section('funcionamento',f[0],f[1],'<div class="lv-bank-flow">'+f[2].map((v,j)=>'<article>'+im(v[2],v[0],d.labels[4])+'<div><span class="lv-bank-step">'+(j+1)+'</span>'+title(v[0])+'<p>'+text(v[1])+'</p></div></article>').join('')+'</div>',true)
      +section('instituicoes',a[0],a[1],'<div class="lv-bank-audiences">'+a[2].map(v=>'<article>'+title(v[0])+'<p>'+text(v[1])+'</p></article>').join('')+'</div>')
      +section('diferenciais',x[0],'','<div class="lv-bank-compare"><table><thead><tr><th scope="col">'+text(x[1])+'</th><th scope="col">'+text(x[2])+'</th></tr></thead><tbody>'+x[3].map(v=>'<tr><td>'+text(v[0])+'</td><td>'+text(v[1])+'</td></tr>').join('')+'</tbody></table></div><p class="lv-bank-benefit">'+text(x[4])+'</p>',true);
  }
  const seen = new WeakSet();
  function enhance() {
    const hero=document.querySelector('main .cu-hero');
    if(!hero || seen.has(hero)) return;
    const parent=hero.parentElement, sections=Array.from(parent.children).filter(e=>e.tagName==='SECTION');
    const uses=sections.find(e=>e.querySelector('.cu-uses'));
    if(!uses) return;
    const es=document.documentElement.lang==='es'||(function(){try{return localStorage.getItem('lovac.site.lang')==='es';}catch(e){return false;}})();
    const d=data[es?'es':'pt'];
    seen.add(hero);
    const head=hero.querySelector('h1'), desc=hero.querySelector('.wrap > p');
    if(head) head.textContent=d.title;
    if(desc) desc.textContent=d.lead;
    uses.insertAdjacentHTML('beforebegin',markup(d));
    const existingHeading=uses.querySelector('h2');if(existingHeading)existingHeading.textContent=d.detail[0];
    const film=sections.find(e=>e.classList.contains('cu-film'));if(film){const h=film.querySelector('h2');if(h)h.textContent=d.detail[4];}
    const tw=sections.find(e=>e.querySelector('.cu-two figure.cu-fig')&&e.querySelector('.cu-two h2'));
    if(tw){const pic=tw.querySelector('figure.cu-fig');if(pic){pic.innerHTML='<img class="cu-ph" loading="lazy" decoding="async" src="'+images.risco+'" alt="'+text(d.detail[1])+'" width="1400" height="788"><figcaption class="cu-cap">'+text(d.labels[4])+'</figcaption>';}}
    const pair=sections.find(e=>{const two=e.querySelector('.cu-two');return two&&two.querySelectorAll('h2').length===2;});
    if(pair){const cols=pair.querySelector('.cu-two').children;Array.from(cols).slice(0,2).forEach((el,j)=>el.insertAdjacentHTML('afterbegin',im(j?'garantias':'sar',d.detail[j?3:2],d.labels[4])));pair.classList.add('lv-bank-paired');}
    const stats=sections.find(e=>e.querySelector('.cu-stats'));
    if(stats)stats.insertAdjacentHTML('afterend',section('autoridade-tecnologica',d.detail[5],d.detail[6],'<div class="lv-bank-link-row"><a href="/tecnologia/sar/">'+text(d.detail[7])+' ↗</a><a href="/clientes-parceiros/">'+text(d.detail[8])+' ↗</a>'+authority.map((url,j)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+['NASA','OTAN',es?'Ejército de EE. UU.':'Exército americano'][j]+' ↗</a>').join('')+'</div>',true));
    const projects=sections.find(e=>e.classList.contains('lv-proj-rel'));if(projects){const h=projects.querySelector('h2');if(h)h.textContent=d.detail[9];}
  }
  const observer=new MutationObserver(enhance);
  function init(){const app=document.getElementById('app');if(!app)return;observer.observe(app,{childList:true,subtree:true});enhance();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
