// Recebe o formulário de contato e envia por e-mail.
// O destino (CONTACT_TO) fica SÓ no servidor — nunca aparece no frontend.
const { Resend } = require("resend");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método não permitido" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const { nome, email, mensagem, empresa, telefone, website } = body || {};

  // Honeypot anti-spam: bots preenchem "website"; humanos não veem o campo.
  if (website) return res.status(200).json({ ok: true });

  if (!nome || !email || !mensagem) {
    return res
      .status(400)
      .json({ error: "Preencha nome, e-mail e mensagem." });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: "E-mail inválido." });
  }

  const to = process.env.CONTACT_TO;
  const apiKey = process.env.RESEND_API_KEY;
  if (!to || !apiKey) {
    return res
      .status(500)
      .json({ error: "Envio de e-mail não configurado no servidor." });
  }

  const esc = (s) =>
    String(s || "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.CONTACT_FROM || "LOVAC Site <noreply@consolle.one>",
      to: [to],
      reply_to: email,
      subject: `Novo contato pelo site LOVAC — ${nome}`,
      html: `
        <div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
          <h2 style="margin:0 0 12px">Novo contato pelo site</h2>
          <p><b>Nome:</b> ${esc(nome)}</p>
          <p><b>E-mail:</b> ${esc(email)}</p>
          ${telefone ? `<p><b>Telefone:</b> ${esc(telefone)}</p>` : ""}
          ${empresa ? `<p><b>Empresa:</b> ${esc(empresa)}</p>` : ""}
          <p><b>Mensagem:</b></p>
          <p style="white-space:pre-wrap;background:#f4f4f4;padding:12px;border-radius:6px">${esc(mensagem)}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:16px 0">
          <p style="color:#888;font-size:12px">Enviado por lovac.space</p>
        </div>`,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: "Falha ao enviar. Tente novamente." });
  }
};
