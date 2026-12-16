# Laboratoire de fréquences (generator-frecvente)

[English](README.md) · [Română](README.ro.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version :** 3.3.4 · **Dernière mise à jour :** 2026-11-30

**État:** stable · **Hors ligne:** complet

Langues de l'interface : **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**En ligne / démo :** https://chiuta.github.io/generator-frecvente/

![generator-frecvente — capture d'écran](screenshot.fr.png)

Outil audio en un seul fichier HTML (`index.html`), exécuté dans le navigateur via la Web Audio API : oscillateurs A/B (y compris en mode binaural), séquenceur, égaliseur, sons d'ambiance, préréglages de fréquences, enregistrement, mesures au microphone et test auditif indicatif.

**Contenu informatif et éducatif ; il ne remplace pas un avis médical.** Les catégories « Solfeggio » et « Schumann » proviennent de traditions modernes (New Age) et n'ont aucune validation scientifique ; aucun effet thérapeutique n'est promis. Le test auditif indique un seuil relatif et n'est pas un audiogramme médical. Les préréglages portant des noms du type « libération de la peur » ou similaires n'ont aucun effet médical prouvé. En cas d'acouphènes ou de problèmes d'audition, consultez un médecin ORL. Gardez le volume bas et utilisez un casque avec prudence.

## Utilisation
Ouvrez `index.html` dans un navigateur récent (ou la version publiée via GitHub Pages). Appuyez sur « Start » pour lancer le son ; les raccourcis sont décrits dans la page (touche `?`).

## Données et confidentialité
Vérifié par audit : la page n'effectue aucune requête réseau (pas de `fetch`, de CDN ni de polices externes ; les polices sont intégrées). Le microphone n'est utilisé que si vous l'activez explicitement, et le signal est traité localement. Les réglages peuvent être conservés dans `localStorage`. Les seuls liens externes sont ceux du soutien volontaire et le site de l'auteur.

## Limites
Le comportement dépend du navigateur (Web Audio, MIDI, AudioWorklet). Une version plus récente de l'outil existe dans le même portefeuille : [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/) (le lien figure aussi dans la bannière de la page).

## Protection de l’audition et limiteur de volume (3.1.0)

Un avertissement avec confirmation (« J’ai compris — activer le son ») apparaît au démarrage : jusque-là la sortie audio est muette. Un **limiteur de volume** (plafond pour tout le son envoyé aux haut-parleurs/casque, test auditif compris) est intégré : −6 dB par défaut, réglable de −30 dB à 0 dB depuis la pastille « LIMITE … dB » de l’en-tête ; la limite est conservée dans `localStorage` (`generator-frecvente.volcap`), la confirmation seulement pour la session. Le volume « Master » reste dans la limite ; les fichiers enregistrés (WAV) ne sont pas affectés. Ce n’est pas un dispositif médical : commencez avec le volume de l’appareil au minimum.

## Voir aussi : FrequencyLaboratory

**Frequency Laboratory (generator-frecvente)** (cette application) et **FrequencyLaboratory** partagent une base de code et se recoupent beaucoup. FrequencyLaboratory est la version plus récente et plus complète ; celle-ci garde l’interface classique en un seul panneau et ajoute la bibliothèque de scènes. Les deux applications n’ont PAS été fusionnées ; elles ont des clés de stockage séparées et peuvent échanger une configuration par un lien (`#state=`).

## Historique / Changelog

- **3.1.0 — 2026-10-27 :** avertissement de protection de l’audition avec confirmation avant le premier son + limiteur de volume (plafond, −6 dB par défaut, réglable) ; note « voir aussi » FrequencyLaboratory ; lignes État/Hors ligne ; CHANGELOG.md (précédente : v3.0.0).
- **2.2.9 — 2026-10-23:** fff-kit 1.2.0 : les derniers appels natifs `alert`/`confirm`/`prompt` ont disparu : les messages s'affichent comme notifications accessibles (aria-live, dans la langue de l'interface) et la suppression d'un favori par appui long demande confirmation dans le dialogue `FFF.dialog` du kit. Les libellés « Mode m / Mode n » sont désormais traduits dans les 8 langues.
- **2.2.7 — 2026-10-22:** Cibles tactiles : la case « afficher les harmoniques sur le spectre » est dans une étiquette d’au moins 24 px de haut. Nouvel audit à 360 et 1366 px (état initial, sections développées, panneaux cachés) : plus aucune cible sous 24 px ni texte sous 12 px.

### 2.2.6 — 2026-10-22
- fff-kit 1.1.4 : cibles tactiles et taille de texte minimale; cibles tactiles/texte corrigés

### 2.2.5 — 2026-10-22
- fff-kit 1.1.2 : PBKDF2 à 600 000 itérations, protection anti-clickjacking.

### 2.2.4 — 2026-10-22

clés `localStorage` propres avec le préfixe `generator-frecvente.`, migrées automatiquement depuis les anciennes clés `lab_frecv_` (qui entraient en collision avec FrequencyLaboratory sur la même origine : préréglages et thème s’écrasaient mutuellement) ; l’étiquette technique liste désormais les 8 langues de l’interface ; les champs de fichier cachés sont étiquetés dans chaque langue ; focus clavier visible ; le lien de la bannière passe à la ligne sur les écrans étroits. finitions mobile et accessibilité : texte d’au moins 12 px et cibles tactiles d’au moins 24 px.

### 2.2.3 — 2026-10-22
- Environ 50 attributs aria-label/title restés en anglais (y compris en roumain) sont traduits dans les 8 langues ; les noms d'étapes par défaut (« Étape 1/4 ») suivent la langue de l'interface et se mettent à jour en direct.

### 2.2.2 — 2026-10-22
- Le titre du panneau « thème · partage » est désormais traduit en roumain (« partajare »).

- 2.1.1 — 2026-10-19 : dans la bannière, un lien « Ouvrir la configuration actuelle dans FrequencyLaboratory » (l'état courant dans le fragment `#state=`, nouvel onglet ; sans requêtes réseau).
- 2.1.0 — 2026-10-14 : sauvegarde et étiquetage des données (fff-kit).

- 2.0.4 — 2026-10-12 : la version et la date de dernière mise à jour sont affichées dans l'application
- Au démarrage, les 6 notifications « v2.0 : … » n'apparaissent plus (notes de version qui se superposaient à l'interface pendant ~10 s, surtout sur mobile) ; seule reste la suggestion unique de premier démarrage. La pile de notifications est limitée à 3 (la plus ancienne est supprimée).
- Bibliothèque de préréglages : champ de recherche dans les 6 catégories (nom, description, fréquence ; insensible aux diacritiques, plusieurs termes), avec compteur et message en l'absence de résultat ; un appui sur une étiquette de catégorie vide la recherche. CSP : `script-src` par hachage SHA-256, sans `'unsafe-inline'` (blob: reste autorisé pour AudioWorklet/worker).
- Le contenu est désormais encadré par `<main>`, la bannière « version plus récente » est un `aside`, et les titres du panneau de notes sont des h2 (ordre h1 → h2 correct) ; le champ BPM du métronome possède une étiquette accessible. axe-core : 0 violation à 1280 et 360 px.
- Sur les écrans étroits (360 px), le panneau de notes ne provoque plus de défilement horizontal de la page.
- Les notifications (toasts) sont désormais une région `status` pour les lecteurs d'écran.
- Le numéro de version a été relevé dans le titre, l'en-tête et le pied de page (v2.0 → v2.0.1 → v2.0.2). La version plus récente reste [FrequencyLaboratory](https://chiuta.github.io/FrequencyLaboratory/).

## Licence
Apache-2.0, conformément à l'en-tête de `index.html` ; voir `LICENSE`.

Audit : 2026-10-10
