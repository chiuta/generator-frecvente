# Laboratori i Frekuencave (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 3.3.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Drejtpërdrejt / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — pamje ekrani](screenshot.en.png)

Një mjet audio me një skedar të vetëm HTML (`index.html`), që ekzekutohet në shfletues përmes Web Audio API: oshilatorë A/B (përfshirë modalitetin binaural), sekuencues, EQ, tinguj ambienti, paracaktime frekuencash, regjistrim, matje me mikrofon dhe një test orientues i dëgjimit.

**Përmbajtje informuese/edukative; nuk zëvendëson këshillën mjekësore.** Kategoritë «Solfeggio» dhe «Schumann» vijnë nga tradita moderne (New Age) dhe nuk kanë vlefshmëri shkencore; nuk premtohen efekte terapeutike. Testi i dëgjimit tregon një prag relativ dhe nuk është audiogram mjekësor. Paracaktimet me emra si «çlirim nga frika» ose të ngjashme nuk kanë efekt mjekësor të provuar. Për tinitus ose probleme dëgjimi, konsultohuni me një mjek ORL. Mbajeni volumin të ulët dhe përdorni kufjet me kujdes.

## Përdorimi
Hapni `index.html` në një shfletues modern (ose përdorni versionin e publikuar përmes GitHub Pages). Shtypni «Start» për të nisur zërin; shkurtoret përshkruhen në faqe (tasti `?`).

## Të dhënat dhe privatësia
Verifikuar me auditim: faqja nuk bën asnjë kërkesë rrjeti (nuk ka `fetch`, CDN apo shkronja të jashtme; shkronjat janë të ngulitura). Mikrofoni përdoret vetëm nëse e aktivizoni shprehimisht, dhe sinjali përpunohet lokalisht. Cilësimet mund të ruhen në `localStorage`. Lidhjet e vetme të jashtme janë lidhjet vullnetare të mbështetjes dhe faqja e autorit.

## Kufizime
Sjellja varet nga shfletuesi (Web Audio, MIDI, AudioWorklet). Në të njëjtin portofol ekziston një version më i ri i mjetit: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (lidhja shfaqet edhe në banerin e faqes).

## Mbrojtja e dëgjimit dhe kufizuesi i volumit (3.1.0)

Në nisje shfaqet një paralajmërim me konfirmim («E kuptoj — aktivizo zërin»): deri atëherë dalja audio është e heshtur. Është ndërtuar një **kufizues volumi** (një tavan për gjithë zërin që dërgohet te altoparlantët/kufjet, përfshirë testin e dëgjimit): −6 dB si parazgjedhje, i rregullueshëm nga −30 dB deri në 0 dB nga etiketa «LIMIT … dB» në krye; kufiri ruhet në `localStorage` (`generator-frecvente.volcap`) dhe konfirmimi vetëm për seancën. Volumi «Master» mbetet brenda kufirit; skedarët e regjistruar (WAV) nuk preken. Nuk është pajisje mjekësore dhe nuk garanton sigurinë e dëgjimit: filloni me volumin e pajisjes në minimum.

## Shihni edhe: FrequencyLaboratory

**Laboratori i Frekuencave (generator-frecvente)** (ky aplikacion) dhe **FrequencyLaboratory** ndajnë një bazë kodi dhe mbivendosen shumë. FrequencyLaboratory është versioni më i ri, më i plotë (sistem modular, profile, më shumë mjete analize); ky aplikacion ruan ndërfaqen klasike me një panel dhe shton bibliotekën e skenave (sekuenca fazash binaurale). Dy aplikacionet NUK janë bashkuar; përdorin çelësa të veçantë ruajtjeje (parashtesë e vetë) dhe mund t'i kalojnë njëri-tjetrit një konfigurim përmes një lidhjeje (`#state=`). Zgjidhni FrequencyLaboratory për gamën e plotë të funksioneve dhe këtë për skenat dhe një paraqitje më të thjeshtë.

## Historiku / Regjistri i ndryshimeve

