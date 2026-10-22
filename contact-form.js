/* Formulário de contato do site LOVAC.
   Substitui o antigo mailto por um modal que envia para /api/contact.
   O e-mail de destino NUNCA aparece aqui — fica só no servidor. */
(function () {
  "use strict";

  var css =
    "#lovac-cf-ov{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(5,8,14,.72);backdrop-filter:blur(4px)}" +
    "#lovac-cf-ov.on{display:flex}" +
    "#lovac-cf{width:100%;max-width:460px;background:#0c1118;border:1px solid rgba(150,170,200,.18);border-radius:12px;padding:30px 28px 26px;box-shadow:0 30px 80px rgba(0,0,0,.5);font-family:Inter,system-ui,Arial,sans-serif}" +
    "#lovac-cf .cf-k{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#8a96a6}" +
    "#lovac-cf h3{margin:8px 0 4px;font-size:24px;font-weight:600;color:#fff}" +
    "#lovac-cf p.cf-sub{margin:0 0 20px;font-size:13px;line-height:1.5;color:#8a96a6}" +
    "#lovac-cf label{display:block;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#6f7c8d;margin:14px 0 6px}" +
    "#lovac-cf input,#lovac-cf textarea{width:100%;box-sizing:border-box;background:rgba(255,255,255,.03);border:1px solid rgba(150,170,200,.18);border-radius:6px;padding:12px 13px;color:#eef2f7;font-size:14px;font-family:inherit;outline:none;transition:border-color .15s}" +
    "#lovac-cf input:focus,#lovac-cf textarea:focus{border-color:#d79a4e}" +
    "#lovac-cf textarea{min-height:92px;resize:vertical}" +
    "#lovac-cf .cf-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}" +
    "#lovac-cf .cf-row{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:22px}" +
    "#lovac-cf .cf-send{flex:1;padding:14px;background:#d79a4e;color:#0a1017;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;border:none;border-radius:6px;cursor:pointer;transition:filter .15s}" +
    "#lovac-cf .cf-send:hover{filter:brightness(1.08)}" +
    "#lovac-cf .cf-send:disabled{opacity:.6;cursor:default}" +
    "#lovac-cf .cf-x{background:none;border:none;color:#8a96a6;font-size:22px;cursor:pointer;line-height:1;padding:0 4px}" +
    "#lovac-cf .cf-msg{margin-top:14px;font-size:13px;line-height:1.5;min-height:18px}" +
    "#lovac-cf .cf-msg.ok{color:#53c07a}#lovac-cf .cf-msg.err{color:#e5736b}" +
    "#lovac-cf-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}";

  var html =
    '<div id="lovac-cf" role="dialog" aria-modal="true" aria-label="Fale com o LOVAC">' +
    '<div id="lovac-cf-top"><div>' +
    '<div class="cf-k">Canal aberto</div><h3>Fale com o LOVAC</h3></div>' +
    '<button type="button" class="cf-x" aria-label="Fechar">&times;</button></div>' +
    '<p class="cf-sub">Conte qual risco você precisa enxergar. Retornamos pelo seu e-mail.</p>' +
    '<form id="lovac-cf-form" novalidate>' +
    '<input class="cf-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<label>Nome</label><input name="nome" type="text" required autocomplete="name">' +
    '<label>E-mail</label><input name="email" type="email" required autocomplete="email" placeholder="voce@empresa.com">' +
    '<label>Empresa (opcional)</label><input name="empresa" type="text" autocomplete="organization">' +
    '<label>Mensagem</label><textarea name="mensagem" required placeholder="Que risco você precisa enxergar?"></textarea>' +
    '<div class="cf-msg" aria-live="polite"></div>' +
    '<div class="cf-row"><button type="submit" class="cf-send">Enviar</button></div>' +
    "</form></div>";

  function init() {
    if (document.getElementById("lovac-cf-ov")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var ov = document.createElement("div");
    ov.id = "lovac-cf-ov";
    ov.innerHTML = html;
    document.body.appendChild(ov);

    var form = ov.querySelector("#lovac-cf-form");
    var msg = ov.querySelector(".cf-msg");
    var sendBtn = ov.querySelector(".cf-send");

    function open() {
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
        var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
        if (a) {
          e.preventDefault();
          open();
        }
      },
      true
    );

    // API pública caso algum botão queira abrir o formulário.
    window.LovacContact = { open: open, close: close };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      msg.className = "cf-msg";
      var data = {
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        empresa: form.empresa.value.trim(),
        mensagem: form.mensagem.value.trim(),
        website: form.website.value,
      };
      if (!data.nome || !data.email || !data.mensagem) {
        msg.className = "cf-msg err";
        msg.textContent = "Preencha nome, e-mail e mensagem.";
        return;
      }
      sendBtn.disabled = true;
      sendBtn.textContent = "Enviando…";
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
          if (!res.ok) throw new Error(res.j.error || "Falha ao enviar.");
          msg.className = "cf-msg ok";
          msg.textContent = "Mensagem enviada. Retornaremos em breve.";
          form.reset();
        })
        .catch(function (err) {
          msg.className = "cf-msg err";
          msg.textContent = err.message || "Falha ao enviar. Tente novamente.";
        })
        .finally(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = "Enviar";
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
