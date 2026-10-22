# lovac-site-publicado

Pasta de **deploy/publicação** do site **lovac.space** (projeto Vercel `lovac-site`).

Este é o conteúdo que vai ao ar em https://lovac.space — o build estático do site
(`index.html`, `assets/`, `manus-storage/`, `cases-assets/`) **mais** as adições feitas
sobre ele. O código-fonte original (Vite/Manus) fica em `../lovac-site`.

## O que foi adicionado além do build original
- `api/contact.js` — função serverless que recebe o formulário de contato e envia o
  e-mail. O destino fica na variável de ambiente **`CONTACT_TO`** (não aparece no site).
  Envio via Resend (variável **`RESEND_API_KEY`**).
- `contact-form.js` — modal do formulário de contato, injetado no `index.html`
  (substitui o antigo botão `mailto`).
- `package.json` — dependência `resend` (instalada pela Vercel no deploy).
- `vercel.json` — rewrite de SPA (todas as rotas caem no `index.html`).

## Como republicar
Na pasta, rodar:

```bash
npx vercel deploy --prod --yes
```

Vai direto para o projeto `lovac-site` → lovac.space (a pasta já está linkada via `.vercel/`).

## Variáveis de ambiente (já na Vercel, produção)
- `CONTACT_TO` = destino dos e-mails do formulário (oculto do frontend)
- `RESEND_API_KEY` = chave de envio do Resend

## Atualizar o conteúdo do site
Se o site for rebuildado a partir do fonte (`../lovac-site`, `npm run build`), copiar o
novo `dist/public/*` para cá, reinjetar o `<script src="/contact-form.js" defer>` antes de
`</body>` no `index.html`, e republicar.
