"""Prévia v2: narração em inglês (ElevenLabs), legenda em português, logos no rodapé, cortes na batida."""
import json, subprocess, os, sys, bisect
from PIL import Image
R = "/home/user/lovac-site/"
S = "/tmp/claude-0/s/368028124147/scratchpad/v2/"
W, H, FPS = 960, 540, 25
T0 = 6.3                    # a voz entra depois da introdução da música
MUS = 226.738               # duração da trilha v2
NFR = int(round(MUS * FPS + 0.5))   # quadros totais
d = json.load(open(R + "docs/Vídeo institucional/storyboard/planos.json")); F = d["fontes"]
CUTS = json.load(open(S + "cuts.json"))
BEATS = json.load(open(S + "beats.json"))["beats"]
def Wd(t): return t + T0 - 0.12   # corte um pouco antes da palavra

# (início alvo no vídeo, fonte, entrada, bandeira)   bandeira R = recorte do topo (tira legenda gravada)
P = [
 (0.0, "SI", 0.0, ""),
 (9.51, "TD", 0.2, ""), (Wd(6.6), "MP", 64.32, ""), (Wd(8.0), "MS", 1.56, "R"), (Wd(9.84), "TE", 92.0, ""),
 (Wd(11.94), "DI", 1.7, "R"), (Wd(14.7), "TN", 2.16, ""), (Wd(15.68), "VI", 92.88, ""), (Wd(16.82), "VI", 108.52, ""),
 (Wd(18.52), "MP", 105.88, ""), (Wd(19.5), "TQ", 4.8, "R"), (Wd(20.58), "VI", 32.6, ""), (Wd(21.6), "TF", 0.5, ""),
 (Wd(23.1), "TF", 6.1, ""), (Wd(25.72), "SE", 100.32, "R"), (Wd(29.96), "SE", 3.88, "R"),
 (Wd(31.62), "SI", 29.36, ""), (Wd(35.9), "MP", 124.84, ""), (Wd(39.4), "MS", 6.04, "R"), (Wd(40.38), "VI", 39.76, ""),
 (Wd(41.48), "TG", 0.06, ""),
 (Wd(43.1), "SI", 59.96, ""),
 (Wd(46.52), "VI", 18.6, ""), (Wd(49.18), "SE", 25.84, "R"), (Wd(51.22), "OL", 22.76, ""), (Wd(51.92), "IS", 1.2, "R7"),
 (Wd(57.68), "MP", 17.4, ""), (Wd(62.32), "VI", 118.0, ""), (Wd(64.12), "TE", 49.36, ""),
 (Wd(68.92), "DV", 0.2, ""), (Wd(71.86), "DV", 6.9, ""), (Wd(73.12), "IS", 20.4, "R7"),
 (Wd(76.46), "G5", 0.0, ""), (Wd(81.5), "PB", 4.2, ""),
 (Wd(85.82), "PB", 8.6, ""), (Wd(87.36), "FI", 0.0, ""), (Wd(88.84), "RT", 0.0, ""), (Wd(89.8), "TD", 3.4, ""),
 (Wd(90.56), "NV", 1.0, ""),
 (Wd(95.9), "TB", 0.0, ""), (Wd(97.8), "SE", 14.92, "R"),
 (Wd(99.5), "JM", 9.6, ""), (Wd(108.92), "SF", 39.4, "R", {"max": 43.36}), (Wd(110.8), "SE", 104.96, "R"),
 (Wd(113.94), "TE", 26.76, ""),
 (Wd(117.88), "C4", 0, ""),
 (Wd(119.06), "TD", 6.8, ""),
 (Wd(122.54), "SH", 3.0, ""), (Wd(123.68), "VI", 21.28, ""),
 (Wd(125.94), "VI", 2.0, ""),
 (Wd(129.2), "TE", 63.84, "R6"), (Wd(132.72), "TQ", 9.92, "R"), (Wd(134.62), "G1", 3.0, ""),
 (Wd(138.1), "BH", 208.12, "R"), (Wd(140.36), "C3", 0, "Z"), (Wd(149.38), "BH", 46.32, "R"),
 (Wd(153.16), "EU", 81.55, ""), (Wd(157.32), "EU", 6.0, ""), (Wd(160.52), "EU", 87.05, ""), (Wd(162.04), "FD", 2.9, ""),
 (Wd(164.72), "BH", 170.66, "R"), (Wd(168.1), "BH", 174.28, "R"),
 (Wd(169.86), "TA", 0.72, ""), (Wd(172.86), "MS", 33.32, "R"), (Wd(176.14), "MP", 37.64, ""),
 (Wd(178.82), "TE", 110.72, ""), (Wd(180.6), "TG", 3.6, ""),
 (Wd(182.52), "BH", 238.6, "R"), (Wd(185.04), "MP", 113.12, ""), (Wd(187.58), "SF", 91.08, "R"),
 (Wd(191.76), "BH", 271.44, "R"), (Wd(193.44), "VI", 116.04, ""), (Wd(194.8), "DE", 68.64, "R"),
 (202.3, "DE", 71.56, "R", {"nosnap": 1}), (Wd(197.1), "DE", 72.64, "R"),
 (Wd(198.3), "SI", 51.6, ""), (Wd(199.44), "TE", 12.32, ""),
 (Wd(200.84), "SI", 36.72, ""),
 (Wd(203.8), "IS", 23.32, "R7"),
 (Wd(208.46), "C1", 0, ""),
 (Wd(210.52), "TE", 1.0, ""),
]
END_MAIN = 220.0            # impacto final da música: entra a cartela
XF = 0.476                  # dissolve de um tempo, termina no impacto

