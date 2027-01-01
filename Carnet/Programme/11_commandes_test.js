// 11_commandes_test.js — Les commandes de test à taper dans la console (voir commandes_console.txt).
// Une partie du programme du jeu, chargée par jeu.html dans l'ordre des numéros.

// ==================================================================
// 11 ter. COMMANDES DE TEST (étape 34)
//    Pour essayer le jeu sans avoir à tout débloquer en jouant. Elles se tapent
//    dans la "console" du navigateur : touche F12, onglet "Console", puis Entrée.
//
//      toutDebloquer()      → toutes les cases de toutes les fiches sont trouvées
//                             (médailles d'or, anneaux pleins, tous les défis ouverts)
//      toutDebloquer(0.5)   → seulement la moitié des cases de chaque espèce
//                             (0.5 = 50 % ; on peut mettre 0.2, 0.8…)
//      restaurerPartie()    → remet la vraie partie, telle qu'elle était avant toutDebloquer()
//      changerProfil()      → rouvre la première visite, sans rien effacer (étapes 52 et 60)
//    Étape 84 : débloquer séparément les espèces et les caractéristiques
//      decouvrirEspeces()           → toutes les espèces sont découvertes (photo reconnue), sans aucune caractéristique
//      decouvrirEspeces(10)         → 10 espèces inconnues, tirées au hasard, sont découvertes
//      decouvrirEspece("Chamois")   → une espèce précise est découverte (le nom, avec ou sans accents ni majuscules)
//      trouverCaracteristiques()    → toutes les caractéristiques des espèces DÉJÀ découvertes sont trouvées
//      trouverCaracteristiques(0.5) → seulement une partie (0.5 = la moitié) ; les espèces inconnues restent inconnues
//
//    La vraie partie est mise de côté dans le tiroir du navigateur avant d'être remplacée.
// ==================================================================
const CLE_AVANT_TEST = CLE_SAUVEGARDE + "-avant-test";

// Mettre la vraie partie de côté, sauf si une partie de test est déjà en cours (étape 84 : commun à toutes les commandes).
// Rend false si le tiroir du navigateur est indisponible : on prévient au lieu d'échouer en silence.
function mettreDeCote() {
  try {
    if (!localStorage.getItem(CLE_AVANT_TEST)) {
      localStorage.setItem(CLE_AVANT_TEST, localStorage.getItem(CLE_SAUVEGARDE) || "vide");
    }
    return true;
  } catch (e) {
    alert("Le navigateur refuse d'enregistrer (navigation privée ?). Le test ne peut pas être mis en place.");
    return false;
  }
}




function toutDebloquer(part = 1) {
  if (!mettreDeCote()) return;
  for (const espece of ESPECES) {
    const champs = casesCarnet(espece);                           // la photo d'abord, puis les caractéristiques (étape PR8 : cris compris)
    const combien = Math.max(1, Math.ceil(champs.length * part));
    if (!progression[espece.nom_courant]) progression[espece.nom_courant] = { acquis: {} };
    for (const champ of champs.slice(0, combien)) {
      if (nbBonnes(espece, champ) === 0) progression[espece.nom_courant].acquis[champ] = 1;
    }
  }
  sauvegarder();
  location.reload();                                              // on recharge la page pour tout réafficher
  return "Partie de test en place. Pour revenir à la vraie partie : restaurerPartie()";
}

function restaurerPartie() {
  const avant = localStorage.getItem(CLE_AVANT_TEST);
  if (!avant) return "Aucune partie mise de côté : rien à restaurer.";
  if (avant === "vide") localStorage.removeItem(CLE_SAUVEGARDE);  // il n'y avait pas encore de partie
  else localStorage.setItem(CLE_SAUVEGARDE, avant);
  localStorage.removeItem(CLE_AVANT_TEST);
  location.reload();
  return "Vraie partie restaurée.";
}


