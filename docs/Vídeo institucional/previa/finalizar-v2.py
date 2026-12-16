"""Etapa final da prévia v2: dissolve para a cartela, logos no rodapé, legenda PT, mixagem."""
import subprocess, os, json
from PIL import Image, ImageDraw
S = "/tmp/claude-0/s/368028124147/scratchpad/v2/"
W, H, FPS = 960, 540, 25
T0 = 6.3
MUS = 226.738
END_MAIN, XF = 220.0, 0.476
TOT = 5669 / FPS

# ---------- logos: proporção original preservada; tamanho relativo à altura do quadro ----------
# cada logo ocupa a mesma área visual (como na faixa do site); altura limitada entre 5 % e 12 % do quadro
def prep(k):
    im = Image.open(S + f"logos/{k}.png").convert("RGBA")
    area = (0.135 * H) ** 2 * 0.85
    h = (area * im.height / im.width) ** 0.5
    h = max(0.06 * H, min(0.14 * H, h))
    w = h * im.width / im.height
    im = im.resize((round(w), round(h)), Image.LANCZOS)
    out = S + f"logos/r_{k}.png"; im.save(out)
    return out, im.width, im.height

# grupos: (fim no tempo da voz, [(logo, início no tempo da voz)])
GR = [
 (57.32, [("us", 46.78), ("spaceforce", 48.08), ("nro", 49.18), ("noaa", 51.22), ("army", 52.28)]),
 (67.84, [("nasa", 59.56)]),
 (75.78, [("otan", 70.62)]),
 (85.70, [("de", 76.46)]),
 (95.14, [("pl", 85.82), ("fi", 87.36), ("se", 88.08), ("nl", 88.92), ("pt", 89.8), ("gr", 90.66)]),
 (105.66, [("swissre", 99.5), ("axa", 100.48), ("sompo", 101.36)]),
 (152.46, [("fi", 151.48)]),
]
GAP = 0.04 * H
BOTTOM = 0.79 * H
items = []
for fim, lst in GR:
    pr = [prep(k) for k, _ in lst]
    tw = sum(p[1] for p in pr) + GAP * (len(pr) - 1)
    x = (W - tw) / 2
    for (k, t), (f, w, h) in zip(lst, pr):
        items.append(dict(f=f, x=round(x), y=round(BOTTOM - h), a=t + T0 - 0.05, b=fim + T0 + 0.25))
        x += w + GAP

# faixa escura suave no rodapé (legenda e logos legíveis)
g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(g)
for y in range(int(H * 0.55) + 1, H):
    a = int(205 * ((y - H * 0.55) / (H * 0.45)) ** 1.3); dr.line([(0, y), (W, y)], fill=(0, 0, 0, a))
g.save(S + "grad.png")

