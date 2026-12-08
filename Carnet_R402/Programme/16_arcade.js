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
const JEUX_ARCADE = ["coupdoeil", "plus", "quisuisje"];   // R352 (avant : ["plus", "indices", "portrait"], + Coup d'œil et À l'oreille)
var jeuArcade = false;                   // R352 : vrai sur la page du mode arcade et dans un jeu lancé depuis elle
function vueRetourJeux() { return jeuArcade ? "arcade" : "carnet"; }   // R369 : le Carnet a sa page
function texteRetourJeux() { return jeuArcade ? "Retour au mode arcade" : "Retour au carnet"; }
function flecheRetourJeux() { return jeuArcade ? "← Mode arcade" : "← Carnet"; }
function quitterVersJeux() { montrer(vueRetourJeux()); window.scrollTo(0, 0); }
// Les records du mode arcade, à part (ceux du carnet restent où ils étaient : suivi.coupDoeil, suivi.recordSerieDuel…)
function etatArcade(cle) { suivi.jeuxArcade = suivi.jeuxArcade || {}; return (suivi.jeuxArcade[cle] = suivi.jeuxArcade[cle] || {}); }
function recordsDuel() {
  if (jeuArcade) { const a = etatArcade("plus"); return { serie: a.serie || 0, partie: a.partie || 0 }; }
  return { serie: suivi.recordSerieDuel || 0, partie: suivi.recordPartieDuel || 0 };
}
function noterRecordsDuel(serie, partie) {
  if (jeuArcade) { const a = etatArcade("plus"); a.serie = Math.max(a.serie || 0, serie); a.partie = Math.max(a.partie || 0, partie); return; }
  suivi.recordSerieDuel = Math.max(suivi.recordSerieDuel || 0, serie);
  suivi.recordPartieDuel = Math.max(suivi.recordPartieDuel || 0, partie);
}
// Les espèces des jeux : au carnet, celles des territoires ouverts (les jeux ne posent que les espèces reconnues) ;
//   en mode arcade, toutes celles des territoires et des familles choisis
function defiJeux() {
  const T = territoiresArcade(), F = famillesArcade(T);
  if (!jeuArcade) return construireDefi(T, F);
  const especes = ESPECES.filter(e => estDans(e, T) && F.includes(e.onglet));
  return especes.length ? { cle: `arcade|${T.join("+")}|${F.join("+")}`, nom: resumeArcade(T, F), especes, ouvert: true } : null;
}
// Lancer un jeu : depuis le carnet (arcade = false) ou depuis la page du mode arcade (arcade = true)
function lancerJeuLibre(cle, arcade) {
  jeuArcade = !!arcade;
  if (cle === "coupdoeil") { lancerCoupDoeil(); return; }
  if (cle === "quisuisje") { lancerQuiSuisJe(); return; }
  lancerArcade(cle);
}
// Ce que dit la tuile d'un jeu (carnet et mode arcade) : son record, sinon « Pas encore joué », sinon ce qu'il manque
function etatJeuLibre(cle, d) {
  if (!d) return { possible: false, texte: "Aucune espèce pour l'instant" };
  const etat = cle === "quisuisje" ? possibiliteQuiSuisJe(d.especes) : possibiliteJeu(cle, d);
  if (!etat.possible) return { possible: false, texte: majuscule(etat.raison || "pas encore possible") };
  return { possible: true, texte: recordCourtJeu(cle) || "Pas encore joué" };
}
function recordCourtJeu(cle) {
  if (cle === "coupdoeil") {   // R352 (1C) : le record des photos, sinon celui des cris
    if (typeof recordNiveauCoup !== "function") return "";
    const r = Math.max(0, ...[1, 2, 3].map(recordNiveauCoup)), rc = ((etatCoup().cris) || {}).record || 0;
    return r ? `Record ${r} / ${COUP_PHOTOS}` : rc ? `Cris : record ${rc} / ${COUP_PHOTOS}` : "";
  }   // (24 se charge après le premier dessin du carnet)
  if (cle === "plus") { const r = recordsDuel(); return r.serie ? `${nombre(r.serie)} à la suite` : r.partie ? `${nombre(r.partie)} sur une partie` : ""; }
  if (cle === "quisuisje") { const r = (etatQsj().record || 0); return r ? `Record ${nombre(r)} points` : ""; }
  return "";
}
const SOUS_TITRES_JEUX = { coupdoeil: "photos ou cris", plus: "3 vies", quisuisje: "5 espèces" };   // R352 (1C)
const REGLES_ARCADE = {
  carnet: "Trois pages de votre carnet à la suite, chapitre par chapitre : leur vie, leurs chiffres, leur année… Vos dernières rencontres d'abord.",   // étape R167 ; R348
  plus: `Deux espèces, une question : laquelle vit le plus longtemps, laquelle est la plus lourde ? ${VIES_DUEL} vies pour aller le plus loin possible.`,
  indices: "Une espèce se cache parmi des photos : utilisez les indices pour écarter les autres et la retrouver.",
  portrait: "Une espèce sans sa photo : retrouvez son portrait, trait par trait, parmi les dessins proposés.",
};
// Étape R163 (08/11, choix d'Aubin : maquette A « liste compacte ») : sur téléphone, une phrase courte par jeu
const REGLES_COURTES = {
  carnet: "Découvrez ce que vous ne savez pas encore de vos espèces.",   // étape R167
  plus: "Laquelle vit le plus longtemps, pèse le plus ?",   // les vies sont déjà dans la ligne du dessous
  indices: "Retrouvez l'espèce cachée grâce aux indices.",
  portrait: "Recomposez le portrait d'une espèce, trait par trait.",
};
var depuisArcade = false;                 // la partie en cours a-t-elle été lancée depuis l'Arcade ?

