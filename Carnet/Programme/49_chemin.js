// 49_chemin.js — Le chemin unique : « la suite », une seule chose à faire maintenant (étape R410, 10/12/2026, chantier 62.06).
// Une partie du programme du nouveau jeu, chargée par jeu.html après 48_progression.js.
//
// Choix d'Aubin du 09/12, 20 h 46 : « Chemin · série 1 : Critère ✓ · 1A · 2A · 3B · 4C · 5A · 6A »
//   (page https://claude.ai/artifact/DikQBd1VzBtbrm2ZosLCtS ; fiche reprise_chemin_unique.md).
//   Critère : « En ouvrant le jeu, on voit en une seconde ce qu'on fait maintenant : une seule chose à toucher, proposée par le
//   jeu, qui suit le fil terrain ↔ carnet. On peut toujours choisir autre chose, mais on n'a jamais à choisir. Chaque partie finie
//   mène à la suivante, et l'on sent que c'est un seul jeu. L'espèce du jour et les défis restent là, sans faire concurrence à la
//   suite. »
//
// laSuite() dit quoi faire maintenant (2A, la boucle naturelle), dans cet ordre :
//   0. avant toute sortie : la première sortie du premier territoire (« Commencer ▶ ») ;
//   1. une partie commencée et pas finie (sortie, enquête) ;
//   2. l'enquête ouverte par la dernière sortie et pas encore jouée (porte 10A), si elle est possible avec ce carnet ;
//   3. après une enquête finie : le lieu où attend l'espèce manquante (son renvoi au terrain), s'il est ouvert, ou s'il peut
//      s'ouvrir avec une clé que le joueur a (« lieu fermé · ouvrir avec 1 clé ») ;
//   4. la sortie suivante du lieu en cours ;
//   5. la finale du lieu quand toutes ses sorties sont faites ;
//   6. le lieu suivant ouvert (le chemin du territoire, puis le site remarquable, puis les autres territoires ouverts) ;
//   R413 (11/12/2026, choix d'Aubin « R411 : 1A · 3A · 4A ») : avant tout, après quelques jours d'absence, les retrouvailles (50) ;
//     en 4, parmi les sorties ouvertes du lieu, celles DE SAISON d'abord (sortieDeSaison) ; en 1, une enquête commencée revient
//     toujours (même juste après une autre enquête) ; en 2, jamais le thème de la dernière enquête s'il y en a un autre (46).
//   7. s'il ne reste rien à découvrir : « De mémoire » d'une sortie, ou le défi d'un lieu.
//   JAMAIS DEUX ENQUÊTES DE SUITE : après une enquête finie, la suite est toujours sur le terrain.
// laSuiteApres(s) dit ce qui viendra une fois s terminée (la ligne « Ensuite : … »). C'est une annonce : elle est recalculée,
//   pour de bon, à la fin de la partie.
//
// Ce que le chemin garde dans la sauvegarde (suivi.chemin ; une ancienne sauvegarde n'a rien : la suite se calcule quand même) :
//   dernier : "terrain" ou "enquete", la dernière partie finie ;
//   enCours : { genre: "sortie", id, t } ou { genre: "enquete", theme, t }, la partie lancée et pas encore finie ;
//   theme   : le thème de la dernière enquête finie (R413) ; jour, retour, revues : voir 50_retrouvailles.js (R413) ;
//   renvoi  : { t, lieu, espece, x }, le renvoi au terrain de la dernière enquête finie.
//
// Une suite : { genre, habit ("terrain" : vert « Haie » ; "carnet" : papier), bouton, eti, titre, sous, court, photo, ronds,
//   action, id, apres } — « court » sert à « Continuer : … ▶ » et à « Ensuite : … ».

// R421 (13/12/2026, chantier 63.02 ; choix d'Aubin du 13/12, 16 h 16 : « Enchaînements · série 2 : Base ✓ · 1A · 2B · 3A · 4A · 5A ·
//   6A » ; consigne prompt_enchainements_code.md, fiche reprise_enchainements.md). Critère : « On explique le jeu en une phrase. À la
//   fin d'une partie, on sait où l'on est et ce qu'on peut faire ensuite. Le carnet ne demande rien : on y va quand on veut. »
//   • Base : le jeu ne propose plus d'enquête. La suite est toujours sur le terrain (règles 1 « enquête en cours » et 2 « enquête
//     ouverte par la sortie » coupées ; une enquête quittée au milieu se reprend dans le Carnet). Rien n'est supprimé : pour revenir
//     en arrière, CHEMIN_SANS_ENQUETE = false.
//   • 1A et 2B : à la fin d'une partie, le bouton plein est le retour (« Retour au lieu ▶ », « Retour à l'accueil ▶ », « Retour au
//     carnet ▶ ») ; plus de « Continuer : … » (htmlPiedSuite). Une partie lancée depuis un Défi du moment de l'Accueil ramène à
//     l'Accueil (marquerDepuisAccueil). Un défi réussi en passant : une ligne « Défi du moment réussi · +2 à récupérer sur l'Accueil ».
//   • 5A : « Partir » lance une sortie, « Reprendre » une partie quittée ; « Continuer » ne sert plus qu'à l'intérieur d'une partie.
//   • 63.15 : la photo du lieu de la carte de la suite est la grande (960 px), plus la miniature étirée.
const CHEMIN_SANS_ENQUETE = true;

function cheminLu() { return (typeof suivi !== "undefined" && suivi && suivi.chemin) || {}; }
function cheminSuivi() { suivi.chemin = suivi.chemin || {}; return suivi.chemin; }

