// ==================================================================
// 65. « CONNU » = RECONNU DU PREMIER COUP DEUX JOURS DIFFÉRENTS (étape R470, 18/12/2026 ; Notion 68.03, choix d'Aubin « 2A »)
//   Critère : « un joueur qui reconnaît vraiment un animal voit le nombre de connus monter, sans qu'un seul coup de chance
//   suffise. » Avant (R429) : connu = retrouvé trois fois dans « Vos animaux du jour ».
//   • Un animal devient connu quand il a été reconnu du premier coup deux jours différents, n'importe où : sortie, finale, défi
//     du lieu, « De mémoire », « Vos animaux du jour » (et les retrouvailles, le site remarquable). Compte : une question pour le
//     reconnaître (photo, « Où est… ? », silhouette, cri, repère, « Le reconnaissez-vous ici ? »), « De mémoire », un « Qui
//     suis-je ? » trouvé, une question de « Vos animaux du jour ». Les questions de découverte (« Vous la connaissez ? », le
//     pari) ne comptent pas : elles portent sur un animal jamais vu. « Du premier coup » : pas après une erreur sur lui dans la
//     même partie. Jamais en essai.
//   • Rien ne recule : un animal déjà connu (l'ancienne règle comprise) le reste.
//   • Rattrapage des sauvegardes (une fois) : les notes de terrain gardent le jour et « reconnue » (au moins une bonne réponse
//     pour la reconnaître ; les enquêtes à part) : chaque jour noté compte. « Vos animaux du jour » ne gardait pas ses jours :
//     un animal retrouvé deux fois ou plus y est connu (deux séances = deux jours) ; retrouvé une fois, il compte pour un jour
//     s'il n'en a pas d'autre.
//   • « Vos animaux du jour » garde son rôle : il fait revoir les animaux pas encore connus, ceux reconnus un seul jour d'abord.
//   • En haut de l'écran, « K connus » ne s'affiche qu'à partir d'un animal connu (demande d'Aubin, 15 h 39) ; le premier est
//     salué par la voix du jeu (moment « animal connu », R437), sans carte de fête.
//   Sauvegarde : suivi.connu2 = { j: { nom: [jours AAAA-MM-JJ] }, k: { nom: jour où il est devenu connu }, r: jour du rattrapage }.
//   Retour en arrière : CONNU_DEUX_JOURS = false (la règle des trois retrouvailles revient ; ce qui est noté ici reste).
// ==================================================================
let CONNU_DEUX_JOURS = true;
const C2_GENRES = new Set(["sortie", "finale", "defi", "memoire", "rdv", "retour", "site"]);
function c2Lu() { return (typeof suivi !== "undefined" && suivi && suivi.connu2) || null; }
function c2Suivi() {
  if (!suivi.connu2) suivi.connu2 = { j: {}, k: {} };
  const c = suivi.connu2; c.j = c.j || {}; c.k = c.k || {};
  if (!c.r) c2Rattraper(c);
  return c;
}
function c2Jour() { return typeof rdvJour === "function" ? rdvJour() : aujourdhui(); }
// L'ancienne règle (R429) : retrouvé RDV_CONNU fois dans « Vos animaux du jour »
function c2AncienConnu(e) { return typeof niveauRdv === "function" && niveauRdv(e) >= RDV_CONNU; }
function c2Rattraper(c) {
  c.r = c2Jour();
  try {
    for (const e of (typeof especesDuCarnet === "function" ? especesDuCarnet() : [])) {
      const nom = e.nom_courant, jours = new Set();
      for (const n of (notesTerrain && notesTerrain[nom]) || []) if (n[2] !== "E" && (n[4] & NOTE_RECONNUE) && n[3]) jours.add(dateDeJour(n[0]).iso);
      const niv = typeof niveauRdv === "function" ? niveauRdv(e) : 0;
      if (niv === 1 && !jours.size) jours.add("rdv");
      if (jours.size) c.j[nom] = [...jours].sort().slice(-3);
      if (!c.k[nom] && (jours.size >= 2 || niv >= 2)) c.k[nom] = c.r;
    }
  } catch (err) { /* un rattrapage manqué n'empêche rien : les jours se comptent à partir d'aujourd'hui */ }
}
function c2Jours(e) { const c = c2Lu(); return e && c && c.j[e.nom_courant] ? c.j[e.nom_courant].length : 0; }
function c2Connu(e) { if (!e || typeof suivi === "undefined" || !suivi) return false; const c = c2Suivi(); return !!c.k[e.nom_courant] || c2AncienConnu(e); }
// Un animal reconnu du premier coup aujourd'hui ; vrai s'il devient connu à l'instant
function c2Noter(e) {
  if (!e || !estReconnue(e)) return false;
  const c = c2Suivi(), nom = e.nom_courant, j = c2Jour(), l = c.j[nom] = c.j[nom] || [];
  if (c.k[nom] || c2AncienConnu(e)) return false;
  if (!l.includes(j)) { l.push(j); if (l.length > 3) l.splice(0, l.length - 3); }
  if (l.length < 2) return false;
  c.k[nom] = j;
  return true;
}
// La réponse qui vient d'être donnée (appelé au dessin qui la suit)
function c2Compte(S, s) {
  if (!C2_GENRES.has(S.genre) || S.essai || s.decouverte) return false;
  if (s.type === "question" || s.type === "memoire" || s.type === "rdv") return true;
  return s.type === "fait" && s.forme === "qsj";
}
function c2Reponse(S, s) {
  if (!c2Compte(S, s) || !s.e) return;
  S.c2Rates = S.c2Rates || new Set();
  const nom = s.e.nom_courant;
  if (!s.juste) { S.c2Rates.add(nom); return; }
  if (S.c2Rates.has(nom)) return;
  if (c2Noter(s.e)) { s.c2Devenu = true; S.c2Nouveaux = (S.c2Nouveaux || 0) + 1; sauvegarder(); if (typeof afficherStats === "function") afficherStats(); }
}
function c2Phrase(s) {
  const v = typeof direVoix === "function" ? direVoix("animal_connu", { e: s.e, nombre: nbConnues() <= 1 ? "premier" : "suivant" }) : null;
  return v && v.texte ? v.texte : `${LeNom(s.e)} vous est maintenant ${connuMot(s.e)}.`;
}
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return CONNU_DEUX_JOURS ? f.call(this, a, ...x) : a.apply(this, x); }; };
  env("estConnue", (a, e) => c2Connu(e));
  env("nbConnues", () => rdvAnimaux().filter(c2Connu).length);
  env("rdvAVoir", (a, nom, jour) => { const e = especeParNom(nom); return !(e && c2Connu(e)) && a(nom, jour); });
  // « Vos animaux du jour » : les animaux pas encore connus, ceux reconnus un seul jour d'abord
  env("rdvDuJour", (a, jour = rdvJour()) => {
    rdvRecenser();
    return rdvAnimaux().filter(e => rdvAVoir(e.nom_courant, jour))
      .sort((x, y) => (Math.min(1, c2Jours(y)) - Math.min(1, c2Jours(x))) || (niveauRdv(y) - niveauRdv(x)) || (rdvHasard(x.nom_courant) - rdvHasard(y.nom_courant))).slice(0, RDV_PAR_JOUR);
  });
  env("voixConnu", (a, s) => !VOIX_DU_JEU || !s || !s.c2Devenu ? "" : (s.voixConnu === undefined ? (s.voixConnu = c2Phrase(s)) : s.voixConnu));
  env("ligneProgressionRdv", (a, s) => {
    const e = s.e, il = ilElle(e), con = connuMot(e);
    if (s.c2Devenu) return echapper(voixConnu(s) || c2Phrase(s));
    if (!s.juste) return "Retour demain.";
    return `Reconnu${estNomMasculin(e) ? "" : "e"} du premier coup aujourd'hui. Un autre jour encore, et ${il} vous sera ${con}.`;
  });
  // la page d'une espèce et le Carnet
  env("ligneConnue", (a, e) => {
    if (!e || !estReconnue(e)) return "";
    if (c2Connu(e)) return majuscule(connuMot(e));
    return c2Jours(e) ? `reconnu${estNomMasculin(e) ? "" : "e"} un jour du premier coup` : "";
  });
  // en haut de l'écran : « K connus » seulement à partir d'un animal connu
  env("afficherStats", (a, ...x) => {
    a.apply(this, x);
    if (typeof SUIVI_SIMPLE === "undefined" || !SUIVI_SIMPLE || nbConnues() > 0) return;
    const st = document.getElementById("stats"), k = st && st.querySelector(".ss-connus"), b = st && st.querySelector(".pastille-carnet");
    if (k) k.remove();
    if (b) b.setAttribute("aria-label", `${texteRencontres(nbRencontres())} : ouvrir votre carnet`);
  });
  // la réponse est notée au dessin qui la suit ; un animal qui devient connu (hors « Vos animaux du jour », qui le dit dans sa
  //   ligne de progression) : la voix du jeu sous la réponse
  env("dessinerSortie", (a, ...x) => {
    const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
    if (S && s && !s.c2Fait && s.juste !== undefined && s.juste !== null && (S.choisi !== null || s.phase === "ecrit")) { s.c2Fait = true; try { c2Reponse(S, s); } catch (err) { /* rien */ } }
    const r = a.apply(this, x);
    if (S && s && s.c2Devenu && s.type !== "rdv") {
      const z = document.querySelector("#vue-sortie .so-fb") || document.querySelector("#vue-sortie .so-corps");
      if (z && !z.querySelector(".c2-connu")) z.insertAdjacentHTML("beforeend", `<small class="rdv-prog connu c2-connu">${echapper(s.voixConnu || (s.voixConnu = c2Phrase(s)))}</small>`);
    }
    return r;
  });
})();
