/* Parcours propres à la maquette de Mélanie Neumann : orienteur, visionneuse des certificats, demande de séance en étapes. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Orienteur : chaque situation affiche sa fiche, avec un lien vers la bonne séance offerte. */
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      const choix = page.locator('[data-situation]');
      const n = await choix.count();
      for (let i = 0; i < n; i++) {
        const b = choix.nth(i);
        await b.scrollIntoViewIfNeeded();
        await b.click();
        await attendre(150);
        const r = await page.evaluate((cle) => {
          const visibles = [...document.querySelectorAll('[data-fiche]')].filter((f) => !f.hidden);
          const lien = visibles[0] && visibles[0].querySelector('a.bouton');
          return { n: visibles.length, bonne: visibles[0] && visibles[0].dataset.fiche === cle, lien: lien && lien.getAttribute('href') };
        }, await b.getAttribute('data-situation'));
        if (r.n !== 1 || !r.bonne) R.echec('orienteur', `situation ${i + 1} : ${r.n} fiche(s) visible(s), bonne fiche : ${r.bonne}`, { page: '/', taille });
        if (!r.lien || !/seance\?seance=(point-carriere|diagnostic)/.test(r.lien)) R.echec('orienteur', `situation ${i + 1} : lien de séance incorrect (${r.lien})`, { page: '/', taille });
      }

      /* Visionneuse : ouverture, flèche, Échap, focus rendu à la vignette. */
      const vignette = page.locator('[data-visionneuse="0"]');
      await vignette.scrollIntoViewIfNeeded();
      await vignette.click();
      await attendre(300);
      if (await page.locator('[data-visionneuse-boite]').isHidden()) R.echec('visionneuse', 'ne s’ouvre pas', { page: '/', taille });
      await page.keyboard.press('ArrowRight');
      await attendre(150);
      const compte = await page.locator('[data-visionneuse-compte]').textContent();
      if (!/^2 \//.test(compte || '')) R.echec('visionneuse', `la flèche ne passe pas au certificat suivant (${compte})`, { page: '/', taille });
      await page.keyboard.press('Escape');
      await attendre(200);
      if (!(await page.locator('[data-visionneuse-boite]').isHidden())) R.echec('visionneuse', 'Échap ne ferme pas', { page: '/', taille });
      const focus = await page.evaluate(() => document.activeElement && document.activeElement.dataset.visionneuse);
      if (focus !== '0') R.echec('visionneuse', 'le focus ne revient pas à la vignette', { page: '/', taille });

      /* Demande en étapes : préremplie depuis l'adresse, champs vérifiés, envoi simulé une seule fois. */
      await page.goto(BASE + '/seance?seance=diagnostic&sujet=' + encodeURIComponent('Pilotage d’activité') + '#demande', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(400);
      const pre = await page.evaluate(() => ({ seance: document.querySelector('input[name="seance"]:checked')?.value, sujet: document.querySelector('select[name="sujet"]').value }));
      if (pre.seance !== 'diagnostic') R.echec('demande', `séance non préremplie (${pre.seance})`, { page: '/seance', taille });
      if (pre.sujet !== 'Pilotage d’activité') R.echec('demande', `objet non prérempli (${pre.sujet})`, { page: '/seance', taille });
      const suivant = page.locator('[data-suivant]');
      await page.locator('label.fpe__puce:has(input[value="visio"])').click();
      await suivant.click(); await attendre(450);
      await suivant.click(); await attendre(300);
      const erreurs = await page.locator('.fpe__etape:not([hidden]) [aria-invalid="true"]').count();
      if (!erreurs) R.echec('demande', 'une étape incomplète passe sans erreur', { page: '/seance', taille });
      await page.fill('textarea[name="situation"]', 'Je souhaite faire le point sur mon activité.');
      await suivant.click(); await attendre(450);
      await page.fill('input[name="prenom"]', 'Camille');
      await page.fill('input[name="nom"]', 'Martin');
      await page.fill('input[name="email"]', 'camille@exemple.fr');
      await page.fill('input[name="tel"]', '06 00 00 00 00');
      await page.locator('label.fpe__puce:has(input[value="email"])').click();
      await page.locator('label.fpe__case').click();
      await suivant.click(); await attendre(450);
      const envoi = page.locator('.fpe__nav [type="submit"]');
      await envoi.dblclick().catch(() => {});
      await attendre(700);
      const fin = await page.evaluate(() => { const f = document.querySelector('.fpe__fin'); return f && !f.hidden; });
      if (!fin) R.echec('demande', 'le message de fin (envoi simulé) ne s’affiche pas', { page: '/seance', taille });
    } catch (err) {
      R.echec('parcours du projet', String(err.message || err).slice(0, 200), { taille });
    } finally { await ctx.close(); }
  }
}
