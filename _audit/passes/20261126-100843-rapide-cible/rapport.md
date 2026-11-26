# Rapport d’audit

Projet : `melanie-neumann-maquette` · 26/11/2026 11:25:20 · 17 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/carriere,/entreprises,/bien-etre,/seance,/404

## Résumé

- Statut : **38 échec(s)**
- Passe : `20261126-100843-rapide-cible` · version ?v=1
- Échecs : **38**
- À regarder : **29**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (6), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `bien-etre.html` — fichier introuvable : /assets/partage/bien-etre-fr.jpg
- **image de partage** — `carriere.html` — fichier introuvable : /assets/partage/carriere-fr.jpg
- **image de partage** — `entreprises.html` — fichier introuvable : /assets/partage/entreprises-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `seance.html` — fichier introuvable : /assets/partage/seance-fr.jpg

### texte sous 12 px (22)

- **texte sous 12 px** — `/` — div.entete-rangee > a.entete-logo > span.entete-nom > small « CARRIÈRE & BIEN-ÊTRE » — 11.5 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(1) > p.sigle-nom:nth-of-type(1) > sup « ® » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(2) > p.sigle-nom:nth-of-type(1) > sup « ® » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(3) > p.sigle-nom:nth-of-type(1) > sup « © » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(4) > p.sigle-nom:nth-of-type(1) > sup « © » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(5) > p.sigle-nom:nth-of-type(1) > sup « © » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(6) > p.sigle-nom:nth-of-type(1) > sup « © » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(7) > p.sigle-nom:nth-of-type(1) > sup « © » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles > li.sigle:nth-of-type(8) > p.sigle-nom:nth-of-type(1) > sup « © » — 9.1 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(1) > p.sigle-nom:nth-of-type(1) > sup « ® » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(2) > p.sigle-nom:nth-of-type(1) > sup « ® » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(3) > p.sigle-nom:nth-of-type(1) > sup « © » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(4) > p.sigle-nom:nth-of-type(1) > sup « © » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(5) > p.sigle-nom:nth-of-type(1) > sup « © » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(6) > p.sigle-nom:nth-of-type(1) > sup « © » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(7) > p.sigle-nom:nth-of-type(1) > sup « © » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/` — ul.sigles.allumes > li.sigle:nth-of-type(8) > p.sigle-nom:nth-of-type(1) > sup « © » — 11.4 px _(844×390 normal)_
- **texte sous 12 px** — `/404` — div.entete-rangee > a.entete-logo > span.entete-nom > small « CARRIÈRE & BIEN-ÊTRE » — 11.5 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **texte sous 12 px** — `/bien-etre` — div.entete-rangee > a.entete-logo > span.entete-nom > small « CARRIÈRE & BIEN-ÊTRE » — 11.5 px _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **texte sous 12 px** — `/carriere` — div.entete-rangee > a.entete-logo > span.entete-nom > small « CARRIÈRE & BIEN-ÊTRE » — 11.5 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs)_
- **texte sous 12 px** — `/entreprises` — div.entete-rangee > a.entete-logo > span.entete-nom > small « CARRIÈRE & BIEN-ÊTRE » — 11.5 px _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **texte sous 12 px** — `/seance` — div.entete-rangee > a.entete-logo > span.entete-nom > small « CARRIÈRE & BIEN-ÊTRE » — 11.5 px _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(1) > span.etape-n « 1 » — avec div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(1) > h3 « Entretien découverte OFFERT » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(2) > span.etape-n « 2 » — avec div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(2) > h3 « Programme adapté » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(3) > span.etape-n « 3 » — avec div.etapes-corps:nth-of-type(2) > ol.etapes-liste > li.etape:nth-of-type(3) > h3 « Déroulé » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### image non chargée (1)

- **image non chargée** — `/` — div.visionneuse > div.visionneuse-scene > figure.visionneuse-figure > img — http://127.0.0.1:38355/ _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.po-texte > p.po-info:nth-of-type(3) « 06 23 15 55 32 · 83 rue Saint-Michel, 88000 Épinal » _(390×844 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/bien-etre` — section#debut > div.conteneur.po-texte > p.po-info:nth-of-type(4) « 1 h offerte · au cabinet ou en visio » _(390×844 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/carriere` — section#debut > div.conteneur.pv-grille > div.pv-texte > p.po-info:nth-of-type(4) « 1 h offerte · au cabinet ou en visio » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/seance` — section#debut > div.conteneur.ph-grille > div.ph-texte:nth-of-type(1) > p.po-info:nth-of-type(4) « Réponse sous 48 heures, par SMS ou par e-mail » _(320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/bien-etre` — .sante-liste > li:nth-child(1) ; .sante-liste > li:nth-child(2) ; .sante-liste > li:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/carriere` — div.conteneur.pv-grille > div.pv-texte > p.po-actions:nth-of-type(3) > a.bouton « Réserver ma séance point carrière » _(320×568 sansJs)_

