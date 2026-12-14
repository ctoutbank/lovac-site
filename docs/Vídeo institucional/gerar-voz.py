#!/usr/bin/env python3
"""Narração do vídeo institucional LOVAC + ICEYE com o Gemini TTS (voz Gacrux).

Chave: variável de ambiente GEMINI_API_KEY (segredo do ambiente na nuvem).
Nunca grave a chave em arquivo nem em commit.
Uso:
  python3 gerar-voz.py                       -> primeira frase (teste)
  python3 gerar-voz.py "texto" saida.wav     -> texto indicado; parágrafos separados
                                                 por linha em branco ganham 0,7 s de silêncio
Modelos aprovados pelo responsável, nesta ordem (outro só com aprovação dele):
  gemini-3.1-flash-tts-preview, depois gemini-2.5-flash-preview-tts.
Atenção: o 2.5 às vezes lê parte do ESTILO em voz alta; transcreva (Whisper small, pt)
e corte o trecho a mais com ffmpeg antes de usar.
"""
import base64, json, os, sys, time, urllib.error, urllib.request, wave

MODELOS = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
VOZ = "Gacrux"
ESTILO = ("Leia em português do Brasil, como um narrador profissional de vídeo institucional: "
          "tom seguro, sereno e caloroso, ritmo natural e pausado, pausa clara em cada ponto final, "
          "sem entusiasmo de propaganda nem dramatização. Texto:\n\n")
PRIMEIRA = ("Um mundo que precisa proteger o que construiu. "
            "O mundo atravessa um período de profundas transformações.")
RATE = 24000


class CotaEsgotada(Exception):
    pass


def falar(texto, k):
    corpo = {"contents": [{"parts": [{"text": ESTILO + texto}]}],
             "generationConfig": {"responseModalities": ["AUDIO"],
                                  "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOZ}}}}}
    cotas = 0
    for m in MODELOS:
        for espera in (10, 20, 30, None):
            req = urllib.request.Request(
                f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",
                data=json.dumps(corpo).encode(),
                headers={"content-type": "application/json", "x-goog-api-key": k})
            try:
                with urllib.request.urlopen(req, timeout=300) as r:
                    d = json.load(r)
                return m, base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            except urllib.error.HTTPError as e:
                print("  ", m, e.code, file=sys.stderr)
                if e.code == 404:
                    break
                if e.code in (429, 500, 503) and espera:
                    time.sleep(espera)
                    continue
                if e.code == 429:
                    cotas += 1
                break
    if cotas == len(MODELOS):
        raise CotaEsgotada("cota do dia esgotada nos dois modelos")
    raise RuntimeError("nenhum modelo respondeu")


def gravar_wav(caminho, pcm):
    with wave.open(caminho, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(pcm)


def main():
    k = os.environ["GEMINI_API_KEY"]
    texto = sys.argv[1] if len(sys.argv) > 1 else PRIMEIRA
    saida = sys.argv[2] if len(sys.argv) > 2 else "01-primeira-frase-gacrux.wav"
    pausa = b"\0\0" * int(RATE * 0.7)
    partes = []
    for par in [p.strip() for p in texto.split("\n\n") if p.strip()]:
        m, pcm = falar(par, k)
        print(f"ok {m} {len(pcm) / (2 * RATE):.1f} s")
        partes.append(pcm)
    gravar_wav(saida, pausa.join(partes))
    print("gravado", saida)


main()
