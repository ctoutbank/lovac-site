#!/usr/bin/env python3
"""Trilha da versão 2 (narração em inglês, 3:46,7): The_Final_Stand-original.mp3 com uma emenda só.

Mesma regra da versão 1: começa igual à original e termina igual à original; a edição fica no meio.
A narração em inglês começa em 0:06,30 (a música apresenta o vídeo sozinha) e termina em 3:39,78.
A música precisa durar 3:46,74 para o último impacto (3:02,01 da original) cair em 3:39,98,
logo depois da última palavra ("built."), junto com a cartela final.

  emenda   música: sai de -> volta para   vídeo
  1        113,520 -> 75,556              1:53,52 (bloco 13, seguradoras)

A volta é de 37,964 s = 80 tempos (20 compassos de 126,6 BPM): a frase musical continua no
mesmo lugar do compasso. Cruzamento de 140 ms que termina 10 ms antes de um ataque.
Sem reamostragem: a duração do vídeo é a da música editada.

Uso:  python3 montar-trilha-v2.py [--mp3]   (grava trilha-editada-v2.wav / .mp3)
"""
import os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from scipy.signal import resample

AQUI = os.path.dirname(os.path.abspath(__file__))
ORIG = os.path.join(AQUI, "The_Final_Stand-original.mp3")
SR = 48000
VIDEO = None
EMENDAS = [(113.520, 37.964)]      # (ponto de saída na música, quanto volta)
XFADE = 0.140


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
    return y, mapa, 0.0


def main():
    x = carregar()
    z, mapa, sobra = montar(x)
    out = os.path.join(AQUI, "trilha-editada-v2.wav")
    sf.write(out, z, SR, subtype="PCM_24")
    print(f"{out}: {len(z)/SR:.3f} s (original {len(x)/SR:.3f} s), pico {20*np.log10(np.abs(z).max()):.1f} dBFS")
    print("emendas no vídeo:", ", ".join(f"{t:.2f} s" for t in mapa), f"")
    print(f"início idêntico: {np.allclose(z[:s(11.9)], x[:s(11.9)])}; final idêntico: "
          f"{np.allclose(z[-s(30):], x[-s(30):], atol=1e-6)}")
    if "--mp3" in sys.argv:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out, "-c:a", "libmp3lame", "-b:a", "320k",
                        os.path.join(AQUI, "trilha-editada-v2.mp3")], check=True)


if __name__ == "__main__":
    main()
