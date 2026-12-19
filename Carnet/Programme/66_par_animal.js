// ==================================================================
// 66. LA SORTIE, UN ANIMAL À LA FOIS ; « QUI EST QUI ? » À LA FIN (étape R471, 18/12/2026 ; Notion 68.05 et 68.06)
//   68.05, proposition d'Aubin (18/12, 14 h 20) : « avoir 2-3 pages sur un animal dont la fiche, puis passer à la suivante à
//   chaque fois, faire comme ça, puis le récap en fin d'expédition. » Critère : « on reste avec un animal le temps de le
//   connaître, puis on passe au suivant ; à la fin, on les revoit tous ensemble. » (avant : dix questions mêlées ; Aubin : « on
//   passe d'une espèce à l'autre très rapidement… on a du mal à suivre »)
//   • La sortie avance animal par animal, un bloc chacun, sans question mêlée d'un bloc à l'autre. Les animaux nouveaux dans
//     l'ordre de la sortie ; ceux déjà au carnet glissés entre eux (pas tous au début ni tous à la fin).
//   • Un animal nouveau = 3 pages : (1) la découverte (« Vous la connaissez ? » ou le pari, à tour de rôle, R460) ; (2) sa fiche
//     courte ; (3) une question sur lui : un fait étonnant de préférence (« Lequel… ? » avec lui parmi les réponses, vrai ou faux,
//     « Et si… ? », la scène, l'intrus, « Leur vie »), sinon une question pour le reconnaître sur une autre photo.
//   • Un animal déjà au carnet = 2 pages : (1) le reconnaître (photo, « Où est… ? », silhouette, cri s'il a été écouté, repère ;
//     « Le reconnaissez-vous ici ? » s'il vient d'un autre territoire, R436) ; (2) un fait sur lui. Raté en (1) : sa fiche
//     courte s'intercale (« Revoyons-le »).
//   • Un seul « Qui suis-je ? » par sortie (R452, pari compris), de préférence en page 2 d'un animal déjà au carnet ; une forme
//     rare ou une question « Leur vie » au plus, en page de question d'un animal (sa place change d'une sortie à l'autre).
//   • Variété (68.05, après le gros test : « on arrêterait vers la 6e sortie ») : la forme de la question change d'un animal à
//     l'autre ; la découverte alterne (R460) ; la halte calme (R461) vient après le 3e ou le 4e animal (la moitié, arrondie d'un
//     côté ou de l'autre, jamais au milieu d'un bloc) ; deux sorties de suite d'un même lieu n'ont jamais la même suite de formes.
//   • La règle « 10 questions » est retirée de la sortie ; le score et ses points restent. Une erreur est expliquée et ne revient
//     pas dans le bloc (« Qui est qui ? » la refait voir). Les sorties rejouées suivent la même règle.
//   68.06 (choix « 5A ») : « Qui est qui ? » en dernière page de chaque sortie : les photos de ses animaux (ceux qui ont une
//     photo, 3 au moins) et leurs noms ; on touche une photo puis son nom, ou l'inverse. Un bon couple se fixe (le nom sous la
//     photo, en vert) ; un mauvais clignote doucement en ocre et se défait, sans rouge ni son d'erreur. Fin : « N sur M du premier
//     coup ». 2 points au plus (comme une forme rare). La grille ne bouge pas quand un nom est placé (la place du nom est gardée,
//     le bouton du nom reste où il est). Ni dans la finale, ni dans le défi, ni au site. Le bouton « De mémoire » de la fin reste.
//   Retour en arrière : RYTHME_PAR_ANIMAL = false (la sortie mêlée d'avant) ; QUI_EST_QUI_FIN = false (sans « Qui est qui ? »).
// ==================================================================
let RYTHME_PAR_ANIMAL = true, QUI_EST_QUI_FIN = true;
// R481 (19/12/2026, Notion 70.09, choix « 1A ») : après une découverte, la page suivante fait encore réfléchir. Critère : « on ne
//   trouve jamais une réponse juste parce qu'on vient de voir l'animal. » (Aubin : « c'est la dynamique de base. Donc il faut
//   vraiment que ça soit parfait. »)
//   • La question sur un animal nouveau passe après le bloc de l'animal suivant (découverte, fiche, puis l'animal d'après).
//   • Ses mauvaises réponses sont des animaux déjà vus dans la sortie : une « Lequel… ? » seulement si deux de ses mauvaises
//     réponses vérifiées (les pièges du fait) sont déjà passées ; jamais de « Qui suis-je ? » sur un animal nouveau ; sinon un
//     vrai ou faux, ou le reconnaître sur une autre photo (ses réponses sont déjà prises parmi les animaux vus).
//   • Le dernier animal de la sortie, s'il est nouveau, n'a plus d'animal après lui : sa question est un vrai ou faux.
//   • La forme spéciale (rare ou « Leur vie ») n'est jamais sur ce dernier animal ; ailleurs elle suit la même règle (décalée).
//   Retour en arrière : QUESTION_DECALEE = false.
let QUESTION_DECALEE = true;
const PA_QEQ_MIN = 3;
SF_POINTS.qeq = 2; SF_NOMS_FORME.qeq = "Qui est qui ?";