// ==================================================================
// Étape R188c (11/11/2026, accord d'Aubin) — LE RACCOURCI DE TEST
//   Invisible pour les joueurs : ouvrir le jeu avec « ?test » à la fin de l'adresse (R319 : les 5 touches en bas d'À propos
//   ouvrent maintenant le mode testeur et son bloc « Pour tester », voir plus bas). Une fenêtre permet d'ouvrir directement, pour chaque territoire :
//   la page d'un lieu (même fermé), la finale d'un lieu EN ESSAI (rien n'est enregistré) et le site remarquable.
//   Attention : les haltes du site remarquable jouées ainsi comptent dans la partie (le site n'a pas de mode essai).
//   Sert à tester la fin du parcours pendant la refonte de l'étape 1. À retirer (ou garder caché) avant d'ouvrir le jeu à tous.
// ==================================================================
function ouvrirAccesTest(t) {
  window.ACCES_TEST_OUVERT = true;   // étape R190 : les repères « exemple » se montrent en mode test
  if (typeof chapitresDe !== "function") return;
  const terrs = Object.keys(TERRITOIRES).filter(x => chapitresDe(x).length);
  t = terrs.includes(t) ? t : (typeof territoireActif === "function" && terrs.includes(territoireActif()) ? territoireActif() : terrs[0]);
  let z = document.getElementById("acces-test");
  if (!z) { z = document.createElement("div"); z.id = "acces-test"; z.className = "acces-test"; document.body.append(z); }
  const lieux = lieuxDe(t), site = siteRemarquable(t);
  z.innerHTML = `<div class="at-boite" role="dialog" aria-label="Raccourci de test">
      <div class="at-tete"><b>Raccourci de test</b><button type="button" class="at-fermer" aria-label="Fermer">✕</button></div>
      <p class="at-aide">Pour tester la fin du parcours. Les finales se jouent <b>en essai</b> : rien n'est enregistré.</p>
      <select class="at-terr">${terrs.map(x => `<option${x === t ? " selected" : ""}>${echapper(x)}</option>`).join("")}</select>
      <div class="at-liste">${lieux.map((c, i) => `<div class="at-lieu"><span>${echapper(c.nom)}</span>
          <button type="button" data-lieu="${i}">Page</button>
          ${finaleDisponible(t, c) ? `<button type="button" data-finale="${i}">Finale</button>` : `<small>pas de finale</small>`}</div>`).join("")}
        ${site ? `<div class="at-lieu at-site"><span>${echapper(site.nom)} <small>(site remarquable)</small></span><button type="button" data-site="1">Ouvrir</button></div>
          <p class="at-aide">Les haltes du site jouées ici comptent dans votre partie (pensez à « Sauvegarder ma partie » avant).</p>` : ""}</div>
    </div>`;
  const fermer = () => z.remove();
  z.querySelector(".at-fermer").onclick = fermer;
  z.onclick = ev => { if (ev.target === z) fermer(); };
  z.querySelector(".at-terr").onchange = ev => ouvrirAccesTest(ev.target.value);
  z.querySelectorAll("[data-lieu]").forEach(b => b.onclick = () => { fermer(); ouvrirLieu(t, lieux[Number(b.dataset.lieu)].nom); window.scrollTo(0, 0); });
  z.querySelectorAll("[data-finale]").forEach(b => b.onclick = () => { fermer(); lancerFinale(t, lieux[Number(b.dataset.finale)].nom, true); });
  const bs = z.querySelector("[data-site]");
  if (bs) bs.onclick = () => { fermer(); ouvrirSite(t); };
}
(function brancherAccesTest() {
  // Étape R319 : les 5 touches en bas d'À propos ouvrent maintenant le mode testeur (« Pour tester », plus bas) ;
  //   ce raccourci-ci ne s'ouvre plus qu'avec « ?test » à la fin de l'adresse.
  if (/[?&]test\b/.test(location.search)) window.addEventListener("load", () => setTimeout(() => ouvrirAccesTest(), 600));
})();

