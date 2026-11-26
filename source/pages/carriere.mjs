/* Carrière & talents v2 : quatre verbes en très grand, bandeau avec la carte « pour qui », objectifs sur le noir,
   bilans réservables et coachings sur l'ivoire (choisir), thématiques en trois groupes. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, fin, reglette } from '../gabarits/blocs.mjs';

export const page = { cle: 'carriere', fichier: 'carriere', imagePartage: 'grok/carriere-ouverture-1280.webp' };

const pastilles = (b) => html`<span class="pastilles" aria-hidden="true">${Array.from({ length: b.max }, (_, i) => html`<span class="pastille${i >= b.min ? ' pastille--option' : ''}" style="--i:${i}"></span>`)}</span>`;

export default (c) => {
  const d = c.donnees.carriere;
  const parGroupe = [0, 1, 2].map((g) => d.thematiques.filter((t) => t.groupe === g));
  return html`
<section class="po po--verbes ecran" id="debut">
  <div class="conteneur pv-grille">
    <h1 class="pv-titre" data-iris-centre data-effet="verbes" data-visuel data-grille="typo"><span class="visuellement-cache">${c.t('carriere.titreCache')}</span>${['verbe1', 'verbe2', 'verbe3', 'verbe4'].map((k, i) => html`<span class="po-l" aria-hidden="true"><span class="po-li pv-verbe" style="--i:${i}">${c.t(`carriere.${k}`)}</span></span>`)}</h1>
    <div class="pv-texte">
      <p class="surtitre masque-ecran-tres-bas" data-ouv>${c.t('carriere.surtitre')}</p>
      <p class="po-intro masque-ecran-bas" data-ouv>${c.t('carriere.texte')}</p>
      <p class="po-actions" data-ouv>${c.lien('seance', { ancre: 'demande', params: 'seance=point-carriere', classe: 'bouton', texte: c.t('carriere.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="po-info" data-info-cle data-ouv><span class="point-or" aria-hidden="true"></span>${c.t('carriere.info')}</p>
    </div>
  </div>
</section>
<div class="pv-bandeau" data-section>
  ${c.media({ nom: 'grok/carriere-ouverture', alt: c.s('carriere.alt'), cadrage: '50% 55%', classe: 'pv-media', sizes: '100vw', attrs: 'data-anime="rideau"' })}
  <div class="pv-public">
    <p class="pv-public-titre">${c.t('carriere.publicTitre')}</p>
    <p>${c.t('carriere.publicTexte')}</p>
  </div>
</div>

<section class="objectifs objectifs--verbes suite" id="objectifs">
  <div class="conteneur">
    ${surtitre(c, 'carriere.objectifsSurtitre')}
    ${titre(c, 'carriere.objectifs', { apres: false })}
    <ol class="objectifs-liste" data-anime="cascade">${d.objectifs.map((o) => html`<li class="objectif">
      <h3>${o.verbe}</h3>
      <ul>${o.items.map((x) => html`<li>${x}</li>`)}</ul>
    </li>`)}</ol>
  </div>
</section>

<section class="clair bilans" id="bilans">
  <div class="conteneur">
    ${surtitre(c, 'carriere.bilansSurtitre')}
    ${titre(c, 'carriere.bilans', { apres: false })}
    <p class="bilans-texte">${c.t('carriere.bilansTexte')}</p>
    <ul class="bilans-liste" data-effet="seances" data-visuel>${d.bilans.map((b) => html`<li class="bilan">
      <h3 class="bilan-titre">${b.titre}</h3>
      <p class="bilan-seances">${pastilles(b)}<span>${b.duree}</span></p>
      <p class="bilan-texte">${b.texte} <span class="bilan-methode">${b.methode}</span></p>
      <p class="bilan-action">${c.lien('seance', { ancre: 'demande', params: `seance=point-carriere&sujet=${encodeURIComponent(b.sujet)}`, classe: 'lien-fleche', texte: c.t('carriere.bilanReserver'), attrs: `aria-label="${c.s('carriere.bilanReserver')} : ${b.titre}"` })}</p>
    </li>`)}</ul>
    <p class="bilans-vae">${d.vae}</p>
  </div>
</section>

<section class="clair coachings suite" id="coachings">
  <div class="conteneur">
    ${surtitre(c, 'carriere.coachingsSurtitre')}
    ${titre(c, 'carriere.coachings', { apres: false })}
    <p class="coachings-texte">${c.t('carriere.coachingsTexte')}</p>
    ${reglette(c, d.coachings)}
  </div>
</section>

<section class="thematiques" id="thematiques">
  <div class="conteneur them-grille">
    <div class="them-media-col">
      ${c.media({ nom: 'grok/carriere-entretien', alt: c.s('carriere.entretienAlt'), cadrage: '50% 50%', classe: 'them-media', ratio: '4 / 5', sizes: '(max-width: 900px) 100vw, 38vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div>
      ${surtitre(c, 'carriere.thematiquesSurtitre')}
      ${titre(c, 'carriere.thematiques', { apres: false })}
      <div class="them-groupes" data-anime="cascade">${parGroupe.map((liste, g) => html`<div class="them-groupe">
        <h3 class="them-groupe-titre"><span class="them-groupe-n" aria-hidden="true">${g + 1}</span>${c.t(`carriere.thematiquesGroupe${g + 1}`)}</h3>
        <dl class="them-liste">${liste.map((t) => html`<div class="them">
          <dt>${t.titre}${t.methode ? html` <span class="them-methode">${t.methode}</span>` : ''}</dt>
          <dd>${t.texte}</dd>
        </div>`)}</dl>
      </div>`)}</div>
    </div>
  </div>
</section>

${fin(c)}
`;
};
