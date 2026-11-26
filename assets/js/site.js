/* Effets propres à la maquette de Mélanie Neumann (direction « Noir & or, révéler »).
   Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les mesures et la bibliothèque d'effets.
   Chaque effet propre porte data-effet="nom-du-plan" dans les pages. */
import { demarrer, versObjet, etat, quand, suivre, lacher, aller } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sourisFine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const petit = () => window.matchMedia('(max-width: 760px)').matches;

/* ---------- halo : lumière d'or qui suit le pointeur sur le portrait (accueil) ---------- */
function halo() {
  const box = $('[data-effet="halo"]');
  if (!box) return;
  const repos = { x: 54, y: petit() ? 34 : 30 };
  const cible = { ...repos }, pos = { ...repos };
  let raf = 0, dernier = 0, rect = null, survol = false;
  const mesurer = () => { const r = box.getBoundingClientRect(); rect = { l: r.left, t: r.top + scrollY, w: r.width, h: r.height }; };
  const poser = () => { box.style.setProperty('--hx', `${pos.x.toFixed(2)}%`); box.style.setProperty('--hy', `${pos.y.toFixed(2)}%`); };
  const pas = (t) => {
    const dt = Math.min(0.05, dernier ? (t - dernier) / 1000 : 1 / 60);
    dernier = t;
    const k = 1 - Math.exp(-dt * 7);
    pos.x += (cible.x - pos.x) * k; pos.y += (cible.y - pos.y) * k;
    poser();
    if (Math.abs(cible.x - pos.x) + Math.abs(cible.y - pos.y) > 0.04) raf = requestAnimationFrame(pas);
    else { pos.x = cible.x; pos.y = cible.y; poser(); raf = 0; dernier = 0; }
  };
  const lancer = () => { if (!raf) raf = requestAnimationFrame(pas); };
  mesurer();
  new ResizeObserver(mesurer).observe(box);
  quand('rafraichi', mesurer);
  if (sourisFine()) {
    const zone = box.closest('section');
    zone.addEventListener('pointermove', (e) => {
      if (!rect) return;
      survol = true;
      cible.x = Math.max(8, Math.min(92, ((e.clientX - rect.l) / rect.w) * 100));
      cible.y = Math.max(6, Math.min(90, ((e.clientY + scrollY - rect.t) / rect.h) * 100));
      lancer();
    });
    zone.addEventListener('pointerleave', () => { survol = false; cible.x = repos.x; cible.y = repos.y; lancer(); });
  }
  /* Au défilement, la lumière descend du visage vers le carnet et le stylo. */
  if (ST) {
    ST.create({ trigger: box.closest('section'), start: 'top top', end: 'bottom top', onUpdate: (s) => {
      if (survol) return;
      cible.y = repos.y + s.progress * 38; cible.x = repos.x - s.progress * 8; lancer();
    } });
  }
  /* Sur écran tactile : la lumière fait un petit tour, puis se pose sur le visage. */
  /* Après l'ouverture, la lumière fait un petit tour, puis se pose sur le visage ; le premier geste l'arrête. */
  quand('pret', ({ mode }) => {
    if (mode === 'retour' || !gsap) return;
    const tour = { x: pos.x, y: pos.y };
    const tl = gsap.timeline({ delay: 0.3, onUpdate: () => { if (survol) return; cible.x = tour.x; cible.y = tour.y; lancer(); } })
      .to(tour, { x: 28, y: 64, duration: 1.2, ease: 'sine.inOut' })
      .to(tour, { x: 74, y: 44, duration: 1.2, ease: 'sine.inOut' })
      .to(tour, { x: repos.x, y: repos.y, duration: 1.1, ease: 'sine.inOut' });
    const stop = () => { tl.kill(); ['pointermove', 'wheel', 'touchstart', 'keydown'].forEach((t) => removeEventListener(t, stop)); };
    ['pointermove', 'wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, stop, { passive: true }));
  });
}

/* ---------- orienteur : deux questions, une trajectoire d'or qui se trace vers la séance offerte ---------- */
function orienteur() {
  const fiche = $('[data-effet="orienteur"]');
  const source = $('#orienteur-donnees');
  if (!fiche || !source) return;
  const D = JSON.parse(source.textContent);
  const ref = (n) => $(`[data-ref="${n}"]`, fiche);
  const trait = $('.traj-or', fiche);
  const choixS = $$('[data-situation]'), choixF = $$('[data-formule]');
  let situation = null, formule = null, etape = 0, attente = 0, arrivee = false;
  const tracer = (n) => {
    const cible = [100, 88, 50, 0][n];
    fiche.dataset.etape = String(n);
    if (gsap) gsap.to(trait, { strokeDashoffset: cible, duration: n > etape ? 0.9 : 0.4, ease: 'power2.inOut', overwrite: true });
    else trait.style.strokeDashoffset = String(cible);
    etape = n;
  };
  const rendre = () => {
    const s = D.situations.find((x) => x.cle === situation), f = D.formules.find((x) => x.cle === formule);
    if (s) {
      ref('pour').textContent = s.libelle;
      ref('titre').textContent = s.titre;
      ref('detail').textContent = s.detail;
      ref('lien').setAttribute('href', s.lien);
      ref('voir').setAttribute('href', s.voir);
      ref('voir').hidden = false;
    }
    const lf = ref('formule');
    if (f) {
      lf.hidden = false;
      lf.replaceChildren(Object.assign(document.createElement('strong'), { textContent: f.titre }), document.createTextNode(` : ${f.court}.`));
      ref('etiquette-formule').textContent = f.titre;
    } else if (s) {
      lf.hidden = false;
      lf.textContent = ref('texte-etape2').textContent;
    }
    tracer(s && f ? 3 : s || f ? 2 : 1);
    /* Sur téléphone, la fiche est sous les questions : une fois les deux réponses données, on y descend. */
    if (s && f && petit() && fiche.getBoundingClientRect().top > innerHeight * 0.55) aller(fiche);
    if (gsap) gsap.fromTo($$('.fiche > *:not([hidden])', fiche), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power3.out', overwrite: true });
    /* Positions recalculées tout de suite, puis une fois la fiche posée (polices, retours à la ligne). */
    if (ST) { ST.refresh(); clearTimeout(attente); attente = setTimeout(() => ST.refresh(), 380); }
  };
  const presser = (liste, b) => liste.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  choixS.forEach((b) => b.addEventListener('click', () => { situation = b.dataset.situation; presser(choixS, b); rendre(); }));
  choixF.forEach((b) => b.addEventListener('click', () => { formule = b.dataset.formule; presser(choixF, b); rendre(); }));
  if (gsap && ST) {
    const zone = fiche.closest('section');
    gsap.fromTo(fiche, { y: 46 }, { y: -10, ease: 'none', scrollTrigger: { trigger: zone, start: 'top bottom', end: 'bottom top', scrub: true } });
    /* En arrivant : le trait part de « Vous » (premier tronçon). */
    ST.create({ trigger: fiche, start: 'top 80%', onEnter: () => { if (!arrivee && !etape) { arrivee = true; tracer(1); } } });
  }
}

/* ---------- accompagnements : sur téléphone, les points suivent la carte visible ---------- */
function piste() {
  const p = $('[data-piste]'), points = $$('[data-points] span');
  if (!p || !points.length) return;
  const cartes = $$('.pole', p);
  let raf = 0;
  const maj = () => {
    raf = 0;
    const x = p.scrollLeft, n = cartes.reduce((best, c, i) => (Math.abs(c.offsetLeft - p.offsetLeft - x) < Math.abs(cartes[best].offsetLeft - p.offsetLeft - x) ? i : best), 0);
    points.forEach((s, i) => s.classList.toggle('actif', i === n));
  };
  p.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(maj); }, { passive: true });
}

