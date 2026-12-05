# Nomes de organizações não se traduzem (regra de 05/12/2026): troca as versões em PT/ES pelo nome oficial.
# Países e ministérios de governos nacionais continuam traduzidos; siglas oficiais em PT/ES (OTAN, PNUD) ficam.
import json,glob,re
R='/home/user/lovac-site/'
M=[
 (r'Agência Federal de Gestão de Emergências dos EUA|Agencia Federal para el Manejo de Emergencias de EE\. ?UU\.|Agência Federal de Gestão de Emergências|Agencia Federal para el Manejo de Emergencias','Federal Emergency Management Agency'),
 (r'Administração Nacional Oceânica e Atmosférica dos EUA|Administración Nacional Oceánica y Atmosférica de EE\. ?UU\.|Administração Nacional Oceânica e Atmosférica|Administración Nacional Oceánica y Atmosférica','National Oceanic and Atmospheric Administration'),
 (r'Administração Espacial Nacional da China|Administración Espacial Nacional de China','China National Space Administration'),
 (r'Universidade de Tecnologia de Varsóvia|Universidad de Tecnología de Varsovia','Warsaw University of Technology'),
 (r'Universidade de Washington|Universidad de Washington','University of Washington'),
 (r'Instituto Meteorológico Finlandês|Instituto Meteorológico Finlandés','Finnish Meteorological Institute'),
 (r'Centro Espacial Ártico do FMI|Centro Espacial Ártico del FMI','FMI Arctic Space Centre'),
 (r'Escritório do Prefeito de Nova York para Clima e Justiça Ambiental|Oficina del Alcalde de Nueva York para (?:el )?Clima y (?:la )?Justicia Ambiental','NYC Mayor’s Office of Climate and Environmental Justice'),
 (r'Escritório do Prefeito para Clima e Justiça Ambiental','Mayor’s Office of Climate and Environmental Justice'),
 (r'Oficina de Servicios de Emergencia del Gobernador de California|Escritório de Serviços de Emergência do Governador da Califórnia','California Governor’s Office of Emergency Services'),
 (r'Centro técnico de defensa espacial y de misiles del Ejército de EE\. ?UU\.|Centro técnico de defesa espacial e de mísseis do Exército dos EUA','U.S. Army Space and Missile Defense Technical Center'),
 (r'Centro de Situação da OTAN|Centro de Situación de la OTAN','NATO Situation Centre'),
 (r'Centro de Informação de Crises|Centro de Información de Crisis','Crisis Information Centre'),
 (r'Fundação Beneficente Serhiy Prytula|Fundación Benéfica Serhiy Prytula','Serhiy Prytula Charity Foundation'),
 (r'Serviço Meteorológico Nacional|Servicio Meteorológico Nacional','National Weather Service'),
 (r'Carta Internacional(?! sobre)','International Charter'),
 (r'(?<!WWF )Programa Ártico(?! do| de)','Arctic Programme'),
 (r'Carta Internacional sobre (?:o )?(?:Espaço e (?:os )?Grandes Desastres|el Espacio y los Grandes Desastres|Desastres)','International Charter Space and Major Disasters'),
 (r'Agência Europeia de Segurança Marítima|Agencia Europea de Seguridad Marítima','European Maritime Safety Agency'),
 (r'Agência Espacial Europeia|Agencia Espacial Europea','European Space Agency'),
 (r'Centros de Controle e Prevenção de Doenças dos EUA|Centros para el Control y la Prevención de Enfermedades de EE\. ?UU\.|Centros de Controle e Prevenção de Doenças|Centros para el Control y la Prevención de Enfermedades','Centers for Disease Control and Prevention'),
 (r'Unidade de Inovação em Defesa|Unidad de Innovación de Defensa','Defense Innovation Unit'),
 (r'Centro Técnico de Defesa Espacial e de Mísseis do Exército dos EUA|Centro Técnico de Defensa Espacial y de Misiles del Ejército de EE\. ?UU\.','U.S. Army Space and Missile Defense Technical Center'),
 (r'Centro Técnico de Defesa Espacial e de Mísseis (\(SMDTC\) )?do Exército(?: dos EUA)?|Centro Técnico de Defensa Espacial y de Misiles (\(SMDTC\) )?del Ejército(?: de EE\. ?UU\.)?',lambda m:'U.S. Army Space and Missile Defense Technical Center '+(m.group(1) or m.group(2) or '')),
 (r'Gestão de Emergências do Condado de Lee|Gestión de Emergencias del Condado de Lee','Lee County Emergency Management'),
 (r'Escritório Nacional de Reconhecimento dos EUA|Oficina Nacional de Reconocimiento de EE\. ?UU\.|Escritório Nacional de Reconhecimento|Oficina Nacional de Reconocimiento','U.S. National Reconnaissance Office'),
 (r'Força Espacial dos (?:EUA|Estados Unidos)|Fuerza Espacial de (?:EE\. ?UU\.|los Estados Unidos)','U.S. Space Force'),
 (r'Serviço Meteorológico da Islândia|Oficina Meteorológica de Islandia','Icelandic Meteorological Office'),
 (r'Fórum de Desenvolvimento de Seguros|Foro de Desarrollo de Seguros','Insurance Development Forum'),
 (r'Universidade Nacional de Seul|Universidad Nacional de Seúl','Seoul National University'),
 (r'Universidade da Califórnia em Irvine|Universidad de California en Irvine','University of California, Irvine'),
 (r'Programa Ártico global do WWF|Programa Ártico global de(?:l)? WWF','WWF Global Arctic Programme'),
 (r'Programa Ártico do WWF|Programa Ártico de(?:l)? WWF','WWF Arctic Programme'),
 (r'Fundação Serhiy Prytula|Fundación Serhiy Prytula','Serhiy Prytula Charity Foundation'),
 (r'Instituto Jane Goodall','Jane Goodall Institute'),
 (r'Comando Aliado de Operações|Comando Aliado de Operaciones','Allied Command Operations'),
 (r'Centro de Situação da sede da OTAN|Centro de Situación de la sede de la OTAN','NATO Headquarters Situation Centre'),
 (r'Centro de Situação da sede|Centro de Situación de la sede','Headquarters Situation Centre'),
 (r'Centro de Pesquisas Espaciais da Academia Polonesa de Ciências|Centro de Investigación Espacial de la Academia Polaca de Ciencias','Space Research Centre of the Polish Academy of Sciences'),
 (r'Academia Polonesa de Ciências|Academia Polaca de Ciencias','Polish Academy of Sciences'),
 (r'Corporação Espacial Sueca|Corporación Espacial Sueca','Swedish Space Corporation'),
]
def fix(s):
    for a,b in M:s=re.sub(a,b,s)
    return s
def walk(o,en=False):
    if isinstance(o,str):return fix(o)
    if isinstance(o,list):return [walk(x) for x in o]
    if isinstance(o,dict):return {(fix(k) if isinstance(k,str) else k):(v if k=='en' else walk(v)) for k,v in o.items()}
    return o
n=0
for f in glob.glob(R+'docs/projetos-org/*.json'):
    t=open(f).read();d=json.load(open(f));d2=walk(d)
    # nome da organização: o oficial (o mesmo do inglês) em todos os idiomas, salvo governos nacionais
    if not d2.get('coa') or d2['kind']!='government':
        if d2['slug'] not in('otan','pnud-gana','ucrania','finlandia-f35-participacao-industrial'):
            d2['name']=[d2['name'][1],d2['name'][1]]
    s2=json.dumps(d2,ensure_ascii=False,indent=1)
    if s2!=json.dumps(d,ensure_ascii=False,indent=1):n+=1;open(f,'w').write(s2)
print('arquivos alterados',n)
