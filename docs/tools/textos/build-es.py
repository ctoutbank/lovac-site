# Gera /lang-es.js a partir de docs/textos/textos-site-revisado.md (PT) e docs/textos/textos-site-es.md (ES).
import re,json
R='/home/user/lovac-site/'
def rd(f):
    r={}
    for l in open(f,encoding='utf-8'):
        m=re.match(r'^\[(T\d{4})\] ?(.*)$',l.rstrip('\n'))
        if m:r[m.group(1)]=m.group(2).replace('<br>','\n')
    return r
pt=rd(R+'docs/textos/textos-site-revisado.md');es=rd(R+'docs/textos/textos-site-es.md')
D={}
for k,v in pt.items():
    if es.get(k) and es[k]!=v: D[v]=es[k]
# textos que não estavam na exportação (matérias de projetos, tabela de clientes, fragmentos): docs/textos/textos-extra-es.json
import os
if os.path.exists(R+'docs/textos/textos-extra-es.json'):
    for k,v in json.load(open(R+'docs/textos/textos-extra-es.json',encoding='utf-8')).items():
        if k not in D and v!=k: D[k]=v
# Nomes de organizações não se traduzem (regra de 05/12/2026): o nome fica como a organização o escreve.
src=open(R+'docs/tools/projetos/nomes.py',encoding='utf-8').read();ns={};exec(src[:src.index('def walk')],ns);fix=ns['fix']
import glob
GOV=re.compile(r'^(Governo|Forças|Força Aérea|Ministério|FMV|Exército|Marinha)')
NAMES=set()
sj=open(R+'site.js',encoding='utf-8').read()
gp=sj[sj.index('const govPartners='):sj.index('const govPartners=')+80000]
NAMES|={m for m in re.findall(r'\["([^"]{2,70})","[a-z0-9.-]+\.[a-z.]+"',gp)}
NAMES|=set(re.findall(r'\[(?:0|null|"[^"]*"), ?"([^"]{2,70})", ?\d+',sj))
for f in glob.glob(R+'docs/projetos-org/*.json'):
    d=json.load(open(f,encoding='utf-8'))
    if 'rows' in d:
        NAMES|={t['name'] for t in d['rows']};continue
    for t in [d['table']]+d.get('table_extra',[])+d.get('tables',[]):NAMES.add(t['name'])
NAMES={n for n in NAMES if not GOV.match(n)}
for n in NAMES:D.pop(n,None)
FIX_ES=[('IHI Corporación','IHI Corporation')]
for k in list(D):
    v=fix(D[k])
    for a,b in FIX_ES:v=v.replace(a,b)
    D[k]=v
bad=[(n,k[:60]) for k,v in D.items() for n in NAMES if len(n)>4 and n in k and n not in v]
if bad:print('ATENÇÃO, nome alterado no espanhol:',len(bad),bad[:15])
# rótulos do player de vídeo e da galeria (não estavam na exportação)
D.update({"Reproduzir":"Reproducir","Pausar":"Pausar","Ativar som":"Activar sonido","Desativar som":"Desactivar sonido","Fechar":"Cerrar","Anterior":"Anterior","Próxima":"Siguiente"})
js=open(R+'docs/tools/textos/lang-es-runtime.js',encoding='utf-8').read()
open(R+'lang-es.js','w',encoding='utf-8').write('/* Gerado por docs/tools/textos/build-es.py — não editar à mão. */\nwindow.LV_ES_DICT='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'+js)
print(len(D))