/* ---------- etapes : un point d'or parcourt les trois temps ---------- */
function etapes() {
  const fil = $('[data-effet="etapes"]');
  if (!fil || !gsap || !ST) return;
  const trait = $('.etapes-trait', fil), point = $('.etapes-point', fil);
  const mm = gsap.matchMedia();
  const st = { trigger: fil.closest('section'), start: 'top 70%', end: 'bottom 75%', scrub: 0.4, invalidateOnRefresh: true };
  mm.add('(min-width: 761px)', () => {
    gsap.fromTo(trait, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st });
    gsap.fromTo(point, { x: 0 }, { x: () => fil.offsetWidth, ease: 'none', scrollTrigger: { ...st } });
  });
  mm.add('(max-width: 760px)', () => {
    gsap.fromTo(trait, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: st });
    gsap.fromTo(point, { y: 0 }, { y: () => fil.offsetHeight, ease: 'none', scrollTrigger: { ...st } });
  });
}

/* ---------- formules : seul, à deux, ensemble ---------- */
function formules() {
  const liste = $('[data-effet="formules"]');
  if (!liste || !gsap || !ST) return;
  const depart = {
    pouce: () => ({ x: -90, y: 18 }),
    main: (i) => ({ x: i ? 110 : -110, y: i ? -14 : 14 }),
    cote: (i) => ({ x: [-150, 120, -60, 150, -130, 40, 90][i], y: [-38, -30, 40, 34, 22, -44, 46][i] }),
  };
  $$('.formule', liste).forEach((f) => {
    const type = ['pouce', 'main', 'cote'].find((t) => f.classList.contains(`formule--${t}`));
    const points = $$('.formule-point', f);
    const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 92%', end: 'center 55%', scrub: 0.5 } });
    points.forEach((p, i) => {
      const d = depart[type](i);
      tl.fromTo(p, { x: d.x, y: d.y, scale: 0.6 }, { x: 0, y: 0, scale: 1, ease: 'power2.out', duration: 1 }, 0);
    });
  });
}