function paEnvelopper(nom, allume, f) {
  const a = window[nom];
  if (typeof a !== "function") return;
  window[nom] = function (...x) { return allume.apply(this, x) ? f.call(this, a, ...x) : a.apply(this, x); };
}
const paActif = S => !!(S && S.sf && S.sf.parAnimal);

// ---- L'ordre des animaux : les nouveaux dans l'ordre de la sortie, ceux du carnet glissés entre eux ----
function paOrdre(neufs, connus) {
  if (!neufs.length) return connus.slice();
  if (!connus.length) return neufs.slice();
  if (neufs.length === 1) { const k = Math.ceil(connus.length / 2); return [...connus.slice(0, k), neufs[0], ...connus.slice(k)]; }
  // les places entre deux nouveaux (jamais avant le premier ni après le dernier tant qu'il y en a), réparties au plus juste
  const trous = neufs.length - 1, par = Array(trous).fill(0);
  for (let j = 0; j < connus.length; j++) par[Math.floor((j + 0.5) * trous / connus.length) % trous]++;
  const o = []; let c = 0;
  neufs.forEach((e, i) => { o.push(e); if (i < trous) for (let k = 0; k < par[i]; k++) o.push(connus[c++]); });
  return o;
}

// ---- Les questions possibles sur un animal ----
function paFaits(e, pris, vus) {
  const l = [];
  for (const f of sfFaitsDe(e.nom_courant)) {
    if (pris.has(f.id)) continue;
    const rang = insoliteTrouve(f.id) ? 2 : 0;
    // R481 : un animal nouveau : ses deux mauvaises réponses parmi les pièges du fait déjà vus dans la sortie
    if (vus) { const pv = sfLequelOk(f) ? sfPieges(f).filter(o => vus.has(o)) : []; if (pv.length >= 2) l.push({ forme: "lequel", e, f, rang, pieges: pv }); }
    else if (sfLequelOk(f)) l.push({ forme: "lequel", e, f, rang });
    if (sfVfOk(f)) l.push({ forme: "vf", e, f, rang, second: f.format === "lequel" });
  }
  return l;
}
function paEtape(c) {
  if (c.forme === "lequel" && c.pieges) return { type: "fait", forme: "lequel", e: c.e, f: c.f, rang: c.rang, vus: true, options: melanger([c.e, ...melanger(c.pieges).slice(0, 2)]) };   // R481
  if (c.forme === "lequel") return { type: "fait", forme: "lequel", e: c.e, f: c.f, rang: c.rang, options: melanger([c.e, ...melanger(sfPieges(c.f)).slice(0, 2)]) };
  if (c.forme === "vf") return { type: "fait", forme: "vf", e: c.e, f: c.f, rang: c.rang, dit: Math.random() < 0.5, options: [true, false] };
  if (c.forme === "qsj") return { type: "fait", forme: "qsj", e: c.e, q: c.q, rang: c.rang, n: 1, options: melanger([c.e, ...c.q.pieges]) };
  if (c.forme === "reco") return { type: "reco", forme: "reco", cible: c.e };
  return c.etape;   // une forme rare (sfEtapeRare) ou « Leur vie » (sfEtapeVie), déjà prête
}
// La découverte (page 1 d'un animal nouveau) : une étape de fait que 62 transforme (« Vous la connaissez ? » ou le pari)
//   (R471, à l'essai : aucun fait n'est réservé ici ; le pari en prend un que la sortie n'a pas prévu ailleurs, ou le « Qui
//   suis-je ? » s'il est libre. Avant, le fait réservé était perdu quand venait « Vous la connaissez ? », et la page 3 de
//   l'animal tombait plus souvent sur une simple question pour le reconnaître.)
function paDecouverte(e) {
  return { type: "fait", forme: "lequel", e, f: null, rang: 0, sansFait: true, options: [e] };
}
// La forme « vue » d'une page de question, pour la variété : lequel, vf, qsj, rare (si, scene, intrus), vie, reco
const paSorte = z => !z ? "" : z.type === "reco" ? "reco" : z.forme === "vie" || z.type === "savoir" ? "vie" : sfEstRare(z.forme) ? "rare" : z.forme;
// La question d'un animal (page 3 d'un nouveau, page 2 d'un connu) ; « avant » : les sortes des questions des blocs d'avant
//   R481 : vus (un Set), les animaux déjà passés dans la sortie quand la question d'un animal nouveau est posée ; vf : le
//     dernier animal, s'il est nouveau (un vrai ou faux, sinon le reconnaître)
//     suivante : la forme déjà connue de la question d'après (le vrai ou faux du dernier animal), à ne pas répéter
function paQuestion(e, neuf, pris, avant, quota, hasard = 1.6, vus = null, vf = false, suivante = "") {
  let c = paFaits(e, pris, vus);
  const q = quota.qsj < SF_QSJ_MAX && !vus && !vf ? sfQsj(e) : null;
  if (q) c.push({ forme: "qsj", e, q, rang: sfQsjTrouve(e.nom_courant) ? 2 : 0 });
  if (vf) c = c.filter(z => z.forme === "vf");
  if (!vf || !c.length) c.push({ forme: "reco", e, rang: 0 });
  const derniere = avant[avant.length - 1] || "", avantDerniere = avant[avant.length - 2] || "";
  const note = z => {
    const sorte = z.forme;
    // un animal du carnet vient d'être reconnu en page 1 : sa page 2 est un fait tant qu'il en a un (même déjà trouvé)
    let n = { lequel: 2, vf: 2.4, qsj: neuf ? 5 : 0.5, reco: neuf ? 6 : 40 }[sorte] + z.rang * 3 + (z.second ? 0.6 : 0) + Math.random() * hasard;
    if (sorte === derniere) n += 9; else if (sorte === avantDerniere) n += 2;
    if (sorte === suivante) n += 9;   // R481
    return n;
  };
  const z = c.map(x => ({ x, n: note(x) })).sort((a, b) => a.n - b.n)[0].x;
  if (z.f) pris.add(z.f.id);
  if (z.forme === "qsj") quota.qsj++;
  return paEtape(z);
}

