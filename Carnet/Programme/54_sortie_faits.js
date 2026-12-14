// ==================================================================
// 54. LA SORTIE « FAITS ÉTONNANTS » (étape R425, 14/12/2026 ; choix d'Aubin du 14/12 après l'essai joué,
//   prompt_nouvelle_sortie_code.md, fiche reprise_essai_faits_etonnants.md)
//   Critère : « À la fin d'une sortie, on a envie d'en refaire une, et on peut raconter une chose qu'on vient d'apprendre. »
//
//   Dans les lieux de LIEUX_SORTIE_FAITS (un interrupteur par lieu : d'abord « Paris, ses bois et ses parcs »), cette partie
//   REMPLACE la sortie d'apprentissage (45). Les autres lieux ne changent pas. Pour étendre : ajouter « territoire|lieu » à la
//   liste, et écrire les « Qui suis-je ? » de ses espèces (Données\qui_suis_je.xlsx → gen_qui_suis_je.py → qui_suis_je.js).
//
//   UNE SORTIE = 10 questions, sans fiche avant :
//     • 3 « Lequel de ces animaux… ? » (trois photos avec le nom : l'espèce et deux pièges du classeur des faits) ;
//     • 2 vrai ou faux (la photo et le nom de l'espèce, puis la phrase vraie ou la phrase fausse, une fois sur deux) ;
//     • 2 ou 3 « Qui suis-je ? » (indices un par un, quatre photos avec le nom, « Un indice de plus ») ;
//     • 2 ou 3 questions pour reconnaître (les formes de la sortie d'avant : photo, « Où est… ? », repère, silhouette, cri,
//       trace), sur une espèce déjà passée dans la sortie ou déjà au carnet, jamais avec une photo déjà montrée dans la partie ;
//     • jamais deux fois de suite la même forme quand c'est possible.
//   Les questions portent sur les espèces de la sortie ; chaque espèce nouvelle est le sujet d'au moins une question : après la
//   réponse vient sa fiche courte (photo, nom, « À retenir » en une ligne, son cri), et elle entre au carnet.
//   Les faits : faits_questions.js (QUESTIONS_INSOLITES.faits) ; un fait trouvé est noté (suivi.insolites, comme en 21) et n'est
//   plus reposé ; un « Qui suis-je ? » trouvé est noté dans suivi.qsjFaits. Une sortie rejouée tire d'autres questions ; quand
//   la sortie n'en a plus, celles des espèces du lieu déjà au carnet ; ensuite des questions déjà trouvées, et la fin le dit.
//   Une erreur est expliquée et ne revient pas dans la même sortie.
//   Les empreintes ne changent pas (+1 par espèce nouvelle, +2 à la fin, +1 pour une sortie rejouée : 48). Chaque question a
//   une valeur (Lequel 2, vrai ou faux 1, Qui suis-je ? 4 à 1 selon les indices demandés, reconnaître 1) : c'est le score de la
//   partie, montré à la fin (« 17 sur 22 »), jamais ajouté aux empreintes.
//   Retour en arrière : vider LIEUX_SORTIE_FAITS (la sortie d'apprentissage revient partout).
//
//   R426 (14/12/2026, prompt_sortie_faits_enrichir_code.md ; critère ajouté : « deux sorties de suite ne se ressemblent pas ») :
//     • UNE FORME RARE par sortie, au plus (2 points) : « Que se passe-t-il si… ? » (QUESTIONS_INSOLITES.si), la scène
//       (.scenes) ou l'intrus (.intrus). Elle prend la place du troisième « Lequel… ? » ou d'une question pour reconnaître :
//       la sortie reste à 10 questions, avec toujours 2 questions pour reconnaître au moins. Elle porte sur une espèce de la
//       sortie ; sinon sur une espèce du lieu déjà au carnet ; sinon on s'en passe. Trouvée, elle n'est plus reposée.
//       Les questions écartées à la relecture (une réponse devinable par le nom) : SF_RARES_ECARTEES.
//     • « Qui fait ce cri ? » seulement pour une espèce dont le joueur a écouté le cri (note de terrain « cri entendu »).
//     • Une question pour reconnaître a toujours trois réponses au moins (sinon une autre forme, ou une autre espèce).
//     • D'une sortie à l'autre : la première question change de forme, la forme rare change de sorte et de place
//       (suivi.sfMemo, par lieu).
//     • La fin : plus de carte de fête « Sortie terminée ! » par-dessus (45) ; « Ce que vous venez d'apprendre » se lit en
//       premier, le score ensuite.
// ==================================================================
const LIEUX_SORTIE_FAITS = new Set(["Bassin parisien et Val de Loire|Paris, ses bois et ses parcs"]);
const SF_LEQUEL = 3, SF_VRAI_FAUX = 2, SF_QUESTIONS = 10;
const SF_POINTS = { lequel: 2, vf: 1, qsj: 4, reco: 1, si: 2, scene: 2, intrus: 2 };
const SF_NOMS_FORME = { lequel: "Lequel… ?", vf: "Vrai ou faux", qsj: "Qui suis-je ?", si: "Et si… ?", scene: "La scène", intrus: "L'intrus", reco: "Reconnaître" };
// R426 : les trois formes rares, et où les lire dans faits_questions.js
const SF_RARES = { si: "si", scene: "scenes", intrus: "intrus" };
// Écartées à la relecture du 14/12 (règles des questions, etat_du_jeu_regles.md § 7 : aucune réponse devinable par le nom) :
//   C0130 (scène du Martinet noir : « des oiseaux sombres », seul nom avec une couleur sombre parmi les réponses) ;
//   I0092 (intrus de la Coccinelle à sept points : « ses points augmentent d'un chaque année », que le nom contredit).
const SF_RARES_ECARTEES = new Set(["C0130", "I0092"]);
function sfEstRare(forme) { return Object.prototype.hasOwnProperty.call(SF_RARES, forme); }

