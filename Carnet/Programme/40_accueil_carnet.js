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
  if (VUES_ENCYCLOPEDIE.includes(vue)) return "encyclopedie";   // R380 (choix D du 04/12)
  if (VUES_CARNET.includes(vue) || (jeu && typeof modeLibre !== "undefined" && modeLibre)) return "carnet";
  if (VUES_PROFIL.includes(vue)) return "profil";
  if (vue === "defiexp" && typeof tourneeCarnet !== "undefined" && tourneeCarnet) return "carnet";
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
  // (R379 : blocRepartir n'est plus appelée ; l'Accueil a son bandeau, bandeauAccueil. Gardée pour mémoire.)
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

// « Les jeux du carnet » : la place des jeux (R352 les refait)
// R352 (choix 7A, « Jeux du carnet · série 1 ») : les trois jeux du carnet, lancés d'un toucher, chacun avec son record ;
//   dessous, la ligne du mode arcade (4A : les trois jeux avec toutes les espèces, page vue-arcade, 16)
// R370 (03/12/2026, note 4 des retours du 02/12 au soir ; choix d'Aubin du 03/12) : les jeux du carnet servent à le COMPLÉTER.
//   Deux jeux restent, chacun remplit un chapitre des pages : le Duel → « Ses chiffres », « Qui suis-je ? » → « Sa vie » (R371).
//   Coup d'œil (reconnaître une photo ou un cri : le rôle du terrain) et la ligne du mode arcade quittent le Carnet (code gardé).
const JEUX_DU_CARNET = [["plus", "Duel", "Remplit « Ses chiffres »"], ["quisuisje", "Qui suis-je ?", "Remplit « Sa vie »"]];
function blocJeuxCarnet() {
  const avant = jeuArcade; jeuArcade = false;                 // les tuiles du carnet : les espèces du carnet, ses records
  let d = null;
  try { d = defiJeux(); } catch (err) { d = null; }
  const tuiles = JEUX_DU_CARNET.map(([cle, nom, remplit]) => {
    let etat;
    try { etat = etatJeuLibre(cle, d); } catch (err) { etat = { possible: true, texte: "" }; }   // (au tout premier dessin, certains fichiers ne sont pas encore chargés)
    return `<button type="button" class="cn-jeu${etat.possible ? "" : " ferme"}" data-jeu="${cle}"${etat.possible ? "" : ` aria-disabled="true"`}>
        <span class="cn-jeu-picto" aria-hidden="true">${picto(cle)}</span><b>${echapper((JEUX[cle] && JEUX[cle].nom) || nom)}</b>
        <small>${remplit}</small><span class="cn-jeu-rec${etat.possible && recordCourtJeu(cle) ? " rec" : ""}">${echapper(etat.texte)}</span></button>`;
  }).join("");
  jeuArcade = avant;
  return `<section class="cn-jeux" aria-label="Compléter en jouant">
      <h2 class="cn-titre">Compléter en jouant</h2>
      <p class="cn-sous">Ce que vous trouvez s'écrit sur vos pages.</p>
      <div class="cn-jeux-liste">${tuiles}</div>
    </section>`;
}

