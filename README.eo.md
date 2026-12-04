# Frekvenca Laboratorio (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 3.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plena

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Rekte / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — ekrankopio](screenshot.en.png)

Sonilo en unu sola HTML-dosiero (`index.html`), kiu funkcias en la retumilo per la Web Audio API: oscilatoroj A/B (inkluzive de binaŭra reĝimo), sekvencilo, ekvalizilo, ĉirkaŭaj sonoj, antaŭagordoj de frekvencoj, registrado, mikrofonaj mezuroj kaj indika aŭdtesto.

**Informa/eduka enhavo; ĝi ne anstataŭas kuracistan konsilon.** La kategorioj „Solfeggio" kaj „Schumann" devenas el modernaj (New Age) tradicioj kaj ne havas sciencan validigon; neniu terapia efiko estas promesata. La aŭdtesto montras relativan sojlon kaj ne estas medicina aŭdiogramo. Antaŭagordoj kun nomoj kiel „liberiĝo de timo" aŭ similaj ne havas pruvitan medicinan efikon. Pri tinito aŭ aŭdaj problemoj, konsultu otorinolaringologon. Tenu la laŭtecon malalta kaj uzu kapaŭskultilojn singarde.

## Uzado
Malfermu `index.html` en moderna retumilo (aŭ uzu la version publikigitan per GitHub Pages). Premu „Start" por komenci la sonon; la ŝparvojoj estas priskribitaj en la paĝo (klavo `?`).

## Datumoj kaj privateco
Kontrolite per revizio: la paĝo faras neniun retan peton (ne ekzistas `fetch`, CDN nek eksteraj tiparoj; la tiparoj estas enmetitaj). La mikrofono estas uzata nur se vi ŝaltas ĝin eksplicite, kaj la signalo estas prilaborata loke. Agordoj povas esti konservataj en `localStorage`. La solaj eksteraj ligiloj estas la libervolaj subtenaj ligiloj kaj la retejo de la aŭtoro.

## Limigoj
La konduto dependas de la retumilo (Web Audio, MIDI, AudioWorklet). En la sama portfolio ekzistas pli nova versio de la ilo: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (la ligilo aperas ankaŭ en la rubando de la paĝo).

## Aŭdprotekto kaj laŭteclimigilo (3.1.0)