// ---- Composer la sortie ----
function composerParAnimal(x) {
  const liste = x.liste.filter(jouableEnJeu);
  const neufs = liste.filter(e => !estIdentifiee(e)), connus = liste.filter(e => estIdentifiee(e));
  const ordre = paOrdre(neufs, connus), memo = sfMemo(x);
  let lieu = [];
  try { lieu = especesLieuSortie(x.territoire, x.chapitre).filter(e => e && jouableEnJeu(e) && estIdentifiee(e) && !x.liste.includes(e)); } catch (err) { lieu = []; }
  let meilleur = null;
  for (let essai = 0; essai < 40; essai++) {
    const pris = new Set(), quota = { qsj: 0 }, plan = [], sortes = [];
    // la forme spéciale (une au plus) : « Leur vie » une sortie sur deux quand elle tient dans les blocs, sinon une forme rare
    let special = null;
    const voulu = typeof sfTourVoulu === "function" ? sfTourVoulu() : "rare";
    const essayerVie = () => {
      if (typeof sfEtapeVie !== "function") return null;
      const lf = sfLieuParFamille(liste, lieu), v = sfEtapeVie(x, liste, lf.meme.length ? lf.meme : lieu, false) || sfEtapeVie(x, liste, lieu, true);
      if (!v || !v.E || !v.E.especes) return null;
      // le premier bloc où toutes ses espèces sont au carnet, sur l'une d'elles
      const vus = new Set(connus.map(e => e.nom_courant)), sp = v.E.especes.map(e => e.nom_courant);
      if (sp.some(n => !liste.some(e => e.nom_courant === n) && !estIdentifiee(especeParNom(n)))) return null;
      for (let k = 0; k < ordre.length; k++) { vus.add(ordre[k].nom_courant); if (k === dernierNeuf) continue; if (k > 0 && sp.includes(ordre[k].nom_courant) && sp.every(n => vus.has(n) || estIdentifiee(especeParNom(n)))) return { k, etape: v }; }
      return null;
    };
    const dernierNeuf = QUESTION_DECALEE && ordre.length > 1 && !estIdentifiee(ordre[ordre.length - 1]) ? ordre.length - 1 : -1;   // R481
    const essayerRare = () => {
      const places = melanger(ordre.map((e, k) => k).filter(k => (k > 0 || ordre.length < 3) && k !== dernierNeuf));
      const cands = places.map(k => ({ k, l: sfRaresDe(ordre[k]) })).filter(z => z.l.length);
      if (!cands.length) return null;
      const autre = cands.filter(z => z.k !== memo.place && z.l.some(r => r.forme !== memo.rare)), z = (autre.length ? autre : cands)[0];
      const l = z.l.filter(r => r.forme !== memo.rare), r = auHasard(l.length ? l : z.l);
      return { k: z.k, etape: Object.assign(sfEtapeRare(Object.assign({}, r, { rang: 0 })), { seconde: true }) };
    };
    special = voulu === "vie" ? (essayerVie() || essayerRare()) : (essayerRare() || essayerVie());
    const vusSortie = new Set();   // R481 : les animaux déjà passés (leur première page posée)
    let reporte = null;   // R481 : l'animal nouveau dont la question attend la fin du bloc suivant
    const question = (e, k, neuf, vus, vf, suivante) => {
      const q = special && special.k === k ? special.etape : paQuestion(e, neuf, pris, sortes, quota, 1.6 + essai * 0.4, vus, vf, suivante);   // (le hasard grandit quand la suite ressemble à la dernière)
      sortes.push(paSorte(q));
      Object.assign(q, { bloc: k, debutBloc: false, pa: neuf ? "neuf" : "connu" });
      if (vus && q !== (special && special.etape)) q.decalee = true;
      plan.push(q);
    };
    ordre.forEach((e, k) => {
      const neuf = !estIdentifiee(e);
      const p1 = neuf ? (DECOUVERTE_DA ? paDecouverte(e) : { type: "fiche", forme: "fiche", e }) : { type: "reco", forme: "reco", cible: e, p1: true };
      Object.assign(p1, { bloc: k, debutBloc: true, pa: neuf ? "neuf" : "connu" }); plan.push(p1);
      if (!neuf || !QUESTION_DECALEE) question(e, k, neuf, null, false);
      vusSortie.add(e);
      if (reporte) { question(reporte.e, reporte.k, true, new Set(vusSortie), false, neuf && QUESTION_DECALEE && k === ordre.length - 1 ? "vf" : ""); reporte = null; }   // après le bloc suivant
      if (neuf && QUESTION_DECALEE) {
        if (k < ordre.length - 1) reporte = { e, k };
        else question(e, k, true, null, true);   // le dernier animal : un vrai ou faux
      }
    });
    // 68.06 : « Qui est qui ? » à la fin
    const avecPhoto = liste.filter(e => photosQuestion(e).length || estRenseigne(e.photo));
    if (QUI_EST_QUI_FIN && avecPhoto.length >= PA_QEQ_MIN) plan.push({ type: "qeq", forme: "qeq", especes: avecPhoto, bloc: ordre.length, debutBloc: true });
    const suite = sortes.join(" ");
    const cout = (suite === memo.suite ? 100 : 0) + sortes.reduce((n, s, i) => n + (i && s === sortes[i - 1] ? 10 : 0), 0);
    if (!meilleur || cout < meilleur.cout) meilleur = { cout, plan, suite, special };
    if (!cout) break;
  }
  const { plan, suite, special } = meilleur;   // (une étape « fiche » prévue au plan, découverte éteinte, entre comme la fiche d'après une réponse)
  memo.suite = suite;
  if (special && special.etape) { if (special.etape.forme === "vie" || special.etape.type === "savoir") memo.place = special.k; else { memo.rare = special.etape.forme; memo.place = special.k; } }
  memo.premiere = plan[0] ? paSorte(plan[0]) : "";
  // la halte calme : après la moitié des animaux, arrondie d'un côté ou de l'autre (pas la même place que la dernière fois)
  const n = ordre.length, bas = Math.max(1, Math.floor(n / 2)), haut = Math.min(n - 1, bas + 1);
  let halte = Math.random() < 0.5 ? bas : haut;
  if (halte === memo.halte && bas !== haut) halte = halte === bas ? haut : bas;
  memo.halte = halte;
  const max = plan.reduce((t, s) => t + (s.type === "reco" ? SF_POINTS.reco : s.type === "fiche" ? 0 : SF_POINTS[s.forme] || 0), 0);
  return { plan, redite: plan.some(s => s.rang === 2), duLieu: false, max, parAnimal: true, halte, animaux: ordre.length, suite };
}
paEnvelopper("composerSortieFaits", () => RYTHME_PAR_ANIMAL, (a, x) => composerParAnimal(x));
paEnvelopper("preparerSortieFaits", () => RYTHME_PAR_ANIMAL, function (a, S) {
  a.call(this, S);
  const F = S.sf, p = F.plan;
  F.parAnimal = true; F.poses.qeq = 0; F.bons.qeq = 0; F.poses.fiche = 0;
  F.halteBloc = sfMemo(S.x).halte;   // (composerSortieFaits l'a choisie ; preparerSortieFaits ne garde que le plan)
});

