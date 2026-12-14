// ==================================================================
// Étape R432 (14/12/2026, chantier C, lot 4 ; choix 4A d'Aubin du 14/12 : « dans les territoires suivants, ne garder que les
//   sorties qui apportent du neuf ; le reste revient par le rendez-vous ») — LES SORTIES SANS ANIMAL NOUVEAU
//   Consigne : Claude\Reference\prompt_sorties_neuf_code.md.
//   • Le premier territoire (celui choisi à la bienvenue) garde toutes ses sorties.
//   • Dans tout autre territoire, une sortie pas encore commencée n'est proposée que si au moins une de ses espèces jouables
//     (avec photo) n'est pas encore dans le carnet du joueur. Les autres sont cachées du chemin, de la page du lieu et de la
//     suite de l'Accueil ; leurs animaux reviennent par « Vos animaux du jour » (55). Rien n'est retiré des données.
//   • Le calcul se fait à l'ouverture du lieu (ouvrirLieu, 17) et, une fois par chargement, pour un lieu pas encore commencé :
//     jamais pendant qu'on joue. Rien ne recule : une sortie commencée, finie ou déjà proposée comme « la suivante » (49) reste.
//   • Tout ce qui compte l'avancée d'un lieu (médaille, ouverture du lieu suivant, finale, site remarquable) passe par
//     expeditionsDuChapitre (17), qui ne rend que les sorties gardées. Ce qui DÉCRIT le lieu (ses espèces, ses milieux, la
//     finale, les trésors, l'Encyclopédie) lit expeditionsDuChapitreTout : toutes ses sorties.
//   • Un lieu sans aucune sortie gardée : il compte comme fait (médaille d'argent d'office une fois ouvert, le lieu suivant
//     s'ouvre), sa page dit « Vous connaissez déjà tous ses animaux » et sa finale se propose directement.
//   SORTIES_NEUF à false (ou window.ANCIEN_SUIVI, pour les anciens blocs du test) : toutes les sorties, comme avant.
// ==================================================================
let SORTIES_NEUF = !(typeof window !== "undefined" && (window.ANCIEN_SUIVI || window.TOUTES_LES_SORTIES));

// Le premier territoire du joueur : noté une fois (il ne change plus ensuite)
function premierTerritoireJoueur() {
  if (!suivi) return null;
  if (suivi.premierTerritoire) return suivi.premierTerritoire;
  const l = typeof territoiresOuvertsListe !== "undefined" && Array.isArray(territoiresOuvertsListe) ? territoiresOuvertsListe : null;
  const t = (l && l[0]) || (typeof profil !== "undefined" && profil && Array.isArray(profil.territoires) && profil.territoires[0]) || null;
  if (t) { suivi.premierTerritoire = t; sauvegarder(); }
  return t;
}
function regleNeufActive(t) {
  if (!SORTIES_NEUF || !suivi || (typeof toutDebloque === "function" && toutDebloque())) return false;
  const p = premierTerritoireJoueur();
  return !!p && t !== p;
}
// Une espèce jouable (avec photo) pas encore dans le carnet
function especeNeuvePourJoueur(e) { return estRenseigne(e.photo) && !estReconnue(e); }
function sortieApporteNeuf(x) { return x.liste.some(especeNeuvePourJoueur); }
// Une sortie qui ne se cache jamais : commencée, finie, ou déjà proposée comme « la suivante »
function sortieAcquise(x) {
  return expLancee(x) || empreintesExp(x) > 0 || (typeof expeditionCommencee === "function" && expeditionCommencee(x))
    || !!(suivi && suivi.sortiesProposees && suivi.sortiesProposees[x.id]);
}
// La suite (49) ou la page du lieu propose cette sortie : elle reste
function noterSortieProposee(x) {
  if (!x || !suivi || !x.id || !regleNeufActive(x.territoire)) return;
  suivi.sortiesProposees = suivi.sortiesProposees || {};
  if (suivi.sortiesProposees[x.id]) return;
  suivi.sortiesProposees[x.id] = 1;
  sauvegarder();
}

