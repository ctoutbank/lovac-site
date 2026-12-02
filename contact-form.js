/* Formulário de contato do site LOVAC.
   Substitui o antigo mailto por um modal que envia para /api/contact.
   O e-mail de destino NUNCA aparece aqui — fica só no servidor. */
(function () {
  "use strict";

  // Idioma do site (mesma chave do site.js e da home).
  var EN = false;
  try { EN = localStorage.getItem("lovac.site.lang") === "en"; } catch (e) {}
  function T(pt, en) { return EN ? en : pt; }

  var css =
    "#lovac-cf-ov{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(4,6,12,.74);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}" +
    "#lovac-cf-ov.on{display:flex}" +
    "#lovac-cf{position:relative;width:100%;max-width:560px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow:auto;box-sizing:border-box;background:#0b1019;border:1px solid rgba(160,190,255,.16);border-radius:20px;padding:36px 36px 30px;box-shadow:0 40px 100px rgba(0,0,0,.55);font-family:Manrope,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#e8eefc;text-align:left}" +
    "#lovac-cf *{box-sizing:border-box}" +
    "#lovac-cf .cf-k{display:block;margin:0 0 12px;font:500 11px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#7fa6ff}" +
    "#lovac-cf h3{margin:0;font-size:30px;line-height:1.15;font-weight:500;letter-spacing:-.02em;color:#fff}" +
    "#lovac-cf p.cf-sub{margin:12px 0 28px;font-size:16px;line-height:1.55;color:#a9b5cc;max-width:440px}" +
    "#lovac-cf .cf-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 16px}" +
    "#lovac-cf .cf-f{display:flex;flex-direction:column;gap:8px;min-width:0}#lovac-cf .cf-full{grid-column:1/-1}" +
    "#lovac-cf label{font-size:13px;font-weight:600;line-height:1.2;color:#cfd8ea}" +
    "#lovac-cf label i{font-style:normal;font-weight:400;color:#7d8aa3}" +
    "#lovac-cf input,#lovac-cf textarea{width:100%;height:48px;margin:0;background:#121a28;border:1px solid rgba(160,190,255,.2);border-radius:10px;padding:0 14px;color:#fff;font-family:inherit;font-size:15px;font-weight:400;line-height:1.4;outline:none;transition:border-color .15s,box-shadow .15s}" +
    "#lovac-cf textarea{height:auto;min-height:120px;padding:12px 14px;resize:vertical}" +
    "#lovac-cf input::placeholder,#lovac-cf textarea::placeholder{color:#6f7d96;opacity:1}" +
    "#lovac-cf input:focus,#lovac-cf textarea:focus{border-color:#7fa6ff;box-shadow:0 0 0 3px rgba(127,166,255,.18)}" +
    "#lovac-cf .cf-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}" +
    "#lovac-cf .cf-row{margin-top:24px}" +
    "#lovac-cf .cf-send{display:flex;align-items:center;justify-content:center;width:100%;height:52px;padding:0 24px;border:0;border-radius:999px;background:#f2f5fb;color:#04050b;font-family:inherit;font-size:16px;font-weight:700;line-height:1;letter-spacing:0;text-transform:none;cursor:pointer;transition:background .15s,transform .15s}" +
    "#lovac-cf .cf-send:hover{background:#fff}#lovac-cf .cf-send:active{transform:translateY(1px)}#lovac-cf .cf-send:disabled{opacity:.6;cursor:default}" +
    "#lovac-cf .cf-send::before,#lovac-cf .cf-send::after{content:none!important}" +
    "#lovac-cf .cf-send:focus-visible,#lovac-cf .cf-x:focus-visible{outline:2px solid #7fa6ff;outline-offset:3px}" +
    "#lovac-cf .cf-x{position:absolute;top:18px;right:18px;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:1px solid rgba(160,190,255,.18);border-radius:999px;background:transparent;color:#cfd8ea;font-size:22px;line-height:1;cursor:pointer;padding:0}" +
    "#lovac-cf .cf-x:hover{background:rgba(127,166,255,.12);color:#fff}" +
    "#lovac-cf .cf-msg{margin-top:14px;font-size:14px;line-height:1.5}#lovac-cf .cf-msg:empty{display:none}" +
    "#lovac-cf .cf-msg.ok{color:#5fd08a}#lovac-cf .cf-msg.err{color:#ff8a80}" +
    "#lovac-cf .cf-note{margin:14px 0 0;font-size:12.5px;line-height:1.5;color:#7d8aa3;text-align:center}" +
    "@media(max-width:560px){#lovac-cf{padding:28px 20px 22px;border-radius:16px}#lovac-cf h3{font-size:25px}#lovac-cf p.cf-sub{font-size:15px;margin-bottom:22px}#lovac-cf .cf-fields{grid-template-columns:1fr;gap:16px}#lovac-cf .cf-x{top:12px;right:12px}}" +
    /* Versão embutida na seção de contato da home */
    "#lovac-cf-ov.cf-inline{position:relative;inset:auto;z-index:auto;display:block;padding:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;margin:0 auto;max-width:640px}" +
    "#lovac-cf-ov.cf-inline #lovac-cf{max-width:none;max-height:none;overflow:visible;background:none;border:0;box-shadow:none;padding:0}" +
    "#lovac-cf-ov.cf-inline .cf-head,#lovac-cf-ov.cf-inline .cf-x{display:none}" +
    "#lovac-cf-ov.cf-inline input,#lovac-cf-ov.cf-inline textarea{background:rgba(8,12,24,.75);border-color:rgba(160,190,255,.3)}" +
    "#lovac-cf-ov.cf-inline .cf-send{max-width:280px;margin:0 auto}";

  var html =
    '<div id="lovac-cf" role="dialog" aria-modal="true" aria-labelledby="lovac-cf-title">' +
    '<button type="button" class="cf-x" aria-label="' + T("Fechar", "Close") + '">&times;</button>' +
    '<div class="cf-head"><span class="cf-k">' + T("Canal aberto", "Open channel") + '</span>' +
    '<h3 id="lovac-cf-title">' + T("Fale com a LOVAC", "Contact LOVAC") + '</h3>' +
    '<p class="cf-sub">' + T("Conte qual risco ou território você precisa acompanhar. Nossa equipe responde pelo seu e-mail.", "Tell us which risk or territory you need to monitor. Our team will reply by email.") + '</p></div>' +
    '<form id="lovac-cf-form" novalidate>' +
    '<input class="cf-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<div class="cf-fields">' +
    '<div class="cf-f"><label for="cf-nome">' + T("Nome", "Name") + '</label><input id="cf-nome" name="nome" type="text" required autocomplete="name" placeholder="' + T("Nome completo", "Full name") + '"></div>' +
    '<div class="cf-f"><label for="cf-email">' + T("E-mail profissional", "Work email") + '</label><input id="cf-email" name="email" type="email" required autocomplete="email" placeholder="nome@empresa.com"></div>' +
    '<div class="cf-f"><label for="cf-tel">' + T("Telefone", "Phone") + ' <i>(' + T("opcional", "optional") + ')</i></label><input id="cf-tel" name="telefone" type="tel" autocomplete="tel" placeholder="' + T("Com DDD", "With area code") + '"></div>' +
    '<div class="cf-f"><label for="cf-empresa">' + T("Empresa", "Company") + ' <i>(' + T("opcional", "optional") + ')</i></label><input id="cf-empresa" name="empresa" type="text" autocomplete="organization" placeholder="' + T("Nome da empresa", "Company name") + '"></div>' +
    '<div class="cf-f cf-full"><label for="cf-msg">' + T("Mensagem", "Message") + '</label><textarea id="cf-msg" name="mensagem" required placeholder="' + T("Conte sobre seu projeto ou necessidade de monitoramento.", "Tell us about your project or monitoring needs.") + '"></textarea></div>' +
    '</div>' +
    '<div class="cf-msg" aria-live="polite"></div>' +
    '<div class="cf-row"><button type="submit" class="cf-send">' + T("Enviar", "Send") + '</button></div>' +
    '<p class="cf-note">' + T("Usamos seus dados apenas para responder a este contato.", "We use your details only to reply to this message.") + '</p>' +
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
    var inline = false;
    function mountInline() {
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

    function open() {
      if (inline) { ov.scrollIntoView({behavior:"smooth",block:"center"}); form.elements.nome.focus({preventScroll:true}); return; }
      msg.textContent = "";
      msg.className = "cf-msg";
      ov.classList.add("on");
      setTimeout(function () {
        var f = form.querySelector('[name="nome"]');
        if (f) f.focus();
      }, 50);
    }
    function close() {
      if (inline) return;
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
        telefone: form.telefone.value.trim(),
        mensagem: form.mensagem.value.trim(),
        website: form.website.value,
      };
      if (!data.nome || !data.email || !data.mensagem) {
        msg.className = "cf-msg err";
        msg.textContent = T("Preencha nome, e-mail e mensagem.", "Please fill in name, email and message.");
        return;
      }
      sendBtn.disabled = true;
      sendBtn.textContent = T("Enviando…", "Sending…");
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
          if (!res.ok) throw new Error(res.j.error || T("Falha ao enviar.", "Could not send."));
          msg.className = "cf-msg ok";
          msg.textContent = T("Mensagem enviada. Retornaremos em breve.", "Message sent. We will get back to you soon.");
          form.reset();
        })
        .catch(function (err) {
          msg.className = "cf-msg err";
          msg.textContent = err.message || T("Falha ao enviar. Tente novamente.", "Could not send. Please try again.");
        })
        .finally(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = T("Enviar", "Send");
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
