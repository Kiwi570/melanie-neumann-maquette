/* Entreprises & dirigeants : ouverture scindée, texte à gauche, image à droite sur toute la hauteur. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, fin, reglette } from '../gabarits/blocs.mjs';

export const page = { cle: 'entreprises', fichier: 'entreprises', imagePartage: 'grok/entreprises-ouverture-1280.webp' };

export default (c) => {
  const d = c.donnees.entreprises;
  return html`
<section class="po po--scinde ecran" id="debut">
  <div class="ps-texte">
    <p class="surtitre masque-ecran-tres-bas" data-ouv>${c.t('entreprises.surtitre')}</p>
    <h1 class="po-titre"><span class="po-l"><span class="po-li">${c.t('entreprises.titre1')}</span></span><span class="po-l"><span class="po-li">${c.t('entreprises.titre2')} <em>${c.t('entreprises.titreMot')}</em></span></span></h1>
    <p class="po-intro masque-ecran-bas" data-ouv>${c.t('entreprises.texte')}</p>
    <p class="po-actions" data-ouv>${c.lien('seance', { ancre: 'demande', params: 'seance=diagnostic', classe: 'bouton', texte: c.t('entreprises.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="po-info" data-info-cle data-ouv><span class="point-or" aria-hidden="true"></span>${c.t('entreprises.info')}</p>
    <ul class="ps-verbes masque-ecran-tres-bas" data-ouv>${d.verbes.map((v) => html`<li>${v}</li>`)}</ul>
  </div>
  <div class="ps-image" data-iris-centre>
    ${c.media({ nom: 'grok/entreprises-ouverture', alt: c.s('entreprises.alt'), cadrage: '50% 45%', priorite: true, classe: 'ps-media', sizes: '(max-width: 760px) 100vw, 48vw', attrs: 'data-fx="parallaxe" data-fx-force="7"' })}
  </div>
</section>

<section class="clair objectifs" id="objectifs">
  <div class="conteneur">
    ${surtitre(c, 'entreprises.objectifsSurtitre')}
    ${titre(c, 'entreprises.objectifs', { apres: false })}
    <ol class="objectifs-liste" data-anime="cascade">${d.objectifs.map((o, i) => html`<li class="objectif">
      <span class="objectif-n" aria-hidden="true">0${i + 1}</span>
      <h3>${o.verbe}</h3>
      <ul>${o.items.map((x) => html`<li>${x}</li>`)}</ul>
    </li>`)}</ol>
  </div>
</section>

<section class="thematiques-cartes" id="thematiques">
  <div class="conteneur">
    ${surtitre(c, 'entreprises.thematiquesSurtitre')}
    ${titre(c, 'entreprises.thematiques', { apres: false })}
    <ul class="tc-liste" data-visuel>${d.thematiques.map((t, i) => html`<li class="tc" data-fx="vitesse" data-fx-force="2">
      <span class="tc-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <h3>${t.titre}</h3>
      <ul>${t.items.map((x) => html`<li>${x}</li>`)}</ul>
    </li>`)}</ul>
  </div>
</section>

<section class="clair coachings" id="coachings">
  <div class="conteneur">
    ${surtitre(c, 'entreprises.coachingsSurtitre')}
    ${titre(c, 'entreprises.coachings', { apres: false })}
    <p class="coachings-texte">${c.t('entreprises.coachingsTexte')}</p>
    ${reglette(c, d.coachings)}
  </div>
</section>

<section class="diagnostic" id="diagnostic">
  <div class="conteneur diag-grille">
    ${c.media({ nom: 'grok/entreprises-diagnostic', alt: c.s('entreprises.diagnosticAlt'), cadrage: '50% 50%', classe: 'diag-media', ratio: '4 / 5', sizes: '(max-width: 900px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div>
      ${surtitre(c, 'entreprises.diagnosticSurtitre')}
      ${titre(c, 'entreprises.diagnostic', { apres: false })}
      <p class="diag-texte">${c.t('entreprises.diagnosticTexte')}</p>
      <ol class="diag-liste" data-anime="cascade">${d.diagnostic.map((e, i) => html`<li><span class="diag-n" aria-hidden="true">${i + 1}</span><div><h3>${e.titre}</h3><p>${e.texte}</p></div></li>`)}</ol>
      <p>${c.lien('seance', { ancre: 'demande', params: 'seance=diagnostic', classe: 'bouton', texte: c.t('entreprises.diagnosticAction') })}</p>
    </div>
  </div>
</section>

${fin(c)}
`;
};