// ---- Ce que les parties notent ----
// Une partie est lancée (45 : lancerSortie ; 46 : lancerEnquete)
function noterDepartChemin(genre, o) {
  if (typeof suivi === "undefined" || !suivi) return;
  cheminSuivi().enCours = Object.assign({ genre }, o);
  if (typeof noterPresence === "function") noterPresence();   // R413 : on joue : plus de retrouvailles à proposer
  sauvegarder();
}
// Une partie est finie (genre : "terrain" pour une sortie, une finale, un défi du lieu, « De mémoire » ; "enquete")
function noterFinChemin(genre, o = {}) {
  if (typeof suivi === "undefined" || !suivi) return;
  const c = cheminSuivi();
  c.dernier = genre;
  if (typeof noterPresence === "function") noterPresence();   // R413
  if (genre === "enquete") {
    if (c.enCours && c.enCours.genre === "enquete") delete c.enCours;
    if (o.theme) c.theme = o.theme;   // R413 : le dernier thème joué
    const r = o.renvoi;
    if (r && r.e && r.lieu) c.renvoi = { t: o.t, lieu: r.lieu, espece: r.e.nom_courant, x: r.x ? r.x.id : "" }; else delete c.renvoi;
  } else {
    if (c.enCours && c.enCours.genre === "sortie" && (!o.id || c.enCours.id === o.id)) delete c.enCours;
    delete c.renvoi;
  }
  sauvegarder();
}

// ---- Les suites possibles ----
function minusculeChemin(t) { const s = String(t || ""); return s.charAt(0).toLowerCase() + s.slice(1); }
function photoLieuChemin(t, nom) { const c = nom ? chapitreParNom(t, nom) : null; return c && estRenseigne(c.photo) ? c.photo : ""; }
// Toute suite du terrain ferme d'abord une enquête restée ouverte (son écran de fin est dans la même vue)
function versTerrainChemin(f) { return () => { if (typeof enquete !== "undefined") enquete = null; if (typeof finale !== "undefined") finale = null; f(); }; }

function suiteSortieChemin(x, o = {}) {
  if (typeof noterSortieProposee === "function") noterSortieProposee(x);   // R432 : une sortie proposée comme la suite ne se cache plus
  const t = x.territoire, n = x.liste.length, lancee = expLancee(x);
  const nouv = x.liste.filter(e => !estIdentifiee(e)).length;
  return { genre: "sortie", habit: "terrain", x, t, lieu: x.chapitre || "", id: "sortie|" + x.id,
    bouton: o.bouton || (lancee ? "Reprendre" : "Partir"),   // R421 (5A) : plus « Continuer »
    eti: o.eti || (lancee ? "Votre sortie en cours" : "Sur le terrain"),
    titre: x.titre, court: x.titre,
    sous: `${x.chapitre ? x.chapitre + " · " : ""}${n} espèce${n > 1 ? "s" : ""}${nouv && nouv < n ? `, dont ${nouv} nouvelle${nouv > 1 ? "s" : ""}` : ""}`,
    raison: o.raison || "", photo: photoLieuChemin(t, x.chapitre),
    action: versTerrainChemin(() => lancerSortie(x)),
    apres: { apres: true, dernier: "terrain", faites: [x.id], lieu: { t, nom: x.chapitre }, ouvreEnquete: true } };
}
function suiteFinaleChemin(t, c) {
  return { genre: "finale", habit: "terrain", t, lieu: c.nom, id: "finale|" + t + "|" + c.nom, bouton: "Partir", eti: "Toutes les sorties sont faites",
    titre: "La finale du lieu", court: `la finale ${deLieu(c.nom)}`, sous: `${c.nom} · les liens entre ses espèces`, raison: "",
    photo: photoLieuChemin(t, c.nom), action: versTerrainChemin(() => lancerFinale(t, c.nom)),
    apres: { apres: true, dernier: "terrain", finales: [t + "|" + c.nom], lieu: { t, nom: c.nom } } };
}
function suiteCleChemin(t, c, mystere) {
  return { genre: "cle", habit: "terrain", t, lieu: c.nom, id: "cle|" + t + "|" + c.nom, bouton: `Ouvrir avec ${clesTexte(PRIX_LIEU)}`, eti: "Sur le terrain",
    titre: c.nom, court: c.nom, sous: `lieu fermé · ouvrir avec ${clesTexte(PRIX_LIEU)}`, raison: mystere || "", cle: true,
    photo: photoLieuChemin(t, c.nom),
    action: versTerrainChemin(() => { if (ouvrirLieuAvecCle(t, c.nom)) { if (typeof afficherStats === "function") afficherStats(); ouvrirLieu(t, c.nom); } else ouvrirLieu(t, c.nom); }),
    apres: null };
}
function suiteSiteChemin(t, r) {
  return { genre: "site", habit: "terrain", t, lieu: r.nom, id: "site|" + t, bouton: "Partir", eti: "Tous les lieux sont faits", titre: r.nom, court: r.nom,
    sous: `Le site remarquable · ${t}`, raison: "", photo: estRenseigne(r.photo) ? r.photo : "", action: versTerrainChemin(() => ouvrirSite(t)), apres: null };
}
function suiteMemoireChemin(x) {
  const n = x.liste.length;
  return { genre: "memoire", habit: "terrain", x, t: x.territoire, lieu: x.chapitre || "", id: "memoire|" + x.id, bouton: "Partir", eti: "Pour revoir",
    titre: "De mémoire", court: `« ${x.titre} » de mémoire`, sous: `${x.titre} · ${n} photo${n > 1 ? "s" : ""} à reconnaître`, raison: "",
    photo: photoLieuChemin(x.territoire, x.chapitre), action: versTerrainChemin(() => lancerMemoire(x)), apres: { apres: true, dernier: "terrain", sauf: "memoire|" + x.id } };
}
function suiteDefiChemin(t, c) {
  return { genre: "defi", habit: "terrain", t, lieu: c.nom, id: "defi|" + t + "|" + c.nom, bouton: "Partir", eti: "Pour revoir", titre: "Défi du lieu",
    court: `le défi ${deLieu(c.nom)}`, sous: `${c.nom} · ${DEFI_LIEU_QUESTIONS} questions d'affilée, sans aide`, raison: "",
    photo: photoLieuChemin(t, c.nom), action: versTerrainChemin(() => lancerDefiLieu(t, c.nom)), apres: { apres: true, dernier: "terrain", sauf: "defi|" + t + "|" + c.nom } };
}
// Une enquête : possible avec ce carnet ? (o : { x, vedette } quand une sortie l'a ouverte)
function suiteEnqueteChemin(theme, t, o = {}) {
  const th = themeEnquete(theme);
  if (!th) return null;
  let opts = {};
  if (o.x) opts.x = o.x;
  if (o.vedette) opts.vedette = o.vedette;
  let especes = choisirEspecesEnquete(theme, t, opts);
  if (!especes && opts.vedette) { opts = o.x ? { x: o.x } : {}; especes = choisirEspecesEnquete(theme, t, opts); }
  if (!especes) return null;
  const n = especes.length;
  return { genre: "enquete", habit: "carnet", theme, t, id: "enquete|" + theme + "|" + t, bouton: "Continuer",
    eti: o.eti || (o.x && o.x.chapitre ? `Ouverte par votre sortie ${auLieuEnquete(o.x.chapitre)}` : "Dans votre carnet"),
    titre: th.titre, court: minusculeChemin(th.enquete), sous: `${ENQ_NOMBRES[n] || n} espèces de votre carnet · 3 à 4 minutes`, raison: "",
    photo: "", ronds: especes.slice(0, 6),
    action: () => lancerEnquete(theme, t, Object.assign({ depuis: o.depuis || "accueil" }, opts)),
    apres: { apres: true, dernier: "enquete" } };
}