function lieuSortieFaits(t, nom) {
  return LIEUX_SORTIE_FAITS.has(t + "|" + nom) && typeof QUI_SUIS_JE !== "undefined" && typeof donneesInsolites === "function" && !!donneesInsolites();
}
function estSortieFaits(x) { return !!x && lieuSortieFaits(x.territoire, x.chapitre); }
function sfPoints(n) { return `${n} point${n > 1 ? "s" : ""}`; }

// ---- Ce qu'on peut demander sur une espèce ----
function sfFaitsDe(nom) { return donneesInsolites().faits.filter(f => f.espece === nom && f.fait); }
function sfPieges(f) { return (f.pieges || []).map(especeParNom).filter(o => o && jouableEnJeu(o) && o.nom_courant !== f.espece); }
function sfLequelOk(f) { return f.format === "lequel" && !!f.question && sfPieges(f).length >= 2; }
function sfVfOk(f) { return !!(f.fait && f.faux); }
function sfQsj(e) {
  const q = typeof QUI_SUIS_JE !== "undefined" ? QUI_SUIS_JE[e.nom_courant] : null;
  if (!q || q.indices.length !== 4) return null;
  const pieges = q.pieges.map(especeParNom).filter(o => o && jouableEnJeu(o) && o !== e);
  return pieges.length === 3 ? { indices: q.indices, pieges } : null;
}
function sfQsjTrouve(nom) { return !!(suivi && suivi.qsjFaits && suivi.qsjFaits[nom]); }
// Les candidats d'une espèce : rang 0 = pas encore trouvé (espèce de la sortie), 1 = pas encore trouvé (espèce du lieu, au
//   carnet), 2 = déjà trouvé (une redite)
function sfCandidats(e, duLieu) {
  const r = { lequel: [], vf: [], qsj: [] }, nom = e.nom_courant;
  for (const f of sfFaitsDe(nom)) {
    const trouve = insoliteTrouve(f.id);
    if (duLieu && trouve) continue;
    const rang = duLieu ? 1 : trouve ? 2 : 0;
    if (sfLequelOk(f)) r.lequel.push({ forme: "lequel", e, f, rang });
    if (sfVfOk(f)) r.vf.push({ forme: "vf", e, f, rang, second: f.format === "lequel" });   // un fait « Lequel… ? » sert aussi en vrai ou faux, en second
  }
  const q = sfQsj(e);
  if (q && !(duLieu && sfQsjTrouve(nom))) r.qsj.push({ forme: "qsj", e, q, rang: duLieu ? 1 : sfQsjTrouve(nom) ? 2 : 0 });
  return r;
}

