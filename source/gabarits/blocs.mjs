/* Composants partagés par les pages : titres de section, appel final, visionneuse. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Titre de section : un mot en couleur (italique or sur noir, bronze sur ivoire). */
export const titre = (c, base, { niveau = 2, apres = true, classe = '' } = {}) => {
  /* La ponctuation qui suit le mot en couleur reste collée à lui (jamais seule en début de ligne). */
  const suite = apres ? c.s(`${base}Titre2`) : '';
  const m = suite.match(/^[\s\u00a0\u202f]*[,.;:!?»]+/);
  const colle = m ? m[0] : '', reste = m ? suite.slice(colle.length) : suite;
  const h = `h${niveau}`;
  const mot = c.s(`${base}TitreMot`);
  if (!colle) return html`${brut(`<${h} class="titre-section ${classe}" data-anime="lignes">`)}${c.t(`${base}Titre1`)} <em>${mot}</em>${reste}${brut(`</${h}>`)}`;
  const i = mot.lastIndexOf(' '), debut = i > 0 ? mot.slice(0, i + 1) : '', dernier = i > 0 ? mot.slice(i + 1) : mot;
  return html`${brut(`<${h} class="titre-section ${classe}" data-anime="lignes">`)}${c.t(`${base}Titre1`)} ${debut ? html`<em>${debut}</em>` : ''}<span class="colle"><em>${dernier}</em>${colle}</span>${reste}${brut(`</${h}>`)}`;
};

export const surtitre = (c, cle, classe = '') => html`<p class="surtitre ${classe}">${c.t(cle)}</p>`;

/* Étoiles (avis Google). */
export const etoiles = () => html`<span class="etoiles" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => html`<svg viewBox="0 0 24 24" style="--i:${i}"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9l-5.8 3.2 1.4-6.4-4.9-4.4 6.5-.7z"/></svg>`)}</span>`;

/* Appel final de chaque page : une heure offerte, deux séances, une lueur d'or qui grandit au défilement. */
export function fin(c) {
  return html`<section class="fin-appel" id="appel">
  <div class="fin-lueur" data-effet="lueur" data-visuel aria-hidden="true"><span></span></div>
  <div class="conteneur fin-grille">
    <div>
      <h2 class="fin-titre" data-anime="lignes">${c.t('commun.finTitre1')} ${c.t('commun.finTitre2')} <em>${c.t('commun.finTitre3')}</em></h2>
      <p class="fin-texte">${c.t('commun.finTexte')}</p>
    </div>
    <ul class="fin-seances" data-anime="cascade">
      <li>${c.lien('seance', { ancre: 'demande', params: 'seance=point-carriere', classe: 'fin-carte', texte: html`<span class="fin-carte-titre">${c.t('commun.finPoint')}</span><span class="fin-carte-texte">${c.t('commun.finPointTexte')}</span><span class="fin-carte-fleche" aria-hidden="true">→</span>` })}</li>
      <li>${c.lien('seance', { ancre: 'demande', params: 'seance=diagnostic', classe: 'fin-carte', texte: html`<span class="fin-carte-titre">${c.t('commun.finDiagnostic')}</span><span class="fin-carte-texte">${c.t('commun.finDiagnosticTexte')}</span><span class="fin-carte-fleche" aria-hidden="true">→</span>` })}</li>
    </ul>
  </div>
</section>`;
}

/* Réglette des coachings : une ligne graduée de 1 à 24 séances, chaque formule y occupe sa plage. */
export function reglette(c, lignes) {
  const pos = (n) => ((n - 1) / 23) * 100;
  return html`<div class="reglette" data-effet="reglette" data-visuel>
  <div class="reglette-axe" aria-hidden="true">${[1, 3, 6, 10, 12, 18, 24].map((n) => html`<span class="reglette-grad" style="--x:${pos(n)}%">${n}</span>`)}</div>
  <ul class="reglette-lignes">${lignes.map((l, i) => html`<li class="reglette-ligne" style="--de:${l.de ? pos(l.de) : 0}%;--a:${l.a ? pos(l.a) : 100}%;--i:${i}">
    <div class="reglette-texte"><h3>${l.titre}</h3><p class="reglette-duree">${l.duree}</p><p>${l.texte}</p></div>
    <div class="reglette-piste" aria-hidden="true"><span class="reglette-plage${l.libre ? ' reglette-plage--libre' : ''}"></span></div>
  </li>`)}</ul>
</div>`;
}