// ---- La saison réelle (R413, 62.11, choix 4A d'Aubin du 11/12 : « La suite préfère les sorties dont les espèces se voient en ce
//   moment ; les autres restent accessibles par le lieu ») ----
// Une espèce se voit-elle en cette saison ? Les mêmes colonnes que « En ce moment » (15) : true, false, ou null (la fiche ne le dit pas).
//   Non : sa saison d'observation ne comprend pas la saison du jour, ou, en hiver, elle part ou s'endort.
function seVoitEnSaison(e, s = saisonActuelle()) {
  const h = String(e.hiver || "");
  if (s === "hiver" && /^(part|s'endort)/.test(h)) return false;
  const obs = SAISONS_OBS[e.saison_observation];
  if (obs) return obs.includes(s);
  return s === "hiver" && /^reste actif/.test(h) ? true : null;
}
// Une sortie est de saison si plus de la moitié de ses espèces (celles dont la fiche le dit) se voient ; aucune ne le dit : de saison.
function sortieDeSaison(x) {
  const l = x.liste.map(e => seVoitEnSaison(e)).filter(v => v !== null);
  return !l.length || l.filter(Boolean).length * 2 > l.length;
}

// ---- Le terrain d'un territoire (règles 4, 5, 6) : la sortie suivante, la finale, le lieu suivant, le site remarquable ----
function terrainChemin(t, h) {
  const faites = new Set(h.faites || []), finales = new Set(h.finales || []);
  const finie = x => faites.has(x.id) || empreintesExp(x) >= NB_ETAPES;
  const ouvertes = expeditionsOuvertes(t);
  const duLieu = c => {
    if (!c || !estLieu(c) || !chapitreOuvert(t, c)) return null;
    const liste = expeditionsDuChapitre(t, c.nom), reste = liste.filter(x => !finie(x));
    if (reste.length) {
      // sans hypothèse : celle déjà lancée, sinon (R413) la première ouverte qui est de saison, sinon la même que le bouton du lieu
      const x = !h.apres ? expeditionDuLieu(t, c) : null, libres = reste.filter(z => ouvertes.has(z.id));
      const y = (x && expLancee(x) ? x : null) || libres.find(sortieDeSaison) || x || libres[0] || (h.apres ? reste[0] : null);
      return y ? suiteSortieChemin(y) : null;
    }
    const toutConnu = !liste.length && typeof lieuSansSortieGardee === "function" && lieuSansSortieGardee(t, c);   // R432 : la finale directement
    if ((liste.length || toutConnu) && finaleDisponible(t, c) && !finaleFaite(t, c.nom) && !finales.has(t + "|" + c.nom)) return suiteFinaleChemin(t, c);
    return null;
  };
  const lieux = lieuxDe(t);
  const ici = h.lieu && h.lieu.t === t ? chapitreParNom(t, h.lieu.nom) : (typeof lieuAReprendre === "function" ? lieuAReprendre(t) : null);
  const s = duLieu(ici);                                   // 4 et 5 : le lieu en cours
  if (s) return s;
  // 6 : le lieu suivant sur le chemin (celui d'après d'abord, puis les autres dans l'ordre)
  const i = ici ? lieux.indexOf(ici) : -1;
  for (const c of [...lieux.slice(i + 1), ...lieux.slice(0, Math.max(0, i))]) { const z = duLieu(c); if (z) return z; }
  const r = siteRemarquable(t);
  if (r && !h.apres && chapitreOuvert(t, r) && !estGardien(t)) return suiteSiteChemin(t, r);
  return null;
}
// 7 : il ne reste rien à découvrir — « De mémoire » d'une sortie pas encore « Tout de mémoire », sinon le défi d'un lieu
function revoirChemin(h) {
  const sauf = h.sauf || "", ts = territoiresOuverts();
  const mem = [];
  for (const t of ts) for (const x of expeditionsDe(t)) if (x.chapitre && memoireOuverte(x) && !(memoireDe(x) || {}).tout && "memoire|" + x.id !== sauf) mem.push(x);
  if (mem.length) { mem.sort((a, b) => hasardDuJour(a.id) - hasardDuJour(b.id)); return suiteMemoireChemin(mem[0]); }
  const defis = [];
  for (const t of ts) for (const c of lieuxDe(t)) if (defiLieuOuvert(t, c) && "defi|" + t + "|" + c.nom !== sauf) defis.push({ t, c });
  // d'abord un défi jamais joué, puis celui joué il y a le plus longtemps
  const joue = d => (suivi.defisLieu || {})[d.t + "|" + d.c.nom] || null;
  if (defis.length) { defis.sort((a, b) => (!!joue(a) - !!joue(b)) || (((joue(a) || {}).quand || 0) - ((joue(b) || {}).quand || 0)) || (hasardDuJour(a.c.nom) - hasardDuJour(b.c.nom))); return suiteDefiChemin(defis[0].t, defis[0].c); }
  return null;
}

// ==================================================================
// LA SUITE
// ==================================================================
function laSuite(h) {
  h = h || {};
  try { return calculerLaSuite(h); } catch (err) { if (typeof console !== "undefined") console.warn("laSuite :", err); return null; }
}
function calculerLaSuite(h) {
  const c = cheminLu(), t = territoireActif();
  const dernier = h.dernier || c.dernier || "";
  // R413 (62.10, 3A) : après quelques jours d'absence, les retrouvailles d'abord (50)
  if (!h.apres && !h.dernier && !h.sansRetour && typeof suiteRetour === "function") {
    const r = suiteRetour();
    if (r) return r;
  }
  // 0. Avant toute sortie
  if (!h.apres && aucuneExpeditionTerminee()) {
    const x = expeditionAReprendre(t);
    if (x) return suiteSortieChemin(x, expLancee(x) ? { bouton: "Reprendre" } : { bouton: "Commencer", eti: "Votre première sortie" });
  }
  // 1. Une partie commencée et pas finie
  if (!h.apres && c.enCours) {
    const ec = c.enCours;
    if (ec.genre === "sortie") {
      const x = expeditionParId(ec.id);
      if (x && empreintesExp(x) < NB_ETAPES && (estOuverte(x) || toutDebloque())) return suiteSortieChemin(x, { bouton: "Reprendre", eti: "Votre sortie en cours" });
    } else if (ec.genre === "enquete" && h.dernier !== "enquete" && !CHEMIN_SANS_ENQUETE) {   // R421 : l'enquête quittée se reprend dans le Carnet   // R413 : aussi quand la dernière partie finie était une enquête
      const su = (suivi.enquetes || {})[ec.theme + "|" + ec.t] || {};
      const s = suiteEnqueteChemin(ec.theme, ec.t, { eti: "Votre enquête en cours", x: su.ouverte ? expeditionParId(su.ouverte) : null, vedette: su.ouverte ? su.vedette || "" : "" });
      if (s) return s;
    }
  }
  // 2. L'enquête ouverte par la dernière sortie (jamais deux enquêtes de suite)
  if (dernier !== "enquete" && !CHEMIN_SANS_ENQUETE) {   // R421 (Base) : le jeu ne propose plus d'enquête ; les anciennes « ouvertes » sont ignorées
    if (h.apres) {
      if (h.ouvreEnquete) {   // l'annonce : la sortie finie ouvrira sans doute une enquête (celle du jour, pour ce carnet)
        const tx = (h.lieu && h.lieu.t) || t, theme = themeDuJour(tx);
        const s = theme ? suiteEnqueteChemin(theme, tx, {}) : null;
        if (s) return Object.assign(s, { court: "une enquête dans votre carnet", annonce: true });
      }
    } else {
      for (const tx of [t, ...territoiresOuverts().filter(z => z !== t)]) for (const theme of clesThemesEnquete()) {
        const su = (suivi.enquetes || {})[theme + "|" + tx];
        if (!su || !su.ouverte) continue;
        if (theme === dernierThemeEnquete() && themesPossiblesEnquete(tx)[0] !== theme) continue;   // R413 : jamais deux fois le même thème de suite
        const s = suiteEnqueteChemin(theme, tx, { x: expeditionParId(su.ouverte), vedette: su.vedette || "", depuis: "accueil" });
        if (s) return s;
      }
    }
  }
  // 3. Après une enquête finie : le lieu où attend l'espèce manquante
  // R465 : plus d'enquête au Carnet (R436) : un renvoi resté d'une ancienne partie ne parle plus d'« enquête »
  if ((typeof ENQUETES_AU_CARNET === "undefined" || ENQUETES_AU_CARNET) && !h.apres && dernier === "enquete" && (h.renvoi || (h.renvoi === undefined && c.renvoi))) {
    const r = h.renvoi || c.renvoi, e = especeParNom(r.espece), lieu = chapitreParNom(r.t, r.lieu);
    if (e && lieu && !estIdentifiee(e) && territoiresOuverts().includes(r.t)) {
      const raison = "L'espèce qui manque à votre enquête vous y attend.";
      if (chapitreOuvert(r.t, lieu)) {
        const x = expeditionParId(r.x), ouverte = x && estOuverte(x) && empreintesExp(x) < NB_ETAPES ? x : expeditionDuLieu(r.t, lieu);
        // R413 (4A) : hors saison, elle laisse passer une sortie de saison si le lieu en cours en a une (la carte du renvoi reste)
        const z = ouverte && !expLancee(ouverte) && !sortieDeSaison(ouverte) ? terrainChemin((h.lieu && h.lieu.t) || t, h) : null;
        if (ouverte && !(z && z.genre === "sortie" && sortieDeSaison(z.x))) return suiteSortieChemin(ouverte, { raison });
      } else if (estLieu(lieu) && nbCles() >= PRIX_LIEU && !toutDebloque()) return suiteCleChemin(r.t, lieu, raison);
    }
  }
  // 4, 5, 6. Le terrain : le territoire où l'on est, puis les autres territoires ouverts
  const s = terrainChemin((h.lieu && h.lieu.t) || t, h);
  if (s) return s;
  for (const tx of territoiresOuverts()) { if (tx === t) continue; const z = terrainChemin(tx, Object.assign({}, h, { lieu: null })); if (z) return z; }
  // 7. Rien de neuf : revoir
  return revoirChemin(h);
}
function laSuiteApres(s) {
  if (!s || !s.apres) return null;
  const a = laSuite(s.apres);
  return a && a.id !== s.id ? a : null;
}
function texteEnsuite(s) { const a = laSuiteApres(s); return a ? `Ensuite : ${a.court}` : ""; }

// ==================================================================
// LA CARTE DE L'ACCUEIL (1A) : une seule grande carte, le seul bouton plein de l'écran ; elle porte l'habit de là où elle mène
// ==================================================================
// R433 (16/12/2026 ; décision d'Aubin du 15/12, 12 h 42 : « ça permet de suivre plus facilement sa progression ») : le bouton plein
//   de l'Accueil ouvre LA PAGE DU LIEU (ou celle du site remarquable) au lieu de lancer la partie ; c'est elle qui lance, avec son
//   bouton plein : la partie commencée (« Reprendre »), sinon ce que proposait l'Accueil (la sortie, la finale, « De mémoire », le
//   défi du lieu). La carte dit le lieu en titre, et dessous ce qui y attend. Les retrouvailles (50) n'ont pas de lieu : elles se
//   lancent toujours d'ici. Retour en arrière : CONTINUER_PAR_LE_LIEU = false.
const CONTINUER_PAR_LE_LIEU = true;
const GENRES_PAR_LE_LIEU = ["sortie", "finale", "memoire", "defi"];
let suiteVisee = null;   // la sortie que l'Accueil proposait, { t, nom, id } : la page du lieu propose la même (elle recalcule son ordre en s'ouvrant)
function sortieVisee(t, nom) {   // cette sortie, tant qu'elle n'est pas finie (sinon null)
  const v = suiteVisee, x = v && v.t === t && v.nom === nom ? expeditionParId(v.id) : null;
  return x && empreintesExp(x) < NB_ETAPES ? x : null;
}
function passeParLeLieu(s) { return CONTINUER_PAR_LE_LIEU && !!s && GENRES_PAR_LE_LIEU.includes(s.genre) && !!s.lieu && !!chapitreParNom(s.t, s.lieu); }
// Les textes de la carte : où l'on va (le lieu), ce qui y attend. « Commencer » et « Reprendre » restent, « Partir » devient « Continuer ».
function texteCarteSuite(s) {
  const bouton = s.bouton === "Partir" ? "Continuer" : s.bouton;
  if (CONTINUER_PAR_LE_LIEU && s.genre === "site") return { bouton, titre: s.titre, sous: "Le site remarquable · son tour vous attend" };
  if (!passeParLeLieu(s)) return { bouton: s.bouton, titre: s.titre, sous: s.sous };
  const attend = s.genre === "sortie" ? `« ${s.titre} » · ${s.sous.replace(s.lieu + " · ", "")}`
    : s.genre === "finale" ? `${s.titre} · les liens entre ses espèces`
    : s.genre === "memoire" ? `${s.titre} · ${s.sous}`
    : `${s.titre} · ${DEFI_LIEU_QUESTIONS} questions d'affilée, sans aide`;
  return { bouton, titre: s.lieu, sous: attend };
}
function allerALaSuite(s) {
  if (CONTINUER_PAR_LE_LIEU && s.genre === "site" && s.t !== territoireActif()) changerTerritoire(s.t);
  if (!passeParLeLieu(s)) { s.action(); return; }   // le site remarquable ouvre déjà sa page
  suiteVisee = s.genre === "sortie" ? { t: s.t, nom: s.lieu, id: s.x.id } : null;
  lieuParContinuer479 = { t: s.t, lieu: s.lieu };   // R479 (70.07) : la page du lieu propose cette suite, pas « Lieu suivant »
  versTerrainChemin(() => { if (s.t !== territoireActif()) changerTerritoire(s.t); ouvrirLieu(s.t, s.lieu); })();
}
let suiteAccueil = null;
// R441 : la page du lieu de cette suite (une fonction), ou null s'il n'y en a pas (les retrouvailles)
function pageDuLieuSuite(s) {
  if (!s || !s.lieu) return null;
  if (s.genre === "site") return versTerrainChemin(() => { if (s.t !== territoireActif()) changerTerritoire(s.t); ouvrirSite(s.t); });
  if (!chapitreParNom(s.t, s.lieu)) return null;
  return versTerrainChemin(() => { suiteVisee = s.genre === "sortie" ? { t: s.t, nom: s.lieu, id: s.x.id } : null; if (s.t !== territoireActif()) changerTerritoire(s.t); ouvrirLieu(s.t, s.lieu); });
}
function htmlCarteSuite(s) {
  if (!s) return `<section class="ch-suite ch-terrain ch-vide" id="ch-suite" aria-label="La suite">
      <span class="ch-eti">Sur le terrain</span><b class="ch-titre">Vos territoires</b>
      <span class="ch-sous">Choisissez un lieu où partir.</span>
      <button type="button" class="ch-btn ch-btn-terrain" id="ch-suite-go">Partir <span aria-hidden="true">▶</span></button></section>`;
  // R421 (63.15) : la grande photo du lieu (960 px) ; la miniature de 360 px, étirée sur toute la largeur, était floue
  const photo = s.photo ? `<span class="ch-photo" aria-hidden="true"><img src="${s.photo}" alt="" onerror="this.onerror=null;this.src='${photoMini(s.photo)}'"></span>` : "";
  const ronds = s.ronds && s.ronds.length ? `<span class="ch-ronds" aria-hidden="true">${s.ronds.map(e => `<i>${imgMini(photoEsp(e), "")}</i>`).join("")}</span>` : "";
  const tx = texteCarteSuite(s);   // R433
  const auLieu = pageDuLieuSuite(s);   // R441 (note 11 du 16/12, « Il faut que ça emmène au lieu ») : la photo et le titre ouvrent la page du lieu
  return `<section class="ch-suite ch-${s.habit}${photo ? " ch-avec-photo" : ""}" id="ch-suite" data-genre="${s.genre}" aria-label="La suite">
      ${photo && auLieu ? `<button type="button" class="ch-vers-lieu ch-vers-photo" aria-label="Voir la page ${echapper(deLieu(s.lieu))}">${photo}</button>` : photo}
      <div class="ch-corps"><span class="ch-eti">${echapper(s.eti)}</span>${auLieu ? `<button type="button" class="ch-titre ch-vers-lieu">${echapper(tx.titre)}</button>` : `<b class="ch-titre">${echapper(tx.titre)}</b>`}
        <span class="ch-sous">${echapper(tx.sous)}</span>${s.raison ? `<span class="ch-raison">${echapper(s.raison)}</span>` : ""}${ronds}
        <button type="button" class="ch-btn ch-btn-${s.habit}" id="ch-suite-go">${echapper(tx.bouton)} <span aria-hidden="true">▶</span></button></div></section>`;
}
// La suite, « Ensuite : … » et « Choisir autre chose » (un petit volet de deux lignes)
function blocSuiteAccueil() {
  const s = suiteAccueil = laSuite();
  const ensuite = s ? texteEnsuite(s) : "";
  return `${htmlCarteSuite(s)}
      <div class="ch-dessous">${s && s.genre === "retour" ? `<button type="button" class="ch-passer" id="ch-passer">Passer</button>` : ""}${ensuite ? `<p class="ch-ensuite">${echapper(ensuite)}</p>` : ""}
        <details class="ch-autre" id="ch-autre"><summary>Choisir autre chose</summary>
          <div class="ch-autre-liste"><button type="button" class="ch-autre-ligne" id="ch-autre-lieu">Un autre lieu <span aria-hidden="true">›</span></button>${CHEMIN_SANS_ENQUETE ? "" : `
            <button type="button" class="ch-autre-ligne" id="ch-autre-enquete">Une autre enquête <span aria-hidden="true">›</span></button>`}</div></details></div>`;   // R421 : le terrain seulement
}
let ouvrirAutresEnquetes = false;   // « Une autre enquête › » : le Carnet s'ouvre sur « Choisir une autre enquête » déplié
function brancherSuiteAccueil() {
  const go = document.getElementById("ch-suite-go");
  if (go) go.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; const s = suiteAccueil; if (s) allerALaSuite(s); else allerAuxTerritoires(); };   // R411 : double toucher ; R433 : par la page du lieu
  const versLieu = pageDuLieuSuite(suiteAccueil);   // R441
  document.querySelectorAll("#ch-suite .ch-vers-lieu").forEach(b => b.onclick = ev => { if (toucherTropRapproche(ev)) return; if (versLieu) versLieu(); });
  const pa = document.getElementById("ch-passer"); if (pa) pa.onclick = () => { passerRetour(); dessinerMaison(); };   // R413
  const l = document.getElementById("ch-autre-lieu"); if (l) l.onclick = () => allerAuxTerritoires();
  const q = document.getElementById("ch-autre-enquete"); if (q) q.onclick = () => { ouvrirAutresEnquetes = true; montrer("carnet"); window.scrollTo(0, 0); };
}

// ==================================================================
// CHAQUE PARTIE FINIE MÈNE À LA SUIVANTE : le bouton plein du bas devient la suite, le retour passe en lien
// ==================================================================
// Le pied d'un écran de fin. retour : { id, texte } (le lien « Retour au lieu » / « Retour au carnet ») ; second : un bouton en plus
function htmlPiedSuite(s, retour, second, sansDefi) {   // R427 : sansDefi = la ligne « Défi du moment réussi » est déjà dans la page (54)
  // Un écran de fin plus ancien (une finale, une sortie) peut rester dans la page, caché : son bouton perd son nom, pour que
  //   le nouveau soit le seul « #ch-fin-go » (sinon le toucher irait à l'ancien).
  document.querySelectorAll("#ch-fin-go").forEach(b => b.removeAttribute("id"));
  // R421 (1A, 2B) : le bouton plein est le retour (au lieu, à l'accueil, au carnet), jamais la partie suivante. Une partie lancée
  //   depuis un Défi du moment de l'Accueil ramène à l'Accueil. Un défi réussi pendant la partie : une ligne au-dessus.
  if (CHEMIN_SANS_ENQUETE) {
    const r = partieDepuisAccueil() ? Object.assign({}, retour, { texte: "Retour à l'Accueil" })   /* R423 : « Accueil », comme l'onglet */ : retour;
    const habit = r.id === "eq-carnet" ? "carnet" : "terrain";   // l'habit de là où il mène : le carnet (encre), le terrain (vert « Haie »)
    return `${s && !sansDefi ? ligneDefiEnPassant() : ""}<button type="button" class="so-btn ch-btn ch-btn-${habit} ch-retour-plein" id="${r.id}">${echapper(r.texte)} <span aria-hidden="true">▶</span></button>${second || ""}`;
  }
  const lien = `<button type="button" class="ch-retour" id="${retour.id}">${echapper(retour.texte)}</button>`;
  if (!s) return `<button type="button" class="so-btn" id="${retour.id}">${echapper(retour.texte)} <span aria-hidden="true">▶</span></button>${second || ""}`;
  const texte = s.cle ? `Ouvrir ${s.titre} avec ${clesTexte(PRIX_LIEU)}` : s.genre === "sortie" && s.bouton === "Commencer" ? `Commencer : ${s.court}` : `Continuer : ${s.court}`;
  return `<button type="button" class="so-btn ch-btn ch-btn-${s.habit}" id="ch-fin-go" data-genre="${s.genre}">${echapper(texte)} <span aria-hidden="true">▶</span></button>${second || ""}${lien}`;
}
// R417 (bloc C) : jouer la suite depuis n'importe quel bouton (l'ancien « Jouer ▶ » d'un territoire fini y mène) ; son texte
function jouerLaSuite() { const s = laSuite(); if (s) s.action(); else allerAuxTerritoires(); }
function texteBoutonSuite(s) {
  if (!s) return "Vos territoires";
  if (CHEMIN_SANS_ENQUETE) return s.cle ? `Ouvrir ${s.titre} avec ${clesTexte(PRIX_LIEU)}` : s.genre === "retour" ? s.bouton : `${s.bouton} : ${s.court}`;   // R421 (5A) : « Partir », « Reprendre »
  return s.cle ? `Ouvrir ${s.titre} avec ${clesTexte(PRIX_LIEU)}` : s.genre === "sortie" && s.bouton === "Commencer" ? `Commencer : ${s.court}` : `Continuer : ${s.court}`;
}
function brancherPiedSuite(s, avant) {
  const b = document.getElementById("ch-fin-go");   // un autre nom que le bouton de l'Accueil (#ch-suite-go), qui reste dans la page, caché
  if (!b || !s) return null;
  b.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; if (typeof avant === "function") avant(); s.action(); };   // R411 : double toucher
  b.focus({ preventScroll: true });
  return b;
}