// ---- Les sorties cachées d'un lieu (notées dans la sauvegarde : suivi.sortiesCachees["territoire|lieu"]) ----
const cachesVusCeChargement = new Set();
function calculerSortiesCachees(t, nom) {
  const k = t + "|" + nom, l = expeditionsDuChapitreClasseur(t, nom);
  const ids = l.filter(x => !sortieAcquise(x) && !sortieApporteNeuf(x)).map(x => x.id);
  suivi.sortiesCachees = suivi.sortiesCachees || {};
  const avant = suivi.sortiesCachees[k];
  if (!Array.isArray(avant) || avant.join() !== ids.join()) { suivi.sortiesCachees[k] = ids; sauvegarder(); }   // n'écrit que ce qui change
  return ids;
}
function sortiesCacheesDuLieu(t, nom) {
  if (!regleNeufActive(t)) return null;
  const k = t + "|" + nom, avant = suivi.sortiesCachees && suivi.sortiesCachees[k];
  if (!Array.isArray(avant) || (!cachesVusCeChargement.has(k) && !lieuCommenceClasseur(expeditionsDuChapitreClasseur(t, nom)))) {
    cachesVusCeChargement.add(k);
    try { return new Set(calculerSortiesCachees(t, nom)); } catch (err) { return null; }
  }
  cachesVusCeChargement.add(k);
  return new Set(avant);
}
// À l'ouverture du lieu (17, ouvrirLieu) : le calcul est refait
function recalculerSortiesGardees(t, nom) {
  if (!regleNeufActive(t)) return;
  cachesVusCeChargement.add(t + "|" + nom);
  try { calculerSortiesCachees(t, nom); } catch (err) { /* rien ne se cache */ }
}
// La suite (49, laSuite) : avant chaque calcul, un lieu pas encore commencé se recalcule (le carnet a pu grandir depuis) ;
//   un lieu commencé ne bouge qu'à son ouverture. (Ni pendant une partie, ni sous les yeux du joueur : la suite se calcule
//   sur l'Accueil, sur la page d'un lieu fini et sur l'écran de fin.)
if (typeof laSuite === "function") {
  const laSuiteAvantR432 = laSuite;
  laSuite = function (h) { cachesVusCeChargement.clear(); return laSuiteAvantR432(h); };
}
// Appelé par expeditionsDuChapitre (17) : les sorties gardées, dans l'ordre du joueur
function sortiesGardees(t, nom, l) {
  const caches = sortiesCacheesDuLieu(t, nom);
  if (!caches || !caches.size) return l;
  return l.filter(x => !caches.has(x.id) || sortieAcquise(x));
}
function nbSortiesCachees(t, c) {
  if (!c || !regleNeufActive(t)) return 0;
  return expeditionsDuChapitreClasseur(t, c.nom).length - expeditionsDuChapitre(t, c.nom).length;
}
// Un lieu dont toutes les sorties sont cachées : tous ses animaux sont déjà au carnet
function lieuSansSortieGardee(t, c) {
  return !!c && estLieu(c) && regleNeufActive(t) && expeditionsDuChapitreClasseur(t, c.nom).length > 0 && expeditionsDuChapitre(t, c.nom).length === 0;
}
const TEXTE_TOUT_CONNU = "Vous connaissez déjà tous ses animaux";
// La petite ligne du chemin du lieu (17, cheminDuLieu)
function ligneSortiesCachees(t, c) {
  const n = nbSortiesCachees(t, c);
  if (!n) return "";
  if (lieuSansSortieGardee(t, c)) return `<p class="neuf-ligne">${TEXTE_TOUT_CONNU} : ils sont tous dans votre carnet. La finale vous attend, et vous les retrouvez dans « Vos animaux du jour ».</p>`;
  return `<p class="neuf-ligne">${n > 1 ? `${n} autres sorties de ce lieu ne montrent` : "Une autre sortie de ce lieu ne montre"} que des animaux déjà dans votre carnet : vous les retrouvez dans « Vos animaux du jour ».</p>`;
}

// Les médailles d'un lieu sans sortie gardée se notent sans fête (sinon, des fêtes en cascade sans avoir joué)
if (typeof envelopperSuivi === "function") envelopperSuivi("verifierMedaillesLieux", function (ancienne, t) {
  if (suivi && aDesLieux(t) && regleNeufActive(t)) {
    suivi.medaillesLieux = suivi.medaillesLieux || {};
    for (const c of lieuxDe(t)) if (lieuSansSortieGardee(t, c)) {
      const k = t + "|" + c.nom, m = medailleLieu(t, c);
      if (m > (suivi.medaillesLieux[k] || 0) && m < 3) { suivi.medaillesLieux[k] = m; sauvegarder(); }
    }
  }
  return ancienne.apply(this, [t]);
});
