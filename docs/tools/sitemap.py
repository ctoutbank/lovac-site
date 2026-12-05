#!/usr/bin/env python3
# Gera sitemap.xml e robots.txt na raiz a partir das pastas com index.html.
# Rode de novo sempre que criar ou remover páginas: python3 docs/tools/sitemap.py
import os,re,datetime
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');R=os.path.normpath(R)
BASE='https://lovac.space'
SKIP_DIR={'.git','docs','node_modules','functions','api','midia','logos','governos','pdf-cases','tx','entrada','contato'}
HIDDEN=re.findall(r'"([a-z-]+)"',re.search(r'HIDDEN_SECTORS=\[([^\]]*)\]',open(os.path.join(R,'site.js')).read()).group(1))
redir=set()
for l in open(os.path.join(R,'_redirects')):
    a=l.split()
    if a and ':' not in a[0]:redir.add(a[0].rstrip('/')+'/')
urls=[]
for dp,dn,fn in os.walk(R):
    rel=os.path.relpath(dp,R).replace(os.sep,'/')
    top=rel.split('/')[0]
    if rel!='.' and (top in SKIP_DIR or top.startswith('.')):dn[:]=[];continue
    if 'index.html' not in fn:continue
    u='/' if rel=='.' else '/'+rel+'/'
    if u in redir:continue
    if u.startswith('/setores/') and u.strip('/').split('/')[-1] in HIDDEN and u.count('/')==3:continue
    urls.append(u)
def pri(u):
    if u=='/':return '1.0'
    if u.count('/')==2:return '0.9'
    if u.startswith(('/solucoes/','/setores/','/projetos/','/clientes-parceiros/')):return '0.8'
    return '0.6'
today=datetime.date.today().isoformat()
urls.sort(key=lambda u:(u!='/',u))
x=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
x+=['<url><loc>'+BASE+u+'</loc><lastmod>'+today+'</lastmod><priority>'+pri(u)+'</priority></url>' for u in urls]
x.append('</urlset>')
open(os.path.join(R,'sitemap.xml'),'w').write('\n'.join(x)+'\n')
open(os.path.join(R,'robots.txt'),'w').write('User-agent: *\nAllow: /\nDisallow: /docs/\nDisallow: /api/\n\nSitemap: '+BASE+'/sitemap.xml\n')
print('urls',len(urls))
