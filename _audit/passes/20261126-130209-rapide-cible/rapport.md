# Rapport d’audit

Projet : `melanie-neumann-travail` · 26/11/2026 14:19:27 · 17 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/carriere,/entreprises,/bien-etre,/seance,/404

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261126-130209-rapide-cible` · version ?v=2
- Échecs : **6**
- À regarder : **25**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (15), souris immobile (6), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ⚠ à regarder | présent sur /carriere ; absent sur /bien-etre, /entreprises, /, /seance |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /seance |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.oa-texte:nth-of-type(2) > p.oa-info:nth-of-type(4) « 1 h offerte, sans engagement · réponse sous 48 h » _(390×844 normal, 390×844 sansWebgl)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — ul.diplomes-liste > li:nth-of-type(1) > button.diplome > span.diplome-titre:nth-of-type(1) « Coach professionnelle » — avec ul.diplomes-liste > li:nth-of-type(1) > button.diplome > span.diplome-detail:nth-of-type(2) « Certificat de coach professionnel » _(1366×768 normal, 844×390 normal)_
- **textes qui se chevauchent** — `/` — ul.diplomes-liste > li:nth-of-type(2) > button.diplome > span.diplome-titre:nth-of-type(1) « Consultante en bilan de compétences » — avec ul.diplomes-liste > li:nth-of-type(2) > button.diplome > span.diplome-detail:nth-of-type(2) « Certificat de compétences, méthode ORIENTACTION » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — ul.diplomes-liste > li:nth-of-type(3) > button.diplome > span.diplome-titre:nth-of-type(1) « Consultante en VAE » — avec ul.diplomes-liste > li:nth-of-type(3) > button.diplome > span.diplome-detail:nth-of-type(2) « Certificat de compétences, méthode ORIENTACTION » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — ul.diplomes-liste > li:nth-of-type(5) > button.diplome > span.diplome-titre:nth-of-type(1) « Praticienne en art-thérapie » — avec ul.diplomes-liste > li:nth-of-type(5) > button.diplome > span.diplome-detail:nth-of-type(2) « Certificat de praticienne, avril 2025 » _(844×390 normal)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/` — .formules-liste — Scrollable region must have keyboard access _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `seance.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (4)

- **grille : aucun titre ne fait l’événement (point 5)** — `/bien-etre` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/entreprises` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/seance` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### texte de contenu sous 13 px (ordinateur) (12)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(1) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(2) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(3) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.po-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#debut > figure.media.po-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#mediation > div.conteneur.med-grille > figure.media.med-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#qvct > div.conteneur.qv-grille > figure.media.qv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — main#contenu > div.pv-bandeau > figure.media.pv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — div.conteneur.them-grille > div.them-media-col:nth-of-type(1) > figure.media.them-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > div.ps-image:nth-of-type(2) > figure.media.ps-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#diagnostic > div.conteneur.diag-grille > figure.media.diag-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/seance` — section#deroule > div.conteneur.der-grille > figure.media.der-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (2)

- **section sans visuel** — `/carriere` — section#objectifs « Quatre objectifs Ce que vous venez chercher S’alig » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#objectifs « Quatre objectifs Diriger, piloter, recruter, accom » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### rechargement au milieu de la page (4)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (16.6 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/bien-etre` — écran différent à la même position après rechargement (7.5 %), voir comparaisons/rechargement-bien-etre-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/carriere` — écran différent à la même position après rechargement (7.1 %), voir comparaisons/rechargement-carriere-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/entreprises` — écran différent à la même position après rechargement (6.4 %), voir comparaisons/rechargement-entreprises-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit rapide : étapes lourdes sur /, /bien-etre, /carriere, /entreprises, /seance.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2482 ms depuis le premier octet
- Ouverture /bien-etre (1366×768) : 2457 ms depuis le premier octet
- Ouverture /carriere (1366×768) : 2532 ms depuis le premier octet
- film de l'ouverture /carriere 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprises (1366×768) : 2478 ms depuis le premier octet
- film de l'ouverture /entreprises 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /seance (1366×768) : 2515 ms depuis le premier octet
- Ouverture / (390×844) : 2506 ms depuis le premier octet
- Ouverture /bien-etre (390×844) : 2462 ms depuis le premier octet
- Ouverture /carriere (390×844) : 2621 ms depuis le premier octet
- Ouverture /entreprises (390×844) : 2455 ms depuis le premier octet
- Ouverture /seance (390×844) : 2486 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /carriere 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 379 images d’intro, 21 de voile et 126 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bien-etre : aucune section épinglée ou plein écran.
- Tient dans l'écran /carriere : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /seance : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 371, tâche la plus longue 69 ms
- Fluidité /bien-etre 1366×768 (molette) : 0 % d'images lentes sur 278, tâche la plus longue 0 ms
- Fluidité /carriere 1366×768 (molette) : 0 % d'images lentes sur 293, tâche la plus longue 0 ms
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /seance 1366×768 (molette) : 0 % d'images lentes sur 221, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /bien-etre 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /carriere 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /seance 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.72 s de calcul au chargement (téléphone ralenti).
- Vitesse /bien-etre : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /carriere : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /seance : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures
```
