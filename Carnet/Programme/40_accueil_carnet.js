// 40_accueil_carnet.js — L'Accueil-carnet et les trois onglets Carnet · Terrain · Profil (étape R351, 29/11/2026).
// Une partie du programme du nouveau jeu, chargée par jeu.html juste avant 13_demarrage.js.
//
// Choix d'Aubin « Accueil-carnet · série 1 : Critère ✓ · 1A · 2A · 3A · 4A » (https://claude.ai/artifact/MzksaqdgHNNuLTYH4sLF9r).
//   Critère : « En ouvrant le jeu, on retrouve son carnet tel qu'on l'a laissé : ce qu'on y a appris, ce qui reste à compléter,
//   et d'un geste on repart sur le terrain. Trois onglets, les mêmes sur téléphone et sur ordinateur : le Carnet pour ce qu'on
//   sait, le Terrain pour aller rencontrer, le Profil pour soi et les réglages. Aucun écran d'aujourd'hui ne se perd : chacun est
//   à deux touchers au plus de son onglet. »
//   1A le carnet ouvert : « Votre carnet » (pages, choses apprises), « À compléter », « Repartir », vos pages par famille, les jeux
//      du carnet (leur place ; les jeux eux-mêmes sont refaits en R352) ;
//   2A l'onglet Terrain ouvre la page du territoire où l'on est (la France est à un toucher) ;
//   3A les rendez-vous du jour (espèce du jour, Défis du moment, « En ce moment près de chez vous ») sont dans le Carnet,
//      sous « Aujourd'hui » (ils quittent la page du territoire) ;
//   4A sur ordinateur, les onglets en haut et le carnet en deux colonnes (à gauche ce qu'on sait, à droite repartir et aujourd'hui).
// L'Accueil-carnet occupe l'ancienne page d'accueil du téléphone (#vue-maison, vue « maison »), maintenant aussi sur ordinateur ;
// ses morceaux « Repartir » et « Aujourd'hui » sont ceux de cette ancienne page (15_territoire.js).
// Les anciens onglets Encyclopédie, Jeux et À propos restent dans la page (le programme s'en sert) mais sont cachés.

//
// Étape R369 (03/12/2026, retours du 02/12 au soir, note 4 ; choix d'Aubin du 03/12, 12 h 51 : « Je suis OK avec tout ce que tu proposes »).
//   Critère : « En ouvrant le jeu, on arrive sur un Accueil où l'on se pose : en un écran de téléphone, sans défiler, on voit l'espèce
//   du jour, où l'on en est, et par où repartir. Le Carnet est un autre endroit, qui ne contient que ce qu'on a appris (ses pages, ses
//   planches) et les jeux qui servent à le compléter. Aucun bloc n'est à la fois dans l'Accueil et dans le Carnet. »
//   Quatre onglets : Accueil (#vue-maison, vue « maison ») · Carnet (#vue-carnet, vue « carnet ») · Territoires (l'ancien Terrain) · Profil.
//   L'Accueil : l'espèce du jour, « Où vous en êtes » (chiffres + Repartir), « N pages à compléter » qui mène au Carnet, les Défis du
//   moment, « En ce moment près de chez vous ». Le Carnet : à compléter, vos pages par famille, les jeux du carnet (refaits en R370).
//
// Étape R379 (04/12/2026, retours du 04/12, note 13 ; choix d'Aubin du 04/12, 20 h 11 : Accueil A « L'Accueil d'avant + le carnet »,
//   maquette https://claude.ai/artifact/TgHJsxmTJUUwoba9UtBXt8).
//   Critère : « Sur un écran de téléphone, sans défiler, on voit l'espèce du jour en grand, où l'on en est en une seule ligne, par où
//   repartir (un bandeau avec la photo du lieu) et le carnet à compléter avec 2 ou 3 vignettes d'espèces. Les défis et « En ce moment
//   en Camargue » viennent dessous. Même allure que l'Accueil d'avant. » (l'Accueil d'avant = celui de R248, 17/11)
//   De haut en bas : « Bonjour », la date, une ligne « N pages au carnet · N territoire(s) » ; l'espèce du jour en grand ; le bandeau
//   « Reprendre » (petite photo du lieu, « Reprendre · N / M expéditions », le lieu, ▶ ; avant toute expédition « Votre aventure
//   commence ici ») ; la ligne du carnet (2 ou 3 vignettes rondes, « N pages à compléter », les noms, « Compléter » ; cachée s'il
//   n'y a rien à compléter) ; puis les Défis du moment et « En ce moment en Camargue ». L'encart « Où vous en êtes » disparaît.

// L'onglet allumé pour chaque vue (07_parties.js, montrer)
const VUES_CARNET = ["carnet", "arcade", "coupdoeil", "oreille", "quisuisje"];   // R380 : l'encyclopédie et les pages ont leur onglet
const VUES_ENCYCLOPEDIE = ["encyclopedie", "espece"];   // R352 : + « Qui suis-je ? » ; R369 : « maison » devient l'Accueil
const VUES_PROFIL = ["progression", "apropos", "regles"];
// R377 (note 10a du 04/12) : une Rencontre lancée depuis l'Accueil (l'espèce du jour) garde l'onglet Accueil allumé
//   (avant : « Territoires », comme toute Rencontre) ; oublié dès qu'on revient à un écran hors partie
let ongletDepart = null;
function ongletDeVue(vue, jeu) {
  if (!jeu) ongletDepart = null; else if (ongletDepart) return ongletDepart;
  if (vue === "maison") return "accueil";   // R369
  if (vue === "sortie" && typeof enquete !== "undefined" && enquete) return "carnet";   // R404 : une enquête (46) est un jeu du Carnet
  if (vue === "sortie" && typeof sortie !== "undefined" && sortie && sortie.genre === "retour") return "accueil";   // R413 : les retrouvailles (50)
  if (VUES_ENCYCLOPEDIE.includes(vue)) return "carnet";   // R410 (5A) : « Vos pages » sont dans le Carnet (R380 à R409 : un onglet Encyclopédie)
  if (VUES_CARNET.includes(vue) || (jeu && typeof modeLibre !== "undefined" && modeLibre)) return "carnet";
  if (VUES_PROFIL.includes(vue)) return "profil";
  if (jeu && typeof tourneeCarnet !== "undefined" && tourneeCarnet) return "carnet";   // R385 : « Compléter votre carnet » / « Finir sa page » (avant : Territoires allumé sur l'écran de fin)
  return "terrain";   // territoire, carte, lieu, expédition, Rencontre, test…
}