// Étape 274 (« Revoir 4 ») : dans « Plus de jeux », toutes les espèces sont jouables, même celles pas encore découvertes
// (avant : Espèce mystère et Portrait-robot ne prenaient que les espèces identifiées). Vrai sur l'écran des jeux
// et pendant une partie lancée depuis lui.
// Étape R274 (19/11, test du 19/11, n° 19 ; choix 12A d'Aubin, qui REMPLACE l'étape 274) : critère « un jeu annexe fait jouer avec
//   ce que le joueur connaît ». Espèce mystère et Portrait-robot ne prennent par défaut que les espèces du carnet (reconnues) ;
//   sous 6 espèces du carnet dans le choix, ils sont grisés. Toutes les espèces seulement avec le Mode Caddie.
//   • surPageJeux() : on est sur la page Jeux, ou dans une partie lancée depuis elle (l'ancien accesTout) ;
//   • accesTout()   : toutes les espèces, découvertes ou non = page Jeux ET Mode Caddie.
const MINIMUM_CARNET_JEUX = 6;
function surPageJeux() {
  const vue = document.getElementById("vue-arcade");
  return depuisArcade || !!(vue && !vue.classList.contains("cache"));
}
function accesTout() { return modeCaddie(); }   // R352 : le mode arcade
// Combien d'espèces du carnet (reconnues, avec une photo) il manque dans ce choix pour ouvrir ces deux jeux ; 0 en Mode Caddie
function manqueCarnetJeux(especes) {
  if (accesTout()) return 0;
  return Math.max(0, MINIMUM_CARNET_JEUX - especes.filter(e => estRenseigne(e.photo) && estIdentifiee(e)).length);
}
// Étape E2-6 (15/11, demande d'Aubin) : le « Mode Caddie » de la page Jeux : tous les jeux de la page avec toutes les espèces,
//   de tous les territoires (même pas encore ouverts), et Coup d'œil avec les espèces pas encore rencontrées.
//   Elles ne comptent pas comme rencontrées. Remplace l'interrupteur « Coup d'œil avec toutes les espèces » (R191b).
// R352 : le Mode Caddie devient le mode arcade (suivi.modeCaddie et suivi.coupToutes ne servent plus)
function modeCaddie() { return !!jeuArcade; }
function territoiresJeux() {
  if (!modeCaddie()) return territoiresOuverts();
  return Object.keys(TERRITOIRES).filter(t => especesDe(t).length);
}
function territoiresArcade() {
  if (!jeuArcade) return territoiresOuverts();             // R352 : au carnet, tous les territoires (le carnet n'a pas de frontières)
  const ouverts = territoiresJeux();
  const libres = (suivi.territoiresLibres || []).filter(t => ouverts.includes(t));
  return libres.length ? libres : ouverts;
}
function famillesArcade(T) {
  const presentes = famillesDe(T);
  if (!jeuArcade) return presentes;                        // R352 : au carnet, toutes les familles
  const choisies = (suivi.famillesArcade || []).filter(f => presentes.includes(f));
  return choisies.length ? choisies : presentes;
}
// « Pyrénées · toutes les familles », « Pyrénées, Alpes · Oiseaux, Insectes »
function resumeArcade(T, F) {
  const toutes = F.length === famillesDe(T).length;
  const tousT = T.length > 1 && T.length === territoiresJeux().length;   // étape E2-6 : en Mode Caddie, « Tous les territoires »
  return `${tousT ? "Tous les territoires" : T.join(", ")} · ${toutes ? "toutes les familles" : F.map(f => CLASSES[f].nom).join(", ")}`;
}

