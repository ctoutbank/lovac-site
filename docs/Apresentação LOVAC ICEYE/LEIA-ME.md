# Apresentação LOVAC ICEYE

Material reunido do site lovac.space para montar a apresentação (carta FEDERASUL em `docs/textos/carta-federasul.md`).
Esta pasta fica em `docs/`, que **não aparece no site** (o Cloudflare devolve 404 para `docs/`).

| Pasta | Conteúdo |
|---|---|
| `01 Logos citadas no texto/Original` | As marcas citadas na carta, nos mesmos arquivos usados no site, com nome legível (NASA, Governo dos EUA, U.S. Space Force, NRO, NOAA, Exército dos EUA, OTAN, Alemanha, Rheinmetall, Polônia, Finlândia, Suécia, Países Baixos, Portugal, Grécia, Emirados, Space42, Japão, IHI, Austrália, Noruega, NVE, Swiss Re, AXA, Sompo Japan, Tokio Marine, ESA, Califórnia (Cal OES), ICEYE, LOVAC) |
| `01 Logos citadas no texto/Branco` | As mesmas marcas em branco, PNG com fundo transparente, para fundo escuro |
| `02 Todas as logomarcas/Original` | Todas as logomarcas do site: empresas e instituições, brasões de países, ICEYE e LOVAC |
| `02 Todas as logomarcas/Branco` | Versão branca de cada uma (PNG transparente) |
| `03 Vídeos` | Todos os vídeos do site, na mesma estrutura de pastas do site (`midia/...`); em `externos/`, o vídeo que o site carrega do site da ICEYE |
| `04 Imagens do site` | Todas as imagens guardadas no site (fotos, ilustrações, capas de vídeo, páginas dos estudos de caso), na mesma estrutura de pastas |
| `05 Imagens externas usadas no site` | Imagens que o site carrega de outros endereços (quase todas do site da ICEYE; também NASA e Wikimedia), separadas por domínio |
| `06 Discurso no Parlamento Europeu (SOTEU 2026)` | Texto do slide, prints do discurso, marca e vídeo |
| `07 Prêmios e reconhecimentos` | Texto do slide (histórico e fontes), selos e imagens dos prêmios e marcas das premiações (original e branco) |
| `08 Califórnia (Cal OES)` | Texto do slide, logo oficial do Cal OES (original e branco) e imagem do comunicado da ICEYE |

## Como as versões brancas foram feitas

- Onde o site já tem uma versão branca própria (`logos/branco/`: NASA, OTAN, Exército dos EUA, BAE, G42, Spire, SSC e outras), foi usada essa.
- As demais foram geradas com o mesmo processo que o site usa no topo das páginas (`lvWhiteLogos`): partes escuras ou coloridas viram branco, partes claras viram transparentes.
- Brasões de Alemanha, Finlândia, Japão e Noruega foram feitos pelo contorno (linhas escuras em branco), porque o processo comum virava uma mancha; Ucrânia, pelo tridente dourado.
- Pela regra do site, brasões aparecem **coloridos**; as versões brancas servem para slides de fundo escuro.

## O que não está aqui

- Carta Internacional Espaço e Grandes Desastres: o site não tem logo dela (aparece escrita).
- `Iceye_Satcom_16-9.mp4` (site da ICEYE): passa de 25 MB, limite de arquivo do Cloudflare.
- Vídeos originais de trabalho que ficam fora do Git (`.gitignore`).