/* ---------- roles : agitatrice, révélatrice, facilitatrice ---------- */
function roles() {
  const ul = $('[data-effet="roles"]');
  if (!ul || !ST) return;
  const items = $$('li', ul);
  let ys = [];
  const mesurer = () => { ys = items.map((li) => li.offsetTop); };
  const choisir = (p) => {
    const n = Math.min(items.length - 1, Math.floor(p * items.length));
    items.forEach((li, i) => li.classList.toggle('actif', i === n));
    ul.style.setProperty('--role-y', `${ys[n] || 0}px`);
  };
  mesurer();
  choisir(0);
  ST.create({ trigger: ul.closest('section'), start: 'top 60%', end: 'center 30%', onUpdate: (s) => choisir(s.progress), onRefresh: (s) => { mesurer(); choisir(s.progress); } });
}

/* ---------- sigles : les méthodes s'allument lettre après lettre ---------- */
function sigles() {
  const ul = $('[data-effet="sigles"]');
  if (!ul || !gsap || !ST) return;
  const lettres = $$('.sigle-l', ul);
  ST.create({ trigger: ul.parentElement, start: 'top 55%', once: true, onEnter: () => {
    gsap.timeline({ onComplete: () => { ul.classList.add('allumes'); gsap.set(lettres, { clearProps: 'color' }); } })
      .fromTo(lettres, { y: '0.25em' }, { y: 0, duration: 0.5, stagger: 0.025, ease: 'power3.out' }, 0)
      .to(lettres, { color: '#D2A54E', duration: 0.08, stagger: 0.025 }, 0);
  } });
  /* Puis, au défilement, la grille glisse légèrement (mouvement lisible aussi sur téléphone). */
  gsap.fromTo(ul, { y: 30 }, { y: 0, ease: 'none', scrollTrigger: { trigger: ul.parentElement, start: 'top 80%', end: 'top 30%', scrub: true } });
}

/* ---------- etoiles : les cinq étoiles se posent ---------- */
function etoiles() {
  const bloc = $('[data-effet="etoiles"]');
  if (!bloc || !gsap || !ST) return;
  const svgs = $$('svg', bloc);
  gsap.fromTo(svgs, { scale: 0.3, rotate: -40 }, { scale: 1, rotate: 0, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: bloc, start: 'top 95%', end: 'top 60%', scrub: 0.4 } });
}