// ---- R426 : les formes rares (« Que se passe-t-il si… ? », la scène, l'intrus) ----
function sfSceneEspeces(r) { return (r.mauvaises || []).map(especeParNom).filter(o => o && jouableEnJeu(o) && o.nom_courant !== r.espece); }
function sfRareOk(forme, r) {
  if (!r || !r.id || SF_RARES_ECARTEES.has(r.id)) return false;
  if (forme === "intrus") return (r.vraies || []).length === 3 && !!r.fausse;
  if (!r.question || !r.bonne || (r.mauvaises || []).length < 2) return false;
  if (forme === "si") return !!r.situation;
  if (!r.scene) return false;
  return r.type !== "qui" || (r.bonne === r.espece && sfSceneEspeces(r).length >= 2);   // « De quel animal s'agit-il ? » : des photos avec le nom
}
// Les formes rares encore à trouver pour une espèce
function sfRaresDe(e) {
  const d = donneesInsolites(), l = [];
  for (const forme in SF_RARES) for (const r of (d[SF_RARES[forme]] || [])) if (r.espece === e.nom_courant && !insoliteTrouve(r.id) && sfRareOk(forme, r)) l.push({ forme, e, r });
  return l;
}
// Une forme rare pour la sortie : une espèce de la sortie (rang 0), sinon une espèce du lieu déjà au carnet (rang 1), sinon rien ;
//   pas la sorte de la dernière fois quand il y a le choix
function sfChoisirRare(liste, lieu, memo) {
  const groupes = [liste, lieu];
  for (let rang = 0; rang < groupes.length; rang++) {
    const l = groupes[rang].flatMap(sfRaresDe);
    if (!l.length) continue;
    const autres = l.filter(c => c.forme !== memo.rare);
    return Object.assign(auHasard(autres.length ? autres : l), { rang });
  }
  return null;
}
function sfEtapeRare(c) {
  const r = c.r, s = { type: "fait", forme: c.forme, e: c.e, r, rang: c.rang };
  if (c.forme === "intrus") { s.bonne = r.fausse; s.options = melanger([...r.vraies, r.fausse]); }
  else if (c.forme === "scene" && r.type === "qui") { s.qui = true; s.bonne = c.e; s.options = melanger([c.e, ...melanger(sfSceneEspeces(r)).slice(0, 3)]); }
  else { s.bonne = r.bonne; s.options = melanger([r.bonne, ...melanger(r.mauvaises.slice()).slice(0, 3)]); }
  return s;
}
// La place de la bonne réponse d'une question de fait
function sfBon(s) { return s.forme === "vf" ? (s.dit ? 0 : 1) : s.options.indexOf(sfEstRare(s.forme) ? s.bonne : s.e); }
// Ce qu'on retient d'une sortie à l'autre, par lieu : la forme de la première question, la sorte et la place de la forme rare
function sfMemo(x) {
  suivi.sfMemo = suivi.sfMemo || {};
  const k = x.territoire + "|" + x.chapitre;
  return suivi.sfMemo[k] = suivi.sfMemo[k] || {};
}

