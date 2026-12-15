# Trilha do vídeo institucional: "The Final Stand"

Trilha de fundo do vídeo institucional LOVAC + ICEYE (storyboard em `../storyboard/`, 30 blocos, 4:49,2).

## Arquivos

| Arquivo | O que é |
|---|---|
| `The_Final_Stand-original.mp3` | Música original (3:08,8; 48 kHz; instrumental; feita no Suno, artista "coiote"). Não editar. |
| `montar-trilha.py` | Gera a trilha já no tamanho do vídeo a partir do original. Rode `python3 montar-trilha.py --mp3`. |
| `trilha-editada.wav` | Saída para a edição: 4:49,200 exatos, 48 kHz, 24 bits. Fica fora do Git (83 MB); gere com o script. |
| `trilha-editada.mp3` | Mesma trilha em 320 kb/s, para ouvir e conferir. |

## Como a música foi encaixada no vídeo

A música é 1:40 mais curta que o vídeo. Ela **não** termina e recomeça: o final toca uma vez só, no fim do vídeo.

- **Entrada:** a música começa em 4,664 s do original. O início mudo e parte da introdução ficam de fora, com fade de 0,8 s. A introdução suave fica sob a primeira frase ("Um mundo que precisa proteger o que construiu."), e o primeiro impacto da música cai em **0:04,80**, no corte para o bloco 02.
- **Emenda (única):** em **2:08,70**, no fim do bloco 11, a música volta 57 compassos (108,109 s). Ela sai da sequência de ataques de 133,4 s do original e entra na sequência equivalente de 25,3 s: mesma batida, harmonia e timbre. O cruzamento é de 140 ms e termina logo antes do ataque, que já vem da repetição. Conferido no espectrograma: a batida segue regular e a textura não muda. **Não pôr corte seco de som nem efeito sonoro nesse ponto.**
- **Fim:** a pausa da música (158–165 s do original) cai em 4:21–4:28, sob "Do espaço à superfície terrestre" e "Transformamos observações em conhecimento". Um ataque cai em ~4:37, junto de "LOVAC. ICEYE." (4:36,7). O trecho calmo sustenta "Uma nova perspectiva…". O **último impacto** cai em **4:45,46**, quando a cartela final (30-1, com www.lovac.space) entra no fade de 4:45,2. O fade final vai de 4:46,40 a **4:49,200** e chega ao silêncio no último quadro.

## Mapa de sincronia (tempo do vídeo)

| Vídeo | Bloco | Música | O que fazer na mixagem |
|---|---|---|---|
| 0:00,0 | 01 | introdução suave | Fade in de 0,8 s já no arquivo. Narração por cima, música 12 a 15 dB abaixo da voz. |
| 0:04,8 | 02 | primeiro impacto | Deixar o impacto respirar: abaixar a música só quando a voz voltar. |
| 2:08,7 | 11 | emenda | Nada: a emenda é inaudível. Não colocar corte de imagem com acento sonoro aqui. |
| 2:33,4 | 14 | — | "O que todas essas organizações têm em comum?": baixar a música 6 dB em 1 s (suspense). |
| 2:37,7 | 15 | — | "ICEYE." com o logo: devolver a música ao nível cheio em 0,3 s, junto com o corte. |
| 3:41,6 | 22 | — | "E agora, essa capacidade está ao alcance do Brasil por meio da LOVAC.": subir +2 dB (virada). |
| 4:21–4:28 | 24–26 | pausa da música | Narração mais exposta; manter o nível, sem compensar. |
| 4:36,7 | 28 | ataque (~4:37) | "LOVAC. ICEYE.": deixar o ataque passar sem ducking. |
| 4:45,2 | 30 | último impacto 4:45,46 | Sem narração: música cheia sob a cartela final. |
| 4:46,4–4:49,2 | 30 | fade final | Já no arquivo. O vídeo termina no mesmo quadro (4:49,200). |

## Regras de mixagem

- **Níveis:** narração em −16 LUFS integrado, com picos verdadeiros até −1 dBTP. Música sob a voz 12 a 15 dB abaixo dela. Nos trechos sem voz (entre blocos, cartela final), a música sobe para 6 a 8 dB abaixo do nível da voz.
- **Ducking:** sidechain da voz na música, redução de 6 a 8 dB, ataque de 80 ms e liberação de 400 ms, para a música voltar suave entre as frases. Não deixar a música "bombear".
- **Equalização:** cortar 2 a 3 dB na música entre 1 e 4 kHz enquanto há voz, para a narração ficar clara sem baixar demais a trilha.
- **Cortes de imagem:** os cortes principais (blocos 02, 15, 28 e 30) caem nos impactos listados acima. Ao mexer na duração de um bloco, rode o script de novo com `INICIO`, `LOOP` e `EMENDA` ajustados, para não deslocar o final.
- **Se a duração do vídeo mudar:** altere `VIDEO` e `FADE_OUT` no script. O último impacto deve continuar ~0,25 s depois da entrada da cartela final, e o fade deve terminar no último quadro.
