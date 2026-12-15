#!/usr/bin/env python3
"""Gera storyboard.html e planos.csv a partir de planos.json (quadros em quadros/)."""
import json, html, os, csv
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open("planos.json")); F = d["fontes"]
def tc(s): m, s = divmod(s, 60); return f"{int(m)}:{s:04.1f}"
H = html.escape
TR = d.get("trilha", {})
def musica(v):
    """Tempo da música original que toca no instante v do vídeo (desconsidera o ajuste de 0,03 %)."""
    t, off = v, 0.0
    for saida, volta in TR.get("emendas", []):
        if t + off >= saida: off -= volta
        else: break
    return t + off
def pontos(a, b):
    a, b = round(a, 2), round(b, 2)
    return [txt for tp, txt in TR.get("pontos", []) if a <= tp < b or (tp == b == 289.2)]
def faixa(a, b):
    """Trechos da original que tocam entre a e b do vídeo (separados nas emendas)."""
    cortes, acc = [], 0.0
    for saida, volta in TR.get("emendas", []):
        v = saida + acc; acc += volta
        if a < v < b: cortes.append(v)
    lim = [a] + cortes + [b]
    return " + ".join(f"{tc(musica(x+0.002))}–{tc(musica(y-0.01))}" for x, y in zip(lim, lim[1:]))
rows = []; cards = []
for n, st, du, txt, shots, nota in d["blocos"]:
    t = st; sh = []
    for i, (k, a, b, desc, fl) in enumerate(shots):
        sp = {"0,8x": .8, "0,85x": .85, "0,9x": .9}.get(fl, 1)
        L = (b - a) / sp
        src = F[k][0] if k != "--" else "(criar: grafismo ou imagem externa)"
        trat = []
        if fl == "R": trat.append("recortar 80% (tira a legenda gravada)")
        if sp != 1: trat.append(f"câmera lenta {fl}")
        if k in ("TD","TN","TF","TQ","TR","TA"): trat.append("topo 2,17:1: ajustar para 16:9")
        rows.append([f"{n:02d}", f"{n:02d}-{i+1}", tc(t), tc(t + L), f"{L:.1f}", src, f"{a:.2f}" if k!="--" else "", f"{b:.2f}" if k!="--" else "", "; ".join(trat), desc, faixa(t, t+L)])
        img = f'<img src="quadros/{n:02d}-{i+1}.jpg" alt="">' if k != "--" else '<div class="ph">Grafismo / imagem a produzir</div>'
        meta = (f'<code>{H(src)}</code><br>entrada {a:.2f} s · saída {b:.2f} s' if k != "--" else "")
        sh.append(f'<figure>{img}<figcaption><b>{n:02d}-{i+1}</b> · {tc(t)}–{tc(t+L)} ({L:.1f} s)<br>{H(desc)}<br><span class="m">{meta}</span>'
                  + (f'<br><span class="w">{H("; ".join(trat))}</span>' if trat else "") + '</figcaption></figure>')
        t += L
    cards.append(f'<section><header><span class="n">{n:02d}</span><span class="t">{tc(st)}–{tc(st+du)} · {du:.1f} s</span></header>' +
                 (f'<p class="nar">“{H(txt)}”</p>' if txt else '<p class="nar m">(sem narração)</p>') + (f'<p class="nota">{H(nota)}</p>' if nota else "") + (f'<p class="tr">♪ Trilha: {faixa(st, st+du)} da original' + ("".join(f" · <b>{H(x)}</b>" for x in pontos(st, st+du))) + '</p>' if TR else "")
                 + f'<div class="g">{"".join(sh)}</div></section>')