// ---- Ce qui ne doit plus bouger l'ordre : un bloc reste entier ----
paEnvelopper("sfEquilibrer", S => paActif(S), (a, S, s) => !s.vus && sfSeuleDeSonEtat(s) && (s.forme === "lequel" || s.forme === "scene") ? sfAutrePiege(s) : s);
paEnvelopper("sfPasserDevant", F => !!(F && F.parAnimal), () => {});

// ---- Le reconnaître : une question sur CET animal (page 1 d'un animal du carnet, ou page 3 sans fait) ----
function paReco(S, z) {
  const F = S.sf, e = z.cible;
  let q = null;
  // « Le reconnaissez-vous ici ? » (R436) : un animal du carnet rencontré dans un autre territoire
  if (z.p1 && typeof sfRecoDejaRencontre === "function" && (F.deja || []).some(d => d.e === e)) {
    const d = F.deja, dern = F.dernier, av = F.avantNoms;
    F.deja = d.filter(y => y.e === e); F.dernier = ""; F.avantNoms = null;
    try { q = sfRecoDejaRencontre(S); } finally { F.deja = d; F.dernier = dern; F.avantNoms = av; }
    if (q) sfMontrer(S, e, q.photo);
  }
  if (!q) q = sfQuestionReco(S, e, false) || sfQuestionReco(S, e, true);
  if (!q) { q = composerQuestion(S, e, {}); sfCompleterReco(S, e, q); }
  if (!q.deja && (q.forme === "photo" || q.forme === "laquelle")) {
    const fraiches = sfPhotosFraiches(S, e);
    if (fraiches.length) { const p = auHasard(fraiches); if (q.photos) q.photos[q.options.indexOf(e)] = p; q.photo = p; }
    else q.photoDejaVue = true;
    sfMontrer(S, e, q.photo);
    if (q.photos) q.options.forEach((o, k) => sfMontrer(S, o, q.photos[k]));
  }
  if (q.options.length < 3) sfCompleterReco(S, e, q);
  q.p1 = !!z.p1; q.bloc = z.bloc;
  return sfRecoPosee(S, q, e);
}
paEnvelopper("sfReco", S => paActif(S), function (a, S, attendre) {
  const F = S.sf, z = F.plan[F.i - 1];
  return z && z.cible ? paReco(S, z) : a.call(this, S, attendre);
});
// Raté en page 1 : sa fiche courte s'intercale
paEnvelopper("noterRecoFaits", S => paActif(S), function (a, S, s, juste) {
  a.call(this, S, s, juste);
  if (!juste && s.p1 && !S.sf.attente) S.sf.attente = { type: "fiche", e: s.e, revoir: true };
});
paEnvelopper("htmlFicheFaits", (S, s) => !!(s && s.revoir), (a, S, s) => a.call(this, S, s).replace(">Nouvelle rencontre<", `>Revoyons-${estNomMasculin(s.e) ? "le" : "la"}<`));

