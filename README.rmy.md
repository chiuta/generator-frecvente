# Laboratoria e Frekvenconengiri (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 3.3.3 · **Ultimo drom neacharde:** 2026-11-22

**Statusi:** stabilo · **Offline:** pherdo

Chhiba e interfacako: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Zhivo / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — screenshot](screenshot.en.png)

Jekh audio instrumento ande jekh HTML file (`index.html`), so kerel buti ando browseri prekal Web Audio API: oscilatori A/B (adaj the binauralo modo), sekvencatori, EQ, ambientale zuvyarde, preseturi e frekvenconengere, zapisinibe, mikrofonoske mirinipa ta jekh sikavno testo e shunibnaske.

**Informativo/edukativo zhanipe; na ladzhal e doktoresko ghiavipe.** E categoriji „Solfeggio” ta „Schumann” avena katar neve (New Age) tradiciji ta nai len nisavi nauchno dovedipe; ni jekh sasto efekto na si phendo. O testo e shunibnaske sikavel jekh relativno prago ta nai medicinako audiograma. E preseturi e anavenca sar „mukhlipe katar daro” vaj sar kodoleste nai len dovedimo medicinako efekto. Te si tut zumkaripe ando kan vaj problemi e shunibnaske, dzhan ko ENT doktori. Rakh tikno o zuvyaripe ta rodzhin e kanengere-thaptyen vorbavo.

## Xasnaripe
Putr e `index.html` ande jekh neve browseri (vaj xasnisar e versia tradi prekal GitHub Pages). Pichar pe „Start” te lel o zuvyaripe; e shortcuts si ankalde ando drom pe peji (tasta `?`).

## Datenge ta privatnipe
Dikhlo ando audito: e peji na kerel nisavi rejtyakiri rodipe (nai `fetch`, CDN vaj avrutne fonturi; e fonturi si ande peji). O mikrofoni xasnisaren les numai te putres les korkoro, ta o signali si procesuime lokalno. E setaripa shaj ashen ande `localStorage`. E korkoro avrutne linkura si e meshtyakire linkura vaj e autoreskiro sajto.

## Limiti
O ladzhipe del pe pe browseri (Web Audio, MIDI, AudioWorklet). Ando jekh portfolio si jekh nevi versia e instrumentoski: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (o link si the ando banneri pe peji).

## Arakhipe e shunibnaskoro ta limitatori e zuvyaripnaskoro (3.1.0)

Jekh phenipe le patyabnaha („Haljuvav — putrav o zuvyaripe”) avel ando start: dzhi atunci o audio ankliben si mutho. Si ande jekh **limitatori e zuvyaripnaskoro** (jekh dzhugo gaj sa o zuvyaripe so zhal ko boxe/kanengere-thaptye, adaj the o testo e shunibnaske): −6 dB sar default, bichhalimo katar −30 dB dzhi ko 0 dB prekal o „LIMIT … dB” pill ando header; o limiti ashel ando `localStorage` (`generator-frecvente.volcap`) ta o patyabnipe numai pe sesia. O zuvyaripe „Master” ashel andar o limiti; e zapisime files (WAV) na si khelde. Nai medicinako aparati ta na del garancia e shunibnaske: shaj thov o aparati pe minimumo.

## Dikh the: FrequencyLaboratory

**Laboratoria e Frekvenconengiri (generator-frecvente)** (kadi aplikacia) ta **FrequencyLaboratory** si len jekh kodo ta but astarde pen. FrequencyLaboratory si e neve, buteder pherdi versia (modulari sistema, profiluri, buteder analizakere instrumentura); kadi aplikacia ashkavel e klasikano jekh-paneloski interfeisa ta del pe lesa e bibliotheka e scenenge (sekvenci e binaurale etapengere). E duj aplikaciji NA si jekhe-kerde; xasnisaren alag kheipe (peski prefiksa) ta shaj bichhalen jekh avreske jekh konfiguracia prekal jekh link (`#state=`). Ghin FrequencyLaboratory vash sa e funkciji ta kadi vash e scene ta jekh maj sasto aranzhmano.

## Istoria / Changelog

