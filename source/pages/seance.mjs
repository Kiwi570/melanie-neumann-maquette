/* Séance offerte & contact : « 1 h » dans un cadran d'or, demande en trois étapes, déroulé, contact. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, surtitre } from '../gabarits/blocs.mjs';

export const page = { cle: 'seance', fichier: 'seance', imagePartage: 'portrait-nb-960.webp', styles: ['css/formulaire-par-etapes.css'] };

const icone = (d) => html`<svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg>`;

export default (c) => {
  const d = c.donnees.seance, T = d.textes, k = c.site.contact;
  const etoile = html`<i aria-hidden="true">*</i>`;
  return html`
<section class="po po--heure ecran" id="debut">
  <div class="conteneur ph-grille">
    <div class="ph-texte">
      <p class="surtitre masque-ecran-tres-bas" data-ouv>${c.t('seance.surtitre')}</p>
      <h1 class="po-titre"><span class="po-l"><span class="po-li">${c.t('seance.titre1')}</span></span><span class="po-l"><span class="po-li">${c.t('seance.titre2')}</span></span><span class="po-l"><span class="po-li"><em>${c.t('seance.titreMot')}</em></span></span></h1>
      <p class="po-intro masque-ecran-bas" data-ouv>${c.t('seance.texte')}</p>
      <p class="po-actions" data-ouv><a class="bouton" href="#demande" data-sans-transition data-action-principale data-survol="magnetique">${c.t('seance.action')}</a></p>
      <p class="po-info" data-info-cle data-ouv><span class="point-or" aria-hidden="true"></span>${c.t('seance.info')}</p>
    </div>
    <div class="cadran" data-iris-centre="disque" data-effet="cadran" data-visuel>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(244,238,227,.12)" stroke-width="2"/>
        ${Array.from({ length: 12 }, (_, i) => html`<line x1="100" y1="14" x2="100" y2="${i % 3 ? 20 : 26}" stroke="rgba(210,165,78,.7)" stroke-width="${i % 3 ? 1.2 : 2.4}" transform="rotate(${i * 30} 100 100)"/>`)}
        <circle class="cadran-arc" cx="100" cy="100" r="80" fill="none" stroke="#D2A54E" stroke-width="6" stroke-linecap="round" transform="rotate(-90 100 100)" pathLength="100" stroke-dasharray="100 100"/>
      </svg>
      <p class="cadran-chiffre">${c.t('seance.chiffre')}</p>
    </div>
  </div>
  <ul class="conteneur ph-choix" data-ouv>
    <li><button type="button" class="ph-carte" data-choix-seance="point-carriere"><span class="ph-carte-titre">${c.t('seance.choixCarriere')}</span><span>${c.t('seance.choixCarriereTexte')}</span></button></li>
    <li><button type="button" class="ph-carte" data-choix-seance="diagnostic"><span class="ph-carte-titre">${c.t('seance.choixEntreprise')}</span><span>${c.t('seance.choixEntrepriseTexte')}</span></button></li>
    <li><button type="button" class="ph-carte" data-choix-seance="bien-etre"><span class="ph-carte-titre">${c.t('seance.choixEquilibre')}</span><span>${c.t('seance.choixEquilibreTexte')}</span></button></li>
  </ul>
</section>

<section class="clair demande" id="demande">
  <div class="conteneur demande-grille">
    <div class="fpe" data-module="formulaire-par-etapes">
      ${surtitre(c, 'seance.demandeSurtitre')}
      ${titre(c, 'seance.demande', { apres: false })}
      <p class="fpe__note">${T.note}</p>
      <div class="fpe__carton">
        <form class="fpe__form" action="#" method="post" novalidate>
          <div class="fpe__progression">
            <ol class="fpe__reperes" aria-label="${T.progression}"></ol>
            <div class="fpe__barre" aria-hidden="true"><span></span></div>
            <p class="fpe__etat" aria-live="polite"></p>
          </div>
          <fieldset class="fpe__etape" data-etape="${c.s('seance.etape1')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${T.q1}</h3></legend>
            <div class="fpe__groupe fpe__cartes" data-libelle="${T.seanceLibelle}">${d.seances.map((s, i) => html`<label class="fpe__carte"><input type="radio" name="seance" value="${s.valeur}"${i === 0 ? brut(' required') : ''}>${icone(s.icone)}<span class="fpe__carte-titre">${s.titre}</span><span class="fpe__carte-texte">${s.texte}</span></label>`)}</div>
            <fieldset class="fpe__groupe">
              <legend class="fpe__groupe-titre">${T.lieu} ${etoile}</legend>
              <div class="fpe__puces">${d.lieux.map((l, i) => html`<label class="fpe__puce"><input type="radio" name="lieu" value="${l.valeur}"${i === 0 ? brut(' required') : ''}><span class="fpe__choix-texte">${l.titre}</span></label>`)}</div>
            </fieldset>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('seance.etape2')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${T.q2}</h3></legend>
            <div class="fpe__champ"><label for="f-sujet">${T.sujet} ${etoile}</label><select id="f-sujet" name="sujet" required><option value="">${T.sujetChoisir}</option>${d.sujets.map((s) => html`<option value="${s}">${s}</option>`)}</select></div>
            <div class="fpe__champ"><label for="f-situation">${T.situation} ${etoile}</label><textarea id="f-situation" name="situation" rows="4" minlength="10" required aria-describedby="f-situation-aide"></textarea><p class="fpe__aide" id="f-situation-aide">${T.situationAide}</p></div>
            <div class="fpe__champ"><label for="f-clarifier">${T.clarifier}</label><textarea id="f-clarifier" name="clarifier" rows="3"></textarea></div>
            <fieldset class="fpe__groupe">
              <legend class="fpe__groupe-titre">${T.deja}</legend>
              <div class="fpe__puces">${d.deja.map((x) => html`<label class="fpe__puce"><input type="radio" name="deja" value="${x.valeur}"><span class="fpe__choix-texte">${x.titre}</span></label>`)}</div>
            </fieldset>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('seance.etape3')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${T.q3}</h3></legend>
            <div class="fpe__grille">
              <div class="fpe__champ"><label for="f-prenom">${T.prenom} ${etoile}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
              <div class="fpe__champ"><label for="f-nom">${T.nom} ${etoile}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
              <div class="fpe__champ"><label for="f-email">${T.email} ${etoile}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
              <div class="fpe__champ"><label for="f-tel">${T.tel} ${etoile}</label><input id="f-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" pattern="[0-9 +().\\-]{8,20}" required></div>
            </div>
            <fieldset class="fpe__groupe">
              <legend class="fpe__groupe-titre">${T.recontact} ${etoile}</legend>
              <div class="fpe__puces">${d.recontact.map((x, i) => html`<label class="fpe__puce"><input type="radio" name="recontact" value="${x.valeur}"${i === 0 ? brut(' required') : ''}><span class="fpe__choix-texte">${x.titre}</span></label>`)}</div>
            </fieldset>
            <label class="fpe__case"><input type="checkbox" name="accord" value="oui" required data-libelle="Accord" data-hors-recap><span class="fpe__choix-texte">${T.accord} ${etoile}</span></label>
            <p class="fpe__aide">${T.rgpd}</p>
            <p class="fpe__aide">${T.obligatoires}</p>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${T.recap}" data-recap>
            <legend class="fpe__legende"><h3 class="fpe__titre">${T.recapTitre}</h3></legend>
            <div class="fpe__recap"><p>${T.recapVide}</p></div>
          </fieldset>
          <div class="fpe__nav">
            <button class="fpe__bouton fpe__bouton--ligne" type="button" data-precedent>${T.retour}</button>
            <button class="fpe__bouton" type="button" data-suivant data-retour="${T.revenir}">${T.continuer}</button>
            <button class="fpe__bouton" type="submit">${T.envoyer}</button>
          </div>
        </form>
        <div class="fpe__fin" hidden data-grille="retour">
          <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
          <h3>${T.finTitre}</h3>
          <p data-resume></p>
          <p>${T.finTexte}</p>
          <p><button class="fpe__bouton fpe__bouton--ligne" type="button" data-recommencer>${T.recommencer}</button></p>
        </div>
      </div>
    </div>
    <aside class="recoit" aria-label="${c.s('seance.recoitSurtitre')}">
      ${c.media({ nom: 'portrait-nb', alt: c.s('seance.nbAlt'), cadrage: '50% 35%', classe: 'recoit-media', ratio: '3 / 4', sizes: '(max-width: 900px) 70vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      <p class="surtitre">${c.t('seance.recoitSurtitre')}</p>
      <p class="recoit-nom">${c.site.nom}</p>
      <p class="recoit-texte">${c.t('seance.recoitTexte')}</p>
    </aside>
  </div>
</section>

<section class="clair deroule suite" id="deroule">
  <div class="conteneur der-grille">
    <div>
      ${surtitre(c, 'seance.deroulementSurtitre')}
      ${titre(c, 'seance.deroulement', { apres: false })}
      <ol class="der-liste" data-anime="cascade">${d.deroule.map((e, i) => html`<li><span class="diag-n" aria-hidden="true">${i + 1}</span><div><h3>${e.titre}</h3><p>${e.texte}</p></div></li>`)}</ol>
    </div>
    ${c.media({ nom: 'grok/seance-lieu', alt: c.s('seance.lieuAlt'), cadrage: '50% 55%', classe: 'der-media', ratio: '4 / 3', sizes: '(max-width: 900px) 100vw, 48vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="contact" id="contact">
  <div class="conteneur ct-grille">
    <div>
      ${surtitre(c, 'seance.contactSurtitre')}
      ${titre(c, 'seance.contact', { apres: false })}
      <figure class="rayons" data-effet="rayons" data-visuel>
        <svg viewBox="0 0 320 320" aria-hidden="true">
          ${[150, 112, 74].map((r, i) => html`<circle class="rayon" cx="160" cy="160" r="${r}" fill="none" stroke="${i ? 'rgba(210,165,78,.5)' : 'rgba(210,165,78,.3)'}" stroke-width="1.5" stroke-dasharray="${i ? '0' : '4 6'}" style="--i:${i}"/>`)}
          <circle cx="160" cy="160" r="12" fill="#D2A54E"/>
          <circle cx="160" cy="160" r="26" fill="none" stroke="#D2A54E" stroke-width="1.5" opacity=".6"/>
        </svg>
        <figcaption>
          <p class="rayons-centre">${T.rayonsCentre}</p>
          <p class="rayons-loin">${T.rayonsLoin}</p>
        </figcaption>
      </figure>
      <p class="carte-legende">${c.t('seance.carteLegende')}</p>
      <p><a class="lien-fleche" href="https://www.openstreetmap.org/search?query=${encodeURIComponent(k.adresse)}" target="_blank" rel="noopener">${T.itineraire}<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a></p>
    </div>
    <div>
      <dl class="coordonnees">
        <div><dt>${T.adresse}</dt><dd>${k.adresse}<br><span class="doux">${T.rdv}</span></dd></div>
        <div><dt>${T.telephone}</dt><dd><a href="tel:${k.telephoneLien}">${k.telephone}</a></dd></div>
        <div><dt>${T.emailLabel}</dt><dd><span class="pied-email">${k.email}</span></dd></div>
        <div><dt>${T.reseaux}</dt><dd class="reseaux"><a href="${k.linkedin}" target="_blank" rel="noopener">LinkedIn<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a> <a href="${k.instagram}" target="_blank" rel="noopener">Instagram<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a> <a href="${k.facebook}" target="_blank" rel="noopener">Facebook<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a></dd></div>
      </dl>
      <h3 class="faq-titre">${c.t('seance.faqTitre')}</h3>
      <div class="faq-liste">${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}</div>
      <p class="ct-actions"><a class="bouton" href="#demande" data-sans-transition>${c.t('seance.action')}</a> <a class="bouton bouton--contour" href="tel:${k.telephoneLien}">${c.t('commun.appeler')} ${k.telephone}</a></p>
    </div>
  </div>
</section>
`;
};
