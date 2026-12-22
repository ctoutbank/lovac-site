"""Pares óptico x radar (SAR) no mesmo quadro. A comparação saiu das páginas de Alianças em 22/12/2026; hoje ela
fica só em /tecnologia/sar/#optico-e-sar (par de Buenos Aires, em optico-sar-par.py, que usa as funções daqui). O script também gera midia/aliancas/inteligencia-setorial/satelite-2.webp
(cópia de inteligencia-esg/par-3.webp, porto de Hamburgo). Grava em SAIDA (padrão: ./pares/<slug>/).
Para cada página, no mesmo quadro e com o norte para cima:
  par-1.webp  óptico com nuvens  (Copernicus Sentinel-2, bucket público sentinel-cogs)
  par-2.webp  radar do mesmo lugar (ICEYE Open Data, CC BY 4.0)
  par-3.webp  detalhe do radar em alta resolução
Uso: pip install rasterio scipy; python3 docs/tools/aliancas-pares.py [slug ...]
Imprime também a caixa do detalhe (em % da par-2)."""
import json, os, sys, urllib.request, concurrent.futures as cf
import numpy as np, rasterio
from rasterio.enums import Resampling
from rasterio.transform import from_bounds
from rasterio.warp import reproject, transform
from rasterio.windows import Window, from_bounds as win
from scipy.ndimage import map_coordinates
from PIL import Image
OUT = os.environ.get("SAIDA", "pares")
ICE = "https://iceye-open-data-catalog.s3.us-west-2.amazonaws.com/"
S2 = "/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/"
CA = os.environ.get("SSL_CERT_FILE")
ENV = dict(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", GDAL_HTTP_TIMEOUT=60, **({"GDAL_HTTP_CAINFO": CA, "GDAL_HTTP_CAPATH": "/etc/ssl/certs"} if CA else {}))
# slug: (cena ICEYE, quadro (dx, dy, largura em m a partir do centro da cena), detalhe (idem), cena óptica)
F = {
    "inteligencia-esg": ("ICEYE_U1X0DE_20260826T205215Z_10395144_X61_SLH", (160, -550, 4500), (-937, -1308, 1100), "32/U/NE/2026/8/S2C_32UNE_20260821_0_L2A"),
    "certificacao-esg": ("ICEYE_ECNT1K_20260330T224342Z_9414954_X61_SLEDF", (0, 80, 4300), (500, 444, 1200), "30/N/WN/2026/3/S2A_30NWN_20260313_0_L2A"),
    "mercados-internacionais": ("ICEYE_9Q5BJ8_20260827T082949Z_10397370_X52_SLEA", (222, 790, 9000), (1700, 50, 1900), "11/S/LT/2026/7/S2C_11SLT_20260726_0_L2A"),
    "investimentos": ("ICEYE_WMQZMG_20260826T192625Z_10395115_X72_SLF", (65, 138, 4300), (-45, 30, 1400), "49/R/DQ/2026/8/S2B_49RDQ_20260827_0_L2A"),
    "credito-seguros": ("ICEYE_9VK1MC_20240516T080040Z_4076767_X38_SLEDP", (15, -45, 4000), (1217, -627, 1000), "15/R/TN/2024/5/S2A_15RTN_20240520_0_L2A"),
    "resiliencia-climatica": ("ICEYE_6QE022_20260331T033546Z_9417828_X44_SLEDF", (-168, 180, 4000), (-1100, 180, 1100), "18/L/WR/2026/4/S2C_18LWR_20260414_0_L2A"),
    "inteligencia-setorial": ("ICEYE_SP3E2U_20251030T001733Z_6813859_X56_SLEDP", (298, -206, 4000), (794, -1015, 1000), "31/T/DF/2025/10/S2C_31TDF_20251018_0_L2A"),
    "observatorio-esg": ("ICEYE_RJP7KX_20260811T173255Z_10288628_X38_SLEA", (400, 260, 12000), (4488, -1650, 3000), "55/L/CC/2026/7/S2A_55LCC_20260731_1_L2A"),
    "associativismo": ("ICEYE_GCPVJ0_20260817T135107Z_10329612_X72_SLF", (16, 336, 4100), (837, -55, 1100), "30/U/XC/2026/8/S2C_30UXC_20260820_1_L2A"),
    "internacionalizacao": ("ICEYE_DR72HB_20260817T165443Z_10330165_X35_SLED", (53, 91, 4200), (15, -440, 1200), "18/T/WL/2026/8/S2A_18TWL_20260816_0_L2A"),
}
def item(i):
    d = i.split("_")[2]
    return json.load(urllib.request.urlopen(f"{ICE}stac-items/{d[:4]}/{d[4:6]}/{i}.json", timeout=30))
def centro(it, dx, dy):
    b = it["bbox"]; lo, la = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    e = (32600 if la >= 0 else 32700) + int((lo + 180) // 6) + 1
    x, y = transform("EPSG:4326", f"EPSG:{e}", [lo], [la])
    return f"EPSG:{e}", x[0] + dx, y[0] + dy
def optico(it, q, cena):
    crs, x, y = centro(it, q[0], q[1]); w, h = q[2], q[2] * 9 / 16
    with rasterio.Env(**ENV), rasterio.open(S2 + cena + "/TCI.tif") as d:
        X, Y = transform(crs, d.crs, [x], [y])
        j = win(X[0] - w * .6, Y[0] - h * .6, X[0] + w * .6, Y[0] + h * .6, d.transform)
        o = np.zeros((3, 788, 1400), "uint8")
        reproject(d.read(window=j, boundless=True, fill_value=0), o, src_transform=d.window_transform(j), src_crs=d.crs, dst_transform=from_bounds(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 1400, 788), dst_crs=crs, resampling=Resampling.cubic_spline)
    return Image.fromarray(o.transpose(1, 2, 0))
def radar(it, q, px, hi):
    crs, x, y = centro(it, q[0], q[1]); w, h, ph = q[2], q[2] * 9 / 16, round(px * 9 / 16)
    u = it["assets"]["grd-cog"]["href"].replace(".s3.amazonaws", ".s3.us-west-2.amazonaws")
    with rasterio.Env(**ENV), rasterio.open("/vsicurl/" + u) as d:
        ov = max(1, w / px / ((it["bbox"][3] - it["bbox"][1]) * 111000 / max(d.shape)) * .8)
        g, cr = d.gcps; xs, ys = transform(cr, crs, [p.x for p in g], [p.y for p in g])
        f = lambda X, Y: np.stack([np.ones_like(X), X, Y, X * Y, X * X, Y * Y], -1)
        A = f((np.array(xs) - x) / 1000, (np.array(ys) - y) / 1000)
        cc, rr = (np.linalg.lstsq(A, np.array(v, float), rcond=None)[0] for v in ([p.col for p in g], [p.row for p in g]))
        U, V = np.meshgrid((np.arange(px) + .5) / px * w - w / 2, h / 2 - (np.arange(ph) + .5) / ph * h)
        P = f(U / 1000, V / 1000); C, L = P @ cc, P @ rr
        c0, c1 = int(max(0, C.min() - 8 * ov)), int(min(d.width, C.max() + 8 * ov))
        r0, r1 = int(max(0, L.min() - 8 * ov)), int(min(d.height, L.max() + 8 * ov))
        a = d.read(1, window=Window(c0, r0, c1 - c0, r1 - r0), out_shape=(int((r1 - r0) / ov), int((c1 - c0) / ov)), resampling=Resampling.average).astype("float32")
    v = np.log1p(map_coordinates(a, [(L - r0) / ov - .5, (C - c0) / ov - .5], order=1, mode="nearest"))
    p0, p1 = np.percentile(v, [3 if hi < 99.5 else 2, hi])
    return Image.fromarray((np.clip((v - p0) / (p1 - p0), 0, 1) ** .82 * 255).astype("uint8"))
def faz(a):
    slug, n = a; cena, q, z, s = F[slug]; it = item(cena)
    im = optico(it, q, s) if n == 1 else radar(it, q, 1400, 99.3) if n == 2 else radar(it, z, 1800, 99.5)
    os.makedirs(f"{OUT}/{slug}", exist_ok=True)
    im.convert("RGB").save(f"{OUT}/{slug}/par-{n}.webp", quality=80 if n < 3 else 76, method=6)
if __name__ == "__main__":
    S = sys.argv[1:] or list(F)
    with cf.ThreadPoolExecutor(9) as p: list(p.map(faz, [(s, n) for s in S for n in (1, 2, 3)]))
    for s in S:
        _, q, z, _ = F[s]; l = z[2] / q[2] * 100
        print(s, [round(((z[0] - q[0]) / q[2] + .5) * 100 - l / 2, 1), round((.5 - (z[1] - q[1]) / (q[2] * 9 / 16)) * 100 - l / 2, 1), round(l, 1), round(l, 1)])
