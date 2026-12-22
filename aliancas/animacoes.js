/* Alianças: imagens reais de satélite em três momentos, com movimento leve por cima (PT e ES).
   Imagens: /midia/aliancas/<slug>/satelite-<1..3>.webp, geradas por docs/tools/aliancas-satelite.py.
   Marcações (em % da imagem): ["box",x,y,larg,alt,rótulo?,cor?] · ["dot",x,y,rótulo] · ["pin",x,y] · ["chip",rótulo] · ["scan"]
   ["focus",x,y,larg,alt,rótulo,cor] escurece o resto da imagem · ["arrow",caminho SVG em 160×90] seta que corre · ["tag",x,y,rótulo] · ["legend",raso,fundo]
   zoom: 1 aproxima a imagem 1 até a área marcada e revela a imagem 2 no mesmo lugar */
(function () {
  "use strict";
  var SECS = 7, es = false, seq = 0;
  var L = function (a) { return typeof a === "string" ? a : a[es ? 1 : 0]; };
  var esc = function (x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var ROT = ["Porto de Roterdã, Países Baixos", "Puerto de Róterdam, Países Bajos"], PL = ["Região de Lewin Brzeski, Polônia", "Región de Lewin Brzeski, Polonia"], ORO = ["Barragem de Oroville, Califórnia, EUA", "Presa de Oroville, California, EE. UU."], ASH = ["Asheville, EUA, após o furacão Helene", "Asheville, EE. UU., tras el huracán Helene"], URB = ["Área urbana densa", "Área urbana densa"];
  var FLO = ["Área de floresta com desmatamento", "Área de bosque con deforestación"], NAR = ["Austrália, ciclone tropical Narelle", "Australia, ciclón tropical Narelle"];
  var R = "Radar", M = ["Mapa de enchente", "Mapa de inundación"];

  /* passo: [explicação PT, ES, tipo da imagem, lugar, marcações] · wipe: 1 revela a imagem da esquerda para a direita */
  var ST = {
    "inteligencia-esg": { q: ["Como enxergar todos os ativos da empresa de uma vez?", "¿Cómo ver todos los activos de la empresa a la vez?"], s: [
      ["O primeiro passo é marcar na imagem os ativos que importam: tanques, píeres e navios.", "El primer paso es marcar en la imagen los activos que importan: tanques, muelles y barcos.", R, ROT, [["box", 41, 50, 28, 42, ["Tanques", "Tanques"]], ["box", 70, 14, 21, 18, ["Píeres", "Muelles"]]]],
      ["O radar passa de novo, de dia ou de noite, e registra a situação atual de cada ativo.", "El radar pasa de nuevo, de día o de noche, y registra la situación actual de cada activo.", R, ROT, [["scan"], ["box", 51, 7, 10, 11], ["box", 63, 8, 10, 11], ["box", 10, 56, 9, 11]]],
      ["De perto, a equipe vê cada detalhe e decide qual local deve receber atenção primeiro.", "De cerca, el equipo ve cada detalle y decide qué lugar debe recibir atención primero.", R, ROT, [["box", 59, 29, 27, 23, ["Navio atracado", "Barco atracado"], "y"]]]] },
    "certificacao-esg": { q: ["Como provar que uma área continua preservada?", "¿Cómo probar que un área sigue conservada?"], wipe: 1, s: [
      ["A primeira imagem registra como a área estava. Ela é a linha de base do projeto.", "La primera imagen registra cómo estaba el área. Es la línea de base del proyecto.", R, FLO, [["chip", ["Antes", "Antes"]]]],
      ["A nova passagem é comparada com a primeira. Os contornos mostram o que mudou.", "La nueva pasada se compara con la primera. Los contornos muestran lo que cambió.", R, FLO, [["scan"], ["chip", ["Depois", "Después"]]]],
      ["De perto, cada contorno vira um ponto de vistoria, com imagem para o auditor.", "De cerca, cada contorno es un punto de inspección, con imagen para el auditor.", R, FLO, [["dot", 36, 51, "1"], ["dot", 41, 66, "2"], ["dot", 56, 60, "3"]]]] },
    "mercados-internacionais": { q: ["Como mostrar ao comprador de onde vem o produto?", "¿Cómo mostrar al comprador de dónde viene el producto?"], s: [
      ["O comprador quer saber a origem. O radar separa a mata em pé das áreas abertas.", "El comprador quiere saber el origen. El radar separa el bosque de las áreas abiertas.", R, ["Floresta e áreas abertas", "Bosque y áreas abiertas"], [["box", 82, 3, 15, 48, ["Área aberta", "Área abierta"], "y"], ["dot", 40, 38, ["Mata", "Bosque"]]]],
      ["Uma linha reta na mata indica abertura. O lote ligado a essa área fica em análise.", "Una línea recta en el bosque indica apertura. El lote de esa área queda en análisis.", R, ["Kalimantan do Norte, Indonésia", "Kalimantan del Norte, Indonesia"], [["scan"], ["box", 28, 55, 17, 23, ["Em análise", "En análisis"], "y"]]],
      ["Com a origem conferida, o lote segue ao porto com os documentos que comprovam isso.", "Con el origen revisado, el lote va al puerto con los documentos que lo comprueban.", R, ROT, [["box", 27, 43, 26, 23, ["Navios no porto", "Barcos en puerto"], "g"]]]] },
    "investimentos": { q: ["Como acompanhar uma obra do início ao resultado?", "¿Cómo seguir una obra desde el inicio hasta el resultado?"], s: [
      ["A imagem mostra a obra e o entorno: a barragem, o reservatório e as encostas.", "La imagen muestra la obra y su entorno: la presa, el embalse y las laderas.", R, ORO, [["dot", 44, 45, ["Barragem", "Presa"]], ["dot", 54, 68, ["Reservatório", "Embalse"]], ["dot", 77, 44, ["Encosta", "Ladera"]]]],
      ["Com essa base, a equipe define pontos a acompanhar, prazos e metas da obra.", "Con esa base, el equipo define puntos de control, plazos y metas de la obra.", R, ORO, [["dot", 31, 66, "1"], ["dot", 43, 51, "2"], ["dot", 54, 36, "3"]]],
      ["Novas passagens são comparadas com a primeira e mostram se algo se moveu.", "Las nuevas pasadas se comparan con la primera y muestran si algo se movió.", R, ORO, [["scan"], ["pin", 34, 77], ["pin", 49, 60], ["pin", 63, 44]]]] },
    "credito-seguros": { q: ["Como o mapa da água orienta o banco e a seguradora?", "¿Cómo el mapa del agua orienta al banco y a la aseguradora?"], s: [
      ["O mapa junta rio, ruas e construções. O azul mostra até onde a água chegou.", "El mapa une río, calles y edificios. El azul muestra hasta dónde llegó el agua.", M, ASH, [["scan"], ["dot", 25, 84, ["Água", "Agua"]]]],
      ["As construções atingidas ganham cor: do amarelo ao vermelho, conforme a água.", "Los edificios afectados toman color: del amarillo al rojo, según el agua.", M, ASH, [["box", 60, 32, 24, 28, ["Mais atingidas", "Más afectados"], "r"]]],
      ["O banco e a seguradora cruzam o mapa com a carteira e ordenam as vistorias.", "El banco y la aseguradora cruzan el mapa con la cartera y ordenan las visitas.", M, ASH, [["dot", 57, 21, "1"], ["dot", 42, 50, "2"], ["dot", 60, 41, "3"]]]] },
    "resiliencia-climatica": { q: ["O que o satélite mostra antes, durante e depois da enchente?", "¿Qué muestra el satélite antes, durante y después de la inundación?"], zoom: 1, s: [
      ["A previsão marca em azul a área em risco. As setas mostram o caminho da água.", "El pronóstico marca en azul el área en riesgo. Las flechas muestran el camino.", ["Previsão de enchente", "Pronóstico de inundación"], PL, [["chip", ["Antes: previsão", "Antes: pronóstico"]], ["arrow", "M136 76C122 62 112 52 100 46C86 39 72 33 60 28C55 26 51 23 48 20"], ["focus", 14.7, 34.4, 52.3, 52.3, ["Área em risco", "Área en riesgo"], "y"], ["dot", 42.2, 75, ["Lewin Brzeski", "Lewin Brzeski"]]]],
      ["O radar vê através das nuvens e mostra, no mesmo lugar, onde a água chegou.", "El radar ve a través de las nubes y muestra, en el mismo lugar, el agua real.", ["Água observada por radar", "Agua observada por radar"], PL, [["chip", ["Durante: água real", "Durante: agua real"]], ["scan"], ["arrow", "M19 84C40 74 62 72 82 68C102 63 108 52 110 38L107 25"], ["arrow", "M154 51C142 44 136 36 126 31C114 24 102 15 84 8"], ["tag", 38, 48, ["Sentido da água", "Sentido del agua"]], ["dot", 52.7, 74, ["Lewin Brzeski", "Lewin Brzeski"]]]],
      ["Quanto mais escuro, mais funda a água. O socorro e a limpeza começam por ali.", "Cuanto más oscuro, más honda el agua. El socorro y la limpieza empiezan allí.", ["Profundidade da água", "Profundidad del agua"], PL, [["chip", ["Depois: profundidade", "Después: profundidad"]], ["focus", 40, 62, 23, 34, ["1. Mais funda", "1. Más honda"], "r"], ["dot", 67, 82, ["2. Mais rasa", "2. Más baja"], "g"], ["legend", ["Rasa", "Baja"], ["Funda", "Honda"]]]]] },
    "inteligencia-setorial": { q: ["O que o radar mostra para cada setor?", "¿Qué muestra el radar para cada sector?"], s: [
      ["Na energia, o radar localiza torres de transmissão e o terreno em volta delas.", "En energía, el radar localiza torres de transmisión y el terreno que las rodea.", R, ["Torre de transmissão", "Torre de transmisión"], [["box", 44, 40, 8, 27, ["Torre", "Torre"], "g"]]],
      ["Nos portos, mostra a ocupação dos pátios de contêineres e dos berços de atracação.", "En los puertos, muestra la ocupación de los patios de contenedores y de los muelles.", R, ROT, [["scan"], ["box", 46, 2, 24, 88, ["Contêineres", "Contenedores"]]]],
      ["Nas cidades, separa bairros, vias e áreas abertas para planejar serviços e obras.", "En las ciudades, separa barrios, vías y áreas abiertas para planificar servicios.", R, URB, [["box", 53, 4, 44, 50, ["Bairros", "Barrios"]], ["box", 57, 66, 24, 30, ["Área aberta", "Área abierta"], "g"]]]] },
    "observatorio-esg": { q: ["Como muitas imagens viram um indicador regional?", "¿Cómo muchas imágenes se vuelven un indicador regional?"], s: [
      ["O mapa reúne em uma só imagem a água observada em toda a região afetada.", "El mapa reúne en una sola imagen el agua observada en toda la región afectada.", M, NAR, [["scan"], ["box", 7, 27, 50, 50]]],
      ["De perto, o mesmo dado separa rio e área alagada e pode ser medido por local.", "De cerca, el mismo dato separa río y área inundada y se puede medir por lugar.", M, NAR, [["dot", 27, 56, ["Rio", "Río"]], ["dot", 60, 24, ["Área alagada", "Área inundada"]]]],
      ["Somados por ano, os eventos mostram onde as enchentes são mais frequentes.", "Sumados por año, los eventos muestran dónde las inundaciones son más frecuentes.", ["Eventos de enchente por ano", "Inundaciones por año"], ["Europa", "Europa"], [["box", 13, 30, 13, 24, ["Mais eventos", "Más eventos"], "y"]]]] },
    "associativismo": { q: ["Como pequenas empresas dividem um serviço de satélite?", "¿Cómo las pequeñas empresas comparten un servicio satelital?"], s: [
      ["Uma só imagem cobre milhares de endereços. Juntas, as empresas dividem esse custo.", "Una sola imagen cubre miles de direcciones. Juntas, las empresas comparten ese costo.", R, URB, [["scan"], ["box", 4, 7, 92, 84, ["Uma cobertura", "Una cobertura"]]]],
      ["Sobre a mesma imagem, cada empresa escolhe o nível de serviço de que precisa.", "Sobre la misma imagen, cada empresa elige el nivel de servicio que realmente necesita.", R, URB, [["box", 6, 14, 25, 34, ["Essencial", "Esencial"]], ["box", 38, 32, 27, 34, ["Empresarial", "Empresarial"], "y"], ["box", 74, 44, 21, 44, ["Corporativo", "Corporativo"], "g"]]],
      ["A entidade acompanha quem usa e quem renova, e novos endereços entram no mapa.", "La entidad sigue quién lo usa y quién renueva, y nuevas direcciones entran al mapa.", R, URB, [["pin", 14, 30], ["pin", 28, 62], ["pin", 41, 24], ["pin", 52, 72], ["pin", 63, 40], ["pin", 76, 62], ["pin", 87, 28], ["pin", 36, 46], ["pin", 70, 84]]]] },
    "internacionalizacao": { q: ["Como experiências no exterior abrem novos projetos?", "¿Cómo las experiencias en el exterior abren nuevos proyectos?"], s: [
      ["O radar já observa cidades no exterior, como Helsinque. Isso compõe o portfólio.", "El radar ya observa ciudades en el exterior, como Helsinki. Eso compone el portafolio.", R, ["Helsinque, Finlândia", "Helsinki, Finlandia"], [["scan"], ["chip", ["Finlândia", "Finlandia"]]]],
      ["Imagens como a de Yokohama dão base concreta a reuniões com outras instituições.", "Imágenes como la de Yokohama dan base concreta a reuniones con otras instituciones.", R, ["Tsurumi, Yokohama, Japão", "Tsurumi, Yokohama, Japón"], [["chip", ["Japão", "Japón"]]]],
      ["Cada projeto define o que medir. Aqui, o radar identificou mais de 190 navios.", "Cada proyecto define lo que debe medir. Aquí, el radar identificó más de 190 barcos.", R, ["Porto de Fujairah, Emirados Árabes Unidos", "Puerto de Fujairah, Emiratos Árabes Unidos"], [["box", 41, 36, 29, 29, ["190+ navios", "190+ barcos"], "y"]]]] }
  };

  var CSS = ".alm{margin-top:28px;border:1px solid #294764;border-radius:14px;overflow:hidden;background:#0b1728}.alm-top{padding:22px 26px 18px;border-bottom:1px solid #1e3852}.alm .alm-top h3{margin:0;font-size:22px;line-height:1.3}.alm-main{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}" +
    ".alm-scene{display:flex;flex-direction:column;background:#050d17}.alm-view{position:relative;flex:1;aspect-ratio:16/9;overflow:hidden;background:#050d17}.alm-lay{position:absolute;inset:0;opacity:0;transition:opacity 1.1s ease}.alm-zoom{position:absolute;top:50%;left:50%;height:100%;min-width:100%;aspect-ratio:16/9;transform:translate(-50%,-50%)}.alm .alm-zoom img{display:block;width:100%;height:100%;object-fit:cover;margin:0;border-radius:0}" +
    /* cada imagem cobre a anterior, para a passagem nunca escurecer */
    ".alm[data-step='1'] .l1,.alm[data-step='2'] .l1,.alm[data-step='2'] .l2,.alm[data-step='3'] .alm-lay{opacity:1}" +
    ".alm-run[data-step='1'] .l1 .alm-zoom,.alm-run[data-step='2'] .l2 .alm-zoom,.alm-run[data-step='3'] .l3 .alm-zoom{animation:alm-zoom 9s ease-out both}.alm-run.alm-wipe[data-step='2'] .l2{transition:none;animation:alm-wipe 3.4s .3s ease-in-out both}.alm-run.alm-wipe .alm-zoom{animation:none!important}" +
    ".alm-mk{position:absolute;opacity:0;transition:opacity .5s;pointer-events:none;--c:#8edcff}.alm-mk.y{--c:#ffcf6b}.alm-mk.g{--c:#6fe3a8}.alm-mk.r{--c:#ff7a5c}.alm[data-step='1'] .l1 .alm-mk,.alm[data-step='2'] .l2 .alm-mk,.alm[data-step='3'] .l3 .alm-mk{opacity:1;transition:opacity .9s calc(.9s + var(--i)*.35s)}" +
    ".alm-box{border:1.5px solid var(--c);border-radius:3px;box-shadow:0 0 0 1px rgba(4,12,22,.55),inset 0 0 0 1px rgba(4,12,22,.35)}.alm-mk span,.alm-chip{font-size:12.5px;line-height:1;font-weight:500;color:#07121e;background:var(--c);padding:5px 8px;border-radius:3px;white-space:nowrap}.alm-box span{position:absolute;left:-1.5px;top:-1.5px;border-radius:3px 0 3px 0}" +
    ".alm-pin{display:flex;transform:translateY(-50%)}.alm-dot{display:flex;align-items:center;gap:7px;transform:translateY(-50%)}.alm-dot:before,.alm-pin:before{content:'';flex:none;width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px rgba(4,12,22,.7);margin-left:-4.5px}.alm-num:before{display:none}.alm-num span{display:grid;place-items:center;width:24px;height:24px;padding:0;box-sizing:border-box;margin-left:-12px;border-radius:50%;box-shadow:0 0 0 2px rgba(4,12,22,.7)}.alm-run .alm-pin:before{animation:alm-pin 2.4s calc(var(--i)*.2s) ease-in-out infinite}" +
    ".alm-chip{left:14px;top:14px;font-size:13.5px;padding:7px 11px;z-index:2}.alm-scan{display:none;left:0;top:0;bottom:0;width:16%;opacity:1!important;background:linear-gradient(90deg,transparent,rgba(142,220,255,.2));border-right:1.5px solid rgba(190,236,255,.85);transform:translateX(-101%)}.alm-run .alm-scan{display:block}.alm-run[data-step='1'] .l1 .alm-scan,.alm-run[data-step='2'] .l2 .alm-scan,.alm-run[data-step='3'] .l3 .alm-scan{animation:alm-scan 3.4s .3s ease-in-out both}.alm-wipe .alm-scan{display:none!important}" +
    ".alm-cap{position:relative;min-height:18px;padding:10px 16px;border-top:1px solid #1e3852;font-size:12.5px;line-height:18px;color:#bbc8dc}.alm-cap span{display:none}.alm[data-step='1'] .c1,.alm[data-step='2'] .c2,.alm[data-step='3'] .c3{display:block}" +
    ".alm-steps{list-style:none;margin:0;padding:10px;display:flex;flex-direction:column;justify-content:center;gap:6px;border-left:1px solid #1e3852}.alm-steps li{margin:0}.alm-step{position:relative;display:grid;grid-template-columns:30px 1fr;gap:13px;width:100%;box-sizing:border-box;padding:14px 16px 17px;border:0;border-radius:10px;background:none;color:#a9bbd2;text-align:left;font:inherit;cursor:pointer;overflow:hidden;transition:background .3s,color .3s}.alm-step:hover{background:#10233a}.alm-step:focus-visible,.alm-play:focus-visible{outline:2px solid #b5d4ff;outline-offset:-2px}" +
    ".alm-step b{display:grid;place-items:center;width:30px;height:30px;box-sizing:border-box;border:1.5px solid #4d6b85;border-radius:50%;font-weight:500;font-size:14px}.alm-step strong{display:block;font-weight:500;font-size:16px;line-height:1.35;color:#d5e2f2}.alm-step em{display:block;margin-top:5px;font-style:normal;font-size:14.5px;line-height:1.5}.alm-step[aria-current=step]{background:#15304c;color:#e4eefb}.alm-step[aria-current=step] strong{color:#fff}.alm-step[aria-current=step] b{background:#8edcff;border-color:#8edcff;color:#07121e}.alm-step i{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#8edcff;transform:scaleX(0);transform-origin:0 50%}.alm-step[aria-current=step] i{transform:scaleX(var(--p,0))}" +
    ".alm-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 22px;padding:12px 26px;border-top:1px solid #1e3852;font-size:12.5px;color:#a9bbd2}.alm-play{min-width:104px;padding:9px 16px;border:1px solid #4d6b85;border-radius:999px;background:none;color:#e4eefb;font:inherit;font-size:13px;cursor:pointer}.alm-play:hover{background:#15304c}" +
    ".alm-focus{box-shadow:0 0 0 1px rgba(4,12,22,.55),0 0 0 2000px rgba(5,14,26,.42)}.alm-focus.r{box-shadow:0 0 0 1px rgba(4,12,22,.55),0 0 0 2000px rgba(5,14,26,.26)}.alm-svg{inset:0;--c:#0b4f9e}.alm-svg svg{display:block;width:100%;height:100%;overflow:visible}.alm-svg path{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.alm-svg .f{stroke:var(--c);stroke-width:1.3;stroke-dasharray:3.4 2.6}.alm-svg marker path{fill:var(--c);stroke:#fff;stroke-width:.9}.alm-run .alm-svg .f{animation:alm-flow 1s linear infinite}.alm-tag{transform:translate(-50%,-50%)}.alm-leg{left:14px;top:52px;z-index:2;display:flex;align-items:center;gap:8px;padding:7px 11px;border-radius:3px;background:#07121e;color:#e4eefb;font-size:12.5px;line-height:1}.alm-leg i{width:92px;height:9px;border-radius:2px;background:linear-gradient(90deg,#cfe6ef,#7fb6d0,#2f6f9f)}" +
    /* previsão -> água real: aproxima a imagem 1 até a área marcada e revela a 2 por cima, no mesmo lugar */
    ".alm-near[data-step='2'] .l1 .alm-zoom,.alm-near[data-step='3'] .l1 .alm-zoom{animation:none!important;transition:transform 1.5s ease-in-out;transform:translate(-50%,-50%) scale(1.912) translate(9.15%,-10.55%)}.alm-near .l2 .alm-zoom,.alm-near .l3 .alm-zoom{animation:none!important}.alm-run.alm-near[data-step='2'] .l2{transition:none;animation:alm-wipe 2.6s 1.5s ease-in-out both}.alm-run.alm-near[data-step='2'] .l2 .alm-scan{animation-delay:1.5s;animation-duration:2.6s}.alm-near[data-step='2'] .l2 .alm-mk:not(.alm-scan):not(.alm-chip){transition-delay:calc(3.3s + var(--i)*.25s)}" +
    "@keyframes alm-flow{to{stroke-dashoffset:-6}}@keyframes alm-zoom{from{transform:translate(-50%,-50%) scale(1)}to{transform:translate(-50%,-50%) scale(1.045)}}@keyframes alm-scan{to{transform:translateX(630%)}}@keyframes alm-wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@keyframes alm-pin{50%{box-shadow:0 0 0 2px rgba(4,12,22,.7),0 0 0 9px rgba(142,220,255,.28)}}" +
    "@media(max-width:850px){.alm-main{grid-template-columns:1fr}.alm-steps{border-left:0;border-top:1px solid #1e3852}.alm-top,.alm-foot{padding-left:18px;padding-right:18px}.alm .alm-top h3{font-size:20px}.alm-mk span{font-size:11px;padding:4px 6px}.alm-chip{font-size:12px;left:10px;top:10px}.alm-leg{left:10px;top:44px;font-size:11px;padding:6px 8px}.alm-leg i{width:60px}.alm-num span{padding:0;width:21px;height:21px;margin-left:-10px}}";

  function mark(m, i) {
    var st = "--i:" + i + ";", lab = function (x) { return x ? "<span>" + esc(L(x)) + "</span>" : ""; };
    if (m[0] === "box" || m[0] === "focus") return '<div class="alm-mk alm-box ' + (m[0] === "focus" ? "alm-focus " : "") + (m[6] || "") + '" style="' + st + "left:" + m[1] + "%;top:" + m[2] + "%;width:" + m[3] + "%;height:" + m[4] + '%">' + lab(m[5]) + "</div>";
    if (m[0] === "dot") return '<div class="alm-mk alm-dot' + (/^\d$/.test(m[3]) ? " alm-num y" : m[4] ? " " + m[4] : "") + '" style="' + st + "left:" + m[1] + "%;top:" + m[2] + '%">' + lab(m[3]) + "</div>";
    if (m[0] === "pin") return '<div class="alm-mk alm-pin" style="' + st + "left:" + m[1] + "%;top:" + m[2] + '%"></div>';
    if (m[0] === "arrow") { var id = "alm-a" + (++seq); return '<div class="alm-mk alm-svg" style="' + st + '"><svg viewBox="0 0 160 90" aria-hidden="true"><defs><marker id="' + id + '" viewBox="-1 -1 12 12" refX="5" refY="5" markerWidth="7.5" markerHeight="7.5" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10Z"/></marker></defs><path d="' + m[1] + '"/><path class="f" d="' + m[1] + '" marker-end="url(#' + id + ')"/></svg></div>'; }
    if (m[0] === "tag") return '<div class="alm-mk alm-tag" style="' + st + "left:" + m[1] + "%;top:" + m[2] + '%">' + lab(m[3]) + "</div>";
    return "";
  }
  function html(slug, titles, spanish) {
    var s = ST[slug]; if (!s) return "";
    es = !!spanish;
    var of = function (t, f) { return s.s.map(f).join(""); };
    return "<style>" + CSS + '</style><div class="alm' + (s.wipe ? " alm-wipe" : "") + (s.zoom ? " alm-near" : "") + '" data-step="1" data-motion="' + slug + '"><div class="alm-top"><h3>' + esc(L(s.q)) + '</h3></div><div class="alm-main"><div class="alm-scene"><div class="alm-view">' +
      of(0, function (x, i) {
        var chip = x[4].filter(function (m) { return m[0] === "chip"; })[0], scan = x[4].some(function (m) { return m[0] === "scan"; }), leg = x[4].filter(function (m) { return m[0] === "legend"; })[0];
        return '<div class="alm-lay l' + (i + 1) + '"><div class="alm-zoom"><img src="/midia/aliancas/' + slug + "/satelite-" + (i + 1) + '.webp?v=2" width="1400" height="788" alt="' + esc(L(x[2]) + ": " + L(x[3])) + '" loading="lazy" decoding="async">' + x[4].map(mark).join("") + "</div>" + (scan ? '<div class="alm-mk alm-scan"></div>' : "") + (leg ? '<div class="alm-mk alm-leg" style="--i:0"><b>' + esc(L(leg[1])) + "</b><i></i><b>" + esc(L(leg[2])) + "</b></div>" : "") + (chip ? '<div class="alm-mk alm-chip" style="--i:0">' + esc(L(chip[1])) + "</div>" : "") + "</div>";
      }) + '</div><div class="alm-cap">' + of(0, function (x, i) { return '<span class="c' + (i + 1) + '">' + esc(L(x[2]) + " · " + L(x[3]) + " · ICEYE") + "</span>"; }) + '</div></div><ol class="alm-steps">' +
      of(0, function (x, i) { return '<li><button type="button" class="alm-step" data-go="' + (i + 1) + '"' + (i ? "" : ' aria-current="step"') + "><b>" + (i + 1) + "</b><span><strong>" + esc(titles[i]) + "</strong><em>" + esc(L(x)) + "</em></span><i></i></button></li>"; }) +
      '</ol></div><div class="alm-foot"><span>' + L(["Imagens: ICEYE. Marcações ilustrativas.", "Imágenes: ICEYE. Marcas ilustrativas."]) + '</span><button type="button" class="alm-play" data-on="Pausar" data-off="' + L(["Reproduzir", "Reproducir"]) + '">' + L(["Reproduzir", "Reproducir"]) + "</button></div></div>";
  }
  window.LovacMotion = { html: html, stories: ST };

  /* ---------- reprodução: começa quando a imagem aparece; pausa fora da tela ---------- */
  if (typeof document === "undefined" || !document.addEventListener) return;
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(el, n) { el.setAttribute("data-step", n); el._t = 0; el.style.setProperty("--p", 0); [].forEach.call(el.querySelectorAll(".alm-step"), function (b) { if (+b.getAttribute("data-go") === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); }
  function play(el, on) { el._on = on; el.classList.toggle("alm-run", on); var b = el.querySelector(".alm-play"); b.textContent = b.getAttribute(on ? "data-on" : "data-off"); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".alm-step,.alm-play"); if (!b) return;
    var el = b.closest(".alm"); el._seen = true;
    if (b.classList.contains("alm-play")) play(el, !el._on);
    else { go(el, +b.getAttribute("data-go")); if (!calm) play(el, true); }
  });
  var last = Date.now();
  setInterval(function () {
    var now = Date.now(), dt = Math.min(.5, (now - last) / 1000); last = now;
    if (document.hidden) return;
    [].forEach.call(document.querySelectorAll(".alm"), function (el) {
      var r = el.querySelector(".alm-scene").getBoundingClientRect();
      if (!r.height || r.top > innerHeight * .8 || r.bottom < innerHeight * .15) return;
      if (!el._seen) { el._seen = true; if (!calm) play(el, true); }
      if (!el._on) return;
      el._t = (el._t || 0) + dt; el.style.setProperty("--p", Math.min(1, el._t / SECS).toFixed(3));
      if (el._t >= SECS) go(el, +el.getAttribute("data-step") % 3 + 1);
    });
  }, 100);
})();
