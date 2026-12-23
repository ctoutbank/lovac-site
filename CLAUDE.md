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
- **Fluxo de trabalho (regra fixa, revista em 05/12/2026 para destravar a fila do Cloudflare):**
  o Cloudflare monta um build por vez, e cada push em qualquer branch entrava na mesma fila do `main`.
  1. Cada sessão trabalha no **próprio branch** e não faz push no branch de outra sessão.
  2. **Todo commit em branch de sessão leva `[CF-Pages-Skip]` na mensagem** (o Cloudflare não monta
     prévia). A conferência é feita na própria sessão, com o navegador (Playwright) servindo os
     arquivos do repositório, antes do push.
  3. **Não mexa nas linhas `site.js?v=`** dos `index.html` no branch da sessão (eram a causa de quase
     todos os conflitos). Quem troca a versão é a sessão coordenadora, ao publicar.
  4. **Só a sessão coordenadora publica no `main`** (hoje: branch `claude/novas-atualizacoes-2`,
     sessão "Centralizar imagens do header por país", definida pelo responsável em 05/12/2026).
     As demais terminam com commit e push no próprio branch e avisam a coordenadora (`send_message`)
     com o nome do branch e o que mudou. A coordenadora junta, troca a versão do `site.js` uma vez,
     testa e publica em lotes (`git push origin HEAD:main`, commit **sem** `[CF-Pages-Skip]`).
  5. Publicação no `main` continua autorizada ("sempre pode publicar"); o responsável recebe o aviso
     de que está no ar em lovac.space.
- **Home:** `index.html` (componente "x-dc", runtime em `support.js`, React via unpkg). O topo alterna em fade suave
  (CSS `lvHeroX`, 28 s) o vídeo da ICEYE e o de Defesa e fronteiras (`.lv-hero-x`); logo abaixo do subtítulo vem a
  faixa de brasões dos governos que usam a ICEYE em defesa (`homeGovs`, links para `/projetos/<pais>/`).
- **Demais páginas:** renderizadas por `site.js` (função `route()`), a partir do caminho da URL.
  Cada URL precisa de um arquivo estático `<caminho>/index.html` (cópia mínima que carrega
  `/menu.js` e `/site.js`); sem ele, o Cloudflare devolve a página 404 (`404.html`).
- **Páginas pré-renderizadas:** `docs/tools/prerender.js <pagina>` grava no `index.html` o HTML
  já montado em português (o espanhol é aplicado pelo `lang-es.js` depois), para a página aparecer antes do
  `site.js` carregar; o `site.js` carrega em seguida e liga os eventos. Hoje: `clientes-parceiros`.
- **Cache do `site.js`:** páginas que mudam carregam `/site.js?v=AAAAMMDD-descricao` (o domínio guarda o arquivo por 4 h no navegador); só a sessão coordenadora troca a
  versão no `index.html` da página quando alterar o código dela.
- **Menu:** o primeiro item é Home (`/`), sem submenu.
- **Menu:** Clientes e parceiros tem submenu (desde 05/12/2026): Lista de clientes e parceiros, Todos os projetos (`/projetos/`) e atalhos por tema (`/projetos/?tema=<tema>`).
- **Menu:** Tecnologia não tem submenu (desde 05/12/2026, pedido do responsável): o clique vai direto para `/tecnologia/sar/`, para a página ser lida do início, sem saltos para os capítulos.
- **Menu:** Empresa não tem submenu enquanto Parceria ICEYE e Programa de parceiros não existirem: o clique vai direto para `/empresa/` (Sobre a LOVAC).
- **Menu:** `menu.js` é a fonte única do menu (home, `tecnologia/` e páginas do `site.js`). Cada
  item tem `pronto` (true/false); o menu mostra só os prontos. Ao criar uma página do mapa:
  1) crie `<caminho>/index.html` carregando `/menu.js` e depois `/site.js`; 2) adicione a rota
  em `site.js`; 3) marque o item como `true` em `menu.js`.
- **Idiomas (desde 05/12/2026):** o site mostra **português e espanhol**; o inglês está oculto (o botão alterna
  PT / ES, e quem tinha "en" salvo vê português). O código continua com os pares `p(["português","english"])`
  (todo texto novo segue nesse formato, para o inglês poder voltar). O espanhol não fica no código: o `menu.js`
  carrega `/lang-es.js` quando o idioma é "es", e esse arquivo troca cada texto em português pelo espanhol
  (na função `p()` do `site.js` e, para o resto, direto na página). O `lang-es.js` é gerado por
  `python3 docs/tools/textos/build-es.py` a partir de `docs/textos/textos-site-revisado.md` (PT),
  `docs/textos/textos-site-es.md` (ES, mesmos códigos `[T0000]`) e `docs/textos/textos-extra-es.json` (textos
  que não estavam na exportação). **Texto novo ou alterado em português precisa da versão em espanhol** nesse
  JSON (chave = texto em português), seguido de nova geração do `lang-es.js`; sem isso aparece em português.
- **Formulário de contato:** `contact-form.js` envia para `/api/contact`, atendido pela Pages
  Function `functions/api/contact.js` (Resend). Precisa das variáveis `RESEND_API_KEY` e
  `CONTACT_TO` (e opcionalmente `CONTACT_FROM`) no painel do Cloudflare Pages.
- **`vercel.json` e `api/contact.js` são da hospedagem antiga (Vercel)** e não têm efeito no
  Cloudflare; redirecionamentos ficam em `_redirects`.

## Mapa de navegação (estrutura-alvo)

Legenda de situação: **existe** · **renomear** (existe com outro nome ou URL) ·
**quebrado** (link existe, página não abre) · **falta** (ainda não criada).

### Página inicial — `/`  (existe)

### Soluções — `/solucoes/` (9 páginas; índice existe)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Enchentes e inundações | `/solucoes/enchentes/` | existe (antes `/eventos/enchentes`, que redireciona) |
| Desmatamento | `/solucoes/desmatamento/` | existe (antes `/eventos/desmatamento`, que redireciona) |
| Queimadas e incêndios | `/solucoes/queimadas/` | existe (antes `/eventos/queimadas`, que redireciona); desde 05/12 reúne também todo o conteúdo de Incêndios florestais da Defesa civil (Wildfire Insights), e `/setores/defesa-civil/incendios/` redireciona (301) para ela |
| Furacões e tempestades | `/solucoes/furacoes/` | existe (antes `/eventos/furacoes`, que redireciona) |
| Defesa e fronteiras | `/solucoes/defesa-fronteiras/` | existe (página-índice) |
| Monitoramento marítimo | `/solucoes/monitoramento-maritimo/` | existe (página-índice) |
| Monitoramento de ativos | `/solucoes/monitoramento-ativos/` | existe (página-índice) |
| Movimentação de terrenos | `/solucoes/movimentacao-terrenos/` | existe (página-índice; só capacidades, sem prometer resultados) |
| Riscos climáticos e ambientais | `/solucoes/riscos-climaticos/` | existe (página-índice) |

