// 33_cles.js — Les clés (étapes CL1 à CL3, 25/11/2026 ; fiche reprise_cles.md). Chargé par jeu.html avant 13_demarrage.js.
//
//   • Toutes les empreintes, de tous les territoires, remplissent une seule réserve : une clé toutes les EMPREINTES_PAR_CLE.
//   • 1 clé ouvre en avance un lieu fermé d'un territoire ouvert ; 2 clés ouvrent un territoire fermé au choix.
//   • Le chemin gratuit ne change pas (médaille d'argent → lieu suivant, R133 ; lieux terminés → territoires, R152).
//   • Les empreintes ne baissent jamais : seules les clés se dépensent.
//   Sauvegarde : suivi.cles = { n : clés en poche, reste : empreintes dans la barre « prochaine clé », vu : le plus haut total
//   d'empreintes déjà compté, annonce : true tant que le message d'arrivée (ancien joueur) n'a pas été montré }.
//   « vu » ne baisse jamais : si le total d'empreintes recule un instant (données changées), rien n'est repris ni compté deux fois.
const EMPREINTES_PAR_CLE = 100;      // R424 (choix d'Aubin du 13/12 : « 100 empreintes pour une clé, c'est plus compréhensible » ; 45 avant). Rien ne recule : les clés gagnées et la réserve (suivi.cles.reste) restent.
const PRIX_LIEU = 1, PRIX_TERRITOIRE = 2, CLES_OFFERTES = 2;

const clesTexte = n => `${n} clé${n > 1 ? "s" : ""}`;
const PICTO_CLE = `<svg class="picto-cle" viewBox="0 0 18 18" aria-hidden="true"><circle cx="6" cy="9" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9h7M14 9v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const ROND_CLE = `<svg class="rond-cle" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#E9C9A0"/><circle cx="24" cy="32" r="9" fill="none" stroke="#8A4F1C" stroke-width="3.5"/><path d="M33 32h18M45 32v7M50 32v5" stroke="#8A4F1C" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;

function nbCles() { return suivi && suivi.cles ? suivi.cles.n : 0; }
function empreintesAvantCle() { return EMPREINTES_PAR_CLE - Math.min(EMPREINTES_PAR_CLE - 1, (suivi && suivi.cles && suivi.cles.reste) || 0); }
function depenserCles(n) {
  if (!suivi || !suivi.cles || suivi.cles.n < n) return false;
  suivi.cles.n -= n;
  sauvegarder();
  return true;
}

// ---- Le compteur du haut (afficherStats, 05) ----
let clesEnVol = 0;   // les clés gagnées pas encore posées au compteur (il monte à l'arrivée de la clé)
function ouvrirCarteCles() { if (ecranTelephone()) ouvrirAtlas(); else { montrer("carte"); window.scrollTo(0, 0); } }   // R351 : l'onglet Terrain ouvre le territoire ; les clés mènent à la carte de France


