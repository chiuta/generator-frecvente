# Frekans Laboratuvarı (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 3.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — ekran görüntüsü](screenshot.en.png)

Tarayıcıda Web Audio API aracılığıyla çalışan, tek dosyalı bir HTML ses aracı (`index.html`): A/B osilatörleri (binaural mod dahil), sekanser, EQ, ortam sesleri, frekans ön ayarları, kayıt, mikrofon ölçümleri ve gösterge niteliğinde bir işitme testi.

**Bilgilendirme/eğitim amaçlı içerik; tıbbi tavsiyenin yerini tutmaz.** "Solfeggio" ve "Schumann" kategorileri modern (New Age) geleneklerden gelir ve bilimsel bir doğrulaması yoktur; hiçbir tedavi edici etki vaat edilmez. İşitme testi göreli bir eşik gösterir ve tıbbi bir odyogram değildir. "Korkudan kurtulma" veya benzeri adlara sahip ön ayarların kanıtlanmış bir tıbbi etkisi yoktur. Kulak çınlaması veya işitme sorunlarında bir KBB doktoruna başvurun. Sesi kısık tutun ve kulaklığı dikkatli kullanın.

## Kullanım
`index.html` dosyasını modern bir tarayıcıda açın (veya GitHub Pages üzerinden yayımlanan sürümü kullanın). Sesi başlatmak için "Start" düğmesine basın; kısayollar sayfada anlatılmıştır (`?` tuşu).

## Veriler ve gizlilik
Denetimle doğrulanmıştır: sayfa hiçbir ağ isteği yapmaz (`fetch`, CDN veya harici yazı tipi yoktur; yazı tipleri gömülüdür). Mikrofon yalnızca siz açıkça etkinleştirirseniz kullanılır ve sinyal yerel olarak işlenir. Ayarlar `localStorage` içinde saklanabilir. Tek harici bağlantılar gönüllü destek bağlantıları ve yazarın web sitesidir.

## Sınırlamalar
Davranış tarayıcıya bağlıdır (Web Audio, MIDI, AudioWorklet). Aynı portföyde aracın daha yeni bir sürümü vardır: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (bağlantı sayfadaki afişte de görünür).

## İşitme koruması ve ses sınırlayıcı (3.1.0)

Açılışta onay isteyen bir uyarı ("Anladım — sesi etkinleştir") görünür: o zamana kadar ses çıkışı sessizdedir. Yerleşik bir **ses sınırlayıcı** (hoparlörlere/kulaklıklara giden tüm sesler için, işitme testi dahil, bir tavan değeri) bulunur: varsayılan −6 dB, başlıktaki "LIMIT … dB" düğmesinden −30 dB ile 0 dB arasında ayarlanabilir; sınır `localStorage` içinde (`generator-frecvente.volcap`) saklanır, onay ise yalnızca oturum için geçerlidir. "Master" ses seviyesi sınırın içinde kalır; kaydedilen dosyalar (WAV) etkilenmez. Tıbbi bir cihaz değildir ve işitme güvenliğini garanti etmez: cihaz ses seviyesini en düşükte başlatın.

## Ayrıca bkz.: FrequencyLaboratory

**Frekans Laboratuvarı (generator-frecvente)** (bu uygulama) ve **FrequencyLaboratory** aynı kod tabanını paylaşır ve büyük ölçüde örtüşür. FrequencyLaboratory daha yeni ve daha eksiksiz sürümdür (modüler sistem, profiller, daha fazla analiz aracı); bu uygulama klasik tek panelli arayüzü korur ve sahne kitaplığını (binaural aşama dizileri) ekler. İki uygulama birleştirilmedi; ayrı depolama anahtarları (kendi öneki) kullanırlar ve bir bağlantı (`#state=`) aracılığıyla birbirlerine yapılandırma aktarabilirler. Tam özellik kümesi için FrequencyLaboratory'yi, sahneler ve daha sade bir düzen için bunu seçin.

## Geçmiş / Değişiklik günlüğü

