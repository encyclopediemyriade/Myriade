// version.js — Le numéro de version du NOUVEAU jeu (Code/Carnet, étape R341 ; copié du jeu actuel, étape ML7).
// 0.x.x : le nouveau jeu avant sa mise en ligne (lien passé aux testeurs). Changer : python Outils\changer_version.py --carnet <numéro>.
// Il s'affiche en bas de la page « À propos » et dans les fichiers de sauvegarde.
//
// À CHAQUE LIVRAISON, on change le numéro (Outils\changer_version.py le fait partout d'un coup :
// ce fichier, les « ?v=… » de jeu.html et la liste de service-worker.js).
//   1.x.x : la V1 (les animaux) ; 2.x.x sera la V2 (les plantes).
//   x.1.x : un chantier livré (une nouvelle fonction, un nouvel écran…).
//   x.x.1 : une petite correction ou un réglage.
const VERSION_JEU = "1.106.0";
const DATE_VERSION = "26/12/2026";
