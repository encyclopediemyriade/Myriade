// ==================================================================
// Étape R329 (26/11, session 55.01 « Les mêmes espèces au début des lieux », choix d'Aubin du 26/11, 21 h 50 : 1B · 2C · 3A)
//   Critère : en arrivant dans un lieu, la première expédition proposée vous apprend quelque chose de nouveau ou de propre
//   à ce lieu, et une espèce déjà connue ailleurs ne vous retient jamais plus d'un écran.
//
//   1B · UN ORDRE QUI S'ADAPTE AU JOUEUR (ORDRE_ADAPTE)
//     Dans chaque lieu, le chemin (et donc la « prochaine expédition » et les 2 expéditions ouvertes à la fois) suit :
//       1. le plus d'espèces nouvelles pour ce joueur (pas encore « faites » à l'étape 1, dans tout le jeu) ;
//       2. à égalité, la plus propre au lieu : le plus d'espèces présentes dans 3 territoires au plus (d'après EXPEDITIONS) ;
//       3. à égalité encore, l'ordre du classeur (rang, puis ordre).
//     Les expéditions déjà commencées ou finies restent en tête, dans l'ordre où le joueur les a vues.
//     L'ordre est noté dans la sauvegarde (suivi.ordreLieux) et ne bouge pas sous les yeux du joueur : il est recalculé
//     à l'ouverture du lieu (ouvrirLieu) et, une fois par chargement du jeu, pour un lieu pas encore commencé.
//     Exception : le premier lieu d'un territoire, ouvert par un joueur qui n'a encore rien rencontré, garde l'ordre du
//     classeur (départ facile, cohérent avec les 8 espèces offertes, tirées dans ce même lieu) ; commencé ainsi, il le garde
//     jusqu'au bout. (Les espèces sans photo, comptées d'office, ne disent pas que le joueur a joué.)
//   R402 (08/12/2026) : la « Révision du lieu » (2C) et ses questions sous un autre angle sont retirées avec l'ancien
//     parcours : une expédition sans espèce nouvelle se joue en sortie comme les autres (« Déjà dans votre carnet »),
//     elle vient simplement en fin de lieu. Dans une ancienne sauvegarde, la liste « rev » de suivi.ordreLieux est ignorée.
//   ORDRE_ADAPTE à false = l'ordre du classeur.
// ==================================================================
let ORDRE_ADAPTE = true;      // (let : le test compare avec et sans)
const TERRITOIRES_PROPRE = 3;          // « propre au lieu » : une espèce présente dans 3 territoires au plus

// ---- 1B · l'ordre du lieu ----
let memoTerrEspece = null;
function nbTerritoiresEspece(nom) {
  if (!memoTerrEspece) {
    memoTerrEspece = new Map();
    for (const x of (typeof EXPEDITIONS !== "undefined" ? EXPEDITIONS : []))
      for (const n of x.especes) { if (!memoTerrEspece.has(n)) memoTerrEspece.set(n, new Set()); memoTerrEspece.get(n).add(x.territoire); }
  }
  return memoTerrEspece.has(nom) ? memoTerrEspece.get(nom).size : 0;
}
function especesPropres(x) { return x.liste.filter(e => nbTerritoiresEspece(e.nom_courant) <= TERRITOIRES_PROPRE).length; }
function especesNouvelles(x) { return x.liste.filter(e => !especeFaite(e, 1)).length; }
// (les espèces sans photo comptent d'office : elles ne disent pas que le joueur a déjà joué)
function rienRencontre() { return !ESPECES.some(e => estRenseigne(e.photo) && estIdentifiee(e) && especeFaite(e, 1)); }
function cleOrdreLieu(t, nom) { return t + "|" + nom; }
function lieuCommenceClasseur(l) { return l.some(x => expLancee(x) || empreintesExp(x) > 0); }

let ordreEnCalcul = false;
const ordresVusCeChargement = new Set();
function calculerOrdreLieu(t, nom, data) {
  const k = cleOrdreLieu(t, nom), avant = suivi.ordreLieux && suivi.ordreLieux[k];
  const indexClasseur = new Map(data.map((x, i) => [x.id, i]));
  // le départ facile reste acquis une fois le lieu commencé en débutant ; sinon il se décide maintenant
  let depart = !!(avant && avant.depart && lieuCommenceClasseur(data));
  if (!depart) { const c = chapitreParNom(t, nom); depart = !!c && estLieu(c) && lieuxDe(t)[0] === c && rienRencontre(); }
  let ids;
  if (!ORDRE_ADAPTE || depart) ids = data.map(x => x.id);
  else {
    const rangAvant = new Map(((avant && avant.ids) || []).map((id, i) => [id, i]));
    const pos = x => rangAvant.has(x.id) ? rangAvant.get(x.id) : 1000 + indexClasseur.get(x.id);
    const fixes = data.filter(x => expLancee(x) || empreintesExp(x) > 0).sort((a, b) => pos(a) - pos(b));
    const reste = data.filter(x => !fixes.includes(x));
    const n = new Map(reste.map(x => [x.id, especesNouvelles(x)]));
    const autres = reste.sort((a, b) =>
      n.get(b.id) - n.get(a.id) || especesPropres(b) - especesPropres(a) || indexClasseur.get(a.id) - indexClasseur.get(b.id));
    ids = [...fixes, ...autres].map(x => x.id);
  }
  suivi.ordreLieux = suivi.ordreLieux || {};
  suivi.ordreLieux[k] = { ids, depart };
  sauvegarder();
  return suivi.ordreLieux[k];
}
// L'ordre noté du lieu (calculé s'il manque, ou une fois par chargement pour un lieu pas encore commencé)
function ordreLieu(t, nom, data, forcer) {
  if (!suivi || ordreEnCalcul) return null;
  const k = cleOrdreLieu(t, nom);
  let o = suivi.ordreLieux && suivi.ordreLieux[k];
  const complet = o && data.every(x => o.ids.includes(x.id)) && o.ids.length === data.length;
  const premiereFois = !ordresVusCeChargement.has(k);
  if (forcer || !complet || premiereFois) {
    ordresVusCeChargement.add(k);
    ordreEnCalcul = true;
    try { if (forcer || !complet || !lieuCommenceClasseur(data)) o = calculerOrdreLieu(t, nom, data); }
    catch (err) { o = null; }
    finally { ordreEnCalcul = false; }
  }
  return o || null;
}
// Appelé par expeditionsDuChapitre (17) : la liste du classeur, rangée dans l'ordre du joueur
function rangerLieu(t, nom, data) {
  if (!ORDRE_ADAPTE) return data;
  const o = ordreLieu(t, nom, data);
  if (!o) return data;
  const i = new Map(o.ids.map((id, j) => [id, j]));
  return data.slice().sort((a, b) => (i.has(a.id) ? i.get(a.id) : 999) - (i.has(b.id) ? i.get(b.id) : 999));
}
// À l'ouverture du lieu : l'ordre est recalculé (rien ne bouge ensuite tant que le joueur y joue)
function recalculerOrdreLieu(t, nom) {
  if (!ORDRE_ADAPTE || !suivi) return;
  ordreLieu(t, nom, expeditionsDuChapitreClasseur(t, nom), true);
}





