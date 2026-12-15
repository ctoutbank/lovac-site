#!/usr/bin/env python3
"""Monta a trilha do vídeo institucional a partir de The_Final_Stand-original.mp3.

Regra: a música começa igual à original (desde o primeiro sample) e termina igual à
original (o final dela, com o fade dela, fecha o vídeo no último quadro). As edições
ficam só no meio.

A música tem 3:08,77 e o vídeo 4:49,20: faltam 100,43 s. O meio ganha três emendas, cada
uma entre duas passagens com a mesma batida, harmonia e timbre (a música volta a um
trecho anterior). Nenhum trecho toca mais de duas vezes. Cada emenda é um cruzamento
de 140 ms que termina 10 ms antes de um ataque, que já vem da passagem nova.

  emenda   música: sai de -> volta para   vídeo
  1        66,083 -> 24,296               1:06,08 (bloco 07)
  2        111,965 -> 74,937              2:33,7  (bloco 14, na pergunta)
  3        148,131 -> 126,444             3:46,9  (bloco 23)

As três voltas somam 100,502 s, 75 ms a mais que o necessário. A sobra é tirada de
forma inaudível: o trecho entre 0:12 e 4:15 do vídeo é reamostrado em 0,03 % (meio
centésimo de semitom). Início (0:00–0:12) e final (desde 4:15) ficam idênticos aos
da original.

Uso:  python3 montar-trilha.py            (grava trilha-editada.wav, 48 kHz, 24 bits)
      python3 montar-trilha.py --mp3      (também grava trilha-editada.mp3, 320 kb/s)
Precisa de ffmpeg, numpy, scipy e soundfile.
"""
import os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from scipy.signal import resample

AQUI = os.path.dirname(os.path.abspath(__file__))
ORIG = os.path.join(AQUI, "The_Final_Stand-original.mp3")
SR = 48000
VIDEO = 289.2                      # duração do vídeo (s): blocos 01–30
EMENDAS = [(66.083, 41.787),       # (ponto de saída na música, quanto volta)
           (111.965, 37.028),
           (148.131, 21.687)]
XFADE = 0.140
AJUSTE = (12.0, 255.0)             # trecho do vídeo reamostrado para fechar a conta


def carregar():
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, "o.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", ORIG, "-map", "0:a", "-ac", "2",
                        "-ar", str(SR), "-c:a", "pcm_f32le", w], check=True)
        x, sr = sf.read(w, dtype="float64")
    assert sr == SR
    return x


def s(t):
    return int(round(t * SR))


def montar(x):
    k = s(XFADE)
    up = np.sin(np.linspace(0, np.pi / 2, k))[:, None]
    dn = np.cos(np.linspace(0, np.pi / 2, k))[:, None]
    partes, ini, mapa = [], 0, []
    for saida, volta in EMENDAS:
        partes.append(x[ini:s(saida)])
        mapa.append(sum(len(p) for p in partes) / SR)
        ini = s(saida - volta) - k          # a passagem nova começa k amostras antes, para o cruzamento
    partes.append(x[ini:])
    y = partes[0]
    for p in partes[1:]:
        y = np.concatenate([y[:-k], y[-k:] * dn + p[:k] * up, p[k:]])
    a, b = s(AJUSTE[0]), s(AJUSTE[1])
    sobra = len(y) - s(VIDEO)
    j = s(0.02)                                   # bordas de 20 ms
    n = (b - a) - sobra + j                       # tamanho do trecho reamostrado
    ratio = n / (b - a)
    P = s(0.5)                                    # folga para o filtro não deixar marca nas bordas
    res = resample(y[a - P:b + P], int(round((b - a + 2 * P) * ratio)), axis=0)
    o = int(round(P * ratio))
    meio = res[o:o + n].copy()
    r = np.linspace(0, 1, j)[:, None]
    meio[:j] = y[a:a + j] * (1 - r) + meio[:j] * r
    meio[-j:] = meio[-j:] * (1 - r) + y[b:b + j] * r
    z = np.concatenate([y[:a], meio, y[b + j:]])
    assert len(z) == s(VIDEO), (len(z), s(VIDEO))
    return z, mapa, sobra / SR


def main():
    x = carregar()
    z, mapa, sobra = montar(x)
    out = os.path.join(AQUI, "trilha-editada.wav")
    sf.write(out, z, SR, subtype="PCM_24")
    print(f"{out}: {len(z)/SR:.3f} s (original {len(x)/SR:.3f} s), pico {20*np.log10(np.abs(z).max()):.1f} dBFS")
    print("emendas no vídeo:", ", ".join(f"{t:.2f} s" for t in mapa), f"| sobra ajustada: {sobra*1000:.0f} ms")
    print(f"início idêntico: {np.allclose(z[:s(11.9)], x[:s(11.9)])}; final idêntico: "
          f"{np.allclose(z[-s(30):], x[-s(30):], atol=1e-6)}")
    if "--mp3" in sys.argv:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out, "-c:a", "libmp3lame", "-b:a", "320k",
                        os.path.join(AQUI, "trilha-editada.mp3")], check=True)


if __name__ == "__main__":
    main()
