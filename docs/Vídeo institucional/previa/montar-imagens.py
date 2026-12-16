import json, subprocess, os, sys
R="/home/user/lovac-site/"; S=os.path.dirname(os.path.abspath(__file__))+"/"   # trabalho em seg/ (fora do Git)
W,H,FPS=640,360,25
d=json.load(open(R+"docs/Vídeo institucional/storyboard/planos.json")); F=d["fontes"]
sil=[tuple(map(float,x.split("-"))) for x in open(R+"docs/Vídeo institucional/narracao/silencios-Kore-2.5.txt").read().split()]
VID=289.2
# novos inícios de bloco: 0,25 s antes da voz
starts={}
for b in d["blocos"]:
    n,st=b[0],b[1]
    if n==1: starts[n]=0.0; continue
    if n==29: starts[n]=282.44; continue
    if n==30: starts[n]=286.6; continue
    c=min(sil,key=lambda s:abs(s[1]-st)); starts[n]=round(c[1]-0.25,2)
ns=sorted(starts)
dur={n:(starts[ns[i+1]] if i+1<len(ns) else VID)-starts[n] for i,n in enumerate(ns)}
dur[29]+=1.0   # sobrepõe 1 s ao 30 (fade)
probe={}
def srcdur(f):
    if f not in probe:
        probe[f]=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",R+f],capture_output=True,text=True).stdout.strip() or 1e9)
    return probe[f]
segs=[]; log=[]
for b in d["blocos"]:
    n=b[0]; shots=[list(s) for s in b[4]]
    sp=lambda fl:{"0,8x":.8,"0,85x":.85,"0,9x":.9}.get(fl,1)
    tot=sum((s[2]-s[1])/sp(s[4]) for s in shots); delta=dur[n]-tot
    # ajusta a partir do último plano
    for s in reversed(shots):
        if abs(delta)<1e-3: break
        k,a,bb,desc,fl=s
        if F[k][0].endswith(".png"): s[2]+=delta; delta=0; break
        new=bb+delta*sp(fl); lim=srcdur(F[k][0])-0.05
        if new>lim: s[2]=lim; delta-= (lim-bb)/sp(fl)
        elif new<a+0.5: delta-=(a+0.5-bb)/sp(fl); s[2]=a+0.5
        else: s[2]=new; delta=0
    if abs(delta)>0.01: print("AVISO bloco",n,"sobra",delta)
    for i,(k,a,bb,desc,fl) in enumerate(shots):
        segs.append((f"{n:02d}-{i+1}",k,a,bb,fl))
os.makedirs(S+"seg",exist_ok=True)
lst=open(S+"seg/lista.txt","w"); last=None; tcur=0.0
for nm,k,a,bb,fl in segs:
    f=R+F[k][0]; out=S+f"seg/{nm}.mp4"; L=(bb-a)/{"0,8x":.8,"0,85x":.85,"0,9x":.9}.get(fl,1)
    if nm=="30-1": tcur=starts[30]
    nf=round((tcur+L)*FPS)-round(tcur*FPS); tcur+=L
    crop="crop=iw*0.8:ih*0.8:iw*0.1:0," if fl=="R" else ""
    vf=f"{crop}tpad=stop_mode=clone:stop_duration=10,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps={FPS},format=yuv420p"
    if f.endswith(".png"):
        cmd=["ffmpeg","-v","error","-y","-loop","1","-i",f,"-vf",vf]
    else:
        spd={"0,8x":.8,"0,85x":.85,"0,9x":.9}.get(fl,1)
        cmd=["ffmpeg","-v","error","-y","-ss",f"{a:.3f}","-i",f,"-t",f"{(bb-a)/spd+0.3:.3f}","-an","-vf",f"setpts=PTS/{spd}-STARTPTS,"+vf]
    cmd+=["-frames:v",str(nf),"-an","-c:v","libx264","-preset","veryfast","-crf","30","-r",str(FPS),out]
    subprocess.run(cmd,check=True)
    if nm.startswith("30-"): last=out
    else: lst.write(f"file '{out}'\n")
lst.close()
json.dump({"starts":starts},open(S+"cortes.json","w"))
print("segmentos",len(segs))
