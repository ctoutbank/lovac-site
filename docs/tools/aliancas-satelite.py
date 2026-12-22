"""Recorta as imagens reais de satélite (acervo ICEYE do site) usadas nas animações das Alianças.
Saída: midia/aliancas/<slug>/satelite-<n>.webp, 16:9, de 1400 a 1920 px (a seção ocupa a largura toda da tela).
Usa os originais da ICEYE em resolução cheia (ORIG) quando a cópia do site é menor.
Uso: pip install pymupdf; python3 docs/tools/aliancas-satelite.py"""
from PIL import Image, ImageEnhance
import io, os, urllib.request
M = os.path.join(os.path.dirname(__file__), "..", "..", "midia") + "/"
D = "defesa/modo-dwell/"
H = "https://www.iceye.com/hubfs/"
ORIG = {D + "roterda.jpg": H + "ICEYE_RotterdamPR_webpage.png", D + "ex-navios.jpg": H + "ICEYE_Rotterdam_zoom-in_2PR_webpage-1.png",
        D + "roterda-zoom.jpg": H + "ICEYE_Rotterdam_zoom-in_1PR_webpage-1.png", D + "ex-torre.jpg": H + "ICEYE_Rotterdam-electricityPR_webpage.png",
        "defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg": H + "PA-Darren-DataImg-bnw-2.webp",
        "defesa/copernicus-seguranca/foto-fronteiras.jpg": H + "Dwell_Fine_MX-US_border%20copy.webp",
        "meio-ambiente/dados-abertos/foto-yokohama.jpg": H + "_DATA_AND_MISSIONS/Open%20Data/ICEYE_XN73DX_20250601T164302Z_4803906_X38_SLEDP_CSI.png"}
