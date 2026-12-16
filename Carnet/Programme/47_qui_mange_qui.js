// ==================================================================
// 47. « QUI MANGE QUI ? » — UNE ENQUÊTE DU CARNET (étape R408 du 09/12/2026 ; chantier 62.01 ; prompt_carnet_qui_mange_qui.md)
//   Choix d'Aubin du 09/12, 19 h 36 : « Qui mange qui : Critère ✓ · 1A · 2A · 3B · 4A · 5A ».
//   Critère : « Dans “Qui mange qui ?”, on découvre que ses espèces se tiennent entre elles : qui chasse qui, qui est chassé par
//   qui. Chaque lien montré vient des fiches. Une mauvaise réponse est toujours une espèce qui ne peut pas manger l'autre, jamais
//   une espèce dont on ne sait rien. À la fin, on voit le petit réseau de son carnet, et ce qui y manque encore. »
//
//   LE CONTENU : ENQUETES_LIENS (../enquetes.js, Outils\gen_enquetes.py ← Données\enquetes.xlsx, onglets Qui mange qui, Noms, Liens) :
//     liens [chasseur, proie, source] tirés des fiches (proies_items et predateurs_items) ; profils (ce que chaque fiche dit de ce
//     qu'elle mange, son poids) ; proches (les paires que les fiches rapprochent, même par un nom trop large).
//   1A — MÊME MOTEUR que les autres enquêtes (46) : mêmes écrans, même habit papier, même rythme (trois fiches, puis une question et
//     une fiche tour à tour, retours regroupés, « Pour finir », six ronds). Ce fichier ne fait que ce qui change :
//     • les six espèces : du carnet, reliées entre elles (chacune à une autre des six ; 3 liens au moins) ; la sortie d'abord ;
//     • la fiche : « À retenir · qui mange qui » : « Elle chasse » et « Elle craint » (les autres espèces de l'enquête, en petites
//       pastilles), sa façon de chasser quand la fiche la donne, un chiffre, « Étonnant » ;
//     • les questions : « Qui chasse le … ? » et « Que chasse le … ? » parmi trois photos déjà vues (la bonne et deux espèces qui
//       ne peuvent pas), « Qui est-ce ? » (une au plus), un duel de chiffres (un au plus) ; jamais deux formes de suite, sauf deux « Qui chasse… ? » (choix d’Aubin du 09/12 au soir, jamais trois) ;
//     • 2A — la dernière question de « Pour finir » est « Relier » : les six photos ; « Touchez un chasseur, puis ce qu'il mange » ;
//       3 ou 4 liens ; flèche verte pour un bon couple, un mauvais clignote en ocre ; deux touchers ; toucher deux fois la même
//       photo annule ; une erreur ne compte que dans « du premier coup » ;
//     • la fin : le réseau de votre carnet ; 3B — les chasseurs et proies pas encore au carnet en silhouette « ? » (2 au plus), l'une
//       d'elles est l'espèce à aller rencontrer (renvoi au terrain).
//   4A — LA CASE « Ses liens » (chapitre Sa vie, champ « liens », 01_questions.js) : chaque lien trouvé juste s'écrit sur les pages
//     des deux espèces (suivi.liens["chasseur|proie"]) ; la case compte comme UNE case trouvée dès le premier lien.
// ==================================================================
const QMQ_THEME = "liens";
const QMQ_DISTANCE = 30;          // une espèce 30 fois plus lourde ne peut pas être mangée (sauf par un mangeur de charognes)
const QMQ_RELIER_MAX = 4;         // « Relier » : 3 ou 4 liens à retrouver
const QMQ_SILHOUETTES = 2;        // 3B : au plus deux espèces en silhouette dans le réseau de fin

