"""Versão vertical (Stories, 1080×1920) do vídeo institucional: mesmo plano de cortes da versão 1080p,
cada cena reenquadrada em 9:16 (centro horizontal em fx.json), cartelas verticais, legenda e logos
redimensionados para a tela em pé. Usa o plano-v2.json e os mesmos originais do build.py."""
import json, subprocess, os, sys
import concurrent.futures as cf
V = "/tmp/claude-0/s/368028124147/scratchpad/stories/"
S = "/tmp/claude-0/s/368028124147/scratchpad/v2/"
R = "/home/user/lovac-site/"
O = "/tmp/claude-0/s/368028124147/scratchpad/"
W, H, FPS = 1080, 1920, 25
T0 = 6.3; MUS = 226.738; NFR = int(round(MUS * FPS + 0.5)); END_MAIN = 220.0; XF = 0.476
d = json.load(open(R + "docs/Vídeo institucional/storyboard/planos.json")); F = d["fontes"]
for k in ["SI", "VI", "MP", "TE", "MS", "IS", "BH", "DE", "JM", "DV", "SE", "SF", "DI"]:
    F[k] = [O + "orig/" + k + ".mp4"] + F[k][1:]
F["SH"] = [O + "cand/iceye_showroom_landscape_4k.mp4"] + F["SH"][1:]
F["CIN"] = [O + "cand/iceye_cinematic_landscape_4k.mp4", "ICEYE cinematic landscape 4K", ""]
for c in ["C1", "C2", "C3", "C4"]: F[c] = [V + f"cartelas/{c.lower()}.png"] + F[c][1:]
plan = json.load(open(S + "plano-v2.json")); FX = {o["i"]: o["fx"] for o in json.load(open(V + "fx.json"))}
os.makedirs(V + "seg", exist_ok=True)
CR = {"T": "crop=iw:trunc(iw/2.168/2)*2:0:0,", "R": "crop=iw*0.8:ih*0.8:iw*0.1:0,", "R7": "crop=iw*0.72:ih*0.72:iw*0.14:0,", "R6": "crop=iw*0.66:ih*0.66:iw*0.30:0,"}  # "T" tira a faixa de baixo (legenda gravada), como na horizontal
def vcrop(fx): return f"crop=w='trunc(ih*9/32)*2':h=ih:x='clip({fx}*iw-ih*9/32,0,iw-ih*9/16)':y=0,"
base = f"scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS},format=yuv420p"
def render(i, p, start_t, end_t, name):
    k = p["k"]; f = os.path.join(R, F[k][0]); nf = round(end_t * FPS) - round(start_t * FPS); out = V + f"seg/{name}.mp4"
    crop = "".join(CR.get(x, "") for x in p["fl"].split("+"))
    enc = ["-frames:v", str(nf), "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-r", str(FPS), out]
    if f.endswith(".png"):
        if p["fl"] == "LI":      # LOVAC entra com a palavra, ICEYE (e o traço) com a dela
            LOV, ICE = 208.47 + T0, 209.62 + T0; a1 = LOV - start_t; b0 = ICE - 0.2 - start_t
            fc = (f"[0]{base},fade=t=in:st=0:d={a1:.3f}[l];[1]{base},format=yuva420p,fade=t=in:st={b0:.3f}:d=0.25:alpha=1[i];[l][i]overlay=format=auto,format=yuv420p")
            cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", V + "cartelas/lovac.png", "-loop", "1", "-i", f, "-filter_complex", fc]
        elif p["fl"] == "Z":
            cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", f, "-vf", f"scale=2160:-2,zoompan=z='1+0.0005*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={nf}:s={W}x{H}:fps={FPS},format=yuv420p"]
        else:
            cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", f, "-vf", base]
    else:
        vf = f"trim=duration={(p['b']-p['a'])+0.3:.3f},setpts=(PTS-STARTPTS)/{p['spd']},{crop}{vcrop(FX.get(i, 0.5))}tpad=stop_mode=clone:stop_duration=10," + base
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{p['a']:.3f}", "-i", f, "-an", "-vf", vf]
    subprocess.run(cmd + enc, check=True); return out
if __name__ == "__main__":
    jobs = []
    with cf.ThreadPoolExecutor(3) as ex:
        for i, p in enumerate(plan): jobs.append(ex.submit(render, i, p, p["st"], p["en"], f"{i:03d}"))
        fin = ex.submit(render, 999, dict(k="C2", fl="", a=0, b=0, spd=1), END_MAIN - XF, NFR / FPS, "fim")
        outs = [j.result() for j in jobs]; fin.result()
    open(V + "seg/lista.txt", "w").write("".join(f"file '{o}'\n" for o in outs))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", V + "seg/lista.txt", "-c", "copy", V + "corpo.mp4"], check=True)
    print("corpo ok")