with open("planos.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["bloco","plano","inicio","fim","duracao_s","arquivo","entrada_s","saida_s","tratamento","cena","trilha_original_s"]); w.writerows(rows)
leg = "".join(f"<li><b>{k}</b> <code>{H(v[0])}</code>: {H(v[1])}</li>" for k, v in F.items())
page = f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Storyboard: vídeo institucional LOVAC + ICEYE</title><meta name="claude:search" content="Storyboard de um vídeo institucional de 4 minutos e 45 segundos, bloco a bloco: cada frase da narração com os planos escolhidos, um quadro de cada plano, o arquivo de origem e os tempos de entrada e saída. Página escura em grade de miniaturas, como uma decupagem ou lista de edição."><style>
:root{{color-scheme:dark}}body{{margin:0;font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;background:#0d1117;color:#e6e6e6}}
main{{max-width:1200px;margin:auto;padding:24px}}h1{{font-size:26px;margin:0 0 4px}}.sub{{color:#9aa4b2;margin:0 0 20px}}
.box{{background:#161b22;border:1px solid #2a313c;border-radius:10px;padding:14px 18px;margin:0 0 22px}}.box h2{{font-size:16px;margin:0 0 8px}}.box ul{{margin:0;padding-left:20px}}
section{{border-top:1px solid #2a313c;padding:18px 0}}header{{display:flex;gap:12px;align-items:baseline}}.n{{font-size:22px;font-weight:700;color:#5fd3c6}}.t{{color:#9aa4b2}}
.nar{{font-size:17px;margin:6px 0 10px;text-wrap:pretty}}.nota{{color:#f0c674;margin:-4px 0 10px;font-size:14px}}.tr{{color:#8fb8ff;margin:-4px 0 10px;font-size:14px}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}}figure{{margin:0;background:#161b22;border-radius:8px;overflow:hidden}}
figure img,.ph{{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}}.ph{{display:grid;place-items:center;background:#202833;color:#9aa4b2}}
figcaption{{padding:8px 10px;font-size:13px}}.m{{color:#9aa4b2}}code{{font-size:11.5px;word-break:break-all}}.w{{color:#f0c674}}</style></head><body><main>
<h1>Storyboard · vídeo institucional LOVAC + ICEYE</h1><p class="sub">29 blocos do roteiro de tempo (4:45) e a cartela final de 4 s (total 4:49). Trechos tirados dos 92 vídeos da ICEYE em <code>midia/</code> do repositório lovac-site.</p>
<div class="box"><h2>Pendências e cuidados</h2><ul>
<li><b>Legendas gravadas:</b> os filmes marcados com “recortar 80%” têm legenda em inglês gravada na imagem. O recorte (80% da largura e da altura, encostado no alto) tira a legenda; a fonte é 720p, então a imagem fica um pouco mais macia em 1080p.</li>
<li><b>Texto em inglês na tela:</b> 09-1, 09-3, 10-2, 11-1, 11-4, 13-1, 19-3 (G1), 21-4 e 22 têm rótulos em inglês (mapas, “We defend Europe”, “Flooding, Brazil”). Cobrir com o texto em português ou aceitar como imagem técnica.</li>
<li><b>Topos do site</b> (TD, TN, TF, TQ, TR, TA) têm formato 2,17:1: ajustar para 16:9 (ampliar ou barras).</li>
<li><b>Sem imagem nos vídeos da ICEYE:</b> Alemanha, Polônia, Suécia e Grécia (usados fronteira leste, Báltico e Mediterrâneo).</li>
<li><b>Discurso de Ursula von der Leyen (21-1 a 21-3):</b> trecho oficial da Comissão Europeia publicado pela ICEYE, já no repositório. Silenciar o áudio do discurso e dar crédito “Imagem: Comissão Europeia”.</li>
<li><b>Prêmios (20-3):</b> cartela pronta em <code>cartelas/premios.png</code>, com os 10 selos, ano e nome, e os 4 rankings embaixo.</li>
<li><b>Números a conferir antes de ir para a tela:</b> “84 satélites” (a apresentação FEDERASUL diz 87) e “25 nações”.</li>
<li><b>Sem repetição:</b> nenhuma cena aparece duas vezes (vários filmes da ICEYE reaproveitam as mesmas tomadas; as repetidas foram trocadas).</li><li>Planos 01 e 29 abrem do preto (fade natural do filme). <b>Cartelas:</b> 15-1 só com o logo ICEYE, no tamanho do filme original (<code>cartelas/iceye.png</code>); 28-1 e 30-1 estão prontas em <code>cartelas/</code>, 1920×1080: LOVAC e ICEYE juntas no centro, separadas por um fio curto, como parceiras; a final leva www.lovac.space e entra com fade de 1 s depois do 29-1.</li></ul></div>
<div class="box"><h2>Trilha: “The Final Stand”</h2><audio controls preload="none" src="../trilha/trilha-editada.mp3" style="width:100%;margin:4px 0 10px"></audio><ul>
<li>Arquivo pronto em <code>../trilha/</code> (gerado por <code>montar-trilha.py</code>), com 4:49,200 exatos. Guia de mixagem em <code>trilha/MIXAGEM.md</code>.</li>
<li><b>Começa igual e termina igual à original:</b> a introdução inteira entra em 0:00, e o final da música, com o fade dela, fecha o vídeo no último quadro (<b>4:49,200</b>).</li>
<li>Três emendas inaudíveis no meio, em 1:06,08, 2:33,85 e 3:47,16; nenhum trecho toca mais de duas vezes. Cada bloco abaixo mostra (♪) o trecho da música original que toca sob ele, e o <code>planos.csv</code> traz isso na coluna <code>trilha_original_s</code>.</li>
<li>Primeiro impacto da música em 0:09,46. Suspense em 2:33,4 (música −6 dB na pergunta) e volta cheia em <b>2:37,7</b> com “ICEYE.”.</li>
<li>Último impacto em <b>4:42,44</b>, sob “Uma nova perspectiva…”; a cartela final (4:45,2) entra sobre o decaimento final da música.</li></ul></div>
{"".join(cards)}
<div class="box"><h2>Fontes (siglas)</h2><ul>{leg}</ul></div>
<p class="sub">Arquivo de edição: <code>planos.csv</code> (bloco, plano, tempo no vídeo final, arquivo, entrada e saída na fonte, tratamento).</p>
</main></body></html>"""
open("storyboard.html", "w").write(page)
print(len(rows), "planos")
