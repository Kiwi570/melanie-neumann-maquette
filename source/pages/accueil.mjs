/* Accueil : portrait qui sort du noir, orienteur, quatre accompagnements, méthode, formules, Mélanie,
   méthodes signées, avis, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, surtitre, etoiles, fin } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait-carnet-1280.webp' };

const sigle = (m) => html`<span class="sigle-lettres">${[...m.sigle].map((ch, i) => html`<span class="sigle-l" style="--i:${i}">${ch}</span>`)}</span>`;

export default (c) => {
  const o = c.donnees.offre;
  const seanceLien = (s) => c.url('seance', 'demande', `seance=${s.seance}&sujet=${encodeURIComponent(s.sujet)}`);
  return html`
<section class="oa ecran" id="debut">
  <div class="oa-portrait" data-iris-centre data-effet="halo" data-souris data-grille="manipuler">
    ${c.media({ nom: 'portrait-carnet', alt: c.s('accueil.alt'), cadrage: '50% 30%', priorite: true, classe: 'oa-media', sizes: '(max-width: 760px) 100vw, 46vw' })}
    <span class="oa-ombre" aria-hidden="true"></span>
    <span class="oa-lueur" aria-hidden="true"></span>
  </div>
  <div class="oa-texte">
    <p class="surtitre masque-ecran-tres-bas" data-ouv>${c.t('accueil.surtitre')}</p>
    <h1 class="oa-titre"><span class="oa-l"><span class="oa-li">${c.t('accueil.titre1')}<em>${c.t('accueil.titreMot')}</em></span></span><span class="oa-l"><span class="oa-li">${c.t('accueil.titre2')}</span></span><span class="oa-l"><span class="oa-li">${c.t('accueil.titre3')}</span></span></h1>
    <p class="oa-intro masque-ecran-bas" data-ouv>${c.t('accueil.texte')}</p>
    <p class="oa-actions" data-ouv>
      ${c.lien('seance', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="lien-fleche masque-ecran-tres-bas" href="#orienteur" data-sans-transition>${c.t('accueil.action2')}</a>
    </p>
    <p class="oa-info" data-info-cle data-ouv><span class="point-or" aria-hidden="true"></span>${c.t('accueil.info')}</p>
  </div>
</section>

<section class="clair orienteur" id="orienteur">
  <div class="conteneur orienteur-grille">
    <div class="orienteur-tete">
      ${surtitre(c, 'accueil.orienteurSurtitre')}
      ${titre(c, 'accueil.orienteur')}
      <p class="orienteur-texte">${c.t('accueil.orienteurTexte')}</p>
      <ul class="orienteur-liste" data-anime="cascade" aria-label="${c.s('accueil.orienteurListe')}">${o.situations.map((s, i) => html`<li><button type="button" class="orienteur-choix" data-situation="${s.cle}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-controls="orienteur-fiche">${s.libelle}</button></li>`)}</ul>
    </div>
    <div class="orienteur-fiche" id="orienteur-fiche" aria-live="polite" data-visuel data-effet="orienteur">
      ${o.situations.map((s, i) => html`<article class="fiche" data-fiche="${s.cle}"${i === 0 ? '' : brut(' hidden')}>
        <p class="fiche-pour">${c.t('accueil.orienteurPour')} · <span>${s.libelle}</span></p>
        <h3 class="fiche-titre">${s.titre}</h3>
        <p class="fiche-detail">${s.detail}</p>
        <p class="fiche-pole">${c.t('accueil.orienteurPole')} ${s.pole}</p>
        <p class="fiche-actions">
          <a class="bouton" href="${seanceLien(s)}" data-libelle="${c.libelle('seance')}">${s.seance === 'diagnostic' ? c.t('accueil.orienteurSeanceDiag') : c.t('accueil.orienteurSeancePoint')}</a>
          ${c.lien(s.page, { ancre: s.ancre, classe: 'lien-fleche', texte: c.t('accueil.orienteurVoir') })}
        </p>
      </article>`)}
      <span class="fiche-anneau" aria-hidden="true"></span>
    </div>
  </div>
</section>

<section class="poles" id="accompagnements">
  <div class="conteneur">
    ${surtitre(c, 'accueil.polesSurtitre')}
    ${titre(c, 'accueil.poles', { classe: 'titre-large' })}
  </div>
  <div class="poles-piste" tabindex="0" role="region" aria-label="${c.s('accueil.polesSurtitre')}">
    ${o.poles.map((p, i) => html`<article class="pole" data-fx="vitesse" data-fx-force="2" style="--i:${i}">
      ${c.media({ nom: p.image, alt: p.alt, cadrage: p.cadrage, classe: 'pole-media', ratio: '4 / 5', sizes: '(max-width: 760px) 78vw, 24vw', attrs: 'data-fx="zoom"' })}
      <div class="pole-texte">
        <h3 class="pole-titre">${p.titre}</h3>
        <p class="pole-mots">${p.mots}</p>
        <p>${p.texte}</p>
        ${c.lien(p.page, { ancre: p.ancre, classe: 'lien-fleche', texte: html`${c.t('accueil.polesVoir')}<span class="visuellement-cache"> : ${p.titre}</span>` })}
      </div>
    </article>`)}
  </div>
</section>

<section class="clair etapes" id="methode">
  <div class="conteneur">
    <div class="etapes-tete">
      ${surtitre(c, 'accueil.etapesSurtitre')}
      ${titre(c, 'accueil.etapes', { apres: false })}
      <p>${c.t('accueil.etapesTexte')}</p>
    </div>
    <div class="etapes-corps">
    <div class="etapes-fil" data-effet="etapes" data-visuel aria-hidden="true"><span class="etapes-trait"></span><span class="etapes-point"></span></div>
    <ol class="etapes-liste">${o.etapes.map((e) => html`<li class="etape">
      <span class="etape-n" aria-hidden="true">${e.n}</span>
      <h3>${e.titre}${e.offert ? html` <span class="pastille-or">${e.offert}</span>` : ''}</h3>
      <p>${e.texte}</p>
    </li>`)}</ol>
    </div>
  </div>
</section>

<section class="formules" id="formules">
  <div class="conteneur">
    <div class="formules-tete">
      ${surtitre(c, 'accueil.formulesSurtitre')}
      ${titre(c, 'accueil.formules', { apres: false })}
      <p>${c.t('accueil.formulesTexte')}</p>
    </div>
    <ul class="formules-liste" data-effet="formules" data-visuel>${o.formules.map((f) => html`<li class="formule formule--${f.cle}">
      <div class="formule-scene" aria-hidden="true">${Array.from({ length: f.points }, (_, i) => html`<span class="formule-point" style="--i:${i}"></span>`)}</div>
      <h3>${f.titre}</h3>
      <p class="formule-sous">${f.sous}</p>
      <p>${f.texte}</p>
    </li>`)}</ul>
  </div>
</section>

<section class="clair melanie" id="melanie">
  <div class="conteneur melanie-grille">
    ${c.media({ nom: 'portrait-sourire', alt: c.s('accueil.altMelanie'), cadrage: '46% 32%', classe: 'melanie-media', ratio: '4 / 5', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="melanie-texte">
      ${surtitre(c, 'accueil.melanieSurtitre')}
      ${titre(c, 'accueil.melanie', { apres: false, classe: 'titre-large' })}
      <ul class="roles" data-effet="roles" aria-label="${c.s('accueil.melanieRolesLabel')}">
        <li>${c.t('accueil.melanieRole')}</li><li>${c.t('accueil.melanieRole2')}</li><li>${c.t('accueil.melanieRole3')}</li>
      </ul>
      <p>${c.t('accueil.melanieTexte1')}</p>
      <p>${c.t('accueil.melanieTexte2')}</p>
      <dl class="chiffres-or">
        <div><dt><span data-compteur="10">10</span>+</dt><dd>${c.t('accueil.chiffre1')}</dd></div>
        <div><dt><span data-compteur="13">13</span></dt><dd>${c.t('accueil.chiffre2')}</dd></div>
        <div><dt><span data-compteur="1000">1 000</span>+</dt><dd>${c.t('accueil.chiffre3')}</dd></div>
        <div><dt><span data-compteur="30">30</span>+</dt><dd>${c.t('accueil.chiffre4')}</dd></div>
      </dl>
    </div>
  </div>
  <div class="conteneur diplomes" id="diplomes">
    <h3 class="diplomes-titre">${c.t('accueil.diplomesTitre')}</h3>
    <p class="diplomes-aide"><span class="aide-toucher">${c.t('accueil.diplomesAide')}</span><span class="aide-souris">${c.t('accueil.diplomesAideSouris')}</span></p>
    <ul class="diplomes-liste" data-anime="cascade">${o.diplomes.map((d, i) => html`<li><button type="button" class="diplome" data-visionneuse="${i}" aria-haspopup="dialog">
      ${c.media({ nom: d.image, alt: '', ratio: '10 / 7', classe: 'diplome-media', sizes: '(max-width: 760px) 44vw, 220px' })}
      <span class="diplome-titre">${d.titre}</span><span class="diplome-detail">${d.detail}</span>
    </button></li>`)}</ul>
  </div>
</section>

<section class="methodes" id="methodes">
  <div class="conteneur">
    <div class="methodes-tete">
      ${surtitre(c, 'accueil.methodesSurtitre')}
      ${titre(c, 'accueil.methodes')}
      <p>${c.t('accueil.methodesTexte')}</p>
    </div>
    <ul class="sigles" data-effet="sigles" data-visuel>${o.methodes.map((m) => html`<li class="sigle">
      <p class="sigle-nom" aria-label="${m.sigle}${m.marque}">${sigle(m)}<sup aria-hidden="true">${m.marque}</sup></p>
      <p class="sigle-sert">${m.sert}</p>
    </li>`)}</ul>
    <div class="approches">
      <h3>${c.t('accueil.approchesTitre')}</h3>
      <ul data-anime="cascade">${o.approches.map((a) => html`<li>${a}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="clair avis" id="avis">
  <div class="conteneur avis-grille">
    <div class="avis-tete">
      ${surtitre(c, 'accueil.avisSurtitre')}
      ${titre(c, 'accueil.avis')}
      <div class="avis-note" data-effet="etoiles" data-visuel>${etoiles()}<p><strong>${c.t('commun.avisNote')}</strong> · ${c.t('commun.avisGoogle')}</p></div>
    </div>
    <div class="avis-liste">${o.avis.map((a) => html`<figure class="citation">
      <blockquote><p data-anime="mots">${a.texte}</p></blockquote>
      <figcaption>${a.nom}</figcaption>
    </figure>`)}</div>
  </div>
</section>

${fin(c)}

<div class="visionneuse" data-visionneuse-boite data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('accueil.diplomesTitre')}" hidden>
  <div class="visionneuse-scene">
    <button type="button" class="visionneuse-fermer" data-fermer>${c.t('accueil.visionneuseFermer')}</button>
    <figure class="visionneuse-figure"><img src="/assets/images/diplome-coach-947.webp" alt="" width="947" height="663" loading="lazy" data-visionneuse-img><figcaption data-visionneuse-legende></figcaption></figure>
    <div class="visionneuse-nav">
      <button type="button" data-prec>${c.t('accueil.visionneusePrec')}</button>
      <span data-visionneuse-compte></span>
      <button type="button" data-suiv>${c.t('accueil.visionneuseSuiv')}</button>
    </div>
  </div>
</div>
<script type="application/json" id="diplomes-donnees">${brut(JSON.stringify(o.diplomes.map((d) => ({ src: `/assets/images/${d.image}-${d.image === 'diplome-coach' ? 947 : d.image === 'diplome-bilan' ? 841 : d.image === 'diplome-serum' ? 1080 : 1169}.webp`, titre: d.titre, detail: d.detail, alt: `${d.titre} : ${d.detail}` }))).replace(/</g, '\\u003c'))}</script>
`;
};
