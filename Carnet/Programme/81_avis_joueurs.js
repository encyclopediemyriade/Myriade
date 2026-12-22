// ==================================================================
// 81_avis_joueurs.js — Étape R526 (22/12/2026) : DONNER SON AVIS
//   Le formulaire existe déjà (30, ouvrirSignalement("jeu", …)) ; il était seulement dans « À propos ».
//   1. Le Profil : une ligne toujours visible sous « Les règles du jeu » : le drapeau, « Une idée, une remarque ? ».
//   2. Une seule invitation, sur l'écran de fin de la 5e sortie terminée (un joueur qui en a déjà fait plus : à sa prochaine fin
//      de sortie) : « Votre avis nous aide », « Donner mon avis » (bouton au contour) et « Plus tard ». Le bouton plein du bas
//      reste la suite. Montrée une fois, elle ne revient jamais, quelle que soit la réponse (suivi.avisInvite). Si l'écran
//      annonce déjà autre chose (un territoire, une espèce rare, une médaille, un badge), elle attend la sortie suivante.
//      Jamais dans une partie d'essai, ni hors connexion.
//   3. Venu de là, le panneau s'appelle « Votre avis sur le jeu » (au lieu de « Signaler une erreur »).
//   4. « Une remarque sur le jeu », dans « À propos », ne change pas.
//   Retour en arrière : AVIS_JOUEURS = false.
// ==================================================================
let AVIS_JOUEURS = true;
function reglerAvisJoueurs(oui) { AVIS_JOUEURS = !!oui; }
const AVIS_SORTIES = 5;          // l'invitation vient à la fin de la 5e sortie terminée
const AVIS_ATTENTE = 2500;       // une annonce qui arrive juste après (un badge, une médaille) : l'invitation se retire et attend
let avPosee = 0, avDerniereFete = 0;

function avSortiesFinies() {
  if (typeof suivi === "undefined" || !suivi || !suivi.sorties) return 0;
  return Object.values(suivi.sorties).reduce((n, s) => n + ((s && s.jouees) || 0), 0);
}
function avOuvrir() {
  if (typeof ouvrirSignalement !== "function") return;
  ouvrirSignalement("jeu", typeof casesCommunes === "function" ? casesCommunes() : {});
  const t = document.getElementById("sig-titre"); if (t) t.textContent = "Votre avis sur le jeu";
  const c = document.querySelector("#sig-panneau .sig-cadre"); if (c) c.title = "Formulaire : votre avis sur le jeu";
}
function avLigneProfil() {
  return `<button type="button" class="lien-regles av-ligne" id="av-profil">${typeof PICTO_SIGNALER !== "undefined" ? PICTO_SIGNALER : ""}<span class="av-texte">Une idée, une remarque ?</span><span aria-hidden="true">›</span></button>`;
}
function avInvitation() {
  return `<section class="av-invite" id="av-invite" aria-label="Votre avis nous aide"><b>Votre avis nous aide</b>
      <p>Une question mal posée, une idée, un écran peu clair ? Dites-le-nous en une minute.</p>
      <div class="av-boutons"><button type="button" class="av-oui" id="av-oui">Donner mon avis</button><button type="button" class="av-tard" id="av-tard">Plus tard</button></div></section>`;
}
// L'écran de fin annonce-t-il déjà autre chose ?
function avAnnonce(zone) {
  if ((typeof fileFetes !== "undefined" && fileFetes.length) || (typeof feteOuverte !== "undefined" && feteOuverte)) return true;
  if (Date.now() - avDerniereFete < 600) return true;                                        // un bandeau tout juste lancé (un badge)
  if (zone.querySelector(".et-assez, .c2-connu, .bh-fete")) return true;                     // « Assez pour ouvrir la Corse »…
  return [...zone.querySelectorAll(".pg-sert b")].some(b => /atteinte/.test(b.textContent));   // « Médaille d'argent atteinte : … s'ouvre »
}
function avFinSortie(S) {
  if (!AVIS_JOUEURS || !S || !S.fin || S.genre !== "sortie" || S.essai) return;
  if (S.avVu) {   // l'écran de fin redessiné : l'invitation y reste tant qu'on n'y a pas répondu
    const ici = S.avMontree && !document.getElementById("av-invite") ? document.querySelector("#vue-sortie .so-fin .so-corps") : null;
    if (ici) ici.insertAdjacentHTML("beforeend", avInvitation());
    return;
  }
  S.avVu = true;
  if (typeof suivi === "undefined" || !suivi || suivi.avisInvite || navigator.onLine === false || avSortiesFinies() < AVIS_SORTIES) return;
  const zone = document.getElementById("vue-sortie"), ou = zone && zone.querySelector(".so-fin .so-corps");
  if (!ou || avAnnonce(zone)) return;   // elle attend la sortie suivante
  ou.insertAdjacentHTML("beforeend", avInvitation());
  avPosee = Date.now(); S.avMontree = true;
  suivi.avisInvite = typeof aujourdhui === "function" ? aujourdhui() : true;
  sauvegarder();
}
function avRetirer() {
  const b = document.getElementById("av-invite"); if (b) b.remove();
  if (typeof sortie !== "undefined" && sortie) sortie.avMontree = false;
}

(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return AVIS_JOUEURS ? f.call(this, a, ...x) : a.apply(this, x); }; };
  env("dessinerSortie", function (a, ...x) {
    const r = a.apply(this, x), S = typeof sortie !== "undefined" ? sortie : null;
    if (S && S.fin) { try { avFinSortie(S); } catch (err) { /* rien */ } }
    return r;
  });
  // une annonce arrive juste après l'invitation : celle-ci se retire et reviendra à la fin d'une autre sortie
  env("feter", function (a, ...x) {
    avDerniereFete = Date.now();
    if (document.getElementById("av-invite") && Date.now() - avPosee < AVIS_ATTENTE) { avRetirer(); delete suivi.avisInvite; sauvegarder(); }
    return a.apply(this, x);
  });
  env("afficherPageProgression", function (a, ...x) {
    const r = a.apply(this, x);
    const regles = document.querySelector("#vue-progression .pgv > .lien-regles:not(.av-ligne)");
    if (regles && !document.getElementById("av-profil")) regles.insertAdjacentHTML("afterend", avLigneProfil());
    return r;
  });
  document.addEventListener("click", ev => {
    const b = ev.target && ev.target.closest && ev.target.closest("#av-profil, #av-oui, #av-tard");
    if (!b || !AVIS_JOUEURS) return;
    ev.preventDefault(); ev.stopPropagation();
    if (b.id !== "av-profil") avRetirer();
    if (b.id !== "av-tard") avOuvrir();
  }, true);
})();
