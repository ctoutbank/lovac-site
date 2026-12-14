#!/usr/bin/env python3
"""Gera a narração com o Google Cloud Text-to-Speech (vozes Chirp 3 HD, pt-BR).

Uso:
  python3 gerar-voz.py "texto" saida.mp3 [voz]
Chave: variável GOOGLE_TTS_API_KEY ou segredo de rede do ambiente
(cabeçalho x-goog-api-key para texttospeech.googleapis.com).
Vozes sugeridas (Chirp 3 HD): pt-BR-Chirp3-HD-Charon (masculina, grave),
pt-BR-Chirp3-HD-Orus (masculina), pt-BR-Chirp3-HD-Kore (feminina),
pt-BR-Chirp3-HD-Aoede (feminina).
"""
import base64, json, os, sys, urllib.request

texto, saida = sys.argv[1], sys.argv[2]
voz = sys.argv[3] if len(sys.argv) > 3 else "pt-BR-Chirp3-HD-Charon"
corpo = {
    "input": {"text": texto},
    "voice": {"languageCode": "pt-BR", "name": voz},
    "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 44100},
}
req = urllib.request.Request(
    "https://texttospeech.googleapis.com/v1/text:synthesize",
    data=json.dumps(corpo).encode(),
    headers={"Content-Type": "application/json",
             "x-goog-api-key": os.environ.get("GOOGLE_TTS_API_KEY", "placeholder")},
)
with urllib.request.urlopen(req, timeout=120) as r:
    audio = json.load(r)["audioContent"]
open(saida, "wb").write(base64.b64decode(audio))
print("ok", saida)
