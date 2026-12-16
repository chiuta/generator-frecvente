# Laboratório de Frequências (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versão:** 3.3.4 · **Última atualização:** 2026-11-30

**Estado:** estável · **Offline:** completo

Idiomas da interface: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Online / demonstração:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — captura de ecrã](screenshot.pt.png)

Ferramenta de áudio num único ficheiro HTML (`index.html`), executada no navegador através da Web Audio API: osciladores A/B (incluindo o modo binaural), sequenciador, equalizador, sons ambiente, predefinições de frequências, gravação, medições com o microfone e um teste auditivo indicativo.

**Conteúdo informativo/educativo; não substitui o aconselhamento médico.** As categorias «Solfeggio» e «Schumann» provêm de tradições modernas (New Age) e não têm validação científica; não se prometem efeitos terapêuticos. O teste auditivo mostra um limiar relativo e não é um audiograma médico. As predefinições com nomes do tipo «libertação do medo» ou semelhantes não têm qualquer efeito médico comprovado. Em caso de acufenos ou de problemas de audição, consulte um médico otorrinolaringologista. Mantenha o volume baixo e use os auscultadores com prudência.

## Utilização
Abra `index.html` num navegador moderno (ou a versão publicada através do GitHub Pages). Prima «Start» para iniciar o som; os atalhos estão descritos na página (tecla `?`).

## Dados e privacidade
Verificado por auditoria: a página não faz pedidos de rede (não existem `fetch`, CDN nem tipos de letra externos; os tipos de letra estão incorporados). O microfone só é utilizado se o ativar explicitamente, e o sinal é processado localmente. As definições podem ser guardadas em `localStorage`. As únicas ligações externas são as de apoio voluntário e o sítio do autor.

## Limitações
O comportamento depende do navegador (Web Audio, MIDI, AudioWorklet). Existe uma versão mais recente da ferramenta no mesmo portefólio: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (a ligação aparece também no banner da página).

## Proteção auditiva e limitador de volume (3.1.0)

Ao iniciar aparece um aviso com confirmação («Compreendi — ativar o som»): até lá a saída de áudio fica muda. Inclui um **limitador de volume** (teto para todo o som enviado às colunas/auscultadores, incluindo o teste auditivo): −6 dB por predefinição, ajustável de −30 dB a 0 dB na etiqueta «LIMITE … dB» do cabeçalho; o limite fica em `localStorage` (`generator-frecvente.volcap`) e a confirmação só durante a sessão. O volume «Master» fica dentro do limite; os ficheiros gravados (WAV) não são afetados. Não é um dispositivo médico: comece com o volume do dispositivo no mínimo.

## Ver também: FrequencyLaboratory

**Frequency Laboratory (generator-frecvente)** (esta aplicação) e **FrequencyLaboratory** partilham a base de código e sobrepõem-se muito. FrequencyLaboratory é a versão mais recente e completa; esta mantém a interface clássica de um só painel e acrescenta a biblioteca de cenas. As duas aplicações NÃO foram fundidas; usam chaves de armazenamento separadas e podem trocar a configuração através de uma ligação (`#state=`).

## Histórico / Changelog

- **3.1.0 — 2026-10-27:** aviso de proteção auditiva com confirmação antes do primeiro som + limitador de volume (teto, −6 dB predefinido, ajustável); nota «ver também» FrequencyLaboratory; linhas Estado/Offline; CHANGELOG.md (anterior: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: desapareceram as últimas chamadas nativas a `alert`/`confirm`/`prompt`: as mensagens surgem como notificações acessíveis (aria-live, no idioma da interface) e apagar um favorito com um toque longo pede confirmação no diálogo `FFF.dialog` do kit. As etiquetas «Mode m / Mode n» estão agora traduzidas nos 8 idiomas.
- **2.2.7 — 2026-10-22:** Alvos táteis: a caixa «mostrar harmónicos no espectro» fica numa etiqueta com pelo menos 24 px de altura. Nova auditoria a 360 e 1366 px (estado inicial, secções expandidas, painéis ocultos): não resta nenhum alvo abaixo de 24 px nem texto abaixo de 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: alvos táteis e texto mínimo; alvos táteis/texto corrigidos

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 com 600.000 iterações, proteção anti-clickjacking.

### 2.2.4 — 2026-10-22

chaves `localStorage` próprias com o prefixo `generator-frecvente.`, migradas automaticamente das antigas chaves `lab_frecv_` (que colidiam com o FrequencyLaboratory na mesma origem: as predefinições e o tema substituíam-se mutuamente); a etiqueta técnica lista agora os 8 idiomas da interface; os campos de ficheiro ocultos têm etiqueta em todos os idiomas; foco de teclado visível; a ligação do banner quebra linha em ecrãs estreitos. melhorias para telemóvel e acessibilidade: texto de pelo menos 12 px e áreas táteis de pelo menos 24 px.

### 2.2.3 — 2026-10-22
- Cerca de 50 atributos aria-label/title que estavam em inglês (também em romeno) estão traduzidos nos 8 idiomas; os nomes de etapa predefinidos («Etapa 1/4») acompanham o idioma da interface e atualizam-se de imediato.

### 2.2.2 — 2026-10-22
- O título do painel «tema · partilha» está agora traduzido também em romeno («partajare»).

- 2.1.1 — 2026-10-19: no banner, uma ligação «Abrir a configuração atual no FrequencyLaboratory» (o estado atual no fragmento `#state=`, num novo separador; sem pedidos de rede).
- 2.1.0 — 2026-10-14: cópia de segurança e etiquetagem de dados (fff-kit).

- 2.0.4 — 2026-10-12: a versão e a data da última atualização são apresentadas na aplicação
- No arranque deixam de aparecer as 6 notificações «v2.0: …» (notas de versão que se sobrepunham à interface durante ~10 s, sobretudo em dispositivos móveis); resta apenas a sugestão única de primeiro arranque. A pilha de notificações está limitada a 3 (a mais antiga é removida).
- Biblioteca de predefinições: campo de pesquisa em todas as 6 categorias (nome, descrição, frequência; sem distinção de diacríticos, vários termos), com contador e mensagem para zero resultados; ao premir a etiqueta de uma categoria, a pesquisa é limpa. CSP: `script-src` por hash SHA-256, sem `'unsafe-inline'` (blob: continua permitido para AudioWorklet/worker).
- O conteúdo está agora envolvido em `<main>`, o banner de «versão mais recente» é um `aside` e os títulos do painel de notas são h2 (ordem h1 → h2 correta); o campo BPM do metrónomo tem uma etiqueta acessível. axe-core: 0 violações a 1280 e 360 px.
- Em ecrãs estreitos (360 px), o painel de notas deixa de provocar deslocamento horizontal da página.
- As notificações (toasts) são agora uma região `status` para leitores de ecrã.
- O número de versão foi atualizado no título, no cabeçalho e no rodapé (v2.0 → v2.0.1 → v2.0.2). A versão mais recente continua a ser [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licença
Apache-2.0, conforme o cabeçalho de `index.html`; ver `LICENSE`.

Auditoria: 2026-10-10
