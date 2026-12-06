# Monta no site as páginas de relação (/projetos/<slug>/) a partir de docs/projetos-org/<slug>.json.
# Gera: projetos/<slug>/index.html e materia.json, logos/<slug>.<ext>, o bloco /*ORG:START*/…/*ORG:END*/ do site.js
# (GOV_PROJECTS, ORG_LINK, ORG_TABLE) e as traduções ES em docs/textos/textos-extra-es.json.
import json,glob,os,re,subprocess,sys
R='/home/user/lovac-site/'
UA='Mozilla/5.0 (X11; Linux x86_64)'
EXISTING_DOMAINS=None
LOCAL_LOGO={'otan':'/logos/otan.png',
 'swiss-re':'/logos/swissre.svg','axa':'/logos/axa.svg','munich-re':'/logos/munichre.svg','guidewire':'/logos/guidewire.svg',
 'arianespace':'/logos/arianespace.svg','bae-systems':'/logos/bae-systems.svg','estados-unidos-diu':'/logos/estados-unidos-diu.svg','iberdrola':'/logos/iberdrola.svg','if-p-c-insurance':'/logos/if-p-c-insurance.svg','in-q-tel':'/logos/in-q-tel.svg','islandia-imo':'/logos/islandia-imo.png','liberty-mutual':'/logos/liberty-mutual.svg','mapfre-re':'/logos/mapfre-re.svg','nova-zelandia-fenz':'/logos/nova-zelandia-fenz.svg','saab':'/logos/saab.svg','safran':'/logos/safran.svg','uc-irvine':'/logos/uc-irvine.svg'}  # logos oficiais da Wikimedia Commons (dez/2026)
