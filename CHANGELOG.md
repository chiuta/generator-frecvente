# Jurnal de modificări — Frequency Laboratory (generator-frecvente)

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH.

## 3.4.2 — 2026-12-27

- STOP/PANIC încheie și sesiunea; tonul nu mai revine singur
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 3.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 3.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Hash de integritate corectat pe eticheta `<html>`.

## 3.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 3.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 3.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 3.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 3.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 3.2.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 3.2.2 — 2026-11-03

Peisaj sonor comun (FFF): mixer Web Audio cu straturi de zgomot/ploaie/valuri/vânt/drone/ton, profile dormit/studiu/preparat (presetări, fără afirmații de efect), oprire automată, export/import sound/profile și randare WAV; local, fără server.

## 3.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 3.2.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 3.1.0 — 2026-10-27 (anterior: v3.0.0)

Stare: stabil · Offline: complet

Aplicat după mini-recenzia din 2026-10-27 (funcții noi → versiune minoră).

### Adăugat
- **Avertizare de protecție a auzului la pornire, cu confirmare înainte de primul sunet.** Dialog modal (8 limbi, accesibil, axe 0 violări). Până la confirmare, ieșirea audio este mută (câștig 0 pe lanțul de ieșire), indiferent de ce pornește aplicația. Confirmarea se păstrează doar pe sesiune (`sessionStorage`), deci reapare la următoarea deschidere.
- **Limitator de volum (plafon) pe ieșire.** Toate `AudioContext`-urile paginii sunt trecute printr-un lanț intrare → WaveShaper (taie la ±1) → câștig-plafon → difuzoare/căști; implicit −6 dB, reglabil de la −30 dB la 0 dB din pastila „LIMITĂ … dB” din antet sau din dialog. Limita se păstrează în `localStorage` (`generator-frecvente.volcap`). Se aplică și testului auditiv și generatoarelor de test; nu afectează fișierele WAV înregistrate. Fără rețea, fără biblioteci.
- Notă „vezi și” FrequencyLaboratory în README (8 limbi), cu explicația diferenței dintre cele două aplicații. Aplicațiile NU au fost fuzionate.
- README (8 limbi): linii „Stare: stabil” și „Offline: complet”; secțiuni noi; istoric.
- Test nou `tests/hearing-guard.test.mjs` (30 verificări: mut înainte de confirmare, plafon măsurat cu AnalyserNode, persistență, 8 limbi, axe, fără rețea).

### Modificat
- Testele existente deschid aplicația cu avertizarea deja confirmată (`sessionStorage`), altfel dialogul modal le blochează clicurile.

### Neimplementat
- Fuziunea cu FrequencyLaboratory (recomandarea din recenzie): omisă intenționat, conform regulilor lotului; doar notă „vezi și”.
- Limitatorul nu poate controla volumul hardware al dispozitivului/căștilor; avertizarea îl recomandă la minim.

## 3.0.0
- Versiunea anterioară (vezi istoricul din README).