// R371 : un jeu du carnet écrit sur la page ce qu'il vient de demander et que le joueur a trouvé.
//   Seulement une espèce du carnet, une case d'un chapitre (pas l'allure), pas encore trouvée ; jamais en mode arcade.
//   Rend le nom du chapitre où la case s'est écrite (ou "" si rien ne s'est écrit). Pas d'empreintes en plus.
function noterDepuisJeu(e, champ) {
  if (!e || !champ || (typeof jeuArcade !== "undefined" && jeuArcade) || !estReconnue(e)) return "";
  const ch = chapitreDeCase(champ);
  if (!ch || ch === CHAPITRE_ALLURE || !casesDuChapitrePage(e, ch).includes(champ) || caseTrouvee(e, champ)) return "";
  acquerir(e, champ);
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
// R379 : « Reprendre » en simple bandeau — la photo du lieu en petit, « Reprendre · N / M expéditions », le lieu, ▶.
//   Avant toute expédition : « Votre aventure commence ici ». Le bandeau ouvre la page du lieu ; ▶ reprend ce qui est à suivre
//   (mêmes boutons et même règle que le bandeau de R248 : brancherBandeauReprendre, 15_territoire.js).
function bandeauAccueil(t) {
  const lieu = lieuAReprendre(t), couleurT = (TERRITOIRES[t] || {}).couleur || "#1F3A2E";
  const photo = lieu && estRenseigne(lieu.photo) ? lieu.photo : "";
  const liste = lieu ? expeditionsDuChapitre(t, lieu.nom) : [], finies = liste.filter(y => empreintesExp(y) >= NB_ETAPES).length;
  const debut = lieu && aucuneExpeditionTerminee() && !liste.some(y => expeditionCommencee(y));
  const eti = !lieu ? `Votre territoire` : debut ? "Votre aventure commence ici" : finaleAJouer(t, lieu) ? "Reprendre · la finale vous attend"
            : `Reprendre · ${finies} / ${liste.length} expédition${liste.length > 1 ? "s" : ""}`;
  const sl = lieu ? suiteDuLieu(t, lieu) : null;
  return `<div class="acc-bandeau" style="--couleur-territoire:${couleurT}">
      <button type="button" class="acc-band-lieu" id="mai-reprendre">
        <span class="acc-band-ph" aria-hidden="true">${photo ? `<img src="${photoMini(photo)}" alt="" onerror="this.onerror=null;this.src='${photo}'">` : ""}</span>
        <span class="acc-band-texte"><small>${eti}</small><b>${lieu ? echapper(lieu.nom) : echapper(t)}</b></span></button>
      <button type="button" class="acc-band-go" id="mai-reprendre-go" aria-label="${echapper(sl ? `${sl.texte}${sl.quoi ? " : " + sl.quoi : ""}` : "Ouvrir")}"><span aria-hidden="true">▶</span></button></div>`;
}
// R379 : la ligne du carnet — 2 ou 3 vignettes rondes des pages à compléter, « N pages à compléter », leurs noms, « Compléter »
//   (mène au Carnet) ; rien s'il n'y a rien à compléter
function blocCarnetAccueil(carnet) {
  const pages = carnet.length ? pagesRecentes(carnet) : [];
  if (!pages.length) return "";
  const vues = pages.slice(0, 3);
  const noms = vues.map((e, i) => i ? minuscule(e.nom_courant) : e.nom_courant).join(", ") + (pages.length > 3 ? "…" : "");
  return `<button type="button" class="acc-carnet" id="acc-carnet">
      <span class="acc-vign" aria-hidden="true">${vues.map(e => `<span class="acc-v"><img src="${photoMini(photoEsp(e))}" alt="" onerror="this.onerror=null;this.src='${photoEsp(e)}'"></span>`).join("")}</span>
      <span class="acc-carnet-texte"><b>${textePages(pages.length)} à compléter</b><small>${echapper(noms)}</small></span>
      <span class="acc-carnet-go">Compléter</span></button>`;
}

// L'Accueil (vue « maison ») — R369 : se poser, l'espèce du jour, où l'on en est, par où repartir ; R379 : l'Accueil A
function dessinerMaison() {
  const zone = document.getElementById("vue-maison");
  if (!zone) return;
  const t = territoireActif();
  const p = typeof prenomJoueur === "function" ? prenomJoueur() : "";
  const date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/(^|\s)1(?=\s)/, "$11er");   // R360 : « mardi 1er décembre »
  const carnet = especesDuCarnet();
  // R379 (Accueil A) : la ligne « où l'on en est », l'espèce du jour, le bandeau Reprendre, la ligne du carnet ; dessous, Défis et En ce moment
  zone.innerHTML = `<div class="mai-page acc-page">
      <header class="acc-tete"><h1>${p ? `Bonjour ${echapper(p)}` : "Bonjour"}</h1><p>${date.charAt(0).toUpperCase() + date.slice(1)}</p>
        <p class="acc-ligne">${ligneOuOnEnEst(carnet)}</p></header>
      <div class="acc-grille">
        <div class="acc-col acc-gauche"><section class="mai-jour-grand acc-jour" id="mai-jour"></section></div>
        <div class="acc-col acc-droite">
          <section class="acc-repartir" aria-label="Repartir">${bandeauAccueil(t)}</section>
          ${blocCarnetAccueil(carnet)}
          <section class="mai-defis" id="mai-defis"></section>
        </div>
      </div>
      <section class="mai-moment" id="mai-moment"></section>
    </div>`;
  brancherBandeauReprendre(t);
  const vc = document.getElementById("acc-carnet");
  if (vc) vc.onclick = retourAuCarnet;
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
// Le bandeau : combien de pages attendent, et les deux chapitres où il manque le plus de choses
function bandeauCarnet(carnet, pages) {
  if (!carnet.length) return `<section class="cn2-bandeau" aria-label="Votre carnet"><b>Votre carnet est vide pour l'instant</b><small>Vos pages s'écrivent sur le terrain</small></section>`;
  if (!pages.length) return `<section class="cn2-bandeau" aria-label="Votre carnet"><b>Toutes vos pages sont complètes</b></section>`;
  const compte = {};
  for (const e of pages) for (const x of aApprendrePage(e)) { const c = chapitreDeCase(x.champ); compte[c] = (compte[c] || 0) + 1; }
  const ordre = listeChapitresPage().map(c => c.cle);
  const top = Object.keys(compte).sort((a, b) => compte[b] - compte[a] || ordre.indexOf(a) - ordre.indexOf(b)).slice(0, 2).map(nomChapitrePage).filter(Boolean);
  const manque = top.length ? `Il manque surtout ${top.map(c => `<i>${echapper(c)}</i>`).join(" et ")}` : "";
  return `<section class="cn2-bandeau" aria-label="Votre carnet"><b>${textePages(pages.length)} ${pages.length > 1 ? "attendent leurs" : "attend ses"} réponses</b>${manque ? `<small>${manque}</small>` : ""}</section>`;
}
function blocPresqueFinies(pages) {
  const l = pagesPresqueFinies(pages, 3);
  if (!l.length) return "";
  return `<section class="cn2-presque" aria-label="Presque finies">
      <h2 class="cn2-eti">Presque finies</h2>
      <div class="cn2-vigns">${l.map(({ e, n }) => `<button type="button" class="cn2-vign" data-nom="${echapper(e.nom_courant)}">
          <span class="cn2-rond"><img src="${photoMini(photoEsp(e))}" alt="" onerror="this.onerror=null;this.src='${photoEsp(e)}'"></span>
          <b>${echapper(e.nom_courant)}</b><small>${n} chapitre${n > 1 ? "s" : ""}</small></button>`).join("")}</div>
    </section>`;
}
// Les trois tuiles, égales et dans cet ordre : Questions, Duel, Qui suis-je ? ; une tuile fermée garde sa place
function blocTroisJeux(carnet, pages) {
  const avant = jeuArcade; jeuArcade = false;
  let d = null;
  try { d = defiJeux(); } catch (err) { d = null; }
  const n = Math.min(PAGES_PAR_TOURNEE, pages.length);
  const tuile = (cle, nom, remplit, etat, droite) => `<button type="button" class="cn-jeu cn2-jeu${etat.possible ? "" : " ferme"}" data-jeu="${cle}"${etat.possible ? "" : ` aria-disabled="true" data-raison="${echapper(etat.raison || "")}"`}>
        <span class="cn-jeu-picto" aria-hidden="true">${picto(cle)}</span>
        <span class="cn2-jeu-texte"><b>${echapper(nom)}</b><small>${remplit}</small></span>
        <span class="cn-jeu-rec cn2-jeu-droite">${droite}</span></button>`;
  const q = !carnet.length ? tuile("carnet", "Questions", "Remplit tous les chapitres", { possible: false, raison: "Votre carnet est vide pour l'instant" }, "dès 1 page")
          : tuile("carnet", "Questions", "Remplit tous les chapitres", { possible: true }, pages.length ? `${textePages(n)} · ${minutesPages(n)} min ▶` : "À jour");
  const autres = [["plus", "Duel", "Remplit <i>Ses chiffres</i>"], ["quisuisje", "Qui suis-je ?", "Remplit <i>Sa vie</i>"]].map(([cle, nom, remplit]) => {
    let etat;
    try { etat = etatJeuLibre(cle, d); } catch (err) { etat = { possible: true, texte: "" }; }
    const seuil = cle === "quisuisje" && typeof QSJ_MINIMUM !== "undefined" ? QSJ_MINIMUM : typeof MINIMUM_CARNET_JEUX !== "undefined" ? MINIMUM_CARNET_JEUX : 6;
    return etat.possible ? tuile(cle, (JEUX[cle] && JEUX[cle].nom) || nom, remplit, etat, `${echapper(etat.texte)} ▶`)
                         : tuile(cle, (JEUX[cle] && JEUX[cle].nom) || nom, remplit, { possible: false, raison: etat.texte }, `dès ${seuil} espèces`);
  });
  jeuArcade = avant;
  return `<section class="cn2-jeux" aria-label="Compléter en jouant">${q}${autres.join("")}</section>`;
}
function dessinerCarnet() {
  const zone = document.getElementById("vue-carnet");
  if (!zone) return;
  const carnet = especesDuCarnet(), pages = carnet.length ? pagesRecentes(carnet) : [];
  zone.innerHTML = `<div class="mai-page cn-page cn2-page">
      <header class="cn-tete"><h1>Votre carnet</h1></header>
      ${bandeauCarnet(carnet, pages)}
      ${blocPresqueFinies(pages)}
      ${blocTroisJeux(carnet, pages)}
    </div>`;
  // « Presque finies » : la page de l'espèce, dans l'Encyclopédie (on y complète avec « Compléter sa page »)
  zone.querySelectorAll(".cn2-vign").forEach(b => b.onclick = () => { const e = especeParNom(b.dataset.nom); if (e) ouvrirPageEspece(e); });
  zone.querySelectorAll(".cn-jeu").forEach(b => b.onclick = () => {
    if (b.classList.contains("ferme")) { afficherBulle(majuscule(b.dataset.raison || "Pas encore possible")); return; }
    if (b.dataset.jeu === "carnet") { lancerTourneeCarnet(pagesRecentes(especesDuCarnet()), retourAuCarnet, "Retour au carnet"); return; }
    lancerJeuLibre(b.dataset.jeu, false);
  });
}
// R380 : l'onglet Encyclopédie — l'encyclopédie d'avant, telle qu'on l'a laissée ; toucher l'onglet quand on y est déjà
//   ramène au sommaire (toutes les familles)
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
  return `<div class="cn-profil-liens">${typeof htmlModeProfil === "function" ? htmlModeProfil() : ""}
      <button type="button" class="cn-profil-lien" id="cn-reglages">Réglages <small>sons, prénom, sauvegarde</small><span aria-hidden="true">›</span></button>
      <button type="button" class="cn-profil-lien" id="cn-apropos">À propos <small>crédits, sources</small><span aria-hidden="true">›</span></button>
    </div>`;
}
function brancherProfilR351() {
  if (typeof brancherModeProfil === "function") brancherModeProfil(() => afficherPageProgression());   // R356 (3A) : « Votre mode »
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