// ==================================================================
// La mesure (console, F12 ; lue par le test) : mesurerChemin(200) joue 200 fois « la suite » à partir de la partie en cours, mise de côté
//   (les sorties, finales et enquêtes sont marquées finies sans écran) et compte ce que la suite a proposé.
//   Rend { enquete, sortie, finale, … , deuxEnquetes, boucle } ; la vraie partie est remise ensuite.
// ==================================================================
function mesurerChemin(n = 200, territoire) {
  // La vraie partie ne doit pas bouger : rien ne s'écrit pendant la mesure (ni après, jusqu'au rechargement de la page), et la
  //   sauvegarde d'avant est reposée telle quelle à la fin.
  let avantMesure = null;
  try { avantMesure = localStorage.getItem(CLE_SAUVEGARDE); } catch (e) { return "Impossible de lire la sauvegarde : la mesure n'est pas lancée."; }
  sauvegarder = () => {};
  const compte = { total: 0, sortie: 0, enquete: 0, finale: 0, cle: 0, site: 0, memoire: 0, defi: 0, rien: 0, deuxEnquetes: 0, boucle: 0, suite: [] };
  try {
    delete suivi.toutDebloque;
    if (territoire) changerTerritoire(territoire);
    let avant = "", memeId = 0, dernierId = "";
    for (let k = 0; k < n; k++) {
      const s = laSuite();
      compte.total++;
      if (!s) { compte.rien++; break; }
      compte[s.genre] = (compte[s.genre] || 0) + 1;
      if (compte.suite.length < 40) compte.suite.push(s.genre === "enquete" ? "E" : s.genre === "sortie" ? "s" : s.genre === "finale" ? "F" : s.genre.charAt(0).toUpperCase());
      if (s.genre === "enquete" && avant === "enquete") compte.deuxEnquetes++;
      memeId = s.id === dernierId ? memeId + 1 : 0; dernierId = s.id;
      if (memeId >= 2 && s.genre !== "memoire" && s.genre !== "defi") { compte.boucle++; break; }
      avant = s.genre;
      jouerSansEcranChemin(s);
    }
  } finally {
    if (typeof famillesEnAttente !== "undefined") famillesEnAttente.length = 0;   // les fêtes de la partie simulée ne sont pas pour le joueur
    if (typeof fileFetes !== "undefined") fileFetes.length = 0;
    try { if (avantMesure === null) localStorage.removeItem(CLE_SAUVEGARDE); else localStorage.setItem(CLE_SAUVEGARDE, avantMesure); } catch (e) { /* rien */ }
    setTimeout(() => location.reload(), 60);   // la partie en mémoire est celle de la mesure : on recharge la vraie
  }
  return compte;
}
// Finir une suite sans écran, comme le jeu le ferait (les mêmes marques dans la sauvegarde)
function jouerSansEcranChemin(s) {
  if (s.genre === "sortie") {
    const x = s.x;
    noterDepartChemin("sortie", { id: x.id, t: x.territoire });
    suivi.derniereExpedition = suivi.derniereExpedition || {}; suivi.derniereExpedition[x.territoire] = x.id;
    if (x.chapitre) { suivi.chapitreCourant = suivi.chapitreCourant || {}; suivi.chapitreCourant[x.territoire] = x.chapitre; }
    for (const e of x.liste) if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); }
    reconnaitreParDefi(x, x.liste);
    suivi.sorties = suivi.sorties || {}; suivi.sorties[x.id] = { jouees: 1, finie: true, premier: x.liste.length, apres: 0, quand: Date.now() };
    suivi.defisExp = suivi.defisExp || {}; suivi.defisExp[x.id] = { joues: 1, reussi: true, meilleur: x.liste.length, finis: 1, quand: Date.now() };
    suivi.expLancees = suivi.expLancees || {}; suivi.expLancees[x.id] = true;
    noterFinChemin("terrain", { id: x.id });
    if (!CHEMIN_SANS_ENQUETE) porteEnqueteSortie({ x });   // R421 : plus d'enquête ouverte par une sortie
  } else if (s.genre === "enquete") {
    noterDepartChemin("enquete", { theme: s.theme, t: s.t });
    const su = suiviEnquete(s.theme, s.t);
    const S = composerEnquete(s.theme, s.t, su.ouverte ? { x: expeditionParId(su.ouverte) } : {});
    su.jouees++; su.finies++; delete su.ouverte; delete su.vedette;
    let renvoi = null;
    if (S) { S.premier = S.especes; if (S.qmq) S.manque = manquantesQmq(S); renvoi = renvoiTerrainEnquete(S); for (const e of S.especes) su.revues[e.nom_courant] = (su.revues[e.nom_courant] || 0) + 1; }
    noterFinChemin("enquete", { t: s.t, theme: s.theme, renvoi });
  } else if (s.genre === "retour") { noterPresence();   // R413
  } else if (s.genre === "finale") {
    suivi.finales = suivi.finales || {}; suivi.finales[s.t + "|" + s.lieu] = true;
    noterFinChemin("terrain");
  } else if (s.genre === "cle") {
    ouvrirLieuSansFeteChemin(s.t, s.lieu);
  } else if (s.genre === "site") {
    suivi.gardien = suivi.gardien || {}; suivi.gardien[s.t] = true;
    noterFinChemin("terrain");
  } else if (s.genre === "memoire") {
    suivi.memoire = suivi.memoire || {}; suivi.memoire[s.x.id] = { jouees: 1, meilleur: s.x.liste.length, tout: true, quand: Date.now() };
    noterFinChemin("terrain");
  } else if (s.genre === "defi") {
    suivi.defisLieu = suivi.defisLieu || {}; suivi.defisLieu[s.t + "|" + s.lieu] = { joues: 1, meilleur: 15, quand: Date.now() + compteDefisChemin++ };
    noterFinChemin("terrain");
  }
  sauvegarder();
}
let compteDefisChemin = 0;
function ouvrirLieuSansFeteChemin(t, nom) {
  if (!depenserCles(PRIX_LIEU)) return;
  suivi.lieuxOuverts = suivi.lieuxOuverts || {}; (suivi.lieuxOuverts[t] = suivi.lieuxOuverts[t] || []).push(nom);
}

