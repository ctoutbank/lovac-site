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
# rótulos do player de vídeo e da galeria (não estavam na exportação)
D.update({"Reproduzir":"Reproducir","Pausar":"Pausar","Ativar som":"Activar sonido","Desativar som":"Desactivar sonido","Fechar":"Cerrar","Anterior":"Anterior","Próxima":"Siguiente"})
js=open(R+'docs/tools/textos/lang-es-runtime.js',encoding='utf-8').read()
open(R+'lang-es.js','w',encoding='utf-8').write('/* Gerado por docs/tools/textos/build-es.py — não editar à mão. */\nwindow.LV_ES_DICT='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'+js)
print(len(D))
