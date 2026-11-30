# Laboratórium frekvencií (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 3.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Naživo / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — snímka obrazovky](screenshot.en.png)

Zvukový nástroj v jedinom súbore HTML (`index.html`), ktorý beží v prehliadači cez Web Audio API: oscilátory A/B (vrátane binaurálneho režimu), sekvenčný prehrávač, ekvalizér, ambientné zvuky, predvoľby frekvencií, nahrávanie, merania mikrofónom a orientačný test sluchu.

**Informatívny/vzdelávací obsah; nenahrádza lekársku radu.** Kategórie „Solfeggio“ a „Schumann“ pochádzajú z moderných (New Age) tradícií a nemajú vedecké overenie; nesľubujú sa žiadne terapeutické účinky. Test sluchu ukazuje relatívny prah a nie je lekárskym audiogramom. Predvoľby s názvami ako „oslobodenie od strachu“ alebo podobnými nemajú preukázaný lekársky účinok. Pri tinnitu alebo problémoch so sluchom sa obráťte na lekára ORL. Hlasitosť držte nízko a so slúchadlami zaobchádzajte opatrne.

## Použitie
Otvorte `index.html` v modernom prehliadači (alebo použite verziu zverejnenú cez GitHub Pages). Stlačením „Start“ spustíte zvuk; skratky sú popísané na stránke (kláves `?`).

## Údaje a súkromie
Overené auditom: stránka nevykonáva žiadne sieťové požiadavky (nie je tu `fetch`, CDN ani externé písma; písma sú vložené). Mikrofón sa používa len vtedy, ak ho výslovne zapnete, a signál sa spracúva lokálne. Nastavenia sa môžu ukladať do `localStorage`. Jediné externé odkazy sú dobrovoľné odkazy na podporu a web autora.

## Obmedzenia
Správanie závisí od prehliadača (Web Audio, MIDI, AudioWorklet). V tom istom portfóliu existuje novšia verzia nástroja: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (odkaz sa zobrazuje aj v bannere na stránke).

## Ochrana sluchu a obmedzovač hlasitosti (3.1.0)

Pri spustení sa zobrazí upozornenie s potvrdením („Rozumiem — zapnúť zvuk“): dovtedy je zvukový výstup stlmený. Je zabudovaný **obmedzovač hlasitosti** (strop pre všetok zvuk posielaný do reproduktorov/slúchadiel vrátane testu sluchu): predvolene −6 dB, nastaviteľný od −30 dB do 0 dB cez štítok „LIMIT … dB“ v hlavičke; limit sa ukladá do `localStorage` (`generator-frecvente.volcap`) a potvrdenie len pre reláciu. Hlasitosť „Master“ zostáva v rámci limitu; nahrané súbory (WAV) to neovplyvní. Nejde o zdravotnícku pomôcku a nezaručuje bezpečnosť sluchu: začnite s hlasitosťou zariadenia na minime.

## Pozri tiež: FrequencyLaboratory

**Laboratórium frekvencií (generator-frecvente)** (táto aplikácia) a **FrequencyLaboratory** zdieľajú kódovú základňu a v mnohom sa prekrývajú. FrequencyLaboratory je novšia, úplnejšia verzia (modulárny systém, profily, viac analytických nástrojov); táto aplikácia si zachováva klasické jednopanelové rozhranie a pridáva knižnicu scén (postupnosti binaurálnych etáp). Obe aplikácie NIE SÚ zlúčené; používajú oddelené kľúče úložiska (vlastná predpona) a môžu si navzájom odovzdať konfiguráciu cez odkaz (`#state=`). FrequencyLaboratory zvoľte pre plnú sadu funkcií a túto pre scény a jednoduchšie rozloženie.

## História / Zoznam zmien