As nove páginas usam `SOL_HUBS` e `solutionHub` (desde dez/2026 também enchentes, queimadas, furacoes e
desmatamento, que antes usavam `EVENTS`/`eventPage`); os dados novos ficam na linha `Object.assign(SOL_HUBS,...)` logo
antes de `solutionHub`. Campos extras: `q` (depoimentos com logo), `ex`/`exh` (cards "Na prática") e `tema`
(atalho para `/cases/?tema=<tema>`, filtro de `CASE_THEMES`/`casesOfTheme`). **Ordem de venda (dez/2026, pedido do responsável):** topo com vídeo
(`video`, cortes em `midia/solucoes/<slug>/topo.mp4`, sem legenda nem áudio; **regra fixa:** vídeo de topo nunca mostra entrevista nem pessoa falando, só cenas; entrevista só no vídeo completo dentro do corpo da página, conferido quadro a quadro) → Quem já usa → Dados estratégicos →
Como funciona (fundo com imagem) → soluções em cards → Quem decide (fundo claro) → Depoimentos → Estudos de caso →
Na prática → Setores relacionados e contato. Dados e funcionamento nunca vão para o fim da página. Todas: abrem com as soluções em faixas
(mesmo formato de `SECTOR_APPS`, chaves `sol-<slug>`), cada uma levando à página de aplicação interna; depois vêm
dados estratégicos (`stats`), Quem já usa (`govs`, `orgs`), decisões (`dec`), como funciona (`flow`), estudos de caso
(`proof`) e a chamada para a equipe. Os endereços
antigos `/eventos/<slug>` redirecionam (301) via `_redirects`.

### Setores — `/setores/` (14 páginas; índice existe)

Os setores se dividem em duas divisões, cada uma com página própria:

- **Corporate** — `/setores/corporate/`: os 12 setores empresariais (Bancos até Indústria).
  Desde 06/12/2026 a página segue o padrão de Governos (`corporateIndex`): topo com marcas → faixa "Outras empresas e
  instituições" logo abaixo do topo → grupos 01–03 com frase de venda (`GH`), benefícios ao lado do 01 e faixas de largura total
  por setor (`lvg-band`, número de destaque em `ST`, só dados publicados) → contato.
- **Government** — `/setores/government/` ("Governos e defesa civil") e `/setores/defesa/`
  ("Defesa e segurança nacional"). A página Government reúne os segmentos Defesa Civil
  (`/setores/defesa-civil/`), Meio ambiente (`/setores/meio-ambiente/`) e Gestão pública
  (`/setores/gestao-publica/`), que são subpáginas dela.

No menu, Setores mostra os dois grupos. A divisão vem do array `divisions` em `site.js`
(índices de `industryData`: Corporate 0–11, Government 12–15).

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Bancos e instituições financeiras | `/setores/bancos/` | existe |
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
| Defesa e segurança nacional | `/setores/defesa/` | existe |

Os setores vêm do array `industryData` em `site.js`.

**Setores ocultos (dez/2026):** Agronegócio, Mineração, Indústria, Fundos ESG, Rodovias e ferrovias e Saneamento saíram do menu, do índice
Corporate, do índice de Setores e dos links das Soluções, porque a ICEYE não tem conteúdo próprio para eles.
As páginas continuam no ar pelo endereço direto. A lista fica em `HIDDEN_SECTORS` (`site.js`) e os itens
estão com `false` no `menu.js`. Regra: página de setor só com conteúdo da ICEYE que trate do setor.

### Alianças — `/aliancas/`

Seção no índice de Setores, após Corporate e Government. No menu, Setores tem o terceiro grupo **Alianças** (`/aliancas/`), com os dez projetos (desde 22/12/2026, pedido do responsável); com três grupos o painel do menu abre em três colunas. A página principal e os dez projetos usam `aliancas/aliancas.js`, carregado nos HTMLs dessas rotas e de `/setores/`. O módulo tem conteúdo em PT e ES, propostas claramente diferenciadas de casos realizados e links para fontes públicas. Não inclui nomes de entidades como alianças já formalizadas.
**Imagens de satélite com movimento leve (22/12/2026, pedido do responsável; substitui as animações desenhadas):** `aliancas/animacoes.js` (carregado antes do `aliancas.js` nas dez páginas de projeto) mostra **imagens reais da ICEYE** em três passos: pergunta no título, imagem com aproximação lenta, varredura e marcações discretas, legenda com o lugar e a fonte, nunca só trocar de imagem: usar caixas com rótulo, setas (`arrow`), escurecer fora da área (`focus`), escala de cores (`legend`) e aproximação ao mesmo lugar (`zoom`, modelo em `resiliencia-climatica`), explicação de cada passo (~80 caracteres, PT e ES do mesmo tamanho) e botão Pausar. Nada de imagem de IA nem desenho nessa seção; lugar só entra na legenda se estiver confirmado na fonte. As imagens são `midia/aliancas/<slug>/satelite-<1..3>.webp`, recortadas por `python3 docs/tools/aliancas-satelite.py`. Depois de alterar, rode `node aliancas/validar.cjs`.
**Entender o produto primeiro (22/12/2026, pedido do responsável):** as dez páginas de projeto usam `aliancas/guia.js` (carregado antes do `animacoes.js`). Ordem: topo → quatro respostas (Que produto é esse? Para que serve? Onde posso usar? Como usar?) → **Como funciona na prática** (22/12/2026, pedido do responsável: a imagem é o **fundo da faixa inteira**, na largura da tela, com título e pergunta por cima, à esquerda, e os três cartões por cima da base; o bloco cabe inteiro na tela, abaixo do menu; formato aprovado por imagem. O campo `f` de cada página dá o enquadramento de cada passo, e nenhuma marcação fica atrás do título ou dos cartões: depois de mexer, rode `node docs/tools/aliancas-marcas.js`. A marcação acompanha exatamente o que nomeia (23/12/2026, pedido do responsável): área irregular usa `area` (contorno ponto a ponto sobre a imagem), e caixa só para objeto isolado, justa a ele; nunca retângulo que corta o objeto ou pega terreno vizinho. De 851 a 1199 px a imagem aparece inteira com os cartões embaixo; no celular, imagem em cima e cartões empilhados. O movimento abre o quadro, não aproxima) → **Imagine esta situação**: três casos, cada um com imagem da ICEYE, "A situação", "O que o satélite mostra" e "O que a equipe faz" → problemas e soluções → para quem é (nas dez páginas, quadros de clientes e de parceiros com ícone, nome e uma linha por segmento: `WHO` no `aliancas.js`, pedido do responsável em 23/12/2026) → casos → valor → especificações. As imagens são `exemplo-<1..3>.webp`, do mesmo script. **A comparação satélite óptico x radar (SAR) saiu das dez páginas** (o foco é a ferramenta e o que ela faz); ela fica só em `/tecnologia/sar/#optico-e-sar`. Imagem com 1400 px reais ou mais. A página não comenta se as imagens são reais ou se as empresas são criadas: só mostra o caso, e a legenda diz o lugar da imagem. Sempre que houver caso publicado, usar o caso real, com etiqueta "Caso real", logo branca e link (7º item do exemplo; hoje Tokio Marine, Transport for NSW e Jane Goodall Institute); nunca pôr a etiqueta em situação criada. Em "Tecnologia com experiência comprovada", cada organização leva a logo branca (`LOGO` no `aliancas.js`) e mostra **quem é e sua importância** (`ORG`, pedido do responsável em 23/12/2026, "isso é estratégico"): frase de apresentação, três dados publicados, o caso e dois links (fonte do caso e página oficial da organização). Caso novo precisa da entrada em `ORG`; o `validar.cjs` confere. Os casos do Rio Grande do Sul saíram; o do Acre fica em `certificacao-esg` (decisão do responsável, 22/12/2026). Plano de implantação, piloto e o aviso final saíram das páginas. As etapas repetidas e a comparação com imagens simuladas saíram.

