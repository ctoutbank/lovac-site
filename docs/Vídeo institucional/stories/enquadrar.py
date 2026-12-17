"""Sugere o centro horizontal (fx, 0..1 da largura) de cada plano para o recorte 9:16."""
import json, subprocess, numpy as np
S = "/tmp/claude-0/s/368028124147/scratchpad/v2/"
plan = json.load(open(S + "plano-v2.json"))
Wd, Hd = 320, 180
win = 1080 / 1920 * 1080 / 1920 * Wd   # largura da janela 9:16 em pixels da miniatura (~56)
out = []
for i, p in enumerate(plan):
    if p["k"] in ("C1", "C2", "C3", "C4"): out.append(dict(i=i, k=p["k"], fx=0.5, auto=1)); continue
    sc = np.zeros(Wd)
    for f in (0.2, 0.5, 0.8):
        t = p["st"] + (p["en"] - p["st"]) * f
        raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", S + "hd/corpo.mp4", "-frames:v", "1", "-vf", f"scale={Wd}:{Hd},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
        a = np.frombuffer(raw, np.uint8).reshape(Hd, Wd).astype(float)
        gx = np.abs(np.diff(a, axis=1, append=a[:, -1:])); gy = np.abs(np.diff(a, axis=0, append=a[-1:, :]))
        e = (gx + gy)[: int(Hd * 0.85)]               # ignora a faixa mais baixa
        lum = a[: int(Hd * 0.85)]
        sc += e.sum(0) + 0.3 * np.abs(lum - lum.mean()).sum(0)
    x = np.arange(Wd); prior = np.exp(-((x - Wd / 2) / (Wd * 0.35)) ** 2)
    cs = np.convolve(sc, np.ones(int(win)), mode="same") * (0.6 + 0.4 * prior)
    lo, hi = win / 2, Wd - win / 2
    c = int(np.clip(np.argmax(cs), lo, hi))
    out.append(dict(i=i, k=p["k"], fx=round(c / Wd, 3), auto=1))
json.dump(out, open("/tmp/claude-0/s/368028124147/scratchpad/stories/fx.json", "w"), indent=0)
print(len(out), [o["fx"] for o in out])