- **3.1.0 — 2026-10-27:** ilk sesten önce onaylı işitme koruma uyarısı + ses sınırlayıcı (tavan, varsayılan −6 dB, ayarlanabilir); FrequencyLaboratory için "ayrıca bkz." notu; Status/Offline satırları; CHANGELOG.md (önceki: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: son yerel `alert`/`confirm`/`prompt` çağrıları kaldırıldı: iletiler erişilebilir bildirimler olarak görünür (aria-live, arayüz dilinde) ve bir favoriyi uzun basarak silmek, kitin `FFF.dialog` iletişim kutusunda onay ister. "Mode m / Mode n" etiketleri artık 8 dilin hepsinde çevrilmiştir.
- **2.2.7 — 2026-10-22:** Dokunma hedefleri: "harmonikleri spektrumda göster" onay kutusu en az 24 px yüksekliğinde bir label içinde yer alır. 360 ve 1366 px'te yeniden denetim (başlangıç durumu, genişletilmiş bölümler, gizli paneller): 24 px'in altında hedef ve 12 px'in altında metin kalmadı.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması.

### 2.2.4 — 2026-10-22

`generator-frecvente.` önekli kendi `localStorage` anahtarları, eski `lab_frecv_` anahtarlarından otomatik olarak taşınır (bunlar aynı origin üzerinde FrequencyLaboratory ile çakışıyordu: ön ayarlar ve tema birbirinin üzerine yazıyordu); teknik etiket artık 8 arayüz dilini listeler; gizli dosya alanları her dilde etiketlenmiştir; görünür klavye odağı; afiş bağlantısı dar ekranlarda alt satıra sarılır. mobil ve erişilebilirlik iyileştirmesi: metin en az 12 px ve dokunma hedefleri en az 24 px.

### 2.2.3 — 2026-10-22
- İngilizce kalmış (Rumence dahil) yaklaşık 50 aria-label/title özniteliği artık 8 dilin hepsinde çevrilmiştir; varsayılan aşama adları ("Stage 1/4") arayüz dilini izler ve dil değiştiğinde anında güncellenir.

### 2.2.2 — 2026-10-22
- "theme · share" panel başlığı artık Rumencede çevrilmiştir ("partajare").

- 2.1.1 — 2026-10-19: afişte "Geçerli yapılandırmayı FrequencyLaboratory'de aç" bağlantısı (geçerli durum `#state=` parçasında, yeni sekme; ağ isteği yok).
- 2.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 2.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Açılışta 6 adet "v2.0: …" bildirimi artık görünmez (özellikle mobilde arayüzü ~10 sn boyunca kaplayan sürüm notları); yalnızca tek bir ilk açılış ipucu kalır. Bildirim yığını 3 ile sınırlıdır (en eskisi kaldırılır).
- Ön ayar kitaplığı: 6 kategorinin tamamında arama alanı (ad, açıklama, frekans; aksan duyarsız, birden çok terim), bir sayaç ve sıfır sonuç iletisiyle; bir kategori etiketine basmak aramayı temizler. CSP: `script-src` SHA-256 özetiyle, `'unsafe-inline'` olmadan (blob: AudioWorklet/worker için izinli kalır).
- İçerik artık `<main>` içine alınmıştır, "daha yeni sürüm" afişi bir `aside`'dır ve not panelindeki başlıklar h2'dir (doğru h1 → h2 sırası); metronomun BPM alanının erişilebilir bir etiketi vardır. axe-core: 1280 ve 360 px'te 0 ihlal.
- Dar ekranlarda (360 px) not paneli artık sayfanın yatay kaydırılmasına neden olmaz.
- Bildirimler (toast) artık ekran okuyucular için bir `status` bölgesidir.
- Sürüm numarası başlıkta (title), üstbilgide ve altbilgide yükseltildi (v2.0 → v2.0.1 → v2.0.2). Daha yeni sürüm [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) olarak kalır.

## Lisans
MIT, `index.html` başlığına göre; bkz. `LICENSE`.

Denetim: 2026-10-10