- **3.1.0 — 2026-10-27:** phenipe vash o arakhipe e shunibnaskoro le patyabnaha angla o prvo zuvyaripe + limitatori e zuvyaripnaskoro (dzhugo, −6 dB default, bichhalimo); notica „dikh the” vash FrequencyLaboratory; rindi Status/Offline; CHANGELOG.md (angluno: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: e palune nativa `alert`/`confirm`/`prompt` bichhalipe nai buteder: e mesazhi ikljon sar khetanipe notifikaciji (aria-live, ando chhib e interfeisaki), ta o mudaripe jekhe favoritoskoro prekal lungo picharipe puchel patyabnipe ando `FFF.dialog` dialogo le kit-eskoro. E etiketi „Mode m / Mode n” si akana kheruime ando sa e 8 chhiba.
- **2.2.7 — 2026-10-22:** Touch targets: o checkbox „sikav e harmonikure pe spektrumo” si ande jekh label sar tikno 24 px bareder. Nevo audito pe 360 ta 1366 px (primo starea, putrde sekcii, garude paneluri): nai buteder nisavi target tele 24 px ta nisavo tekst tele 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: touch targets ta minimumo mereta e teksteskiri; touch targets/tekst thode ande rig

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracii, arakhipe katar clickjacking.

### 2.2.4 — 2026-10-22

peskire `localStorage` chavi le prefiksa `generator-frecvente.`, nevo-bichhalde korkoro katar e phurane `lab_frecv_` chavi (save khelenas pe jekh origin le FrequencyLaboratory: e preseturi ta e tema pisinas pe jekh avreste); e technikano etiketo akana lel e 8 chhiba e interfeisako; e garude fajli-polja si etiketime ande sa e chhiba; dikhlo fokuso e tastiaturako; o banner link phiravel pe teng ekrani. mobilo ta accessibility lashariba: tekst sar tikno 12 px ta touch targets sar tikno 24 px.

### 2.2.3 — 2026-10-22
- Dzhi ko 50 aria-label/title atributi so ashile ande angleziki (adaj the ande romani-romanes) si akana kheruime ando sa e 8 chhiba; e default anava e etapengere („Stage 1/4”) lel e chhib e interfeisaki ta neveste pe live kana parudzhol.

### 2.2.2 — 2026-10-22
- O panelosko lav „theme · share” si akana kheruime ando romanikano („partajare”).

- 2.1.1 — 2026-10-19: ando banneri, jekh link „Putr e akanutni konfiguracia ande FrequencyLaboratory” (e akanutni starea ando `#state=` fragmento, nevo tab; bi rejtyakire rodipe).
- 2.1.0 — 2026-10-14: Backup ta datengo etiketo (fff-kit).

- 2.0.4 — 2026-10-12: e versia ta e data le ultimo neacharipeske si sikade ande aplikacia
- Ando start nai buteder e 6 notifikaciji „v2.0: …” (release notes so chhuven o interfeisa ~10 s, sa but pe mobilo); ashel numai jekh ekhta ghiavipe le prvo startoski. O stakos e notifikaciengo si limitime pe 3 (o maj phuro si mudardo).
- Biblioteka e preseturengiri: rodipnaskiri chhib pe sa e 6 categoriji (anav, dikhlipe, frekvencia; bi diakritikurenge, but lava), le numarotori ta jekh mesazhi vash zero rezultati; picharipe pe o etiketo e categoriako chindzhol o rodipe. CSP: `script-src` prekal hash SHA-256, bi `'unsafe-inline'` (blob: ashel dino vash AudioWorklet/worker).
- O zhanipe si akana ande `<main>`, o banneri „nevi versia” si `aside`, ta e kapiteluri ande panel e notengiro si h2 (chacho rindo h1 → h2); o BPM-polo e metronomosko si les jekh accessible etiketo. axe-core: 0 greshale pe 1280 ta 360 px.
- Pe teng ekrani (360 px) o panel e notengiro na kerel buteder horizontalno scrollingo e pejako.
- E notifikaciji (toasts) si akana jekh `status` regiuni vash e ekran-chitaci.
- O numaro e versiako si bareder ando titlu, header ta footer (v2.0 → v2.0.1 → v2.0.2). E nevi versia ashel [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licenca
MIT, pala o header le `index.html`; dikh `LICENSE`.

Audito: 2026-10-10