### Tecnologia — `/tecnologia/` (página única desde 05/12/2026)

`/tecnologia/sar/` reúne todo o conteúdo de Tecnologia numa página só (`techSarPage` em `site.js`): topo em vídeo,
números, barra fixa de capítulos e cinco capítulos separados por faixas de vídeo (`tx-hero-band`):
01 Tecnologia SAR (`#sar`), 02 Constelação ICEYE (`#constelacao-iceye`), 03 Imagens e dados (`#imagens-dados`),
04 Aprenda SAR (`#inteligencia-geoespacial`) e 05 Acesso e APIs (`#integracoes-apis`). O conteúdo continua no `DEF_USE`
(chaves `tec-<slug>`, mídias em `midia/tecnologia/<slug>/`); o guia de dados e o tutorial do SaVoir ficam inteiros num
bloco que abre ao clicar ("Ler o guia completo", "Ver o tutorial completo"), e âncoras para trechos dentro dele o abrem
sozinhas. Os endereços antigos (`/tecnologia/constelacao-iceye/`, `/imagens-dados/`, `/inteligencia-geoespacial/`,
`/integracoes-apis/`) redirecionam (301, `_redirects`) para o capítulo, e links antigos com âncora levam ao trecho certo.
**Óptico x radar (22/12/2026, pedido do responsável):** logo depois do título do capítulo 01 entra `#optico-e-sar`, feito por `tecnologia/optico-sar.js` (carregado no HTML da página, PT e ES no próprio arquivo): Buenos Aires em largura total, com divisória para arrastar entre o óptico CBERS-4A/INPE (2 m, de dia, com nuvens) e o radar ICEYE Open Data (2h27 da madrugada). **O óptico precisa ser de alta resolução** (nada de Sentinel-2 borrado): a mensagem é que mesmo o melhor óptico depende de sol e céu limpo. Imagens em `midia/tecnologia/sar/comparacao-ba-*.webp`, geradas por `docs/tools/optico-sar-par.py`. É o único lugar do site com essa comparação.
`/tecnologia/` continua a página própria (support.js). Falta a Plataforma LOVAC (precisa de informações da própria LOVAC).

### Estudos de caso — `/cases/` (7 páginas; 56 estudos existem em `/cases/<slug>/`)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Todos os estudos | `/cases/` | existe |
| Brasil | `/cases/brasil/` | adiada: estudos do Brasil virão como matérias exclusivas |
| América do Norte | `/cases/america-do-norte/` | existe |
| Europa | `/cases/europa/` | existe |
| América Latina | `/cases/america-latina/` | existe |
| Ásia | `/cases/asia/` | existe |
| Oceania | `/cases/oceania/` | existe |

Os estudos vêm do array `CASES` em `site.js`; a região está no campo `eyebrow`. América
Latina reúne México, Honduras e Porto Rico; América do Norte fica com EUA e Canadá. As páginas de região
usam `casesIndex(regiao)` e `CASE_REGIONS` (região tirada do `eyebrow`); o índice tem filtros por região.

### Recursos — `/recursos/` (5 páginas; Artigos existe)

Recursos e Artigos estão ocultos no menu. Por decisão de dez/2026, as páginas do site não mostram
blogs nem artigos (nem chamadas, listas ou links para eles), para cada página tratar só do seu
assunto; as páginas `/recursos/artigos/<slug>/` continuam no ar, fora da navegação.

| Página | URL-alvo |
|---|---|
| Artigos | `/recursos/artigos/` (existe; `/recursos/` mostra o mesmo índice) |
| Relatórios técnicos | `/recursos/relatorios-tecnicos/` |
| Publicações científicas | `/recursos/publicacoes-cientificas/` |
| Materiais institucionais | `/recursos/materiais-institucionais/` |
| Perguntas frequentes | `/recursos/perguntas-frequentes/` |

Artigos: cada artigo do blog da ICEYE vira `/recursos/artigos/<slug>/` (slug da ICEYE em ASCII),
com texto completo em EN e PT e as mídias em `midia/artigos/<slug>/`. Os dados ficam no `DEF_USE`
com `parent: "artigos"`, `slug`, `date` e `meta`; o índice (`articlesIndex` em `site.js`) ordena
por data. 

Os PDFs dos estudos (`pdf-cases/`) são candidatos a Relatórios técnicos.

### Empresa — `/empresa/` (4 páginas)

| Página | URL-alvo | Situação hoje |
|---|---|---|
| Sobre a LOVAC | `/empresa/` | existe |
| Parceria ICEYE | `/empresa/parceria-iceye/` | falta |
| Programa de parceiros | `/empresa/programa-de-parceiros/` | falta |
| Contato | `/contato/` | **não abre página (regra fixa):** todo link de contato (`/contato/`, `/#contact`, `mailto:`, contato da ICEYE) abre o modal centralizado de `contact-form.js`, em todas as páginas, inclusive na home. Quem acessa `/contato/` direto vai para `/?contato` (home com o modal aberto). Link que aponta para `#contact` sem ser contato leva `data-no-modal` |