/* ---------- lueur : l'appel final s'éclaire en arrivant ---------- */
function lueur() {
  const el = $('[data-effet="lueur"]');
  if (!el || !gsap || !ST) return;
  gsap.fromTo($('span', el), { scale: 0.45, opacity: 0.35 }, { scale: 1.1, opacity: 1, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'center 45%', scrub: true } });
}

/* ---------- visionneuse des certificats ---------- */
function visionneuse() {
  const boite = $('[data-visionneuse-boite]');
  const donnees = $('#diplomes-donnees');
  if (!boite || !donnees) return;
  const liste = JSON.parse(donnees.textContent);
  const img = $('[data-visionneuse-img]', boite), legende = $('[data-visionneuse-legende]', boite), compte = $('[data-visionneuse-compte]', boite);
  let n = 0, retour = null;
  const montrer = (i) => {
    n = (i + liste.length) % liste.length;
    const d = liste[n];
    img.src = d.src; img.alt = d.alt; legende.textContent = `${d.titre} · ${d.detail}`; compte.textContent = `${n + 1} / ${liste.length}`;
  };
  const fermer = () => {
    boite.hidden = true; lacher(boite); document.documentElement.classList.remove('defilement-bloque');
    if (retour) retour.focus();
  };
  const clavier = (e) => {
    if (boite.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    else if (e.key === 'ArrowRight') montrer(n + 1);
    else if (e.key === 'ArrowLeft') montrer(n - 1);
    else if (e.key === 'Tab') {
      const f = $$('button', boite); const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    }
  };
  $$('[data-visionneuse]').forEach((b) => b.addEventListener('click', () => {
    retour = b; montrer(+b.dataset.visionneuse);
    boite.hidden = false; suivre(boite); document.documentElement.classList.add('defilement-bloque');
    $('[data-fermer]', boite).focus();
    if (gsap) gsap.fromTo($('.visionneuse-figure', boite), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' });
  }));
  $('[data-fermer]', boite).addEventListener('click', fermer);
  $('[data-prec]', boite).addEventListener('click', () => montrer(n - 1));
  $('[data-suiv]', boite).addEventListener('click', () => montrer(n + 1));
  boite.addEventListener('click', (e) => { if (e.target === boite) fermer(); });
  document.addEventListener('keydown', clavier);
  let x0 = null;
  boite.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  boite.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) montrer(n + (dx < 0 ? 1 : -1)); x0 = null; });
}


/* ---------- verbes : s'aligner, s'orienter, évoluer, changer (carrière) ---------- */
function verbes() {
  const h1 = $('[data-effet="verbes"]');
  if (!h1) return;
  const v = $$('.pv-verbe', h1);
  let libre = false;
  const allumer = (n) => v.forEach((x, i) => x.classList.toggle('actif', i === n));
  allumer(0);
  quand('pret', ({ mode }) => {
    if (mode === 'retour' || !gsap) { libre = true; return; }
    const tl = gsap.timeline({ delay: 0.2, onComplete: () => { libre = true; } });
    [1, 2, 3, 0].forEach((n, i) => tl.call(() => allumer(n), null, 0.7 * (i + 1)));
  });
  if (ST) ST.create({ trigger: h1.closest('section'), start: 'top top', end: 'bottom 20%', onUpdate: (st) => { if (libre) allumer(Math.min(3, Math.floor(st.progress * 4))); } });
}

/* ---------- seances : les pastilles de séances se posent (carrière) ---------- */
function seances() {
  const ul = $('[data-effet="seances"]');
  if (!ul || !gsap || !ST) return;
  $$('.bilan', ul).forEach((b) => {
    gsap.fromTo($$('.pastille', b), { scale: 0 }, { scale: 1, stagger: 0.12, ease: 'back.out(2)', scrollTrigger: { trigger: b, start: 'top 92%', end: 'top 62%', scrub: 0.4 } });
  });
}

