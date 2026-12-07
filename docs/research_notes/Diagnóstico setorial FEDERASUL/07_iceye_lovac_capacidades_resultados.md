# ICEYE/LOVAC: capacidades, produtos e resultados internacionais comprovados

Notas de pesquisa (07/12/2026). Legenda de confiabilidade usada em todo o texto:
- **[ICEYE]** = afirmação de marketing da própria ICEYE (comunicado, blog, estudo de caso, ficha de produto). Não é verificação independente.
- **[CLIENTE/PARCEIRO]** = publicado pelo próprio cliente ou parceiro (governo, empresa). Pode ser autodeclaração, mas não é da ICEYE.
- **[INDEPENDENTE]** = organismo independente (ESA/EARSC, Banco Mundial, Carta Internacional, imprensa sem vínculo).
- **[LOVAC]** = texto do site da LOVAC (lovac.space), que reproduz e traduz conteúdo da ICEYE.

Fontes locais: repositório `/home/user/lovac-site` (`site.js`, `docs/projetos-org/*.json`, `pdf-cases/*.pdf`). Os PDFs de `pdf-cases/` são estudos de caso da ICEYE copiados e publicados em lovac.space. Conforme instrução, `docs/estrategia.md` e `docs/segmentos-comerciais.md` não foram lidos.
Hosts bloqueados pelo proxy nesta sessão: esa.int, disasterscharter.org e pure.iiasa.ac.at. Os dados dessas fontes vieram de trechos de busca e estão sinalizados.

---

## 1. O que o repositório diz sobre o posicionamento e a oferta da LOVAC

### Takeaway
A LOVAC se apresenta como empresa brasileira de inteligência satelital que **representa a ICEYE no mercado brasileiro**. Ela vende os produtos e dados da ICEYE organizados por solução (9) e por setor (14), com a assinatura "Tecnologia ICEYE. Inteligência LOVAC.". O site não afirma exclusividade e, por regra interna, não oferece "demonstração": a prova vem de estudos de caso internacionais. Até agora não há caso brasileiro publicado.