- **3.1.0 — 2026-10-27:** upozornenie na ochranu sluchu s potvrdením pred prvým zvukom + obmedzovač hlasitosti (strop, predvolene −6 dB, nastaviteľný); poznámka „pozri tiež“ o FrequencyLaboratory; riadky Status/Offline; CHANGELOG.md (predchádzajúca: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: posledné natívne volania `alert`/`confirm`/`prompt` zmizli: správy sa zobrazujú ako prístupné oznámenia (aria-live, v jazyku rozhrania) a odstránenie obľúbenej položky dlhým stlačením žiada o potvrdenie v dialógu `FFF.dialog` zo sady. Štítky „Mode m / Mode n“ sú teraz preložené vo všetkých 8 jazykoch.
- **2.2.7 — 2026-10-22:** Dotykové plochy: začiarkavacie políčko „zobraziť harmonické na spektre“ je v prvku label vysokom aspoň 24 px. Opätovný audit pri 360 a 1366 px (východiskový stav, rozbalené sekcie, skryté panely): nezostala žiadna plocha pod 24 px ani text pod 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 2.2.4 — 2026-10-22

vlastné kľúče `localStorage` s predponou `generator-frecvente.`, automaticky migrované zo starých kľúčov `lab_frecv_` (ktoré sa na tom istom origin dostávali do konfliktu s FrequencyLaboratory: predvoľby a téma sa navzájom prepisovali); technický štítok teraz uvádza 8 jazykov rozhrania; skryté polia súborov sú označené v každom jazyku; viditeľné zameranie klávesnice; odkaz v bannere sa na úzkych obrazovkách zalamuje. dopracovanie mobilnej verzie a prístupnosti: text aspoň 12 px a dotykové plochy aspoň 24 px.

### 2.2.3 — 2026-10-22
- Približne 50 atribútov aria-label/title, ktoré zostali v angličtine (vrátane rumunčiny), je teraz preložených vo všetkých 8 jazykoch; predvolené názvy etáp („Stage 1/4“) sledujú jazyk rozhrania a po jeho zmene sa aktualizujú naživo.

### 2.2.2 — 2026-10-22
- Názov panela „theme · share“ je teraz preložený v rumunčine („partajare“).

- 2.1.1 — 2026-10-19: v bannere odkaz „Otvoriť aktuálnu konfiguráciu vo FrequencyLaboratory“ (aktuálny stav vo fragmente `#state=`, nová karta; žiadne sieťové požiadavky).
- 2.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 2.0.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Pri spustení sa už nezobrazuje 6 oznámení „v2.0: …“ (poznámky k vydaniu, ktoré približne 10 s prekrývali rozhranie, najmä na mobile); zostáva len jediná nápoveda pri prvom spustení. Zásobník oznámení je obmedzený na 3 (najstaršie sa odstráni).
- Knižnica predvolieb: vyhľadávacie pole naprieč všetkými 6 kategóriami (názov, popis, frekvencia; bez ohľadu na diakritiku, viac pojmov), s počítadlom a správou pri nulovom počte výsledkov; stlačením štítku kategórie sa vyhľadávanie vymaže. CSP: `script-src` podľa hashu SHA-256, bez `'unsafe-inline'` (blob: zostáva povolený pre AudioWorklet/worker).
- Obsah je teraz zabalený v `<main>`, banner „novšej verzie“ je `aside` a nadpisy v paneli poznámok sú h2 (správne poradie h1 → h2); pole BPM metronómu má prístupný štítok. axe-core: 0 porušení pri 1280 a 360 px.
- Na úzkych obrazovkách (360 px) panel poznámok už nespôsobuje vodorovné posúvanie stránky.
- Oznámenia (toast) sú teraz oblasťou `status` pre čítačky obrazovky.
- Číslo verzie bolo zvýšené v titulku (title), hlavičke a pätičke (v2.0 → v2.0.1 → v2.0.2). Novšou verziou zostáva [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licencia
MIT, podľa hlavičky `index.html`; pozri `LICENSE`.

Audit: 2026-10-10