// ---- La halte : après le bloc de l'animal F.halteBloc, jamais au milieu d'un bloc ----
paEnvelopper("halteVoulue", S => paActif(S), function (a, S) {
  if (!HALTE_CALME || !S || S.genre !== "sortie" || S.essai || S.halteFaite || S.fin) return false;
  const F = S.sf, z = F.plan[F.i];
  return !F.attente && !!z && z.debutBloc && z.type !== "qeq" && z.bloc === F.halteBloc;
});

// ==================================================================
// 68.06 · « QUI EST QUI ? »
// ==================================================================
function paQeqPreparer(S, s) {
  if (s.prets) return;
  s.prets = true;
  s.especes = melanger(s.especes.slice());
  s.noms = melanger(s.especes.slice());
  s.photos = s.especes.map(e => { const l = sfPhotosFraiches(S, e); return l.length ? l[0] : photoEsp(e); });
  s.place = new Map();   // nom → placé
  s.rates = new Set();
  s.choix = null;        // { quoi: "photo" | "nom", e }
}
// R477 (19/12/2026, Notion 70.05, note 9 du 18/12 au soir ; choix « 8A » du 19/12, 11 h 03) — QQ_DEUX_CASES :
//   • une erreur ne fait clignoter (en orange) QUE les deux cases touchées : la photo et le nom choisis. Avant, l'animal touché
//     clignotait avec SON nom, ce qui donnait la bonne réponse ;
//   • après deux erreurs sur la même photo, son nom se pose seul (l'animal compte comme raté, pas « du premier coup ») ;
//   • les noms s'écrivent en entier sous les photos à 390 px (sur deux lignes s'il le faut, jamais coupés : style.css).
//   Retour en arrière : QQ_DEUX_CASES = false.
let QQ_DEUX_CASES = true;
document.documentElement.classList.toggle("qq477", QQ_DEUX_CASES);
const QQ_ERREURS_MAX = 2;
function qqClignote(s, quoi, e) {
  if (!s.clignote) return false;
  if (!QQ_DEUX_CASES) return s.clignote.includes(e);
  return s.clignote.some(c => c && c.quoi === quoi && c.e === e);
}
function htmlQeq(S, s) {
  paQeqPreparer(S, s);
  const fini = s.place.size === s.especes.length, n = s.especes.length;
  const photo = (e, k) => {
    const ok = s.place.has(e.nom_courant), sel = s.choix && s.choix.quoi === "photo" && s.choix.e === e;
    return `<button type="button" class="qq-photo${ok ? " place" : ""}${sel ? " choisi" : ""}${qqClignote(s, "photo", e) ? " clignote" : ""}${s.seul && s.seul.has(e.nom_courant) ? " seul" : ""}" data-qq-photo="${k}"${ok || fini ? " disabled" : ""} aria-label="${ok ? echapper(e.nom_courant) : `Photo ${k + 1}`}">
      <span class="qq-img">${imgMini(s.photos[k], "")}</span><span class="qq-nom">${ok ? echapper(e.nom_courant) : ""}</span></button>`;
  };
  const nom = (e, k) => {
    const ok = s.place.has(e.nom_courant), sel = s.choix && s.choix.quoi === "nom" && s.choix.e === e;
    return `<button type="button" class="qq-n${ok ? " place" : ""}${sel ? " choisi" : ""}${qqClignote(s, "nom", e) ? " clignote" : ""}" data-qq-nom="${k}"${ok || fini ? " disabled" : ""}>${echapper(e.nom_courant)}</button>`;
  };
  const bons = n - s.rates.size;
  const fb = fini ? `<div class="so-fb ok qq-fb"><p><b>${bons} sur ${n} du premier coup.</b> ${bons === n ? "Vous les avez tous reconnus." : "Les voilà tous à leur place."}</p></div>` : "";
  return `<div class="so-carte so-q sf qq-carte"><div class="so-corps"><small class="so-etiq">Pour finir</small>
      <h1 class="so-question">Qui est qui ?</h1>
      <p class="qq-consigne">${fini ? "Tous les animaux de la sortie, une dernière fois." : "Touchez une photo, puis son nom (ou un nom, puis sa photo)."}</p>
      <div class="qq-photos n${n}">${s.especes.map(photo).join("")}</div>
      <div class="qq-noms">${s.noms.map(nom).join("")}</div>${fb}</div></div>`;
}
function paQeqToucher(quoi, k) {
  const S = sortie, s = S && S.etape;
  if (!S || !s || s.type !== "qeq" || S.choisi !== null) return;
  const e = quoi === "photo" ? s.especes[k] : s.noms[k];
  if (!e || s.place.has(e.nom_courant)) return;
  if (!s.choix || s.choix.quoi === quoi) { s.choix = s.choix && s.choix.e === e && s.choix.quoi === quoi ? null : { quoi, e }; s.clignote = null; dessinerSortie(); return; }
  const a = s.choix; s.choix = null;
  if (a.e === e) {
    s.place.set(e.nom_courant, true); s.clignote = null;
    if (typeof jouerSon === "function") { try { jouerSon("bonne"); } catch (err) { /* rien */ } }
    if (s.place.size === s.especes.length) { paQeqFinir(S, s); return; }
  } else {
    s.rates.add(a.e.nom_courant);   // l'animal touché en premier : c'est lui qu'on cherchait à placer
    s.clignote = QQ_DEUX_CASES ? [{ quoi: a.quoi, e: a.e }, { quoi, e }] : [a.e, e];
    if (QQ_DEUX_CASES) {   // R477 : deux erreurs sur la même photo, son nom se pose seul (compté raté)
      const ph = a.quoi === "photo" ? a.e : e;
      s.erreurs = s.erreurs || {};
      s.erreurs[ph.nom_courant] = (s.erreurs[ph.nom_courant] || 0) + 1;
      if (s.erreurs[ph.nom_courant] >= QQ_ERREURS_MAX) {
        s.rates.add(ph.nom_courant); s.place.set(ph.nom_courant, true);
        (s.seul = s.seul || new Set()).add(ph.nom_courant);
        s.clignote = s.clignote.filter(c => c.e !== ph);
        if (s.place.size === s.especes.length) { s.clignote = null; paQeqFinir(S, s); return; }
      }
    }
    setTimeout(() => { if (sortie === S && S.etape === s && s.clignote) { s.clignote = null; dessinerSortie(); } }, 900);
  }
  dessinerSortie();
}
function paQeqFinir(S, s) {
  const n = s.especes.length, bons = n - s.rates.size, pts = Math.round(SF_POINTS.qeq * bons / n);
  S.choisi = "qeq"; s.juste = bons === n; s.bons = bons;
  S.sf.score += pts; S.sf.poses.qeq = n; S.sf.bons.qeq = bons; s.gagne = pts;   // (au bilan : « 6/7 Qui est qui ? », les animaux trouvés du premier coup)
  for (const e of s.especes) if (typeof noterTerrain === "function") noterTerrain(e, S.x.id, "A", { facon: "q", juste: !s.rates.has(e.nom_courant), nouvelle: false });
  sauvegarder();
  dessinerSortie();
}
function dessinerQeq(S, s) {
  const zone = document.getElementById("vue-sortie");
  if (!zone) return;
  const fini = S.choisi !== null;
  zone.innerHTML = `<div class="so so-qq">${teteSortie(S)}<main class="so-main">${htmlQeq(S, s)}</main>
    <footer class="so-pied">${fini ? `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>` : `<span class="so-pied-vide"></span>`}</footer></div>`;
  document.getElementById("so-quitter").onclick = quitterSortie;
  zone.querySelectorAll("[data-qq-photo]").forEach(b => b.onclick = () => paQeqToucher("photo", Number(b.dataset.qqPhoto)));
  zone.querySelectorAll("[data-qq-nom]").forEach(b => b.onclick = () => paQeqToucher("nom", Number(b.dataset.qqNom)));
  const suite = document.getElementById("so-suite");
  if (suite) { suite.onclick = ev => { if (!toucherTropRapproche(ev)) sortieSuivante(); }; suite.focus({ preventScroll: true }); }
}
paEnvelopper("dessinerSortie", () => { const S = typeof sortie !== "undefined" ? sortie : null; return !!(S && !S.fin && S.etape && S.etape.type === "qeq"); }, function () { dessinerQeq(sortie, sortie.etape); });
// les commandes de test : faitJuste joue « Qui est qui ? » (faux : une erreur sur le premier animal), bonneReponseEtape n'a pas de sens ici
paEnvelopper("faitJuste", () => { const S = typeof sortie !== "undefined" ? sortie : null; return !!(S && !S.fin && S.etape && S.etape.type === "qeq"); }, function (a, faux) {
  const S = sortie, s = S.etape;
  if (S.choisi === null) {
    paQeqPreparer(S, s);
    if (faux && s.especes.length > 1) { paQeqToucher("photo", 0); paQeqToucher("nom", s.noms.indexOf(s.especes[1])); s.clignote = null; }
    s.especes.forEach((e, k) => { if (!s.place.has(e.nom_courant)) { paQeqToucher("photo", k); paQeqToucher("nom", s.noms.indexOf(e)); } });
  }
  const suite = document.getElementById("so-suite"); if (suite) suite.click();
  return true;
});
