/* Composants partagés par les pages : titres de section, appel final, visionneuse. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Titre de section. L'or est rare : seul un titre marqué { accent: true } garde son mot en italique or
   (ouvertures, Mélanie, appel final) ; les autres restent d'une seule couleur. */
export const titre = (c, base, { niveau = 2, apres = true, classe = '', accent = false } = {}) => {
  /* La ponctuation qui suit le dernier mot reste collée à lui (jamais seule en début de ligne). */
  const suite = apres ? c.s(`${base}Titre2`) : '';
  const m = suite.match(/^[\s\u00a0\u202f]*[,.;:!?»]+/);
  const colle = m ? m[0] : '', reste = m ? suite.slice(colle.length) : suite;
  const h = `h${niveau}`;
  const mot = c.s(`${base}TitreMot`);
  const marque = (t) => (accent ? html`<em>${t}</em>` : t);
  const ouvre = brut(`<${h} class="titre-section ${classe}" data-anime="lignes">`), ferme = brut(`</${h}>`);
  if (!colle) return html`${ouvre}${c.t(`${base}Titre1`)} ${marque(mot)}${reste}${ferme}`;
  const i = mot.lastIndexOf(' '), debut = i > 0 ? mot.slice(0, i + 1) : '', dernier = i > 0 ? mot.slice(i + 1) : mot;
  return html`${ouvre}${c.t(`${base}Titre1`)} ${debut ? marque(debut) : ''}<span class="colle">${marque(dernier)}${colle}</span>${reste}${ferme}`;
};

export const surtitre = (c, cle, classe = '') => html`<p class="surtitre ${classe}">${c.t(cle)}</p>`;

/* Étoiles (avis Google). */
export const etoiles = () => html`<span class="etoiles" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => html`<svg viewBox="0 0 24 24" style="--i:${i}"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9l-5.8 3.2 1.4-6.4-4.9-4.4 6.5-.7z"/></svg>`)}</span>`;

/* Appel final, propre à chaque page : une seule action (la séance offerte, préremplie selon la page),
   ce qui se passe ensuite, et une lueur d'or qui grandit au défilement. */
const SEANCE_PAGE = { carriere: 'point-carriere', entreprises: 'diagnostic', 'bien-etre': 'bien-etre' };
export function fin(c) {
  const cle = c.page.cle, base = `fin.${cle}`;
  const seance = SEANCE_PAGE[cle];
  return html`<section class="fin-appel" id="appel">
  <div class="fin-lueur" data-effet="lueur" data-visuel aria-hidden="true"><span></span></div>
  <div class="conteneur fin-grille">
    <div>
      <h2 class="fin-titre" data-anime="lignes">${c.t(`${base}.titre1`)} ${c.t(`${base}.titre2`)} <em>${c.t(`${base}.titre3`)}</em></h2>
      <p class="fin-texte">${c.t(`${base}.texte`)}</p>
      <p class="fin-actions">${c.lien('seance', { ancre: 'demande', params: seance ? `seance=${seance}` : '', classe: 'bouton', texte: c.t(`${base}.action`), attrs: 'data-survol="magnetique"' })}</p>
    </div>
    <div class="fin-suite">
      <p class="fin-suite-titre">${c.t('commun.finEnsuite')}</p>
      <ol class="fin-etapes" data-anime="cascade">
        <li><span class="fin-n" aria-hidden="true">1</span>${c.t('commun.finEtape1')}</li>
        <li><span class="fin-n" aria-hidden="true">2</span>${c.t('commun.finEtape2')}</li>
        <li><span class="fin-n" aria-hidden="true">3</span>${c.t('commun.finEtape3')}</li>
      </ol>
      <p class="fin-budget">${c.t('commun.finBudget')}</p>
    </div>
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
