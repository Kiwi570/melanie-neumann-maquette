/* Bien-être & équilibre v2 : ouverture plein cadre ; questions à cocher et roue S.A.N.T.É. réglable sur l'ivoire
   (elles préremplissent la demande) ; médiation, qualité de vie au travail et appel final sur le noir. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, fin } from '../gabarits/blocs.mjs';

export const page = { cle: 'bien-etre', fichier: 'bien-etre', imagePartage: 'grok/bienetre-ouverture-1280.webp' };

/* Roue de l'équilibre : cinq axes notés de 1 à 5, une forme d'or qui suit les réglages. Départ à 3 partout. */
const R = 118, CX = 160, CY = 160;
const point = (i, v) => { const a = (-90 + i * 72) * Math.PI / 180, r = (R * v) / 5; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
const forme = (vals) => vals.map((v, i) => point(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');
const roue = (n) => html`<svg class="roue-svg" viewBox="0 0 320 320" aria-hidden="true">
  ${[1, 2, 3, 4, 5].map((k) => html`<polygon class="roue-anneau" points="${forme(Array(n).fill(k))}"/>`)}
  ${Array.from({ length: n }, (_, i) => { const [x, y] = point(i, 5); return html`<line class="roue-axe" x1="${CX}" y1="${CY}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; })}
  <polygon class="roue-forme" data-roue-forme points="${forme(Array(n).fill(3))}"/>
  ${Array.from({ length: n }, (_, i) => { const [x, y] = point(i, 3); return html`<circle class="roue-point" data-roue-point="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>`; })}
  ${Array.from({ length: n }, (_, i) => { const [x, y] = point(i, 5.9); return html`<text class="roue-n" x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle">${i + 1}</text>`; })}
</svg>`;

export default (c) => {
  const d = c.donnees.bienetre;
  const lienSeance = c.url('seance', 'demande', `seance=bien-etre&sujet=${encodeURIComponent('Bien-être')}`);
  return html`
<section class="po po--plein ecran" id="debut">
  ${c.media({ nom: 'grok/bienetre-ouverture', alt: c.s('bienetre.alt'), cadrage: '62% 50%', cadrageMobile: '60% 50%', priorite: true, classe: 'po-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur po-texte" data-iris-centre>
    <p class="surtitre masque-ecran-tres-bas" data-ouv>${c.t('bienetre.surtitre')}</p>
    <h1 class="po-titre"><span class="po-l"><span class="po-li">${c.t('bienetre.titre1')}</span></span><span class="po-l"><span class="po-li">${c.t('bienetre.titre2')} <em>${c.t('bienetre.titreMot')}</em></span></span></h1>
    <p class="po-intro masque-ecran-bas" data-ouv>${c.t('bienetre.texte')}</p>
    <p class="po-actions" data-ouv>${c.lien('seance', { ancre: 'demande', params: 'seance=bien-etre', classe: 'bouton', texte: c.t('bienetre.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="po-info" data-info-cle data-ouv><span class="point-or" aria-hidden="true"></span>${c.t('bienetre.info')}</p>
  </div>
</section>

<section class="clair questions" id="questions" data-questions>
  <div class="conteneur q-grille">
    <div class="q-tete">
      ${surtitre(c, 'bienetre.questionsSurtitre')}
      ${titre(c, 'bienetre.questions')}
      <p class="q-texte">${c.t('bienetre.questionsTexte')}</p>
      <p class="q-compte" aria-live="polite" data-q-compte data-zero="${c.s('bienetre.questionsCompte0')}" data-un="${c.s('bienetre.questionsCompte1')}" data-plusieurs="${c.s('bienetre.questionsCompteN')}">${c.t('bienetre.questionsCompte0')}</p>
      <p><a class="bouton" href="${lienSeance}" data-libelle="${c.libelle('seance')}" data-q-lien>${c.t('bienetre.questionsAction')}</a></p>
    </div>
    <ul class="q-liste" data-anime="cascade" data-visuel>${d.questions.map((q, i) => html`<li><label class="q-case"><input type="checkbox" name="question" value="${i}"><span>${q}</span></label></li>`)}</ul>
  </div>
</section>

<section class="clair equilibre suite" id="objectifs">
  <div class="conteneur eq-grille">
    <div>
      ${surtitre(c, 'bienetre.objectifsSurtitre')}
      ${titre(c, 'bienetre.objectifs', { apres: false })}
      <dl class="eq-liste" data-anime="cascade">${d.objectifs.map((o) => html`<div><dt>${o.titre}</dt><dd>${o.texte}</dd></div>`)}</dl>
    </div>
    <figure class="roue" data-effet="roue" data-visuel>
      <p class="roue-methode">${c.t('bienetre.santeTitre')}</p>
      <h3 class="roue-titre">${c.t('bienetre.roueTitre')}</h3>
      <p class="roue-texte">${c.t('bienetre.roueTexte')}</p>
      <div class="roue-corps">
        ${roue(d.sante.length)}
        <div class="roue-reglages">${d.sante.map((s, i) => html`<div class="roue-ligne">
          <label for="roue-${i}"><span class="roue-ln" aria-hidden="true">${i + 1}</span>${s}</label>
          <input id="roue-${i}" type="range" min="1" max="5" step="1" value="3" data-roue="${i}" data-nom="${s}" aria-valuetext="3 ${c.s('bienetre.roueSur')}">
          <output for="roue-${i}" data-roue-valeur="${i}">3</output>
        </div>`)}</div>
      </div>
      <figcaption>
        <p class="roue-bilan" aria-live="polite" data-roue-bilan data-bas="${c.s('bienetre.roueBas')}" data-egal="${c.s('bienetre.roueEgal')}" data-sur="${c.s('bienetre.roueSur')}">${c.t('bienetre.roueEgal')}</p>
        <p><a class="bouton" href="${lienSeance}" data-libelle="${c.libelle('seance')}" data-roue-lien>${c.t('bienetre.roueAction')}</a></p>
        <p class="roue-note">${c.t('bienetre.roueNote')}</p>
      </figcaption>
    </figure>
  </div>
</section>

<section class="mediation" id="mediation">
  <div class="conteneur med-grille">
    ${c.media({ nom: 'grok/bienetre-mediation', alt: c.s('bienetre.mediationAlt'), cadrage: '50% 50%', classe: 'med-media', ratio: '4 / 5', sizes: '(max-width: 900px) 100vw, 42vw', attrs: 'data-anime="rideau"' })}
    <div>
      ${surtitre(c, 'bienetre.mediationSurtitre')}
      ${titre(c, 'bienetre.mediation', { apres: false })}
      <p class="med-texte" data-anime="mots">${c.t('bienetre.mediationTexte')}</p>
      <div class="med-consult">
        <h3>${c.t('bienetre.consultationsTitre')}</h3>
        <dl>${d.consultations.map((x) => html`<div><dt>${x.titre}</dt><dd>${x.texte}</dd></div>`)}</dl>
      </div>
      <p class="med-note">${c.t('bienetre.mediationNote')}</p>
    </div>
  </div>
</section>

<section class="qvct suite" id="qvct">
  <div class="conteneur qv-grille">
    <div>
      ${surtitre(c, 'bienetre.qvctSurtitre')}
      ${titre(c, 'bienetre.qvct', { apres: false })}
      <ol class="qv-liste" data-anime="cascade">${d.qvct.map((x, i) => html`<li><span class="diag-n" aria-hidden="true">${i + 1}</span><div><h3>${x.titre}</h3><p>${x.texte}</p></div></li>`)}</ol>
    </div>
    ${c.media({ nom: 'grok/bienetre-qvct', alt: c.s('bienetre.qvctAlt'), cadrage: '50% 50%', classe: 'qv-media', ratio: '4 / 5', sizes: '(max-width: 900px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  </div>
</section>

${fin(c)}
`;
};