### Páginas de apoio (fora do menu, ligadas a partir das páginas do mapa)

- `/projetos/<slug>/` — páginas de projeto: `nasa`, `nokia`, `ucrania`, `otan`, e os governos
  `alemanha`, `polonia`, `finlandia`, `suecia`, `paises-baixos`, `portugal`, `grecia`,
  `australia`, `noruega`, `emirados-arabes` (dados em `GOV_PROJECTS`, função `govProjectPage`).
  São abertas pelos brasões da página Governos e defesa civil.
- **Páginas de relação com empresas, órgãos e parceiros (dez/2026):** cada cliente ou parceiro da ICEYE tem
  `/projetos/<slug>/` (mesmo modelo `govProjectPage` dos países: topo, matéria na íntegra em `materia.json`,
  números, fontes e faixa de contato; empresas levam `corp:1`, eyebrow LOVAC CORPORATE e contato corporativo;
  sem brasão, o topo usa o logo em branco). Os dados ficam em `docs/projetos-org/<slug>.json` e
  `python3 docs/tools/projetos/build.py` gera tudo: `projetos/<slug>/index.html` e `materia.json`, os logos em
  `logos/<slug>.*` (baixados do site da ICEYE), o bloco `/*ORG:START*/…/*ORG:END*/` do `site.js`
  (`GOV_PROJECTS`, `ORG_LINK`, `ORG_TABLE`, `ORG_STRIPS`) e as traduções em `textos-extra-es.json`
  (depois, gere o `lang-es.js` e pré-renderize `clientes-parceiros`). `ORG_TABLE` acrescenta linhas à tabela de
  Clientes e parceiros sem mudar o layout; `ORG_LINK` faz cada logo das faixas levar à página da relação.
- **Índice de projetos — `/projetos/` (dez/2026):** `projectsIndex()` lista todas as relações (`GOV_PROJECTS` + `PROJ_EXTRA`
  para NASA e Nokia) em cards (`projCard`, logo ou brasão sobre a imagem), com filtro por tema (`/projetos/?tema=<tema>`,
  rótulos em `PROJ_THEMES`; temas de cada página em `PROJ_TOPICS`, gerado pelo `build.py` a partir dos `topics`). Toda página
  de projeto termina com **Projetos relacionados** (`projRelated`, três projetos que compartilham temas) e o botão "Todos os
  projetos". Na tabela de Clientes e parceiros, nome, logo e "Ver projeto" de cada linha levam à página da relação
  (`orgRowLink`: `ORG_LINK` pelo nome, `ORG_DLINK` pelo domínio, governos pela página do país).
- **Logo no topo escuro das páginas de projeto:** o topo usa o logo em branco. Logo com fundo chapado (OTAN, G42, Spire, BAE...)
  viraria um retângulo branco; para esses existe `logos/branco/<slug>.png` (branco com fundo transparente), que o `build.py`
  grava como `logoW` e o topo usa sem filtro. Logo novo com fundo chapado precisa da versão em `logos/branco/`.
- **NASA e Nokia** seguem o mesmo modelo das demais relações (`GOV_PROJECTS.nasa` e `GOV_PROJECTS.nokia`, logo após
  `/*ORG:END*/`; o vídeo da Nokia entra pelo campo `after`). `nasaPage()`/`nokiaPage()` não são mais usadas nas rotas.
- **Nomes de organizações não se traduzem (regra fixa):** empresas, órgãos e instituições aparecem com o nome oficial em PT e
  ES (ex.: International Charter, FEMA, IHI Corporation); só países são traduzidos, e OTAN/PNUD usam a sigla oficial.
  `docs/tools/projetos/nomes.py` corrige os textos e o `build-es.py` protege esses nomes no `lang-es.js`.
- **Logos de organizações:** arquivo em `logos/<slug>.(svg|png|webp|jpg)`; o `build.py` usa automaticamente (`have()`), e a
  tabela usa `localPartnerLogos`. Linhas só da tabela (sem página) ficam em `docs/projetos-org/_tabela.json`.
- **`sitemap.xml` e `robots.txt`:** gerados por `python3 docs/tools/sitemap.py` (todas as pastas com `index.html`, sem
  redirecionamentos nem setores ocultos). Rode de novo ao criar ou remover páginas.
- **Faixas brancas por tema:** `ORG_STRIPS[caminho]` (gerado pelo `build.py` a partir dos `topics` de cada
  relação e das listas `BASE_GOV`/`BASE_ORG`) é aplicado por `lvWho()` depois de cada `render()`: acrescenta quem
  falta na faixa `.uc-nat` da página ou cria a faixa logo abaixo do topo. Relação nova entra pelo JSON + build.
- **Logos (regra fixa, pedido do responsável em 05/12/2026):** nas faixas brancas "Quem já usa", logos de empresas e
  instituições em **preto e branco** (CSS `grayscale` em `.lv-nat-logos`); brasões de países **coloridos**. Versão branca só
  sobre fundo escuro (topo das páginas, `cu-cli`, citações em fundo escuro). Nomes sem logo aparecem escritos, sem sobrepor
  (no computador a faixa de logos quebra em linhas e fica centralizada).
- `/setores/<segmento>/<slug>/` — páginas de aplicação com o conteúdo completo da página
  correspondente da ICEYE, na mesma ordem, em EN e PT (dados em `DEF_USE` no `site.js`; mídias
  copiadas em `midia/<segmento>/<slug>/`). Modelos: `useCasePage` (casos de uso ISR),
  `useAppPage` (aplicações: óleo, gelo), `useExPage` (exercícios) e `useBlkPage` (por blocos, para
  as demais). Defesa: `padrao-de-vida`, `fronteiras`, `seguranca-maritima`, `portos`,
  `ordem-de-batalha`, `alvos-e-danos`, `derramamento-de-oleo`, `gelo-marinho`,
  `exercicios-militares`, `missoes-soberanas`, `sistema-isr`, `isr-cell`, `modos-de-imagem`,
  `copernicus-seguranca`, `modo-dwell`, `gen5`, `dados-sar`, `federacao`, `connect`,
  `software-de-inteligencia`. Defesa civil: `resposta-a-desastres`, `enchentes`,
  `impacto-de-enchentes`, `furacoes`, `monitoramento-persistente`,
  `monitoramento-persistente-tecnologia`, `monitoramento-persistente-visao`, `solucoes`. Meio ambiente:
  `desmatamento`, `copernicus`, `dados-abertos`, `esa-tpm`, `blue-horizons`. Seguros: `enchentes`, `incendios`
  (chaves internas `seguros-enchentes` e `seguros-incendios`; a rota acha a página por segmento +
  nome, campo `slug`). Vídeos originais e arquivos de trabalho ficam fora do Git (`.gitignore`);
  nenhum arquivo de mídia pode passar de 25 MB (limite do Cloudflare). Os cards de aplicações dos setores
  (`SECTOR_APPS`) levam à âncora exata dessas páginas. Os artigos do blog da ICEYE estão em
  `/recursos/artigos/`. "Request a demo" vira "Fale com nossa equipe".