- **3.1.0 — 2026-10-27:** paralajmërim për mbrojtjen e dëgjimit me konfirmim para tingullit të parë + kufizues volumi (tavan, parazgjedhje −6 dB, i rregullueshëm); shënim «shihni edhe» për FrequencyLaboratory; rreshtat Statusi/Jashtë linje; CHANGELOG.md (e mëparshme: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: thirrjet e fundit native `alert`/`confirm`/`prompt` u hoqën: mesazhet shfaqen si njoftime të aksesueshme (aria-live, në gjuhën e ndërfaqes) dhe fshirja e një të preferuari me shtypje të gjatë kërkon konfirmim në dialogun `FFF.dialog` të kit-it. Etiketat «Mode m / Mode n» tani janë përkthyer në të 8 gjuhët.
- **2.2.7 — 2026-10-22:** Objektivat e prekjes: kutia e zgjedhjes «shfaq harmonikat në spektër» ndodhet në një etiketë të lartë të paktën 24 px. Auditim i ri në 360 dhe 1366 px (gjendja fillestare, seksionet e hapura, panelet e fshehura): nuk mbetet asnjë objektiv nën 24 px dhe asnjë tekst nën 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes/teksti u korrigjuan

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600.000 përsëritje, mbrojtje kundër clickjacking.

### 2.2.4 — 2026-10-22

çelësa të vetë `localStorage` me parashtesën `generator-frecvente.`, të migruar automatikisht nga çelësat e vjetër `lab_frecv_` (që përplaseshin me FrequencyLaboratory në të njëjtën origjinë: paracaktimet dhe tema mbishkruheshin mes tyre); etiketa teknike tani rendit 8 gjuhët e ndërfaqes; fushat e fshehura të skedarëve janë të etiketuara në çdo gjuhë; fokusi i dukshëm i tastierës; lidhja e banerit përthyhet në ekrane të ngushta. përmirësime për celular dhe aksesueshmëri: tekst të paktën 12 px dhe objektiva prekjeje të paktën 24 px.

### 2.2.3 — 2026-10-22
- Rreth 50 atribute aria-label/title që kishin mbetur në anglisht (përfshirë rumanishten) tani janë përkthyer në të 8 gjuhët; emrat e parazgjedhur të fazave («Stage 1/4») ndjekin gjuhën e ndërfaqes dhe përditësohen menjëherë kur ajo ndryshon.

### 2.2.2 — 2026-10-22
- Titulli i panelit «theme · share» tani është përkthyer në rumanisht («partajare»).

- 2.1.1 — 2026-10-19: në baner, një lidhje «Hap konfigurimin aktual në FrequencyLaboratory» (gjendja aktuale në fragmentin `#state=`, në skedë të re; pa kërkesa rrjeti).
- 2.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 2.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Në nisje nuk shfaqen më 6 njoftimet «v2.0: …» (shënime versioni që mbulonin ndërfaqen për ~10 s, sidomos në celular); mbetet vetëm sugjerimi i vetëm i nisjes së parë. Grumbulli i njoftimeve kufizohet në 3 (më i vjetri hiqet).
- Biblioteka e paracaktimeve: fushë kërkimi në të 6 kategoritë (emër, përshkrim, frekuencë; pa ndjeshmëri ndaj diakritikëve, terma të shumtë), me numërues dhe mesazh për zero rezultate; shtypja e një etikete kategorie pastron kërkimin. CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'` (blob: mbetet i lejuar për AudioWorklet/worker).
- Përmbajtja tani është mbështjellë në `<main>`, baneri «version më i ri» është `aside`, dhe titujt në panelin e shënimeve janë h2 (rend i saktë h1 → h2); fusha BPM e metronomit ka etiketë të aksesueshme. axe-core: 0 shkelje në 1280 dhe 360 px.
- Në ekrane të ngushta (360 px) paneli i shënimeve nuk shkakton më rrëshqitje horizontale të faqes.
- Njoftimet (toasts) tani janë rajon `status` për lexuesit e ekranit.
- Numri i versionit u rrit në titull, kokë dhe fund (v2.0 → v2.0.1 → v2.0.2). Versioni më i ri mbetet [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licenca
MIT, sipas kokës së `index.html`; shihni `LICENSE`.

Auditim: 2026-10-10
