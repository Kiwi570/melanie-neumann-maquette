# Rapport d’audit

Projet : `melanie-neumann-maquette` · 26/11/2026 11:44:02 · 14 min · 6 page(s) · audit standard

## Résumé

- Statut : **10 échec(s)**
- Passe : `20261126-103027-standard` · version ?v=1
- Échecs : **10**
- À regarder : **22**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (6), films de transition (6), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (3), fluidité (6), défilement selon l’appareil (5), mouvement (6), effets du plan (14), souris immobile (4), vitesse (5), captures (1)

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

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100843-rapide-cible | rapide | /,/carriere,/entreprises,/bien-etre,/seance,/404 | toutes | 38 | 29 | 1 | échecs |
| **20261126-103027-standard** (celle-ci) | standard | toutes | toutes | 10 | 22 | 1 | échecs |

## Échecs

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/` — div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(1) > span.etape-n « 1 » — avec div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(1) > h3 « Entretien découverte OFFERT » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/` — div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(2) > span.etape-n « 2 » — avec div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(2) > h3 « Programme adapté » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/` — div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(3) > span.etape-n « 3 » — avec div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(3) > h3 « Déroulé » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/` — section#debut > div.oa-texte:nth-of-type(2) > p.surtitre.masque-ecran-tres-bas:nth-of-type(1) « COACH CARRIÈRE · BILANS DE COMPÉTENCES · CONSEIL R » — avec div.oa-texte:nth-of-type(2) > h1.oa-titre > span.oa-l:nth-of-type(1) > span.oa-li « Soyez l’artiste » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/bien-etre` — section#debut > div.conteneur.po-texte > p.surtitre.masque-ecran-tres-bas:nth-of-type(1) « DÉVELOPPEMENT PERSONNEL · GESTION DU STRESS · QVT » — avec div.conteneur.po-texte > h1.po-titre > span.po-l:nth-of-type(1) > span.po-li « Retrouver » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/seance` — section#debut > div.conteneur.ph-grille > div.ph-texte:nth-of-type(1) > p.surtitre.masque-ecran-tres-bas:nth-of-type(1) « SÉANCE DÉCOUVERTE · AU CABINET OU EN VISIO » — avec div.ph-texte:nth-of-type(1) > h1.po-titre > span.po-l:nth-of-type(1) > span.po-li « Une heure » _(1920×1080 normal)_

### contraste sur image (1)

- **contraste sur image** — `/bien-etre` — section#debut > div.conteneur.po-texte > p.surtitre.masque-ecran-tres-bas:nth-of-type(1) « DÉVELOPPEMENT PERSONNEL · GESTION DU STRESS · QVT » — 3.97:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### débordement horizontal (3)

- **débordement horizontal** — `/` — page large de 329 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/carriere` — page large de 325 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/entreprises` — page large de 371 px — largeurs : 320, 360 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `seance.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (4)

- **grille : aucun titre ne fait l’événement (point 5)** — `/bien-etre` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/entreprises` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/seance` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (3)

- **section sans visuel** — `/` — section#methode « LA MÉTHODE Trois temps, à votre rythme Chaque acco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/carriere` — section#objectifs « QUATRE OBJECTIFS Ce que vous venez chercher 01 S’a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprises` — section#objectifs « QUATRE OBJECTIFS Diriger, piloter, recruter, accom » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (13)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(1) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(2) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(3) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(4) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.po-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#debut > figure.media.po-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#mediation > div.conteneur.med-grille > figure.media.med-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#qvct > div.conteneur.qv-grille > figure.media.qv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — main#contenu > div.pv-bandeau > figure.media.pv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — div.conteneur.them-grille > div.them-media-col:nth-of-type(1) > figure.media.them-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > div.ps-image:nth-of-type(2) > figure.media.ps-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#diagnostic > div.conteneur.diag-grille > figure.media.diag-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/seance` — section#deroule > div.conteneur.der-grille > figure.media.der-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 35 min de travail pour 115 min de budget, 33 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /carriere, /seance.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2536 ms depuis le premier octet
- Ouverture /carriere (1366×768) : 2549 ms depuis le premier octet
- Ouverture /seance (1366×768) : 2549 ms depuis le premier octet
- film de l'ouverture /seance 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2531 ms depuis le premier octet
- Ouverture /carriere (390×844) : 2532 ms depuis le premier octet
- Ouverture /seance (390×844) : 2516 ms depuis le premier octet
- Bords de l’écran : 277 images d’intro, 21 de voile et 86 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bien-etre : aucune section épinglée ou plein écran.
- Tient dans l'écran /carriere : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /seance : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 424, tâche la plus longue 113 ms
- Fluidité /carriere 1366×768 (molette) : 0 % d'images lentes sur 323, tâche la plus longue 0 ms
- Fluidité /seance 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /carriere 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /seance 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /bien-etre : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /carriere : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /seance : 0.38 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/bien-etre,/seance,/carriere,/entreprises --seulement=fichiers,mesures
```