- `/clientes-parceiros/` — lista (tabela) de clientes e parceiros da ICEYE, com busca e filtros;
  cada país tem âncora (`#alemanha`...). Item próprio no menu, **Clientes e parceiros** (com submenu de projetos), logo depois de Setores. Os logos ficam no próprio site (`logos/`, arquivos da raiz e `governos/`), mapeados em
  `localPartnerLogos` (`site.js`); quem não tem logo aparece com o nome escrito. Órgãos de governo sem logo próprio usam o brasão nacional. Os logos têm o mesmo peso visual
  porque cada um é dimensionado pela área do desenho (`LOGO_BOX` em `site.js`, medido com
  `docs/tools/logo-box.js`); logo novo sem medida aparece no tamanho padrão. A página é
  **pré-renderizada**: depois de mudar o `site.js`, o `menu.js` ou o conteúdo dela, rode
  `node docs/tools/prerender.js clientes-parceiros`.
- `/premios/` — **Prêmios e reconhecimentos (dez/2026):** `awardsPage()` no `site.js`, com dados em `AWARDS` (prêmios: marca/selo,
  categoria, quem entrega, o que é, por que importa, página oficial, fotos) e `AW_RANKS` (rankings). Ordem: topo, faixa branca com as
  marcas das premiações, números, por que importam, histórico ano a ano, cada prêmio em detalhe, rankings, contato. A home (`#premios`,
  cópia estática em `index.html`) e Seguros (`lvAwards`, só os prêmios `seg`) levam a ela. **Regra fixa (pedido do responsável em
  07/12/2026):** todo prêmio aparece com a marca ou o selo e com link para a página oficial; prêmio novo entra em `AWARDS`, na home, no
  slide (`docs/Apresentação LOVAC ICEYE/07 Prêmios e reconhecimentos/`) e no `textos-extra-es.json`. Imagens em `midia/premios/`.
- `/entrada/` — tela só com o logo (sem menu); definir se continua.

## Posicionamento

- **Frase:** "Inteligência territorial para proteger ativos, antecipar riscos e orientar decisões."
- **Assinatura:** "Tecnologia ICEYE. Inteligência LOVAC."
- A LOVAC não é só desastres naturais ou meio ambiente: a comunicação cobre negócios,
  segurança e gestão pública.
- A visão estratégica completa (oportunidade de longo prazo, prioridades comerciais,
  ressalvas) está em `docs/estrategia.md`, **documento interno que nunca vai para páginas do
  site**. Onde cada parte do posicionamento entra no site ainda está em definição.
- Os 13 segmentos comerciais (alvos de prospecção, contatos, receita e notas estratégicas) estão
  em `docs/segmentos-comerciais.md`, também interno; o conteúdo público fica em `industryData`.

## Arquivos internos

O Cloudflare publica a raiz do repositório. `functions/_middleware.js` (com `_routes.json`)
devolve 404 para `CLAUDE.md`, `README.md`, `docs/`, `package.json`, `vercel.json` e
`api/contact.js`. Qualquer novo arquivo interno vai em `docs/` ou entra nessa lista.

## Decisões de conteúdo já tomadas
- **Bancos segue a página da ICEYE, no padrão das páginas de setor (regra fixa, pedido do responsável em 14/12/2026):** `/setores/bancos/`
  usa **só a sequência e os textos de https://www.iceye.com/solutions/banking**, montados com os blocos comuns do `corpPage`, como Energia:
  topo com "Quem já usa a tecnologia ICEYE" (Cotality, AXA, Swiss Re, as organizações da página da ICEYE; logos alinhados à esquerda,
  `clients.left`) → Como os principais bancos usam os dados (`uses`, logo abaixo do topo, pedido de 14/12/2026) + cinco diferenciais (`feats`)
  num só bloco de 10 cards em 5 colunas (`cols:5`), textos sintéticos de ~145 caracteres (pedido de 14/12/2026) → vídeo
  (`CORP_EXTRA.bancos.film`, posição por `filmAfter`) → Da projeção de riscos à comprovação dos impactos (`two`) → Observação sob nuvens e fumaça / Identifique garantias e tomadores (`pair`)
  → ilustração SAR → 450+ / 40+ / 40+ → relatórios de
  enchentes → projetos do setor (`CORP_EXTRA.bancos.projs`) → Fale com nossos especialistas. As notícias relacionadas da ICEYE ficam de fora
  (regra de não mostrar blog/notícias). A ordem fica em `bancosData(o)` (logo antes de `corpPage`). Os renderizadores e animações das
  versões anteriores (`auth`, `impact`, `ps`, `apps`, `tech`, `rel`, `mgsec`/`bkMgSvg`) continuam no `site.js`, sem uso.
- **Textos do mesmo tamanho na mesma seção (regra fixa, pedido do responsável em 14/12/2026):** em toda seção com vários cards,
  itens ou colunas, os textos equivalentes (títulos com títulos, descrições com descrições) têm o mesmo número de caracteres
  (diferença de até ~10%), escritos de forma sintética, em PT, EN e ES. Vale para textos novos e para os que forem alterados.
- **Formulário comercial por setor (14/12/2026):** a página define `window.LV_FORM = {setor, t, s, i:[...]}` (pares `[pt, en]`); o
  `contact-form.js` acrescenta só a lista "Qual é o seu interesse?"; sobretítulo, título e subtítulo do modal ficam **sempre os
  padrões** em todas as páginas (pedido do responsável em 16/12/2026; `t` e `s` não são usados). Bancos mantém a lista. O envio leva `setor`,
  `interesse` e `pagina`, que o `functions/api/contact.js` põe no assunto e no corpo do e-mail. Sem `LV_FORM`, o modal é o padrão.
