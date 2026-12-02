// Esconde do público os arquivos internos do repositório (o Cloudflare Pages publica a raiz
// inteira). _routes.json limita esta função a estes caminhos, então as páginas do site não
// passam por ela.
const BLOQUEADOS = [/^\/CLAUDE\.md$/i, /^\/README\.md$/i, /^\/docs(\/|$)/i, /^\/package(-lock)?\.json$/i, /^\/vercel\.json$/i, /^\/api\/contact\.js$/i];

export async function onRequest({ request, next }) {
  const path = new URL(request.url).pathname;
  if (BLOQUEADOS.some((r) => r.test(path))) return new Response("Not found", { status: 404 });
  return next();
}
