/* Parcours propres à la maquette de Mélanie Neumann : orienteur, visionneuse des certificats, demande de séance en étapes. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Orienteur en deux questions : chaque réponse recompose la fiche, la trajectoire va jusqu'au bout, le lien vise la bonne séance. */
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      const attendu = await page.evaluate(() => JSON.parse(document.getElementById('orienteur-donnees').textContent));
      const choix = page.locator('[data-situation]'), formules = page.locator('[data-formule]');
      const n = await choix.count();
      if (n !== attendu.situations.length) R.echec('orienteur', `${n} situations pour ${attendu.situations.length} attendues`, { page: '/', taille });
      for (let i = 0; i < n; i++) {
        const b = choix.nth(i);
        await b.scrollIntoViewIfNeeded();
        await b.click();
        const f = formules.nth(i % 3);
        await f.scrollIntoViewIfNeeded();
        await f.click();
        await attendre(1100);
        const r = await page.evaluate(() => {
          const fiche = document.querySelector('[data-effet="orienteur"]');
          return { titre: fiche.querySelector('[data-ref="titre"]').textContent.trim(), lien: fiche.querySelector('[data-ref="lien"]').getAttribute('href'), etape: fiche.dataset.etape,
            formule: !fiche.querySelector('[data-ref="formule"]').hidden, trait: +getComputedStyle(fiche.querySelector('.traj-or')).strokeDashoffset.replace('px', '') };
        });
        const s = attendu.situations[i];
        if (r.titre !== s.titre) R.echec('orienteur', `situation ${i + 1} : titre « ${r.titre} » au lieu de « ${s.titre} »`, { page: '/', taille });
        if (!r.lien || !/seance\?seance=(point-carriere|diagnostic|bien-etre)&sujet=/.test(r.lien)) R.echec('orienteur', `situation ${i + 1} : lien de séance incorrect (${r.lien})`, { page: '/', taille });
        if (r.etape !== '3' || !r.formule || r.trait > 1) R.echec('orienteur', `situation ${i + 1} : trajectoire incomplète (étape ${r.etape}, trait ${r.trait})`, { page: '/', taille });
      }

      /* Bien-être : la roue et les questions cochées partent dans le lien de la séance, puis dans la demande. */
      await page.goto(BASE + '/bien-etre', { waitUntil: 'load' });
      await attendrePret(page);
      const reglage = page.locator('[data-roue="0"]');
      await reglage.scrollIntoViewIfNeeded();
      await reglage.fill('1');
      await attendre(150);
      const roue = await page.evaluate(() => ({ lien: document.querySelector('[data-roue-lien]').getAttribute('href'), bilan: document.querySelector('[data-roue-bilan]').textContent, forme: document.querySelector('[data-roue-forme]').getAttribute('points') }));
      if (!/note=/.test(roue.lien) || !/sommeil/i.test(decodeURIComponent(roue.lien))) R.echec('roue', `le lien n’emporte pas les réglages (${roue.lien})`, { page: '/bien-etre', taille });
      if (!/sommeil/i.test(roue.bilan)) R.echec('roue', `le repère le plus bas n’est pas annoncé (${roue.bilan})`, { page: '/bien-etre', taille });
      const caseQ = page.locator('label.q-case').first();
      await caseQ.scrollIntoViewIfNeeded();
      await caseQ.click();
      await attendre(150);
      const q = await page.evaluate(() => ({ compte: document.querySelector('[data-q-compte]').textContent, lien: document.querySelector('[data-q-lien]').getAttribute('href') }));
      if (!/^1 /.test(q.compte) || !/note=/.test(q.lien)) R.echec('questions', `case cochée non prise en compte (${q.compte})`, { page: '/bien-etre', taille });
      await page.goto(BASE + q.lien, { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(400);
      const pre2 = await page.evaluate(() => ({ seance: document.querySelector('input[name="seance"]:checked')?.value, note: document.querySelector('textarea[name="clarifier"]').value }));
      if (pre2.seance !== 'bien-etre' || pre2.note.length < 10) R.echec('demande', `préremplissage bien-être incomplet (${pre2.seance}, ${pre2.note.length} caractères)`, { page: '/seance', taille });

      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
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