// ---- Composer les dix questions d'une sortie ----
function composerSortieFaits(x) {
  const liste = x.liste.filter(jouableEnJeu);
  const nouvelles = new Set(liste.filter(e => !estIdentifiee(e)).map(e => e.nom_courant));
  let lieu = [];
  try { lieu = especesLieuSortie(x.territoire, x.chapitre).filter(e => e && jouableEnJeu(e) && estIdentifiee(e) && !x.liste.includes(e)); } catch (err) { lieu = []; }
  const cands = { lequel: [], vf: [], qsj: [] };
  for (const e of liste) { const c = sfCandidats(e, false); for (const k in cands) cands[k].push(...c[k]); }
  for (const e of lieu) { const c = sfCandidats(e, true); for (const k in cands) cands[k].push(...c[k]); }
  const memo = sfMemo(x), rare = sfChoisirRare(liste, lieu, memo);   // R426
  const tirer = nQ => {
    let meilleur = null;
    // R426 : avec trois « Qui suis-je ? », la forme rare prend la place du troisième « Lequel… ? » ; avec deux, celle d'une
    //   question pour reconnaître (il en reste toujours deux)
    const nL = rare && nQ === 3 ? SF_LEQUEL - 1 : SF_LEQUEL;
    for (let essai = 0; essai < 250; essai++) {
      const cases = melanger([...Array(nL).fill("lequel"), ...Array(SF_VRAI_FAUX).fill("vf"), ...Array(nQ).fill("qsj")]);
      const faits = new Set(), qsj = new Set(), usage = new Map(), pris = [];
      if (rare) usage.set(rare.e.nom_courant, 1);   // l'espèce de la forme rare a déjà sa question
      let cout = 0;
      for (const forme of cases) {
        let c = null;
        // la forme voulue d'abord ; s'il n'y a plus rien pour elle, une autre forme de fait
        for (const k of [forme, ...["qsj", "vf", "lequel"].filter(z => z !== forme)]) {
          const l = cands[k].filter(z => z.f ? !faits.has(z.f.id) : !qsj.has(z.e.nom_courant));
          if (!l.length) continue;
          const note = z => (nouvelles.has(z.e.nom_courant) && !usage.get(z.e.nom_courant) ? -100 : 0) + z.rang * 10 + (usage.get(z.e.nom_courant) || 0) * 4 + (z.second ? 1 : 0) + Math.random();
          c = l.map(z => ({ z, n: note(z) })).sort((a, b) => a.n - b.n)[0].z;
          if (k !== forme) cout += 3;
          break;
        }
        if (!c) continue;
        if (c.f) faits.add(c.f.id); else qsj.add(c.e.nom_courant);
        const n = c.e.nom_courant;
        cout += c.rang * 10 + (usage.get(n) || 0) * 4 + (c.second ? 1 : 0);
        usage.set(n, (usage.get(n) || 0) + 1);
        pris.push(c);
      }
      const oubliees = [...nouvelles].filter(n => !usage.get(n));
      cout += oubliees.length * 1000;
      if (!meilleur || cout < meilleur.cout) meilleur = { cout, pris, oubliees };
      if (cout === 0) break;
    }
    return meilleur;
  };
  // 2 ou 3 « Qui suis-je ? » au hasard ; 3 s'il le faut pour que chaque espèce nouvelle soit le sujet d'une question
  let nQ = Math.random() < 0.5 ? 2 : 3, plan = tirer(nQ);
  if (plan.oubliees.length && nQ === 2) { const p3 = tirer(3); if (p3.oubliees.length < plan.oubliees.length) { plan = p3; nQ = 3; } }
  const etapes = plan.pris.map(c => {
    if (c.forme === "lequel") return { type: "fait", forme: "lequel", e: c.e, f: c.f, rang: c.rang, options: melanger([c.e, ...melanger(sfPieges(c.f)).slice(0, 2)]) };
    if (c.forme === "vf") return { type: "fait", forme: "vf", e: c.e, f: c.f, rang: c.rang, dit: Math.random() < 0.5, options: [true, false] };
    return { type: "fait", forme: "qsj", e: c.e, q: c.q, rang: c.rang, n: 1, options: melanger([c.e, ...c.q.pieges]) };
  });
  // une espèce nouvelle restée sans question (ne devrait pas arriver) : un « Qui suis-je ? » de plus, à la place d'une reconnaissance
  for (const n of plan.oubliees) { const e = especeParNom(n), q = e && sfQsj(e); if (q && etapes.length < SF_QUESTIONS - (rare ? 1 : 0)) etapes.push({ type: "fait", forme: "qsj", e, q, rang: 0, n: 1, options: melanger([e, ...q.pieges]) }); }
  if (rare) etapes.push(sfEtapeRare(rare));   // R426
  const nReco = Math.max(0, SF_QUESTIONS - etapes.length);
  const tout = [...etapes, ...Array.from({ length: nReco }, () => ({ type: "reco", forme: "reco" }))];
  // L'ordre : jamais deux fois de suite la même forme quand c'est possible ; pas de reconnaissance avant la 4e question ;
  //   R426 : la première question n'a pas la forme de celle de la sortie d'avant ; la forme rare n'est pas à la même place
  let ordre = tout.slice(), mieux = Infinity;
  for (let k = 0; k < 400 && mieux > 0; k++) {
    const o = melanger(tout.slice());
    let n = 0;
    o.forEach((s, i) => { if (i && s.forme === o[i - 1].forme) n += 10; if (s.type === "reco" && i < 3) n += 25; });
    if (memo.premiere && o[0].forme === memo.premiere) n += 6;
    if (rare && typeof memo.place === "number" && o.findIndex(s => sfEstRare(s.forme)) === memo.place) n += 6;
    if (n < mieux) { mieux = n; ordre = o; }
  }
  memo.premiere = ordre[0].forme;
  if (rare) { memo.rare = rare.forme; memo.place = ordre.findIndex(s => sfEstRare(s.forme)); }
  return { plan: ordre, redite: etapes.some(s => s.rang === 2), duLieu: etapes.some(s => s.rang === 1),
    max: ordre.reduce((t, s) => t + SF_POINTS[s.forme], 0) };
}
// Appelée par lancerSortie (45) quand le lieu joue la sortie « faits étonnants »
function preparerSortieFaits(S) {
  const p = composerSortieFaits(S.x), zero = () => ({ lequel: 0, vf: 0, qsj: 0, si: 0, scene: 0, intrus: 0, reco: 0 });
  S.sf = { plan: p.plan, i: 0, score: 0, max: p.max, redite: p.redite, duLieu: p.duLieu, appris: [], attente: null,
    bons: zero(), poses: zero(),
    montrees: new Map(), passees: [], reco: new Set(), dernier: "" };
}
function sfMontrer(S, e, photo) { const m = S.sf.montrees, n = e.nom_courant; if (!m.has(n)) m.set(n, new Set()); m.get(n).add(photo); }
function sfPassee(S, e) {
  const n = e.nom_courant;
  if (!S.sf.passees.includes(n)) S.sf.passees.push(n);
  if (!S.vues.includes(n)) S.vues.push(n);
}