// Les espèces du carnet (celles qui ont une page : reconnues), et ce qu'on y a appris
function especesDuCarnet() { return ESPECES.filter(estReconnue); }
function chosesApprises(liste) {
  let n = 0;
  for (const e of liste) for (const a of avanceeChapitresPage(e)) n += a.trouvees.length;
  return n;
}
function textePluriel(n, mot, motPluriel) { return `${nombre(n)} ${n > 1 ? (motPluriel || mot + "s") : mot}`; }

// « À compléter » : les pages des espèces rencontrées le plus récemment d'abord (même règle que la fin d'expédition, R348)
function blocACompleter(carnet) {
  if (!carnet.length) return `<section class="cn-bloc cn-completer cn-vide" aria-label="À compléter">
      <span class="cn-eti">Pour commencer</span>
      <p>Votre carnet est vide pour l'instant. Partez sur le terrain pour y écrire vos premières pages.</p>
      <button type="button" class="cn-lien" id="cn-vers-terrain">Vos territoires <span aria-hidden="true">›</span></button></section>`;
  const pages = pagesRecentes(carnet);
  if (!pages.length) return `<section class="cn-bloc cn-completer" aria-label="À compléter">
      <span class="cn-eti">À compléter</span>
      <p>Vos pages sont à jour : le reste se découvre sur le terrain.</p></section>`;
  const n = Math.min(PAGES_PAR_TOURNEE, pages.length), ch = chapitreCommun(pages);
  return `<section class="cn-bloc cn-completer" aria-label="À compléter">
      <span class="cn-eti">À compléter</span>
      <div class="fc-vign cn-vign">${pages.slice(0, 8).map(vignettePage).join("")}${pages.length > 8 ? `<span class="fc-plus">+${pages.length - 8}</span>` : ""}</div>
      <p class="cn-compte">${textePages(pages.length)} à compléter${ch ? ` · <i>${ch}</i> d'abord` : ""}</p>
      <button type="button" class="cdo-suivant fc-go cn-go" id="cn-completer">Compléter votre carnet ▶<small>${textePages(n)} · environ ${minutesPages(n)} min</small></button>
    </section>`;
}

// « Repartir » : le premier jour, « Votre aventure commence ici » ; ensuite le bandeau « Reprendre » du lieu, avec les nouveautés
//   de l'expédition à suivre (R350) et « N espèces nouvelles pour vous ici » du territoire
function blocRepartir(t) {
  const premiere = blocPremiereExpedition(t);
  if (premiere) return { html: `<section class="cn-repartir" aria-label="Repartir">${premiere}</section>`, premiere: true };
  const lieu = lieuAReprendre(t), x0 = lieu && typeof expeditionDuLieu === "function" ? expeditionDuLieu(t, lieu) : null;
  const nouv = x0 && !expeditionCommencee(x0) && typeof htmlNouveautes === "function" ? htmlNouveautes(x0) : "";
  const n = nouvellesTerritoire(t);
  const terr = !n.total ? "" : n.nouvelles ? `${echapper(t)} · ${textePluriel(n.nouvelles, "espèce nouvelle", "espèces nouvelles")} pour vous ici`
                               : `${echapper(t)} · toutes ses espèces sont déjà dans votre carnet`;
  // R369 : le bandeau s'écrit dans « Où vous en êtes » (blocOuVousEnEtes) ; ici, seulement les nouveautés de l'expédition à suivre
  // (R379 : blocRepartir n'est plus appelée ; l'Accueil a son bandeau, bandeauAccueil, lui-même remplacé en R387 par deux boutons. Gardée pour mémoire.)
  return { html: "", nouv: x0 && nouv ? `<b>${echapper(x0.titre)}</b> · ${nouv}` : "", terr, premiere: false };
}

// « Vos pages par famille » : un bouton par famille qui a au moins une page ; il ouvre l'encyclopédie sur cette famille
function blocFamilles(carnet) {
  if (!carnet.length) return "";
  const tuiles = Object.keys(CLASSES).map(cle => ({ cle, n: carnet.filter(e => e.onglet === cle).length })).filter(f => f.n);
  return `<section class="cn-familles" aria-label="Vos pages par famille">
      <h2 class="cn-titre">Vos pages par famille</h2>
      <div class="cn-fam-liste">${tuiles.map(f => `<button type="button" class="cn-fam" data-famille="${f.cle}" style="--couleur-classe:${CLASSES[f.cle].couleur}">
          <svg viewBox="0 0 52 52" aria-hidden="true"><circle class="fond" cx="26" cy="26" r="20"/><g class="silhouette" transform="translate(13.5 13.5) scale(0.52)">${SILHOUETTES[f.cle] || ""}</g></svg>
          <span><b>${nombre(f.n)}</b> ${echapper(CLASSES[f.cle].nom)}</span></button>`).join("")}</div>
      <button type="button" class="cn-lien" id="cn-toutes">Toutes vos pages <span aria-hidden="true">›</span></button>
    </section>`;
}

// R407 (choix 8A du 08/12, retrait de l'ancien Carnet) : « Les jeux du carnet » (R352, R370 : blocJeuxCarnet) sont retirés.

// R371 : un jeu du carnet écrit sur la page ce qu'il vient de demander et que le joueur a trouvé.
//   Seulement une espèce du carnet, une case d'un chapitre (pas l'allure), pas encore trouvée ; jamais en mode arcade.
//   Rend le nom du chapitre où la case s'est écrite (ou "" si rien ne s'est écrit). Pas d'empreintes en plus.
function noterDepuisJeu(e, champ) {
  if (!e || !champ || (typeof jeuArcade !== "undefined" && jeuArcade) || !estReconnue(e)) return "";
  const ch = chapitreDeCase(champ);
  if (!ch || ch === CHAPITRE_ALLURE || !(casesDuChapitrePage(e, ch).includes(champ) || casesEnPlusChapitrePage(e, ch).includes(champ)) || caseTrouvee(e, champ)) return "";
  acquerir(e, champ);
  if (typeof noterChoseCarnet === "function") noterChoseCarnet(e, champ);   // R422 : comptée en fin de partie, « Nouveau » dans le Carnet (53)
  sauvegarder();
  if (typeof noterReponseQuiReste === "function") { try { noterReponseQuiReste(e, champ); } catch (err) { /* rien */ } }
  return nomChapitrePage(ch);
}
function ligneNoteJeu(chapitre, plusieurs) {
  return chapitre ? `<span class="jc-note">✎ Noté sur ${plusieurs ? "leurs pages" : "sa page"} · ${echapper(chapitre)}</span>` : "";
}

// R369 : retour au Carnet (après « Compléter votre carnet », un jeu du carnet…)
function retourAuCarnet() { montrer("carnet"); window.scrollTo(0, 0); }

// R379 : où l'on en est, en une seule ligne (remplace l'encart « Où vous en êtes » de R369)
function ligneOuOnEnEst(carnet) {
  const n = carnet.length, nt = typeof territoiresOuverts === "function" ? territoiresOuverts().length : 1;
  return `${n ? `<b>${textePages(n)} au carnet</b>` : "Aucune page au carnet pour l'instant"} · ${textePluriel(nt, "territoire")}`;
}
// R387 (retours du 05/12, notes 5 et 6 ; choix d'Aubin du 05/12, vers 18 h 05 : 6a, 6b) : deux petits boutons côte à côte,
//   juste le libellé, à la place du bandeau « Reprendre » (photo du lieu) et de la ligne du carnet (vignettes) de R379.
//   « ▶ Reprendre l'expédition » fait comme la flèche ▶ de l'ancien bandeau (suiteDuLieu : l'expédition à suivre, la finale
//   si elle attend) ; avant toute expédition, il dit « ▶ Commencer l'aventure ». « Compléter le carnet » ouvre l'onglet Carnet ;
//   s'il n'y a aucune page à compléter, il dit « Votre carnet ». Les deux restent toujours là (la page ne saute pas).
function debutAventure(t, lieu) {
  if (!lieu) return aucuneExpeditionTerminee();
  return aucuneExpeditionTerminee() && !expeditionsDuChapitre(t, lieu.nom).some(y => expeditionCommencee(y));
}
// R389 (retours du 06/12, note 4 ; choix d'Aubin du 06/12, 19 h 14 : 2A ; revient sur 6a du 05/12) : deux GRANDES cartes côte à côte,
//   chacune avec un picto et une ligne qui dit où elle mène. Critère : « En arrivant sur l'Accueil, sans défiler, on voit d'abord
//   par où repartir : deux actions, chacune avec un pictogramme et une ligne qui dit où elle mène. »
//   L'expédition en vert plein (picto carte, comme l'onglet Territoires) : « Reprendre » (« Commencer » avant toute expédition) et
//   le nom du lieu ; le carnet en clair à bord vert (picto carnet, comme l'onglet Carnet) : « Le carnet » et « N pages à compléter ».
//   Actions et cas limites de R387 inchangés (mêmes identifiants, mêmes actions).
const PICTO_ACC_CARTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4z"/><path d="M9 4v14M15 6v14"/></svg>';
const PICTO_ACC_CARNET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5H11"/><path d="M3.5 8h3M3.5 12h3M3.5 16h3"/><path d="M9 8h5M9 11.5h3"/><path d="M19 10.5l2 2-6.5 6.5-2.6.6.6-2.6z"/></svg>';
function boutonsAccueil(t, carnet) {
  const lieu = lieuAReprendre(t);
  const ouRep = lieu ? lieu.nom : t;
  // R409 (Q3 a) : plus de « N pages à compléter » ici (une page se lit d'emblée ; le compte « choses comprises » est dans le Carnet)
  const ouCpl = carnet.length ? (typeof ENQUETES_AU_CARNET === "undefined" || ENQUETES_AU_CARNET ? "Pages et enquêtes" : "Les pages de vos animaux") : "Vide pour l'instant";
  return `<nav class="acc-raccourcis acc-cartes" aria-label="Par où repartir">
      <button type="button" class="acc-racc acc-carte-exp" id="acc-reprendre"><span class="acc-picto">${PICTO_ACC_CARTE}</span>
        <b>${debutAventure(t, lieu) ? "Commencer" : "Reprendre"} <span aria-hidden="true">▶</span></b><small>${echapper(ouRep || "")}</small></button>
      <button type="button" class="acc-racc acc-carte-cn" id="acc-completer"><span class="acc-picto">${PICTO_ACC_CARNET}</span>
        <b>Le carnet</b><small>${ouCpl}</small></button></nav>`;
}
function brancherBoutonsAccueil(t) {
  const versTerritoire = () => { montrer("accueil"); if (typeof dessinerCouverture === "function") dessinerCouverture(); window.scrollTo(0, 0); };
  document.getElementById("acc-reprendre").onclick = () => {
    const lieu = lieuAReprendre(t), sl = lieu ? suiteDuLieu(t, lieu) : null;
    if (sl) sl.action(); else if (lieu) ouvrirLieu(t, lieu.nom); else versTerritoire();
  };
  document.getElementById("acc-completer").onclick = retourAuCarnet;
}

// L'Accueil (vue « maison ») — R369 : se poser, l'espèce du jour, où l'on en est, par où repartir ; R379 : l'Accueil A
function dessinerMaison() {
  const zone = document.getElementById("vue-maison");
  if (!zone) return;
  if (typeof oublierDepuisAccueil === "function") oublierDepuisAccueil();   // R421 (2B) : de retour à l'Accueil
  const t = territoireActif();
  const p = typeof prenomJoueur === "function" ? prenomJoueur() : "";
  const date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/(^|\s)1(?=\s)/, "$11er");   // R360 : « mardi 1er décembre »
  const carnet = especesDuCarnet();
  // R387 (notes 5 et 6 du 05/12) : la ligne « où l'on en est », les deux boutons ; puis l'espèce du jour et les Défis à la suite
  //   (sur ordinateur, côte à côte) ; puis En ce moment
  // R410 (10/12/2026, chantier 62.06 ; choix d'Aubin du 09/12, 20 h 46 : 1A · 3B · 4C) : le chemin unique.
  //   De haut en bas : « Bonjour », la date ; l'espèce du jour en grand (4C : « La rencontrer › » en lien) ; LA SUITE (1A : une
  //   seule grande carte, le seul bouton plein de l'écran, 49_chemin.js), « Ensuite : … » et « Choisir autre chose » ; les Défis
  //   du moment en entier (3B) ; « En ce moment … ». Les deux cartes de R389 et la ligne « N pages au carnet » disparaissent
  //   (boutonsAccueil et ligneOuOnEnEst ne sont plus appelées ; gardées pour mémoire).
  // R466 (T1A) : la suite en premier (chez un joueur qui revient, l'espèce du jour et « Vos animaux du jour » la poussaient sous la barre)
  const enHaut = typeof choixR466 === "function" && choixR466("suiteEnHaut");
  zone.innerHTML = `<div class="mai-page acc-page ch-page">
      <header class="acc-tete"><h1>${p ? `Bonjour ${echapper(p)}` : "Bonjour"}</h1><p>${date.charAt(0).toUpperCase() + date.slice(1)}</p></header>
      <div class="acc-grille ch-grille">
        <div class="acc-col acc-gauche">${enHaut ? blocSuiteAccueil() : ""}<section class="mai-jour-grand acc-jour" id="mai-jour"></section>
          ${typeof blocRendezVous === "function" ? blocRendezVous() : ""}${/* R429 : « Vos animaux du jour », au-dessus de la suite (55) */ ""}
          ${enHaut ? "" : blocSuiteAccueil()}</div>
        <div class="acc-col acc-droite"><section class="mai-defis" id="mai-defis"></section>
          <section class="mai-moment" id="mai-moment"></section></div>
      </div>
    </div>`;
  brancherSuiteAccueil();
  if (typeof brancherRendezVous === "function") brancherRendezVous();   // R429 (55)
  dessinerDefisMaison(t);
  dessinerTuileJour();
  dessinerEnCeMomentMaison(t);
  if (avantProchainTerritoire() === 0) setTimeout(verifierOuverture, 300);   // étape R152 : palier atteint → le territoire s'ouvre
}

// Le Carnet (vue « carnet ») — R369 : ce qu'on a appris et les jeux pour le compléter (avant : la moitié de l'Accueil-carnet)
// R380 (04/12/2026, retours du 04/12, notes 3b et 3c ; choix d'Aubin du 04/12, 21 h 36 : D, cinq onglets,
//   maquette https://claude.ai/artifact/LfpBQawQ2TbWEezfx9i8y5, D1). Le Carnet = jouer pour compléter, sans phrase à lire :
//   « Votre carnet » ; un bandeau vert foncé « N pages attendent leurs réponses · Il manque surtout … et … » ;
//   « Presque finies » : 3 vignettes au plus (les pages à qui il manque le moins de chapitres ; à égalité, au hasard du jour),
//   un toucher ouvre sa page dans l'Encyclopédie (choix C de 21 h 27) ; puis trois tuiles égales, dans cet ordre (21 h 21) :
//   Questions (« Compléter votre carnet », tous les chapitres), Duel (Ses chiffres), Qui suis-je ? (Sa vie).
//   Vos pages par famille et les planches sont dans l'onglet Encyclopédie (06_encyclopedie.js, l'encyclopédie d'avant).
function hasardDuJour(texte) {   // un nombre fixe pour la journée et ce texte (les égalités changent d'ordre chaque jour)
  const j = new Date(), cle = `${j.getFullYear()}-${j.getMonth()}-${j.getDate()}|${texte}`;
  let h = 2166136261;
  for (let i = 0; i < cle.length; i++) { h ^= cle.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// Les chapitres où il reste quelque chose à apprendre sur une page (clés)
function chapitresManquants(e) { return [...new Set(aApprendrePage(e).map(x => chapitreDeCase(x.champ)))]; }
// « Presque finies » : les pages à compléter à qui il manque le moins de chapitres (à égalité, au hasard du jour)
function pagesPresqueFinies(pages, n) {
  const manque = new Map(pages.map(e => [e, chapitresManquants(e).length]));
  return pages.slice().sort((a, b) => manque.get(a) - manque.get(b) || hasardDuJour(a.nom_courant) - hasardDuJour(b.nom_courant))
    .slice(0, n).map(e => ({ e, n: manque.get(e) }));
}
// (R380 : le bandeau, « Presque finies » en vignettes et les trois tuiles en lignes : remplacés en R385 ; ancien code dans
//   Code\Archives\Carnet_40_accueil_carnet_avant_etapeR385.js)
// ==================================================================
// R385 (05/12/2026, retours du 05/12, note 1 ; choix d'Aubin du 05/12, 11 h 55 : « 1A · 2A · 3A », avec « je mettrais les jeux,
//   question, duel et qui suis-je, avant la page de l'espèce à terminer » ; maquette https://claude.ai/artifact/TTuCXX1LerrL2Atx1zKE2w, A).
//   Critère : « En ouvrant le Carnet, sans défiler, on voit un compteur qui donne envie de le faire monter, de vraies photos de ses
//   espèces, et un seul geste évident pour s'y mettre. Chaque jeu dit ce qu'il rapporte. Rien ne se perd, rien ne presse. »
//   De haut en bas : « Votre carnet » ; le compteur (anneau « réponses trouvées » sur le total de vos pages, une ligne d'élan,
//   « N pages · N complète(s) ») ; les trois jeux en trois cases égales (Questions · Duel · Qui suis-je ?) ; la page presque finie
//   en grand avec « Finir sa page ▶ » (le seul bouton plein) ; vos pages en petits ronds. Jamais de pourcentage.
//   Revient sur R380 (bandeau « N pages attendent leurs réponses », « Presque finies » en 3 vignettes vers l'Encyclopédie).
//   Le total d'une page = ce qu'on y a trouvé + ce qui reste à y trouver (aApprendrePage) : l'anneau se ferme quand il ne reste rien.
// ==================================================================
// R409 (10/12/2026, chantier 62.02, choix 6A) : le compteur devient « N choses comprises sur N » — les cases que les enquêtes
//   peuvent écrire sur les pages du carnet (casesComprendre, 38), plus les « réponses trouvées » de toute la page (le reste se
//   lit d'emblée). « complète » devient « familière » (toutes ses cases de thèmes). Mêmes noms de champs qu'avant.
function compteurPage(e) {
  const c = compteComprendre(e);
  return { trouvees: c.n, reste: c.total - c.n, total: c.total };
}
function compteurCarnet(carnet) {
  const c = { trouvees: 0, reste: 0, total: 0, pages: carnet.length, completes: 0 };
  for (const e of carnet) { const p = compteurPage(e); c.trouvees += p.trouvees; c.reste += p.reste; c.total += p.total; if (estFamiliereR409(e)) c.completes++; }
  return c;
}
// La page la plus près d'être familière : celle à qui il manque le moins de choses à comprendre (à égalité, au hasard du jour)
function pagePresqueFamiliere(carnet) {
  const l = carnet.map(e => ({ e, r: compteurPage(e).reste })).filter(x => x.r > 0 && !estFamiliereR409(x.e));
  l.sort((a, b) => a.r - b.r || hasardDuJour(a.e.nom_courant) - hasardDuJour(b.e.nom_courant));
  return l[0] || null;
}
// Un anneau : n sur total (plein quand il ne reste rien) ; « dash » sert au compteur qui monte (3A)
function anneauCompteur(n, total, opts = {}) {
  const r = opts.r || 42, ep = opts.ep || 9, L = 2 * Math.PI * r, part = total ? Math.min(1, n / total) : 0;
  return `<svg class="${opts.classe || "cn3-anneau"}" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="${r}" fill="none" class="fond" stroke-width="${ep}"/>
      <circle cx="50" cy="50" r="${r}" fill="none" class="plein" stroke-width="${ep}" stroke-linecap="round" stroke-dasharray="${(L * part).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 50 50)"${part ? "" : ` style="display:none"`}/>
      ${opts.texte ? `<text x="50" y="${opts.sous ? 52 : 60}" text-anchor="middle" class="nb">${opts.texte}</text>` : ""}
      ${opts.sous ? `<text x="50" y="68" text-anchor="middle" class="sur">${opts.sous}</text>` : ""}</svg>`;
}
// La page presque finie : celle à qui il manque le moins de réponses (à égalité, le moins de chapitres, puis au hasard du jour)
function pagePresqueFinie(pages) {
  const l = pages.map(e => ({ e, r: resteCarnetPage(e), c: chapitresManquants(e).length }));
  l.sort((a, b) => a.r - b.r || a.c - b.c || hasardDuJour(a.e.nom_courant) - hasardDuJour(b.e.nom_courant));
  return l[0] || null;
}
function texteReponses(n) { return `${nombre(n)} chose${n > 1 ? "s" : ""} comprise${n > 1 ? "s" : ""}`; }   // R409 (avant : « réponses »)
// R409 : la ligne d'élan — l'espèce la plus près d'être familière (jamais de pourcentage, rien qui presse)
function elanCompteur(c, presque) {
  if (!c.pages) return "Vos pages s'écrivent sur le terrain";
  if (!c.total) return "Vos pages se lisent déjà d'un bout à l'autre";
  if (!presque) return "Tout est compris : d'autres espèces vous attendent sur le terrain";
  const e = presque.e, nom = echapper(typeof leLEspece === "function" ? leLEspece(e) : e.nom_courant);
  return `Encore ${nombre(presque.r)} et ${nom} vous sera ${e.genre_nom === "masculin" ? "familier" : "familière"}`;
}
function blocCompteur(c, presque) {
  return `<section class="cn3-compteur" aria-label="${texteChosesComprises(c.trouvees, c.total)}">
      ${anneauCompteur(c.trouvees, c.total, { texte: nombre(c.trouvees), sous: c.total ? `sur ${nombre(c.total)}` : "" })}
      <div class="cn3-compteur-texte"><b>chose${c.trouvees > 1 ? "s" : ""} comprise${c.trouvees > 1 ? "s" : ""}</b>
        <span class="cn3-elan">${elanCompteur(c, presque)}</span>
        ${c.pages ? `<span class="cn3-pages"><span><b>${nombre(c.pages)}</b> page${c.pages > 1 ? "s" : ""}</span><span><b>${nombre(c.completes)}</b> familière${c.completes > 1 ? "s" : ""}</span></span>` : ""}</div>
    </section>`;
}
// R407 (choix 8A du 08/12, retrait de l'ancien Carnet) : les trois jeux (Questions · Duel · Qui suis-je ?) et la page presque finie
//   (« Finir sa page ») sont retirés de l'onglet : le Duel et « Qui suis-je ? » vivent dans les enquêtes (choix 4A). Ancien code :
//   Code\Archives\Carnet_40_accueil_carnet_avant_etapeR407.js. Quand aucune enquête n'est encore possible, une carte le dit.
function blocSansEnquete(carnet) {
  return `<section class="eq-jour eq-jour-vide" aria-label="Vos enquêtes">
      <span class="eq-jour-eti">Vos enquêtes</span>
      <b class="eq-jour-titre">${carnet.length ? "Encore quelques espèces" : "Votre carnet commence sur le terrain"}</b>
      <span class="eq-jour-texte">Une enquête s'ouvre quand votre carnet compte au moins quatre espèces de ce territoire qui ne font pas toutes la même chose.</span>
      <button type="button" class="eq-jour-go" id="cn3-terrain">Vos territoires ▶</button>
    </section>`;
}
// Vos pages en petits ronds, cerclés de leur avancée (les plus récentes ; 5 au plus), puis « Vos N pages › »
//   R409 : l'avancée = ses choses comprises sur ses cases de thèmes (anneau vide pour une page qui se lit d'emblée)
function blocPetitsRonds(carnet) {
  if (!carnet.length) return "";
  const l = carnet.slice().sort((a, b) => derniereNoteEspece(b) - derniereNoteEspece(a) || a.nom_courant.localeCompare(b.nom_courant, "fr")).slice(0, 5);
  //   R429 (2A) : l'anneau dit où en est l'espèce dans « Vos animaux du jour » (55 : 0 à 3 fois retrouvée) ; plein = connue
  return `<section class="cn3-ronds" aria-label="Vos pages">${l.map(e => { const p = typeof niveauRdv === "function" ? { trouvees: niveauRdv(e), total: 3 } : compteurPage(e);
      const neuf = typeof estNouvelle === "function" && estNouvelle(e);   // R422 : une page nouvelle ou qui a changé
      return `<button type="button" class="cn3-rond cn3-ouvrir${neuf ? " cn3-neuf" : ""}" data-nom="${echapper(e.nom_courant)}" aria-label="${echapper(e.nom_courant)}${neuf ? " (nouveau)" : ""}${typeof ligneConnue === "function" && ligneConnue(e) ? ` : ${ligneConnue(e)}` : ""}">${anneauCompteur(p.trouvees, p.total, { r: 45, ep: 8, classe: "cn3-anneau-petit" })}<img src="${photoMini(photoEsp(e))}" alt="" onerror="this.onerror=null;this.src='${photoEsp(e)}'">${neuf ? `<i class="cn3-neuf-point" aria-hidden="true"></i>` : ""}</button>`; }).join("")}
      <button type="button" class="cn3-lien" id="cn3-toutes">Toutes vos pages ›</button></section>`;
}
// R410 (10/12/2026, chantier 62.06, choix 5A) : quatre onglets, l'Encyclopédie entre dans le Carnet. Sous l'enquête du jour et
//   le compteur, « Vos pages » : le compte des espèces découvertes, vos pages récentes en petits ronds, le sommaire par famille
//   (un toucher ouvre l'album de la famille, ses pages et ses planches : l'encyclopédie d'avant, toujours en lecture, R386),
//   et « Toutes vos pages › ».
function blocVosPages(carnet) {
  const n = carnet.length;
  const tete = `<h2 class="cn4-titre">Vos pages</h2>
      <p class="cn4-compte"><b>${nombre(n)}</b> espèce${n > 1 ? "s" : ""} découverte${n > 1 ? "s" : ""} sur ${nombre(ESPECES.length)}</p>`;
  if (!n) return `<section class="cn4-pages cn4-vide" id="cn4-pages" aria-label="Vos pages">${tete}
      <p class="cn4-texte">Chaque espèce rencontrée sur le terrain a sa page ici. Elles se lisent ; les enquêtes les complètent.</p></section>`;
  const familles = Object.keys(CLASSES).map(cle => ({ cle, n: carnet.filter(e => e.onglet === cle).length })).filter(f => f.n);
  return `<section class="cn4-pages" id="cn4-pages" aria-label="Vos pages">${tete}
      ${blocPetitsRonds(carnet)}
      <div class="cn4-fam-liste">${familles.map(f => `<button type="button" class="cn4-fam" data-famille="${f.cle}" style="--couleur-classe:${CLASSES[f.cle].couleur}">
          <svg viewBox="0 0 52 52" aria-hidden="true"><circle class="fond" cx="26" cy="26" r="20"/><g class="silhouette" transform="translate(13.5 13.5) scale(0.52)">${SILHOUETTES[f.cle] || ""}</g></svg>
          <span><b>${nombre(f.n)}</b> ${echapper(CLASSES[f.cle].nom)}</span><i aria-hidden="true">›</i></button>`).join("")}</div>
    </section>`;
}
// ==================================================================
// R421 (13/12/2026, chantiers 63.03, 63.05, 63.06 ; choix 3A et 4A d'Aubin du 13/12, 16 h 16) : l'onglet Carnet devient la collection.
//   En tête, « N espèces découvertes sur 723 » ; puis les familles en grandes tuiles (celles qui se débloquaient avant R410 : une
//   photo d'une espèce rencontrée, sinon sa silhouette ; chacune avec son compte ; une famille pas encore rencontrée reste en
//   silhouette, et celle qui vient de s'ouvrir se fête à la première visite) ; à 390 × 844, les dix familles se voient sans défiler.
//   Puis vos pages (petits ronds, « Toutes vos pages › »). Tout en bas, « Pour aller plus loin » : le compteur des choses comprises
//   et les thèmes d'enquête en clair, un par ligne (46, blocPourAllerPlusLoin). Plus de « L'enquête du jour » en tête.
//   L'ancien Carnet (R410) reste : dessinerCarnetR410, quand CHEMIN_SANS_ENQUETE vaut false (49).
// ==================================================================
function blocFamillesCarnet() {
  const vues = suivi.famillesCarnet = Array.isArray(suivi.famillesCarnet) ? suivi.famillesCarnet : null;   // les familles déjà vues ouvertes ici
  const premiere = !vues, deja = new Set(vues || []), ouvertes = [];
  const tuiles = Object.keys(CLASSES).map(cle => {
    const especes = ESPECES.filter(e => e.onglet === cle), n = especes.filter(e => estReconnue(e)).length;
    if (!especes.length) return "";
    const c = n && typeof especeDeCouverture === "function" ? especeDeCouverture(especes) : null;
    const sil = !c && typeof silhouetteDeFamille === "function" ? silhouetteDeFamille(especes) : null;
    const neuve = n > 0 && !premiere && !deja.has(cle);   // R421 : une famille qui s'ouvre se fête (une fois)
    if (n) ouvertes.push(cle);
    const nouveau = n && typeof estNouvelle === "function" && especes.some(estNouvelle);
    return `<button type="button" class="cn5-fam${n ? "" : " fermee"}${c ? " avec-photo" : ""}${neuve ? " cn5-neuve" : ""}" data-famille="${cle}" data-n="${n}" style="--couleur-classe:${CLASSES[cle].couleur}" aria-label="${echapper(CLASSES[cle].nom)} : ${n ? `${n} sur ${especes.length}` : "pas encore rencontrée"}">
        ${c ? `<img class="cn5-photo" src="${photoMini(c.photo)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${c.photo}'"><span class="cn5-voile" aria-hidden="true"></span>`
            : sil && typeof caseSilhouette === "function" ? caseSilhouette(sil, "cn5-sil") : ""}
        <span class="cn5-nom">${echapper(CLASSES[cle].nom)}</span>
        <span class="cn5-compte">${n ? `<b>${nombre(n)}</b> sur ${nombre(especes.length)}` : "à découvrir"}</span>
        ${neuve ? `<span class="cn5-ouvre">Nouvelle famille</span>` : nouveau ? `<span class="cn5-ouvre">Nouveau</span>` : ""}</button>`;
  }).join("");
  if (premiere || ouvertes.some(c => !deja.has(c))) { suivi.famillesCarnet = ouvertes; sauvegarder(); }
  return `<div class="cn5-familles" id="cn5-familles">${tuiles}</div>`;
}
function blocPagesCarnetR421(carnet) {
  if (!carnet.length) return `<section class="cn4-pages cn4-vide" id="cn4-pages" aria-label="Vos pages">
      <h2 class="cn4-titre">Vos pages</h2><p class="cn4-texte">Chaque espèce rencontrée sur le terrain a sa page ici, à feuilleter quand vous voulez.</p></section>`;
  return `<section class="cn4-pages" id="cn4-pages" aria-label="Vos pages"><h2 class="cn4-titre">Vos pages</h2>${blocPetitsRonds(carnet)}</section>`;
}
function dessinerCarnet() {
  if (typeof CHEMIN_SANS_ENQUETE === "undefined" || !CHEMIN_SANS_ENQUETE) { dessinerCarnetR410(); return; }
  const zone = document.getElementById("vue-carnet");
  if (!zone) return;
  const direct = typeof CARNET_PAR_FAMILLE !== "undefined" && CARNET_PAR_FAMILLE;   // R434 (3A) : la recherche, les familles ; plus de « Vos pages » (58)
  if (typeof majNouveaux === "function") majNouveaux();   // R422 : les espèces entrées depuis la dernière visite portent « Nouveau » (06)
  const carnet = especesDuCarnet(), n = carnet.length;
  const c = compteurCarnet(carnet), presque = pagePresqueFamiliere(carnet);
  zone.innerHTML = `<div class="mai-page cn-page cn2-page cn3-page-carnet cn5-page">
      <header class="cn-tete cn5-tete">${typeof htmlRetourCarnet === "function" ? htmlRetourCarnet() : ""}<h1>Votre carnet</h1>
        <p class="cn5-compte-tout"><b>${nombre(n)}</b> espèce${n > 1 ? "s" : ""} découverte${n > 1 ? "s" : ""} sur ${nombre(ESPECES.length)}${(() => { const k = typeof nbConnues === "function" ? nbConnues() : 0; return k ? ` · <b>${nombre(k)}</b> connue${k > 1 ? "s" : ""}` : ""; })()}</p></header>${/* R429 (2A) : les espèces connues (55) à la place du compteur des « choses comprises » */ ""}
      ${direct ? rechercheDuCarnet(n) : ""}
      ${blocFamillesCarnet()}
      ${direct ? (typeof htmlMesTresors === "function" ? htmlMesTresors() : "") : blocPagesCarnetR421(carnet)}
      ${typeof blocPourAllerPlusLoin === "function" && (typeof ENQUETES_AU_CARNET === "undefined" || ENQUETES_AU_CARNET) ? blocPourAllerPlusLoin("") : ""}${/* R436 (59) : les enquêtes sont dans les sorties et les animaux du jour */ ""}
    </div>`;
  zone.querySelectorAll(".cn5-fam").forEach(b => b.onclick = () => {
    if (direct || Number(b.dataset.n)) ouvrirPagesDuCarnet(b.dataset.famille);   // R434 : une famille pas encore rencontrée s'ouvre aussi (ses silhouettes)
    else afficherBulle("Cette famille se découvre sur le terrain : sa première espèce rencontrée ouvrira sa page");
  });
  zone.querySelectorAll(".cn3-ouvrir").forEach(b => b.onclick = () => { const e = especeParNom(b.dataset.nom); if (e) ouvrirPageEspece(e); });
  const toutes = document.getElementById("cn3-toutes");
  if (toutes) toutes.onclick = () => ouvrirPagesDuCarnet();
  if (direct) { brancherRecherchePages("cn-cherche"); if (typeof brancherMesTresors === "function") brancherMesTresors(zone); }   // R434
  if (typeof brancherPourAllerPlusLoin === "function") brancherPourAllerPlusLoin(zone);
  if (typeof brancherRetourCarnet === "function") brancherRetourCarnet();   // R424 (5B)
}
function dessinerCarnetR410() {
  const zone = document.getElementById("vue-carnet");
  if (!zone) return;
  const carnet = especesDuCarnet();
  const c = compteurCarnet(carnet), presque = pagePresqueFamiliere(carnet);   // R409
  zone.innerHTML = `<div class="mai-page cn-page cn2-page cn3-page-carnet">
      <header class="cn-tete"><h1>Votre carnet</h1></header>
      ${(typeof blocEnqueteDuJour === "function" ? blocEnqueteDuJour() : "") || blocSansEnquete(carnet)}
      ${blocCompteur(c, presque)}
      ${blocVosPages(carnet)}
    </div>`;
  if (typeof brancherEnqueteDuJour === "function") brancherEnqueteDuJour();   // R404 (7A) : « L'enquête du jour ▶ » (46)
  // R410 : venu de « Une autre enquête › » (Accueil) : « Choisir une autre enquête » s'ouvre déplié
  if (typeof ouvrirAutresEnquetes !== "undefined" && ouvrirAutresEnquetes) { ouvrirAutresEnquetes = false; const d = zone.querySelector("details.eq-autres"); if (d) d.open = true; }
  zone.querySelectorAll(".cn4-fam").forEach(b => b.onclick = () => ouvrirPagesDuCarnet(b.dataset.famille));
  // la photo, le nom ou un petit rond : sa page, dans l'Encyclopédie
  zone.querySelectorAll(".cn3-ouvrir").forEach(b => b.onclick = () => { const e = especeParNom(b.dataset.nom); if (e) ouvrirPageEspece(e); });
  const terr = document.getElementById("cn3-terrain");
  if (terr) terr.onclick = () => allerAuxTerritoires();
  const toutes = document.getElementById("cn3-toutes");
  if (toutes) toutes.onclick = () => ouvrirPagesDuCarnet();

}

// ==================================================================
// R385 (3A) : à la fin d'une partie d'un jeu du carnet (Questions, Duel, Qui suis-je ?), le compteur du carnet qui monte :
//   l'anneau part de ce qu'il était au début de la partie et avance ; « +N réponses ». Rien si N = 0 (aucun mot d'échec).
//   Le point de départ est noté au début de chaque partie (demarrerDefi, 07 ; lancerQuiSuisJe, 41).
// ==================================================================
let compteurDepart = null;
function noterDepartCompteur() { try { compteurDepart = compteurCarnet(especesDuCarnet()); } catch (err) { compteurDepart = null; } }
function htmlCompteurFin() {
  if (!compteurDepart) return "";
  const apres = compteurCarnet(especesDuCarnet()), n = apres.trouvees - compteurDepart.trouvees;
  if (n <= 0) return "";
  const L = 2 * Math.PI * 42, a = apres.total ? Math.min(1, apres.trouvees / apres.total) : 0;
  return `<div class="cn3-fin" data-a="${(L * a).toFixed(1)}" data-l="${L.toFixed(1)}">
      ${anneauCompteur(compteurDepart.trouvees, apres.total, { texte: nombre(apres.trouvees), sous: `sur ${nombre(apres.total)}`, classe: "cn3-anneau cn3-anneau-fin" })}
      <span class="cn3-fin-texte"><b>+${texteReponses(n)}</b><small>dans votre carnet</small></span></div>`;
}
// Pose le compteur sur l'écran de fin (dans le résumé du téléphone s'il y en a un) et fait avancer l'anneau
function poserCompteurFin(zone) {
  const html = htmlCompteurFin();
  noterDepartCompteur();   // la partie suivante (Rejouer, page suivante) repart d'ici
  if (!html || !zone) return;
  zone.querySelectorAll(".cn3-fin").forEach(x => x.remove());
  const resume = zone.querySelector(".resume-fin-tel .rft-carte");
  if (resume) resume.insertAdjacentHTML("beforeend", html);
  else { const titre = zone.querySelector("#nom-fin-defi, h2"); if (titre) titre.insertAdjacentHTML("afterend", html); else zone.insertAdjacentHTML("afterbegin", html); }
  const f = zone.querySelector(".cn3-fin"), plein = f && f.querySelector(".plein");
  if (!plein) return;
  plein.style.display = "";
  const doux = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finale = `${f.dataset.a} ${f.dataset.l}`;
  if (doux) { plein.setAttribute("stroke-dasharray", finale); return; }
  requestAnimationFrame(() => requestAnimationFrame(() => { plein.classList.add("monte"); plein.setAttribute("stroke-dasharray", finale); }));
}
// R380 : l'onglet Encyclopédie — l'encyclopédie d'avant, telle qu'on l'a laissée ; toucher l'onglet quand on y est déjà
//   ramène au sommaire (toutes les familles)
// R410 (5A) : il n'y a plus d'onglet Encyclopédie ; « Vos pages » s'ouvrent depuis le Carnet (ouvrirPagesDuCarnet)
function ouvrirEncyclopedie() {
  const vue = document.getElementById("vue-encyclopedie");
  if (vue && !vue.classList.contains("cache")) {
    filtreClasse = "Toutes";
    if (typeof plancheOuverte !== "undefined") plancheOuverte = null;
  }
  montrer("encyclopedie"); window.scrollTo(0, 0);
}
// L'encyclopédie sur les pages du carnet : tous les territoires, les espèces découvertes, une famille ou toutes
function ouvrirPagesDuCarnet(famille) {
  filtreClasse = famille || "Toutes";
  filtreTerritoire = "Tous"; filtreTerritoireChoisi = true;
  if (typeof plancheOuverte !== "undefined") plancheOuverte = null;   // R353 : la page de la famille s'ouvre sur ses espèces
  decouvertesSeules = true;
  montrer("encyclopedie"); window.scrollTo(0, 0);
}

// Le Profil : « Réglages et à propos » en ligne visible (avant : la roue dentée seulement, et « À propos » dans la barre du haut)
function lignesProfilR351() {
  return `<div class="cn-profil-liens">
      <button type="button" class="cn-profil-lien" id="cn-reglages">Réglages <small>sons, prénom, sauvegarde</small><span aria-hidden="true">›</span></button>
      <button type="button" class="cn-profil-lien" id="cn-apropos">À propos <small>crédits, sources</small><span aria-hidden="true">›</span></button>
    </div>`;
}
function brancherProfilR351() {
  for (const id of ["cn-reglages", "cn-apropos"]) {
    const b = document.getElementById(id);
    if (b) b.onclick = () => { montrer("apropos"); if (id === "cn-reglages") setTimeout(() => { const r = document.getElementById("bloc-debloquer"); if (r) r.scrollIntoView({ block: "start" }); }, 50); };
  }
}

// La page du territoire (onglet Terrain) : sur ordinateur, le lien vers « Vos territoires » (la carte de France), en bas
function lienTerritoiresOrdinateur() {
  const v = document.getElementById("vue-accueil");
  if (!v) return;
  let b = document.getElementById("cn-vers-territoires");
  if (!b) {
    b = document.createElement("button");
    b.type = "button"; b.id = "cn-vers-territoires"; b.className = "acm-lien-carte cn-vers-territoires";
    b.innerHTML = `Vos territoires · la carte de France <span aria-hidden="true">→</span>`;
    b.onclick = () => { montrer("carte"); window.scrollTo(0, 0); };
    v.appendChild(b);
  }
}