def snap(t):
    if t == 0: return 0.0
    i = bisect.bisect_left(BEATS, t)
    best = None
    for b in BEATS[max(0, i - 2):i + 2]:
        if -0.28 <= b - t <= 0.14 and (best is None or abs(b - t) < abs(best - t)): best = b
    return round(best if best is not None else t, 3)

probe = {}
def srcdur(k):
    if k not in probe:
        o = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", R + F[k][0]], capture_output=True, text=True).stdout.strip()
        probe[k] = float(o) if o and o != "N/A" else 1e9
    return probe[k]
def avail(k, a):
    if F[k][0].endswith(".png"): return 1e9
    nxt = [c for c in CUTS.get(k, []) if c > a + 0.05]
    lim = (nxt[0] - 0.12) if nxt else srcdur(k) - 0.1
    prev = [c for c in CUTS.get(k, []) if c <= a + 0.05]
    if prev and a - prev[-1] < 0.1: print(f"  AVISO entrada colada a corte: {k} {a} (corte {prev[-1]})")
    return lim - a

starts = [p[0] if (len(p) > 4 and p[4].get("nosnap")) else snap(p[0]) for p in P]
ends = starts[1:] + [END_MAIN]
plan = []
for pp, st, en in zip(P, starts, ends):
    t, k, a, fl = pp[:4]; opt = pp[4] if len(pp) > 4 else {}
    dur = en - st
    if dur <= 0.3: print("ERRO duração", k, st, en); sys.exit(1)
    av = (opt["max"] - a) if "max" in opt else avail(k, a)
    spd = 1.0 if av >= dur else av / dur
    if spd < 0.75: print(f"  AVISO lento {k} {a}: {spd:.2f}")
    plan.append(dict(st=st, en=en, k=k, a=a, b=a + dur * spd, spd=spd, fl=fl))
for p in plan: print(f"{p['st']:7.2f}-{p['en']:7.2f} {p['k']:3s} {p['a']:7.2f}-{p['b']:7.2f} x{p['spd']:.2f} {p['fl']}")
json.dump(plan, open(S + "plano-v2.json", "w"), indent=0)
if "--plan" in sys.argv: sys.exit()

os.makedirs(S + "seg", exist_ok=True)
lst = open(S + "seg/lista.txt", "w")
def render(i, p, start_t, end_t, name):
    k = p["k"]; f = R + F[k][0]
    nf = round(end_t * FPS) - round(start_t * FPS)
    crop = {"R": "crop=iw*0.8:ih*0.8:iw*0.1:0,", "R7": "crop=iw*0.72:ih*0.72:iw*0.14:0,", "R6": "crop=iw*0.66:ih*0.66:iw*0.30:0,"}.get(p["fl"], "")
    base = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps={FPS},format=yuv420p"
    out = S + f"seg/{name}.mp4"
    if f.endswith(".png"):
        if p["fl"] == "Z":
            vf = f"scale=3840:-2,zoompan=z='1+0.0005*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={nf}:s={W}x{H}:fps={FPS},format=yuv420p"
        else:
            vf = base
        cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", f, "-vf", vf]
    else:
        spd = p["spd"]
        vf = f"trim=duration={(p['b']-p['a'])+0.3:.3f},setpts=(PTS-STARTPTS)/{spd},{crop}tpad=stop_mode=clone:stop_duration=10," + base
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{p['a']:.3f}", "-i", f, "-an", "-vf", vf]
    cmd += ["-frames:v", str(nf), "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", str(FPS), out]
    subprocess.run(cmd, check=True)
    return out
import concurrent.futures as cf
jobs = []
with cf.ThreadPoolExecutor(6) as ex:
    for i, p in enumerate(plan):
        jobs.append(ex.submit(render, i, p, p["st"], p["en"], f"{i:03d}"))
    # cartela final: entra no dissolve e vai até o fim da música
    endp = dict(k="C2", fl="", a=0, b=0, spd=1)
    fin = ex.submit(render, 999, endp, END_MAIN - XF, NFR / FPS, "fim")
    outs = [j.result() for j in jobs]; fin.result()
for o in outs: lst.write(f"file '{o}'\n")
lst.close()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", S + "seg/lista.txt", "-c", "copy", S + "corpo.mp4"], check=True)
print("corpo ok")
