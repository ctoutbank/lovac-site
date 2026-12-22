"""Par óptico x radar (SAR) de /tecnologia/sar/#optico-e-sar: Buenos Aires no mesmo quadro (4,5 km de largura, 1920 px).
  comparacao-ba-optico.webp  CBERS-4A/INPE, câmera WPM (2 m), 19/09/2022, com nuvens (espelho público brazil-eosats, CC BY-SA 3.0)
  comparacao-ba-radar.webp   ICEYE Open Data (CC BY 4.0), 16/05/2024 às 05:27 UTC = 2h27 da madrugada na hora local
A cena óptica (nível L2) é deslocada para coincidir com o radar; o valor foi medido contra a cena L4 de 30/03/2024.
Usa as funções de aliancas-pares.py. Uso: SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 docs/tools/optico-sar-par.py
"""
import importlib.util, os, sys
from concurrent.futures import ThreadPoolExecutor as Pool
import numpy as np, rasterio
from PIL import Image
from rasterio.transform import from_bounds
from rasterio.warp import Resampling, reproject, transform
from rasterio.windows import from_bounds as janela
from scipy.ndimage import gaussian_filter as G
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__))
e = importlib.util.spec_from_file_location("pares", D + "/aliancas-pares.py"); P = importlib.util.module_from_spec(e); e.loader.exec_module(P)
OUT = os.environ.get("SAIDA") or D + "/../../midia/tecnologia/sar"
W, H, LARG = 1920, 1080, 4500
ICEYE = "ICEYE_69Y7PK_20240516T052718Z_4075951_X23_SLF"
CENA = "CBERS_4A_WPM_20220919_214_157_L2"
BANDA = f"/vsicurl/https://brazil-eosats.s3.us-west-2.amazonaws.com/CBERS4A/WPM/214/157/{CENA}/{CENA}_BAND%d.tif"
DESL = (31.5, -38.25)  # metros para leste e norte entre a cena L2 e o radar

def optico(it):
    crs, x, y = P.centro(it, 0, 0); x += DESL[0]; y += DESL[1]; h = LARG * 9 / 16
    def banda(k):
        with rasterio.Env(**P.ENV), rasterio.open(BANDA % k) as d:
            X, Y = transform(crs, d.crs, [x], [y])
            j = janela(X[0] - LARG * .6, Y[0] - h * .6, X[0] + LARG * .6, Y[0] + h * .6, d.transform)
            o = np.zeros((H, W), "float32")
            reproject(d.read(1, window=j, boundless=True, fill_value=0).astype("float32"), o, src_transform=d.window_transform(j), src_crs=d.crs,
                      dst_transform=from_bounds(x - LARG / 2, y - h / 2, x + LARG / 2, y + h / 2, W, H), dst_crs=crs, resampling=Resampling.cubic)
            return o
    with Pool(4) as p: pan, *rgb = p.map(banda, (0, 3, 2, 1))   # 0 = pancromática (2 m); 3, 2, 1 = vermelho, verde, azul (8 m)
    rgb = np.stack(rgb); i = rgb.mean(0); det = pan - G(pan, 4)
    rgb = rgb * np.clip(1 + i.std() / pan.std() * det / np.maximum(G(i, 2.2), 1), .2, 3)
    lo = np.percentile(rgb.reshape(3, -1), .3, axis=1)[:, None, None]
    # sombras mais claras e nuvens sem estourar
    v = np.clip((rgb - lo) / (np.percentile(rgb.reshape(3, -1), 99.3, axis=1)[:, None, None] - lo), 0, 1)
    v = np.log1p(9 * v) / np.log(10); v = np.clip((v - .06) / .94, 0, 1) ** 1.12
    return Image.fromarray((v * 255).astype("uint8").transpose(1, 2, 0))

if __name__ == "__main__":
    it = P.item(ICEYE); os.makedirs(OUT, exist_ok=True)
    with Pool(2) as p:
        a, b = p.submit(optico, it), p.submit(P.radar, it, (0, 0, LARG), W, 99.3)
        a.result().save(OUT + "/comparacao-ba-optico.webp", quality=84, method=6)
        b.result().save(OUT + "/comparacao-ba-radar.webp", quality=74, method=6)
