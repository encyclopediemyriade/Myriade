// ==================================================================
// 76. LE DESIGN RESSERRÉ (R503, 20/12/2026 ; choix d'Aubin à 15 h 16, page « Myriade · design resserré » :
//   « Resserré · A · Vert sapin partout · arrondis doux 6 / 12 · page du lieu b · Nuit Myriade »)
//
//   Critère : le jeu reste reconnaissable du premier coup d'œil, mais devient plus net.
//     • une seule palette : 11 couleurs le jour, 8 la nuit (au lieu d'environ 450 nuances) ;
//     • trois arrondis : 6 px (petits éléments), 12 px (cartes, boutons, réponses, fenêtres, photos), rond (pilules) ;
//     • une seule police de texte, Figtree (Literata reste pour les titres) ;
//     • un seul vert pour agir : le bouton principal est vert sapin le jour, crème la nuit ;
//     • la page du lieu en « nuit Myriade » : la photo garde ses couleurs, dessous tout passe au noir chaud.
//   Tout est dans style.css, sous « html.dr » : le bloc fabriqué par Outils\fabriquer_design_resserre.py (à relancer après
//   toute retouche de style.css), puis les réglages à la main.
//   La classe « dr » est déjà sur <html> dans jeu.html (pour que l'écran d'attente et la Bienvenue l'aient tout de suite).
//   Retour en arrière : DESIGN_RESSERRE = false (et retirer class="dr" de <html> dans jeu.html).
// ==================================================================
let DESIGN_RESSERRE = true;

document.documentElement.classList.toggle("dr", DESIGN_RESSERRE);
