# Frekvenční laboratoř (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 3.3.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** úplné

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živě / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — snímek obrazovky](screenshot.en.png)

Zvukový nástroj v jediném souboru HTML (`index.html`), který běží v prohlížeči prostřednictvím Web Audio API: oscilátory A/B (včetně binaurálního režimu), sekvencer, ekvalizér, zvuky prostředí, předvolby frekvencí, nahrávání, měření pomocí mikrofonu a orientační test sluchu.

**Informativní/vzdělávací obsah; nenahrazuje lékařskou radu.** Kategorie „Solfeggio" a „Schumann" pocházejí z moderních (New Age) tradic a nemají vědecké ověření; neslibují se žádné léčebné účinky. Test sluchu ukazuje relativní práh a není lékařským audiogramem. Předvolby s názvy jako „uvolnění ze strachu" či podobnými nemají prokázaný lékařský účinek. Při tinnitu nebo potížích se sluchem se poraďte s ORL lékařem. Udržujte nízkou hlasitost a používejte sluchátka opatrně.

## Použití
Otevřete `index.html` v moderním prohlížeči (nebo použijte verzi zveřejněnou přes GitHub Pages). Stisknutím „Start" spustíte zvuk; zkratky jsou popsány na stránce (klávesa `?`).

## Data a soukromí
Ověřeno auditem: stránka neprovádí žádné síťové požadavky (není tu `fetch`, CDN ani externí písma; písma jsou vložená). Mikrofon se používá, jen pokud jej výslovně zapnete, a signál se zpracovává lokálně. Nastavení se mohou ukládat do `localStorage`. Jedinými externími odkazy jsou dobrovolné odkazy na podporu a web autora.

## Omezení
Chování závisí na prohlížeči (Web Audio, MIDI, AudioWorklet). Ve stejném portfoliu existuje novější verze nástroje: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (odkaz je také v banneru na stránce).

## Ochrana sluchu a omezovač hlasitosti (3.1.0)

Při spuštění se zobrazí varování s potvrzením („Rozumím — zapnout zvuk"): do té doby je zvukový výstup ztlumen. Je zabudován **omezovač hlasitosti** (strop pro veškerý zvuk posílaný do reproduktorů/sluchátek, včetně testu sluchu): ve výchozím nastavení −6 dB, nastavitelný od −30 dB do 0 dB pomocí štítku „LIMIT … dB" v záhlaví; limit se uchovává v `localStorage` (`generator-frecvente.volcap`) a potvrzení pouze pro relaci. Hlasitost „Master" zůstává v rámci limitu; nahrané soubory (WAV) tím nejsou dotčeny. Není to zdravotnický prostředek a nezaručuje bezpečnost sluchu: začněte s hlasitostí zařízení na minimu.

## Viz také: FrequencyLaboratory

**Frekvenční laboratoř (generator-frecvente)** (tato aplikace) a **FrequencyLaboratory** sdílejí společný kód a značně se překrývají. FrequencyLaboratory je novější, úplnější verze (modulární systém, profily, více analytických nástrojů); tato aplikace si ponechává klasické jednopanelové rozhraní a přidává knihovnu scén (sekvence binaurálních fází). Obě aplikace NEBYLY sloučeny; používají oddělené klíče úložiště (vlastní prefix) a mohou si navzájem předávat konfiguraci prostřednictvím odkazu (`#state=`). FrequencyLaboratory zvolte pro plnou sadu funkcí a tuto aplikaci pro scény a jednodušší uspořádání.

## Historie / Seznam změn

- **3.1.0 — 2026-10-27:** varování k ochraně sluchu s potvrzením před prvním zvukem + omezovač hlasitosti (strop, výchozí −6 dB, nastavitelný); poznámka „viz také" pro FrequencyLaboratory; řádky Stav/Offline; CHANGELOG.md (předchozí: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: poslední nativní volání `alert`/`confirm`/`prompt` jsou pryč: zprávy se zobrazují jako přístupná oznámení (aria-live, v jazyce rozhraní) a smazání oblíbené položky dlouhým stiskem žádá o potvrzení v dialogu `FFF.dialog` ze sady kit. Štítky „Mode m / Mode n" jsou nyní přeloženy do všech 8 jazyků.
- **2.2.7 — 2026-10-22:** Dotykové cíle: zaškrtávací pole „zobrazit harmonické ve spektru" je v popisku vysokém alespoň 24 px. Opakovaný audit při 360 a 1366 px (výchozí stav, rozbalené sekce, skryté panely): nezůstává žádný cíl pod 24 px a žádný text pod 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 2.2.4 — 2026-10-22

vlastní klíče `localStorage` s prefixem `generator-frecvente.`, automaticky převedené ze starých klíčů `lab_frecv_` (které kolidovaly s FrequencyLaboratory na stejném původu: předvolby a motiv se vzájemně přepisovaly); technický štítek nyní uvádí 8 jazyků rozhraní; skrytá pole pro soubory jsou popsána v každém jazyce; viditelné zaměření klávesnice; odkaz v banneru se na úzkých obrazovkách zalamuje. vylepšení pro mobily a přístupnost: text alespoň 12 px a dotykové cíle alespoň 24 px.

### 2.2.3 — 2026-10-22
- Zhruba 50 atributů aria-label/title, které zůstaly v angličtině (včetně rumunštiny), je nyní přeloženo do všech 8 jazyků; výchozí názvy fází („Stage 1/4") sledují jazyk rozhraní a při jeho změně se okamžitě aktualizují.

### 2.2.2 — 2026-10-22
- Název panelu „theme · share" je nyní přeložen v rumunštině („partajare").

- 2.1.1 — 2026-10-19: v banneru odkaz „Otevřít aktuální konfiguraci ve FrequencyLaboratory" (aktuální stav ve fragmentu `#state=`, na nové kartě; bez síťových požadavků).
- 2.1.0 — 2026-10-14: Záloha a označení dat (fff-kit).

- 2.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Při spuštění se již nezobrazuje 6 oznámení „v2.0: …" (poznámky k vydání, které asi 10 s překrývaly rozhraní, zejména na mobilech); zůstává jen jediná nápověda při prvním spuštění. Zásobník oznámení je omezen na 3 (nejstarší se odstraní).
- Knihovna předvoleb: vyhledávací pole napříč všemi 6 kategoriemi (název, popis, frekvence; bez ohledu na diakritiku, více výrazů), s počítadlem a zprávou při nulovém počtu výsledků; stisknutí štítku kategorie vymaže hledání. CSP: `script-src` podle hashe SHA-256, bez `'unsafe-inline'` (blob: zůstává povolen pro AudioWorklet/worker).
- Obsah je nyní zabalen do `<main>`, banner „novější verze" je `aside` a nadpisy v panelu poznámek jsou h2 (správné pořadí h1 → h2); pole BPM metronomu má přístupný popisek. axe-core: 0 porušení při 1280 a 360 px.
- Na úzkých obrazovkách (360 px) panel poznámek již nezpůsobuje vodorovné posouvání stránky.
- Oznámení (toasty) jsou nyní oblastí `status` pro čtečky obrazovky.
- Číslo verze bylo zvýšeno v titulku, záhlaví i zápatí (v2.0 → v2.0.1 → v2.0.2). Novější verzí zůstává [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licence
MIT podle záhlaví souboru `index.html`; viz `LICENSE`.

Audit: 2026-10-10