// ---- La question pour reconnaître : une espèce déjà passée (ou déjà au carnet), jamais avec une photo déjà montrée ----
function sfPhotosFraiches(S, e) { const m = S.sf.montrees.get(e.nom_courant); return photosQuestion(e).filter(p => !(m && m.has(p))); }
// R426 : le cri de l'espèce a-t-il été écouté (sur sa fiche courte, à une rencontre, sur sa page… : la note « cri entendu », 39) ?
function sfCriEcoute(e) {
  try { return (notesTerrain[e.nom_courant] || []).some(n => (n[4] & NOTE_CRI) !== 0); } catch (err) { return false; }
}
function sfFormesReco(S, e, sansRegle) {
  const fraiche = sfPhotosFraiches(S, e).length > 0;
  return formesPossibles(S, e, false).map(f => f.forme)
    .filter(f => sansRegle || fraiche || (f !== "photo" && f !== "laquelle")).filter(f => f !== S.derniereForme)
    .filter(f => f !== "cri" || sfCriEcoute(e));   // R426 : « Qui fait ce cri ? » seulement si le cri a été écouté
}
// R426 : une question pour reconnaître cette espèce, avec trois réponses au moins ; une forme qui n'en a que deux (un repère
//   que peu d'espèces contredisent) est laissée pour une autre ; null si aucune forme ne convient
function sfQuestionReco(S, e, secours) {
  let formes = sfFormesReco(S, e, secours);
  if (!formes.length) return null;
  const n = e.nom_courant, avant = S.essais[n];
  for (let k = 0; k < 8 && formes.length; k++) {
    if (avant !== undefined) S.essais[n] = Math.min(avant, 2);   // (45 : à partir de la 4e question sur une espèce, deux réponses seulement)
    const q = composerQuestion(S, e, { formes: new Set(formes) });
    if (formes.includes(q.forme) && q.options.length >= 3) { S.essais[n] = (avant || 0) + 1; return q; }
    if (avant === undefined) delete S.essais[n]; else S.essais[n] = avant;
    if (!formes.includes(q.forme)) return null;
    formes = formes.filter(f => f !== q.forme);
  }
  return null;
}
function sfReco(S) {
  const F = S.sf;
  const noms = [...F.passees, ...S.x.liste.filter(e => S.connues.has(e.nom_courant)).map(e => e.nom_courant)].filter((n, i, l) => l.indexOf(n) === i);
  const especes = noms.map(especeParNom).filter(e => e && jouableEnJeu(e));
  if (!especes.length) return null;
  // L'ordre d'essai : une espèce pas encore redemandée et pas sur l'écran d'avant ; puis pas sur l'écran d'avant ; puis les autres
  const m = melanger(especes.slice());
  const ordre = [...m.filter(e => !F.reco.has(e.nom_courant) && e.nom_courant !== F.dernier), ...m.filter(e => F.reco.has(e.nom_courant) && e.nom_courant !== F.dernier), ...m.filter(e => e.nom_courant === F.dernier)];
  let q = null, e = null;
  for (const o of ordre) { q = sfQuestionReco(S, o, false); if (q) { e = o; break; } }
  // Secours (toutes les photos déjà montrées, aucune autre forme) : la photo d'une espèce qui n'était pas sur l'écran d'avant
  if (!q) for (const o of ordre) { if (o.nom_courant === F.dernier) continue; q = sfQuestionReco(S, o, true); if (q) { e = o; break; } }
  // Dernier secours (non rencontré dans les essais) : la question telle qu'elle vient, même avec deux réponses
  if (!q) { e = ordre[0]; const formes = sfFormesReco(S, e, true); q = composerQuestion(S, e, formes.length ? { formes: new Set(formes) } : {}); q.peuDeReponses = q.options.length < 3; }
  if (q.forme === "photo" || q.forme === "laquelle") {
    const fraiches = sfPhotosFraiches(S, e);
    if (fraiches.length) { const p = auHasard(fraiches); if (q.photos) q.photos[q.options.indexOf(e)] = p; q.photo = p; }
    else q.photoDejaVue = true;
    sfMontrer(S, e, q.photo);
    if (q.photos) q.options.forEach((o, k) => sfMontrer(S, o, q.photos[k]));   // « Où est… ? » : les photos des autres réponses sont montrées aussi
  }
  q.sf = true; q.points = SF_POINTS.reco;
  F.reco.add(e.nom_courant);
  return q;
}

