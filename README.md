# Maquette · Mélanie Neumann, Carrière & Bien-être

Maquette de démonstration du futur site de Mélanie Neumann (coach carrière, bilans de compétences, conseil RH et bien-être, Épinal).
Adresse prévue : https://melanie-neumann-maquette.vercel.app

Direction « Noir & or, révéler » : noir chaud, ivoire et or (les couleurs des visuels du blog de Mélanie), DM Serif Display et Manrope, portraits sur fond noir qui sortent du noir, lumière d'or au pointeur.
Depuis la v2 : fonds en blocs (le noir pour comprendre, l'ivoire pour choisir et réserver), or réservé à l'action, aux étoiles et au mot en italique de trois titres (ouvertures, Mélanie, appel final), deux familles de cartes (filets pour les listes, cartes pour ce qui se choisit).

## Pages
- Accueil (huit sections) : portrait et halo d'or ; orienteur en deux questions (situation, façon d'avancer) avec une trajectoire d'or vers la séance offerte préremplie ; trois accompagnements ; Mélanie (citation, parcours, chiffres) et ses avis ; comment ça se passe (trois temps, trois formules, budget) ; méthodes signées et certificats ; appel final.
- Carrière & talents (bilans réservables un par un), Entreprises & dirigeants, Bien-être & équilibre (questions à cocher et roue S.A.N.T.É. réglable, qui préremplissent la demande).
- Séance offerte & contact : une seule séance offerte, le sujet se choisit dans la demande (carrière, entreprise, équilibre, autre) ; déroulé, coordonnées, plan et itinéraire (lien OpenStreetMap), questions fréquentes.
- Page 404.

Pages du site actuel non reprises (disponibles dans une prochaine version) : À propos (son contenu est repris sur l'accueil), Blog et ses 5 articles, Séance point carrière et Séance diagnostic (fusionnées dans la page Séance offerte), mentions légales, politique de confidentialité, CGV, code de déontologie du coach.

## Fiche à compléter par la cliente
- Mentions légales : à compléter (éditrice : Mélanie Neumann, entreprise individuelle, SIRET 927 740 621 00010, 83 rue Saint-Michel, 88000 Épinal ; hébergeur à indiquer selon l'hébergement final, par exemple Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, adresse vérifiée le 26 novembre 2026 sur la page « Public Beta Agreement » de Vercel).
- Politique de confidentialité : à compléter (lien prévu sous le formulaire).
- CGV et code de déontologie du coach : à reprendre du site actuel.
- Assurance responsabilité civile professionnelle : à indiquer si souhaité.
- Bilan de compétences : si un financement par le CPF est proposé, indiquer la certification Qualiopi et le numéro de déclaration d'activité ; rien n'est affiché tant que ce n'est pas fourni.
- Tarifs : absents du site actuel ; la maquette dit « programme et budget définis ensemble à l'entretien découverte » (accueil, bilans, appel final, questions fréquentes). Une fourchette ou un « à partir de » est à fournir si Mélanie le souhaite.
- Horaires du cabinet : absents ; aucun statut « ouvert » n'est affiché.
- Avis : seuls les deux avis visibles sur le site (Valérie, Loïc) sont repris ; six à huit autres avis réels (textes du carrousel ou de Google, avec l'accord des auteurs) sont à fournir. Le lien « Lire les avis sur Google » mène pour l'instant à une recherche Google : à remplacer par l'adresse exacte de la fiche.
- Photos : Mélanie n'apparaît que sur trois photos (portrait au bureau, portrait souriant, portrait noir et blanc teinté). Une demi-journée de photos au cabinet (mains qui écrivent, deux fauteuils, une séance de dos, le bureau) remplacerait une partie des illustrations générées.
- Accès au cabinet : stationnement, étage, accessibilité à indiquer ; une vraie carte d'Épinal (intégrée ou image) se pose à la mise en ligne, la maquette donne un lien vers le plan.
- Bilans : « pour qui » et « ce que vous recevez » pour chaque bilan (documents remis, durée d'une séance) à fournir ; seule la durée en séances est affichée.
- Sens des sigles des méthodes (S.A.N.T.É., I.M.P.A.C.T., E.M.P.L.O.I., B.I.L.A.N., V.I.P., C.R.E.A.) : non détaillé sur le site, non inventé ici ; à fournir si Mélanie souhaite les expliquer.
- Phrase « Ces accompagnements ne remplacent pas un suivi médical ou psychologique » (page Bien-être) : ajoutée par prudence, à valider.
- Logo : aucun fichier de logo trouvé ; la maquette utilise un monogramme « mn » dessiné en DM Serif Display. À remplacer par le logo officiel s'il existe.

## Crédits des illustrations générées
Les images du dossier `assets/images/grok/` sont générées par IA (Grok) et portent la mention « Illustration générée » : la garder sur le site final. Les portraits de Mélanie et ses certificats viennent de son site actuel.

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), la mention « Maquette de démonstration », le formulaire simulé (brancher un vrai envoi), les mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images générées.

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` et `donnees/*.json` ; pages : `source/pages/*.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Audit : `node _audit/audit.mjs` (standard), `--complet` pour la version finale.