// ==================================================================
// CL2 · Ouvrir un lieu avec 1 clé, un territoire avec 2 clés
// ==================================================================
function ouvrirLieuAvecCle(t, nom) {
  const c = chapitreParNom(t, nom);
  if (!c || !estLieu(c) || !territoiresOuverts().includes(t) || chapitreOuvert(t, c) || !depenserCles(PRIX_LIEU)) return false;
  suivi.lieuxOuverts = suivi.lieuxOuverts || {};
  (suivi.lieuxOuverts[t] = suivi.lieuxOuverts[t] || []).push(nom);
  sauvegarder();
  feter({ taille: "petite", etiquette: "Nouveau lieu", titre: c.nom, son: "badge",
          pop: { couleur: (TERRITOIRES[t] || {}).couleur || "#1F3A2E", image: PICTO_CLE, etiquette: "Nouveau lieu", titre: c.nom } });
  return true;
}
function ouvrirTerritoireAvecCles(t) {
  if (!territoiresOuvertsListe || !territoiresFermes().includes(t) || !depenserCles(PRIX_TERRITOIRE)) return false;
  territoiresOuvertsListe = territoiresOuverts().concat(t);
  sauvegarder();
  feterNouveauTerritoire(t);
  return true;
}
function brancherOuvrirLieu(zone, t, apres) {
  zone.querySelectorAll("[data-cle-lieu]").forEach(b => b.onclick = ev => {
    ev.stopPropagation();
    if (ouvrirLieuAvecCle(t, b.dataset.cleLieu) && apres) apres(b.dataset.cleLieu);
  });
}
// Le bouton « 2 clés » d'un territoire fermé ; texte = ce que dit le bouton
function blocOuvrirTerritoire(t, texte) {
  if (toutDebloque() || !territoiresOuvertsListe && !premierChoixEnCours) return "";
  const n = nbCles(), m = premierChoixEnCours ? 0 : PRIX_TERRITOIRE - n;   // R358 : le premier est offert
  return `<div class="cle-terr"><button type="button" class="cle-bouton" data-cle-terr="${echapper(t)}"${m > 0 ? " disabled" : ""}>${premierChoixEnCours ? "" : PICTO_CLE}<span>${texte || `Ou l'ouvrir maintenant · ${clesTexte(PRIX_TERRITOIRE)}`}</span></button>`
    + (m > 0 ? `<small>Il vous manque ${clesTexte(m)}.</small>` : "") + `</div>`;
}
function brancherOuvrirTerritoire(zone, apres) {
  zone.querySelectorAll("[data-cle-terr]").forEach(b => b.onclick = ev => {
    ev.stopPropagation();
    const t = b.dataset.cleTerr;
    if (premierChoixEnCours) { choisirPremierTerritoire(t); return; }
    if (ouvrirTerritoireAvecCles(t) && apres) apres(t);
  });
}
// Ordinateur : un lieu fermé touché (carrousel ou carte) montre le même encadré, dans un volet
function ouvrirVoletLieu(t, c, apres) {
  fermerVoletLieu();
  const v = document.createElement("div");
  v.id = "volet-lieu"; v.className = "volet-lieu";
  v.innerHTML = `<div class="vl-carte" role="dialog" aria-modal="true" aria-label="${echapper(c.nom)}"><div class="vl-photo">${imgMini(c.photo, "")}<button type="button" class="vl-fermer" aria-label="Fermer">✕</button>
      <div><small>${echapper(c.pays || "")}</small><b>${echapper(c.nom)}</b></div></div>
    <div class="vl-corps">${blocOuvrirLieu(t, c)}${avantGoutLieu(t, c)}</div></div>`;
  document.body.appendChild(v);
  v.onclick = ev => { if (ev.target === v || ev.target.closest(".vl-fermer")) fermerVoletLieu(); };
  document.addEventListener("keydown", echapVoletLieu);
  brancherOuvrirLieu(v, t, () => { fermerVoletLieu(); if (apres) apres(); });
  (v.querySelector(".cle-bouton") || v.querySelector(".vl-fermer")).focus({ preventScroll: true });
}
function echapVoletLieu(ev) { if (ev.key === "Escape") fermerVoletLieu(); }
function fermerVoletLieu() {
  document.removeEventListener("keydown", echapVoletLieu);
  const v = document.getElementById("volet-lieu");
  if (v) v.remove();
}

// ==================================================================
// CL3 · Le premier choix : tant qu'aucun territoire n'est ouvert, la carte, l'aperçu (K3) et un seul bouton
//   premierChoixEnCours : territoiresOuverts() est vide (07). suivi.premiereVisite = l'écran où l'on en est ("jouer" ou "choix"),
//   pour reprendre au même endroit si la page est rechargée ; les 2 clés ne sont données qu'une fois (offrirCles).
// ==================================================================
var premierChoixEnCours = false;
function noterPremiereVisite(ou) {
  suivi.premiereVisite = ou;
  if (brouillon && typeof brouillon.prenom === "string") suivi.prenom = brouillon.prenom.trim().slice(0, 24);
  sauvegarder();
}
function montrerPremierChoix() {
  premierChoixEnCours = true;
  noterPremiereVisite("choix");
  document.getElementById("vue-bienvenue").classList.add("cache");
  document.getElementById("vue-atlas").classList.remove("cache");
  atlasTerritoire = null; atlasLieu = null;
  afficherAtlas();
}
function quitterPremierChoix(versComment) {
  premierChoixEnCours = false;
  document.getElementById("vue-atlas").classList.add("cache");
  if (versComment) { etapeBienvenue = ECRAN_COMMENT; document.getElementById("vue-bienvenue").classList.remove("cache"); noterPremiereVisite("jouer"); afficherBienvenue(); window.scrollTo(0, 0); }   // R402 : le retour revient à « Comment jouer » (avant, R356 : au choix du mode)
}
// Étape R358 (essai R357, Notion 56.18) : le premier territoire s'ouvre sans dépenser de clé (avant : « Voici vos 2 premières clés »,
//   puis aussitôt « Ouvrir ce territoire · 2 clés » : on les dépensait sans avoir rien choisi). Les 2 clés restent pour plus tard.
// Étape R363 (57.20, choix A) : « 8 espèces communes vous sont déjà présentées » → « … vous attendent déjà, à reconnaître » :
//   elles ne sont pas encore au carnet (le compteur dit 0, à juste titre) ; on les trouve dans le carnet sous « Pour bien démarrer ».
function choisirPremierTerritoire(t) {
  if (!premierChoixEnCours || !especesDe(t).length) return;
  quitterPremierChoix(false);
  document.getElementById("vue-atlas").classList.add("cache");
  const c = lieuxDe(t)[0], n = terminerPremiereVisite(t);
  // R410 (le chemin unique) : on arrive sur l'Accueil, où la suite propose « Votre première sortie · Commencer ▶ » (avant : la page du territoire)
  montrer(typeof laSuite === "function" ? "maison" : "accueil"); window.scrollTo(0, 0);
  // R434 (1B, choix d'Aubin du 16/12) : « C'est parti pour … ! », le premier lieu, « En route ▶ » vers sa page (58)
  feter(feteDepart(t, c)); return;
}