// ---- L'écran suivant (appelé par sortieSuivante, 45) ----
function prochaineSortieFaits(S) {
  const F = S.sf;
  if (F.attente) { const s = F.attente; F.attente = null; return s; }   // la fiche courte d'une espèce nouvelle
  while (F.i < F.plan.length) {
    let s = F.plan[F.i++];
    if (s.type === "reco") s = sfReco(S);
    if (s) { F.poses[s.type === "question" ? "reco" : s.forme]++; return s; }
  }
  return null;
}
// Un écran de fait ou une fiche courte devient l'écran en cours
function entrerSortieFaits(S, s) {
  const F = S.sf;
  if (s.type === "fait") {
    S.derniereForme = s.forme;
    F.dernier = s.e.nom_courant;
    if (s.forme === "vf" || s.forme === "intrus") sfMontrer(S, s.e, photoEsp(s.e));
    else if (!sfEstRare(s.forme) || s.qui) for (const o of s.options) sfMontrer(S, o, photoEsp(o));   // (R426 : « si » et la scène en texte ne montrent pas de photo)
    return;
  }
  // la fiche courte : l'espèce entre au carnet
  const e = s.e;
  F.dernier = e.nom_courant;
  sfMontrer(S, e, photoEsp(e));
  if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); s.nouvellePage = true; if (typeof noterNouvellePage === "function") noterNouvellePage(e); }
  if (typeof noterTerrain === "function") noterTerrain(e, S.x.id, "A", { nouvelle: !S.connues.has(e.nom_courant) });
  sauvegarder();
}
// La réponse à une question de fait (appelé par repondreSortie, 45)
function repondreFait(S, s, i) {
  const F = S.sf, nom = s.e.nom_courant;
  let juste;
  if (s.forme === "vf") { s.reponse = i === 0; juste = s.reponse === s.dit; }
  else if (sfEstRare(s.forme)) { s.choisie = s.options[i]; juste = s.choisie === s.bonne; }   // R426
  else { s.choisie = s.options[i]; juste = s.choisie === s.e; }
  s.juste = juste;
  const pts = s.forme === "qsj" ? 5 - s.n : SF_POINTS[s.forme];
  if (juste) {
    F.score += pts; s.gagne = pts; F.bons[s.forme]++;
    const id = s.f ? s.f.id : s.r ? s.r.id : "";   // un fait, ou une forme rare (R426) : trouvé, plus reposé
    if (id) { suivi.insolites = suivi.insolites || {}; suivi.insolites[id] = (suivi.insolites[id] || 0) + 1; }
    else { suivi.qsjFaits = suivi.qsjFaits || {}; suivi.qsjFaits[nom] = (suivi.qsjFaits[nom] || 0) + 1; }
    // « Qui suis-je ? » trouvé : l'espèce est reconnue du premier coup (comme une question pour reconnaître)
    if (s.forme === "qsj" && !S.rates.has(nom) && !S.apres.has(nom)) S.premier.add(nom);
  }
  if (s.f && typeof noterEtonnantVu === "function") noterEtonnantVu(s.f.id);
  F.appris.push({ e: s.e, texte: s.forme === "qsj" ? `« ${s.q.indices[2]} »` : s.r ? (s.r.explication || (s.forme === "intrus" ? s.r.vraies[0] : s.r.bonne)) : s.f.fait });
  sfPassee(S, s.e);
  if (!estIdentifiee(s.e)) F.attente = { type: "fiche", e: s.e };
  if (typeof noterTerrain === "function") noterTerrain(s.e, S.x.id, "A", { nouvelle: !S.connues.has(nom) });
  if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (err) { /* rien */ } }
  sauvegarder();
  dessinerSortie();
}
// La réponse à une question pour reconnaître (la suite ordinaire de repondreSortie, 45) : son point
function noterRecoFaits(S, s, juste) {
  if (!S.sf || !s.sf) return;
  if (juste) { S.sf.score += s.points || 1; S.sf.bons.reco++; }
  S.sf.dernier = s.e.nom_courant;
}
// « Un indice de plus »
function indiceDePlus() {
  const S = sortie, s = S && S.etape;
  if (!s || s.type !== "fait" || s.forme !== "qsj" || S.choisi !== null || s.n >= s.q.indices.length) return;
  s.n++;
  dessinerSortie();
}