- **Uma página por assunto (regra fixa):** o mesmo tema não fica em duas páginas. Queimadas e Incêndios florestais viraram uma página só (`/solucoes/queimadas/`): os blocos de `DEF_USE.incendios` entram nela pelo campo `blk` de `SOL_HUBS` (`useCasePage(chave,{noHero:1,blocks})`), depois das soluções, sem o topo nem as chamadas de contato repetidas.
- **Vídeos no corpo das páginas (regra fixa, dez/2026):** todo vídeo abaixo do topo ocupa a largura da página, quebrando a sequência dos blocos (`lvVideos` em `site.js`, roda depois de cada `render()`). Vídeo de conteúdo (com controles ou sem loop) vai na largura toda logo depois do texto; animação em loop ao lado de texto curto (até ~560 caracteres) vira faixa com o texto por cima, no estilo do topo; texto longo fica antes e o vídeo vem abaixo. Barra discreta no canto: play/pausa, progresso, tempo e ícone de som (o ícone some se o vídeo não tem áudio). Os vídeos tocam ao chegar na rolagem (metade visível) e pausam ao sair; os de conteúdo tentam começar com som. O navegador só libera som depois do primeiro clique ou toque na página: até lá o vídeo toca mudo e o ícone de som pisca; o primeiro clique liga o som. Ficam de fora: vídeos de topo, pares de vídeos lado a lado (`cu-two`), vídeos do YouTube e **vídeos com rótulos, mapas, números ou datas gravados na imagem**, que ficam no formato original, com o texto ao lado (lista de arquivos no `lvVideos`: aeródromo, naval, Golfo de Omã, Mar do Norte, Finlândia, bases, infraestrutura e tanques de Roterdã). Vídeo novo com marcações gravadas entra nessa lista.

- **Texto corrido (regra fixa, 06/12/2026):** parágrafos alinhados à esquerda ficam **justificados** e com um espaço entre parágrafos, em todas as páginas. Quem aplica é o `menu.js` (bloco final: classes `lv-just` e `lv-pgap`, para parágrafos de 160+ caracteres com 300 px ou mais de largura, fora de topo, menu, rodapé, citações e faixas de contato); nas matérias de projeto também há a regra `.lvm-materia .lvm-art p` no `site.js`. Sem hifenização (corta palavras em português com regras do inglês).
- **Filme de estudo de caso (Soluções):** campo `film` em `SOL_HUBS` (`id`, `v`, `poster`, `src`, `k`, `t`, `p`, `sl`, `cap`) mostra, logo depois de Como funciona, o estudo com texto, link da fonte e o vídeo completo (com entrevista, som e controles). Primeiro: Monitoramento marítimo, tráfico de petróleo detectado do espaço (C4ADS e Windward, vídeo de Eric Jensen, ICEYE US), em `/solucoes/monitoramento-maritimo/#trafico-de-petroleo`; o topo dessa página usa só as cenas desse vídeo, sem a entrevista.
- **Textos da ICEYE no alto (regra fixa, 07/12/2026):** os textos mais vendáveis e explicativos da página da ICEYE (frase principal, vídeo explicativo, "por que a ICEYE", quem atendemos) ficam logo abaixo do topo das páginas da LOVAC. Nas Soluções, o campo `top` de `SOL_HUBS` (`{k: chave do DEF_USE, only: [ids dos blocos, na ordem]}`) traz esses blocos antes de Dados estratégicos (todas as 9 Soluções desde 07/12/2026). Com página ISR (sem `blocks`, ex.: `fronteiras`, `seguranca-maritima`), entram desafio, como funciona e resultados da ICEYE, e o Como funciona próprio da LOVAC sai para não repetir; `v`/`vp`/`vk`/`vt` acrescentam um vídeo da ICEYE ao fim do bloco. Nas páginas de setor (`corpPage`), o bloco `film` põe o vídeo explicativo da ICEYE logo abaixo do topo e o bloco `projs` ("Exemplos de aplicação") lista páginas de projeto do setor antes do contato; Petróleo e gás tem os dois no próprio `CORP_USE`, e Bancos, Seguros, Energia, Portos e Imobiliário recebem pelo mapa `CORP_EXTRA` (logo antes de `corpPage`). Nas páginas de governo (Governos e defesa civil, Defesa, Defesa civil, Meio ambiente, Gestão pública), o mesmo vídeo + exemplos de aplicação entram pelo `SEG_EXTRA`/`lvExtra()` (roda antes do `lvWho`; o vídeo fica depois da faixa de países).
- **Topo sem botão de contato (regra fixa, 07/12/2026):** só a home tem o botão "Fale com nossa equipe" no topo; nas demais páginas o `lvNoHeroCta()` (roda no `render()`) tira do primeiro bloco todo link de contato (`#contact`, `/contato`, `mailto:`). O contato fica na faixa `lvContact` do fim.
- **Página enriquecida com conteúdo do site (`PG_ENRICH`/`lvEnrich()`):** por caminho, insere seções já existentes de uma Solução (`hub`: faixa Quem já usa, `sh-stats`, `sh-flow`, `sh-proof`, `sh-q`), blocos de outra página `DEF_USE` (`[chave, id]`) depois do bloco indicado em `after`, e os projetos (`projs`) antes de Outros riscos. Hoje: `/setores/defesa-civil/enchentes/` (resultados publicados, ciclo da enchente, Storm Babet, prêmios, estudos de caso, depoimentos e 9 projetos públicos de enchente).
- **Prêmios (07/12/2026):** um só formato em todo o site, o do bloco `premios` de Seguros > Enchentes ("Desempenho premiado em que você pode confiar", selos com legenda). `lvAwards()`/`AW_AT` coloca o bloco (fundo escuro, como em Seguros > Enchentes) em Seguros (logo abaixo de "Dados observados para avaliar riscos e sinistros") e em Soluções > Enchentes; Defesa civil > Enchentes recebe pelo `PG_ENRICH`; nas três páginas de Enchentes o `lvAwUp()` sobe a seção para logo abaixo do topo e das faixas de marcas (o cliente vê os prêmios antes do resto); a home tem a mesma seção em HTML estático (`#premios`, `lv-awh`), com todos os prêmios de `AWARDS` (mais recentes primeiro). Cada selo leva à página oficial do prêmio e o bloco termina com o link para `/premios/` (página própria, `awardsPage`).
- **Imagens de fundo das aplicações (segmentos):** cada faixa de `sectorAppsSection` usa a imagem de `SECTOR_IMGS[slug]` (na ordem das aplicações). Hoje: Defesa, Defesa civil, Meio ambiente e Gestão pública (todas as faixas com imagem). Faixa sem imagem fica com fundo liso.
- **Na prática antes das soluções (Soluções):** campo `exUp` em `SOL_HUBS` sobe a seção Na prática (`ex`) para logo antes das soluções (`#aplicacoes`), com fundo branco (`sh-ex-w`). Hoje: Monitoramento marítimo (pedido do responsável em 07/12/2026).
- **Faixa de vídeo no meio da página (Soluções):** campo `band` em `SOL_HUBS` (`v`, `poster`, `k`, `t`, `p`, `u`, `b`, `n`, `nl`, `ic`) desenha um vídeo de largura total, no estilo do topo, entre Como funciona e as soluções. Só vídeo de cena (sem entrevista nem legenda gravada). Primeira: Queimadas (mapa de danos de Los Angeles).

