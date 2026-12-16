# Laboratorium Częstotliwości (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 3.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Na żywo / demo:** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — zrzut ekranu](screenshot.en.png)

Narzędzie audio w jednym pliku HTML (`index.html`), działające w przeglądarce przez Web Audio API: oscylatory A/B (w tym tryb binauralny), sekwencer, equalizer, dźwięki otoczenia, presety częstotliwości, nagrywanie, pomiary mikrofonem i orientacyjny test słuchu.

**Treść informacyjna/edukacyjna; nie zastępuje porady lekarskiej.** Kategorie „Solfeggio" i „Schumann" pochodzą ze współczesnych tradycji (New Age) i nie mają naukowego potwierdzenia; nie obiecuje się żadnych efektów terapeutycznych. Test słuchu pokazuje próg względny i nie jest audiogramem medycznym. Presety o nazwach takich jak „uwolnienie od strachu" lub podobnych nie mają udowodnionego działania medycznego. W przypadku szumów usznych lub problemów ze słuchem skonsultuj się z laryngologiem. Utrzymuj niską głośność i ostrożnie używaj słuchawek.

## Użycie
Otwórz `index.html` w nowoczesnej przeglądarce (lub skorzystaj z wersji opublikowanej przez GitHub Pages). Naciśnij „Start", aby uruchomić dźwięk; skróty są opisane na stronie (klawisz `?`).

## Dane i prywatność
Zweryfikowano audytem: strona nie wykonuje żadnych żądań sieciowych (nie ma `fetch`, CDN ani zewnętrznych czcionek; czcionki są osadzone). Mikrofon jest używany tylko wtedy, gdy włączysz go jawnie, a sygnał jest przetwarzany lokalnie. Ustawienia mogą być przechowywane w `localStorage`. Jedyne zewnętrzne odnośniki to dobrowolne linki wsparcia i strona autora.