// ==================================================================
// R421 (13/12/2026) — les retours et la page du lieu
// ==================================================================
// La sortie que la page d'un lieu propose : la même règle que la suite de l'Accueil (terrainChemin) : celle déjà lancée, sinon,
//   parmi les sorties ouvertes et pas faites du lieu, une sortie de saison d'abord (R413, choix 4A du 11/12), sinon l'ordre du lieu.
// R433 : avant tout, la partie commencée dans ce lieu (la règle 1 de la suite), puis la sortie que l'Accueil vient de proposer.
function sortieProposeeDuLieu(t, c) {
  const ec = cheminLu().enCours, v = sortieVisee(t, c.nom), vises = [];
  if (ec && ec.genre === "sortie") vises.push(ec.id);
  if (v) vises.push(v.id);
  for (const id of vises) {
    const z = expeditionsDuChapitre(t, c.nom).find(y => y.id === id);
    if (z && empreintesExp(z) < NB_ETAPES && (estOuverte(z) || toutDebloque())) { if (typeof noterSortieProposee === "function") noterSortieProposee(z); return z; }
  }
  const x = expeditionDuLieu(t, c);
  if (!x || expLancee(x)) { if (x && typeof noterSortieProposee === "function") noterSortieProposee(x); return x; }
  const ouvertes = expeditionsOuvertes(t);
  const libres = expeditionsDuChapitre(t, c.nom).filter(z => ouvertes.has(z.id) && empreintesExp(z) < NB_ETAPES);
  const y = libres.find(sortieDeSaison) || x;
  if (typeof noterSortieProposee === "function") noterSortieProposee(y);   // R432
  return y;
}
// 2B : une partie lancée en touchant un Défi du moment sur l'Accueil ramène à l'Accueil, où le défi se coche et le +2 se
//   récupère. La marque est posée au toucher (15, toucherDefi), prise par la partie qui démarre ensuite (45, nouvellePartie ; une
//   sortie passe d'abord par sa page), effacée quand l'Accueil se redessine. Elle ne vaut que 30 minutes.
let marqueDepuisAccueil = 0;
function marquerDepuisAccueil() { marqueDepuisAccueil = Date.now(); }
function oublierDepuisAccueil() { marqueDepuisAccueil = 0; }
function prendreDepuisAccueil() { const ok = !!marqueDepuisAccueil && Date.now() - marqueDepuisAccueil < 30 * 60000; marqueDepuisAccueil = 0; return ok; }
function partieDepuisAccueil() {
  return !!((typeof sortie !== "undefined" && sortie && sortie.depuisAccueil) || (typeof finale !== "undefined" && finale && finale.depuisAccueil));
}
// Un défi du moment atteint pendant la partie (il n'est coché qu'en revenant sur l'Accueil) : une ligne sur l'écran de fin
function ligneDefiEnPassant() {
  try {
    const t = territoireActif(), d = suivi && suivi.defis && suivi.defis[t];
    if (!d || !d.liste || typeof avanceeDefi !== "function") return "";
    const n = d.liste.filter(x => !x.reussi && SORTES_DEFI[x.sorte] && avanceeDefi(t, x) >= x.but).length;
    if (!n) return "";
    return `<p class="ch-defi-passant"><span aria-hidden="true">✓</span> ${n > 1 ? `${n} défis du moment réussis` : "Défi du moment réussi"} · +${POINTS_DEFI * n} à récupérer sur l'Accueil</p>`;
  } catch (err) { return ""; }
}