- **Estrutura das páginas:** toda página de setor ou segmento abre com as principais soluções
  logo abaixo do topo (cards ou lista de aplicações); textos de contexto, números e demais seções
  vêm depois. Ex.: Bancos ("Como os principais bancos usam..."), Defesa ("Tudo o que o radar por
  satélite faz pela defesa").
- **Países logo abaixo do topo (regra fixa):** em toda página que mostra países (brasões ou
  cards de nações), essa faixa vem imediatamente abaixo da imagem ou vídeo do topo, antes de
  qualquer outra seção.
- **Links para seções (regra fixa):** se o assunto tem página própria, o link leva ao topo dessa
  página; trecho no meio da página (âncora `#`) só para assunto sem página própria. Nos cards de
  aplicações (`sectorAppsSection`), o primeiro card que leva a cada página vai para o topo e os
  demais para o trecho. Toda âncora abre com o título da seção logo abaixo do menu
  (`scroll-margin-top`), nunca no meio da tela.
- **Contato (regra fixa):** toda chamada para falar com a equipe usa a mesma faixa da página
  Defesa: `lvContact(sobretítulo, título, texto, botão)` em `site.js` (imagem de fundo do satélite,
  mesma altura, botão para `/contato/`). Uma faixa por página (o `render()` remove as repetidas).
  Chamadas que não são contato (baixar e-book, ler estudo) continuam no formato próprio.
- **Uma página por relação (regra fixa):** cada relação da ICEYE com um país ou uma empresa tem
  página própria, com os serviços prestados em detalhe e os benefícios para o cliente. Países em
  `/projetos/<pais>/` (`GOV_PROJECTS`; o campo `ext` acrescenta seções com `govExt`: números,
  formas de trabalhar, benefícios, marcos e estudos de caso). Se a ICEYE tiver página do país
  (ex.: `iceye.com/au`), todo o conteúdo dela entra na página. Feito: Austrália (dez/2026).
- **Quem já usa (regra fixa):** toda página de solução ou setor traz os governos, parceiros e
  clientes ligados ao assunto, com as marcas: brasões em uma faixa (Governos) e logos em outra
  (Empresas e instituições), como em Seguros. Essas faixas são **sempre brancas** (fundo branco, brasões e logos com os nomes em texto escuro fixo, também no hover), idênticas à faixa de nações da página Defesa: classes `uc-nat`, `uc-nat-cap` (legenda) e `uc-nat-row` (brasões com nome), logos em `uc-nat-row lv-nat-logos`; nada de título grande, divisórias ou fundo escuro. Só entra quem tem relação publicada com o tema
  (`GOV_PROJECTS`, `clientes-parceiros`, estudos de caso). Nas páginas de Solução, o brasão leva à página do país no nosso site (`/projetos/<pais>/`, com a matéria da relação); só vai para `clientes-parceiros` quem não tem página própria (hoje EUA e Japão). O link para o site da ICEYE fica só em Clientes e parceiros. Logos de empresas em preto e branco; brasões coloridos.
- **Grade de logos (regra fixa, 05/12/2026):** logos de empresas e instituições (`.lv-nat-logos`, `.cu-logos`, `.cu-cli`) ficam em grade de **8 por linha, células do mesmo tamanho** (4 por linha no celular), cada logo centralizado na célula. Brasões de países continuam numa linha só, com rolagem para o lado. **Uma linha só (06/12/2026):** as empresas que não estão no topo ficam numa linha com rolagem lateral e setas ‹ › (`lv-h1`).
- **Logos no topo e faixas (regra fixa, 06/12/2026, modelo da página Bancos):** as 8 marcas mais relevantes da página ficam fixas no topo,
  em branco (`lvHeroLogos` no `site.js`; na página que já tem `cu-cli` no topo, ele é completado e reordenado). A ordem segue `LV_RANK`
  (`LV_RANK_ALL`/`lvBrandRank`, 06/12/2026: NASA, Exército dos EUA, Governo dos EUA, OTAN, Allianz, Liberty Mutual, Tokio Marine e as demais grandes marcas; vale também para Clientes e parceiros e `/projetos/`) e `LV_RANK_GOV` para brasões (EUA, Alemanha...).
  A faixa branca fica com os brasões dos governos e, abaixo, as demais empresas numa linha só (`lv-h1`) que corre sozinha devagar, sem setas nem barra de rolagem (pausa com o mouse em cima; no fim volta ao início).
  Se o topo tem lugar (até 16 marcas, 2 linhas, sem o topo passar da altura da tela), todas as marcas sobem e a faixa de empresas
  não é criada; nomes sem logo e logos que ficam ruins em branco aparecem escritos em branco. Sem lugar (ex.: celular), ficam na faixa.
  Vale para toda página com faixa de logos, mesmo com uma só marca no topo. **O brasão dos EUA vem sempre primeiro** (faixas,
  índice `/projetos/` e Projetos relacionados via `projSortUS`, tabela de Clientes e parceiros).
  Selos e logos que ficam ruins em branco não sobem para o topo (`HSKIP`); logos com fundo chapado usam `logos/branco/` (`WB`); a NASA usa no topo a versão vazada `logos/branco/nasa.svg` (disco transparente com contorno).
  **Padrão (06/12/2026):** topo com as empresas em branco (todas brancas, inclusive selos como NASA, NOAA e Exército dos EUA:
  `lvWhiteLogos` força o branco dentro de `.lv-hcli`) → faixa branca das nações → faixa "Outras empresas e instituições" com as que
  não couberam no topo. Se forem poucas e couberem na linha, a faixa fica parada.
  **Posição da faixa "Outras empresas e instituições" (06/12/2026):** não fica colada às nações; fecha o bloco principal da página, com respiro
  (classe `lv-logo-mid`): em Governos, depois da faixa Gestão pública; com aplicações/soluções (`#aplicacoes`), logo depois delas (exceção: em Defesa e fronteiras e em Defesa civil, logo antes da seção de soluções/aplicações, pedido do responsável em 07/12/2026); em Seguros,
  logo abaixo do topo (pedido do responsável); nas demais, antes da faixa de contato (código no `lvLogoTables`).
- **Legenda dos brasões (regra fixa, 06/12/2026):** toda faixa de brasões de países tem a legenda "Nações que confiam sua defesa à nossa tecnologia" (aplicada pelo `lvLogoTables` do `site.js`; na home, `govsCap`). Os topos não têm botão "Explore as aplicações"/"Ver as N aplicações".
- **Logos brancos sem deformar (regra fixa, 05/12/2026):** o filtro `brightness(0) invert(1)` apaga os detalhes internos (a estátua da
  Liberty Mutual virava mancha). O `lvWhiteLogos()` do `site.js` (roda depois de cada `render()`) redesenha no canvas todo logo com esse
  filtro: partes escuras ou coloridas viram branco, partes claras viram transparentes; logo já claro fica como está e logo feito para
  fundo escuro (fundo transparente com texto branco) aparece no original. Conferência: comparar os logos brancos de todas as páginas
  (`/projetos/`, setores e soluções) antes de publicar; o `prerender.js` desfaz o redesenho antes de gravar o HTML.
- **Alinhamento das logos (regra fixa):** nas faixas de logos (`.lv-nat-logos`, `.cu-logos`, `.cu-cli`), o `fitLogoRows()` do `site.js` mede no navegador a área real do desenho de cada logo e dá a todas o mesmo peso visual, centralizadas na linha; a altura escrita no item é só referência. **Tamanho padronizado (06/12/2026):** como os brasões, cada logo cabe numa caixa fixa (largura 2,9× e altura 0,85× a base; logos muito largos ou muito altos ganham um pouco mais). Logo de letras muito cheias ganha redução no mapa `sc` do `fitLogoRows()` (hoje: Aon, AXA, IHI, Space42, MDA, Saab).
- **Depoimentos com marca (regra fixa):** todo depoimento ou citação de empresa, governo, seguradora ou instituição leva a logomarca de quem fala (governo = brasão nacional). Corporate: 5º item do array em `quotes` (`{src,h}` ou o nome em texto, se não houver logo); páginas `DEF_USE`: campo `logo` no bloco `quote`, ou automático por `qLogo` (pessoas da ICEYE → logo ICEYE; `QLOGO_COA` → brasão). Sem logo disponível, o nome aparece escrito (hoje: Juniper Re).
- **Textos com conteúdo estratégico:** páginas comerciais trazem dados publicados (com link da
  fonte), quem decide e o que precisa saber, como a entrega funciona e provas. Não repetir o que
  outra página já diz, salvo com outra abordagem. Ícones sempre do mesmo conjunto (traço 1,5,
  24×24, `SOL_ICO`/`ICO`).
- **Prova vem de estudos de caso**, não de demonstração. Não oferecer "demonstração" nem
  "mostramos o seu território": acesso aos dados só depois da contratação.
- **Nenhum estudo de caso feito no Brasil aparece no site por enquanto**; virão depois como
  matérias exclusivas. Estudos escondidos ficam com `hidden: true` em `CASES` (ex.:
  `brazil-minas-2026`, que redireciona para `/cases/`). A página Estudos de caso > Brasil
  fica fora do menu até lá.
- **Governos e defesa civil (`/setores/government/`):** segue o padrão da ICEYE (páginas
  `iceye.com/solutions/government` e `iceye.com/defense-and-intelligence`), em faixas de largura
  total no estilo das seções NASA e Nokia da home (imagem de fundo, degradê, sobretítulo, título,
  frase curta, botão contornado e um dado com ícone no canto), com pouco texto: 01 Resposta a
  desastres (faixas Enchentes, Ventos, Incêndios florestais, Desmatamento e Planejamento e gestão
  pública) e 02 Defesa e inteligência (faixas Defesa e segurança nacional e Missões soberanas).
  Sem as seções de estudos de caso e de programas (removidas em 02/12; os governos ficam em
  Clientes e parceiros). Os três benefícios ficam centralizados acima de 01. A faixa de brasões continua; a faixa "Outras empresas e instituições" fica logo depois da faixa Gestão pública (fim de 01 · Resposta a desastres). Não citar o
  mercado brasileiro nessa página.
- **Marcas de governos:** sempre o brasão nacional, no mesmo formato (`governos/<pais>.webp`,
  licenças em `governos/LICENSES.md`). Nunca misturar brasão, bandeira e logotipo na mesma faixa.
  Não usar Brandfetch (bloqueia uso direto e as imagens somem).
- **Textos de projetos e parcerias:** escritos a partir dos comunicados oficiais em inglês da
  ICEYE ou das instituições, com link para a fonte. Números só os publicados.
- **Fontes:** o link de cada organização (botão "Consultar" em `clientes-parceiros`, mapa
  `OFFICIAL` em `site.js`) vai para a matéria no site da própria organização ou do parceiro
  do projeto; sem matéria oficial conferida, fica o comunicado da ICEYE. Matérias extras de um
  projeto entram como fontes na página do projeto (`src` em `GOV_PROJECTS`). Só entram links
  abertos e conferidos.
- Relação LOVAC ↔ ICEYE: assinatura "Tecnologia ICEYE. Inteligência LOVAC."; não afirmar
  exclusividade (a abrangência do contrato não foi verificada).
- Segmentos com respaldo comercial nas soluções publicadas pela ICEYE: bancos, seguros,
  enchentes e desmatamento. Nos demais, descrever aplicações sem prometer resultados
  comprovados até haver validação técnica e comercial.

## Pendências conhecidas

1. Formulário de contato: a função já existe; falta cadastrar `RESEND_API_KEY` e `CONTACT_TO`
   no painel do Cloudflare Pages (até lá, o envio responde "não configurado").
2. Página 404: `404.html` (define `window.LV404` e o `site.js` mostra `notFoundPage`). O Cloudflare a serve
   para endereços sem arquivo; por isso toda URL nova precisa do seu `index.html`.
3. Logos oficiais das empresas sem logo no site da ICEYE vêm da Wikimedia Commons (dez/2026: Rheinmetall, IHI, Nokia,
   Esri, Allianz, Liberty Mutual, Saab, Safran e outros; lista em `LOCAL_LOGO`/`BASE_ORG` do `build.py`). Quem ainda
   não tem logo aparece com o nome escrito. Nenhuma página usa mais o Brandfetch.
