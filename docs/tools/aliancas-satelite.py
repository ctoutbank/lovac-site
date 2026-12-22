"""Recorta as imagens reais de satélite (acervo ICEYE do site) usadas nas animações das Alianças.
Saída: midia/aliancas/<slug>/satelite-<n>.webp, 16:9. Uso: python3 docs/tools/aliancas-satelite.py"""
from PIL import Image, ImageEnhance
import os
M = os.path.join(os.path.dirname(__file__), "..", "..", "midia") + "/"
D = "defesa/modo-dwell/"
# slug: [(arquivo, centro x, centro y, largura do recorte (fração), brilho)]
R = {
    "inteligencia-esg": [(D + "roterda.jpg", .5, .5, 1, 1.5), (D + "roterda.jpg", .62, .52, .62, 1.6), (D + "ex-navios.jpg", .5, .5, 1, 1.25)],
    "certificacao-esg": [("corporate/agro/defor-antes.jpg", .5, .5, 1, 1), ("corporate/agro/defor-depois.jpg", .5, .5, 1, 1), ("corporate/agro/defor-depois.jpg", .23, .5, .42, 1)],
    "mercados-internacionais": [("meio-ambiente/desmatamento/video-1-capa.jpg", .5, .5, 1, 1.15), ("corporate/agro/kalimantan.jpg", .5, .5, 1, 1), (D + "roterda-zoom.jpg", .5, .5, 1, 1.3)],
    "investimentos": [("defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg", .5, .5, 1, 1), ("defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg", .53, .42, .7, 1), ("defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg", .47, .38, .46, 1)],
    "credito-seguros": [("cases/fema-2024/fig-8.webp", .5, .6, 1, 1), ("cases/fema-2024/fig-8.webp", .5, .72, .76, 1), ("cases/fema-2024/fig-8.webp", .69, .72, .46, 1)],
    "resiliencia-climatica": [("seguros/enchentes/antes.jpg", .5, .45, 1, 1), ("seguros/enchentes/durante.jpg", .5, .45, 1, 1), ("seguros/enchentes/depois.jpg", .5, .45, 1, 1)],
    "inteligencia-setorial": [(D + "ex-torre.jpg", .5, .5, 1, 1.6), ("corporate/portos-logistica/rotterdam.jpg", .5, .28, 1, 1.4), ("defesa/copernicus-seguranca/foto-fronteiras.jpg", .5, .5, 1, 1.5)],
    "observatorio-esg": [("cases/tc-narelle/fig-1.webp", .5, .5, 1, 1), ("cases-assets", .32, .52, .5, 1), ("artigos/ss525-bridging-the-gap-between-flood-models-and-actual-flood-events/foto-2.png", .63, .4, .72, 1)],
    "associativismo": [("defesa/dados-sar/topo.jpg", .5, .5, 1, 1.35), ("defesa/dados-sar/topo.jpg", .42, .5, .75, 1.4), ("defesa/dados-sar/topo.jpg", .38, .52, .5, 1.5)],
    "internacionalizacao": [("corporate/portos-logistica/cidade-sar.jpg", .5, .42, 1, 1.8), ("meio-ambiente/dados-abertos/foto-yokohama.jpg", .5, .36, 1, 1.4), ("corporate/portos-logistica/fujairah.jpg", .5, .5, 1, 1)],
}
for slug, steps in R.items():
    for n, (f, cx, cy, w, b) in enumerate(steps, 1):
        p = M + "../cases-assets/TC-Narelle-flood-brief-A4-web_img_3.png" if f == "cases-assets" else M + f
        i = Image.open(p).convert("RGB"); W, H = i.size
        cw = min(W * w, H * 16 / 9); ch = cw * 9 / 16
        x = min(max(cx * W - cw / 2, 0), W - cw); y = min(max(cy * H - ch / 2, 0), H - ch)
        i = i.crop((round(x), round(y), round(x + cw), round(y + ch)))
        t = min(1400, max(1000, i.width)); i = i.resize((t, round(t * 9 / 16)), Image.LANCZOS)
        if b != 1: i = ImageEnhance.Brightness(i).enhance(b)
        i.save(f"{M}aliancas/{slug}/satelite-{n}.webp", quality=80, method=6)