/* ---------- reglette : chaque formule occupe sa plage de séances ---------- */
function reglettes() {
  if (!gsap || !ST) return;
  $$('[data-effet="reglette"]').forEach((r) => {
    $$('.reglette-ligne', r).forEach((l) => {
      gsap.fromTo($('.reglette-plage', l), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 90%', end: 'top 60%', scrub: 0.4 } });
    });
  });
}

/* ---------- roue : la roue S.A.N.T.É. se règle ; la forme d'or suit, et le lien emporte les réglages ---------- */
function roue() {
  const fig = $('[data-effet="roue"]');
  if (!fig) return;
  const ranges = $$('[data-roue]', fig), forme = $('[data-roue-forme]', fig), points = $$('[data-roue-point]', fig);
  const bilan = $('[data-roue-bilan]', fig), lien = $('[data-roue-lien]', fig), base = lien.getAttribute('href');
  const R = 118, C = 160;
  const pt = (i, v) => { const a = (-90 + i * 72) * Math.PI / 180, r = (R * v) / 5; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const vals = ranges.map((r) => +r.value);
  const echelle = { k: 1 };
  const dessiner = () => {
    const p = vals.map((v, i) => pt(i, v * echelle.k));
    forme.setAttribute('points', p.map((q) => q.map((n) => n.toFixed(1)).join(',')).join(' '));
    points.forEach((c, i) => { c.setAttribute('cx', p[i][0].toFixed(1)); c.setAttribute('cy', p[i][1].toFixed(1)); });
  };
  const sur = bilan.dataset.sur;
  const maj = () => {
    ranges.forEach((r, i) => { vals[i] = +r.value; r.setAttribute('aria-valuetext', `${r.value} ${sur}`); $(`[data-roue-valeur="${i}"]`, fig).textContent = r.value; });
    dessiner();
    const min = Math.min(...vals), bas = ranges.filter((r, i) => vals[i] === min).map((r) => r.dataset.nom);
    bilan.textContent = bas.length === vals.length ? bilan.dataset.egal : bilan.dataset.bas.replace('{x}', bas.join(', ').toLowerCase());
    const note = `Roue S.A.N.T.É. : ${ranges.map((r, i) => `${r.dataset.nom.toLowerCase()} ${vals[i]}/5`).join(', ')}`;
    lien.setAttribute('href', base.replace('#', `&note=${encodeURIComponent(note)}#`));
  };
  ranges.forEach((r) => r.addEventListener('input', maj));
  maj();
  /* Au défilement, la forme grandit depuis le centre jusqu'aux réglages. */
  if (gsap && ST) gsap.fromTo(echelle, { k: 0.2 }, { k: 1, ease: 'none', onUpdate: dessiner, scrollTrigger: { trigger: fig, start: 'top 85%', end: 'center 55%', scrub: 0.5 } });
}

/* ---------- questions : celles qui sont cochées partent dans la demande ---------- */
function questions() {
  const z = $('[data-questions]');
  if (!z) return;
  const cases = $$('input[name="question"]', z), compte = $('[data-q-compte]', z), lien = $('[data-q-lien]', z), base = lien.getAttribute('href');
  const maj = () => {
    const cochees = cases.filter((x) => x.checked).map((x) => x.closest('label').textContent.trim());
    const n = cochees.length;
    compte.textContent = n === 0 ? compte.dataset.zero : n === 1 ? compte.dataset.un : compte.dataset.plusieurs.replace('{n}', n);
    lien.setAttribute('href', n ? base.replace('#', `&note=${encodeURIComponent(cochees.join(' ; '))}#`) : base);
  };
  cases.forEach((x) => x.addEventListener('change', maj));
  maj();
}

/* ---------- diplomes : les certificats, posés de travers, se redressent en arrivant ---------- */
function diplomes() {
  const ul = $('[data-effet="diplomes"]');
  if (!ul || !gsap || !ST) return;
  /* Seules les vignettes s'inclinent (les textes restent droits) ; la carte monte un peu. */
  const vignettes = $$('.diplome-media', ul), items = $$('li', ul);
  const st = { trigger: ul, start: 'top 95%', end: 'top 50%', scrub: 0.5 };
  gsap.fromTo(vignettes, { rotate: (i) => [-3.5, 3, -2.5, 3.5, -3][i % 5] }, { rotate: 0, ease: 'none', stagger: 0.06, scrollTrigger: st });
  gsap.fromTo(items, { y: (i) => 24 + (i % 2) * 12 }, { y: 0, ease: 'none', stagger: 0.06, scrollTrigger: { ...st } });
}

/* ---------- cadran : l'heure offerte se trace, puis tourne doucement au défilement ---------- */
function cadran() {
  const c = $('[data-effet="cadran"]');
  if (!c || !gsap || !ST) return;
  gsap.fromTo($('svg', c), { rotate: 0 }, { rotate: 40, ease: 'none', scrollTrigger: { trigger: c.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
}
function tracerCadran(tl, a) {
  const arc = $('.cadran-arc');
  if (arc) tl.call(() => gsap.fromTo(arc, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }), null, a);
}

/* ---------- rayons : le cabinet au centre, la visio tout autour (contact) ---------- */
function rayons() {
  const f = $('[data-effet="rayons"]');
  if (!f || !gsap || !ST) return;
  gsap.fromTo($$('.rayon', f), { scale: 0.55, opacity: 0.2, svgOrigin: '160 160' }, { scale: 1, opacity: 1, svgOrigin: '160 160', stagger: 0.15, ease: 'none', scrollTrigger: { trigger: f, start: 'top 90%', end: 'center 55%', scrub: 0.4 } });
}

/* ---------- formulaire de la séance offerte ---------- */
async function demande() {
  const root = $('.fpe');
  if (!root) return;
  const p = new URLSearchParams(location.search);
  const cocher = (v) => { const r = $(`input[name="seance"][value="${CSS.escape(v)}"]`, root); if (r) r.checked = true; };
  if (p.get('seance')) cocher(p.get('seance'));
  if (p.get('sujet')) { const s = $('select[name="sujet"]', root); if (s && [...s.options].some((o) => o.value === p.get('sujet'))) s.value = p.get('sujet'); }
  if (p.get('note')) { const t = $('textarea[name="clarifier"]', root); if (t) t.value = p.get('note').slice(0, 600); }
  $$('[data-choix-seance]').forEach((b) => b.addEventListener('click', () => { cocher(b.dataset.choixSeance); aller(root); }));
  root.addEventListener('formulaire:envoye', () => { const fin = $('.fpe__fin', root); if (fin) setTimeout(() => aller(fin), 80); });
  try { const m = await import('./modules/formulaire-par-etapes.js?v=2'); m.init(root, { defilement: true }); } catch (err) { console.error('[site] formulaire', err); }
}

/* ---------- Ouverture commune : lignes du titre, puis le reste du premier écran ---------- */
const LIGNES = '.oa-li, .po-li';
const PARTIES = '[data-ouv]';
function premierEcran(tl, a) {
  if ($(LIGNES)) tl.fromTo(LIGNES, { yPercent: 118, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.11, ease: 'power3.out' }, a);
  if ($(PARTIES)) tl.fromTo(PARTIES, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, a + 0.2);
  return tl;
}

demarrer({
  preparer() {
    [halo, orienteur, piste, etapes, formules, roles, sigles, etoiles, lueur, visionneuse, diplomes, verbes, seances, reglettes, roue, questions, cadran, rayons, demande].forEach((f) => { try { f(); } catch (err) { console.error('[site]', f.name, err); } });
  },
  /* Intro : un point d'or s'allume, le nom apparaît, le point file vers l'objet de la page et le noir s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-point', { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, 0.05)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.2)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.22 }, 0.72);
    versObjet(tl, { a: 0.8, duree: 0.45, ouverture: 0.75 });
    premierEcran(tl, 1.25);
    tracerCadran(tl, 1.3);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(LIGNES, { yPercent: 0, y: 0 });
    gsap.set(PARTIES, { y: 0, opacity: 1 });
    if ($('.cadran-arc')) gsap.set('.cadran-arc', { strokeDashoffset: 0 });
  },
  arrivee() {
    if (!gsap) return;
    const tl = premierEcran(gsap.timeline({ delay: 0.12 }), 0);
    tracerCadran(tl, 0.1);
  },
});
