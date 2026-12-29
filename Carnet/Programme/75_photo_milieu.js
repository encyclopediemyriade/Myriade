// ==================================================================
// 75. RETOURS DU 19/12 AU SOIR, SESSION 3 : LA PHOTO DU MILIEU SUR L'ÉCRAN D'ARRIVÉE (R501, Notion 72.09, choix 6A ;
//   planche de la session 3, Aubin le 20/12 : « Garder tes préférences » ; fiche reprise_retours_19-12-soir_session3.md)
//
//   Avant : l'écran d'arrivée d'une sortie (htmlArrivee, 62) montrait la photo d'un animal (737 sorties sur 767).
//   Maintenant : le paysage de son milieu (colonne `milieu` d'expeditions.xlsx, 13 milieux), pris parmi les 57 photos (25 avant R711)
//   marquées « arrivee = oui » dans Données\paysages.xlsx (PAYSAGES, especes.js, gen_especes.py).
//     • plusieurs photos pour un milieu : d'abord celles dont les territoires comprennent celui de la sortie, sinon toutes
//       celles du milieu ; jamais la photo du lieu lui-même ; une par sortie, toujours la même (tirée de son identifiant) ;
//     • aucune : la photo du lieu ; sinon, comme avant, la photo de la sortie (son animal).
//   Retour en arrière : PHOTO_MILIEU = false.
// ==================================================================
let PHOTO_MILIEU = true;

function lieuDeSortie(x) {
  return x.chapitre && typeof chapitreParNom === "function" ? chapitreParNom(x.territoire, x.chapitre) : null;
}

function paysageArrivee(x) {
  const lieu = lieuDeSortie(x);
  const P = (typeof PAYSAGES !== "undefined" ? PAYSAGES : [])
    .filter(p => p.arrivee && p.milieu === x.milieu && !(lieu && lieu.photo === p.fichier));
  const ici = P.filter(p => (p.territoires || []).includes(x.territoire));
  const l = ici.length ? ici : P.filter(p => (p.territoires || []).length > 1);   // R711 : une photo d'un seul territoire (Jura, Vosges) ne sert jamais ailleurs
  if (!l.length) return null;
  let h = 0; for (const c of String(x.id)) h = (h * 31 + c.charCodeAt(0)) % 100003;
  return l[h % l.length];
}

function photoArrivee(x) {
  const avant = estRenseigne(x.photo) ? x.photo : photoEsp(vedetteDe(x));
  if (!PHOTO_MILIEU) return avant;
  const p = paysageArrivee(x);
  if (p) return p.fichier;
  const lieu = lieuDeSortie(x);
  return lieu && estRenseigne(lieu.photo) ? lieu.photo : avant;
}
