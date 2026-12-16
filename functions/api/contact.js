// Recebe o formulário de contato e envia por e-mail (Cloudflare Pages Function).
// Substitui api/contact.js, que só funcionava na Vercel.
// Variáveis no painel do Cloudflare Pages (Settings > Variables and Secrets):
//   RESEND_API_KEY  chave do Resend (secreta)
//   CONTACT_TO      destino dos e-mails (fica só no servidor)
//   CONTACT_FROM    remetente, opcional

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });

const esc = (s) =>
  String(s || "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

export async function onRequestPost({ request, env }) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  const { nome, email, mensagem, empresa, telefone, website, setor, interesse, pagina } = body || {};

  // Honeypot anti-spam: bots preenchem "website"; humanos não veem o campo.
  if (website) return json({ ok: true });

  if (!nome || !email || !mensagem) {
    return json({ error: "Preencha nome, e-mail e mensagem." }, 400);
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ error: "E-mail inválido." }, 400);
  }

  const to = env.CONTACT_TO;
  const apiKey = env.RESEND_API_KEY;
  if (!to || !apiKey) {
    return json({ error: "Envio de e-mail não configurado no servidor." }, 500);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM || "LOVAC Site <noreply@consolle.one>",
      to: [to],
      reply_to: email,
      subject: `Novo contato pelo site LOVAC${setor ? ` [${String(setor).slice(0, 80)}]` : ""} — ${nome}`,
      html: `
        <div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
          <h2 style="margin:0 0 12px">Novo contato pelo site</h2>
          <p><b>Nome:</b> ${esc(nome)}</p>
          <p><b>E-mail:</b> ${esc(email)}</p>
          ${telefone ? `<p><b>Telefone:</b> ${esc(telefone)}</p>` : ""}
          ${empresa ? `<p><b>Empresa:</b> ${esc(empresa)}</p>` : ""}
          ${setor ? `<p><b>Setor:</b> ${esc(setor)}</p>` : ""}
          ${interesse ? `<p><b>Interesse:</b> ${esc(interesse)}</p>` : ""}
          ${pagina ? `<p><b>Página:</b> ${esc(pagina)}</p>` : ""}
          <p><b>Mensagem:</b></p>
          <p style="white-space:pre-wrap;background:#f4f4f4;padding:12px;border-radius:6px">${esc(mensagem)}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:16px 0">
          <p style="color:#888;font-size:12px">Enviado por lovac.space</p>
        </div>`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) return json({ error: "Falha ao enviar. Tente novamente." }, 502);
  return json({ ok: true });
}

export function onRequest() {
  return json({ error: "Método não permitido" }, 405, { Allow: "POST" });
}