### positions non recalculées après un changement de hauteur (1)

- **positions non recalculées après un changement de hauteur** — `/` — Je cherche ma voie — décalage de 28 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `seance.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(1) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(2) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(3) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.poles-piste:nth-of-type(2) > article.pole:nth-of-type(4) > figure.media.pole-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.po-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#debut > figure.media.po-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#mediation > div.conteneur.med-grille > figure.media.med-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/bien-etre` — section#qvct > div.conteneur.qv-grille > figure.media.qv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — main#contenu > div.pv-bandeau > figure.media.pv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — div.conteneur.them-grille > div.them-media-col:nth-of-type(1) > figure.media.them-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — dl.them-liste.fx-fini > div.them:nth-of-type(3) > dt > span.them-methode « I.M.P.A.C.T.© » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — dl.them-liste.fx-fini > div.them:nth-of-type(5) > dt > span.them-methode « E.M.P.L.O.I.© » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/carriere` — dl.them-liste.fx-fini > div.them:nth-of-type(6) > dt > span.them-methode « ORIENTACTION® » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > div.ps-image:nth-of-type(2) > figure.media.ps-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#diagnostic > div.conteneur.diag-grille > figure.media.diag-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/seance` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 4 · LA SÉANCE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/seance` — section#deroule > div.conteneur.der-grille > figure.media.der-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (6)

- **section sans visuel** — `/` — section#methode « LA MÉTHODE Trois temps, à votre rythme Chaque acco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/carriere` — section#debut « Carrière & talents : s’aligner, s’orienter, évolue » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/carriere` — section#objectifs « QUATRE OBJECTIFS Ce que vous venez chercher 01 S’a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/carriere` — section#coachings « COACHINGS INDIVIDUELS Du coup de pouce au long cou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#objectifs « QUATRE OBJECTIFS Diriger, piloter, recruter, accom » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#coachings « CONSULTATIONS INDIVIDUELLES Le coaching de dirigea » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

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
- Audit rapide : étapes lourdes sur /, /bien-etre, /carriere, /entreprises, /seance.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2538 ms depuis le premier octet
- Ouverture /bien-etre (1366×768) : 2495 ms depuis le premier octet
- Ouverture /carriere (1366×768) : 2535 ms depuis le premier octet
- Ouverture /entreprises (1366×768) : 2557 ms depuis le premier octet
- film de l'ouverture /entreprises 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /seance (1366×768) : 2515 ms depuis le premier octet
- Ouverture / (390×844) : 2520 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /bien-etre (390×844) : 2461 ms depuis le premier octet
- Ouverture /carriere (390×844) : 2573 ms depuis le premier octet
- film de l'ouverture /carriere 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprises (390×844) : 2562 ms depuis le premier octet
- Ouverture /seance (390×844) : 2548 ms depuis le premier octet
- bords de l’écran /seance 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 370 images d’intro, 24 de voile et 117 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bien-etre : aucune section épinglée ou plein écran.
- Tient dans l'écran /carriere : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /seance : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 375, tâche la plus longue 205 ms
- Fluidité /bien-etre 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité /carriere 1366×768 (molette) : 0 % d'images lentes sur 344, tâche la plus longue 0 ms
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 280, tâche la plus longue 0 ms
- Fluidité /seance 1366×768 (molette) : 0 % d'images lentes sur 235, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /bien-etre 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /carriere 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /seance 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Vitesse / : 0.85 s de calcul au chargement (téléphone ralenti).
- Vitesse /bien-etre : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /carriere : 0.64 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /seance : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours
```