### Cited Findings
- **Quem é a LOVAC [LOVAC].** "A LOVAC® é uma empresa brasileira de inteligência satelital que desenvolve soluções para observação da Terra, monitoramento territorial e análise geoespacial. Representa a ICEYE no mercado brasileiro e disponibiliza aplicações de radar satelital voltadas às necessidades locais." O site também diz que a LOVAC "aplica a capacidade de observação da ICEYE a demandas brasileiras de gestão de riscos, proteção de investimentos e tomada de decisões econômicas, ambientais e operacionais." — [lovac.space/empresa/](https://lovac.space/empresa/) (texto em `site.js`)
- **Frase e assinatura [LOVAC].** "Inteligência territorial para proteger ativos, antecipar riscos e orientar decisões." / "Tecnologia ICEYE. Inteligência LOVAC." A comunicação cobre negócios, segurança e gestão pública, e não só desastres. — `CLAUDE.md` do repositório; [lovac.space](https://lovac.space/)
- **Restrições de comunicação [LOVAC, regra interna].** O site não afirma exclusividade, porque a abrangência do contrato com a ICEYE não foi verificada. Não oferece demonstração nem "mostramos o seu território": o acesso aos dados vem só depois da contratação. Números, só os publicados. O respaldo comercial explícito fica em bancos, seguros, enchentes e desmatamento; nos demais segmentos, o site descreve aplicações "sem prometer resultados comprovados". — `CLAUDE.md`
- **Soluções no site (9) [LOVAC].** Enchentes e inundações; Desmatamento; Queimadas e incêndios; Furacões e tempestades; Defesa e fronteiras; Monitoramento marítimo; Monitoramento de ativos; Movimentação de terrenos ("só capacidades, sem prometer resultados"); Riscos climáticos e ambientais. — [lovac.space/solucoes/](https://lovac.space/solucoes/)
- **Setores (14) [LOVAC].**
  - Corporate: Bancos, Seguros, Energia, Agro, Mineração, Petróleo e gás, Rodovias/ferrovias, Portos/logística, Saneamento, Imobiliário, ESG e Indústria. Agro, Mineração, Indústria, ESG, Rodovias e Saneamento estão ocultos "porque a ICEYE não tem conteúdo próprio para eles".
  - Government: Governos e defesa civil (com Defesa Civil, Meio ambiente e Gestão pública) e Defesa e segurança nacional.
  - Fonte: `CLAUDE.md`; [lovac.space/setores/](https://lovac.space/setores/)
- **Prova do site [LOVAC].**
  - 56 estudos de caso em `/cases/` (array `CASES`), quase todos briefings de enchente da ICEYE de 2020 a 2026.
  - 80+ páginas de relação com clientes e parceiros em `/projetos/`, geradas de `docs/projetos-org/*.json`, cada uma com o link do comunicado oficial.
  - Página de prêmios: `/premios/`.
  - Fonte: [lovac.space/cases/](https://lovac.space/cases/), [lovac.space/projetos/](https://lovac.space/projetos/)
- **Brasil [LOVAC].**
  - "Nenhum estudo de caso feito no Brasil aparece no site por enquanto". O briefing da ICEYE "Inundações na Zona da Mata mineira" (fev/2026) está oculto (`hidden: true`).
  - Conteúdo do briefing: 229,9 mm de chuva em Juiz de Fora entre 22 e 24/02/2026, contra média de 170,3 mm para fevereiro inteiro; 72 mortes em Juiz de Fora e Ubá, segundo a Polícia Civil de MG. O texto diz que o caso mostra "o que a observação por radar pode e o que não pode responder".
  - Fonte original: [ICEYE, Zona da Mata flood briefing](https://www.iceye.com/government/solutions/zona-da-mata-minas-gerais-brazil-flood-briefing) [ICEYE]
- **Indicadores que o site da LOVAC destaca [LOVAC citando ICEYE].** "150+ eventos analisados desde 2021"; "4x+ revisitas diárias"; "< 24 h do pico da cheia ao primeiro mapa (FEMA)"; "< 12 meses do contrato ao satélite soberano"; "1x atualização por dia" (Flood Insights). — `site.js` (`benX`, home); [lovac.space/solucoes/enchentes/](https://lovac.space/solucoes/enchentes/)

### Inferences
- A LOVAC é, na prática, um **canal de revenda/representação** com camada de comunicação e consultoria local. Toda a evidência técnica e de resultados é da ICEYE ou de clientes dela no exterior.
- O site segue uma política conservadora (só números publicados, sem demonstração, sem exclusividade), o que pesa a favor da credibilidade num diagnóstico setorial. Por outro lado, deixa sem **referência brasileira publicada**, embora existam usos documentados no RS (ver seção 4).

### Gaps
- O repositório não informa preços, modelo comercial, SLA contratual da LOVAC nem escopo do contrato LOVAC↔ICEYE (o próprio `CLAUDE.md` diz que a abrangência não foi verificada).
- Não há "Plataforma LOVAC" descrita: está pendente no `CLAUDE.md`.

---

## 2. Produtos e especificações técnicas da ICEYE (o que a LOVAC pode oferecer)

### Takeaway
A ICEYE vende em duas camadas:
1. **Dados e imagens SAR banda X**, por tarefa (tasking) ou arquivo, em modos de 27 m a 16 cm.
2. **Soluções analíticas prontas para catástrofes naturais**: a família Flood (Early Warning, Rapid Impact, Insights, Archive), Wildfire Insights e Hurricane Rapid Impact.

Para defesa, oferece ODI/ISR e constelações soberanas. As soluções de catástrofe entregam extensão, profundidade e impacto por edificação em horas (Rapid Impact) ou até 24 h após o pico (Insights), em formatos GIS (GeoJSON/raster), via API ou plataformas parceiras (Esri ArcGIS, Munich Re, Guidewire, Duck Creek, Insurity e outras). Todas as especificações abaixo são **[ICEYE]**.

### Cited Findings
**Família Flood (enchentes)**
- **Flood Early Warning.** Prevê grandes enchentes com até 4 dias (96 h) de antecedência. — [Comunicado CBK PAN/Polônia, 12/11/2026](https://www.iceye.com/newsroom/press-releases/civil-security-hub-poland-adds-iceye-flood-and-wildfire-monitoring); [Comunicado The Water Institute](https://www.iceye.com/newsroom/press-releases/iceye-and-the-water-institute-partner-to-advance-the-next-generation-of-predictive-flood-intelligence) [ICEYE]
- **Flood Rapid Impact.** Mapeia a extensão da inundação "em horas" e pode atualizar a cada 3 h (Polônia) ou a cada 6 h, automaticamente (Noruega/NVE). — [Polônia, nov/2026](https://www.iceye.com/newsroom/press-releases/civil-security-hub-poland-adds-iceye-flood-and-wildfire-monitoring); [Noruega/NVE, 18/06/2026](https://www.iceye.com/newsroom/press-releases/norwegian-water-and-energy-authority-selects-iceye-to-deliver-nationwide-satellite-monitoring) [ICEYE]
- **Flood Insights.**
  - Entrega: extensão, profundidade da água e impacto por edificação "em até 24 horas após o pico, com atualizações diárias".
  - Fontes de dados: o SAR é combinado com modelos de elevação, réguas de rio e sensores; resolução de ~30 m no mapa de profundidade, segundo o site LOVAC.
  - Formatos GIS: análise inicial em horas, depois atualização 1x/dia.
  - Fontes: [Polônia, nov/2026](https://www.iceye.com/newsroom/press-releases/civil-security-hub-poland-adds-iceye-flood-and-wildfire-monitoring); [ICEYE Flood Insights (gov)](https://www.iceye.com/solutions/government/flood-insights); prêmio Asia Insurance (descrição do júri) em `AWARDS` [ICEYE]
- **Flood Archive.** Histórico de eventos, disponível no Location Risk Intelligence da Munich Re desde jan/2026. — [Comunicado Munich Re/RMP, 09/12/2025](https://www.iceye.com/newsroom/press-releases/iceye-and-risk-management-partners-announce-strategic-global-partnership-to-expand-access-to-natural-catastrophe-solutions) [ICEYE]
- **Profundidade em até 24 h** também é o que a ICEYE entrega à Swiss Re desde 2021: "estimativas de profundidade da água em até 24 horas". — [Comunicado Swiss Re, 02/03/2021](https://www.iceye.com/newsroom/press-releases/iceye-enters-into-a-strategic-partnership-with-swiss-re-advancing-natural-catastrophe-services-with-radar-satellite-based-flood-monitoring) [ICEYE]

**Incêndios, furacões e movimentação de terreno**
- **Wildfire Insights.**
  - Entrega: avaliação de danos por estrutura (destruída/intacta) e visibilidade quase em tempo real de incêndios ativos sob fumaça e à noite.
  - Validação em Los Angeles (jan/2025): mais de 99% de precisão (das edificações apontadas como destruídas, 99% estavam de fato destruídas) e recall de 95%. A validação usou o ground truth do CAL FIRE ao longo de 12 entregas de dados para o Eaton Fire (mais de 14.000 acres) e para o Palisades Fire (mais de 23.000 acres).
  - Ressalva: é uma **autoavaliação da ICEYE**, ainda que contra dados oficiais do CAL FIRE.
  - Fontes: [ICEYE blog, "Beyond 99% precision"](https://www.iceye.com/blog/observed-data-with-precision-los-angeles-wildfires); [Wildfire Insights](https://www.iceye.com/solutions/government/wildfire-insights) [ICEYE]
- **Hurricane Rapid Impact.**
  - Compara imagens de antes e depois da chegada do furacão, com resultados em até 24 h.
  - Camadas: mapa de calor raster de 30 m com "pontuação de dano"; Hex Grid vetorial de 500 m (visão por bairro); camada de 1,5 m para danos em edificações individuais.
  - Exemplos: no furacão Melissa (Jamaica, out/2025), a ICEYE identificou ~191.000 edificações danificadas; no Milton (2024), detectou o teto rasgado do Tropicana Field.
  - Fontes: [ICEYE blog, hurricane solution for insurers](https://www.iceye.com/blog/hurricane-solution-for-insurers-9-essential-questions); [ICEYE blog, Hurricane Melissa](https://www.iceye.com/blog/government-and-ngos-using-near-real-time-data-to-expedite-hurricane-melissa-disaster-response) [ICEYE]
- **Movimentação de terreno / InSAR.**
  - A ICEYE programa pares coerentes de curto intervalo para detectar deformação do terreno. O Icelandic Met Office usa interferogramas da ICEYE desde julho de 2023 (Reykjanes; soerguimento máximo de 12 cm no período relatado) e imagens para mapear fluxos de lava em 2024–2025.
  - A ICEYE declarou que a capacidade InSAR "ainda estava em P&D" na data do artigo (nov/2023). O site LOVAC trata o tema como "só capacidades, sem prometer resultados".
  - Fonte: [ICEYE blog, Iceland InSAR](https://www.iceye.com/blog/iceye-interferometric-analysis-monitoring-potential-volcanic-eruption-in-iceland) [ICEYE]

**Modos de imagem (tasking e arquivo)**
Fonte: [ICEYE imaging modes](https://www.iceye.com/defense-and-intelligence/imaging-modes) e [Dwell](https://www.iceye.com/defense-and-intelligence/imaging-modes/dwell) [ICEYE]

| Modo | Cena | Resolução |
|---|---|---|
| Scan Wide | 200 × 300 km (até 60.000 km²) | 27 m |
| Scan | 100 × 100 km | 15 m |
| Strip | 30 × 50 km | 3 m |
| Spot Extended Area | 15 × 15 km | 1 m |
| Spot / Dwell | 5 × 5 km | 1 m |
| Spot Fine / Dwell Fine | 5 × 5 km | 0,5 m |
| Dwell Precise | 5 × 5 km | 0,25 m |

- Linha do tempo do Dwell: lançado em maio/2023, Dwell Fine em março/2024 e Dwell Precise em outubro/2024.
- Monitoramento de áreas de até 120.000 km².
- **Geração 4:** resolução de até 16 cm, e 11 cm "sujeito à norma da UIT". O contrato sueco cita 16 cm.
  - Fontes: [Suécia, comunicado](https://www.iceye.com/newsroom/press-releases/iceye-to-deliver-sovereign-space-based-intelligence-capabilities-to-the-swedish-armed-forces); [SpaceNews, 16 cm](https://spacenews.com/deploying-earth-observation-satellites-with-16-centimeter-resolution/) [ICEYE/imprensa]
- **Formatos:** SAR banda X em SLC e GRD. — [Comunicado Carta Internacional, 25/06/2020](https://www.iceye.com/newsroom/press-releases/iceye-now-contributing-to-the-international-disasters-charter) [ICEYE]

**Constelação, revisita e latência**
- **Revisita:** "4 ou mais revisitas por dia" (materiais de catástrofe); "média global de 12 vezes por dia", mais alta sobre a Noruega (jun/2026); "revisitas a cada hora", segundo a página de tecnologia.
  - Fontes: [Noruega/NVE, 18/06/2026](https://www.iceye.com/newsroom/press-releases/norwegian-water-and-energy-authority-selects-iceye-to-deliver-nationwide-satellite-monitoring); [lovac.space/tecnologia/sar/](https://lovac.space/tecnologia/sar/) [ICEYE]
- **Tamanho da constelação:**
  - "70 satélites lançados desde 2018", 8 deles em 2026 (30/03/2026, Transporter-16). — [ICEYE, Transporter-16](https://iceye.com/newsroom/press-releases/advancing-sovereign-intelligence-from-space-iceye-launches-six-new-satellites-aboard-transporter-16) [ICEYE]
  - 76 após o Transporter-17 (jul/2026), número de **fonte secundária**. — [ICEYE, Transporter-17](https://www.iceye.com/newsroom/press-releases/iceye-launches-four-new-satellites-aboard-transporter-17); [Grosswald](https://www.grosswald.org/iceye-four-sar-satellites-transporter-17-constellation-76-finnish-defence-forces-third/)
  - 84 lançados (out/2026), com produção de 50 para 100 satélites/ano até 2027, segundo cópia republicada de comunicado (não conferida no original).
  - Atenção: "lançados" inclui satélites de clientes soberanos e não equivale a "em operação na frota comercial".
- **Latência:**
  - Imagens entregues "em até 8 h, 3 h ou 1 h após a transmissão", conforme o SLA do contrato.
  - "20 minutos da coleta à entrega" e "menos de 1 h de ponta a ponta" nos sistemas táticos.
  - Com a KSAT, 15 minutos da programação ao processamento.
  - Fontes: [lovac.space/tecnologia/sar/](https://lovac.space/tecnologia/sar/) (texto ICEYE); [ICEYE/KSAT](https://www.iceye.com/newsroom/press-releases/iceye-ksat-announce-ground-segment-15-minute-tasking-to-processing-sar-image-capabilities) [ICEYE]
- **Altitude:** cerca de 550 km ([NOAA](https://www.iceye.com/newsroom/press-releases/iceye-announces-contract-with-noaa-to-tackle-environmental-hazards-often-linked-to-climate-change)); de 500 a 600 km nos satélites da JV com a Rheinmetall ([Rheinmetall, 18/12/2025](https://www.rheinmetall.com/en/media/news-watch/news/2025/12/2025-12-18-rheinmetall-and-iceye-win-billion-euro-contract-for-space-reconnaissance)).

**Entrega e integração**
- **API e arquivo:**
  - "API de entrega de arquivos" para ingestão automática a cada nova versão dos dados de catástrofe.
  - Busca no arquivo de ~60.000 imagens SAR, que retorna itens STAC.
  - Dados abertos (Open SAR Data) na AWS e em navegador STAC.
  - Fontes: [ICEYE blog, insurers' guide](https://www.iceye.com/blog/insurers-guide-access-visualize-iceye-flood-insights); [lovac.space/tecnologia/sar/#integracoes-apis](https://lovac.space/tecnologia/sar/) [ICEYE]
- **SaVoir.** **Não é plataforma da ICEYE.** É um software de planejamento de passagens de satélite (de terceiros) em que, a partir da versão 8.3.0, os cenários dos satélites ICEYE vêm pré-carregados. O tutorial do site LOVAC mostra como definir a área de interesse e ver as interseções das faixas no mapa 3D. — [lovac.space/tecnologia/sar/](https://lovac.space/tecnologia/sar/) (tutorial reproduzido da ICEYE) [ICEYE]
- **Canais de distribuição [ICEYE]:**
  - GIS de defesa civil: Esri ArcGIS (Esri Austrália; Eagle Technology na Nova Zelândia).
  - Seguros e risco: Munich Re Location Risk Intelligence, Guidewire, Duck Creek, Insurity, CoreLogic/Cotality, EigenRisk.
  - Gestão de emergência: Juvare.
  - Comunicados correspondentes em `docs/projetos-org/` (ex.: [Esri Austrália](https://www.iceye.com/newsroom/press-releases/iceye-and-esri-australia-partner-to-deliver-unprecedented-hazard-intelligence-across-australia-and-southeast-asia), [Insurity](https://www.iceye.com/newsroom/press-releases/insurity-partners-with-iceye-to-deliver-real-time-catastrophe-insights-to-pc-insurance-customers), [Juvare](https://www.iceye.com/newsroom/press-releases/iceye-and-juvare-announce-strategic-partnership-to-enhance-disaster-response-with-real-time-satellite-driven-solutions))
- **Defesa e ISR [ICEYE]:**
  - ODI (Detecção e Identificação de Objetos): processa uma imagem Dwell Fine em menos de 15 s e classifica aeronaves, veículos e embarcações com "mais de 90% de acerto"; resultado em GeoJSON em até 3 h.
  - ISR Cell móvel; constelações soberanas prontas em menos de 12 meses.
  - Fonte: [lovac.space/setores/defesa/](https://lovac.space/setores/defesa/) (páginas `software-de-inteligencia`, `isr-cell`, `missoes-soberanas`, copiadas da ICEYE)

**Público-alvo por produto (segundo comunicados) [ICEYE]**

| Produto | Público |
|---|---|
| Flood Insights / Rapid Impact / Early Warning | Defesa civil, agências estaduais e federais, seguradoras e resseguradoras, corretoras, bancos (CoreLogic), concessionárias de energia (Iberdrola) e de saneamento (Severn Trent), transportes (TfNSW) |
| Wildfire Insights | Seguradoras (Aon, Juniper Re, Liberty), defesa civil (Cal OES, Lee County) |
| Hurricane Rapid Impact | Seguradoras e resseguradoras, utilities (Iberdrola EUA/Austrália), governos |
| Dados SAR / Dwell / ODI | Defesa, inteligência, guarda costeira, marítimo (EMSA, NOAA, Windward) |
| InSAR | Geociências e infraestrutura (ainda em P&D) |

### Inferences
- Para o Brasil, as ofertas com prova internacional mais robusta são a **família Flood** (seguros, defesa civil, utilities) e, em segundo plano, Wildfire e dados marítimos. Hurricane Rapid Impact só se aplica a ciclones e vendavais, eventos menos frequentes no RS. Já o componente de vento, que a Iberdrola pilota contra ciclogênese, tem relevância potencial para o Sul do Brasil. Essa é uma inferência; a ICEYE não publicou resultados de vento fora de furacões.
- Os tempos de entrega variam conforme o produto e o contrato: "horas" (Rapid Impact), "até 24 h após o pico" (Insights) e "1–8 h após downlink" (imagem bruta, conforme SLA). Um diagnóstico deve evitar um número único.

### Gaps
- Não há ficha técnica pública conferida de precisão vertical da profundidade (erro em cm) do Flood Insights, nem validação independente dela.
- Não encontrei especificação publicada de um produto comercial de InSAR/subsidência, nem de "Hurricane Insights" além do Rapid Impact.
- O número exato de satélites **operacionais** na frota comercial em dez/2026 não foi confirmado em fonte primária. O total de 84 vem de cópia republicada.

---

## 3. Experiências internacionais com resultados (quem, onde, problema, aplicação, resultado, fonte)

### Takeaway
Os casos mais fortes e **quantificados** são:
- **FEMA 2024:** primeira análise em menos de 24 h; ~15.000 mi² (~39 mil km²) mapeados em 14 estados; "dataset primário" para as declarações de desastre dos 5 furacões.
- **Suncorp:** atendimento ao cliente antecipado em pelo menos 1 semana.
- **Polônia/tempestade Boris:** dados a cada 6 h; principal fonte nos primeiros 4 dias.
- **Liberty:** paramétrico com classificação em horas e pagamento em dias.
- **Team Rubicon:** equipes em campo em 14 h.
- **Rio Grande do Sul 2025:** R$ 4 mi para ~2.000 famílias em menos de 1 semana.

Quase todos os números vêm da ICEYE. As exceções com voz do cliente são os governos da Polônia, Suécia, Portugal e Alemanha (sobre contratos, não sobre resultados) e o governo do RS, citado em comunicado da ICEYE. **Não encontrei avaliação independente de resultados** de nenhum desses casos.

### Cited Findings
**Governos e defesa civil**
- **FEMA (EUA), temporada de furacões de 2024, com a New Light Technologies.**
  - Problema: 18 tempestades nomeadas, 11 furacões e 5 chegadas à costa; o Milton atingiu a Flórida menos de 2 semanas após o Helene, com recursos esgotados.
  - Aplicação: o Flood Insights alimentou o TEMPO, ferramenta de priorização da FEMA.
  - Resultado: primeira análise em menos de 24 h do pico de cada cheia; "quase 15.000 mi²" de inundação mapeados em 14 estados; "usado como dataset primário na aprovação das declarações de desastre dos cinco furacões" (Beryl, Debby, Francine, Helene, Milton); declarações do Helene e do Milton aprovadas "em velocidade quase recorde". Usos adicionais: busca e salvamento, avaliações preliminares de danos e rotas de imagem aérea da NOAA.
  - Histórico: desde 2021 (Ida), "quase duas dúzias" de eventos.
  - Fontes: [Estudo de caso ICEYE FEMA 2024 (PDF)](https://www.iceye.com/lp/flood-impact-data-to-fema-case-study-2025); [ICEYE blog](https://www.iceye.com/blog/geospatial-flood-impact-data-to-fema); cópia em [lovac.space/cases/fema-2024/](https://lovac.space/cases/fema-2024/) [ICEYE]
- **FEMA 2022 (Kentucky, Alasca, Porto Rico/Fiona, Flórida/Ian), com NLT e Bana Solutions.** Primeira análise em menos de 24 h; usado pelas Regiões II, IV e X da FEMA. — [ICEYE, 27/10/2022](https://www.iceye.com/newsroom/press-releases/iceye-delivers-flood-insights-from-recent-hurricanes-to-fema-in-collaboration-with-new-light-technologies-and-bana-solutions); imprensa: [Via Satellite](https://www.satellitetoday.com/government/2022/10/27/iceye-flood-data-assists-fema-in-recent-flood-events/) [ICEYE, repercutido pela imprensa]
  - **Pagamentos de Individual Assistance (IA):** **não encontrei** fonte (FEMA, GAO ou ICEYE) que ligue diretamente os dados da ICEYE a pagamentos de IA. As fontes falam de declarações, priorização e avaliações preliminares. A IA só existe após declaração presidencial ([CRS R46014](https://www.everycrsreport.com/reports/R46014.html) [INDEPENDENTE]); logo, a ligação é **indireta**, via declarações.
- **Cal OES (Califórnia), 08/10/2026.**
  - Problema: 4 dos 5 incêndios mais destrutivos da história dos EUA aconteceram no estado na última década.
  - Aplicação: Flood Insights, Flood Rapid Impact e Wildfire Insights, em uso desde fev/2026 e compartilhados com todas as agências estaduais; usados para embasar declarações de emergência locais, estaduais e federais. Nos incêndios de LA (2025), o Cal OES recebeu os dados via FEMA.
  - Números: "100+ incêndios" e "mais de uma dúzia de grandes enchentes" observados pela ICEYE no estado; missão de 3 semanas no estado de Washington.
  - Fonte: [ICEYE, 08/10/2026](https://www.iceye.com/newsroom/press-releases/state-of-california-launches-partnership-with-iceye-to-strengthen-disaster-response-capabilities) [ICEYE]
- **Lee County Emergency Management (Flórida), renovação em 11/12/2025.**
  - Aplicação: o Flood Insights deu dados por edificação no Helene para direcionar recursos a 840.000 moradores; acordo renovado com Wildfire Insights.
  - Números do briefing do Helene (análise 9, out/2024): profundidade média de 1,72 ft por edificação e 165.330 edificações impactadas na região (3.999 acima de 8 ft); Fort Myers com 25.736.
  - Fontes: [ICEYE, 11/12/2025](https://www.iceye.com/newsroom/press-releases/lee-county-renews-partnership-with-iceye-after-satellite-data-guides-response-to-major-hurricanes); [Briefing Helene (PDF)](https://iceye.com/hubfs/_SOLUTIONS/Hurricane_Helene_October%202024_ICEYE_Flood_Briefing.pdf) [ICEYE]
- **Florida Flood Hub (Univ. South Florida), 04/06/2026.** Flood Early Warning, Insights e Rapid Impact para agências estaduais e distritos de águas. Uso desde o Ian (2022) e nos furacões Debby, Helene e Milton (2024); 18+ eventos de inundação observados na Flórida desde 2022. — [ICEYE, 04/06/2026](https://www.iceye.com/newsroom/press-releases/iceye-launches-partnership-with-the-florida-flood-hub-to-improve-flood-response-and-recovery) [ICEYE]
- **Transport for NSW (Austrália), ciclone Alfred (fev/2025) e enchentes de 2022.**
  - Problema: os modelos internos de inundação precisavam de validação externa.
  - Aplicação: o Flood Insights virou "dataset de referência compartilhado" entre agências (Resilience NSW, DCS).
  - Resultado: **qualitativo, sem números**. O estudo diz que "os números exatos de usuários são desconhecidos".
  - Fonte: [lovac.space/cases/transport-nsw/](https://lovac.space/cases/transport-nsw/) (PDF da ICEYE em `pdf-cases/transport-nsw.pdf`) [ICEYE]
- **Polônia: CBK PAN / Civil Security Hub (nó da ESA), 12/11/2026.**
  - Antecedente: na tempestade Boris (set/2024), dados de inundação a cada 6 h; segundo o Centro, o Flood Rapid Impact foi "a principal fonte de informação sobre a inundação nos primeiros quatro dias".
  - Contrato: assinatura permanente da suíte Flood mais piloto de incêndio (OroraTech) e gelo em rios.
  - Fonte: [ICEYE, 12/11/2026](https://www.iceye.com/newsroom/press-releases/civil-security-hub-poland-adds-iceye-flood-and-wildfire-monitoring) [ICEYE, com citação do CBK PAN]
- **Noruega: NVE, 18/06/2026.** Licitação competitiva; contrato de 1 ano mais opção de 2, desde fev/2026. Rapid Impact a cada 6 h e Insights a cada 24 h, para calibrar modelos hidráulicos e mapas de risco. — [ICEYE](https://www.iceye.com/newsroom/press-releases/norwegian-water-and-energy-authority-selects-iceye-to-deliver-nationwide-satellite-monitoring) [ICEYE]
- **Nova Zelândia: FENZ, out/2024.** Após o ciclone Gabrielle (11 mortes, 10.000+ deslocados, NZ$ 14,5 bi de danos), a FENZ montou uma plataforma operacional comum no ArcGIS com Flood Insights e 30+ conjuntos de dados. — [ICEYE blog](https://www.iceye.com/blog/new-zealand-flood-cyclone-gabriel) [ICEYE]
- **Team Rubicon (ONG, EUA), dez/2026.** Os polígonos de inundação da ICEYE foram cruzados com o Índice de Vulnerabilidade Social (SVI) do CDC. Resultado: equipes avaliando danos "em até 14 horas" após a chegada do furacão à costa. — [ICEYE blog](https://www.iceye.com/blog/how-team-rubicon-uses-satellite-data-for-faster-emergency-response-at-the-speed-of-need) [ICEYE, com voz da ONG]

**Seguros e resseguros**
- **Tokio Marine & Nichido Fire (Japão), parceria desde 2020, Flood Insights desde 2021.**
  - Problema: nas enchentes de 2017–2018, a vistoria em campo atrasou os pagamentos.
  - Aplicação: avaliação remota de danos por edificação.
  - Resultado: o estudo da ICEYE fala em "trabalhar para reduzir custos de vistoria" e "melhorar a velocidade dos pagamentos". **Não publica percentual nem dias de redução.**
  - Fonte: [lovac.space/cases/tokio-marine/](https://lovac.space/cases/tokio-marine/) (PDF ICEYE `pdf-cases/tokio-marine.pdf`) [ICEYE]
- **Suncorp (Austrália), com a Arturo.** Nas enchentes da costa leste de 2022 ("um ano de chuva em seis semanas"), o resultado foi atendimento ao cliente antecipado em "pelo menos uma semana" e liquidação em dinheiro de sinistros de conteúdo "muito mais rápida". — [lovac.space/cases/arturo-suncorp/](https://lovac.space/cases/arturo-suncorp/) (PDF ICEYE) [ICEYE, com voz da Suncorp]
- **Swiss Re (global), 02/03/2021.**
  - Aplicação: profundidade em 24 h no CatNet®; piloto paramétrico de enchentes em Nova York (12 meses, 2023, com Guy Carpenter), em que a ICEYE verifica o gatilho por edificação; esquema paramétrico em Gana com Allianz, PNUD e IDF (jul/2022).
  - Resultado: nenhum número de pagamento publicado.
  - Fontes: [Swiss Re](https://www.iceye.com/newsroom/press-releases/iceye-enters-into-a-strategic-partnership-with-swiss-re-advancing-natural-catastrophe-services-with-radar-satellite-based-flood-monitoring); [NYC](https://www.iceye.com/newsroom/press-releases/iceye-natural-catastrophe-solutions-support-the-development-of-the-nyc-parametric-flood-pilot-program); [Gana](https://www.iceye.com/newsroom/press-releases/iceye-supports-insurance-industry-and-undp-led-initiative-to-increase-flood-resilience-in-ghana) [ICEYE]
- **Liberty (Liberty Mutual), 15/06/2026.** Seguro paramétrico de incêndio por edificação (EUA e Austrália). Cada imóvel é classificado como "destruído" ou "intacto" em horas, e o pagamento começa "em dias", sem vistoria. — [ICEYE](https://www.iceye.com/newsroom/press-releases/liberty-and-iceye-partner-to-deliver-market-first-parametric-wildfire-insurance-cover) [ICEYE]
- **Aon (Japão 2021; global 2024).** Impacto na carteira em até 24 h após o pico da água. Contexto citado: o Japão teve mais de US$ 30 bi em sinistros de vento e enchente em 2018–2019. — [2021](https://www.iceye.com/newsroom/press-releases/aon-and-iceye-launch-solution-to-better-manage-climate-risks-in-japan); [2024](https://www.iceye.com/newsroom/press-releases/iceye-and-aon-expand-collaboration-with-flood-and-wildfire-data-agreement-to-enhance-event-response) [ICEYE]
- **AXA Digital Commercial Platform (França), 21/01/2026.** Enchentes, incêndios e furacões, com resolução de ~25 cm. Sem resultados publicados. — [ICEYE](https://www.iceye.com/newsroom/press-releases/axa-and-iceye-strike-landmark-deal-to-use-ultra-high-quality-sar-data-to-track-extreme-weather-events) [ICEYE]
- **Outros sem números de resultado:** Munich Re (dez/2025), Sompo Japan (set/2026), Juniper Re (abr/2024; "impacto em horas, não em dias"), Neptune Flood (mai/2022), Mapfre Re, Descartes, Global Parametrics. Links em `docs/projetos-org/*.json`, ex.: [Juniper Re](https://www.iceye.com/newsroom/press-releases/iceye-and-juniper-re-announce-multi-year-flood-and-wildfire-data-collaboration), [Sompo](https://www.iceye.com/newsroom/press-releases/sompo-japan-and-iceye-partner-to-accelerate-flood-claims-response-using-satellite-intelligence) [ICEYE]

**Utilities e infraestrutura**
- **Iberdrola / i-DE (Espanha), 29/06/2026.** A ICEYE venceu o desafio PERSEO (40+ propostas de 10 países). Piloto de 12 meses com a suíte Flood, vento (ciclogênese) e incêndio em rede de 1,4 milhão de km de linhas; Hurricane Rapid Impact nos ativos dos EUA e da Austrália. Resultados ainda não publicados (piloto). — [ICEYE](https://www.iceye.com/newsroom/press-releases/iberdrola-selects-iceye-to-strengthen-its-network-in-the-face-of-extreme-weather) [ICEYE]
- **Severn Trent (Reino Unido), 15/12/2025.** Primeira empresa de água britânica a adotar o SAR da ICEYE (8 milhões+ de clientes). O Flood Insights é integrado ao GIS e aos sensores de esgoto para atender à Environment Agency. O piloto em Shrewsbury foi expandido para toda a área. Sem números de resultado. — [ICEYE](https://www.iceye.com/newsroom/press-releases/severn-trent-and-iceye-pioneer-satellite-based-flood-and-wastewater-monitoring-in-the-uk) [ICEYE]

**Programas soberanos e de defesa**
Contratos com voz oficial dos governos [CLIENTE] e comunicados [ICEYE]:
- **Polônia: MikroSAR/POLSARIS, ~€ 200 mi, assinado em 14/05/2025.** Entregue em 15/05/2026, menos de 12 meses após a assinatura: 4 satélites lançados, escopo básico em 10 meses, resolução de 25 cm. — [Ministério da Defesa da Polônia](https://www.gov.pl/web/obrona-narodowa/satelitarny-system-obserwacji-ziemi) [CLIENTE]; comunicado ICEYE (prefixo `iceye.com/newsroom/press-releases/iceye-delivers-mikrosar-system-to-polish-arm...`, ver `site.js`)
- **Finlândia:**
  - Forças de Defesa, ~€ 158 mi (08/09/2025), satélites SAR soberanos. — [ICEYE](https://www.iceye.com/newsroom/press-releases/iceye-signs-satellite-acquisition-agreement-with-the-finnish-defence-forces)
  - Consórcio do programa de participação industrial ligado ao F-35 (20/11/2024). — [ICEYE](https://www.iceye.com/newsroom/press-releases/iceye-to-lead-industry-consortium-to-deliver-advanced-space-technologies-and-analytics-to-finnish-government-f-35-industrial-participation-program) [ICEYE]
- **Países Baixos (Força Aérea Real), 23/06/2025.** 4 satélites de 25 cm mais segmentos terrestres; primeiro componente entregue em 4 meses; primeira missão militar de satélites do país. — [ICEYE](https://www.iceye.com/newsroom/press-releases/iceye-to-deliver-space-based-isr-capability-to-the-royal-netherlands-air-force) [ICEYE]
- **Portugal (Força Aérea).** Compra direta de 1 satélite (02/12/2025), lançado em mar/2026, mais 2 via CTI Aeroespacial (17/06/2026): 4 satélites à disposição, com foco na ZEE do Atlântico e uso civil (ambiental). — [Força Aérea Portuguesa](https://emfa.pt/news-5448-air-force-acquires-first-directoperation-satellite) [CLIENTE]; [ICEYE 2026](https://www.iceye.com/newsroom/press-releases/portugal-acquires-two-additional-iceye-sar-satellites-to-scale-sovereign-intelligence-from-space)
- **Outros:**
  - Alemanha: Rheinmetall ICEYE / SPOCK 1, ~€ 1,7 bi, 2025–2030. — [Rheinmetall](https://www.rheinmetall.com/en/media/news-watch/news/2025/12/2025-12-18-rheinmetall-and-iceye-win-billion-euro-contract-for-space-reconnaissance) [CLIENTE]
  - Suécia, 16 cm. — [Forças Armadas suecas](https://www.forsvarsmakten.se/en/news-and-events/news/swedisn-armed-forces-invests-in-space-capabilities/) [CLIENTE]
  - Grécia: 2 satélites com a ESA. — [ESA](https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/high-resolution-radar-satellites-launched-for-greece) [INDEPENDENTE/CLIENTE]
  - Ucrânia: satélite dedicado desde ago/2022.
  - Austrália: 60+ órgãos usaram os dados desde 2023; 40 mi km² cobertos (`GOV_PROJECTS.australia`, ICEYE).

**Marítimo e cooperação internacional**
- **EMSA (UE), 07/12/2022.** Contrato-quadro plurianual de imagens SAR para os serviços de OT da EMSA (guarda costeira, poluição). Sem números de resultado. — [ICEYE](https://www.iceye.com/newsroom/press-releases/iceye-announces-a-framework-contract-with-european-maritime-safety-agency) [ICEYE]
- **Windward e C4ADS.** SAR (modo Strip) fundido com AIS e IA detectou embarcações suspeitas na ZEE das Filipinas; a C4ADS detectou provável transferência noturna de petróleo entre navios. Os resultados são qualitativos. — [ICEYE blog Windward](https://www.iceye.com/blog/iceye-and-windward-maritime-domain-awareness); [Estudo C4ADS](https://www.iceye.com/lp/case-study-detecting-oil-trafficking-from-space) [ICEYE]
- **NOAA (EUA), 04/11/2021.** Após o furacão Ida, a NOAA identificou "mais de uma dúzia" de derramamentos de óleo com dados da ICEYE. — [ICEYE](https://www.iceye.com/newsroom/press-releases/iceye-announces-contract-with-noaa-to-tackle-environmental-hazards-often-linked-to-climate-change) [ICEYE]
- **Carta Internacional Espaço e Grandes Desastres.** A ICEYE é contribuinte de dados aprovado desde 2019 (processo da ESA) e oferece dados sem custo aos Usuários Autorizados; a primeira entrega foi na Somália (abr/2020). — [ICEYE, 25/06/2020](https://www.iceye.com/newsroom/press-releases/iceye-now-contributing-to-the-international-disasters-charter) [ICEYE]

**Casos-briefing com números (análises da ICEYE) [ICEYE]**
- **Washington (EUA), jan/2022:** 323 km² de inundação e 5.515 edificações atingidas, 926 delas na faixa de maior profundidade. A faixa de maior profundidade concentrou 41% das edificações afetadas em Chehalis e 3% em Centralia.
- **Sul da Flórida, jun/2024:** 6 análises em 10 dias, chegando a 1.105 km² e 7.605 edificações.
- **Red River (EUA/Canadá), 2022:** 3.998 km².
- **Kyushu (Japão), 2022:** 165,8 km².
- Fonte: [lovac.space/cases/](https://lovac.space/cases/) (PDFs em `pdf-cases/`)

### Inferences
- O **argumento de velocidade** (menos de 24 h; horas versus dias; 1 semana a menos) é o mais bem documentado e o mais transferível para defesa civil, seguros e programas de auxílio no Brasil.
- O **argumento de economia em R$/US$** (redução de custo de vistoria, % de tempo de sinistro) **não está quantificado** em nenhum caso público da ICEYE, nem no da Tokio Marine. Um diagnóstico não deve atribuir percentuais de economia.
- Os programas soberanos (Polônia, Países Baixos, Portugal) mostram rapidez de implantação (4 a 12 meses), mas são de defesa e não se aplicam diretamente a um diagnóstico do setor produtivo gaúcho, exceto como sinal da maturidade da empresa.

### Gaps
- Não há avaliação independente (auditoria, órgão público, academia) do impacto da ICEYE em nenhum caso. A FEMA não publicou métricas próprias.
- Não foi possível confirmar uso de dados da ICEYE em **pagamentos de Individual Assistance** da FEMA.
- Tokio Marine: não há número de redução do tempo de sinistro.
- Iberdrola: o piloto não tem resultados publicados.

---

## 4. Histórico da ICEYE: eventos, satélites, clientes, prêmios, América Latina e Brasil

### Takeaway
A ICEYE diz operar a maior constelação SAR comercial do mundo, com 70 satélites lançados desde 2018 até mar/2026 e ~84 até out/2026 (número não confirmado no original). Diz ter analisado 600+ eventos de enchente. Acumula prêmios de seguros (2022–2023) e de espaço e governo (2026). **No Brasil, atuou nas enchentes do RS de 2024**, via Carta Internacional (ativação 875, pedida pelo CENAD). **Em 2025**, apoiou diretamente o Governo do RS, com R$ 4 mi pagos a ~2.000 famílias em menos de 1 semana.

### Cited Findings
- **Eventos.** "600+ eventos de enchente analisados no mundo" (nov/2026), "150+ eventos analisados desde 2021" (site LOVAC) e "quase duas dúzias" de eventos para a FEMA. Os números variam conforme a data e a definição de "evento". — [Polônia, nov/2026](https://www.iceye.com/newsroom/press-releases/civil-security-hub-poland-adds-iceye-flood-and-wildfire-monitoring); [FEMA case](https://www.iceye.com/lp/flood-impact-data-to-fema-case-study-2025) [ICEYE]
- **Satélites.** 70 lançados desde 2018 (30/03/2026); cerca de 76 (jul/2026, fonte secundária); 84 (out/2026, cópia republicada). — [Transporter-16](https://iceye.com/newsroom/press-releases/advancing-sovereign-intelligence-from-space-iceye-launches-six-new-satellites-aboard-transporter-16); [Calibre Defence, 70º satélite](https://www.calibredefence.co.uk/iceye-deploys-70th-satellite-in-recent-launch-including-sovereign-fleets-for-poland-and-portugal/) [ICEYE/imprensa]
- **Porte.** "Mais de 700 funcionários"; escritórios nos EUA, Finlândia, Polônia, Espanha, Reino Unido, Austrália, Japão, EAU e Grécia (estudo FEMA 2024, publicado em 2025). — `pdf-cases/fema-2024.pdf` [ICEYE]
- **Justificativa oficial do prêmio do Presidente da Finlândia (nov/2026).** Valor de mais de € 10 bi, captação de mais de € 1 bi, mais de € 1,5 bi em contratos e sete governos europeus que compraram sistemas soberanos da ICEYE. — [Governo da Finlândia](https://valtioneuvosto.fi/en/-/president-s-internationalisation-awards-granted-to-iceye-valio-and-finnish-marine-industries); [Business Finland](https://www.businessfinland.fi/en/whats-new/press-releases/2026/internationalisation-award-of-the-president-of-the-republic-2026/) [INDEPENDENTE/governo]
- **Prêmios (dados `AWARDS` no `site.js`).**
  - **2022:**
    - Asia Insurance Industry Awards, Iniciativa de Tecnologia do Ano: o júri citou a parceria com a Tokio Marine. — [link](https://www.asiainsurancereview.com/asiaawards2022)
    - Inside P&C Honors, Solução InsureTech do Ano, pelo Flood Insights. — [link](https://www.insuranceinsiderus.com/insidepchonors2022)
    - Guidewire Insurtech Vanguards, vencedora do primeiro Pitch Day. — [link](https://www.guidewire.com/about/press-center/press-releases/20220927/iceye-wins-guidewires-first-ever-insurtech-vanguards-pitch-day)
  - **2023:**
    - InsuranceERM Awards, Inovação Insurtech do Ano (Reino Unido e Europa). — [link](https://insuranceerm.com/content/awards/insuranceerm-annual-awards-2023-uk-and-europe/winners/insurtech-innovation-of-the-year-iceye.html)
    - Axco Global Insurance Awards, Prêmio de Inovação, com Swiss Re e Guy Carpenter. — [link](https://www.axcoinfo.com/articles/axco-award-winners/)
    - Esri Partner Conference, Top Startup Partner.
  - **2024:** Building Growth (FVCA/PwC).
  - **2026:**
    - Australian Space Awards, Programa de Observação da Terra do Ano.
    - Prêmio de Internacionalização do Presidente da Finlândia, Estreante do Ano.
    - SpaceNews Icon Awards, Conquista Espacial Comercial, pelos satélites de 16 cm. — [link](https://spacenews.com/deploying-earth-observation-satellites-with-16-centimeter-resolution/)
  - Ranking: Fast Company 2022, "2ª empresa mais inovadora da EMEA".
  - Natureza: [INDEPENDENTE] quanto à premiação; os critérios são das entidades premiadoras.
- **Clientes por setor (logos e relações no site LOVAC) [ICEYE/LOVAC].**
  - Seguros e resseguros: Swiss Re, Munich Re, AXA, Tokio Marine, Suncorp, QBE, Allianz, Aon, Liberty, Sompo, Mapfre Re, Guy Carpenter, Juniper Re, Neptune, Descartes, If P&C.
  - Governo e defesa civil: FEMA, Cal OES, Lee County, Florida Flood Hub, NOAA, CDC, NSW, FENZ, NVE, CBK PAN.
  - Defesa: Polônia, Finlândia, Países Baixos, Portugal, Alemanha, Suécia, Grécia, Ucrânia, OTAN, Exército dos EUA, NRO.
  - Utilities: Iberdrola, Severn Trent.
  - Marítimo: EMSA, Windward, Spire, KSAT.
  - Fonte: [lovac.space/clientes-parceiros/](https://lovac.space/clientes-parceiros/)
- **América Latina [ICEYE].** Briefings publicados: Honduras/furacão Iota (2020), Porto Rico/Fiona (2022), México/Poza Rica (2025), Jamaica/Melissa (2025; ~191.000 edificações danificadas). A ICEYE tem uma "Senior Manager, Latin America Government Solutions" (Ariadna Gutierrez). — [lovac.space/cases/america-latina/](https://lovac.space/cases/america-latina/); [Melissa](https://www.iceye.com/solutions/government/hurricane-melissa-case-study)
- **RS 2024 [INDEPENDENTE: Carta].** Ativação 875 da Carta Internacional, de 30/04/2024, pedida pelo CENAD (Defesa Civil nacional). Entre os produtos, há mapa de inundação de Agudo e Nova Palma com aquisição ICEYE de 08/05/2024. Dados extraídos de trechos de busca: o host disasterscharter.org está bloqueado nesta sessão. — [Carta, ativação 875](https://disasterscharter.org/pt/web/guest/activations/-/article/flood-in-brazil-activation-875-); [UN-SPIDER](https://un-spider.org/es/node/11686)
- **RS 2024 e 2025 [ICEYE, com citação do governo do RS].**
  - 2024: em maio, a ICEYE mapeou as áreas inundadas no RS e forneceu dados a autoridades, defesa civil, ONGs e empresas.
  - 2025: nas enchentes de junho, apoiou a SPGG e a SEDES (plataforma MUP, programa Volta por Cima). Resultado: **R$ 4 milhões destinados a cerca de 2.000 famílias, sem cadastro prévio, em menos de uma semana**, integrando bases estaduais à inteligência geoespacial da ICEYE.
  - A secretária Danielle Calazans (SPGG) disse que os dados foram "cruciais para identificar com precisão as áreas mais atingidas" sob nuvens.
  - Fontes: [ICEYE, 10/07/2025](https://www.iceye.com/newsroom/press-releases/iceye-supports-rio-grande-do-sul-government-in-mapping-flooded-areas-and-mobilizing-humanitarian-aid); imprensa: [Teletime, 10/07/2025](https://teletime.com.br/10/07/2025/iceye-fornece-imagens-de-satelite-na-resposta-a-enchentes-no-rio-grande-do-sul/)
- **Minas Gerais 2026.** Briefing da ICEYE (Zona da Mata, fev/2026) existe, mas está oculto no site LOVAC. — [ICEYE](https://www.iceye.com/government/solutions/zona-da-mata-minas-gerais-brazil-flood-briefing)

### Inferences
- **O caso RS 2025 é a prova local mais forte** para o diagnóstico FEDERASUL: governo estadual, pagamento de auxílio, prazo de menos de 1 semana e valor em R$. O site da LOVAC hoje **não** o mostra, por causa da regra de "nenhum caso do Brasil por enquanto".
- A presença da ICEYE no Brasil é anterior à LOVAC (Carta 2024 e governo do RS em 2025, com equipe LatAm própria). Não está claro qual papel a LOVAC teve nesses projetos.

### Gaps
- Não confirmei se a LOVAC participou dos projetos do RS (2024/2025), nem a área inundada ou as edificações contadas pela ICEYE no RS: o comunicado não traz esses números.
- Não encontrei ativação do Copernicus EMS para o RS 2024 com dados da ICEYE. A busca só retornou a Carta.
- Não confirmei a contagem oficial de satélites em dez/2026 nem a contagem de clientes por setor (a ICEYE não publica).

---

## 5. Evidência independente sobre o valor econômico da observação da Terra e do SAR para risco de desastres e seguros

### Takeaway
Há evidência independente de que a observação da Terra gera benefício econômico mensurável em gestão de enchentes. O caso mais citado é o estudo EARSC/ESA (SeBS) sobre a Irlanda: ~€ 17,1 mi de benefício com mapas de inundação do Copernicus EMS em 2015–16. Os alertas precoces, que dependem de satélites, têm relação benefício-custo de 4 a 36 (Banco Mundial). Mas a literatura **não isola o SAR comercial nem a ICEYE**, e a OCDE reconhece que há "escassa evidência" sobre o benefício ao usuário final.

### Cited Findings
- **EARSC/ESA, Sentinel Benefits Study, "Flood Management in Ireland" (dez/2018, L. Mamais).**
  - Os mapas de delimitação de inundação do Copernicus EMS (Sentinel e outros satélites) geraram benefício econômico de ~€ 17,1 milhões.
  - Contexto: 107 mapas entregues entre 10/12/2015 e 15/01/2016, nas tempestades do inverno 2015–16.
  - Ressalva: número via resumo secundário; o PDF original (IIASA) está bloqueado nesta sessão.
  - Fontes: [GeoConnexion](https://geoconnexion.com/publication-articles/informed-decisions-coordinated-actions); [PDF do caso (IIASA)](https://pure.iiasa.ac.at/id/eprint/17255/1/Flood-management-Ireland-Full-case.pdf); [EARSC SeBS](https://earsc.org/sebs/?p=21742) [INDEPENDENTE, encomendado pela ESA/CE]
- **Metodologia SeBS.** Avaliação bottom-up em seis dimensões de valor, para cobrir a lacuna dos estudos macroeconômicos. Outro caso SeBS (manejo florestal na Suécia) estimou benefício direto de € 16–21 mi/ano. — [Sawyer et al., Frontiers in Environmental Science, 2022](https://www.frontiersin.org/articles/10.3389/fenvs.2022.804862); [ESA Space Economy, jun/2020](https://space-economy.esa.int/article/75/the-benefits-of-copernicus-sentinel-data-to-society-environment-and-economy) [INDEPENDENTE]
- **Banco Mundial (Hallegatte, WPS 6058, 2012).** Melhorar serviços hidrometeorológicos e alertas precoces em países em desenvolvimento custaria ~US$ 1 bi/ano, com relação benefício-custo entre 4 e 36. O custo é modesto porque componentes caros, como satélites de observação da Terra, já existem. — [World Bank WPS6058](https://documents1.worldbank.org/curated/en/190261468181486694/text/WPS6058.txt) [INDEPENDENTE]
- **Banco Mundial/OMM/Met Office (2021).** Melhorar observações de superfície em regiões carentes de dados tem relação benefício-custo global acima de 25 (observação de superfície, não satélite). — [OMM](https://wmo.int/node/13697) [INDEPENDENTE]
- **UNITAR, CommonSensing (Pacífico, 2020).** A solução espacial teve razão custo-efetividade de 0,087, contra 0,338 de drones e aeronaves. É custo-efetividade, não benefício-custo. — [UNITAR CEA report](https://www.unitar.org/sites/default/files/media/file/CEA%20report_September%202020-CommonSensing.pdf) [INDEPENDENTE]
- **OCDE.** *The Space Economy in Figures* (2019) aponta ganhos de eficiência, economia e custos evitados como principais benefícios de telecom e observação da Terra. *The Economics of Space Sustainability* registra "escassa evidência na literatura" sobre benefícios ao usuário final de serviços de observação da Terra. — [OCDE, Space Economy in Figures](https://www.oecd.org/en/publications/the-space-economy-in-figures_c5996201-en.html); [OCDE, Economics of Space Sustainability](https://oecd-ilibrary.org/science-and-technology/the-economics-of-space-sustainability_f2558ff5-en) [INDEPENDENTE]
- **EUSPA/EIOPA, white paper "EO for insurance" (mar/2026).** Dados de observação da Terra e Copernicus ajudam seguradoras e supervisores a fortalecer a gestão de riscos e a preparação para desastres. — [EUSPA/EIOPA (PDF)](https://www.euspa.europa.eu/sites/default/files/documents/EO%20for%20insurance-EUSPA-EIOPA.pdf) [INDEPENDENTE, regulador europeu]
- **Contexto de proteção securitária (JRC/CE).** Elevar a penetração do seguro de enchente a 75% na UE reduziria em até 50% as perdas das finanças públicas. Não trata de satélite, mas sustenta o argumento de seguro paramétrico. — [InsuranceERM, 17/03/2025](https://insuranceerm.com/news-comment/flood-protection-gap-in-eu-could-cost-public-finances-27bn-annually-study-finds.html); [JRC135372](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC135372/JRC135372_01.pdf) [INDEPENDENTE]

### Inferences
- Para o diagnóstico, a sustentação econômica independente fica em nível **setorial e genérico**: a observação da Terra em enchentes gera benefícios de dezenas de milhões de euros por evento ou ano (Irlanda) e os alertas precoces têm benefício-custo alto. O valor específico do **SAR comercial de alta revisita** (ICEYE) só aparece em evidência de fornecedor.
- O dado do RS 2025 (R$ 4 mi pagos em menos de 1 semana sem cadastro) é ganho de **velocidade de transferência**, não de economia de custo, e é afirmação da ICEYE com citação do governo.

### Gaps
- Não obtive o cálculo detalhado nem a faixa do SeBS Irlanda (host bloqueado), nem números de casos SeBS sobre seguros.
- Não encontrei estudo do Banco Mundial ou da OCDE com benefício-custo específico de SAR ou de satélites para seguro ou desastre. Também não há estudo independente sobre o Brasil ou o RS.
- Não encontrei avaliação independente de seguro paramétrico com gatilho SAR (piloto de NY, Gana) com resultados de pagamentos publicados.
