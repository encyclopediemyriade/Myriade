// ==================================================================
// 52. « PETITS ET GRANDS » : RANGER DANS L'ORDRE (étape R416, 12/12/2026 ; bloc E, Notion 62.20)
//   Choix d'Aubin du 11/12, 22 h 13 (« Thèmes · série 1 : Critère ✓ · 1A · 2abc · 3B · 4A · 5A ») : 2b « Petits et grands », 3B « la durée
//   de vie et la taille, à tour de rôle (pas le poids) ».
//   Décision de Claude (R416) : UNE seule enquête dans la rotation, qui alterne la mesure d'une fois sur l'autre (suivi.enqGrandeur :
//   la dernière mesure jouée ; une ancienne sauvegarde commence par la durée de vie, la plus surprenante).
//   Le même moteur que les autres thèmes (46) : l'écran d'entrée, trois fiches, puis une question et une fiche tour à tour, les
//   retours, « Pour finir » ; ce qui change :
//     • les espèces : six (quatre au moins) du carnet, avec ce chiffre sûr sur leur page (pour la taille : la même chose mesurée),
//       choisies autour d'une première (la vedette de la sortie, sinon la moins revue) en montant et en descendant par le plus petit
//       écart permis : chaque chiffre vaut au moins 1,5 fois le précédent (la règle du duel), donc des tailles voisines plutôt
//       qu'« un cerf contre une mésange » ; d'abord dans sa famille (même onglet) quand elle en donne cinq au moins ;
//     • la fiche : « À retenir · Longévité : peut vivre jusqu'à 12 ans » ;
//     • les questions, à la place de « Que fait… ? » : un duel de chiffres avec une espèce déjà vue (« Qui peut vivre le plus
//       longtemps ? »), « Jusqu'à quel âge … ? » (trois chiffres de l'enquête), une reconnaissance au plus ; jamais deux de suite ;
//     • « Pour finir » : « Qui suis-je ? », puis toujours « Rangez-les dans l'ordre » (46 : htmlOrdreEnquete) ;
//     • une bonne réponse écrit le chiffre sur la page (« ✓ Ses chiffres · Longévité ») ; comme les duels, ces cases ne comptent pas
//       dans « choses comprises » (la page les montre déjà : rien ne recule).
// ==================================================================
const GRANDEURS_MESURES = { longevite: { champ: "longevite_max_annees" }, taille: { champ: "taille_max_cm" } };
let themeGrandeursMemo = null;
function themeGrandeurs() {
  if (themeGrandeursMemo) return themeGrandeursMemo;
  const G = typeof ENQUETES_GRANDEURS !== "undefined" ? ENQUETES_GRANDEURS : null;
  if (!G || !G.titre) return null;
  return themeGrandeursMemo = { titre: G.titre, enquete: G.enquete, court: G.court, accroche: G.accroche, apprend: G.apprend, case_nom: G.case_nom,
    porte_fin: G.porte_fin, mois: G.mois || [], commun: { general: G.commun_general }, champ: "", facons: [], valeurs: {}, groupes: [], hors: [], vedette: [],
    grandeurs: true, textes: G };
}
function texteGrandeurs(cle, m) { const G = themeGrandeurs(); return (G && G.textes[cle + "_" + m]) || ""; }
// L'ordre des mesures à essayer : l'autre que la dernière jouée (3B : à tour de rôle)
function mesuresGrandeurs() { const d = typeof suivi !== "undefined" && suivi ? suivi.enqGrandeur : ""; return d === "longevite" ? ["taille", "longevite"] : ["longevite", "taille"]; }
function chiffreGrandeurs(e, m) { return chiffreEnquete(e, GRANDEURS_MESURES[m].champ); }
function texteChiffreGrandeurs(e, m) { const c = chiffreGrandeurs(e, m); return !c ? "" : m === "taille" && c.mesure ? `${c.texte} ${c.mesure.fiche}` : c.texte; }
function candidatsGrandeurs(t, m) {
  const l = especesDe(t).filter(e => estIdentifiee(e) && estReconnue(e) && jouableEnJeu(e));
  return m ? l.filter(e => chiffreGrandeurs(e, m)) : l.filter(e => Object.keys(GRANDEURS_MESURES).some(k => chiffreGrandeurs(e, k)));
}
// Autour d'une première espèce, en montant et en descendant par le plus petit écart permis (1,5 fois), jusqu'à six
function chaineGrandeurs(pivot, pool) {
  const v = z => z.c.v, haut = [], bas = [];
  let cur = pivot;
  for (;;) { const l = pool.filter(z => v(z) >= ENQ_DUEL_RAPPORT * v(cur)); if (!l.length) break; cur = l.reduce((a, b) => v(b) < v(a) ? b : a); haut.push(cur); }
  cur = pivot;
  for (;;) { const l = pool.filter(z => v(cur) >= ENQ_DUEL_RAPPORT * v(z)); if (!l.length) break; cur = l.reduce((a, b) => v(b) > v(a) ? b : a); bas.push(cur); }
  const r = [pivot];
  for (let k = 0; r.length < ENQ_ESPECES && (k < haut.length || k < bas.length); k++) {
    const deux = [haut[k], bas[k]].filter(Boolean);
    if (Math.random() < .5) deux.reverse();
    for (const z of deux) if (r.length < ENQ_ESPECES) r.push(z);
  }
  return r;
}
function groupeGrandeurs(t, m, o = {}) {
  const su = (suivi.enquetes || {})[GRANDEURS_THEME + "|" + t] || {}, revues = su.revues || {};
  const x = o.x || (su.ouverte && typeof expeditionParId === "function" ? expeditionParId(su.ouverte) : null);
  const deSortie = new Set(x && x.liste ? x.liste.map(e => e.nom_courant) : []);
  const rang = e => (o.vedette === e.nom_courant ? -2000 : deSortie.has(e.nom_courant) ? -1000 : 0) + (revues[e.nom_courant] || 0);
  const C = melanger(candidatsGrandeurs(t, m)).map(e => ({ e, c: chiffreGrandeurs(e, m), r: rang(e) })).sort((a, b) => a.r - b.r);
  if (C.length < ENQ_MINIMUM) return null;
  const pivot = o.vedette ? C.find(z => z.e.nom_courant === o.vedette) : C[0];
  if (!pivot) return null;
  const pool = C.filter(z => z !== pivot && (z.c.mesure || "-") === (pivot.c.mesure || "-"));
  const famille = chaineGrandeurs(pivot, pool.filter(z => z.e.onglet === pivot.e.onglet)), tous = chaineGrandeurs(pivot, pool);
  const r = famille.length >= Math.min(5, tous.length) ? famille : tous;
  if (r.length < ENQ_MINIMUM) return null;
  return { mesure: m, champ: GRANDEURS_MESURES[m].champ, especes: melanger(r.map(z => z.e)) };
}
function trouverGrandeurs(t, o = {}) {
  for (const m of o.mesure ? [o.mesure] : mesuresGrandeurs()) for (let essai = 0; essai < 6; essai++) { const g = groupeGrandeurs(t, m, o); if (g) return g; }
  return null;
}
function choisirGrandeurs(t, o = {}) { const g = trouverGrandeurs(t, o); return g ? g.especes : null; }
function infoGrandeurs(S, e) {
  const m = S.mesure, x = texteChiffreGrandeurs(e, m), mot = ENQ_GROUPES_MOTS[e.onglet] || "Un animal";
  const I = { facon: m, f: { cle: m, nom: S.mesureNom, verbe: S.mesureNom, court: "", qui: "" },
    retenir: gabaritEnq(texteGrandeurs("retenir", m).replace("{x}", x), e), indices: [gabaritEnq(texteGrandeurs("indice", m).replace("{x}", x), e), `Je suis ${minusculeTexte(mot)}`],
    etonnant: "", mystere: "", complement: "", groupe: null };
  if (typeof insoliteEtonnant === "function") { try { const f = insoliteEtonnant(e); if (f && f.fait) { I.etonnant = f.fait; I.etonnantId = f.id; } } catch (err) { /* rien */ } }
  return I;
}
function composerGrandeurs(t, o = {}) {
  const base = themeGrandeurs(), g = base ? trouverGrandeurs(t, o) : null;
  if (!g) return null;
  const m = g.mesure, especes = g.especes, N = especes.length;
  const th = Object.assign({}, base, { titre: texteGrandeurs("titre", m) || base.titre });
  const S = { theme: GRANDEURS_THEME, th, t, especes, grandeurs: true, mesure: m, mesureChamp: g.champ, mesureNom: texteGrandeurs("nom", m),
    x: o.x || null, depuis: o.depuis || "carnet", sansEcrire: !!o.sansEcrire,
    n: 0, i: 0, etape: null, faites: [], vuA: new Map(), etat: new Map(), derniereForme: "", demande: new Map(),
    retours: [], file: null, rates: new Set(), apres: new Set(), ecrites: [], annonceFaite: false, duelFinFait: false, triFait: false, qsjFait: false,
    choisi: null, fin: false, entree: true, relache: false };
  S.info = new Map(especes.map(e => [e, infoGrandeurs(S, e)]));
  S.facons = S.faconsQ = [{ cle: m, nom: S.mesureNom, verbe: S.mesureNom, court: "", qui: "", retenir: "", indice: "" }];
  S.chiffres = new Map(especes.map(e => [e, []]));
  S.duelFin = null; S.duelMilieu = null; S.duelsPossibles = 0;
  // Le plan : la question de chaque espèce, un duel (avec une espèce vue 3 écrans plus tôt au moins), « Jusqu'à quel âge… ? » ou la reconnaissance
  const ecrans = planEcransEnq(especes), vu = new Map(), cases = [];
  ecrans.forEach((s, k) => { if (s.type === "fiche") vu.set(s.e, k + 1); else cases.push({ e: s.e, n: k + 1, s }); });
  const partenaires = c => especes.filter(z => z !== c.e && vu.get(z) && c.n - vu.get(z) >= ENQ_ESPACE);
  const FORMES = cases.map(c => melanger(["chiffre", ...(partenaires(c).length ? ["duel"] : []), ...(photosEnquete(c.e, t).length >= 2 ? ["reco"] : [])]));
  const VALEUR = { duel: [3, 2.6, 2.2, 1.8, 1.4, 1], chiffre: [2.4, 2, 1.2, .6, .4, .4], reco: [2.5] };
  let meilleur = null;
  const chercher = (k, pris, score, compte, strict) => {
    if (k === N) { if (!meilleur || score > meilleur.score) meilleur = { score, pris: pris.slice() }; return; }
    for (const f of FORMES[k]) {
      if (strict && k > 0 && pris[k - 1] === f) continue;
      const deja = compte[f] || 0;
      if (f === "reco" && deja) continue;
      compte[f] = deja + 1; pris.push(f);
      chercher(k + 1, pris, score + (VALEUR[f][deja] || .2) + Math.random() * .2 - (!strict && k > 0 && pris[k - 1] === f ? 5 : 0), compte, strict);
      pris.pop(); compte[f] = deja;
    }
  };
  chercher(0, [], 0, {}, true);
  if (!meilleur) { S.relache = true; chercher(0, [], 0, {}, false); }
  S.plan = ecrans.map(s => {
    if (s.type === "fiche") return s;
    const k = cases.findIndex(c => c.s === s), f = meilleur.pris[k];
    if (f !== "duel") return { type: "question", forme: f, e: s.e };
    const p = partenaires(cases[k]), o2 = auHasard(p.filter(z => z.onglet === s.e.onglet).length ? p.filter(z => z.onglet === s.e.onglet) : p);
    return Object.assign({ type: "question" }, duelGrandeurs(S, s.e, o2));
  });
  // « Pour finir » : « Qui suis-je ? », puis toujours l'ordre (quatre des espèces)
  S.finForme = "ordre";
  S.ordreFin = ordrePossibleEnq(especes, [g.champ]);
  if (S.ordreFin) S.ordreFin.sens = texteGrandeurs("ordre", m) || S.ordreFin.sens;
  else S.finForme = "tri";   // (n'arrive pas : les chiffres se suivent déjà de 1,5 en 1,5)
  const reco = (S.plan.find(p => p.forme === "reco") || {}).e;
  S.cible = auHasard(especes.filter(e => e !== reco).length ? especes.filter(e => e !== reco) : especes);
  return S;
}
// Un duel entre e (la question est à elle) et une autre espèce : le chiffre de la mesure
function duelGrandeurs(S, e, autre) {
  const deux = melanger([e, autre]), c = deux.map(z => chiffreGrandeurs(z, S.mesure)), g = c[0].v > c[1].v ? 0 : 1;
  return { forme: "duel", champ: S.mesureChamp, nom: S.mesureNom, question: texteGrandeurs("duel", S.mesure), deux, textes: deux.map(z => texteChiffreGrandeurs(z, S.mesure)), valeurs: c.map(z => z.v), e, gagnant: g };
}
// Une question « Jusqu'à quel âge… ? » (trois chiffres de l'enquête), ou un duel de retour (avec une autre espèce de l'enquête)
function questionGrandeurs(S, it, s) {
  if (it.forme === "duel") { Object.assign(s, duelGrandeurs(S, it.e, auHasard(S.especes.filter(z => z !== it.e)))); s.options = s.deux.map((z, k) => ({ v: z.nom_courant, bon: k === s.gagnant })); return; }
  s.champ = S.mesureChamp; s.nom = S.mesureNom; s.question = gabaritEnq(texteGrandeurs("chiffre", S.mesure), it.e);
  s.options = propositionsGrandeurs(it.e, S.mesure);
}
// R420 (63.11, note 23 du 12/12 : « 16,6 ans » face à « 8 ans » et « 5 ans », la bonne se repérait à sa forme)
//   Avant : les deux fausses étaient les vrais chiffres de deux autres espèces de l'enquête, écrits tels quels (16,6 ans contre
//   8 ans), et souvent loin. Maintenant : trois chiffres de la même forme (la vraie valeur arrondie comme les fausses), les
//   fausses à 1,6 et 2,6 fois de la vraie environ (assez proches pour hésiter, assez loin pour ne pas être « à moitié vraies »,
//   ENQ_DUEL_RAPPORT = 1,5), la bonne tour à tour la plus petite, celle du milieu ou la plus grande ; montrées dans l'ordre.
function rondGrandeurs(v) {
  if (!(v > 0)) return 0;
  if (v < 1) return Math.max(0.1, Math.round(v * 10) / 10);
  if (v < 20) return Math.round(v);
  if (v < 100) return Math.round(v / 5) * 5;
  if (v < 1000) return Math.round(v / 10) * 10;
  const p = Math.pow(10, Math.floor(Math.log10(v)) - 1);
  return Math.round(v / p) * p;
}
function propositionsGrandeurs(e, m) {
  const c = chiffreGrandeurs(e, m);
  if (!c) return [];
  const q = listeQuestions(e).find(z => z.champ === c.champ);
  const ecrire = v => (q && q.affichage ? q.affichage(v) : String(v)) + (m === "taille" && c.mesure ? ` ${c.mesure.fiche}` : "");
  const vrai = rondGrandeurs(c.v), place = Math.floor(Math.random() * 3);   // 0 : la plus petite, 1 : au milieu, 2 : la plus grande
  const pas = () => 1.55 + Math.random() * 0.25, loin = () => 2.4 + Math.random() * 0.5;
  const facteurs = place === 0 ? [pas(), loin()] : place === 1 ? [1 / pas(), pas()] : [1 / pas(), 1 / loin()];
  const vals = [vrai];
  for (const f of facteurs) {
    let x = rondGrandeurs(c.v * f);
    // l'arrondi ne doit pas les rapprocher : au moins 1,3 fois d'écart avec chacune ; sinon on s'éloigne encore
    for (let k = 0; k < 8 && (!(x > 0) || vals.some(y => Math.max(x, y) / Math.min(x, y) < 1.3)); k++) x = rondGrandeurs(f > 1 ? x * 1.25 + 1 : x / 1.25);
    if (x > 0 && !vals.some(y => Math.max(x, y) / Math.min(x, y) < 1.3)) vals.push(x);
  }
  return vals.map((v, k) => ({ v: ecrire(v), bon: k === 0, n: v })).sort((a, b) => a.n - b.n);
}
function formesRetourGrandeurs(S, r) {
  const f = ["chiffre", "duel", ...(photosEnquete(r.e, S.t).length >= 2 ? ["reco"] : [])], dem = S.demande.get(r.e.nom_courant) || new Set();
  // une autre forme d'abord ; la même en dernier recours (un duel avec une autre espèce, ou d'autres chiffres : une autre question),
  //   plutôt que deux formes de suite (sans reconnaissance possible, il n'y a que deux formes)
  return [...melanger(f.filter(z => z !== r.forme)).sort((a, b) => (dem.has(a) - dem.has(b)) || ((a === "reco") - (b === "reco"))), r.forme];
}
function htmlEntreeGrandeurs(S) {
  return `<div class="eq-facons n1"><span class="eq-facon">${pictoEnq(S.mesure)}<b>${echapper(S.mesureNom)}</b><small>${echapper(minusculeTexte(texteGrandeurs("ordre", S.mesure)))}</small></span></div>`;
}
function mystereGrandeurs(S, e) {
  const m = S ? S.mesure : mesuresGrandeurs()[0];
  return `${ENQ_GROUPES_MOTS[e.onglet] || "Un animal"} qui ${gabaritEnq(texteGrandeurs("retenir", m).replace("{x}", texteChiffreGrandeurs(e, m)), e)}`;
}
// La porte en fin de sortie : une espèce de la sortie qui a ce chiffre (la mesure à son tour)
function porteGrandeurs(x) {
  const t = x.territoire;
  for (const m of mesuresGrandeurs()) {
    const avec = melanger(x.liste.filter(e => jouableEnJeu(e) && estReconnue(e) && chiffreGrandeurs(e, m)));
    for (const v of avec.slice(0, 4)) if (trouverGrandeurs(t, { x, vedette: v.nom_courant, mesure: m })) return { vedette: v, mesure: m, fait: gabaritEnq(texteGrandeurs("porte", m).replace("{x}", texteChiffreGrandeurs(v, m)), v) };
  }
  return null;
}
// Pour l'essai : des espèces du territoire entrent au carnet jusqu'à ce que l'enquête soit possible
function carnetPourGrandeursDeTest(t) {
  if (choisirGrandeurs(t)) return 0;
  let n = 0;
  for (const e of melanger(especesDe(t).filter(e => jouableEnJeu(e) && !estReconnue(e) && chiffreGrandeurs(e, "longevite") && chiffreGrandeurs(e, "taille")))) {
    if (!estIdentifiee(e)) acquerir(e, IDENTIFICATION);
    n++;
    if ((n >= 4 && choisirGrandeurs(t)) || n >= 60) break;
  }
  sauvegarder();
  return n;
}
// Commandes de test (console, F12) : enquetePetits(), enqueteEnsemble(), enquetePetitsGrands() ; finEnquete("ordre" | "toutes" | "tri")
//   choisit la fin de la prochaine enquête (pour l'essai : elle n'est retenue que si elle est possible avec ces espèces)
function enquetePetits() { return enqueteDeTest("petits"); }
function enqueteEnsemble() { return enqueteDeTest("ensemble"); }
function enquetePetitsGrands() { return enqueteDeTest(GRANDEURS_THEME); }
function finEnquete(f) {
  if (!["tri", "ordre", "toutes"].includes(f)) return "Fins possibles : « tri », « ordre », « toutes ».";
  suivi.enqFins = { derniere: "", n: { tri: 99, ordre: 99, toutes: 99, [f]: 0 } };
  sauvegarder();
  return `La prochaine enquête finira par « ${f} » si ses espèces le permettent (sinon par une autre fin).`;
}
