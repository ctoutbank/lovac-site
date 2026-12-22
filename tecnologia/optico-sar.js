/* Tecnologia > capítulo 01: "Satélite óptico e satélite de radar (SAR): qual a diferença?" (PT e ES).
   Entra logo depois do título do capítulo (#sar), sem depender da versão do site.js.
   Imagens do mesmo quadro geradas por docs/tools/optico-sar-par.py (Buenos Aires, 1920 px). */
(function () {
  "use strict";
  var es = false; try { es = localStorage.getItem("lovac.site.lang") === "es"; } catch (e) {}
  var L = function (pt, sp) { return es ? sp : pt; }, M = "/midia/tecnologia/sar/comparacao-ba-";
  var TWO = [
    [L("Satélite óptico", "Satélite óptico"), L("Fotografa com alta resolução, mas depende da luz do sol e do céu limpo. À noite ou sob nuvens, mesmo o melhor não mostra o solo.", "Fotografía con alta resolución, pero depende de la luz del sol y del cielo despejado. De noche o bajo nubes, ni el mejor muestra el suelo.")],
    [L("Satélite SAR (radar de abertura sintética)", "Satélite SAR (radar de apertura sintética)"), L("Não fotografa: envia ondas de radar e forma a imagem com o sinal que volta do solo. Funciona de dia, à noite e através das nuvens.", "No fotografía: envía ondas de radar y forma la imagen con la señal que vuelve del suelo. Funciona de día, de noche y a través de las nubes.")]];
  var DIF = [
    [L("Enxerga através das nuvens", "Ve a través de las nubes"), L("Mostra o solo durante a chuva, quando o satélite óptico só registra nuvens.", "Muestra el suelo durante la lluvia, cuando el satélite óptico solo ve nubes."), '<path d="M7 17h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 10.1 3.5 3.5 0 0 0 7 17Z"/><path d="M12 13v8m-3-3 3 3 3-3"/>'],
    [L("Funciona de dia e de noite", "Funciona de día y de noche"), L("O radar emite o próprio sinal. Não precisa de sol para formar a imagem.", "El radar emite su propia señal. No necesita del sol para formar la imagen."), '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z"/>'],
    [L("Compara datas diferentes", "Compara fechas diferentes"), L("Volta à mesma área e aponta o que mudou desde a última imagem que foi feita.", "Vuelve a la misma área y señala lo que cambió desde la última imagen hecha."), '<rect x="3" y="7" width="11" height="11" rx="1.5"/><path d="M10 7V4.5A1.5 1.5 0 0 1 11.5 3h8A1.5 1.5 0 0 1 21 4.5v8a1.5 1.5 0 0 1-1.5 1.5H14"/>'],
    [L("Cobre áreas muito grandes", "Cubre áreas muy extensas"), L("Observa uma região inteira de uma vez, sem depender de acesso por estrada.", "Observa una región entera de una sola vez, sin depender de accesos por tierra."), '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>']];
  var CSS = ".os{background:#04050b;color:#fff;padding:10px 0 76px;scroll-margin-top:130px}.os *{box-sizing:border-box}.os h3{margin:0 0 26px;max-width:24ch;font-size:clamp(28px,3.4vw,46px);font-weight:400;line-height:1.15;letter-spacing:-.02em}" +
    ".os-v{--x:50%;position:relative;height:min(56.25vw,82svh);overflow:hidden;background:#0b1220;touch-action:pan-y;cursor:ew-resize}.os-v img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;user-select:none}.os-v .r{clip-path:inset(0 0 0 var(--x))}" +
    ".os-l{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(4,12,22,.35);pointer-events:none}.os-l:after{content:'';position:absolute;top:50%;left:50%;width:52px;height:52px;margin:-26px;border-radius:50%;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2307121e' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m8 7-5 5 5 5M16 7l5 5-5 5'/%3E%3C/svg%3E\") center/26px no-repeat;box-shadow:0 4px 18px rgba(0,0,0,.4)}" +
    ".os-v input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.os-v input:focus-visible~.os-l:after{outline:3px solid #8edcff;outline-offset:3px}.os-t{position:absolute;bottom:24px;padding:10px 15px;border-radius:3px;background:#07121e;color:#fff;font-size:17px;line-height:1.2;pointer-events:none}.os-t small{display:block;margin-top:3px;font-size:.8em;opacity:.85}.os-t.a{left:clamp(20px,4vw,64px)}.os-t.b{right:clamp(20px,4vw,64px);background:#8edcff;color:#07121e}" +
    ".os .os-src{margin:12px 0 0;font-size:13px;line-height:1.5;color:#93a5be}.os-two{display:grid;grid-template-columns:1fr 1fr;gap:28px 56px;margin-top:42px}.os-two b,.os-dif b{display:block;font-weight:500;color:#8edcff}.os-two b{font-size:21px;margin-bottom:8px}.os-two p,.os-dif p{margin:0;color:#d2daea;line-height:1.6}.os-two p{font-size:17px}" +
    ".os-dif{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin-top:44px;padding-top:36px;border-top:1px solid #24354c}.os-dif svg{display:block;width:28px;height:28px;margin-bottom:14px;fill:none;stroke:#8edcff;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.os-dif b{font-size:18px;color:#fff;margin-bottom:8px}.os-dif p{font-size:15.5px}" +
    "@media(max-width:900px){.os-dif{grid-template-columns:1fr 1fr}}@media(max-width:640px){.os{padding-bottom:52px}.os-v{height:min(118vw,70svh)}.os-two,.os-dif{grid-template-columns:1fr;gap:24px}.os-t{font-size:13.5px;bottom:14px;padding:8px 11px}.os-t.a{left:12px}.os-t.b{right:12px}.os-l:after{width:44px;height:44px;margin:-22px}}";
  var HTML = "<style>" + CSS + '</style><div class="wrap"><h3>' + L("Satélite óptico e satélite de radar (SAR): qual a diferença?", "Satélite óptico y satélite de radar (SAR): ¿cuál es la diferencia?") + '</h3></div><div class="os-v">' +
    '<img src="' + M + 'optico.webp" width="1920" height="1080" loading="lazy" decoding="async" draggable="false" alt="' + L("Satélite óptico: em alta resolução, mas com nuvens que escondem o centro de Buenos Aires", "Satélite óptico: en alta resolución, pero con nubes que ocultan el centro de Buenos Aires") + '"><img class="r" src="' + M + 'radar.webp" width="1920" height="1080" loading="lazy" decoding="async" draggable="false" alt="' + L("Satélite SAR: a mesma área de Buenos Aires inteira visível, de madrugada", "Satélite SAR: la misma área de Buenos Aires totalmente visible, de madrugada") + '">' +
    '<input type="range" min="0" max="100" step="0.5" value="50" aria-label="' + L("Comparar satélite óptico e satélite SAR", "Comparar satélite óptico y satélite SAR") + '"><div class="os-l"></div><span class="os-t a">' + L("Satélite óptico<small>De dia, com nuvens</small>", "Satélite óptico<small>De día, con nubes</small>") + '</span><span class="os-t b">' + L("Satélite SAR<small>Às 2h27 da madrugada</small>", "Satélite SAR<small>A las 2:27 de la madrugada</small>") + "</span></div>" +
    '<div class="wrap"><p class="os-src">' + L("Arraste para comparar. Centro de Buenos Aires, Argentina. Óptico: CBERS-4A/INPE, resolução de 2 m, 19/09/2022, CC BY-SA 3.0. Radar: ICEYE Open Data, 16/05/2024, 2h27 (hora local), CC BY 4.0.", "Arrastre para comparar. Centro de Buenos Aires, Argentina. Óptico: CBERS-4A/INPE, resolución de 2 m, 19/09/2022, CC BY-SA 3.0. Radar: ICEYE Open Data, 16/05/2024, 2:27 (hora local), CC BY 4.0.") + '</p><div class="os-two">' +
    TWO.map(function (x) { return "<div><b>" + x[0] + "</b><p>" + x[1] + "</p></div>"; }).join("") + '</div><div class="os-dif">' + DIF.map(function (x) { return '<div><svg viewBox="0 0 24 24" aria-hidden="true">' + x[2] + "</svg><b>" + x[0] + "</b><p>" + x[1] + "</p></div>"; }).join("") + "</div></div>";
  function put() {
    var c = document.getElementById("sar"); if (!c || document.getElementById("optico-e-sar")) return;
    var s = document.createElement("section"); s.className = "os"; s.id = "optico-e-sar"; s.innerHTML = HTML; c.insertAdjacentElement("afterend", s);
    var v = s.querySelector(".os-v"), r = s.querySelector("input"), a = s.querySelector(".os-t.a"), b = s.querySelector(".os-t.b"), touched = false;
    var set = function (x) { r.value = x; v.style.setProperty("--x", x + "%"); a.style.opacity = x < 16 ? 0 : 1; b.style.opacity = x > 84 ? 0 : 1; };
    r.addEventListener("input", function () { touched = true; set(+r.value); });
    r.addEventListener("pointerdown", function () { touched = true; });
    /* a divisória corre sozinha uma vez, quando a imagem aparece, para mostrar que dá para arrastar */
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    set(88);
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return; io.disconnect(); var t0 = 0;
      requestAnimationFrame(function step(t) {
        if (touched) return; t0 = t0 || t; var k = Math.min(1, (t - t0 - 500) / 4200); if (k < 0) k = 0;
        set(k < .62 ? 88 - 73 * (1 - Math.cos(Math.PI * k / .62)) / 2 : 15 + 35 * (1 - Math.cos(Math.PI * (k - .62) / .38)) / 2);
        if (k < 1) requestAnimationFrame(step);
      });
    }, { threshold: .45 });
    io.observe(v);
  }
  put();
  new MutationObserver(put).observe(document.getElementById("app") || document.body, { childList: true });
})();