// Étape R248 (36.01, choix 1A) : les records quittent le Profil et viennent sous chaque jeu (rien à zéro n'est écrit)
function recordsDuJeu(cle) {
  const r = recordsListe(cle);
  return r.length ? `<p class="arc-records"><span>Vos records</span> ${r.join(" · ")}</p>` : "";
}
// Étape R269 : la liste des vrais records d'un jeu (servait seulement à recordsDuJeu ; sert aussi à la ligne du téléphone)
function recordsListe(cle) {
  const st = (statsJeux[cle] || {}), r = [];
  if (cle === "plus") {
    if (suivi.recordSerieDuel) r.push(`<b>${nombre(suivi.recordSerieDuel)}</b> à la suite`);
    if (suivi.recordPartieDuel) r.push(`<b>${nombre(suivi.recordPartieDuel)}</b> sur une partie`);
  }
  if (cle === "indices" && st.decouvertes) r.push(`<b>${nombre(st.decouvertes)}</b> espèce${st.decouvertes > 1 ? "s" : ""} découverte${st.decouvertes > 1 ? "s" : ""}`);
  if (cle === "portrait" && suivi.portraits) r.push(`<b>${nombre(suivi.portraits)}</b> portrait${suivi.portraits > 1 ? "s" : ""} sans erreur`);
  // Étape R263 (Notion 40.06b) : seulement les vrais records des parties de ce jeu. Avant, À l'oreille comptait les cris reconnus
  //   partout (Rencontres comprises : « Pas encore joué » à côté de « 9 cris reconnus ») et Coup d'œil les photos reconnues du premier
  //   coup partout (le compteur du badge « Œil de lynx », à côté du vrai record « 4 / 10 ») ; leur record est déjà dans la ligne du dessus.
  //   Le nombre de parties n'est plus répété ici (la ligne du dessus le dit quand il n'y a pas encore de record).
  return r;
}
// R352 (4A) : la page du mode arcade — les trois jeux du carnet, avec toutes les espèces des territoires et des familles choisis
const REGLE_ARCADE_PAGE = "Les trois jeux du carnet, avec toutes les espèces, même celles que vous n'avez pas encore rencontrées. Elles ne comptent pas comme rencontrées, et les records sont à part.";
function afficherArcade() {
  jeuArcade = true;
  const T = territoiresArcade(), F = famillesArcade(T);
  const d = defiJeux();
  const tete = document.querySelector("#vue-arcade .arc-tete");
  if (tete) tete.innerHTML = `<button type="button" class="arc-retour" id="arc-retour">← Carnet</button><h1>Mode arcade</h1><p>${REGLE_ARCADE_PAGE}</p>`;
  const rt = document.getElementById("arc-retour");
  if (rt) rt.onclick = () => { jeuArcade = false; montrer("carnet"); window.scrollTo(0, 0); };   // R369
  // ---- Les jeux ----
  const zone = document.getElementById("arc-jeux");
  zone.classList.toggle("compacte", ARCADE_LISTE_COMPACTE);
  zone.innerHTML = JEUX_ARCADE.filter(c => JEUX[c]).map(cle => {
    const etat = etatJeuLibre(cle, d);
    return `<article class="arc-jeu${etat.possible ? "" : " ferme"}">
        <div class="arc-picto">${picto(cle)}</div>
        <h2>${JEUX[cle].nom}</h2>
        <p class="arc-regle">${REGLES_ARCADE[cle] || ""}</p>
        <p class="arc-regle-courte">${REGLES_COURTES[cle] || REGLES_ARCADE[cle] || ""}</p>
        <p class="arc-meta">${etat.possible ? `${SOUS_TITRES_JEUX[cle] || JEUX[cle].detail} · ${etat.texte}` : etat.texte}</p>
        <p class="arc-ligne">${etat.texte}</p>
        <button class="arc-jouer" data-jeu="${cle}"${etat.possible ? "" : " disabled"}>Jouer <span aria-hidden="true">▶</span></button>
        <span class="arc-fleche" aria-hidden="true">›</span>
      </article>`;
  }).join("");
  zone.querySelectorAll(".arc-jouer").forEach(b => b.onclick = ev => { ev.stopPropagation(); lancerJeuLibre(b.dataset.jeu, true); });
  // Étape R163 : sur téléphone, toute la ligne du jeu le lance (un seul geste)
  zone.querySelectorAll(".arc-jeu:not(.ferme)").forEach(a => a.onclick = () => { if (typeof surTelephone === "function" && surTelephone()) lancerJeuLibre(a.querySelector(".arc-jouer").dataset.jeu, true); });
  const ancien = document.getElementById("arc-toutes");   // R352 : plus de bouton « Mode Caddie » (la page EST le mode arcade)
  if (ancien) ancien.remove();
  const bientot = document.querySelector("#vue-arcade .arc-bientot");
  if (bientot) bientot.remove();

  // ---- Le volet « Avec quelles espèces ? » (replié) ----
  const volet = document.getElementById("arc-terrain");
  const ouvert = volet.open;
  const nbEsp = d ? d.especes.length : 0;
  const tousT = T.length === territoiresJeux().length;
  volet.innerHTML = `<summary><span>Avec les espèces de :</span> <b>${resumeArcade(T, F)}</b> <small>(${nombre(nbEsp)} espèces)</small> <u>modifier</u></summary>
    <div class="arc-choix">
      <p>Territoires</p>
      <div class="arc-puces">${territoiresJeux().map(t => `<button class="arc-puce${T.includes(t) && !tousT ? " on" : ""}" data-t="${echapper(t)}"`
        + ` style="--c:${(TERRITOIRES[t] || {}).couleur || "#7a736a"}">${t}</button>`).join("")}</div>
      <p>Familles</p>
      <div class="arc-puces">${famillesDe(T).map(f => `<button class="arc-puce${F.includes(f) && F.length < famillesDe(T).length ? " on" : ""}" data-f="${f}"`
        + ` style="--c:${CLASSES[f].couleur}">${CLASSES[f].nom}</button>`).join("")}</div>
      <button class="arc-reset" id="arc-reset">Revenir à tous les territoires et toutes les familles</button>
    </div>`;
  volet.open = ouvert;
  // Toucher un territoire : tant que tout est pris, il devient le seul ; ensuite il s'ajoute ou se retire
  volet.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const t = b.dataset.t;
    let liste = tousT ? [t] : T.includes(t) ? T.filter(x => x !== t) : T.concat(t);
    if (!liste.length) liste = territoiresJeux();
    suivi.territoiresLibres = liste.length === territoiresJeux().length ? null : territoiresJeux().filter(x => liste.includes(x));
    sauvegarder(); afficherArcade();
  });
  volet.querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
    const f = b.dataset.f, toutes = F.length === famillesDe(T).length;
    let liste = toutes ? [f] : F.includes(f) ? F.filter(x => x !== f) : F.concat(f);
    if (!liste.length) liste = famillesDe(T);
    suivi.famillesArcade = liste.length === famillesDe(T).length ? null : liste;
    sauvegarder(); afficherArcade();
  });
  document.getElementById("arc-reset").onclick = () => {
    suivi.territoiresLibres = null; suivi.famillesArcade = null; sauvegarder(); afficherArcade();
  };
}
// Étape R269 (Notion 40.06c, choix 12B du 19/11) : sur téléphone, la page Jeux devient une liste compacte : une ligne par jeu
//   (icône, nom, phrase courte, une seule ligne de record, flèche à droite) ; toute la ligne lance le jeu (déjà en R163).
//   Une seule ligne de record : les vrais records du jeu s'il y en a, sinon l'état (« Niveau 2 sur 3 », « Pas encore joué »…).
//   Ordinateur inchangé (cartes 2 × 2). ARCADE_LISTE_COMPACTE = false remet l'ancienne ligne.
const ARCADE_LISTE_COMPACTE = true;
function ligneTelephone(cle, meta) {
  const r = recordsListe(cle);
  if (r.length) return `Record : ${r.join(" · ")}`;
  return /Pas encore joué|parties? jouées?/.test(meta) && JEUX[cle] && JEUX[cle].detail ? `${JEUX[cle].detail} · ${meta}` : meta;
}
function lancerArcade(cle) {
  if (cle === "carnet") { lancerCarnet(true); return; }    // étape R167
  if (cle === "coupdoeil") { lancerCoupDoeil(); return; }   // étape R191
  if (cle === "quisuisje") { lancerQuiSuisJe(); return; }  // R352
  const T = territoiresArcade(), F = famillesArcade(T);
  const d = defiJeux();                                     // R352 : au carnet, les territoires ouverts ; en mode arcade, le choix
  if (!d) { afficherBulle("Aucune espèce avec ce choix"); return; }
  const etat = possibiliteJeu(cle, d);
  if (!etat.possible) { afficherBulle(conditionJeu(cle, etat)); return; }
  jeuChoisi = cle;
  territoiresDefi = T.slice();
  famillesDefi = F.slice();
  depuisArcade = true;
  modeLibre = true;                                         // l'onglet reste allumé pendant la partie
  lancementDirect = true;
  montrer("jouer");
  lancementDirect = false;
  document.getElementById("bouton-territoire-defi").textContent = texteRetourJeux();   // R352 (avant : « Retour aux jeux »)
  demarrerDefi(d);
}

// ---- Étape R167 (08/11, choix d'Aubin) : « Compléter le carnet » ----
// depuisJeux = true : lancé depuis la page Jeux (territoires et familles choisis là) ; false : depuis le défi du jour
// « Découvrir N choses nouvelles » (le territoire où l'on est). Le moteur est celui de « Jouer » (clé "revision").
// Étape R348 (4A, choix d'Aubin « Fin · série 1 ») : « Compléter le carnet » devient « Compléter votre carnet », la même action
//   qu'en fin d'expédition (38_chapitres.js) : 3 pages à la suite, chapitre par chapitre (moteur de « Compléter sa page », R346),
//   sans l'allure (elle s'apprend sur le terrain) ; les pages des espèces rencontrées le plus récemment d'abord (notes de terrain).
//   Avant : 10 questions sur toute la page, allure comprise (R167).
function lancerCarnet(depuisJeux) {
  const T = depuisJeux ? territoiresArcade() : [territoireActif()];
  const F = depuisJeux ? famillesArcade(T) : famillesDe(T);
  const d = construireDefi(T, F);
  if (!d) { afficherBulle("Aucune espèce avec ce choix"); return; }
  const etat = possibiliteJeu("carnet", d);
  if (!etat.possible) { afficherBulle(conditionJeu("carnet", etat)); return; }
  const retour = depuisJeux ? () => { montrer("arcade"); window.scrollTo(0, 0); } : () => { montrer("carnet"); window.scrollTo(0, 0); };   // R351 : retour au Carnet ; R369 : sa page
  lancerTourneeCarnet(pagesRecentes(d.especes), retour, depuisJeux ? "Retour aux jeux" : "Retour au carnet");
}
