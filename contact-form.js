/* Formulário de contato do site LOVAC.
   Substitui o antigo mailto por um modal que envia para /api/contact.
   O e-mail de destino NUNCA aparece aqui — fica só no servidor. */
(function () {
  "use strict";

  var css =
    "#lovac-cf-ov{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(5,8,14,.72);backdrop-filter:blur(4px)}" +
    "#lovac-cf-ov.on{display:flex}" +
    "#lovac-cf{width:100%;max-width:460px;background:#0c1118;border:1px solid rgba(150,170,200,.18);border-radius:12px;padding:26px 26px 22px;box-shadow:0 30px 80px rgba(0,0,0,.5);font-family:Inter,system-ui,Arial,sans-serif}" +
    "#lovac-cf .cf-k{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#8a96a6}" +
    "#lovac-cf h3{margin:6px 0 6px;font-size:22px;line-height:1.15;font-weight:600;letter-spacing:-.01em;color:#fff}" +
    "#lovac-cf p.cf-sub{margin:0 0 18px;font-size:13px;line-height:1.55;color:#a3afc0}#lovac-cf p.cf-sub span{display:block}" +
    "#lovac-cf label{display:block;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase;color:#6f7c8d;margin:14px 0 6px}" +
    "#lovac-cf input,#lovac-cf textarea,#lovac-cf select{width:100%;box-sizing:border-box;background:rgba(255,255,255,.03);border:1px solid rgba(150,170,200,.18);border-radius:6px;padding:10px 12px;color:#eef2f7;font-size:13px;font-family:inherit;outline:none;transition:border-color .15s}" +
    "#lovac-cf input:focus,#lovac-cf textarea:focus{border-color:#d79a4e}" +
    "#lovac-cf select.cf-int{margin-top:12px;appearance:none;-webkit-appearance:none;cursor:pointer;background-image:linear-gradient(45deg,transparent 50%,#8a96a6 50%),linear-gradient(135deg,#8a96a6 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-size:5px 5px;background-repeat:no-repeat}#lovac-cf select.cf-int option{background:#0c1118;color:#eef2f7}" +
    "#lovac-cf textarea{min-height:84px;resize:vertical;margin-top:12px}" +
    "#lovac-cf .cf-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}" +
    "#lovac-cf .cf-row{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:22px}" +
    "#lovac-cf .cf-send{flex:1;padding:13px;background:#d79a4e;color:#0a1017;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;border:none;border-radius:6px;cursor:pointer;transition:filter .15s}" +
    "#lovac-cf .cf-send:hover{filter:brightness(1.08)}" +
    "#lovac-cf .cf-send:disabled{opacity:.6;cursor:default}" +
    "#lovac-cf .cf-send::before,#lovac-cf .cf-send::after{content:none!important}" +
    "#lovac-cf .cf-x{background:none;border:none;color:#8a96a6;font-size:20px;cursor:pointer;line-height:1;padding:0 4px}" +
    "#lovac-cf .cf-msg{margin-top:12px;font-size:12px;line-height:1.5;min-height:18px}" +
    "#lovac-cf .cf-msg.ok{color:#53c07a}#lovac-cf .cf-msg.err{color:#e5736b}" +
    "#lovac-cf-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}" +
    "#lovac-cf .cf-brand{display:flex;align-items:center;gap:14px;min-width:0}#lovac-cf .cf-icon{flex:0 0 auto;width:56px;height:56px;margin-left:-6px}@media(max-width:480px){#lovac-cf .cf-brand{gap:12px}#lovac-cf .cf-icon{width:48px;height:48px;margin-left:-4px}#lovac-cf h3{font-size:19px}}";

  var html =
    '<div id="lovac-cf" role="dialog" aria-modal="true" aria-label="Fale com a LOVAC">' +
    '<div id="lovac-cf-top"><div class="cf-brand"><img class="cf-icon" src="/icon.png" alt="" width="56" height="56"><div>' +
    '<div class="cf-k">Canal aberto</div><h3>Fale com a LOVAC</h3></div></div>' +
    '<button type="button" class="cf-x" aria-label="Fechar">&times;</button></div>' +
    '<p class="cf-sub"><span>Conte qual risco você precisa enxergar.</span><span>Retornamos pelo seu e-mail.</span></p>' +
    '<form id="lovac-cf-form" novalidate>' +
    '<input class="cf-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<div class="cf-fields"><div><input name="nome" type="text" required autocomplete="name" aria-label="Nome" placeholder="Nome completo"></div>' +
    '<div><input name="email" type="email" required autocomplete="email" aria-label="E-mail" placeholder="E-mail profissional"></div>' +
    '<div><input name="telefone" type="tel" autocomplete="tel" aria-label="Telefone" placeholder="Telefone com DDD"></div><div><input name="empresa" type="text" autocomplete="organization" aria-label="Empresa (opcional)" placeholder="Nome da empresa (opcional)"></div></div>' +
    '<textarea name="mensagem" required aria-label="Mensagem" placeholder="Conte-nos sobre seu projeto ou necessidade de monitoramento."></textarea>' +
    '<div class="cf-msg" aria-live="polite"></div>' +
    '<div class="cf-row"><button type="submit" class="cf-send">Enviar</button></div>' +
    "</form></div>";

  function init() {
    if (document.getElementById("lovac-cf-ov")) return;
    var style = document.createElement("style");
    style.textContent = css + "#lovac-cf-ov.cf-inline textarea{margin-top:12px}#lovac-cf input::placeholder,#lovac-cf textarea::placeholder{color:#a0adc1;opacity:1}#lovac-cf-ov.cf-inline .cf-row{margin-top:12px}#lovac-cf-ov.cf-inline .cf-msg:empty{display:none}" + "#lovac-cf .cf-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 16px}@media(max-width:480px){#lovac-cf .cf-fields{grid-template-columns:1fr}}" + "#lovac-cf-ov.cf-inline{position:relative;inset:auto;z-index:auto;display:block;padding:0;background:none;backdrop-filter:none;margin:0 auto;max-width:640px;text-align:left}#lovac-cf-ov.cf-inline #lovac-cf{max-width:none;width:100%;box-sizing:border-box;background:none;border:0;box-shadow:none;padding:0;font-family:inherit}#lovac-cf-ov.cf-inline #lovac-cf-top,#lovac-cf-ov.cf-inline .cf-sub{display:none}#lovac-cf-ov.cf-inline label{color:#b9c4dc;font-size:11px}#lovac-cf-ov.cf-inline input,#lovac-cf-ov.cf-inline textarea{background:rgba(8,12,24,.75);border-color:rgba(160,190,255,.3)}#lovac-cf-ov.cf-inline .cf-send{flex:0 1 auto;padding:14px 32px;background:#f2f5fb;color:#04050b;border-radius:999px}#lovac-cf-ov.cf-inline .cf-row{justify-content:center}";
    document.head.appendChild(style);

    var ov = document.createElement("div");
    ov.id = "lovac-cf-ov";
    ov.innerHTML = html;
    document.body.appendChild(ov);
    var inline = false;
    var home = null, modal = false;
    function mountInline() {
      if (modal || ov.classList.contains("on")) return;
      var section = document.querySelector("#contact .lv-contact-content");
      if (!section) return;
      var link = section.querySelector('a[href^="mailto:"]');
      if (link) { link.style.display = "none"; link.setAttribute("aria-hidden","true"); }
      if (ov.parentNode !== section) {
        section.insertBefore(ov, link || null);
        ov.classList.add("cf-inline");
        ov.querySelector("#lovac-cf").removeAttribute("role");
        ov.querySelector("#lovac-cf").removeAttribute("aria-modal");
        inline = true;
      }
    }
    mountInline();
    new MutationObserver(mountInline).observe(document.body,{childList:true,subtree:true});

    var form = ov.querySelector("#lovac-cf-form");
    var msg = ov.querySelector(".cf-msg");
    var sendBtn = ov.querySelector(".cf-send");

    // Formulário por setor: a página define window.LV_FORM = {setor, i:[...]} (pares [pt, en]); t e s não são mais usados.
    var top0 = ov.querySelector("#lovac-cf-top h3").textContent, sub0 = ov.querySelector(".cf-sub").innerHTML, k0 = ov.querySelector(".cf-k").textContent;
    function tx(a) {
      var pt = Array.isArray(a) ? a[0] : String(a || "");
      var es = false; try { es = localStorage.getItem("lovac.site.lang") === "es"; } catch (e) {}
      return es && window.LV_ES_DICT && window.LV_ES_DICT[pt] ? window.LV_ES_DICT[pt] : pt;
    }
    function applySector() {
      var F = window.LV_FORM, h = ov.querySelector("#lovac-cf-top h3"), sb = ov.querySelector(".cf-sub"), k = ov.querySelector(".cf-k");
      var sel = form.querySelector('[name="interesse"]');
      // Título e texto do modal são sempre os padrões, em todas as páginas (pedido do responsável em 16/12/2026):
      // LV_FORM só acrescenta a lista de interesses e o setor enviado com a mensagem.
      if (!F) { if (sel) sel.parentNode.removeChild(sel); return; }
      if (!sel && F.i && F.i.length) {
        sel = document.createElement("select"); sel.name = "interesse"; sel.className = "cf-int"; sel.setAttribute("aria-label", tx(["Interesse", "Interest"]));
        form.insertBefore(sel, form.querySelector("textarea"));
      }
      if (sel) sel.innerHTML = '<option value="">' + tx(["Qual é o seu interesse?", "What is your interest?"]) + "</option>" +
        F.i.map(function (o) { var t = tx(o); return '<option value="' + t.replace(/"/g, "&quot;") + '">' + t + "</option>"; }).join("");
    }

    // Idioma: guarda os textos em português e, a cada abertura, aplica o espanhol (LV_ES_DICT) quando o site está em "es".
    var i18n = [].slice.call(ov.querySelectorAll("#lovac-cf .cf-sub span, .cf-send")).map(function (el) { return [el, "t", el.textContent]; });
    [].slice.call(ov.querySelectorAll("[placeholder]")).forEach(function (el) { i18n.push([el, "placeholder", el.getAttribute("placeholder")]); });
    [].slice.call(ov.querySelectorAll("[aria-label]")).forEach(function (el) { i18n.push([el, "aria-label", el.getAttribute("aria-label")]); });
    function applyLang() {
      ov.querySelector(".cf-k").textContent = tx(k0);
      ov.querySelector("#lovac-cf-top h3").textContent = tx(top0);
      i18n.forEach(function (x) {
        var el = x[0];
        if (x[1] === "t") { if (!(el === sendBtn && sendBtn.disabled)) el.textContent = tx(x[2]); }
        else if (el.isConnected) el.setAttribute(x[1], tx(x[2]));
      });
    }

    applyLang();

    function open() {
      applySector();
      applyLang();
      // Sempre abre como modal centralizado, mesmo onde o formulário está embutido (home).
      if (inline && !modal) {
        home = ov.parentNode;
        modal = true;
        ov.classList.remove("cf-inline");
        document.body.appendChild(ov);
      }
      msg.textContent = "";
      msg.className = "cf-msg";
      ov.classList.add("on");
      setTimeout(function () {
        var f = form.querySelector('[name="nome"]');
        if (f) f.focus();
      }, 50);
    }
    function close() {
      ov.classList.remove("on");
      if (modal) {
        modal = false;
        if (home) { home.insertBefore(ov, home.querySelector('a[href^="mailto:"]') || null); ov.classList.add("cf-inline"); }
      }
    }

    ov.addEventListener("click", function (e) {
      if (e.target === ov) close();
    });
    ov.querySelector(".cf-x").addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    // Intercepta os botões que antes abriam e-mail (mailto) -> abre o modal.
    document.addEventListener(
      "click",
      function (e) {
        // E-mail, /contato/, /#contact e páginas de contato da ICEYE: tudo abre o modal.
        var a = e.target.closest && e.target.closest("a[href]");
        if (a && !a.hasAttribute("data-no-modal") && !e.ctrlKey && !e.metaKey && !e.shiftKey &&
            /^(mailto:|\/contato\/?(#.*)?$|(\/)?#contact$|https?:\/\/(www\.)?iceye\.com\/contact)/i.test(a.getAttribute("href"))) {
          e.preventDefault();
          open();
        }
      },
      true
    );

    // API pública caso algum botão queira abrir o formulário.
    window.LovacContact = { open: open, close: close };
    // Pedido feito antes do carregamento, ou chegada por /contato/ (redirecionado para /?contato).
    if (window.__lvOpenContact || /[?&]contato(=|&|$)/.test(location.search)) {
      window.__lvOpenContact = false;
      if (/[?&]contato/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
      open();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      msg.className = "cf-msg";
      var data = {
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        empresa: form.empresa.value.trim(),
        telefone: form.telefone.value.trim(),
        mensagem: form.mensagem.value.trim(),
        website: form.website.value,
      };
      if (window.LV_FORM) {
        data.setor = tx(window.LV_FORM.setor);
        data.pagina = location.pathname;
        if (form.interesse) data.interesse = form.interesse.value;
      }
      if (!data.nome || !data.email || !data.mensagem) {
        msg.className = "cf-msg err";
        msg.textContent = tx("Preencha os campos de nome, e-mail e mensagem.");
        return;
      }
      sendBtn.disabled = true;
      sendBtn.textContent = tx("Enviando…");
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (r) {
          return r.json().then(function (j) {
            return { ok: r.ok, j: j };
          });
        })
        .then(function (res) {
          if (!res.ok) throw new Error(res.j.error || "Não foi possível enviar a mensagem.");
          msg.className = "cf-msg ok";
          msg.textContent = tx("Mensagem enviada. Retornaremos em breve.");
          form.reset();
        })
        .catch(function (err) {
          msg.className = "cf-msg err";
          msg.textContent = tx(err.message || "Não foi possível enviar a mensagem. Tente novamente.");
        })
        .finally(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = tx("Enviar");
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