function donneesQmq() { return typeof ENQUETES_LIENS !== "undefined" ? ENQUETES_LIENS : null; }
let indexQmqMemo = null;
function indexQmq() {
  if (indexQmqMemo) return indexQmqMemo;
  const D = donneesQmq(), chasse = new Map(), craint = new Map(), source = new Map();
  const ajoute = (m, a, b) => { if (!m.has(a)) m.set(a, new Set()); m.get(a).add(b); };
  if (D) for (const [a, b, s] of D.liens) { ajoute(chasse, a, b); ajoute(craint, b, a); source.set(a + "|" + b, s); }
  return indexQmqMemo = { chasse, craint, source, proches: new Set(D ? D.proches : []), profils: (D && D.profils) || {} };
}
const nomQmq = x => (x && x.nom_courant) || x;
function chasseQmq(a, b) { const s = indexQmq().chasse.get(nomQmq(a)); return !!s && s.has(nomQmq(b)); }
function reliesQmq(a, b) { return chasseQmq(a, b) || chasseQmq(b, a); }
function partenairesQmq(e) { const I = indexQmq(), n = nomQmq(e); return [...new Set([...(I.chasse.get(n) || []), ...(I.craint.get(n) || [])])]; }
function aDesLiensQmq(e) { return partenairesQmq(e).length > 0; }
// LA RÈGLE DES MAUVAISES RÉPONSES (la même que gen_enquetes.py, ne_peut_pas) : D ne peut pas manger P, selon les fiches.
//   Jamais si une fiche nomme l'une chez l'autre (même par un nom trop large), ni si la fiche de P range D parmi ses chasseurs
//   (Rapaces, Mammifères carnivores…), ni si la fiche de D ne dit pas (sûrement) ce qu'elle mange. Sinon : D ne mange aucun animal ;
//   ou P est un vertébré et D n'en mange aucun ; ou P pèse 30 fois plus que D et D ne mange ni charognes, ni sang, ni débris.
function nePeutPasMangerQmq(D, P) {
  const I = indexQmq(), a = nomQmq(D), b = nomQmq(P);
  if (a === b || I.proches.has(a + "|" + b) || I.proches.has(b + "|" + a) || reliesQmq(a, b)) return false;
  const d = I.profils[a], q = I.profils[b];
  if (!d || !q || d.a === undefined) return false;
  if ((q.pg || []).some(g => (d.cat || []).includes(g))) return false;
  if (!d.a) return true;
  if (q.vt && !d.v) return true;
  return !!(d.p && q.p && q.p >= QMQ_DISTANCE * d.p && !d.c);
}
// Aucun mot du nom (4 lettres et plus) dans une réponse
const motsQmq = s => new Set(String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").match(/[a-zœ]{4,}/g) || []);
function motCommunQmq(a, b) { const m = motsQmq(nomQmq(a)); return [...motsQmq(nomQmq(b))].some(x => m.has(x)); }

// Le thème, vu par le moteur des enquêtes (46) : pas de façons ; sa case est « liens »
let themeQmqMemo = null;
function themeQmq() {
  if (themeQmqMemo) return themeQmqMemo;
  const D = donneesQmq();
  if (!D || !D.theme) return null;
  const T = D.theme;
  return themeQmqMemo = { qmq: true, titre: T.titre, enquete: T.enquete, court: T.court, accroche: T.accroche, apprend: T.apprend, champ: "liens", case: "liens",
    case_nom: T.case_nom, question_facon: "", question_tri: T.relier_titre, porte_fin: T.porte_fin, mois: T.mois || [], commun: { general: T.commun_general },
    facons: [], valeurs: {}, groupes: [], hors: [], vedette: [], textes: T };
}

// ---- LA CASE « Ses liens » sur les pages (4A) ----
function liensTrouvesQmq() { suivi.liens = suivi.liens || {}; return suivi.liens; }
function lienTrouveQmq(a, b) { return !!(suivi.liens || {})[nomQmq(a) + "|" + nomQmq(b)]; }
function chasseParQmq(e) { return e && e.genre_nom === "féminin" ? "Chassée par" : "Chassé par"; }
// Le texte de la case (seulement les liens trouvés) : « Chasse : Campagnol des champs · Chassé par : Renard roux »
function texteLiensPage(e) {
  const n = nomQmq(e), l = Object.keys(suivi.liens || {}).map(k => k.split("|"));
  const chasse = l.filter(([a]) => a === n).map(([, b]) => b), par = l.filter(([, b]) => b === n).map(([a]) => a);
  const r = [chasse.length ? `Chasse : ${chasse.join(", ")}` : "", par.length ? `${chasseParQmq(e)} : ${par.join(", ")}` : ""].filter(Boolean);
  return echapper(r.join(" · ") || "—");
}
// Noter un lien trouvé juste : sur les pages des deux espèces (la case compte une fois, dès le premier lien). Rend vrai s'il est neuf.
function noterLienQmq(S, a, b) {
  const k = a.nom_courant + "|" + b.nom_courant;
  S.liensTrouves = S.liensTrouves || new Set();
  S.liensTrouves.add(k);
  if (S.sansEcrire) { const neuf = !(S.liensNotes = S.liensNotes || new Set()).has(k); S.liensNotes.add(k); for (const e of [a, b]) ecrireEnq(S, e, "liens"); return neuf; }
  const L = liensTrouvesQmq(), neuf = !L[k];
  if (neuf) L[k] = 1;
  for (const e of [a, b]) ecrireEnq(S, e, "liens");
  if (neuf) sauvegarder();
  return neuf;
}

// ---- LES SIX ESPÈCES ----
// Du carnet, de ce territoire, avec une photo, et reliées à au moins une autre espèce possible
function candidatsQmq(t) {
  const tous = especesDe(t).filter(e => estIdentifiee(e) && estReconnue(e) && jouableEnJeu(e) && aDesLiensQmq(e));
  return tous.filter(e => tous.some(o => o !== e && reliesQmq(e, o)));
}
function liensInterieursQmq(l) { const r = []; for (const a of l) for (const b of l) if (a !== b && chasseQmq(a, b)) r.push([a, b]); return r; }
// Un groupe de six (quatre au moins) : on part de la première espèce (la vedette, la sortie, puis les moins revues) et on ajoute
//   chaque fois la mieux placée qui est reliée à une espèce déjà prise. graine > 0 : un peu de hasard (d'autres groupes possibles).
function groupeQmq(t, o = {}, graine = 0) {
  const su = (suivi.enquetes || {})[QMQ_THEME + "|" + t] || {}, revues = su.revues || {};
  const x = o.x || (su.ouverte && typeof expeditionParId === "function" ? expeditionParId(su.ouverte) : null);
  const deSortie = new Set(x && x.liste ? x.liste.map(e => e.nom_courant) : []);
  const rang = e => (o.vedette === e.nom_courant ? -2000 : deSortie.has(e.nom_courant) ? -1000 : 0) + (revues[e.nom_courant] || 0) + (graine ? Math.random() * 1.5 : 0);
  const exclus = o.exclus || new Set();
  const tous = melanger(candidatsQmq(t).filter(e => !exclus.has(e.nom_courant))).map(e => ({ e, r: rang(e) })).sort((a, b) => a.r - b.r).map(z => z.e);
  if (tous.length < ENQ_MINIMUM) return null;
  const voisins = e => tous.filter(z => z !== e && reliesQmq(e, z)).length;
  // les départs possibles : la vedette seule, sinon dans l'ordre (sortie, moins revues), une espèce isolée passant après
  const departs = o.vedette ? tous.filter(e => e.nom_courant === o.vedette) : tous.slice().sort((a, b) => (!voisins(a)) - (!voisins(b)));
  for (let d = graine ? graine % Math.min(3, departs.length) : 0; d < departs.length; d++) {
    const pris = [departs[d]];
    while (pris.length < ENQ_ESPECES) {
      const bord = tous.filter(e => !pris.includes(e) && pris.some(m => reliesQmq(m, e)));
      if (!bord.length) break;
      pris.push(bord[graine ? Math.floor(Math.random() * Math.min(2, bord.length)) : 0]);
    }
    if (pris.length >= ENQ_MINIMUM && liensInterieursQmq(pris).length >= 3) return pris;
  }
  return null;
}

// ---- LES QUESTIONS « Qui chasse… ? » et « Que chasse… ? » ----
// Les réponses possibles parmi les espèces déjà vues : { bonnes: [...], pieges: [...] } (ou null s'il n'y a pas une bonne et deux pièges)
function choixQmq(S, forme, e, vues) {
  const autres = vues.filter(o => o !== e && !motCommunQmq(e, o));
  const bonnes = autres.filter(o => forme === "chasse" ? chasseQmq(o, e) : chasseQmq(e, o));
  const ne = o => !bonnes.includes(o) && (forme === "chasse" ? nePeutPasMangerQmq(o, e) : nePeutPasMangerQmq(e, o));
  let pieges = autres.filter(ne);
  // s'il manque des pièges parmi les six, d'autres espèces du carnet (photos déjà vues par le joueur)
  if (pieges.length < 2) pieges = pieges.concat((S.reserve || []).filter(o => o !== e && !motCommunQmq(e, o) && ne(o)).slice(0, 2 - pieges.length));
  return bonnes.length && pieges.length >= 2 ? { bonnes, pieges } : null;
}
function formesQmq(S, e, vues, avecReco) {
  const f = [];
  if (choixQmq(S, "chasse", e, vues)) f.push("chasse");
  if (choixQmq(S, "proie", e, vues)) f.push("proie");
  if (avecReco) f.push("reco");
  return f;
}
// Une question prête : la bonne (une espèce reliée) et deux pièges qui ne peuvent pas, mêlés
function questionQmq(S, it, s) {
  const vues = S.especes.filter(z => S.vuA.has(z.nom_courant)), c = choixQmq(S, it.forme, it.e, vues);
  if (!c) return null;
  const bonne = auHasard(c.bonnes);
  s.autre = bonne;
  s.noms = melanger([bonne, ...melanger(c.pieges).slice(0, 2)]);
  s.options = s.noms.map(o => ({ v: o.nom_courant, bon: o === bonne }));
  return s;
}

// ---- COMPOSER L'ENQUÊTE ----
function infoQmq(S, e) {
  const T = S.th.textes, autres = S.especes.filter(o => o !== e);
  const chasse = autres.filter(o => chasseQmq(e, o)), craint = autres.filter(o => chasseQmq(o, e));
  const retenir = [chasse.length ? "chasse " + listeEt(chasse.map(leNom)) : "", craint.length ? "craint " + listeEt(craint.map(leNom)) : ""].filter(Boolean).join(" ; ");
  const mien = motsQmq(e.nom_courant);
  const indices = [...chasse.map(o => T.indice_chasse.replace("{nom}", o.nom_courant)), ...craint.map(o => T.indice_craint.replace("{nom}", o.nom_courant))]
    .filter(x => ![...motsQmq(x)].some(m => mien.has(m)));
  const chasseTxt = ["technique_chasse", "chasse_principale"].map(c => confirme(e, c) ? String(e[c]) : "").find(Boolean) || "";
  const proiesTxt = confirme(e, "type_proie_detaille") ? String(e.type_proie_detaille) : "";
  return { facon: QMQ_THEME, f: { cle: QMQ_THEME, nom: S.th.titre, verbe: "", court: "", qui: "", indice: "", retenir }, retenir, indices, etonnant: "", mystere: "",
    complement: "", groupe: null, chasse, craint, chasseTxt, proiesTxt };
}
// Un ordre des fiches et une forme par question (sans deux formes de suite) ; null si ce groupe ne le permet pas
function planQmq(S, ordre) {
  const N = ordre.length, ecrans = planEcransEnq(ordre), vu = new Map(), cases = [];
  ecrans.forEach((s, k) => { if (s.type === "fiche") vu.set(s.e, k + 1); else cases.push({ e: s.e, n: k + 1, s }); });
  // les duels : de préférence le poids d'un chasseur contre celui de sa proie
  const duels = melanger(duelsPossiblesEnquete(ordre)).sort((a, b) => (reliesQmq(b.deux[0], b.deux[1]) && b.champ === "poids_max_kg") - (reliesQmq(a.deux[0], a.deux[1]) && a.champ === "poids_max_kg"));
  let milieu = null, caseMilieu = -1, final = null;
  for (const d of duels) {
    const k = cases.findIndex(c => c.e === d.e);
    if (k < 0 || k === N - 1 || !d.deux.every(z => cases[k].n - vu.get(z) >= ENQ_ESPACE)) continue;
    const f = duels.find(z => z !== d && z.champ !== d.champ && !z.deux.every(y => d.deux.includes(y)));
    if (f) { milieu = d; caseMilieu = k; final = f; break; }
  }
  if (!final) final = duels[0] || null;
  const FORMES = cases.map((c, k) => { const vues = ordre.filter(z => vu.get(z) < c.n);
    const f = formesQmq(S, c.e, vues, photosEnquete(c.e, S.t).length >= 2);
    if (k === caseMilieu) f.push("duel");
    return melanger(f); });
  if (FORMES.some(f => !f.length)) return null;
  // une erreur doit pouvoir revenir sous une autre forme : la forme choisie ne doit pas être la seule possible pour cette espèce
  const RETOUR = cases.map(c => formesQmq(S, c.e, ordre, true));
  const VALEUR = { chasse: [3, 3, 2, 1, .5, .5], proie: [3, 3, 2, 1, .5, .5], reco: [1.5], duel: [2.5] };
  let meilleur = null;
  const chercher = (k, pris, score, compte) => {
    if (k === N) {
      // une seule erreur peut revenir juste après la dernière question : il lui faut une forme différente de celle-ci
      //   (la même forme que sa question n'est permise qu'en dernier recours, et jamais pour « Qui est-ce ? »)
      const der = pris[N - 1], cq = z => z === "chasse" || z === "proie";
      if (cases.some((c, j) => !RETOUR[j].some(z => (z !== der || (cq(z) && pris[N - 2] !== z)) && (z !== pris[j] || cq(z))))) return;
      if (!meilleur || score > meilleur.score) meilleur = { score, pris: pris.slice() }; return; }
    for (const f of FORMES[k]) {
      // R408 (choix d'Aubin du 09/12 au soir) : dans cette enquête, deux « Qui chasse… ? » (ou « Que chasse… ? ») de suite sont permis,
      //   jamais trois ; les autres formes jamais deux fois de suite. L'alternance reste préférée (petite pénalité).
      const double = k > 0 && pris[k - 1] === f;
      if (double && (!(f === "chasse" || f === "proie") || (k > 1 && pris[k - 2] === f))) continue;
      const deja = compte[f] || 0;
      if ((f === "reco" || f === "duel") && deja) continue;
      if (!RETOUR[k].some(z => z !== f)) continue;
      compte[f] = deja + 1; pris.push(f);
      chercher(k + 1, pris, score + VALEUR[f][Math.min(deja, VALEUR[f].length - 1)] - (double ? .6 : 0) + Math.random() * .2, compte);
      pris.pop(); compte[f] = deja;
    }
  };
  chercher(0, [], 0, {});
  if (!meilleur) return null;
  cases.forEach((c, k) => { c.s.forme = meilleur.pris[k]; });
  if (!meilleur.pris.includes("duel")) milieu = null;
  return { ecrans, milieu, final, score: meilleur.score, questions: meilleur.pris.filter(f => f === "chasse" || f === "proie").length };
}
// Contrôle rapide d'un groupe (toutes les fiches supposées vues) : null si une question par espèce semble possible sans deux formes
//   de suite (« Qui est-ce ? » et le duel une fois chacun au plus) ; sinon la liste des espèces à écarter (vide : rien à faire).
function faisableQmq(S, especes, vedette) {
  const N = especes.length, demi = Math.ceil(2 * N / 3), C = { aucune: [], chasse: [], proie: [] };
  let deux = 0;
  for (const e of especes) {
    const f = formesQmq(S, e, especes, false);
    if (!f.length) C.aucune.push(e); else if (f.length === 2) deux++; else C[f[0]].push(e);
  }
  const libres = 1;   // une seule espèce sans question « chasse » ou « proie » (« Qui est-ce ? » ou le duel ; il lui faut encore une forme pour revenir)
  const trop = [];
  if (C.aucune.length > libres) trop.push(...C.aucune.slice(libres));
  for (const f of ["chasse", "proie"]) if (C[f].length > demi) trop.push(...C[f].slice(demi));
  if (C.aucune.length + Math.max(0, C.chasse.length - demi) + Math.max(0, C.proie.length - demi) === 0 && N - C.aucune.length >= 2) return null;
  if (!trop.length && C.aucune.length <= libres) return null;
  // on écarte d'abord les espèces sans question, puis celles qui n'ont que la forme en trop ; jamais la vedette
  return [...new Set(trop.filter(e => e.nom_courant !== vedette).map(e => e.nom_courant))].slice(0, 1);
}
// La composition a une part de hasard : celle trouvée en vérifiant que l'enquête est possible (bouton, porte) est gardée, et le
//   lancement la reprend telle quelle tant que le carnet, la vedette et le suivi de l'enquête n'ont pas changé.
let qmqGardee = null;
function cleQmq(t, o = {}) {
  const su = (suivi.enquetes || {})[QMQ_THEME + "|" + t] || {};
  return [t, o.vedette || "", su.finies || 0, su.ouverte || "", JSON.stringify(su.revues || {}), especesDe(t).filter(e => estIdentifiee(e) && estReconnue(e)).map(e => e.nom_courant).join(",")].join("|");
}
function especesQmqPossibles(t, o = {}) {
  const cle = cleQmq(t, o);
  if (qmqGardee && qmqGardee.cle === cle) return qmqGardee.S.especes;
  const S = composerQmq(t, o);
  qmqGardee = S ? { cle, S } : null;
  return S ? S.especes : null;
}
function composerQmq(t, o = {}) {
  const th = themeQmq();
  if (!th) return null;
  if (qmqGardee && !o.sansEcrire) { const g = qmqGardee; qmqGardee = null;
    if (g.cle === cleQmq(t, o)) { Object.assign(g.S, { x: o.x || null, depuis: o.depuis || "carnet", sansEcrire: false }); return g.S; } }
  let retenu = null;
  // Chaque graine donne un groupe. Un contrôle rapide d'abord (faisableQmq) : s'il ne peut pas y avoir une question par espèce
  //   sans deux formes de suite, on écarte l'espèce qui gêne et on refait le groupe (4 fois au plus). Puis on cherche un ordre.
  for (let graine = 0; graine < 10 && !(retenu && retenu.S.especes.length === ENQ_ESPECES); graine++) {
    const exclus = new Set();
    for (let k = 0; k < 5; k++) {
      const especes = groupeQmq(t, Object.assign({}, o, { exclus }), graine);
      if (!especes || (retenu && especes.length <= retenu.S.especes.length)) break;
      const reserve = melanger(especesDe(t).filter(e => !especes.includes(e) && estIdentifiee(e) && estReconnue(e) && jouableEnJeu(e)));
      const S = { theme: QMQ_THEME, th, t, especes, qmq: true, x: o.x || null, depuis: o.depuis || "carnet", sansEcrire: !!o.sansEcrire,
        n: 0, i: 0, etape: null, faites: [], vuA: new Map(), etat: new Map(), derniereForme: "", demande: new Map(),
        retours: [], file: null, rates: new Set(), apres: new Set(), ecrites: [], annonceFaite: false, duelFinFait: false, triFait: false, qsjFait: false,
        choisi: null, fin: false, entree: true, relache: false, liensTrouves: new Set(), reserve };
      const gene = faisableQmq(S, especes, o.vedette);
      if (gene) { if (!gene.length) break; gene.forEach(n => exclus.add(n)); continue; }
      let plan = null;
      for (let essai = 0; essai < 40; essai++) {
        const ordre = essai ? melanger(especes.slice()) : especes.slice();
        S.especes = ordre;
        S.info = new Map(ordre.map(e => [e, infoQmq(S, e)]));
        const p = planQmq(S, ordre);
        if (p && (!plan || p.score > plan.p.score)) plan = { p, ordre };
        if (plan && plan.p.questions >= Math.min(4, ordre.length - 2)) break;
      }
      if (!plan) break;
      S.especes = plan.ordre;
      S.info = new Map(plan.ordre.map(e => [e, infoQmq(S, e)]));
      retenu = { S, plan: plan.p };
      break;
    }
  }
  if (!retenu) return null;
  const S = retenu.S, P = retenu.plan;
  for (const e of S.especes) { const I = S.info.get(e); if (typeof insoliteEtonnant === "function") { try { const f = insoliteEtonnant(e); if (f && f.fait) I.etonnant = f.fait; } catch (err) { /* rien */ } } }
  S.facons = []; S.faconsQ = [];
  S.duelMilieu = P.milieu; S.duelFin = P.final;
  S.plan = P.ecrans.map(s => s.type === "fiche" ? s : s.forme === "duel" ? Object.assign({ type: "question" }, P.milieu) : { type: "question", forme: s.forme, e: s.e });
  S.chiffres = new Map(S.especes.map(e => [e, []]));
  for (const d of [P.milieu, P.final]) if (d) d.deux.forEach((e, k) => { if (!S.chiffres.get(e).some(c => c.champ === d.champ)) S.chiffres.get(e).push({ champ: d.champ, nom: d.nom, texte: d.textes[k] }); });
  const reco = (S.plan.find(p => p.type === "question" && p.forme === "reco") || {}).e;
  const riches = S.especes.filter(e => indicesQsjEnq(S, e).length >= 2);
  const avec = riches.length ? riches : S.especes;
  S.cible = auHasard(avec.filter(e => e !== reco).length ? avec.filter(e => e !== reco) : avec);
  S.ordreReseau = ordreReseauQmq(S.especes, liensInterieursQmq(S.especes));
  return S;
}
// Les retours (regroupés avant la fin) : une autre forme que celle manquée ; « Qui est-ce ? » toujours possible
//   S.retourMeme (en dernier recours, quand aucun ordre ne permet d'éviter deux formes de suite) : la même forme peut revenir,
//   avec d'autres photos (« Qui chasse… ? » a souvent un autre chasseur ou d'autres pièges).
function formesRetourQmq(S, r) {
  const f = formesQmq(S, r.e, S.especes, true), dem = S.demande.get(r.e.nom_courant) || new Set();
  const autres = melanger(f.filter(z => z !== r.forme)).sort((a, b) => (dem.has(a) - dem.has(b)) || ((a === "reco") - (b === "reco")));
  return S.retourMeme && f.includes(r.forme) && r.forme !== "reco" ? [...autres, r.forme] : autres;
}

// ---- « RELIER » (2A) ----
function relierDebutQmq(S) {
  const tous = liensInterieursQmq(S.especes), cibles = [], vus = new Map();
  // 3 ou 4 liens à retrouver, qui touchent le plus d'espèces possible
  for (const l of melanger(tous.slice())) {
    if (cibles.length >= QMQ_RELIER_MAX) break;
    const neuf = l.filter(e => !vus.has(e)).length;
    if (neuf || tous.length <= QMQ_RELIER_MAX) { cibles.push(l); l.forEach(e => vus.set(e, 1)); }
  }
  for (const l of tous) { if (cibles.length >= Math.min(QMQ_RELIER_MAX, tous.length)) break; if (!cibles.includes(l)) cibles.push(l); }
  return { type: "relier", forme: "relier", pourFinir: true, cibles, but: cibles.length, trouves: [], choisi: null, faux: null, fini: false, erreurs: 0, manquees: [] };
}
// Un toucher sur une photo (nom) ; deux touchers font un couple « chasseur, puis ce qu'il mange »
function relierToucherQmq(S, s, nom) {
  if (s.fini) return;
  s.faux = null;
  const e = S.especes.find(z => z.nom_courant === nom);
  if (!e) return;
  if (!s.choisi) { s.choisi = e; return; }
  if (s.choisi === e) { s.choisi = null; return; }          // toucher deux fois la même photo annule
  const a = s.choisi, b = e;
  s.choisi = null;
  if (chasseQmq(a, b)) {
    if (!s.trouves.some(([x, y]) => x === a && y === b)) { s.trouves.push([a, b]); noterLienQmq(S, a, b); }
    if (s.trouves.length >= s.but) relierFinirQmq(S, s);
  } else {
    s.faux = { a, b, inverse: chasseQmq(b, a) };
    s.erreurs++;
    if (!S.rates.has(a.nom_courant)) { S.rates.add(a.nom_courant); S.apres.delete(a.nom_courant); S.etat.set(a.nom_courant, "err"); }
  }
}
function relierFinirQmq(S, s) {
  s.fini = true; s.choisi = null; S.choisi = 0;
  const manque = s.but - s.trouves.length;
  s.manquees = manque > 0 ? s.cibles.filter(([a, b]) => !s.trouves.some(([x, y]) => x === a && y === b)).slice(0, manque) : [];
}

// ---- LE RÉSEAU (Relier et la fin) ----
// L'ordre des photos autour du cercle : celui où les flèches sont les plus courtes (des voisins se suivent)
function ordreReseauQmq(noeuds, fleches) {
  const n = noeuds.length;
  if (n < 3) return noeuds.slice();
  const pos = k => [Math.cos(2 * Math.PI * k / n), Math.sin(2 * Math.PI * k / n)];
  const P = Array.from({ length: n }, (z, k) => pos(k));
  const cout = ordre => { const r = new Map(ordre.map((e, k) => [e, k])); let c = 0;
    for (const [a, b] of fleches) { if (!r.has(a) || !r.has(b)) continue; const [x1, y1] = P[r.get(a)], [x2, y2] = P[r.get(b)]; c += Math.hypot(x1 - x2, y1 - y2); } return c; };
  let best = noeuds.slice(), bc = cout(best);
  for (let k = 0; k < 400; k++) { const o = melanger(noeuds.slice()), c = cout(o); if (c < bc) { best = o; bc = c; } }
  return best;
}
// Dessin : des photos rondes posées sur un cercle, des flèches du chasseur vers sa proie (vertes au Relier, encre à la fin).
//   noeuds : [{ e, sil }] ; fleches : [{ a, b, classe }] ; o.toucher : photos à toucher (Relier) ; o.choisi, o.faux
function htmlReseauQmq(noeuds, fleches, o = {}) {
  const n = noeuds.length, R = 36, Y = o.silhouettes ? 47 : 46;
  const pos = new Map(noeuds.map((z, k) => { const a = -Math.PI / 2 + 2 * Math.PI * k / n; return [z.e, { x: 50 + R * Math.cos(a), y: Y + (R - 1) * Math.sin(a) }]; }));
  const r = 9.5;
  const traits = fleches.map(f => { const A = pos.get(f.a), B = pos.get(f.b); if (!A || !B) return "";
    const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    // le nom est écrit sous la photo : une flèche qui part vers le bas, ou arrive par le bas, s'arrête avant lui
    const r0 = r + 9 * Math.max(0, uy), r1 = r + 1.5 + 9 * Math.max(0, -uy);
    return `<line class="${f.classe || ""}" x1="${(A.x + ux * r0).toFixed(1)}" y1="${(A.y + uy * r0).toFixed(1)}" x2="${(B.x - ux * r1).toFixed(1)}" y2="${(B.y - uy * r1).toFixed(1)}" marker-end="url(#eq-pointe-${(f.classe || "").includes("ok") ? "ok" : (f.classe || "").includes("sil") ? "sil" : "encre"})"/>`; }).join("");
  const svg = `<svg class="eq-res-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>
      ${["ok", "encre", "sil"].map(c => `<marker id="eq-pointe-${c}" class="eq-pointe-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>`).join("")}
    </defs>${traits}</svg>`;
  const html = noeuds.map(z => { const p = pos.get(z.e), nom = z.e.nom_courant;
    const style = `left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%`;
    if (z.sil) return `<span class="eq-noeud sil" style="${style}" aria-label="Une espèce pas encore dans votre carnet"><span class="eq-n-ph">${caseSilhouette(z.e, "eq-n-silh")}<i aria-hidden="true">?</i></span><small>?</small></span>`;
    const etat = o.choisi === z.e ? " choisi" : o.faux && (o.faux.a === z.e || o.faux.b === z.e) ? " faux" : "";
    const ph = `<span class="eq-n-ph">${imgMini(photoEsp(z.e), "")}</span><small>${echapper(nom)}</small>`;
    return o.toucher ? `<button type="button" class="eq-noeud${etat}" style="${style}" data-rel="${echapper(nom)}" aria-pressed="${o.choisi === z.e}" aria-label="${echapper(nom)}">${ph}</button>`
      : `<span class="eq-noeud" style="${style}">${ph}</span>`; }).join("");
  return `<div class="eq-reseau${o.silhouettes ? " avec-sil" : ""}">${svg}${html}</div>`;
}
function htmlRelierQmq(S, s) {
  const T = S.th.textes, noeuds = S.ordreReseau.map(e => ({ e }));
  const fleches = [...s.trouves.map(([a, b]) => ({ a, b, classe: "ok" })), ...s.manquees.map(([a, b]) => ({ a, b, classe: "manque" }))];
  const k = s.trouves.length;
  let aide = "";
  if (s.faux) aide = `<p class="so-aide eq-rel-faux">${s.faux.inverse ? `Dans l'autre sens : ${echapper(leNom(s.faux.b))} chasse ${echapper(leNom(s.faux.a))}.` : `${echapper(LeNom(s.faux.a))} ne chasse pas ${echapper(leNom(s.faux.b))}.`}</p>`;
  else if (s.choisi) aide = `<p class="so-aide eq-rel-choisi">${echapper(LeNom(s.choisi))} : touchez ce qu'${estNomMasculin(s.choisi) ? "il" : "elle"} mange (ou touchez-${estNomMasculin(s.choisi) ? "le" : "la"} encore pour annuler).</p>`;
  const fb = s.fini ? `<div class="so-fb ${k >= s.but ? "ok" : "non"}"><p><b>${k} lien${k > 1 ? "s" : ""} sur ${s.but} retrouvé${k > 1 ? "s" : ""}.</b>${s.manquees.length ? " Les liens manquants sont en pointillés." : ""}</p>${k ? caseEnq(caseCourteEnq(S), `${k} lien${k > 1 ? "s" : ""}`) : ""}</div>` : "";
  return `<div class="so-carte so-q eq-q-relier"><div class="so-corps"><small class="so-etiq">${echapper(etiquetteEnq(S, s))}</small>
      <h1 class="so-question">${echapper(T.relier_titre)}</h1>${s.fini ? "" : `<p class="eq-consigne">${echapper(T.relier_consigne)}</p>`}
      ${htmlReseauQmq(noeuds, fleches, { toucher: !s.fini, choisi: s.choisi, faux: s.faux })}
      <p class="eq-rel-compte" aria-live="polite"><b>${k} lien${k > 1 ? "s" : ""} sur ${s.but}</b></p>${s.fini ? "" : aide}${fb}</div></div>`;
}

// ---- LA FICHE ----
function rangLienQmq(lib, liste, cle) {
  return `<div class="eq-lien-rang"><span class="eq-lien-lib">${pictoEnq(cle)}${echapper(lib)}</span><span class="eq-pastilles">${liste.map(o =>
    `<span class="eq-pastille">${imgMini(photoEsp(o), "")}<b>${echapper(o.nom_courant)}</b></span>`).join("")}</span></div>`;
}
function htmlFicheQmq(S, s) {
  const e = s.e, I = S.info.get(e), T = S.th.textes, ph = photosEnquete(e, S.t)[0] || photoEsp(e), chiffres = S.chiffres.get(e) || [];
  return `<div class="so-carte"><div class="so-photo">${imgEntiere(ph, e.nom_courant)}</div><div class="so-corps">
      <small class="so-etiq">Dans votre carnet · à découvrir</small>
      <h1 class="so-nom">${echapper(e.nom_courant)}</h1><p class="so-latin">${echapper(e.nom_scientifique || "")}</p>
      <div class="so-cle eq-cle eq-cle-liens"><small>À retenir · ${echapper(S.th.court)}</small>
        ${I.chasse.length ? rangLienQmq(gabaritEnq(T.fiche_chasse, e), I.chasse, "chasse") : ""}${I.craint.length ? rangLienQmq(gabaritEnq(T.fiche_craint, e), I.craint, "craint") : ""}</div>
      <ul class="so-lignes">
        ${I.chasseTxt ? `<li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.chasse}</span><span><b>Sa chasse</b>${echapper(majuscule(I.chasseTxt))}</span></li>` : ""}
        ${I.proiesTxt ? `<li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.liens}</span><span><b>Ses proies</b>${echapper(majuscule(I.proiesTxt))}</span></li>` : ""}
        ${chiffres.map(c => `<li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.chiffre}</span><span><b>${echapper(c.nom)}</b>Jusqu'à ${echapper(c.texte)}</span></li>`).join("")}
        ${I.etonnant ? `<li><span class="so-ico" aria-hidden="true">${ICONE_SO.etonnant}</span><span><b>Étonnant</b>${echapper(I.etonnant)}</span></li>` : ""}
      </ul>
    </div></div>`;
}

// ---- LA FIN ----
// 3B : les chasseurs et les proies des six qui ne sont pas encore au carnet (de ce territoire) ; jamais posés en question
function manquantesQmq(S) {
  const r = new Map(), ici = new Set(especesDe(S.t).map(e => e.nom_courant));
  for (const e of S.especes) for (const n of partenairesQmq(e)) {
    const o = especeParNom(n);
    if (!o || r.has(n) || !ici.has(n) || estIdentifiee(o) || !jouableEnJeu(o)) continue;
    const chasseur = chasseQmq(o, e), nuit = /nuit/i.test(String(o.activite || "")) && !/jour/i.test(String(o.activite || ""));
    const mystere = `${ENQ_GROUPES_MOTS[o.onglet] || "Un animal"}${nuit ? " de nuit" : ""} ${chasseur ? "qui chasse" : "que chasse"} votre ${e.nom_courant}`;
    if ([...motsQmq(mystere)].some(m => motsQmq(n).has(m))) continue;
    r.set(n, { o, e, chasseur, mystere });
  }
  return r;
}
function silhouettesQmq(S) {
  const m = S.manque || new Map(), l = [];
  if (S.renvoi && m.has(S.renvoi.e.nom_courant)) l.push(m.get(S.renvoi.e.nom_courant));
  for (const z of melanger([...m.values()])) { if (l.length >= QMQ_SILHOUETTES) break; if (!l.includes(z) && !l.some(y => y.e === z.e)) l.push(z); }
  for (const z of [...m.values()]) { if (l.length >= QMQ_SILHOUETTES) break; if (!l.includes(z)) l.push(z); }
  return l;
}
function htmlFinQmq(S) {
  const th = S.th, T = th.textes, N = S.especes.length, p = S.premier.length;
  const sil = silhouettesQmq(S);
  const noeuds = [...S.ordreReseau.map(e => ({ e })), ...sil.map(z => ({ e: z.o, sil: true }))];
  const fleches = [...liensInterieursQmq(S.especes).map(([a, b]) => ({ a, b, classe: "encre" })), ...sil.map(z => z.chasseur ? { a: z.o, b: z.e, classe: "sil" } : { a: z.e, b: z.o, classe: "sil" })];
  const ordre = sil.length ? ordreReseauQmq(noeuds.map(z => z.e), fleches.map(f => [f.a, f.b])).map(e => noeuds.find(z => z.e === e)) : noeuds;
  const lignes = S.especes.map(e => { const I = S.info.get(e), n = e.nom_courant, masc = estNomMasculin(e);
    const comment = !S.rates.has(n) ? "du premier coup" : S.apres.has(n) ? `${masc ? "retrouvé" : "retrouvée"} après une erreur` : `${masc ? "revu" : "revue"} dans l'enquête`;
    return `<li>${rondEnq(e, "petit")}<span><b>${echapper(n)}</b><small>${pictoEnq(QMQ_THEME)}${echapper(majuscule(I.retenir))} · ${comment}</small></span></li>`; }).join("");
  const k = S.liensTrouves.size;
  return `<main class="so-main"><div class="so-carte so-fin eq-fin eq-fin-liens"><div class="so-corps">
      <small class="so-etiq">Enquête terminée</small><h1 class="so-nom">${echapper(th.titre)}</h1>
      <div class="so-ronds">${S.especes.map(e => rondEnq(e, S.rates.has(e.nom_courant) ? "apres" : "")).join("")}</div>
      <div class="so-chiffres"><span><b>${p} sur ${N}</b> du premier coup</span></div>
      <h2 class="so-h">${echapper(T.fin_reseau)}</h2>
      ${htmlReseauQmq(ordre, fleches, { silhouettes: sil.length > 0 })}
      <p class="eq-res-leg"><span class="eq-leg-fl" aria-hidden="true"></span>chasse${sil.length ? ` · ${echapper(T.fin_manque)}` : ""}</p>
      ${k ? `<p class="so-sous eq-plus">${caseEnq(caseCourteEnq(S), `${k} lien${k > 1 ? "s" : ""}`)}</p>` : ""}
      ${gainsFinEnq(S)}
      ${htmlRenvoiEnq(S)}
      <details class="so-detail" id="so-detail"><summary>Voir le détail</summary>
        <h2 class="so-h">Ce qu'elles ont en commun</h2><p class="eq-commun">${echapper(th.commun.general)}</p>
        <h2 class="so-h">Dans votre carnet · ${echapper(caseCourteEnq(S))}</h2><ul class="so-histoire eq-ecrit">${lignes}</ul></details>
    </div></div></main><footer class="so-pied">${boutonsFinEnq(S)}</footer>`;
}

