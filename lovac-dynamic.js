/* lovac-dynamic.js — deixa o site mais dinâmico sem tocar no CSS minificado do build.
   Scroll-reveal em cascata nas seções + leve elevação no hover dos cards.
   Progressive enhancement: se o JS não rodar (ou prefers-reduced-motion), tudo
   aparece normal, sem nada escondido. Injetado no index.html como /lovac-dynamic.js. */
(function () {
  var reduce =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var style = document.createElement("style");
  style.textContent = [
    "html.lovac-dyn .lovac-rv{opacity:0;transform:translateY(22px);",
    "transition:opacity .7s cubic-bezier(.16,.84,.44,1) var(--rvd,0s),",
    "transform .7s cubic-bezier(.16,.84,.44,1) var(--rvd,0s)}",
    "html.lovac-dyn .lovac-rv.is-in{opacity:1;transform:none}",
    /* elevação sutil no hover (dinâmico e barato) */
    "html.lovac-dyn .impact-card,html.lovac-dyn .flood-case,",
    "html.lovac-dyn .technical-grid article,html.lovac-dyn .advantage-grid article{",
    "transition:transform .35s cubic-bezier(.16,.84,.44,1)}",
    "html.lovac-dyn .impact-card:hover,html.lovac-dyn .flood-case:hover{transform:translateY(-6px)}",
    "@media (prefers-reduced-motion:reduce){html.lovac-dyn .lovac-rv{",
    "opacity:1!important;transform:none!important;transition:none!important}}",
  ].join("");
  document.head.appendChild(style);
  document.documentElement.classList.add("lovac-dyn");

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  // Limpeza: o build (React client-render) deixa um nó de texto solto ("\n\n")
  // como filho direto de <main>, entre seções. Esvaziamos (nodeValue="") em vez
  // de remover, para não brigar com a reconciliação do React, e observamos <main>
  // caso ele reinsira. Roda após o render (não é animação).
  function scrubStray(main) {
    Array.prototype.slice.call(main.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        var v = node.nodeValue || "";
        if (v !== "" && v.replace(/\\n/g, "").trim() === "") node.nodeValue = "";
      }
    });
  }
  function startScrub() {
    var main = document.querySelector("main");
    if (!main || main.childElementCount < 2) {
      requestAnimationFrame(startScrub); // ainda não renderizou
      return;
    }
    scrubStray(main);
    try {
      new MutationObserver(function () {
        scrubStray(main);
      }).observe(main, { childList: true });
    } catch (e) {}
  }

  ready(function () {
    startScrub();
    // sem IO ou com movimento reduzido: não esconde nada, mantém o conteúdo visível.
    if (reduce || !("IntersectionObserver" in window)) return;

    var sections = Array.prototype.slice.call(document.querySelectorAll("main > section"));
    var targets = [];

    sections.forEach(function (sec, si) {
      if (si === 0) return; // pula o hero (acima da dobra)
      var kids = sec.querySelectorAll(
        ".impact-card,.flood-case,.advantage-grid article,.technical-grid article," +
          ".story-item,.sector-panel,.platform-frame,.sar-motion,.cases-heading," +
          ".solutions-heading,.impact-heading,.technical-heading,.intro-layout," +
          ".platform-showcase-copy,.story-visual,.contact-mark,.section-tag"
      );
      var group = kids.length ? Array.prototype.slice.call(kids) : [sec];
      group.forEach(function (el, ei) {
        el.classList.add("lovac-rv");
        el.style.setProperty("--rvd", Math.min(ei * 0.06, 0.42) + "s");
        targets.push(el);
      });
    });

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    targets.forEach(function (t) {
      io.observe(t);
    });
  });
})();
