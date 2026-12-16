"""Mixagem da prévia: voz em -16 LUFS; trilha cheia nas pausas e abaixada sob a voz."""
import sys, subprocess, tempfile, os, numpy as np, soundfile as sf, pyloudnorm as pyln
voz_f, trilha_f, video_f, out_f = sys.argv[1:5]
SR=48000
def dec(f, ch):
    with tempfile.TemporaryDirectory() as d:
        w=os.path.join(d,"a.wav"); subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-map","0:a","-ac",str(ch),"-ar",str(SR),"-c:a","pcm_f32le",w],check=True)
        x,_=sf.read(w,dtype="float64",always_2d=True); return x
v=dec(voz_f,1)[:,0]; m=dec(trilha_f,2)
N=len(m); v=np.concatenate([np.zeros(int(round(6.3*SR))),v]); v=np.pad(v,(0,max(0,N-len(v))))[:N]; m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N]
meter=pyln.Meter(SR)
v*=10**((-16-meter.integrated_loudness(v))/20)
m*=10**((-20-meter.integrated_loudness(m))/20)     # trilha cheia: 4 dB abaixo da voz
# detecção de voz em quadros de 10 ms
hop=SR//100; fr=len(v)//hop
rms=np.sqrt((v[:fr*hop].reshape(fr,hop)**2).mean(1)); db=20*np.log10(rms+1e-9)
fala=db>(db.max()-45)
# junta pausas curtas (< 0,6 s): a trilha não sobe entre palavras
i=0
while i<fr:
    if not fala[i]:
        j=i
        while j<fr and not fala[j]: j+=1
        if j-i<60 and i>0 and j<fr: fala[i:j]=True
        i=j
    else: i+=1
# alvo de ganho: -14 dB sob a voz, começa 0,2 s antes da fala
alvo=np.where(fala,-14.0,0.0)
pre=20; alvo=np.minimum(alvo,np.concatenate([alvo[pre:],np.zeros(pre)]))
# suaviza: desce em 0,25 s, sobe em 0,8 s
g=np.zeros(fr); cur=0.0
for k in range(fr):
    t=alvo[k]
    cur=max(t,cur-14/25) if t<cur else min(t,cur+14/80)
    g[k]=cur
gl=np.interp(np.arange(N)/hop,np.arange(fr)+0.5,10**(g/20))
mix=m*gl[:,None]+v[:,None]
pk=np.abs(mix).max()
if pk>0.89: mix*=0.89/pk
print("voz -16 LUFS; mix integrado %.1f LUFS; pico %.1f dBFS"%(meter.integrated_loudness(mix),20*np.log10(np.abs(mix).max())))
w=out_f+".wav"; sf.write(w,mix,SR,subtype="PCM_16")
subprocess.run(["ffmpeg","-v","error","-y","-i",video_f,"-i",w,"-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","128k","-shortest","-movflags","+faststart",out_f],check=True)
os.remove(w)
np.save(out_f+".ganho.npy",g)
