# Laboratorium Frequentiarum (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 3.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plenus

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**In vivo / demonstratio:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — imago tabulae](screenshot.en.png)

Instrumentum sonorum in uno tantum fasciculo HTML (`index.html`), quod in navigatro per Web Audio API operatur: oscillatores A/B (modo binaurali inclusa), sequentiarius, aequator (EQ), soni ambientales, praeposita frequentiarum, recordatio, mensurae microphono factae et probatio auditus indicativa.

**Contentum informativum/educativum; consilium medicum non substituit.** Categoriae «Solfeggio» et «Schumann» ex traditionibus modernis (New Age) oriuntur nec confirmationem scientificam habent; nulli effectus therapeutici promittuntur. Probatio auditus limen relativum ostendit nec est audiogramma medicum. Praeposita nominibus ut «liberatio a timore» vel similibus nullum effectum medicum probatum habent. Si tinnitus vel auditus difficultates adsunt, medicum aurium consule. Sonum humilem serva et auriculares caute adhibe.

## Usus
Aperi `index.html` in navigatro recenti (vel versione per GitHub Pages edita utere). Preme «Start» ut sonus incipiat; compendia in pagina describuntur (clavis `?`).

## Data et secretum
Auditu comprobatum: pagina nullas rogationes retis facit (nec `fetch`, nec CDN, nec litterae externae adsunt; litterae insertae sunt). Microphonum solum adhibetur si expresse accendis, et signum localiter tractatur. Optiones in `localStorage` servari possunt. Solae nexus externi sunt nexus voluntarii subsidii et situs auctoris.

## Limitationes
Operatio a navigatro pendet (Web Audio, MIDI, AudioWorklet). In eodem portfolio exstat versio recentior instrumenti: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (nexus etiam in vexillo paginae apparet).

## Tutela auditus et limitator sonitus (3.1.0)

Initio monitio cum confirmatione apparet («Intellego — sonum accende»): usque tum exitus sonorus silet. **Limitator sonitus** (fastigium omnibus sonis ad sonitores/auriculares missis, probatione auditus inclusa) inest: −6 dB ex instituto, ab −30 dB ad 0 dB per titulum «LIMIT … dB» in capite regulabilis; limes in `localStorage` servatur (`generator-frecvente.volcap`), confirmatio autem in sessione tantum. Sonitus «Master» intra limitem manet; fasciculi recordati (WAV) non afficiuntur. Non est instrumentum medicum neque salutem auditus spondet: incipe cum sonitu machinae minimo.

## Vide etiam: FrequencyLaboratory

**Laboratorium Frequentiarum (generator-frecvente)** (haec applicatio) et **FrequencyLaboratory** codicis fundamentum commune habent et multum inter se congruunt. FrequencyLaboratory est versio recentior et plenior (systema modulare, profila, plura instrumenta analyseos); haec applicatio faciem classicam unius tabulae servat et bibliothecam scaenarum (series graduum binauralium) addit. Duae applicationes NON sunt coniunctae; claves repositionis separatas (praefixum proprium) adhibent et configurationem per nexum (`#state=`) inter se tradere possunt. FrequencyLaboratory elige ad plenam copiam functionum, hanc autem ad scaenas et dispositionem simpliciorem.

## Historia / Index mutationum

- **3.1.0 — 2026-10-27:** monitio de tutela auditus cum confirmatione ante primum sonum + limitator sonitus (fastigium, ex instituto −6 dB, regulabile); nota «vide etiam» de FrequencyLaboratory; lineae Status/Sine rete; CHANGELOG.md (prior: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: ultimae vocationes nativae `alert`/`confirm`/`prompt` sublatae sunt: nuntii ut notificationes accessibiles (aria-live, lingua interfaciei) apparent, et deletio rei dilectae longa pressione confirmationem in dialogo `FFF.dialog` instrumenti kit petit. Tituli «Mode m / Mode n» nunc in omnes 8 linguas versi sunt.
- **2.2.7 — 2026-10-22:** Metae tactus: capsa deligendi «ostende harmonicos in spectro» in titulo altitudinis minimum 24 px sita est. Iterata inspectio ad 360 et 1366 px (status initialis, sectiones expansae, tabulae absconditae): nulla meta infra 24 px nullusque textus infra 12 px relinquitur.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: metae tactus et minima magnitudo textus; metae tactus/textus correcti

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 2.2.4 — 2026-10-22

claves `localStorage` propriae cum praefixo `generator-frecvente.`, e veteribus clavibus `lab_frecv_` sponte translatae (quae cum FrequencyLaboratory in eadem origine colliserant: praeposita et thema se invicem superscribebant); titulus technicus nunc 8 linguas interfaciei enumerat; campi fasciculorum absconditi in omni lingua titulis instructi sunt; focus claviaturae visibilis; nexus vexilli in angustis tabulis in lineas dividitur. expolitio pro telephonis mobilibus et accessibilitate: textus minimum 12 px et metae tactus minimum 24 px.

### 2.2.3 — 2026-10-22
- Circiter 50 attributa aria-label/title, quae Anglice (Romanice quoque) manserant, nunc in omnes 8 linguas versa sunt; nomina graduum ex instituto («Stage 1/4») linguam interfaciei sequuntur et statim renovantur cum ea mutatur.

### 2.2.2 — 2026-10-22
- Titulus tabulae «theme · share» nunc Romanice versus est («partajare»).

- 2.1.1 — 2026-10-19: in vexillo nexus «Aperi configurationem praesentem in FrequencyLaboratory» (status praesens in fragmento `#state=`, in nova tabella; nullae rogationes retis).
- 2.1.0 — 2026-10-14: Exemplar subsidiarium et notatio datorum (fff-kit).

- 2.0.4 — 2026-10-12: versio et dies ultimae renovationis in applicatione monstrantur
- Initio sex notificationes «v2.0: …» non iam apparent (notae editionis quae interfaciem per ~10 s tegebant, praesertim in telephonis mobilibus); sola prima indicatio initii manet. Acervus notificationum ad 3 terminatur (vetustissima removetur).
- Bibliotheca praepositorum: campus quaerendi per omnes 6 categorias (nomen, descriptio, frequentia; diacriticis neglectis, pluribus terminis), cum numeratore et nuntio nullorum eventuum; pressio tituli categoriae quaesitionem purgat. CSP: `script-src` per haesum SHA-256, sine `'unsafe-inline'` (blob: pro AudioWorklet/worker permissum manet).
- Contentum nunc in `<main>` involutum est, vexillum «versio recentior» est `aside`, et tituli in tabula notarum sunt h2 (ordo rectus h1 → h2); campus BPM metronomi titulum accessibilem habet. axe-core: 0 violationes ad 1280 et 360 px.
- In angustis tabulis (360 px) tabula notarum non iam volutationem horizontalem paginae efficit.
- Notificationes (toasts) nunc regio `status` pro lectoribus tabulae sunt.
- Numerus versionis in titulo, capite et pede auctus est (v2.0 → v2.0.1 → v2.0.2). Versio recentior manet [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licentia
MIT, secundum caput fasciculi `index.html`; vide `LICENSE`.

Inspectio: 2026-10-10