def js(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'))
NOLINK={'Allianz'}
def have(key):
    for e in ('.svg','.png','.webp','.jpg','.jpeg'):
        if os.path.exists(R+'logos/'+key+e):return '/logos/'+key+e
    return None
def logo(d):
    if d['slug'] in LOCAL_LOGO:return LOCAL_LOGO[d['slug']]
    if have(d['slug']):return have(d['slug'])
    u=d.get('logo_url')
    if not u:return None
    ext=os.path.splitext(u.split('?')[0])[1].lower() or '.png'
    if ext not in('.svg','.png','.jpg','.jpeg','.webp'):ext='.png'
    dst=R+'logos/'+d['slug']+ext
    if not os.path.exists(dst):
        r=subprocess.run(['curl','-s','-L','-m','40','-A',UA,'-o',dst,'-w','%{http_code} %{content_type}',u],capture_output=True,text=True)
        code,ct=(r.stdout.split(' ',1)+[''])[:2]
        if code!='200' or not re.search(r'image|svg|octet',ct) or os.path.getsize(dst)<200:
            print('LOGO FAIL',d['slug'],code,ct,u);os.path.exists(dst) and os.remove(dst);return None
    return '/logos/'+os.path.basename(dst)
tpl=open(R+'projetos/noruega/index.html').read()
pages=[json.load(open(f)) for f in sorted(glob.glob(R+'docs/projetos-org/*.json')) if not os.path.basename(f).startswith('_')]
s=open(R+'site.js').read()
exist_keys=set(re.findall(r'^([a-z-]+):\{coa',s,re.M))|{'nasa','nokia'}
tbl_existing=set(re.findall(r'\["([^"]+)","([a-z0-9.-]+\.[a-z.]+)"',s[s.find('const govPartners='):s.find('const govPartners=')+60000]))
exist_dom={d for n,d in tbl_existing};exist_name={n for n,d in tbl_existing}
G={};LINK={};DLINK={};TABLE=[];ES={}
for d in pages:
    sl=d['slug']
    if sl in exist_keys:print('skip existing',sl);continue
    lg=(LOCAL_LOGO.get(sl) or have(sl)) if d.get('coa') else logo(d)  # órgão de governo: logo próprio, se houver arquivo; senão o brasão
    corp=d['kind']=='company'
    lab=d['name'] if (corp or not d.get('coa')) else d['country']
    e={'corp':1} if corp else {}
    if d.get('coa'):e['coa']=d['coa']
    if lg:e['logo']=lg
    if os.path.exists(R+'logos/branco/'+sl+'.png'):e['logoW']='/logos/branco/'+sl+'.png'  # versão branca p/ o topo escuro
    e.update({'country':lab,'date':d['date'],'pos':['50% 50%','50% 50%'],'img':d.get('img') or '/midia/government/topo.jpg','title':d['title'],'sub':d['sub'],'secs':d['secs'],'facts':d['facts'],'src':d['src']})
    G[sl]=e
    for nm in {d['name'][0],d['name'][1],d['table']['name']}:LINK[nm]='/projetos/'+sl+'/'
    for t in [d['table']]+d.get('table_extra',[])+[x for x in d.get('tables',[]) if x.get('name')!=d['table']['name']]:
        if t['domain'] not in exist_dom and t['name'] not in exist_name:
            exist_dom.add(t['domain']);exist_name.add(t['name'])
            TABLE.append([t['name'],t['domain'],t['desc'],t['explanation'],(d['src'][0][0] if d['src'] else ''),t['country'],t['sector'],t['relation'],(lg or ('/governos/'+d['coa']+'.webp' if d.get('coa') else '')) if t is d['table'] else ''])
        if t['name'] in NOLINK:continue  # marca grande citada no projeto de outro: o logo leva à linha dela na tabela, não à página do projeto
        LINK.setdefault(t['name'],'/projetos/'+sl+'/');DLINK.setdefault(t['domain'],'/projetos/'+sl+'/')
    os.makedirs(R+'projetos/'+sl,exist_ok=True)
    open(R+'projetos/'+sl+'/index.html','w').write(re.sub(r'<title>[^<]*</title>','<title>'+(d['name'][0]+' · '+d['title'][0])[:90].replace('&','&amp;').replace('<','&lt;')+' | LOVAC Satelital</title>',tpl))
    json.dump(d['materia'],open(R+'projetos/'+sl+'/materia.json','w'),ensure_ascii=False,indent=1)
    ES.update({k:v for k,v in d.get('es',{}).items() if v and v!=k})

# ---- Linhas só da tabela (sem página própria): docs/projetos-org/_tabela.json ----
TB=json.load(open(R+'docs/projetos-org/_tabela.json'))
for t in TB['rows']:
    if t['domain'] in exist_dom or t['name'] in exist_name:continue
    TABLE.append([t['name'],t['domain'],t['desc'],t['explanation'],t['src'],t['country'],t['sector'],t['relation'],have(t['slug']) or ''])
ES.update(TB.get('es',{}))

# ---- Faixas brancas "Quem já usa" (ORG_STRIPS): cada organização entra nas páginas dos seus temas. ----
TP={'floods':['/solucoes/enchentes/'],'wildfires':['/solucoes/queimadas/'],'hurricanes':['/solucoes/furacoes/'],
 'deforestation':['/solucoes/desmatamento/'],'defence-borders':['/solucoes/defesa-fronteiras/','/setores/defesa/'],
 'maritime':['/solucoes/monitoramento-maritimo/','/setores/portos-logistica/'],'assets':['/solucoes/monitoramento-ativos/'],
 'ground-movement':['/solucoes/movimentacao-terrenos/'],'climate-risk':['/solucoes/riscos-climaticos/'],
 'insurance':['/setores/seguros/','/setores/corporate/'],'banking':['/setores/bancos/','/setores/imobiliario/','/setores/corporate/'],
 'energy':['/setores/energia/','/setores/corporate/'],'environment':['/setores/meio-ambiente/'],
 'civil-protection':['/setores/defesa-civil/'],'government':['/setores/government/','/setores/gestao-publica/'],
 'technology':['/tecnologia/constelacao-iceye/']}
CN={'us':['Estados Unidos','United States'],'de':['Alemanha','Germany'],'pl':['Polônia','Poland'],'fi':['Finlândia','Finland'],'se':['Suécia','Sweden'],'nl':['Países Baixos','Netherlands'],'pt':['Portugal','Portugal'],'gr':['Grécia','Greece'],'ua':['Ucrânia','Ukraine'],'au':['Austrália','Australia'],'no':['Noruega','Norway'],'ae':['Emirados Árabes','UAE'],'jp':['Japão','Japan'],'dk':['Dinamarca','Denmark']}
# Relações que já estavam no site antes das páginas novas: (coa ou logo, nome, link, temas).
BASE_GOV=[('de','/projetos/alemanha/','defence-borders government'),('pl','/projetos/polonia/','defence-borders government'),
 ('fi','/projetos/finlandia/','defence-borders government'),('se','/projetos/suecia/','defence-borders government'),
 ('nl','/projetos/paises-baixos/','defence-borders government'),('pt','/projetos/portugal/','defence-borders government'),
 ('gr','/projetos/grecia/','defence-borders maritime government'),('au','/projetos/australia/','floods wildfires civil-protection government'),
 ('no','/projetos/noruega/','floods civil-protection government environment'),('ae','/projetos/emirados-arabes/','defence-borders technology government'),
 ('ua','/projetos/ucrania/','defence-borders government'),('us','/clientes-parceiros/#eua','defence-borders floods hurricanes wildfires civil-protection government'),
 ('dk','/setores/defesa/exercicios-militares/#dinamarca','defence-borders')]
BASE_ORG=[('/logos/nasa.png','NASA','/projetos/nasa/','environment climate-risk government technology'),
 ('/esa%20icone.png','ESA','/setores/meio-ambiente/esa-tpm/','environment technology'),
 ('/logos/rheinmetall.png','Rheinmetall','/projetos/alemanha/','defence-borders technology'),('/logos/nokia.svg','Nokia','/projetos/nokia/','defence-borders technology'),
 ('/space42.jpeg','Space42','/projetos/emirados-arabes/','defence-borders technology'),(0,'Bayanat','/projetos/emirados-arabes/','defence-borders'),
 (0,'Yahsat','/projetos/emirados-arabes/','defence-borders'),(0,'CTI Aeroespacial','/projetos/portugal/','defence-borders'),
 (0,'NVE','/projetos/noruega/','floods civil-protection environment'),(0,'FEMA','/cases/fema-2024/','floods hurricanes civil-protection government'),
 (0,'New Light Technologies','/cases/fema-nlt-2022/','floods civil-protection'),(0,'Copernicus','/setores/meio-ambiente/copernicus/','floods environment civil-protection'),
 ('/2021_JGI_LOGO_SIGNATURE_GREEN_420.png','Jane Goodall Institute','/solucoes/desmatamento/','deforestation environment'),
 ('/logo-tokio-marine_logo-1.png.webp','Tokio Marine','/cases/tokio-marine/','floods insurance'),
 ('/Suncorp_Bank_logo_PNG2%20(1)-1.png.webp','Suncorp','/cases/arturo-suncorp/','floods insurance'),(0,'Arturo','/cases/arturo-suncorp/','floods insurance'),
 ('/logos/nsw-government.svg','Transport for NSW','/cases/transport-nsw/','floods assets government'),
 ('/logos/esri.svg','Esri','','floods wildfires hurricanes technology'),(0,'Blue Horizons','/setores/meio-ambiente/blue-horizons/','environment maritime'),
 ('/logos/allianz.svg','Allianz','','floods insurance'),(0,"Samaritan's Purse",'','hurricanes civil-protection'),(0,'MapAction','','hurricanes civil-protection')]
ST={}
def put(path,kind,item):
    d=ST.setdefault(path,{'govs':[],'orgs':[]})
    key=item[0] if kind=='govs' else item[1].lower()
    if any((x[0] if kind=='govs' else x[1].lower())==key for x in d[kind]):return
    d[kind].append(item)
def paths(topics):
    out=[]
    for t in topics:
        for q in TP.get(t,[]):
            if q not in out:out.append(q)
    return out
for c,l,t in BASE_GOV:
    for q in paths(t.split()):put(q,'govs',[c,l,CN[c]])
BASE_KEY={'Rheinmetall':'rheinmetall','Nokia':'nokia','Bayanat':'bayanat','Yahsat':'yahsat','CTI Aeroespacial':'cti-aeroespacial','NVE':'nve','FEMA':'fema','New Light Technologies':'new-light-technologies','Copernicus':'copernicus','Esri':'esri','Blue Horizons':'blue-horizons','Allianz':'allianz',"Samaritan's Purse":'samaritans-purse','MapAction':'mapaction','Arturo':'arturo'}
for lg,nm,l,t in BASE_ORG:
    lg=lg or have(BASE_KEY.get(nm,'-')) or 0
    if l:LINK.setdefault(nm,l)
    for q in paths(t.split()):put(q,'orgs',[lg,nm,36,l])
for d in pages:
    sl=d['slug'];l='/projetos/'+sl+'/'
    lg=LOCAL_LOGO.get(sl) or (G.get(sl) or {}).get('logo') or 0
    if LOCAL_LOGO.get(sl):
        G.get(sl,{}).update({'logo':LOCAL_LOGO[sl]})
    SHORT={'pgz':'PGZ','polonia-cbk-pan':'CBK PAN','estados-unidos-exercito-smdtc':'U.S. Army SMDTC','estados-unidos-nro':'NRO','estados-unidos-space-force':'U.S. Space Force','esri-australia':'Esri Australia','insurity':'Insurity','idt-taiwan':'IDT','carta-internacional-desastres':'International Charter','estados-unidos-california-cal-oes':'Cal OES','estados-unidos-diu':'DIU','finlandia-f35-participacao-industrial':''}
    nm=SHORT.get(sl,d['table']['name'] if len(d['table']['name'])<=28 else d['name'][1])
    if not nm:continue
    for q in paths(d.get('topics',[])):
        if d.get('coa')=='ua' and sl=='ucrania':put(q,'govs',['ua',l,CN['ua']])
        else:put(q,'orgs',[lg,nm,36,l])
for t in TB['rows']:
    for q in paths(t.get('topics',[])):put(q,'orgs',[have(t['slug']) or 0,t['name'] if len(t['name'])<=28 else t['name'].split(' (')[0],36,''])
# logos antes dos nomes escritos
for v in ST.values():v['orgs'].sort(key=lambda x:0 if x[0] else 1)
PT={}
for c,l,t in BASE_GOV:
    if l.startswith('/projetos/'):PT[l.split('/')[2]]=t.split()
for lg,nm,l,t in BASE_ORG:
    if l.startswith('/projetos/') and l.split('/')[2] not in PT:PT[l.split('/')[2]]=t.split()
for d in pages:PT[d['slug']]=d.get('topics',[])
block='/*ORG:START*/\nObject.assign(GOV_PROJECTS,'+js(G)+');\nObject.assign(ORG_LINK,'+js(LINK)+');\nconst ORG_DLINK='+js(DLINK)+';\nconst ORG_TABLE='+js(TABLE)+';\nconst ORG_STRIPS='+js(ST)+';\nconst PROJ_TOPICS='+js(PT)+';\n/*ORG:END*/'
s=re.sub(r'/\*ORG:START\*/.*?/\*ORG:END\*/',lambda m:block,s,flags=re.S)
open(R+'site.js','w').write(s)
x=json.load(open(R+'docs/textos/textos-extra-es.json'));x.update(ES)
json.dump(x,open(R+'docs/textos/textos-extra-es.json','w'),ensure_ascii=False,indent=1)
print('strips',{k:(len(v['govs']),len(v['orgs'])) for k,v in ST.items()})
print('pages',len(G),'links',len(LINK),'table rows',len(TABLE),'es',len(ES))
