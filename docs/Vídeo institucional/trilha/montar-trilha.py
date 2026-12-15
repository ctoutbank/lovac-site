#!/usr/bin/env python3
"""Monta a trilha do vídeo institucional a partir de The_Final_Stand-original.mp3.

A música tem 3:08,8 e o vídeo 4:49,2. A montagem:
  * começa a música em 4,664 s (corta o início mudo e parte da introdução), para o primeiro
    impacto da música (9,464 s) cair em 0:04,80, no corte para o bloco 02;
  * repete uma vez um trecho de 57 compassos (108,109 s), com uma emenda única no fim do
    bloco 11 (vídeo 2:08,70): a música passa da sequência de ataques de 133,4 s para a
    sequência igual de 25,3 s (mesma batida, harmonia e timbre); a emenda é um cruzamento
    de 140 ms terminado logo antes do ataque, que já vem da repetição;
  * o final da música toca uma vez só, no fim: o último impacto (182,011 s) cai em 4:45,46,
    quando a cartela final (30-1) entra, e o fade termina no último quadro (4:49,200);
  * nada de reinício nem de final repetido.

Uso:  python3 montar-trilha.py            (grava trilha-editada.wav, 48 kHz, 24 bits)
      python3 montar-trilha.py --mp3      (também grava trilha-editada.mp3, 320 kb/s, para ouvir)
Precisa de ffmpeg, numpy e soundfile.
"""
import os, subprocess, sys, tempfile
import numpy as np, soundfile as sf

AQUI = os.path.dirname(os.path.abspath(__file__))
ORIG = os.path.join(AQUI, "The_Final_Stand-original.mp3")
SR = 48000
VIDEO = 289.2          # duração do vídeo (s): blocos 01–30
INICIO = 4.664         # ponto da música que entra em 0:00
LOOP = 108.109         # trecho repetido (57 compassos a ~126,6 bpm)
EMENDA = 133.359       # ponto da música (primeira passagem) onde entra a repetição: logo antes do ataque de 133,369
XFADE = 0.140          # cruzamento na emenda (s), terminando em EMENDA
FADE_IN = 0.8          # s
FADE_OUT = (286.4, VIDEO)  # início e fim do fade final, no tempo do vídeo


def carregar():
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, "o.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", ORIG, "-map", "0:a", "-ac", "2",
                        "-ar", str(SR), "-c:a", "pcm_f32le", w], check=True)
        x, sr = sf.read(w, dtype="float64")
    assert sr == SR
    return x


def montar(x):
    s = lambda t: int(round(t * SR))
    n = s(VIDEO)
    # primeira passagem: música INICIO..EMENDA
    a = x[s(INICIO):s(EMENDA)].copy()
    # repetição: a partir de EMENDA-LOOP, com XFADE de sobreposição antes da emenda
    b0 = s(EMENDA - LOOP - XFADE)
    b = x[b0:b0 + (n - len(a)) + s(XFADE)].copy()
    k = s(XFADE)
    t = np.linspace(0, np.pi / 2, k)[:, None]
    y = np.concatenate([a[:-k], a[-k:] * np.cos(t) + b[:k] * np.sin(t), b[k:]])[:n]
    assert len(y) == n, (len(y), n)
    # fades
    fi = s(FADE_IN)
    y[:fi] *= np.sin(np.linspace(0, np.pi / 2, fi))[:, None] ** 2
    f0, f1 = s(FADE_OUT[0]), s(FADE_OUT[1])
    y[f0:f1] *= np.cos(np.linspace(0, np.pi / 2, f1 - f0))[:, None] ** 2
    y[-1] = 0
    return y


def main():
    y = montar(carregar())
    out = os.path.join(AQUI, "trilha-editada.wav")
    sf.write(out, y, SR, subtype="PCM_24")
    print(f"{out}: {len(y)/SR:.3f} s, pico {20*np.log10(np.abs(y).max()):.1f} dBFS")
    print(f"emenda no vídeo: {EMENDA-INICIO:.3f} s; primeiro impacto: {9.464-INICIO:.3f} s; último impacto: {182.011+LOOP-INICIO:.3f} s")
    if "--mp3" in sys.argv:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out, "-c:a", "libmp3lame", "-b:a", "320k",
                        os.path.join(AQUI, "trilha-editada.mp3")], check=True)


if __name__ == "__main__":
    main()
