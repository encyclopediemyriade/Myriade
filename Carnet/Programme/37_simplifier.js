// 37_simplifier.js — Partir en expédition : une expédition validée, le bouton qui la lance, sa porte.
// Une partie du programme du jeu, chargée par jeu.html dans l'ordre des numéros.

// ==================================================================
// Étape R402 (08/12/2026, onglet Code ; prompt_retrait_ancien_systeme.md, début du chantier 62.01) : les deux modes
//   (Découverte / Naturaliste) sont retirés. Depuis R401, les 110 lieux jouent la sortie d'apprentissage (45_sortie.js) :
//   il n'y a plus qu'une façon de faire une expédition. Ce fichier ne garde que ce qui sert encore :
//     • expeditionValidee(x) : une expédition est-elle terminée ? ;
//     • partirExp(x) et les boutons qui partent d'un toucher (R338, R339 : la page du lieu, le chemin, « Expédition suivante ») ;
//     • la porte de la page d'une expédition (« Partir en sortie »).
//   Retirés : le choix du mode à la première visite (10), « Votre mode » dans le Profil (12), « Mode … » sous le bouton d'une
//   expédition (17), les portes « Découvrir » / « Me tester », le test facultatif après une expédition finie en Découverte.
//   Une ancienne sauvegarde garde ses clés (suivi.modeJeu, suivi.valideesAvantNaturaliste, suivi.defisEnCours…) : le mode est
//   ignoré, rien n'est effacé, rien ne recule.
//   Avant : R337 (deux modes, deux portes), R338 à R340 (partir d'un toucher), R356 (le choix du mode), R365, R374.
// ==================================================================

// Une expédition est-elle validée ? Rien ne recule : tout ce qui validait une expédition avant R402 la valide encore, quel
//   que soit le mode noté dans la sauvegarde :
//     • sa sortie d'apprentissage finie (45) ;
//     • toutes ses espèces rencontrées ici (les Rencontres de l'ancien mode Découverte) ;
//     • son ancien test réussi (suivi.defisExp[id].reussi), ou validée avant un passage en Naturaliste.
function expeditionValidee(x) {
  if (!x) return false;
  if (sortieFinie(x)) return true;
  if (etapeFinieAncienne(x, 1)) return true;
  const st = suivi && suivi.defisExp && suivi.defisExp[x.id];
  return !!(st && st.reussi) || !!(suivi && suivi.valideesAvantNaturaliste && suivi.valideesAvantNaturaliste[x.id]);
}

// ---- La porte de la page d'une expédition pas encore terminée : la sortie d'apprentissage (R391) ----
function porteSortie(x) {
  const n = x.liste.length;
  return `<div class="dfx-portes"><div class="etiq-jeu">La sortie</div>
      <button type="button" class="dfx-partir" data-porte="sortie">${expLancee(x) ? "Reprendre la sortie" : "Partir en sortie"} ▶<small>Les ${n} espèces une à une, avec des questions entre elles · une erreur revient un peu plus loin</small></button><small class="dfx-gain">+${gainPrincipalMax(x)} ${PAS_SVG} · 1 par espèce, ${GAIN_FIN_EXPEDITION} à la fin</small></div>`;
}
function brancherPorteSortie(zone, x) { zone.querySelectorAll("[data-porte]").forEach(b => b.onclick = () => lancerSortie(x)); }

// ==================================================================
// Étape R338 (27/11/2026 ; choix d'Aubin « Partir · série 1 : Critère ✓ · A ») : depuis la page du lieu, le joueur part en un
//   toucher. Le bouton du lieu et chaque étape du chemin lancent la partie ; la page de l'expédition reste pour après (revoir
//   les espèces, leurs pages, refaire la sortie), et par le petit lien « Voir l'expédition » du chemin.
//   R339 : toutes les entrées vers une expédition pas encore terminée partent d'un toucher (« Expédition suivante », les Défis
//   du moment, la piste du trésor) ; une expédition validée ouvre sa page.
// ==================================================================
function partirExp(x) {
  if (!x || expeditionValidee(x)) return null;
  return { texte: expLancee(x) ? "Reprendre" : "Partir", action: () => lancerSortie(x) };   // R421 (5A) : « Reprendre » une partie quittée
}
function partirOuVoir(x) { const s = partirExp(x); if (s) s.action(); else ouvrirExpedition(x); }
// Sur une étape du chemin : la pastille de l'action (étape à suivre) et le petit lien
function actionsArretSimple(x, prochaine) {
  const s = partirExp(x);
  if (!s) return "";
  return `${prochaine ? `<span class="chemin-partir">${s.texte} ▶</span>` : ""}<span class="chemin-liens"><span class="chemin-lien" data-voir="1">Voir la sortie</span></span>`;
}
function clicArretSimple(ev, x) {
  if (ev.target.closest("[data-voir]")) { ouvrirExpedition(x); return; }
  partirOuVoir(x);
}
function allerExpedition(x) {
  if (!x) return;
  partirOuVoir(x);
}