// ---- LES PORTES ----
// Fin de sortie : la vedette, une espèce de la sortie reliée à une autre de votre carnet (de préférence de la même sortie)
function porteQmq(x) {
  const t = x.territoire, cands = candidatsQmq(t), deSortie = new Set(x.liste.map(e => e.nom_courant));
  const avec = x.liste.filter(e => cands.includes(e));
  if (!avec.length) return null;
  const score = e => cands.filter(o => o !== e && reliesQmq(e, o) && deSortie.has(o.nom_courant)).length;
  for (const vedette of melanger(avec).sort((a, b) => score(b) - score(a)).slice(0, 3)) {
    if (!enquetePossible(QMQ_THEME, t, { x, vedette: vedette.nom_courant })) continue;
    const autres = cands.filter(o => o !== vedette && reliesQmq(vedette, o)).sort((a, b) => deSortie.has(b.nom_courant) - deSortie.has(a.nom_courant));
    return { vedette, autre: autres[0] };
  }
  return null;
}
function faitPorteQmq(p) {
  const v = p.vedette, a = p.autre;
  if (!a) return LeNom(v) + ".";
  return chasseQmq(v, a) ? `${LeNom(v)} chasse ${leNom(a)}.` : `${LeNom(v)} craint ${leNom(a)}.`;
}
// Pour l'essai : des espèces du territoire reliées à celles du carnet y entrent jusqu'à ce que l'enquête soit possible
function carnetPourQmqDeTest(t) {
  if (enquetePossible(QMQ_THEME, t)) return 0;
  const carnet = new Set(especesDe(t).filter(e => estIdentifiee(e)).map(e => e.nom_courant));
  const reste = melanger(especesDe(t).filter(e => jouableEnJeu(e) && !estReconnue(e) && aDesLiensQmq(e)))
    .sort((a, b) => partenairesQmq(b).filter(n => carnet.has(n)).length - partenairesQmq(a).filter(n => carnet.has(n)).length);
  let n = 0;
  for (const e of reste) {
    if (!estIdentifiee(e)) acquerir(e, IDENTIFICATION);
    n++;
    if ((n >= 2 && enquetePossible(QMQ_THEME, t)) || n >= 250) break;
  }
  sauvegarder();
  return n;
}
function enqueteQuiMangeQui() { return enqueteDeTest(QMQ_THEME); }   // console (F12), après allerASalers(6)