# ---------- legenda em português (texto do roteiro), nos tempos da narração em inglês ----------
SUB = [
 (0.0, 2.76, "Um mundo que precisa proteger o que construiu."),
 (3.44, 7.44, "O mundo levou gerações para construir cidades, desenvolver economias,"),
 (8.0, 11.16, "estabelecer infraestruturas e transformar territórios."),
 (11.94, 14.12, "Mas, em poucas horas,"),
 (14.7, 17.62, "uma catástrofe pode comprometer décadas de desenvolvimento."),
 (18.52, 23.1, "Enchentes, incêndios florestais, deslizamentos e eventos climáticos extremos"),
 (23.1, 28.56, "desafiam governos e grandes organizações a proteger seus dois maiores ativos:"),
 (29.13, 30.94, "a vida e o patrimônio."),
 (31.62, 36.18, "Conhecer o território deixou de ser apenas uma capacidade tecnológica."),
 (36.88, 42.52, "Tornou-se um instrumento estratégico de segurança, soberania e proteção da economia."),
 (43.1, 45.94, "E as grandes nações do mundo compreenderam isso."),
 (46.52, 50.7, "Nos Estados Unidos, a Força Espacial, o National Reconnaissance Office,"),
 (51.22, 57.32, "a NOAA e o Exército americano passaram a incorporar o radar satelital comercial às suas estratégias."),
 (57.68, 63.66, "Em 2024, a NASA ampliou seu programa de aquisição de dados comerciais de observação da Terra,"),
 (64.12, 67.84, "com contratos que podem alcançar 476 milhões de dólares."),
 (68.92, 73.12, "Em 2025, a OTAN passou a receber dados de radar satelital"),
 (73.12, 75.78, "em seu quartel-general e no Comando Aliado de Operações."),
 (76.46, 81.5, "A Alemanha estabeleceu um contrato de aproximadamente 1,7 bilhão de euros"),
 (81.5, 85.7, "para ampliar a capacidade de reconhecimento espacial de suas Forças Armadas."),
 (85.82, 90.12, "Polônia, Finlândia, Suécia, Países Baixos, Portugal"),
 (90.56, 95.14, "e Grécia avançaram na construção de suas capacidades soberanas de observação terrestre."),
 (95.9, 98.92, "As grandes seguradoras globais seguiram o mesmo caminho."),
 (99.5, 105.66, "Swiss Re, AXA e Sompo Japan incorporaram a inteligência satelital às suas operações"),
 (105.66, 108.34, "para dimensionar catástrofes,"),
 (108.92, 113.9, "identificar patrimônios atingidos e acelerar a recuperação de pessoas e empresas."),
 (113.94, 117.16, "O que todas essas organizações têm em comum?"),
 (117.88, 118.6, "ICEYE."),
 (118.88, 121.78, "A maior constelação de radar satelital do planeta."),
 (122.54, 125.24, "84 satélites lançados desde 2018."),
 (125.94, 128.4, "Tecnologia utilizada por 25 nações."),
 (129.2, 132.72, "Capacidade de observar a superfície terrestre independentemente do horário,"),
 (132.72, 137.3, "através de nuvens e fumaça, com resolução de até 25 centímetros."),
 (138.1, 143.1, "Uma trajetória reconhecida por 10 prêmios e quatro rankings internacionais,"),
 (143.1, 149.1, "da indústria espacial aos mercados de seguros da Ásia, da Europa e dos Estados Unidos,"),
 (149.38, 152.46, "incluindo o reconhecimento concedido pelo presidente da Finlândia."),
 (153.16, 156.74, "Em setembro de 2026, no Parlamento Europeu,"),
 (157.32, 159.98, "a presidente da Comissão Europeia, Ursula von der Leyen,"),
 (159.98, 164.06, "apresentou a ICEYE como exemplo do futuro tecnológico europeu."),
 (164.72, 169.4, "E agora, essa capacidade está ao alcance do Brasil por meio da LOVAC."),
 (169.86, 172.5, "Assim como nossa tecnologia integra as estratégias"),
 (172.5, 175.6, "de grandes nações e organizações internacionais,"),
 (176.14, 179.14, "queremos contribuir para os projetos e as conquistas"),
 (179.14, 181.66, "dos governos e das organizações brasileiras."),
 (182.52, 185.94, "Colocar a experiência de quem observa o mundo a partir do espaço"),
 (185.94, 189.12, "a serviço do desenvolvimento do Brasil,"),
 (189.62, 192.82, "construindo alianças institucionais capazes de preservar conquistas,"),
 (193.44, 197.76, "ampliar horizontes e proteger o futuro das próximas gerações."),
 (198.3, 200.42, "Do espaço à superfície terrestre."),
 (200.84, 203.8, "Transformamos observações em conhecimento."),
 (203.8, 207.7, "Conhecimento em capacidade de decisão."),
 (210.52, 213.48, "Uma nova perspectiva para proteger o que construímos."),
]
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
ass = [f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: L,Inter Medium,27,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,2.0,1.0,2,70,70,26,1
Style: C,Inter,15,&H90FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0.6,0,9,20,24,18,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
for i, (a, b, txt) in enumerate(SUB):
    nxt = SUB[i + 1][0] + T0 if i + 1 < len(SUB) else 1e9
    s, e = a + T0 - 0.05, min(b + T0 + 0.35, nxt - 0.06)
    fx = ""
    if i + 1 == len(SUB):          # última fala: sai junto com o planeta, no dissolve para a cartela
        e = END_MAIN; fx = "{\\fad(0,%d)}" % round(XF * 1000)
    ass.append(f"Dialogue: 0,{ts(s)},{ts(e)},L,,0,0,0,,{fx}{txt}")
plan = json.load(open(S + "plano-v2.json"))
eu = [p for p in plan if p["k"] == "EU"]
ass.append(f"Dialogue: 0,{ts(eu[0]['st'])},{ts(eu[-1]['en'])},C,,0,0,0,,Imagem: Comissão Europeia")
open(S + "legenda-pt.ass", "w").write("\n".join(ass) + "\n")

# ---------- vídeo ----------
cmd = ["ffmpeg", "-v", "error", "-y", "-i", S + "corpo.mp4", "-i", S + "seg/fim.mp4", "-loop", "1", "-i", S + "grad.png"]
for it in items: cmd += ["-loop", "1", "-framerate", str(FPS), "-t", f"{TOT:.2f}", "-i", it["f"]]
fc = [f"[0:v][1:v]xfade=transition=fade:duration={XF}:offset={END_MAIN-XF:.3f},fade=in:st=0:d=2.21,fade=out:st={TOT-2.6:.2f}:d=2.6[v0]",
      f"[2:v]format=rgba[g]", f"[v0][g]overlay=0:0:shortest=0[v1]"]
cur = "v1"
for i, it in enumerate(items):
    j = i + 3
    fc.append(f"[{j}:v]format=rgba,fade=in:st={it['a']:.2f}:d=0.2:alpha=1,fade=out:st={it['b']:.2f}:d=0.3:alpha=1[l{i}]")
    fc.append(f"[{cur}][l{i}]overlay={it['x']}:{it['y']}:enable='between(t,{it['a']:.2f},{it['b']+0.3:.2f})'[o{i}]")
    cur = f"o{i}"
fc.append(f"[{cur}]ass={S}legenda-pt.ass:fontsdir=/usr/share/fonts/opentype/inter,format=yuv420p[vout]")
cmd += ["-filter_complex", ";".join(fc), "-map", "[vout]", "-frames:v", "5669", "-c:v", "libx264", "-preset", "medium", "-crf", "27", "-r", str(FPS), S + "video.mp4"]
subprocess.run(cmd, check=True)
print("video ok", len(items), "logos")
