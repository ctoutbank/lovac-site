# lovac.space — guia do site

Site institucional e comercial da LOVAC (inteligência por radar satelital, tecnologia ICEYE).
Este arquivo diz **onde cada conteúdo mora** e **como o site funciona**. Toda alteração começa
consultando o mapa abaixo para saber em que página e em que URL ela entra.

## Como o site funciona

- **Hospedagem:** Cloudflare Pages, projeto `lovac-site`, publicado a partir do branch `main`.
  Todo commit no `main` vai direto para https://lovac-site.pages.dev e https://lovac.space.
- **Prévia:** cada branch ganha uma prévia automática em
  `https://<nome-do-branch-sanitizado>.lovac-site.pages.dev`. Mudanças passam por branch, prévia
  e aprovação antes do `main`.
- **Home:** `index.html` (componente "x-dc", runtime em `support.js`, React via unpkg).
- **Demais páginas:** renderizadas por `site.js` (função `route()`), a partir do caminho da URL.
  Cada URL precisa de um arquivo estático `<caminho>/index.html` (cópia mínima que carrega
  `/site.js`); sem ele, o Cloudflare devolve a home (não há página 404).
- **Cache do `site.js`:** páginas que mudam carregam `/site.js?v=AAAAMMDD-descricao`; troque a
  versão no `index.html` da página quando alterar o código dela.
- **Idiomas:** PT e EN. Todo texto novo vai como par `p(["português","english"])`.
- **`vercel.json` e `api/contact.js` são da hospedagem antiga (Vercel)** e não funcionam no
  Cloudflare. O formulário de contato (`contact-form.js` → `/api/contact`) responde 405 hoje.

## Mapa de navegação (estrutura-alvo)

Legenda de situação: **existe** · **renomear** (existe com outro nome ou URL) ·
**quebrado** (link existe, página não abre) · **falta** (ainda não criada).

### Página inicial — `/`  (existe)

### Soluções — `/solucoes/` (9 páginas; índice existe)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Enchentes e inundações | `/solucoes/enchentes/` | quebrado: era `/eventos/enchentes` |
| Desmatamento | `/solucoes/desmatamento/` | quebrado: era `/eventos/desmatamento` |
| Queimadas e incêndios | `/solucoes/queimadas/` | quebrado: era `/eventos/queimadas` |
| Furacões e tempestades | `/solucoes/furacoes/` | quebrado: era `/eventos/furacoes` |
| Defesa e fronteiras | `/solucoes/defesa-fronteiras/` | renomear: hoje é o setor `/setores/defesa/` |
| Monitoramento marítimo | `/solucoes/monitoramento-maritimo/` | falta |
| Monitoramento de ativos | `/solucoes/monitoramento-ativos/` | falta |
| Movimentação de terrenos | `/solucoes/movimentacao-terrenos/` | falta |
| Riscos climáticos e ambientais | `/solucoes/riscos-climaticos/` | falta (parte do conteúdo está em `/setores/meio-ambiente/`) |

O conteúdo das quatro páginas de eventos já existe em `site.js` (objeto `EVENTS`, função
`eventPage`); falta só a rota e os arquivos estáticos nas URLs novas.

### Setores — `/setores/` (14 páginas; índice existe)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Bancos e instituições financeiras | `/setores/bancos/` | renomear: título hoje é "Bancos e crédito" |
| Seguros e resseguros | `/setores/seguros/` | existe |
| Energia elétrica | `/setores/energia/` | existe |
| Agronegócio | `/setores/agro/` | existe |
| Mineração | `/setores/mineracao/` | existe |
| Petróleo e gás | `/setores/petroleo-gas/` | existe |
| Rodovias e ferrovias | `/setores/rodovias-ferrovias/` | existe |
| Portos e logística | `/setores/portos-logistica/` | existe |
| Saneamento | `/setores/saneamento/` | existe |
| Mercado imobiliário | `/setores/imobiliario/` | existe |
| Fundos e investimentos ESG | `/setores/esg/` | existe |
| Indústria | `/setores/industria/` | existe |
| Governos e defesa civil | `/setores/government/` | existe (página redesenhada em dez/2026) |
| Defesa e segurança nacional | `/setores/defesa/` | renomear: título hoje é "Defesa e fronteiras" |

Os setores vêm do array `industryData` em `site.js`. Páginas de setor que **não estão no mapa**
e precisam de destino: `/setores/corporate/` (divisão Corporate), `/setores/defesa-civil/`,
`/setores/meio-ambiente/` e `/setores/gestao-publica/` (os três últimos são os segmentos da
página Governos e defesa civil).

