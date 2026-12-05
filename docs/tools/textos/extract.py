import re,json,sys
ROOT='/home/user/lovac-site/'
FILES=['site.js','menu.js','contact-form.js','index.html','support.js','404.html']
def lits(src):
    out=[];i=0;n=len(src)
    while i<n:
        c=src[i]
        if c in '"\'':
            q=c;j=i+1;ok=True
            while j<n:
                d=src[j]
                if d=='\\': j+=2;continue
                if d=='\n': ok=False;break
                if d==q: break
                j+=1
            if ok and j<n: out.append((i,j+1,q,src[i+1:j]));i=j+1;continue
            i=j+1 if j<n else n;continue
        if c=='/' and i+1<n and src[i+1]=='/' and (i==0 or src[i-1] not in ':\\"\''):
            k=src.find('\n',i);i=n if k<0 else k;continue
        if c=='/' and i+1<n and src[i+1]=='*':
            k=src.find('*/',i+2);i=n if k<0 else k+2;continue
        i+=1
    return out
def dec(raw):
    r=[];i=0
    while i<len(raw):
        c=raw[i]
        if c=='\\' and i+1<len(raw):
            d=raw[i+1]
            if d=='u': r.append(chr(int(raw[i+2:i+6],16)));i+=6;continue
            if d=='x': r.append(chr(int(raw[i+2:i+4],16)));i+=4;continue
            r.append({'n':'\n','t':'\t','r':''}.get(d,d));i+=2;continue
        r.append(c);i+=1
    return ''.join(r)
def textlike(t):
    s=t.strip()
    if len(s)<2 or not re.search(r'[A-Za-zÀ-ÿ]',s): return False
    if re.match(r'^(/|https?:|#|\.|mailto:|data:|tel:|\+)',s): return False
    if '<' in s and re.search(r'</?[a-z][^>]*>',s): return False
    if re.search(r'[{};]\s*$',s) or re.search(r'[a-z-]+:\s*[^;]+;',s): return False
    if ' ' not in s:
        if re.match(r'^[a-z0-9_.\-/]+$',s): return False
        if re.search(r'\.(js|css|png|jpe?g|webp|svg|mp4|pdf|html)$',s,re.I): return False
        if re.match(r'^[A-Za-z]+[A-Z][a-z]',s) and not re.search(r'[À-ÿ]',s): return False  # camelCase
    return True
PTW=re.compile(r'[ãõçáéíóúâêôà]|\b(de|da|do|das|dos|e|em|para|com|que|não|por|uma|um|os|as|no|na|ao|mais|sua|seu)\b',re.I)
ENW=re.compile(r'\b(the|and|of|to|with|for|your|is|are|from|in|on|by|data)\b',re.I)
entries=[]
for f in FILES:
    src=open(ROOT+f).read()
    L=lits(src);used=set()
    T=[(k,x) for k,x in enumerate(L) if textlike(dec(x[3]))]
    for idx,(k,(a,b,q,raw)) in enumerate(T):
        if k in used: continue
        nxt=T[idx+1] if idx+1<len(T) else None
        paired=False
        if nxt:
            k2,(a2,b2,q2,raw2)=nxt
            gap=src[b:a2]
            if re.fullmatch(r'\s*,\s*(en\s*:\s*)?',gap) and k2==k+1:
                paired=True
        if paired:
            used.add(k);used.add(k2)
            entries.append({'f':f,'pt':dec(raw),'en':dec(raw2),'raw':raw,'q':q,'rawen':raw2})
        else:
            t=dec(raw)
            if PTW.search(t) and not (ENW.search(t) and not re.search(r'[ãõçáéíóúâêô]',t)):
                used.add(k);entries.append({'f':f,'pt':t,'en':None,'raw':raw,'q':q})
# dedupe by pt text
seen={};out=[]
for e in entries:
    key=e['pt']
    if key in seen: seen[key]['n']+=1;continue
    e['n']=1;seen[key]=e;out.append(e)
json.dump(out,open(sys.argv[1],'w'),ensure_ascii=False)
print(len(entries),len(out),sum(1 for e in out if e['en'] is None))