Ĉe starto aperas averto kun konfirmo („Mi komprenas — ŝalti sonon"): ĝis tiam la sona eligo estas silentigita. Enkonstruita estas **laŭteclimigilo** (plafono por la tuta sono sendata al laŭtparoliloj/kapaŭskultiloj, inkluzive de la aŭdtesto): −6 dB implicite, ĝustigebla de −30 dB ĝis 0 dB per la etikedo „LIMIT … dB" en la kaplinio; la limo estas konservata en `localStorage` (`generator-frecvente.volcap`) kaj la konfirmo nur por la seanco. La laŭteco „Master" restas ene de la limo; registritaj dosieroj (WAV) ne estas tuŝataj. Ĝi ne estas medicina aparato kaj ne garantias aŭdsekurecon: komencu kun la laŭteco de la aparato ĉe minimumo.

## Vidu ankaŭ: FrequencyLaboratory

**Frekvenca Laboratorio (generator-frecvente)** (ĉi tiu aplikaĵo) kaj **FrequencyLaboratory** havas komunan kodbazon kaj multe interkovras. FrequencyLaboratory estas la pli nova, pli kompleta versio (modula sistemo, profiloj, pli da analizaj iloj); ĉi tiu aplikaĵo konservas la klasikan unupanelan interfacon kaj aldonas la bibliotekon de scenoj (vicoj de binaŭraj etapoj). La du aplikaĵoj NE estas kunfanditaj; ili uzas apartajn konservŝlosilojn (propran prefikson) kaj povas transdoni agordon unu al la alia per ligilo (`#state=`). Elektu FrequencyLaboratory por la plena funkcia aro kaj ĉi tiun por scenoj kaj pli simpla aranĝo.

## Historio / Ŝanĝaro

- **3.1.0 — 2026-10-27:** aŭdprotekta averto kun konfirmo antaŭ la unua sono + laŭteclimigilo (plafono, implicite −6 dB, ĝustigebla); noto „vidu ankaŭ" pri FrequencyLaboratory; linioj Stato/Senrete; CHANGELOG.md (antaŭa: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: la lastaj denaskaj vokoj de `alert`/`confirm`/`prompt` malaperis: mesaĝoj aperas kiel alirebla sciigoj (aria-live, en la lingvo de la interfaco) kaj forigo de plej ŝatata elemento per longa premo petas konfirmon en la dialogo `FFF.dialog` de la kit. La etikedoj „Mode m / Mode n" nun estas tradukitaj en ĉiujn 8 lingvojn.
- **2.2.7 — 2026-10-22:** Tuŝcelaj areoj: la markobutono „montri harmonaĵojn sur la spektro" troviĝas en etikedo alta almenaŭ 24 px. Nova revizio ĉe 360 kaj 1366 px (komenca stato, disfaldataj sekcioj, kaŝitaj paneloj): restas neniu celo sub 24 px kaj neniu teksto sub 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grando; tuŝceloj/teksto korektitaj

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 2.2.4 — 2026-10-22

propraj `localStorage`-ŝlosiloj kun la prefikso `generator-frecvente.`, aŭtomate migritaj de la malnovaj ŝlosiloj `lab_frecv_` (kiuj konfliktis kun FrequencyLaboratory en la sama origino: antaŭagordoj kaj etoso reciproke interskribis sin); la teknika etikedo nun listigas la 8 lingvojn de la interfaco; la kaŝitaj dosierkampoj estas etikedataj en ĉiu lingvo; videbla klavara fokuso; la ligilo de la rubando ĉirkaŭfaldiĝas sur mallarĝaj ekranoj. plibonigoj por poŝaparatoj kaj alirebleco: teksto almenaŭ 12 px kaj tuŝceloj almenaŭ 24 px.

### 2.2.3 — 2026-10-22
- Ĉirkaŭ 50 atributoj aria-label/title, kiuj restis en la angla (inkluzive de la rumana), nun estas tradukitaj en ĉiujn 8 lingvojn; la implicitaj nomoj de etapoj („Stage 1/4") sekvas la lingvon de la interfaco kaj ĝisdatiĝas tuj kiam ĝi ŝanĝiĝas.

### 2.2.2 — 2026-10-22
- La titolo de la panelo „theme · share" nun estas tradukita en la rumanan („partajare").

- 2.1.1 — 2026-10-19: en la rubando, ligilo „Malfermi la nunan agordon en FrequencyLaboratory" (la nuna stato en la fragmento `#state=`, en nova langeto; neniu reta peto).
- 2.1.0 — 2026-10-14: Savkopio kaj etikedado de datumoj (fff-kit).

- 2.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- Ĉe starto ne plu aperas la 6 sciigoj „v2.0: …" (eldonnotoj, kiuj kovris la interfacon dum ~10 s, precipe sur poŝtelefonoj); restas nur la unusola komenca sugesto. La stako de sciigoj estas limigita al 3 (la plej malnova estas forigata).
- Biblioteko de antaŭagordoj: serĉkampo tra ĉiuj 6 kategorioj (nomo, priskribo, frekvenco; sendistinga pri diakritaĵoj, pluraj terminoj), kun nombrilo kaj mesaĝo pri nula rezulto; premo de kategoria etikedo forigas la serĉon. CSP: `script-src` per SHA-256-haketo, sen `'unsafe-inline'` (blob: restas permesita por AudioWorklet/worker).
- La enhavo nun estas envolvita en `<main>`, la rubando „pli nova versio" estas `aside`, kaj la titoloj en la notpanelo estas h2 (ĝusta ordo h1 → h2); la BPM-kampo de la metronomo havas alireblan etikedon. axe-core: 0 malrespektoj ĉe 1280 kaj 360 px.
- Sur mallarĝaj ekranoj (360 px) la notpanelo ne plu kaŭzas horizontalan rulumadon de la paĝo.
- La sciigoj (toasts) nun estas regiono `status` por ekranlegiloj.
- La versionumero estis plialtigita en la titolo, kaplinio kaj piedlinio (v2.0 → v2.0.1 → v2.0.2). La pli nova versio restas [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licenco
MIT, laŭ la kaplinio de `index.html`; vidu `LICENSE`.

Revizio: 2026-10-10
