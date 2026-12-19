// ==================================================================
// 68. LA PHOTO EN GRAND : REGARDER SEULEMENT (étape R482, 19/12/2026 ; Notion 70.12, choix d'Aubin « 4A », notes 3 et 15 du 18/12 au soir)
//   Critère : « On ne répond jamais par erreur, et on sait toujours comment revenir. »
//   • Une seule photo : celle qu'on a touchée. Plus de galerie (on ne glisse plus d'une photo à l'autre) ni de « Choisir celle-ci »
//     ou « Je parie sur celle-ci » dans la vue en grand : on répond toujours sur l'écran de la question.
//   • Une croix ✕ bien visible en haut à droite ; un toucher n'importe où, Échap ou le retour du téléphone (14, R475) ferment.
//   • La loupe toujours en haut à droite de la photo, partout (aussi dans les cartes serrées du « Qui suis-je ? » à quatre noms,
//     où elle était à gauche, sur la petite photo).
//   Retour en arrière : PHOTO_SEULE = false (la galerie et « Choisir celle-ci » de R453 et R469 reviennent).
// ==================================================================
let PHOTO_SEULE = true;
document.documentElement.classList.toggle("ps482", PHOTO_SEULE);
(function () {
  const galerie = window.agrandirPhotos, une = window.agrandirPhoto;
  if (typeof une === "function") window.agrandirPhoto = function (...a) {
    const r = une.apply(this, a);
    if (PHOTO_SEULE) { const f = document.querySelector("#photo-agrandie .pa-fermer"); if (f) { f.textContent = "✕"; f.setAttribute("role", "button"); f.setAttribute("aria-label", "Fermer la photo"); } }
    return r;
  };
  if (typeof galerie === "function") window.agrandirPhotos = function (liste, k, choisir) {
    if (!PHOTO_SEULE) return galerie.apply(this, arguments);
    if (!liste || !liste.length) return;
    const p = liste[Math.max(0, Math.min(k || 0, liste.length - 1))];
    galerieAgrandie = null;   // (02 : plus rien à faire glisser, plus de bouton pour choisir)
    agrandirPhoto(p.src, p.legende || "");
    const v = document.getElementById("photo-agrandie");
    if (v) v.classList.remove("galerie", "avec-choix");
  };
})();
