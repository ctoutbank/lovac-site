"""Etapa final da versão Stories: dissolve para a cartela, logos no rodapé, legenda PT, fades."""
import subprocess, os, json, re
from PIL import Image, ImageDraw
V = "/tmp/claude-0/s/368028124147/scratchpad/stories/"
S = "/tmp/claude-0/s/368028124147/scratchpad/v2/"
W, H, FPS = 1080, 1920, 25
T0 = 6.3; END_MAIN, XF = 220.0, 0.476; TOT = 5669 / FPS
HL = 810                      # base dos tamanhos dos logos (75 % da largura, como a fileira de 6 na horizontal)
def prep(k):
    im = Image.open(S + f"logos/{k}.png").convert("RGBA")
    area = (0.135 * HL) ** 2 * 0.85
    h = (area * im.height / im.width) ** 0.5
    h = max(0.06 * HL, min(0.14 * HL, h)); w = h * im.width / im.height
    im = im.resize((round(w), round(h)), Image.LANCZOS); out = V + f"logos/r_{k}.png"; im.save(out)
    return out, im.width, im.height
os.makedirs(V + "logos", exist_ok=True)
src = open(S + "final.py", encoding="utf-8").read()
GR = eval(re.search(r"GR = (\[.*?\n\])", src, re.S).group(1))
SUB = eval(re.search(r"SUB = (\[.*?\n\])", src, re.S).group(1))
GAP = 0.04 * HL; BOTTOM = 1330          # logos acima da legenda; legenda termina em ~1500 (fora da barra do Instagram)
items = []
for fim, lst in GR:
    pr = [prep(k) for k, _ in lst]; tw = sum(p[1] for p in pr) + GAP * (len(pr) - 1); x = (W - tw) / 2
    for (k, t), (f, w, h) in zip(lst, pr):
        items.append(dict(f=f, x=round(x), y=round(BOTTOM - h), a=t + T0 - 0.05, b=fim + T0 + 0.25)); x += w + GAP
g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(g)
for y in range(int(H * 0.5) + 1, H):
    a = int(190 * ((y - H * 0.5) / (H * 0.5)) ** 1.3); dr.line([(0, y), (W, y)], fill=(0, 0, 0, a))
g.save(V + "grad.png")
# legenda: mesma lista; a frase da NASA vira duas de 2 linhas (não cabe em 1080 px)
SUB = [s for s in SUB if not s[2].startswith("Em 2024, a NASA")]
SUB += [(57.68, 60.8, "Em 2024, a NASA ampliou\\Nseu programa de aquisição"), (60.8, 63.66, "de dados comerciais\\Nde observação da Terra,")]
SUB.sort()
def ts(t):
    t = max(0, t); return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
ass = ["[Script Info]\nScriptType: v4.00+\nPlayResX: 540\nPlayResY: 960\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n[V4+ Styles]",
 "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
 "Style: L,Inter Medium,22,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,1.6,0.8,2,24,24,210,1",
 "Style: C,Inter,11,&H90FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0.5,0,2,20,20,186,1",
 "\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
for i, (a, b, txt) in enumerate(SUB):
    nxt = SUB[i + 1][0] + T0 if i + 1 < len(SUB) else 1e9
    s, e = a + T0 - 0.05, min(b + T0 + 0.35, nxt - 0.06); fx = ""
    if i + 1 == len(SUB): e = END_MAIN; fx = "{\\fad(0,%d)}" % round(XF * 1000)
    ass.append(f"Dialogue: 0,{ts(s)},{ts(e)},L,,0,0,0,,{fx}{txt}")
plan = json.load(open(S + "plano-v2.json")); eu = [p for p in plan if p["k"] == "EU"]
ass.append(f"Dialogue: 0,{ts(eu[0]['st'])},{ts(eu[-1]['en'])},C,,0,0,0,,Imagem: Comissão Europeia")
open(V + "legenda-pt.ass", "w").write("\n".join(ass) + "\n")
cmd = ["ffmpeg", "-v", "error", "-y", "-i", V + "corpo.mp4", "-i", V + "seg/fim.mp4", "-loop", "1", "-i", V + "grad.png"]
for it in items: cmd += ["-loop", "1", "-framerate", str(FPS), "-t", f"{TOT:.2f}", "-i", it["f"]]
fc = [f"[0:v][1:v]xfade=transition=fade:duration={XF}:offset={END_MAIN-XF:.3f},fade=in:st=0:d=2.21,fade=out:st={TOT-2.6:.2f}:d=2.6[v0]", "[2:v]format=rgba[g]", "[v0][g]overlay=0:0:shortest=0[v1]"]
cur = "v1"
for i, it in enumerate(items):
    fc.append(f"[{i+3}:v]format=rgba,fade=in:st={it['a']:.2f}:d=0.2:alpha=1,fade=out:st={it['b']:.2f}:d=0.3:alpha=1[l{i}]")
    fc.append(f"[{cur}][l{i}]overlay={it['x']}:{it['y']}:enable='between(t,{it['a']:.2f},{it['b']+0.3:.2f})'[o{i}]"); cur = f"o{i}"
fc.append(f"[{cur}]ass={V}legenda-pt.ass:fontsdir=/usr/share/fonts/opentype/inter,format=yuv420p[vout]")
cmd += ["-filter_complex", ";".join(fc), "-map", "[vout]", "-frames:v", "5669", "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", str(FPS), V + "video-v.mp4"]
subprocess.run(cmd, check=True); print("video ok", len(items), "logos")
