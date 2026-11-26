/* Page introuvable : un chemin qui bifurque. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="po po--plein introuvable ecran" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('erreur.alt'), priorite: true, classe: 'po-fond', cadrage: '60% 50%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur po-texte" data-iris-centre>
    <h1 class="po-titre" data-anime="lignes">${c.t('erreur.titre1')} <em>${c.t('erreur.titreMot')}</em></h1>
    <p class="po-intro">${c.t('erreur.texte')}</p>
    <p class="po-actions">
      ${c.lien('accueil', { classe: 'bouton', texte: c.t('erreur.accueil'), attrs: 'data-action-principale' })}
      ${c.lien('seance', { ancre: 'demande', classe: 'lien-fleche', texte: c.t('erreur.seance') })}
    </p>
    <p class="po-info" data-info-cle>${c.site.contact.telephone} · ${c.site.contact.adresse}</p>
  </div>
</section>
`;