// ---- Le dessin ----
function sfTuile(S, s, o, k) {
  const rep = S.choisi !== null;
  const etat = !rep ? "" : o === s.e ? " ok" : o === s.choisie ? " non" : " eteint";
  return `<button type="button" class="sf-opt${etat}" data-i="${k}"${rep ? " disabled" : ""}>${imgMini(photoEsp(o), "")}<span>${echapper(o.nom_courant)}</span></button>`;
}
// R426 : « Si l'on bouche les trous sous un toit… » : la situation finit toujours par des points de suspension
function sfSituation(t) { return String(t || "").trim().replace(/[.…\s]+$/, "") + "…"; }
// R426 : les trois formes rares
function htmlFaitRare(S, s) {
  const rep = S.choisi !== null, r = s.r, deja = s.rang === 2 ? " · déjà trouvé" : "";
  const exp = r.explication ? `<span class="so-fb-autre">${echapper(r.explication)}</span>` : "";
  const etat = o => !rep ? "" : o === s.bonne ? " ok" : o === s.choisie ? " non" : " eteint";
  const phrases = () => `<div class="so-opts phrases sf-phrases">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o)}</button>`).join("")}</div>`;
  const retour = t => !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${t}</b>${exp}</p></div>`;
  const etiq = t => `<small class="so-etiq">${t} · ${sfPoints(SF_POINTS[s.forme])}${deja}</small>`;
  if (s.forme === "si")
    return `<div class="so-carte so-q sf sf-rare"><div class="so-corps">${etiq("Que se passe-t-il si… ?")}
      <p class="sf-situation">${echapper(sfSituation(r.situation))}</p>
      <h1 class="so-question">${echapper(r.question)}</h1>
      ${phrases()}${retour(s.juste ? "Bien vu." : `Plutôt ceci : ${echapper(minusculeTexte(r.bonne))}`)}</div></div>`;
  if (s.forme === "intrus")
    return `<div class="so-carte so-q sf sf-rare"><div class="so-corps">${etiq("L'intrus")}
      <div class="sf-sujet">${imgMini(photoEsp(s.e), "")}<b>${echapper(s.e.nom_courant)}</b></div>
      <h1 class="so-question">Trois phrases sont vraies. Laquelle est fausse ?</h1>
      ${phrases()}${retour(s.juste ? "Oui, celle-ci était inventée." : `Celle-ci est vraie. La phrase inventée : « ${echapper(r.fausse)} »`)}</div></div>`;
  // la scène
  const choix = s.qui ? `<div class="sf-choix ${s.options.length === 4 ? "quatre" : "trois"}">${s.options.map((o, k) => sfTuile(S, s, o, k)).join("")}</div>` : phrases();
  const verdict = s.juste ? "Bien vu." : s.qui ? `C'était ${echapper(leNom(s.e))}.` : `Plutôt ceci : ${echapper(minusculeTexte(r.bonne))}`;
  return `<div class="so-carte so-q sf sf-rare"><div class="so-corps">${etiq("La scène")}
      <p class="sf-scene">${echapper(r.scene)}</p>
      <h1 class="so-question">${echapper(r.question)}</h1>
      ${choix}${retour(verdict)}</div></div>`;
}
function htmlFait(S, s) {
  if (sfEstRare(s.forme)) return htmlFaitRare(S, s);   // R426
  const rep = S.choisi !== null, f = s.f;
  const deja = s.rang === 2 ? " · déjà trouvé" : "";
  const exp = f && f.explication ? `<span class="so-fb-autre">${echapper(f.explication)}</span>` : "";
  if (s.forme === "lequel") {
    const fb = !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${s.juste ? "Bien vu." : `C'était ${echapper(leNom(s.e))}.`}</b> ${echapper(f.fait)}${exp}</p></div>`;
    return `<div class="so-carte so-q sf"><div class="so-corps"><small class="so-etiq">Lequel… ? · ${sfPoints(SF_POINTS.lequel)}${deja}</small>
      <h1 class="so-question">${echapper(f.question)}</h1>
      <div class="sf-choix trois">${s.options.map((o, k) => sfTuile(S, s, o, k)).join("")}</div>${fb}</div></div>`;
  }
  if (s.forme === "vf") {
    const etat = v => !rep ? "" : v === s.dit ? " ok" : v === s.reponse ? " non" : " eteint";
    const verdict = s.juste ? (s.dit ? "Oui, c'est vrai." : "Oui, c'était inventé.") : (s.dit ? "C'était pourtant vrai." : "C'était inventé.");
    const fb = !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${verdict}</b>${s.dit ? "" : ` ${echapper(f.fait)}`}${exp}</p></div>`;
    return `<div class="so-carte so-q sf"><div class="so-corps"><small class="so-etiq">Vrai ou faux ? · ${sfPoints(SF_POINTS.vf)}${deja}</small>
      <div class="sf-sujet">${imgMini(photoEsp(s.e), "")}<b>${echapper(s.e.nom_courant)}</b></div>
      <p class="sf-phrase">« ${echapper(s.dit ? f.fait : f.faux)} »</p>
      <div class="sf-vf"><button type="button" class="sf-vf-btn${etat(true)}" data-i="0"${rep ? " disabled" : ""}>Vrai</button><button type="button" class="sf-vf-btn${etat(false)}" data-i="1"${rep ? " disabled" : ""}>Faux</button></div>${fb}</div></div>`;
  }
  // « Qui suis-je ? »
  const n = rep ? s.q.indices.length : s.n, gain = 5 - s.n;
  const fb = !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${s.juste ? `Oui : ${echapper(leNom(s.e))}, avec ${s.n === 1 ? "un seul indice" : `${s.n} indices`}.` : `C'était ${echapper(leNom(s.e))}.`}</b>${s.n < s.q.indices.length ? `<span class="so-fb-autre">Tous ses indices sont affichés au-dessus.</span>` : ""}</p></div>`;
  return `<div class="so-carte so-q sf"><div class="so-corps"><small class="so-etiq">Qui suis-je ? · jusqu'à ${sfPoints(SF_POINTS.qsj)}${deja}</small>
    <ol class="sf-indices">${s.q.indices.slice(0, n).map(t => `<li>${echapper(t)}</li>`).join("")}</ol>
    ${rep ? "" : `<p class="sf-gain">Une bonne réponse maintenant : <b>${sfPoints(gain)}</b></p>`}
    <div class="sf-choix quatre${s.n >= 3 ? " serre" : ""}">${s.options.map((o, k) => sfTuile(S, s, o, k)).join("")}</div>${fb}</div></div>`;
}
function piedFait(S, s) {
  if (S.choisi !== null) return `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>`;
  if (s.forme === "qsj" && s.n < s.q.indices.length) return `<button type="button" class="so-second so-pied-seul" id="sf-indice">Un indice de plus</button>`;
  return `<p class="so-aide">Touchez votre réponse</p>`;
}
function brancherFait() { const b = document.getElementById("sf-indice"); if (b) b.onclick = indiceDePlus; }
// « À retenir » en une ligne : le début de l'indice clé, sans la comparaison avec le sosie
function sfRetenir(e) {
  const i = indiceDe(e) || (typeof indiceRencontre === "function" ? indiceRencontre(e) : null);
  const t = i && i.cle ? String(i.cle).split(" ; ")[0].trim() : "";
  return t ? finCourt(t) : "";
}
function htmlFicheFaits(S, s) {
  const e = s.e, cle = sfRetenir(e), son = fichierSon(e) !== "NA";
  return `<div class="so-carte sf-fiche">
      <div class="so-photo so-photo-ajustee">${imgEntiere(photoEsp(e), e.nom_courant)}</div>
      <div class="so-corps">
        <small class="so-etiq">Nouvelle rencontre</small>
        <h1 class="so-nom">${echapper(e.nom_courant)}</h1>
        <p class="so-latin">${echapper(e.nom_scientifique || "")}</p>${s.nouvellePage && typeof lignePageNouvelle === "function" ? lignePageNouvelle(e) : ""}
        ${cle ? `<div class="so-cle"><small>À retenir</small><p>${echapper(cle)}</p></div>` : ""}
        ${son ? `<div class="sf-ecoute">${boutonEcoute(fichierSon(e), { id: "so-ecouter", texte: "Écouter son cri" })}</div>` : ""}
      </div></div>`;
}
// La jauge du haut : les dix questions
function jaugeSortieFaits(S) {
  const F = S.sf, s = S.etape;
  const faites = S.fin ? F.plan.length : F.i - (s && s.type !== "fiche" && S.choisi === null ? 1 : 0);
  return `<div class="so-jauge"><b style="width:${Math.round(100 * Math.max(0, faites) / Math.max(1, F.plan.length))}%"></b></div>`;
}
// La fin : le score de la partie, « Ce que vous venez d'apprendre », puis ce qui existe (« Dans votre carnet », les empreintes)
function htmlFinSortieFaits(S) {
  const F = S.sf, x = S.x;
  // R426 : plus de carte de fête par-dessus (45) ni de vignettes : « Sortie terminée ! » en une ligne, puis « Ce que vous venez
  //   d'apprendre » se lit en premier ; le score et le détail par forme viennent ensuite
  const cases = ["lequel", "vf", "qsj", "si", "scene", "intrus", "reco"].filter(k => F.poses[k]).map(k => `<div><b>${F.bons[k]}/${F.poses[k]}</b><span>${SF_NOMS_FORME[k]}</span></div>`).join("");
  const appris = F.appris.map(a => `<li><b>${echapper(a.e.nom_courant)}.</b> ${echapper(a.texte)}</li>`).join("");
  const suite = suiteFinSortie(S);
  return `<main class="so-main"><div class="so-carte so-fin sf-fin"><div class="so-corps">
      <small class="so-etiq sf-fete">Sortie terminée !</small><h1 class="so-nom">${echapper(x.titre)}</h1>
      <h2 class="so-h">Ce que vous venez d'apprendre</h2><ul class="sf-appris">${appris}</ul>
      <p class="sf-score"><b>${F.score} sur ${F.max}</b><small>le score de cette partie</small></p>
      <div class="sf-bilan">${cases}</div>
      ${F.redite ? `<p class="so-sous sf-redite">Vous avez déjà trouvé tous les faits de cette sortie : certaines questions sont revenues.</p>` : ""}
      ${htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Sortie rejouée", t: x.territoire, nom: x.chapitre, avant: S.avantProg })}
      <button type="button" class="so-second" id="so-carnet">Voir votre carnet</button>
    </div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suite, { id: "so-lieu", texte: "Retour au lieu" })}</footer>`;
}

// ---- Commandes de test : jouer l'écran en cours (bonne réponse, ou une mauvaise avec faitJuste(true)) ----
function faitJuste(faux) {
  const S = sortie, s = S && S.etape;
  if (!S || !S.sf || !s || S.fin) return false;
  const zone = document.getElementById("vue-sortie");
  if (s.type === "fait" && S.choisi === null) {
    const bon = sfBon(s);
    zone.querySelector(`[data-i="${faux ? (bon === 0 ? 1 : 0) : bon}"]`).click();
  } else if (s.type === "question" && S.choisi === null) {
    const bon = s.options.indexOf(s.e);
    zone.querySelector(`[data-i="${faux ? (bon === 0 ? 1 : 0) : bon}"]`).click();
  } else if (s.type !== "fait" && s.type !== "fiche" && s.type !== "question") return false;
  const suite = document.getElementById("so-suite"); if (suite) suite.click();
  return true;
}
