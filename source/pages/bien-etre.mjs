/* Bien-être & équilibre : ouverture plein cadre, texte à gauche sur une pièce calme au matin. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, fin } from '../gabarits/blocs.mjs';

export const page = { cle: 'bien-etre', fichier: 'bien-etre', imagePartage: 'grok/bienetre-ouverture-1280.webp' };

/* Anneau de la méthode S.A.N.T.É. : cinq arcs qui se complètent. */
const anneau = (n) => {
  const r = 120, C = 2 * Math.PI * r, part = C / n, ecart = 10;
  return html`<svg class="anneau" viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="150" cy="150" r="${r}" fill="none" stroke="rgba(244,238,227,.12)" stroke-width="18"/>
    ${Array.from({ length: n }, (_, i) => html`<circle class="anneau-arc" cx="150" cy="150" r="${r}" fill="none" stroke="#D2A54E" stroke-width="18" stroke-linecap="round" stroke-dasharray="${(part - ecart).toFixed(1)} ${(C - part + ecart).toFixed(1)}" stroke-dashoffset="${(-i * part).toFixed(1)}" transform="rotate(-90 150 150)" style="--i:${i}"/>`)}
    <text x="150" y="160" text-anchor="middle" class="anneau-texte">S.A.N.T.É.</text>
  </svg>`;
};

export default (c) => {
  const d = c.donnees.bienetre;
  return html`
<section class="po po--plein ecran" id="debut">
  ${c.media({ nom: 'grok/bienetre-ouverture', alt: c.s('bienetre.alt'), cadrage: '62% 50%', cadrageMobile: '60% 50%', priorite: true, classe: 'po-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur po-texte" data-iris-centre>
    <p class="surtitre masque-ecran-tres-bas" data-ouv>${c.t('bienetre.surtitre')}</p>
    <h1 class="po-titre"><span class="po-l"><span class="po-li">${c.t('bienetre.titre1')}</span></span><span class="po-l"><span class="po-li">${c.t('bienetre.titre2')} <em>${c.t('bienetre.titreMot')}</em></span></span></h1>
    <p class="po-intro masque-ecran-bas" data-ouv>${c.t('bienetre.texte')}</p>
    <p class="po-actions" data-ouv>${c.lien('seance', { ancre: 'demande', params: 'seance=point-carriere', classe: 'bouton', texte: c.t('bienetre.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="po-info" data-info-cle data-ouv><span class="point-or" aria-hidden="true"></span>${c.t('bienetre.info')}</p>
  </div>
</section>

<section class="clair questions" id="questions">
  <div class="conteneur q-grille">
    <div>
      ${surtitre(c, 'bienetre.questionsSurtitre')}
      ${titre(c, 'bienetre.questions')}
    </div>
    <ul class="q-liste" data-anime="cascade" data-visuel>${d.questions.map((q) => html`<li>${q}</li>`)}</ul>
  </div>
</section>

<section class="equilibre" id="objectifs">
  <div class="conteneur eq-grille">
    <div>
      ${surtitre(c, 'bienetre.objectifsSurtitre')}
      ${titre(c, 'bienetre.objectifs', { apres: false })}
      <dl class="eq-liste" data-anime="cascade">${d.objectifs.map((o) => html`<div><dt>${o.titre}</dt><dd>${o.texte}</dd></div>`)}</dl>
    </div>
    <figure class="sante" data-effet="spheres" data-visuel>
      ${anneau(d.sante.length)}
      <figcaption>
        <p class="sante-titre">${c.t('bienetre.santeTitre')}</p>
        <p class="sante-texte">${c.t('bienetre.santeTexte')}</p>
        <ol class="sante-liste">${d.sante.map((s, i) => html`<li style="--i:${i}">${s}</li>`)}</ol>
      </figcaption>
    </figure>
  </div>
</section>

<section class="clair mediation" id="mediation">
  <div class="conteneur med-grille">
    ${c.media({ nom: 'grok/bienetre-mediation', alt: c.s('bienetre.mediationAlt'), cadrage: '50% 50%', classe: 'med-media', ratio: '4 / 5', sizes: '(max-width: 900px) 100vw, 42vw', attrs: 'data-anime="rideau"' })}
    <div>
      ${surtitre(c, 'bienetre.mediationSurtitre')}
      ${titre(c, 'bienetre.mediation', { apres: false })}
      <p class="med-texte" data-anime="mots">${c.t('bienetre.mediationTexte')}</p>
      <div class="med-consult">
        <h3>${c.t('bienetre.consultationsTitre')}</h3>
        <ul>${d.consultations.map((x) => html`<li><strong>${x.titre}</strong> · ${x.texte}</li>`)}</ul>
      </div>
      <p class="med-note">${c.t('bienetre.mediationNote')}</p>
    </div>
  </div>
</section>

<section class="qvct" id="qvct">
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
