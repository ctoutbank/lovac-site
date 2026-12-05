import json,re,os,sys
S=sys.argv[1];OUT='/home/user/lovac-site/docs/textos/'
os.makedirs(OUT,exist_ok=True)
ents=json.load(open(S+'/tx/ent.json'));pages=json.load(open(S+'/tx/pages.json'))
def norm(s):return re.sub(r'\s+',' ',s).strip().lower()
def plain(t):return norm(re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',t))
P={u:norm(v) for u,v in pages.items() if u not in('/entrada/','/setores/defesa-civil/incendios/')}
titles={u:(pages[u].split('\n',1)[0].strip() or u) for u in P}
GROUPS=[('00-comuns','Textos comuns (menu, rodapé, contato e trechos repetidos em várias páginas)'),
('01-home','Página inicial'),('02-solucoes','Soluções'),('03-setores','Setores'),
('04-aplicacoes','Páginas de aplicação (dentro dos setores)'),('05-tecnologia','Tecnologia'),
('06-estudos-de-caso','Estudos de caso'),('07-clientes-projetos-empresa','Clientes e parceiros, projetos e empresa'),
('08-artigos','Artigos (fora do menu)'),('09-sem-pagina','Textos sem página visível hoje (setores ocultos, estudos escondidos, mensagens do sistema)')]
def grp(u):
    if u=='/':return '01-home'
    if u.startswith('/solucoes'):return '02-solucoes'
    if u.startswith('/tecnologia'):return '05-tecnologia'
    if u.startswith('/cases'):return '06-estudos-de-caso'
    if u.startswith('/recursos'):return '08-artigos'
    if u.startswith('/setores'):return '04-aplicacoes' if u.strip('/').count('/')>=2 else '03-setores'
    return '07-clientes-projetos-empresa'
order=list(P.keys())
ids={};mapa={}
for i,e in enumerate(ents):
    tid='T%04d'%(i+1);e['id']=tid
    mapa[tid]={'f':e['f'],'q':e['q'],'raw':e['raw'],'pt':e['pt'],'en':e['en']}
    k=plain(e['pt']);hits=[u for u in order if k and k in P[u]] if len(k)>=2 else []
    short=len(k)<14
    if len(hits)>=5 or (short and len(hits)>=3) or e['f'] in('menu.js','contact-form.js','404.html'): e['g']='00-comuns';e['u']=None
    elif not hits: e['g']='09-sem-pagina';e['u']=None
    else:
        u=hits[0];e['g']=grp(u);e['u']=u;e['pos']=P[u].find(k);e['also']=hits[1:]
json.dump(mapa,open(OUT+'_mapa.json','w'),ensure_ascii=False,indent=0)
HEAD="""<!-- Textos do site lovac.space em português. Regras para a revisão:
1. Altere só o texto depois do código [T0000]. Não apague nem mude os códigos.
2. Um texto por linha. Para quebrar linha dentro do mesmo texto, use <br>.
3. Trechos como [palavra](/endereco/) são links: mude a palavra, mantenha o endereço entre parênteses.
4. Nomes próprios, siglas e números publicados (ICEYE, SAR, km², datas) devem ser mantidos.
5. Textos que começam ou terminam com espaço/pontuação são pedaços de frase montados pelo site; mantenha esses espaços.
6. Para sugerir um texto novo, escreva [NOVO] e o texto, logo abaixo do texto de referência. -->
"""
for g,title in GROUPS:
    es=[e for e in ents if e['g']==g]
    if not es:continue
    L=[HEAD,'# '+title,'',f'{len(es)} textos.','']
    if g in('00-comuns','09-sem-pagina'):
        by={'':es}
    else:
        by={}
        for e in es:by.setdefault(e['u'],[]).append(e)
    for u,lst in sorted(by.items(),key=lambda x:order.index(x[0]) if x[0] else 0):
        if u:
            L+=['## '+titles[u].replace(' | LOVAC','').replace(' — LOVAC',''),'`https://lovac.space'+u+'`','']
            lst.sort(key=lambda e:e['pos'])
        for e in lst:
            t=e['pt'].replace('\n','<br>')
            L.append(f"[{e['id']}] {t}");L.append('')
    open(OUT+g+'.md','w').write('\n'.join(L))
    print(g,len(es))
