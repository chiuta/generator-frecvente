# Ğayrılıq Laboratoriyası (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 3.3.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** stabil · **Oflayn:** tam

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — ekran körünişi](screenshot.en.png)

Brauzerde Web Audio API vasıtasınen çalışqan, bir dosyadan ibaret HTML ses alâtı (`index.html`): A/B osilyatorları (binaural rejim de), sekvenser, EQ, muhit sesleri, ğayrılıq ögayarları, yazıv, mikrofon ölçümleri ve işaret mahiyetindeki işitüv sınavı.

**Malümat/talim mazmunı; tıbbiy tavsiyeni deñiştirmey.** "Solfeggio" ve "Schumann" kategoriyaları zamanavıy (New Age) an'anelerden kelip, ilmiy tasdığı yoq; hiç bir şifa tesiri vaad etilmey. İşitüv sınavı nisbiy eşikni köstere ve tıbbiy odyogramma degil. "Qorqudan azat oluv" yaki oña beñzegen adlı ögayarlarnıñ isbatlanğan tıbbiy tesiri yoq. Qulaq şıñlavı yaki işitüv meseleleri olsa, KBB (qulaq-burun-boğaz) doktoruna müracaat etiñiz. Sesni aşağı tutuñız ve qulaqlıqlarnı ehtiyatlıqnen qullanıñız.

## Qullanuv
`index.html` dosyasını zamanavıy brauzerde açıñız (yaki GitHub Pages vasıtasınen yayımlanğan versiyanı qullanıñız). Sesni başlatmaq içün "Start" düymesine basıñız; qısqa yollar saifede añlatılğan (`?` tuşu).

## Malümatlar ve mahremiyet
Denetlev ile tasdıqlanğan: saife hiç bir şebeke talabı yapmay (`fetch`, CDN yaki haricî yazı şekilleri yoq; yazı şekilleri içine kömülgen). Mikrofon ancaq siz açıq şekilde açsañız qullanıla ve sinyal yerlik işlene. Ayarlar `localStorage`de saqlanabilir. Yalıñız haricî bağlantılar könüllü destek bağlantıları ve müellifniñ internet saytıdır.

## Cheklemeler
Davranış brauzerge bağlı (Web Audio, MIDI, AudioWorklet). Aynı portfelde alâtnıñ daha yañı versiyası bar: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (bağlantı saifedeki afişada da körüne).

## İşitüvni qorçalav ve ses sınırlayıcısı (3.1.0)

Başlanğanda tasdıq soraycı bir ihtar ("Añladım — sesni açtır") çıqa: o vaqıtqa qadar ses çıqışı sessiz. **Ses sınırlayıcısı** (qoparlatqıçlarğa/qulaqlıqlarğa ketken bütün ses içün tavan, işitüv sınavı da kirmek şartınen) quruldır: ögayarı −6 dB, başlıqtaki "LIMIT … dB" düymesinden −30 dB ilen 0 dB arasında ayarlanabile; sınır `localStorage`de (`generator-frecvente.volcap`), tasdıq ise yalıñız seans içün saqlana. "Master" ses seviyesi sınır içinde qala; yazılğan dosyalarğa (WAV) tesir etilmey. Tıbbiy cihaz degil ve işitüv emniyetini temin etmey: cihaz ses seviyesini eñ aşağıdan başlañız.

## Bakıñız da: FrequencyLaboratory

**Ğayrılıq Laboratoriyası (generator-frecvente)** (bu ilova) ve **FrequencyLaboratory** bir kod tabanını paylaşa ve bir çoq yerde kesişe. FrequencyLaboratory daha yañı, daha tam versiyadır (modül sistema, profiller, daha çoq tahlil alâtı); bu ilova klassik bir panelli interfeysni saqlay ve sahne kitaphanesini (binaural basamaq ketmeketlikleri) ekley. Eki ilova birleştirilmedi; ayrı saqlav açqıçlarını (öz ön eki) qullanalar ve bağlantı (`#state=`) vasıtasınen biri-birine yapılandırma ketirebilirler. Tam imkânlar içün FrequencyLaboratory'ni, sahneler ve daha sade yerleşim içün bunı saylañız.

## Tarih / Deñişiklikler jurnalı

