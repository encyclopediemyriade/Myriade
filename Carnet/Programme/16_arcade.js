// 16_arcade.js — Étape 262 (24/10/2026, retours « Revoir 3 ») : l'Arcade, dans l'onglet « Plus de jeux ».
// Une partie du programme du jeu, chargée par jeu.html dans l'ordre (avant 13_demarrage.js).
//
// • Un espace à part, bien séparé du reste du jeu (fond sombre « salle de jeux ») : seulement les jeux alternatifs,
//   Duel, Espèce mystère et Portrait-robot. Rencontre et « Jouer » n'y sont plus (ils sont sur la page du territoire).
// • Un jeu = une grande carte avec sa règle en une phrase, son record et un bouton « Jouer » : un seul clic pour lancer.
// • Les espèces utilisées : par défaut le territoire où l'on est, toutes ses familles. On peut changer, dans un
//   volet replié sous les jeux (plusieurs territoires, certaines familles). Le choix est gardé à part
//   (suivi.territoiresLibres, suivi.famillesArcade) : il ne change ni le territoire où l'on est, ni « Jouer ».
// • En fin de partie, le bouton du bas ramène à l'Arcade (depuisArcade).
// Pour ajouter un jeu plus tard : ajouter sa clé dans JEUX_ARCADE et sa phrase dans REGLES_ARCADE.

// Étape R258 (Notion 24) : « Compléter le carnet » quitte la page Jeux ; il devient le bouton « Compléter sa fiche » de chaque espèce
//   (le défi du jour « Découvrir N choses nouvelles sur vos espèces » le lance toujours, sur le territoire).
// ==================================================================
// Étape R352 (29/11, choix 7A ; choix d'Aubin « Jeux du carnet · série 1 : Critère ✓ · 1C · 2A · 3A · 4A ») : les jeux du carnet.
//   Critère : « Au carnet, on joue pour le plaisir avec les espèces qu'on a rencontrées : trois jeux courts, les mêmes dans les
//   deux modes, qui se lancent d'un toucher. Ils ne valident rien et n'écrivent rien sur les pages ; on y garde ses records et
//   ses badges. Une erreur montre la bonne réponse et ne coûte rien de ce qu'on a gagné. Chaque jeu a une seule règle. »
//   • Trois jeux : Coup d'œil (les photos ou les cris, au choix avant de jouer : choix 1C, 24), le Duel (une seule règle d'écart, 08), « Qui suis-je ? » (41).
//     Espèce mystère, Portrait-robot et À l'oreille quittent le jeu (leur code reste ; 28 sert aux cris de Coup d'œil).
//   • Depuis le carnet (40) : les espèces de votre carnet (reconnues), tous territoires réunis ; retour au carnet.
//   • 4A, le mode arcade : la page « vue-arcade » devient « Mode arcade » (une ligne sous les jeux du carnet) : les trois mêmes
//     jeux avec toutes les espèces, de tous les territoires, même jamais rencontrées (l'ancien Mode Caddie), le choix des
//     territoires et des familles ; ses records sont à part (suivi.jeuxArcade) ; rien n'y compte comme rencontré.
// ==================================================================
// Étape R407 (09/12/2026, chantier 62.01, partie 3 « retrait de l'ancien Carnet ») : le mode arcade, Coup d'œil, À l'oreille
//   et l'ancien « Qui suis-je ? » n'ont plus de porte ; leur code est rangé dans Code\Archives\ (Carnet_16_arcade_avant_etapeR407.js,
//   Carnet_24_coup_doeil…, Carnet_28_oreille…, Carnet_41_qui_suis_je…). Ce fichier ne garde que ce qui sert encore ailleurs :
//   le retour au Carnet, les records du Duel (08), « Compléter votre carnet » (lancerCarnet, lancé par un Défi du moment)
//   et les petites fonctions que d'autres fichiers interrogent (jeuArcade reste toujours faux).
//   Les vieilles sauvegardes gardent leurs champs (suivi.coupDoeil, suivi.oreille, suivi.jeuxArcade…) : on les lit encore au Profil.
// ==================================================================
var jeuArcade = false;                   // R407 : toujours faux (plus de mode arcade)
var depuisArcade = false;                // la partie en cours a-t-elle été lancée depuis l'ancien écran des jeux ? (toujours faux)
function vueRetourJeux() { return "carnet"; }
function texteRetourJeux() { return "Retour au carnet"; }
function flecheRetourJeux() { return "← Carnet"; }
function quitterVersJeux() { montrer(vueRetourJeux()); window.scrollTo(0, 0); }
function etatArcade(cle) { suivi.jeuxArcade = suivi.jeuxArcade || {}; return (suivi.jeuxArcade[cle] = suivi.jeuxArcade[cle] || {}); }
function recordsDuel() { return { serie: suivi.recordSerieDuel || 0, partie: suivi.recordPartieDuel || 0 }; }
function noterRecordsDuel(serie, partie) {
  suivi.recordSerieDuel = Math.max(suivi.recordSerieDuel || 0, serie);
  suivi.recordPartieDuel = Math.max(suivi.recordPartieDuel || 0, partie);
}
// Les espèces des jeux : celles des territoires ouverts (les jeux ne posent que les espèces reconnues)
function defiJeux() { const T = territoiresArcade(); return construireDefi(T, famillesArcade(T)); }
const MINIMUM_CARNET_JEUX = 6;
function surPageJeux() { return false; }
function modeCaddie() { return false; }
function accesTout() { return false; }
// Combien d'espèces du carnet (reconnues, avec une photo) il manque dans ce choix pour ouvrir un jeu
function manqueCarnetJeux(especes) {
  return Math.max(0, MINIMUM_CARNET_JEUX - especes.filter(e => estRenseigne(e.photo) && estIdentifiee(e)).length);
}
function territoiresArcade() { return territoiresOuverts(); }   // le carnet n'a pas de frontières
function famillesArcade(T) { return famillesDe(T); }
// L'ancienne page « vue-arcade » : si on y arrive encore (onglet caché, vieille sauvegarde), on revient au Carnet
function afficherArcade() { jeuArcade = false; montrer("carnet"); }

// ---- Étape R167 / R348 : « Compléter votre carnet » (3 pages à la suite, chapitre par chapitre ; lancé par le Défi « Découvrir ») ----
function lancerCarnet() {
  const T = [territoireActif()];
  const d = construireDefi(T, famillesDe(T));
  if (!d) { afficherBulle("Aucune espèce avec ce choix"); return; }
  const etat = possibiliteJeu("carnet", d);
  if (!etat.possible) { afficherBulle(conditionJeu("carnet", etat)); return; }
  lancerTourneeCarnet(pagesRecentes(d.especes), () => { montrer("carnet"); window.scrollTo(0, 0); }, "Retour au carnet");
}
