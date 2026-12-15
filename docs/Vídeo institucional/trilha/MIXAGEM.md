# Trilha do vídeo institucional: "The Final Stand"

Trilha de fundo do vídeo institucional LOVAC + ICEYE (storyboard em `../storyboard/`, 30 blocos, 4:49,2).

## Arquivos

| Arquivo | O que é |
|---|---|
| `The_Final_Stand-original.mp3` | Música original (3:08,77, 48 kHz, instrumental; Suno, artista "coiote"). Não editar. |
| `montar-trilha.py` | Gera a trilha no tamanho do vídeo a partir do original: `python3 montar-trilha.py --mp3`. |
| `trilha-editada.wav` | Arquivo para a edição: 4:49,200 exatos, 48 kHz, 24 bits. Fica fora do Git (83 MB); gere com o script. |
| `trilha-editada.mp3` | A mesma trilha em 320 kb/s, para ouvir. |

## Regra da montagem

**Começa igual e termina igual à original; as edições ficam só no meio.**

- **Início:** a música entra em 0:00 desde o primeiro sample da original, com a introdução inteira e sem fade acrescentado. Até 0:12 ela é idêntica à original, amostra por amostra.
- **Final:** os últimos 34 s também são idênticos, inclusive o fade da própria música, que termina no último quadro (**4:49,200**). O final toca uma vez só.
- **Meio:** faltavam 100,43 s. São três emendas, e em cada uma a música volta a uma passagem anterior com a mesma batida, harmonia e timbre. Nenhum trecho toca mais de duas vezes. Cada emenda é um cruzamento de 140 ms que termina logo antes de um ataque, e o ataque já vem da passagem nova.

| Emenda | Vídeo | Bloco | Música: sai de → volta para |
|---|---|---|---|
| 1 | 1:06,08 | 07 | 66,08 s → 24,30 s |
| 2 | 2:33,85 | 14 (durante a pergunta) | 111,97 s → 74,94 s |
| 3 | 3:47,16 | 23 | 148,13 s → 126,44 s |

As três voltas somam 75 ms a mais que o necessário. Para fechar a conta, o trecho do vídeo entre 0:12 e 4:15 foi reamostrado em 0,03 %, o equivalente a meio centésimo de semitom, impossível de ouvir. Conferido no espectrograma e na curva de ataques: nas três emendas a batida segue regular e a textura não muda. **Não pôr corte seco de som nem efeito sonoro nesses pontos.**

## Mapa de sincronia (tempo do vídeo)

| Vídeo | Bloco | Música | Na mixagem |
|---|---|---|---|
| 0:00 | 01 | introdução da original | Narração por cima, música 12 a 15 dB abaixo da voz. |
| 0:09,46 | 02 | primeiro impacto da música | Deixar o impacto respirar entre as frases. |
| 2:33,4 | 14 | (emenda 2 em 2:33,85) | "O que todas essas organizações têm em comum?": baixar a música 6 dB em 1 s (suspense). |
| 2:37,7 | 15 | — | "ICEYE." com o logo: devolver a música ao nível cheio em 0,3 s. |
| 3:41,6 | 22 | — | "E agora… por meio da LOVAC.": subir +2 dB (virada). |
| 4:18,4–4:25,4 | 24–25 | pausa da música | Narração mais exposta; manter o nível. |
| 4:25,9 | 26 | volta da música | Junto de "Transformamos observações em conhecimento". |
| 4:32,4–4:42,4 | 27–29 | trecho calmo | Sustenta "Conhecimento…", "LOVAC. ICEYE." e "Uma nova perspectiva…". |
| 4:42,44 | 29 | último impacto | Sem ducking no impacto. |
| 4:45,2 | 30 | decaimento final da original | A cartela final entra sobre o decaimento. |
| 4:49,200 | 30 | fim da original | A música e o vídeo terminam no mesmo quadro. |

## Regras de mixagem

- **Níveis:** narração em −16 LUFS integrado, com picos de até −1 dBTP. Sob a voz, a música fica 12 a 15 dB abaixo dela; sem voz (entre blocos e na cartela final), 6 a 8 dB abaixo do nível da voz.
- **Ducking:** sidechain da voz na música, com redução de 6 a 8 dB, ataque de 80 ms e liberação de 400 ms, sem "bombear".
- **Equalização:** com voz, cortar 2 a 3 dB na música entre 1 e 4 kHz.
- **Se a duração do vídeo mudar:** ajuste `VIDEO` no script. O início e o final continuam fixos e a diferença vai para o meio; uma mudança maior que ~0,3 s pede revisar as emendas (`EMENDAS`).
