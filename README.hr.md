# Laboratorij frekvencija (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 3.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Uživo / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — snimka zaslona](screenshot.en.png)

Audio alat u jednoj HTML datoteci (`index.html`) koji radi u pregledniku putem Web Audio API-ja: A/B oscilatori (uključujući binauralni način), sekvencer, EQ, ambijentalni zvukovi, unaprijed postavljene frekvencije, snimanje, mjerenja mikrofonom i orijentacijski test sluha.

**Informativni/obrazovni sadržaj; ne zamjenjuje liječnički savjet.** Kategorije „Solfeggio” i „Schumann” potječu iz modernih (New Age) tradicija i nemaju znanstvenu potvrdu; ne obećavaju se nikakvi terapijski učinci. Test sluha prikazuje relativni prag i nije medicinski audiogram. Unaprijed postavljene vrijednosti s nazivima poput „oslobađanje od straha” ili sličnima nemaju dokazan medicinski učinak. Kod tinitusa ili problema sa sluhom obratite se ORL liječniku. Držite glasnoću nisko i oprezno koristite slušalice.

## Uporaba
Otvorite `index.html` u modernom pregledniku (ili koristite verziju objavljenu putem GitHub Pages). Pritisnite „Start” za pokretanje zvuka; prečaci su opisani na stranici (tipka `?`).

## Podaci i privatnost
Provjereno revizijom: stranica ne šalje nikakve mrežne zahtjeve (nema `fetch`, CDN-a ni vanjskih fontova; fontovi su ugrađeni). Mikrofon se koristi samo ako ga izričito uključite, a signal se obrađuje lokalno. Postavke se mogu čuvati u `localStorage`. Jedine vanjske poveznice su dobrovoljne poveznice za podršku i autorova web-stranica.

## Ograničenja
Ponašanje ovisi o pregledniku (Web Audio, MIDI, AudioWorklet). U istom portfelju postoji novija verzija alata: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (poveznica se pojavljuje i u banneru na stranici).

## Zaštita sluha i ograničivač glasnoće (3.1.0)

Pri pokretanju pojavljuje se upozorenje s potvrdom („Razumijem — uključi zvuk”): do tada je audio izlaz utišan. Ugrađen je **ograničivač glasnoće** (gornja granica za sav zvuk koji ide na zvučnike/slušalice, uključujući test sluha): zadano −6 dB, podesiv od −30 dB do 0 dB putem oznake „LIMIT … dB” u zaglavlju; ograničenje se čuva u `localStorage` (`generator-frecvente.volcap`), a potvrda samo za sesiju. Glasnoća „Master” ostaje unutar ograničenja; snimljene datoteke (WAV) nisu zahvaćene. Nije medicinski uređaj i ne jamči sigurnost sluha: počnite s glasnoćom uređaja na minimumu.

## Vidi također: FrequencyLaboratory

**Laboratorij frekvencija (generator-frecvente)** (ova aplikacija) i **FrequencyLaboratory** dijele bazu koda i uvelike se preklapaju. FrequencyLaboratory je novija, potpunija verzija (modularni sustav, profili, više alata za analizu); ova aplikacija zadržava klasično jednopanelno sučelje i dodaje knjižnicu scena (nizovi binauralnih etapa). Dvije aplikacije NISU spojene; koriste odvojene ključeve pohrane (vlastiti prefiks) i mogu jedna drugoj proslijediti konfiguraciju putem poveznice (`#state=`). Odaberite FrequencyLaboratory za puni skup funkcija, a ovu za scene i jednostavniji raspored.

## Povijest / Popis promjena

- **3.1.0 — 2026-10-27:** upozorenje o zaštiti sluha s potvrdom prije prvog zvuka + ograničivač glasnoće (gornja granica, zadano −6 dB, podesiv); napomena „vidi također” za FrequencyLaboratory; retci Status/Offline; CHANGELOG.md (prethodna: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: posljednji izvorni pozivi `alert`/`confirm`/`prompt` su uklonjeni: poruke se prikazuju kao pristupačne obavijesti (aria-live, na jeziku sučelja), a brisanje favorita dugim pritiskom traži potvrdu u dijalogu `FFF.dialog` iz kita. Oznake „Mode m / Mode n” sada su prevedene na svih 8 jezika.
- **2.2.7 — 2026-10-22:** Mete dodira: potvrdni okvir „prikaži harmonike na spektru” nalazi se u elementu label visokom najmanje 24 px. Ponovna revizija na 360 i 1366 px (početno stanje, proširene sekcije, skriveni paneli): nije ostala nijedna meta ispod 24 px niti tekst ispod 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: mete dodira i najmanja veličina teksta; mete dodira/tekst ispravljeni

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga.

### 2.2.4 — 2026-10-22

vlastiti ključevi `localStorage` s prefiksom `generator-frecvente.`, automatski preneseni sa starih ključeva `lab_frecv_` (koji su se na istom origin-u sudarali s FrequencyLaboratory: unaprijed postavljene vrijednosti i tema međusobno su se prepisivale); tehnička oznaka sada navodi 8 jezika sučelja; skrivena polja za datoteke označena su na svakom jeziku; vidljiv fokus tipkovnice; poveznica u banneru prelama se na uskim zaslonima. doradba mobilne verzije i pristupačnosti: tekst najmanje 12 px i mete dodira najmanje 24 px.

### 2.2.3 — 2026-10-22
- Oko 50 atributa aria-label/title koji su ostali na engleskom (uključujući rumunjski) sada je prevedeno na svih 8 jezika; zadani nazivi etapa („Stage 1/4”) prate jezik sučelja i ažuriraju se uživo pri njegovoj promjeni.

### 2.2.2 — 2026-10-22
- Naslov ploče „theme · share” sada je preveden na rumunjski („partajare”).

- 2.1.1 — 2026-10-19: u banneru poveznica „Otvori trenutačnu konfiguraciju u FrequencyLaboratory” (trenutačno stanje u fragmentu `#state=`, nova kartica; bez mrežnih zahtjeva).
- 2.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 2.0.4 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazani su u aplikaciji
- Pri pokretanju više se ne pojavljuje 6 obavijesti „v2.0: …” (bilješke o izdanju koje su ~10 s prekrivale sučelje, osobito na mobitelu); ostaje samo jedan savjet pri prvom pokretanju. Stog obavijesti ograničen je na 3 (najstarija se uklanja).
- Knjižnica predložaka: polje za pretraživanje kroz svih 6 kategorija (naziv, opis, frekvencija; neovisno o dijakritičkim znakovima, više pojmova), s brojačem i porukom za nula rezultata; pritisak na oznaku kategorije briše pretraživanje. CSP: `script-src` prema SHA-256 hashu, bez `'unsafe-inline'` (blob: ostaje dopušten za AudioWorklet/worker).
- Sadržaj je sada omotan u `<main>`, banner „novije verzije” je `aside`, a naslovi u ploči bilježaka su h2 (ispravan redoslijed h1 → h2); polje BPM metronoma ima pristupačnu oznaku. axe-core: 0 povreda na 1280 i 360 px.
- Na uskim zaslonima (360 px) ploča bilježaka više ne uzrokuje vodoravno pomicanje stranice.
- Obavijesti (toast) sada su područje `status` za čitače zaslona.
- Broj verzije povećan je u naslovu (title), zaglavlju i podnožju (v2.0 → v2.0.1 → v2.0.2). Novija verzija ostaje [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licenca
MIT, prema zaglavlju datoteke `index.html`; vidi `LICENSE`.

Revizija: 2026-10-10