### Tecnologia — `/tecnologia/` (6 páginas; hoje é uma página única)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Tecnologia SAR | `/tecnologia/sar/` | falta (conteúdo parcial em `/tecnologia/`) |
| Constelação ICEYE | `/tecnologia/constelacao-iceye/` | falta |
| Plataforma LOVAC | `/tecnologia/plataforma/` | falta |
| Imagens e dados satelitais | `/tecnologia/imagens-dados/` | falta |
| Inteligência geoespacial | `/tecnologia/inteligencia-geoespacial/` | falta |
| Integrações e APIs | `/tecnologia/integracoes-apis/` | falta |

### Estudos de caso — `/cases/` (6 páginas; 56 estudos existem em `/cases/<slug>/`)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Todos os estudos | `/cases/` | existe |
| Brasil | `/cases/brasil/` | falta (filtro por região) |
| América do Norte | `/cases/america-do-norte/` | falta |
| Europa | `/cases/europa/` | falta |
| Ásia | `/cases/asia/` | falta |
| Oceania | `/cases/oceania/` | falta |

Os estudos vêm do array `CASES` em `site.js`; a região está no campo `eyebrow`. Honduras,
Porto Rico e México não se encaixam bem nas cinco regiões: decidir entre "América do Norte"
ou uma região "América Latina".

### Recursos — `/recursos/` (5 páginas; nada existe)

| Página | URL-alvo |
|---|---|
| Artigos | `/recursos/artigos/` |
| Relatórios técnicos | `/recursos/relatorios-tecnicos/` |
| Publicações científicas | `/recursos/publicacoes-cientificas/` |
| Materiais institucionais | `/recursos/materiais-institucionais/` |
| Perguntas frequentes | `/recursos/perguntas-frequentes/` |

Os PDFs dos estudos (`pdf-cases/`) são candidatos a Relatórios técnicos.

### Empresa — `/empresa/` (4 páginas)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Sobre a LOVAC | `/empresa/` | existe |
| Parceria ICEYE | `/empresa/parceria-iceye/` | falta |
| Programa de parceiros | `/empresa/programa-de-parceiros/` | falta |
| Contato | `/contato/` | falta (hoje é a âncora `/#contact`, e o formulário não envia) |

### Páginas de apoio (fora do menu, ligadas a partir das páginas do mapa)

- `/projetos/<slug>/` — páginas de projeto: `nasa`, `nokia` (Ucrânia), e os governos
  `alemanha`, `polonia`, `finlandia`, `suecia`, `paises-baixos`, `portugal`, `grecia`,
  `australia`, `noruega`, `emirados-arabes` (dados em `GOV_PROJECTS`, função `govProjectPage`).
  São abertas pelos brasões da página Governos e defesa civil.
- `/clientes-parceiros/` — diretório de organizações; cada país tem âncora (`#alemanha`...).
  Candidato a ir para Empresa > Parceria ICEYE.
- `/entrada/` — página de entrada; definir se continua.

## Decisões de conteúdo já tomadas

- **Prova vem de estudos de caso**, não de demonstração. Não oferecer "demonstração" nem
  "mostramos o seu território": acesso aos dados só depois da contratação.
- **Governos e defesa civil (`/setores/government/`):** página organizada pelos quatro
  segmentos (Defesa, Defesa Civil, Meio ambiente, Gestão pública), cada um com um estudo de
  caso; não citar o mercado brasileiro nessa página.
- **Marcas de governos:** sempre o brasão nacional, no mesmo formato (`governos/<pais>.webp`,
  licenças em `governos/LICENSES.md`). Nunca misturar brasão, bandeira e logotipo na mesma faixa.
  Não usar Brandfetch (bloqueia uso direto e as imagens somem).
- **Textos de projetos e parcerias:** escritos a partir dos comunicados oficiais em inglês da
  ICEYE ou das instituições, com link para a fonte. Números só os publicados.
- Relação LOVAC ↔ ICEYE: usar a forma neutra "tecnologia ICEYE" até decisão da empresa.

## Pendências conhecidas

1. Formulário de contato quebrado no Cloudflare (`/api/contact` → 405): reescrever como
   Pages Function (`functions/api/contact.js`) e cadastrar `RESEND_API_KEY` e `CONTACT_TO`
   no painel do Cloudflare.
2. Páginas `/eventos/*` quebradas: migrar para `/solucoes/<slug>/` (ver Soluções).
3. Sem página 404: endereços inexistentes mostram a home.
4. `clientes-parceiros` ainda usa logos do Brandfetch que não carregam.
5. Menu atual (`nav` em `site.js`) não segue o mapa: "Soluções" aponta para `/setores/`,
   e não há Recursos.