- **3.1.0 — 2026-10-27:** birinci sesten evel tasdıqlı işitüvni qorçalav ihtarı + ses sınırlayıcısı (tavan, ögayarı −6 dB, ayarlanabilir); FrequencyLaboratory içün "bakıñız da" notası; Status/Offline satırları; CHANGELOG.md (evelki: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: soñki yerli `alert`/`confirm`/`prompt` çağırıvları ketkenler: haberler erişilebilir bildirimler olaraq çıqa (aria-live, interfeys tilinde) ve sevgili bir ögeni uzun basıp silüv kitniñ `FFF.dialog` penceresinde tasdıq soray. "Mode m / Mode n" etiketleri endi 8 tilniñ episinde tercime etilgen.
- **2.2.7 — 2026-10-22:** Tutuv hedefleri: "garmonikalarnı spektrde köster" işaret qutusı eñ az 24 px yüksekliktegi label içinde yerleşe. 360 ve 1366 px'te tekrar denetlev (ilk vaziyet, açılğan bölümler, gizli panellar): 24 px'ten kiçik hedef ve 12 px'ten kiçik metin qalmadı.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: tutuv hedefleri ve eñ kiçik metin ölçüsi; tutuv hedefleri/metin tüzetildi

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrar, clickjacking'ke qarşı qorçalav.

### 2.2.4 — 2026-10-22

`generator-frecvente.` ön ekli öz `localStorage` açqıçları, eski `lab_frecv_` açqıçlarından özbaşına köçürilir (olar aynı origin'de FrequencyLaboratory ilen çarpışa edi: ögayarlar ve tema biri-birinin üstüne yazıla edi); texnik etiket endi 8 interfeys tilini sayay; gizli dosya saalarında her tilde etiketler bar; körünüvli klaviatura odağı; afişa bağlantısı dar ekranlarda aşağı satırğa aşa. mobil ve erişilebilirlik cilâsı: metin eñ az 12 px ve tutuv hedefleri eñ az 24 px.

### 2.2.3 — 2026-10-22
- İngilizce qalğan (Romence de dahil) taxminen 50 aria-label/title attributı endi 8 tilniñ episinde tercime etilgen; ögayarı basamaq adları ("Stage 1/4") interfeys tilini ketirip til deñişkende deral yañartıla.

### 2.2.2 — 2026-10-22
- "theme · share" panel başlığı endi Romencede tercime etilgen ("partajare").

- 2.1.1 — 2026-10-19: afişada "Cari yapılandırmanı FrequencyLaboratory'de aç" bağlantısı (cari vaziyet `#state=` parçasında, yañı sekme; şebeke talabı yoq).
- 2.1.0 — 2026-10-14: Yedek nusha ve malümatnı etiketlev (fff-kit).

- 2.0.4 — 2026-10-12: versiya ve soñki yañartuv tarihı ilovada kösterile
- Başlanğanda 6 "v2.0: …" bildirimi endi çıqmay (ösüş notaları, asılında mobilde interfeysni ~10 san. örtken); yalıñız bir ilk başlav ipucı qala. Bildirim yığını 3 ile sınırlı (eñ eskisi çıqarıla).
- Ögayarlar kitaphanesi: 6 kategoriyanıñ episinde qıdıruv sahası (ad, tasvir, ğayrılıq; diakritiksiz, bir qaç terim), sayğıç ve sıfır netice haberi ilen; kategoriya etiketine basuv qıdıruvnı arıtay. CSP: `script-src` SHA-256 hash'inen, `'unsafe-inline'` olmadan (blob: AudioWorklet/worker içün ruhsatlı qala).
- Mazmun endi `<main>` içine alınğan, "daha yañı versiya" afişası `aside`, not panelindeki başlıqlar h2 (doğru h1 → h2 tertibi); metronomnıñ BPM sahasınıñ erişilebilir etiketi bar. axe-core: 1280 ve 360 px'te 0 bozuv.
- Dar ekranlarda (360 px) not paneli endi saifeniñ gorizontal kaydırılmasına sebep olmay.
- Bildirimler (toast) endi ekran oquvcıları içün `status` mıntaqasıdır.
- Versiya numerası başlıqta (title), üst bilgide ve alt bilgide köterildi (v2.0 → v2.0.1 → v2.0.2). Daha yañı versiya [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) olaraq qala.

## Lisenziya
MIT, `index.html` başlığına köre; bakıñız `LICENSE`.

Denetlev: 2026-10-10
