/* Accueil v2, huit sections : portrait qui sort du noir, orienteur en deux questions (trajectoire d'or),
   trois accompagnements, Mélanie, avis, comment ça se passe (trois temps et trois formules), méthodes et
   certificats, appel final. Fonds en blocs : noir · ivoire, ivoire · noir, noir · ivoire · noir, noir. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, surtitre, etoiles, fin } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait-carnet-1280.webp' };

const sigle = (m) => html`<span class="sigle-lettres">${[...m.sigle].map((ch, i) => html`<span class="sigle-l" style="--i:${i}">${ch}</span>`)}</span>`;

export default (c) => {
  const o = c.donnees.offre;
  const k = c.site.contact;
  const donneesOrienteur = {
    situations: o.situations.map((s) => ({ cle: s.cle, libelle: s.libelle, titre: s.titre, detail: s.detail, lien: c.url('seance', 'demande', `seance=${s.seance}&sujet=${encodeURIComponent(s.sujet)}`), voir: c.url(s.page, s.ancre) })),
    formules: o.formules.map((f) => ({ cle: f.cle, titre: f.titre, court: f.court })),
  };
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
      <div class="orienteur-question" role="group" aria-labelledby="oq1">
        <p class="orienteur-q" id="oq1"><span class="orienteur-qn" aria-hidden="true">1</span>${c.t('accueil.orienteurQ1')}</p>
        <ul class="orienteur-liste orienteur-liste--situations" data-anime="cascade">${o.situations.map((s) => html`<li><button type="button" class="orienteur-choix" data-situation="${s.cle}" aria-pressed="false" aria-controls="orienteur-fiche">${s.libelle}</button></li>`)}</ul>
      </div>
      <div class="orienteur-question" role="group" aria-labelledby="oq2">
        <p class="orienteur-q" id="oq2"><span class="orienteur-qn" aria-hidden="true">2</span>${c.t('accueil.orienteurQ2')}</p>
        <ul class="orienteur-liste orienteur-liste--formules">${o.formules.map((f) => html`<li><button type="button" class="orienteur-choix" data-formule="${f.cle}" aria-pressed="false" aria-controls="orienteur-fiche">${f.choix}</button></li>`)}</ul>
      </div>
    </div>
    <div class="orienteur-fiche" id="orienteur-fiche" data-visuel data-effet="orienteur" data-etape="0">
      <div class="trajectoire" aria-hidden="true">
        <svg viewBox="0 0 600 110">
          <path class="traj-fond" d="M30 84 C 150 84, 190 30, 300 30 S 470 86, 570 44"/>
          <path class="traj-or" d="M30 84 C 150 84, 190 30, 300 30 S 470 86, 570 44" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/>
          <circle class="traj-n traj-n1" cx="30" cy="84" r="8"/>
          <circle class="traj-n traj-n2" cx="300" cy="30" r="8"/>
          <circle class="traj-n traj-n3" cx="570" cy="44" r="10"/>
        </svg>
        <ol class="traj-etiquettes"><li>${c.t('accueil.orienteurVous')}</li><li data-ref="etiquette-formule">${c.t('accueil.orienteurFormule')}</li><li>${c.t('accueil.orienteurSeance')}</li></ol>
      </div>
      <div class="fiche" aria-live="polite">
        <p class="fiche-pour" data-ref="pour">${c.t('accueil.orienteurSurtitre')}</p>
        <h3 class="fiche-titre" data-ref="titre">${c.t('accueil.orienteurAttente')}</h3>
        <p class="fiche-detail" data-ref="detail">${c.t('accueil.orienteurAttenteTexte')}</p>
        <p class="fiche-formule" data-ref="formule" hidden></p>
        <p class="fiche-actions"><a class="bouton" data-ref="lien" href="${c.url('seance', 'demande')}" data-libelle="${c.libelle('seance')}">${c.t('accueil.orienteurReserver')}</a> <a class="lien-fleche fiche-voir" data-ref="voir" href="${c.url('carriere')}" data-libelle="${c.libelle('carriere')}" hidden>${c.t('accueil.orienteurVoir')}</a></p>
        <p class="fiche-ensuite">${c.t('accueil.orienteurEnsuite')}</p>
        <span hidden data-ref="texte-etape2">${c.t('accueil.orienteurEtape2')}</span>
      </div>
    </div>
  </div>
  <script type="application/json" id="orienteur-donnees">${brut(JSON.stringify(donneesOrienteur).replace(/</g, '\\u003c'))}</script>
</section>

<section class="clair poles suite" id="accompagnements">
  <div class="conteneur">
    ${surtitre(c, 'accueil.polesSurtitre')}
    ${titre(c, 'accueil.poles', { apres: false })}
  </div>
  <div class="poles-piste" tabindex="0" role="region" aria-label="${c.s('accueil.polesSurtitre')}" data-piste>
    ${o.poles.map((p, i) => html`<article class="pole" data-fx="vitesse" data-fx-force="2" style="--i:${i}">
      ${c.media({ nom: p.image, alt: p.alt, cadrage: p.cadrage, classe: 'pole-media', ratio: '4 / 5', sizes: '(max-width: 760px) 80vw, 31vw', attrs: 'data-fx="zoom"' })}
      <div class="pole-texte">
        <h3 class="pole-titre">${p.titre}</h3>
        <p class="pole-mots">${p.mots}</p>
        <p>${p.texte}</p>
        ${c.lien(p.page, { ancre: p.ancre, classe: 'lien-fleche', texte: c.t('accueil.polesVoir'), attrs: `aria-label="${c.s('accueil.polesVoir')} : ${p.titre}"` })}
      </div>
    </article>`)}
  </div>
  <p class="poles-points" aria-hidden="true" data-points>${o.poles.map((_, i) => html`<span${i === 0 ? brut(' class="actif"') : ''}></span>`)}</p>
</section>

<section class="melanie" id="melanie">
  <div class="conteneur melanie-grille">
    ${c.media({ nom: 'portrait-sourire', alt: c.s('accueil.altMelanie'), cadrage: '46% 32%', classe: 'melanie-media', ratio: '4 / 5', sizes: '(max-width: 900px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="melanie-texte">
      ${surtitre(c, 'accueil.melanieSurtitre')}
      ${titre(c, 'accueil.melanie', { apres: false, classe: 'titre-large', accent: true })}
      <blockquote class="melanie-citation"><p>${c.t('accueil.melanieCitation')}</p></blockquote>
      <ul class="roles" data-effet="roles" aria-label="${c.s('accueil.melanieRolesLabel')}">
        <li>${c.t('accueil.melanieRole')}</li><li>${c.t('accueil.melanieRole2')}</li><li>${c.t('accueil.melanieRole3')}</li>
      </ul>
      <p>${c.t('accueil.melanieTexte1')}</p>
      <p>${c.t('accueil.melanieTexte2')}</p>
      <dl class="chiffres">
        <div><dt><span data-compteur="10">10</span>+</dt><dd>${c.t('accueil.chiffre1')}</dd></div>
        <div><dt><span data-compteur="13">13</span></dt><dd>${c.t('accueil.chiffre2')}</dd></div>
        <div><dt><span data-compteur="1000">1 000</span>+</dt><dd>${c.t('accueil.chiffre3')}</dd></div>
        <div><dt><span data-compteur="30">30</span>+</dt><dd>${c.t('accueil.chiffre4')}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="avis suite" id="avis">
  <div class="conteneur avis-grille">
    <div class="avis-tete">
      ${surtitre(c, 'accueil.avisSurtitre')}
      ${titre(c, 'accueil.avis')}
      <div class="avis-note" data-effet="etoiles" data-visuel>${etoiles()}<p><strong>${c.t('commun.avisNote')}</strong> · ${c.t('commun.avisGoogle')}</p></div>
      <p><a class="lien-fleche" href="${o.avisLien}" target="_blank" rel="noopener">${c.t('commun.avisLien')}<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a></p>
    </div>
    <div class="avis-liste">${o.avis.map((a, i) => html`<figure class="citation${i === 0 ? ' citation--grande' : ''}">
      <blockquote><p data-anime="mots">${a.texte}</p></blockquote>
      <figcaption>${a.nom}</figcaption>
    </figure>`)}</div>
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
        <h3>${e.titre}</h3>
        <p class="etape-duree">${e.duree}</p>
        <p>${e.texte}</p>
      </li>`)}</ol>
    </div>
    <div class="formules-bloc" id="formules">
      <h3 class="formules-titre">${c.t('accueil.formulesTitre')}</h3>
      <ul class="formules-liste" data-effet="formules" data-visuel tabindex="0" aria-label="${c.s('accueil.formulesTitre')}">${o.formules.map((f) => html`<li class="formule formule--${f.cle}">
        <div class="formule-scene" aria-hidden="true">${Array.from({ length: f.points }, (_, i) => html`<span class="formule-point${f.cle === 'main' && i === 1 ? ' formule-point--melanie' : ''}" style="--i:${i}"></span>`)}</div>
        <p class="formule-qui">${f.qui}</p>
        <h4>${f.titre}</h4>
        <p class="formule-sous">${f.sous}</p>
        <p>${f.texte}</p>
      </li>`)}</ul>
    </div>
    <div class="budget">
      <p class="budget-titre">${c.t('accueil.budgetTitre')}</p>
      <p class="budget-texte">${c.t('accueil.budgetTexte')}</p>
      ${c.lien('seance', { ancre: 'demande', classe: 'lien-fleche', texte: c.t('accueil.budgetAction') })}
    </div>
  </div>
</section>

<section class="methodes" id="methodes">
  <div class="conteneur">
    <div class="methodes-tete">
      ${surtitre(c, 'accueil.methodesSurtitre')}
      ${titre(c, 'accueil.methodes', { apres: false })}
      <p>${c.t('accueil.methodesTexte')}</p>
    </div>
    <ul class="sigles" data-effet="sigles" data-visuel>${o.methodes.filter((m) => m.grand).map((m) => html`<li class="sigle">
      <p class="sigle-nom" aria-label="${m.sigle}${m.marque}">${sigle(m)}<sup aria-hidden="true">${m.marque}</sup></p>
      <p class="sigle-sert">${m.sert}</p>
    </li>`)}</ul>
    <div class="methodes-bas">
      <div class="sigles-autres">
        <h3>${c.t('accueil.methodesAutres')}</h3>
        <ul>${o.methodes.filter((m) => !m.grand).map((m) => html`<li><span class="sa-nom">${m.sigle}${m.marque}</span><span class="sa-sert">${m.sert}</span></li>`)}</ul>
      </div>
      <div class="approches">
        <h3>${c.t('accueil.approchesTitre')}</h3>
        <p>${o.approches.join(' · ')}</p>
      </div>
    </div>
    <div class="diplomes" id="diplomes">
      <h3 class="diplomes-titre">${c.t('accueil.diplomesTitre')}</h3>
      <p class="diplomes-aide"><span class="aide-toucher">${c.t('accueil.diplomesAide')}</span><span class="aide-souris">${c.t('accueil.diplomesAideSouris')}</span></p>
      <ul class="diplomes-liste" data-effet="diplomes">${o.diplomes.map((d, i) => html`<li style="--i:${i}"><button type="button" class="diplome" data-visionneuse="${i}" aria-haspopup="dialog">
        ${c.media({ nom: d.image, alt: '', ratio: '10 / 7', classe: 'diplome-media', sizes: '(max-width: 760px) 44vw, 220px' })}
        <span class="diplome-titre">${d.titre}</span><span class="diplome-detail">${d.detail}</span>
      </button></li>`)}</ul>
    </div>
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