_c = {}
def abre(f):
    if f not in _c:
        if f in ORIG: b = io.BytesIO(urllib.request.urlopen(urllib.request.Request(ORIG[f], headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read())
        elif f == "fema-pdf":  # mapa de Asheville na página 5 do estudo
            import pymupdf
            d = pymupdf.open(M + "../pdf-cases/fema-2024.pdf"); b = io.BytesIO(d.extract_image(54)["image"])
        else: b = M + "../cases-assets/TC-Narelle-flood-brief-A4-web_img_3.png" if f == "cases-assets" else M + f
        _c[f] = Image.open(b).convert("RGB")
    return _c[f]
# slug: [(arquivo, centro x, centro y, largura do recorte (fração), brilho)]
R = {
    "inteligencia-esg": [(D + "roterda.jpg", .5, .5, 1, 1.5), (D + "roterda.jpg", .62, .52, .8, 1.6), (D + "ex-navios.jpg", .5, .5, 1, 1.25)],
    "certificacao-esg": [("corporate/agro/defor-antes.jpg", .5, .5, 1, 1), ("corporate/agro/defor-depois.jpg", .5, .5, 1, 1), ("corporate/agro/defor-depois.jpg", .5, .5, 1, 1)],
    "mercados-internacionais": [("meio-ambiente/desmatamento/video-1-capa.jpg", .5, .5, 1, 1.15), ("corporate/agro/kalimantan.jpg", .5, .5, 1, 1), (D + "roterda-zoom.jpg", .5, .5, 1, 1.3)],
    "investimentos": [("defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg", .5, .5, 1, 1), ("defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg", .53, .42, .85, 1), ("defesa-civil/monitoramento-persistente-tecnologia/foto-oroville.jpg", .53, .42, .85, 1)],
    "credito-seguros": [("fema-pdf", .5, .6, 1, 1), ("fema-pdf", .5, .72, .76, 1), ("fema-pdf", .69, .72, .66, 1)],
    "resiliencia-climatica": [("seguros/enchentes/antes.jpg", .5, .6281, 1, 1), ("seguros/enchentes/durante.jpg", .5, .5239, 1, 1), ("seguros/enchentes/depois.jpg", .5, .524, 1, 1)],
    "inteligencia-setorial": [(D + "ex-torre.jpg", .5, .5, 1, 1.6), ("hamburgo", 0, 0, 0, 0), ("defesa/copernicus-seguranca/foto-fronteiras.jpg", .5, .5, 1, 1.5)],
    "observatorio-esg": [("cases/tc-narelle/fig-1.webp", .5, .5, 1, 1), ("cases-assets", .32, .52, .62, 1), ("artigos/ss525-bridging-the-gap-between-flood-models-and-actual-flood-events/foto-2.png", .63, .4, .76, 1)],
    "associativismo": [("defesa/dados-sar/topo.jpg", .5, .5, 1, 1.35), ("defesa/dados-sar/topo.jpg", .42, .5, .88, 1.4), ("defesa/dados-sar/topo.jpg", .38, .52, .76, 1.5)],
    "internacionalizacao": [("corporate/portos-logistica/cidade-sar.jpg", .5, .42, 1, 1.8), ("meio-ambiente/dados-abertos/foto-yokohama.jpg", .5, .36, 1, 1.4), ("corporate/portos-logistica/fujairah.jpg", .5, .5, 1, 1)],
}
for slug, steps in R.items():
    for n, (f, cx, cy, w, b) in enumerate(steps, 1):
        if f == "hamburgo": continue  # inteligencia-setorial/satelite-2: python3 docs/tools/aliancas-pares.py (cena aberta do porto de Hamburgo)
        i = abre(f); W, H_ = i.size
        cw = min(W * w, H_ * 16 / 9); ch = cw * 9 / 16
        x = min(max(cx * W - cw / 2, 0), W - cw); y = min(max(cy * H_ - ch / 2, 0), H_ - ch)
        i = i.crop((round(x), round(y), round(x + cw), round(y + ch)))
        t = max(1400, min(1920, i.width)); i = i.resize((t, round(t * 9 / 16)), Image.LANCZOS)
        if b != 1: i = ImageEnhance.Brightness(i).enhance(b)
        i.save(f"{M}aliancas/{slug}/satelite-{n}.webp", quality=80, method=6)

# Exemplos de "Imagine esta situação": exemplo-<n>.webp
A = "artigos/characterising-illegal-deforestation-activity-in-the-amazon-with-high-resolution-sar/"
E = {
    "inteligencia-esg": [("cases/hurricane-helene-2024.webp", .5, .5, .9, 1), ("cases/transport-nsw/fig-4.webp", .42, .6, .72, 1), ("cases/storm-boris-2024.webp", .5, .55, 1, 1)],
    "certificacao-esg": [("meio-ambiente/desmatamento/foto-2.jpg", .45, .4, .8, 1.1), (A + "foto-6.jpg", .5, .6, 1, 1.5), ("artigos/how-the-jane-goodall-institute-uses-iceye-sar-to-protect-ecosystems/foto-2.jpg", .56, .42, .8, 1.5)],
    "mercados-internacionais": [(A + "foto-2.jpg", .5, .5, 1, 1.5), (D + "ex-objetos-estreitos.jpg", .5, .5, 1, 1.7), (D + "floresta-dwell.jpg", .5, .5, 1, .9)],
    "investimentos": [("cases/dana-storm-2024.webp", .5, .5, 1, 1), ("cases/tokio-marine/fig-3.webp", .5, .6, .9, 1), ("cases/poza-rica-mexico-2025.webp", .5, .5, 1, 1)],
    "credito-seguros": [("artigos/4-strong-super-el-nino-flood-events-that-defined-october-2026/foto-7.jpg", .5, .62, .84, 1), ("cases/storm-dennis-2021.webp", .45, .75, .9, 1), ("cases/tokio-marine/fig-1.webp", .5, .5, 1, 1)],
    "resiliencia-climatica": [("cases/hurricane-milton-2024.webp", .5, .55, 1, 1), ("cases/transport-nsw/fig-5.webp", .42, .515, .84, 1), ("artigos/ss525-bridging-the-gap-between-flood-models-and-actual-flood-events/foto-1.png", .5, .62, .8, 1)],
    "inteligencia-setorial": [("corporate/energia/enchente.jpg", .5, .5, 1, 1), ("meio-ambiente/esa-tpm/foto-1.jpg", .5, .4, .84, 1.15), ("corporate/portos-logistica/conteineres.jpg", .4, .5, 1, 1.4)],
    "observatorio-esg": [("artigos/government-and-ngos-using-near-real-time-data-to-expedite-hurricane-melissa-disaster-response/foto-1.png", .5, .55, .8, 1), ("corporate/imobiliario/briefing-los-angeles.jpg", .5, .6, 1, 1.2), (A + "foto-1.jpg", .5, .45, .9, 1.1)],
    "associativismo": [("cases/michigan-2021.webp", .5, .45, 1, 1), (D + "ex-torre.jpg", .3, .25, .6, 1.8), ("cases/south-florida-2024/fig-1.webp", .5, .35, 1, 1)],
    "internacionalizacao": [("defesa/gelo-marinho/botnia-1.jpg", .5, .5, 1, 1.2), (D + "ex-navios.jpg", .35, .4, .6, 1.4), ("defesa/gelo-marinho/antartida-1.jpg", .5, .5, 1, 1)],
}
for slug, steps in E.items():
    os.makedirs(f"{M}aliancas/{slug}", exist_ok=True)
    for n, (f, cx, cy, w, b) in enumerate(steps, 1):
        i = Image.open(M + f).convert("RGB"); W, H = i.size
        cw = min(W * w, H * 16 / 9); ch = cw * 9 / 16
        x = min(max(cx * W - cw / 2, 0), W - cw); y = min(max(cy * H - ch / 2, 0), H - ch)
        i = i.crop((round(x), round(y), round(x + cw), round(y + ch))).resize((1200, 675), Image.LANCZOS)
        if b != 1: i = ImageEnhance.Brightness(i).enhance(b)
        i.save(f"{M}aliancas/{slug}/exemplo-{n}.webp", quality=78, method=6)
