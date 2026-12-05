# Textos do site em português (revisão editorial)

Exportados em 05/12/2026 de `site.js`, `index.html` (home), `menu.js`, `support.js`, `contact-form.js` e `404.html`.
São 6.332 textos únicos, cada um com um código `[T0000]`, agrupados por página na ordem em que aparecem.

| Arquivo | Conteúdo |
|---|---|
| 00-comuns.md | menu, rodapé, contato e trechos repetidos em várias páginas |
| 01-home.md | página inicial |
| 02-solucoes.md | as 9 páginas de Soluções |
| 03-setores.md | setores e divisões |
| 04-aplicacoes.md | páginas de aplicação dentro dos setores |
| 05-tecnologia.md | Tecnologia |
| 06-estudos-de-caso.md | estudos de caso |
| 07-clientes-projetos-empresa.md | Clientes e parceiros, projetos por país, Empresa |
| 08-artigos.md | artigos (fora do menu) |
| 09-sem-pagina.md | textos que não aparecem em nenhuma página hoje (opcional) |

Regras de edição: ver o comentário no topo de cada arquivo. Na volta, cada `[T0000]` é trocado no
código pelo texto revisado (mapa interno em `_mapa.json`) e a versão em inglês é refeita a partir dele.
Scripts: `docs/tools/textos/` (extract.py → render.js → build.py).