## Ograniczenia
Działanie zależy od przeglądarki (Web Audio, MIDI, AudioWorklet). W tym samym portfolio istnieje nowsza wersja narzędzia: [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (odnośnik widoczny także w banerze na stronie).

## Ochrona słuchu i ogranicznik głośności (3.1.0)

Przy uruchomieniu pojawia się ostrzeżenie z potwierdzeniem („Rozumiem — włącz dźwięk"): do tego czasu wyjście audio jest wyciszone. Wbudowano **ogranicznik głośności** (pułap dla całego dźwięku kierowanego do głośników/słuchawek, w tym dla testu słuchu): domyślnie −6 dB, regulowany od −30 dB do 0 dB za pomocą znacznika „LIMIT … dB" w nagłówku; limit jest zapisywany w `localStorage` (`generator-frecvente.volcap`), a potwierdzenie tylko na czas sesji. Głośność „Master" pozostaje w granicach limitu; nagrane pliki (WAV) nie są nim objęte. To nie jest wyrób medyczny i nie gwarantuje bezpieczeństwa słuchu: zacznij od najniższej głośności urządzenia.

## Zobacz także: FrequencyLaboratory

**Laboratorium Częstotliwości (generator-frecvente)** (ta aplikacja) i **FrequencyLaboratory** mają wspólną bazę kodu i w dużej mierze się pokrywają. FrequencyLaboratory to nowsza, pełniejsza wersja (system modułowy, profile, więcej narzędzi analizy); ta aplikacja zachowuje klasyczny interfejs jednopanelowy i dodaje bibliotekę scen (sekwencje etapów binauralnych). Obie aplikacje NIE zostały scalone; używają oddzielnych kluczy przechowywania (własny prefiks) i mogą przekazywać sobie konfigurację przez odnośnik (`#state=`). Wybierz FrequencyLaboratory dla pełnego zestawu funkcji, a tę aplikację dla scen i prostszego układu.

## Historia / Dziennik zmian

- **3.1.0 — 2026-10-27:** ostrzeżenie o ochronie słuchu z potwierdzeniem przed pierwszym dźwiękiem + ogranicznik głośności (pułap, domyślnie −6 dB, regulowany); notka „zobacz także" o FrequencyLaboratory; wiersze Status/Offline; CHANGELOG.md (poprzednia: v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0: zniknęły ostatnie natywne wywołania `alert`/`confirm`/`prompt`: komunikaty pojawiają się jako dostępne powiadomienia (aria-live, w języku interfejsu), a usunięcie ulubionej pozycji długim naciśnięciem wymaga potwierdzenia w oknie dialogowym `FFF.dialog` z zestawu kit. Etykiety „Mode m / Mode n" są teraz przetłumaczone na wszystkie 8 języków.
- **2.2.7 — 2026-10-22:** Cele dotykowe: pole wyboru „pokaż harmoniczne na widmie" znajduje się w etykiecie o wysokości co najmniej 24 px. Ponowny audyt przy 360 i 1366 px (stan początkowy, rozwinięte sekcje, ukryte panele): nie pozostaje żaden cel poniżej 24 px ani tekst poniżej 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe/tekst

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 2.2.4 — 2026-10-22

własne klucze `localStorage` z prefiksem `generator-frecvente.`, migrowane automatycznie ze starych kluczy `lab_frecv_` (które kolidowały z FrequencyLaboratory w tym samym źródle: presety i motyw nadpisywały się nawzajem); etykieta techniczna wymienia teraz 8 języków interfejsu; ukryte pola plików są opisane w każdym języku; widoczne fokusowanie klawiatury; odnośnik w banerze zawija się na wąskich ekranach. dopracowanie mobilne i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px.

### 2.2.3 — 2026-10-22
- Około 50 atrybutów aria-label/title, które pozostały po angielsku (w tym rumuńsku), jest teraz przetłumaczonych na wszystkie 8 języków; domyślne nazwy etapów („Stage 1/4") podążają za językiem interfejsu i aktualizują się na bieżąco przy jego zmianie.

### 2.2.2 — 2026-10-22
- Tytuł panelu „theme · share" jest teraz przetłumaczony po rumuńsku („partajare").

- 2.1.1 — 2026-10-19: w banerze odnośnik „Otwórz bieżącą konfigurację w FrequencyLaboratory" (bieżący stan we fragmencie `#state=`, w nowej karcie; bez żądań sieciowych).
- 2.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 2.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Przy uruchomieniu nie pojawia się już 6 powiadomień „v2.0: …" (notatki wydania, które przez ~10 s zasłaniały interfejs, zwłaszcza na telefonach); pozostaje tylko jedna wskazówka przy pierwszym uruchomieniu. Stos powiadomień jest ograniczony do 3 (najstarsze jest usuwane).
- Biblioteka presetów: pole wyszukiwania we wszystkich 6 kategoriach (nazwa, opis, częstotliwość; bez względu na znaki diakrytyczne, wiele terminów), z licznikiem i komunikatem przy zerowej liczbie wyników; naciśnięcie etykiety kategorii czyści wyszukiwanie. CSP: `script-src` według skrótu SHA-256, bez `'unsafe-inline'` (blob: pozostaje dozwolony dla AudioWorklet/worker).
- Treść jest teraz opakowana w `<main>`, baner „nowsza wersja" to `aside`, a nagłówki w panelu notatek to h2 (poprawna kolejność h1 → h2); pole BPM metronomu ma dostępną etykietę. axe-core: 0 naruszeń przy 1280 i 360 px.
- Na wąskich ekranach (360 px) panel notatek nie powoduje już poziomego przewijania strony.
- Powiadomienia (toasty) są teraz regionem `status` dla czytników ekranu.
- Numer wersji został podniesiony w tytule, nagłówku i stopce (v2.0 → v2.0.1 → v2.0.2). Nowszą wersją pozostaje [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licencja
MIT, zgodnie z nagłówkiem `index.html`; zob. `LICENSE`.

Audyt: 2026-10-10