// ==================================================================
// Étape R319 (26/11/2026, Notion 53.13, choix 13A du 25/11 au soir) — « Pour tester », en bas des Réglages
//   Critère : « Vous pouvez revoir ces trois écrans en deux gestes, et un joueur ne tombe jamais dessus. »
//   • Mode testeur : 5 touches de suite (en 3 secondes) sur le numéro de version, en bas de la page « Réglages et à propos ».
//     Il se retient sur cet appareil (CLE_TESTEUR, hors de la partie) ; 5 touches encore le retirent.
//   • Le bloc « Pour tester » n'apparaît qu'en mode testeur. R551 (26/12/2026, demande d'Aubin) : un bouton par moment d'un lieu,
//     toujours dans sa dernière version (la liste ESSAIS_LIEU, plus bas). Critère : « Depuis les Réglages, chaque moment d'un lieu
//     s'ouvre en un geste, dans sa dernière version ; et l'essayer ne change rien, ni dans ma partie, ni dans l'essai en cours. »
//   • Tous s'ouvrent dans l'essai de la rencontre (85), qui a sa propre sauvegarde : la vraie partie n'est jamais touchée.
//     « La rencontre » continue l'essai d'un jour à l'autre. Les autres (jeu.html?essai=arree&ouvrir=…) mettent d'abord cet essai de
//     côté tel quel (CLE_ESSAI_ECRAN) ; il est remis au lancement suivant de l'essai, avant même d'être lu (ce fichier passe avant
//     13_demarrage.js), que l'on soit sorti par la languette, que la page ait été rechargée ou fermée.
// ==================================================================
const CLE_TESTEUR = CLE_SAUVEGARDE + "-testeur";
const CLE_ESSAI_ECRAN = CLE_SAUVEGARDE + "-essai-ecran";
const CLE_RETOUR_ESSAI = CLE_SAUVEGARDE + "-retour-essai";     // (sessionStorage) après l'essai, on revient aux Réglages
function modeTesteur() { try { return localStorage.getItem(CLE_TESTEUR) === "oui"; } catch (e) { return false; } }
function essaiEcranEnCours() { try { return localStorage.getItem(CLE_ESSAI_ECRAN) !== null; } catch (e) { return false; } }
let touchesVersion = [];
function toucherVersion() {
  const maintenant = Date.now();
  touchesVersion = touchesVersion.filter(x => maintenant - x < 3000).concat(maintenant);
  if (touchesVersion.length < 5) return;
  touchesVersion = [];
  const oui = !modeTesteur();
  try { if (oui) localStorage.setItem(CLE_TESTEUR, "oui"); else localStorage.removeItem(CLE_TESTEUR); } catch (e) { return; }
  afficherBulle(oui ? "Mode testeur : « Pour tester » est en bas des Réglages" : "Mode testeur retiré");
  if (typeof dessinerActionsAPropos === "function") dessinerActionsAPropos();
}
// Remettre la partie d'avant l'essai (au lancement, avant charger()) ; aussi pour une vraie partie mise de côté avant R551
function remettreApresEssai() {
  try {
    const texte = localStorage.getItem(CLE_ESSAI_ECRAN);
    if (texte === null) return false;
    const d = JSON.parse(texte);
    if (d.partie === null) localStorage.removeItem(CLE_SAUVEGARDE); else localStorage.setItem(CLE_SAUVEGARDE, d.partie);
    if (d.barre === null) localStorage.removeItem(CLE_EMPREINTES_BARRE); else localStorage.setItem(CLE_EMPREINTES_BARRE, d.barre);
    localStorage.removeItem(CLE_ESSAI_ECRAN);
    return true;
  } catch (e) { return false; }
}
remettreApresEssai();
// R551 : l'écran demandé par « Pour tester » (…&ouvrir=quizz). L'essai est mis de côté ici, avant d'être lu : il reviendra au caractère
//   près. La demande quitte l'adresse : recharger la page rend l'essai, sans relancer l'écran.
const ESSAI_A_OUVRIR = (function () {
  const m = typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE && /[?&]ouvrir=(\w+)/.exec(location.search);
  if (!m) return "";
  try {
    localStorage.setItem(CLE_ESSAI_ECRAN, JSON.stringify({ partie: localStorage.getItem(CLE_SAUVEGARDE), barre: localStorage.getItem(CLE_EMPREINTES_BARRE) }));
  } catch (e) { return ""; }   // le navigateur refuse d'enregistrer : l'essai s'ouvre sur son lieu, sans rien risquer
  try { history.replaceState(null, "", location.pathname + location.search.replace(m[0], "")); } catch (e) { /* rien */ }
  return m[1];
})();
function montrerBandeauEssai(texte, finir) {
  let b = document.getElementById("essai-bandeau");
  if (!b) {
    b = document.createElement("div"); b.id = "essai-bandeau"; b.setAttribute("role", "status");
    // Étape R324 (retour du 26/11 : le badge cachait la fin des réponses et une photo) : une languette fine dans la marge droite
    //   (16 px, la marge des pages) ; un toucher l'ouvre et montre « Revenir à ma partie », elle se replie seule après 5 secondes.
    b.innerHTML = `<button type="button" class="essai-languette" aria-expanded="false" aria-label="Essai : ouvrir">Essai</button>`
      + `<button type="button" class="essai-fin">${texte}</button>`;
    let repli = null;
    const ouvrir = oui => { b.classList.toggle("ouvert", oui); b.querySelector(".essai-languette").setAttribute("aria-expanded", oui ? "true" : "false");
      clearTimeout(repli); if (oui) repli = setTimeout(() => ouvrir(false), 5000); };
    b.querySelector(".essai-languette").onclick = () => ouvrir(!b.classList.contains("ouvert"));
    b.querySelector(".essai-fin").onclick = finir;
    document.body.appendChild(b);
  }
}
// Après « Revenir à ma partie » (85, rctRevenir) : retour aux Réglages (appelé par 13_demarrage.js, une fois l'accueil montré)
function reprendreApresEssai() {
  let retour = false;
  try { retour = sessionStorage.getItem(CLE_RETOUR_ESSAI) === "1"; sessionStorage.removeItem(CLE_RETOUR_ESSAI); } catch (e) { /* rien */ }
  if (!retour) return;
  montrer("apropos");
  setTimeout(() => { const z = document.getElementById("pour-tester"); if (z) z.scrollIntoView({ block: "center" }); }, 50);
  afficherBulle("Essai terminé : votre partie est comme avant");
}
// Les boutons, dans l'ordre d'un lieu. QUAND UN MOMENT DU LIEU CHANGE DE VERSION, SON BOUTON CHANGE DANS LA MÊME ÉTAPE.
//   ouvrir(t, nom) : prépare l'essai (déjà mis de côté), puis ouvre l'écran comme la première fois. Sans « ouvrir » : l'essai lui-même.
//   Aubin joue : jamais le nom ni la famille de l'espèce rare ici.
//   R572 (27/12/2026) : plus de « Monts d'Arrée » écrit en dur : « sous » reçoit le nom du lieu de l'essai. Tant qu'un seul lieu est prêt, rien ne
//   change à l'écran. Dès qu'un deuxième l'est (RENCONTRE_LIEUX, 85, et son contenu), une liste « Lieu » paraît au-dessus des boutons (essaiLieux).
const ESSAIS_LIEU = [
  { cle: "rencontre", titre: "La rencontre", sous: nom => `${nom} · une partie à part, gardée d'un jour à l'autre` },
  { cle: "quizz", titre: "Le quizz du lieu", sous: nom => `${nom} · neuf cartes`,
    ouvrir: (t, nom) => { essaiLieuFini(t, nom, false); lancerQuizz(t, nom); } },
  { cle: "rare", titre: "L'espèce rare du lieu", sous: nom => `${nom} · après le quizz`,
    ouvrir: (t, nom) => { essaiLieuFini(t, nom, true); ouvrirPisteTresor(tresorDuLieu(t, nom)); } },
  { cle: "halte", titre: "La halte", sous: nom => `${nom} · après trois rencontres`,
    ouvrir: (t, nom) => { const L = rctSorties(t, nom).slice(0, 3), k = L.map(x => x.rencontre.cle), r = rctSuivi(); suivi.sorties = suivi.sorties || {}; L.forEach(x => { suivi.sorties[x.id] = { jouees: 1, finie: true, quand: Date.now() }; }); r.suite[rctCle(t, nom)] = k.slice(); sauvegarder();
      lancerRencontre(L[2]); rct.fini = true; rct.point = k; const o = rctOrdreHalte(k); rct.portraits = o.portraits; rctHalte(o.file, []); } },
  { cle: "lieu", titre: "La page du lieu", sous: nom => `${nom} · les neuf animaux trouvés`,
    ouvrir: (t, nom) => { essaiLieuFini(t, nom, false); delete flVus(t, nom).quizz; ouvrirLieu(t, nom); } },
  { cle: "fin", titre: "La fin du lieu", sous: nom => `${nom} · montre l'animal rare`,
    ouvrir: (t, nom) => { essaiLieuFini(t, nom, true); const T = tresorDuLieu(t, nom); if (T) { suivi.tresors = suivi.tresors || {}; suivi.tresors[cleTresor(T)] = Date.now(); } sauvegarder(); flFete(t, nom); } },
  { cle: "site", titre: "Le site remarquable", sous: () => "Celui du territoire choisi",
    ouvrir: t => { if (!spContenu(t)) changerTerritoire(t = "Massif armoricain");   // R799 : le site du territoire du lieu choisi ; s'il n'est pas encore écrit, le cap Fréhel
      for (const k of ["sitePourquoi", "gardien", "tourSite"]) if (suivi[k]) delete suivi[k][t]; sauvegarder(); ouvrirSite(t); } },
];
// Les neuf rencontres faites, l'espèce rare pas encore trouvée, le quizz joué ou non
function essaiLieuFini(t, nom, quizz) {
  const T = tresorDuLieu(t, nom), k = t + "|" + nom;
  suivi.sorties = suivi.sorties || {}; suivi.finales = suivi.finales || {};
  for (const x of rctSorties(t, nom)) if (!sortieFinie(x)) suivi.sorties[x.id] = { jouees: 1, finie: true, quand: Date.now() };
  if (quizz) suivi.finales[k] = true; else delete suivi.finales[k];
  if (T && suivi.tresors) delete suivi.tresors[cleTresor(T)];
  sauvegarder();
}
// Les lieux prêts pour l'essai : ceux de RENCONTRE_LIEUX (85) qui ont leur contenu. [ [place dans la liste, nom du lieu] ]
function essaiLieux() {
  if (typeof RENCONTRE_LIEUX === "undefined" || typeof RENCONTRES === "undefined") return [];
  return RENCONTRE_LIEUX.map((k, i) => [i, k.slice(k.indexOf("|") + 1)]).filter(([i]) => RENCONTRES[RENCONTRE_LIEUX[i]]);
}
// R600 (28/12/2026) : dix lieux et plus. Une seule liste « Lieu », au-dessus des boutons, commande la rencontre, le quizz et l'espèce rare ; les lieux y sont
//   rangés par territoire dès qu'il y en a deux. Elle garde le dernier choix tant que l'onglet est ouvert. Le site remarquable n'en dépend pas.
const CLE_LIEU_ESSAI = CLE_SAUVEGARDE + "-lieu-essai";
function lieuEssaiChoisi() { try { return +(sessionStorage.getItem(CLE_LIEU_ESSAI) || 0) || 0; } catch (e) { return 0; } }
function htmlPourTester() {
  if (!modeTesteur() || !profil) return "";
  const L = essaiLieux(), plusieurs = L.length > 1, choisi = lieuEssaiChoisi(), nom = L.length ? L[0][1] : "";
  const bouton = x => `<button class="bouton-apropos" type="button" id="apt-${x.cle}" data-essai="${x.cle}">${x.titre}<small>${echapper(x.sous(plusieurs ? "Le lieu choisi" : nom))}</small></button>`;
  const terr = i => RENCONTRE_LIEUX[i].slice(0, RENCONTRE_LIEUX[i].indexOf("|")), T = [...new Set(L.map(([i]) => terr(i)))];
  const options = l => l.map(([i, n]) => `<option value="${i}"${i === choisi ? " selected" : ""}>${echapper(n)}</option>`).join("");
  const liste = T.length > 1 ? T.map(t => `<optgroup label="${echapper(t)}">${options(L.filter(([i]) => terr(i) === t))}</optgroup>`).join("") : options(L);
  const choix = plusieurs ? `<p class="apt-choix"><label for="apt-lieu">Lieu</label><select id="apt-lieu">${liste}</select></p>` : "";
  return `<div class="apropos-pour-tester" id="pour-tester"><h3>Pour tester</h3>${choix}
    <div class="apt-boutons">${ESSAIS_LIEU.filter(x => !x.ouvrir).map(bouton).join("")}</div>
    <p><small>Dans les suivants, rien ne compte : en sortant, votre partie et « La rencontre » sont comme avant.</small></p>
    <div class="apt-boutons">${ESSAIS_LIEU.filter(x => x.ouvrir).map(bouton).join("")}</div></div>`;
}
function brancherPourTester() {
  const s = document.getElementById("apt-lieu");
  if (s) s.onchange = () => { try { sessionStorage.setItem(CLE_LIEU_ESSAI, s.value); } catch (e) { /* rien */ } };
  document.querySelectorAll("#pour-tester [data-essai]").forEach(b => b.onclick = () => {
    const x = ESSAIS_LIEU.find(y => y.cle === b.dataset.essai), lieu = s ? `&lieu=${+s.value}` : "";   // R572 : le lieu choisi
    sauvegarder(); location.href = x.ouvrir ? `jeu.html?essai=arree&ouvrir=${x.cle}${lieu}` : lieu ? `jeu.html?essai=arree${lieu}` : "essai_rencontre.html";
  });
}
