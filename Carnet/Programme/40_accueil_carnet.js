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

// L'onglet allumé pour chaque vue (07_parties.js, montrer)
const VUES_CARNET = ["maison", "encyclopedie", "espece", "arcade", "coupdoeil", "oreille", "quisuisje"];   // R352 : + « Qui suis-je ? »
const VUES_PROFIL = ["progression", "apropos", "regles"];
function ongletDeVue(vue, jeu) {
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
      <p>Votre carnet est vide pour l'instant. Partez sur le terrain pour y écrire vos premières pages.</p></section>`;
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
  return { html: `<section class="cn-bloc cn-repartir" aria-label="Repartir">
      <span class="cn-eti">Repartir</span>
      ${bandeauReprendre(t)}
      ${x0 && nouv ? `<p class="cn-nouv"><b>${echapper(x0.titre)}</b> · ${nouv}</p>` : ""}
      ${terr ? `<p class="cn-terr">${terr}</p>` : ""}
      <button type="button" class="cn-lien" id="cn-terrain">Le terrain <span aria-hidden="true">›</span></button>
    </section>`, premiere: false };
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

// « Les jeux du carnet » : la place des jeux (R352 les refait) ; chacun ouvre aujourd'hui la page Jeux
// R352 (choix 7A, « Jeux du carnet · série 1 ») : les trois jeux du carnet, lancés d'un toucher, chacun avec son record ;
//   dessous, la ligne du mode arcade (4A : les trois jeux avec toutes les espèces, page vue-arcade, 16)
const JEUX_DU_CARNET = [["coupdoeil", "Coup d'œil"], ["plus", "Duel"], ["quisuisje", "Qui suis-je ?"]];
function blocJeuxCarnet() {
  const avant = jeuArcade; jeuArcade = false;                 // les tuiles du carnet : les espèces du carnet, ses records
  let d = null;
  try { d = defiJeux(); } catch (err) { d = null; }
  const tuiles = JEUX_DU_CARNET.map(([cle, nom]) => {
    let etat;
    try { etat = etatJeuLibre(cle, d); } catch (err) { etat = { possible: true, texte: "" }; }   // (au tout premier dessin, certains fichiers ne sont pas encore chargés)
    return `<button type="button" class="cn-jeu${etat.possible ? "" : " ferme"}" data-jeu="${cle}"${etat.possible ? "" : ` aria-disabled="true"`}>
        <span class="cn-jeu-picto" aria-hidden="true">${picto(cle)}</span><b>${echapper((JEUX[cle] && JEUX[cle].nom) || nom)}</b>
        <small>${SOUS_TITRES_JEUX[cle]}</small><span class="cn-jeu-rec${etat.possible && recordCourtJeu(cle) ? " rec" : ""}">${echapper(etat.texte)}</span></button>`;
  }).join("");
  jeuArcade = avant;
  return `<section class="cn-jeux" aria-label="Les jeux du carnet">
      <h2 class="cn-titre">Les jeux du carnet</h2>
      <p class="cn-sous">Pour s'amuser avec les espèces de votre carnet.</p>
      <div class="cn-jeux-liste">${tuiles}</div>
      <button type="button" class="cn-arcade" id="cn-arcade"><span><b>Mode arcade</b> · toutes les espèces, tous territoires</span><span aria-hidden="true">›</span></button>
    </section>`;
}

// L'Accueil-carnet (vue « maison »)
function dessinerMaison() {
  const zone = document.getElementById("vue-maison");
  if (!zone) return;
  const t = territoireActif();
  const p = typeof prenomJoueur === "function" ? prenomJoueur() : "";
  const date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/(^|\s)1(?=\s)/, "$11er");   // R360 : « mardi 1er décembre »
  const carnet = especesDuCarnet(), choses = chosesApprises(carnet);
  const rep = blocRepartir(t);
  const sous = carnet.length ? `${textePluriel(carnet.length, "page")}${choses ? ` · ${textePluriel(choses, "chose apprise", "choses apprises")}` : ""}` : "Bienvenue";
  zone.innerHTML = `<div class="mai-page cn-page">
      <header class="cn-tete"><h1>Votre carnet</h1><p>${sous}${p ? ` · Bonjour ${echapper(p)}` : ""}</p></header>
      <div class="cn-grille${rep.premiere ? " cn-debut" : ""}">
        <div class="cn-col cn-gauche">
          <div class="cn-a">${blocACompleter(carnet)}</div>
          <div class="cn-f">${blocFamilles(carnet)}</div>
          <div class="cn-j">${blocJeuxCarnet()}</div>
        </div>
        <div class="cn-col cn-droite">
        <div class="cn-r">${rep.html}</div>
        <div class="cn-d"><section class="cn-aujourdhui" aria-label="Aujourd'hui">
          <h2 class="cn-titre">Aujourd'hui <small>${date}</small></h2>
          <section class="mai-jour-grand" id="mai-jour"></section>
          <section class="mai-defis" id="mai-defis"></section>
          <section class="mai-moment" id="mai-moment"></section>
        </section></div>
        </div>
      </div></div>`;
  // Les boutons
  const go = document.getElementById("cn-completer");
  if (go) go.onclick = () => lancerTourneeCarnet(pagesRecentes(especesDuCarnet()), () => { montrer("maison"); window.scrollTo(0, 0); }, "Retour au carnet");
  if (rep.premiere) brancherPremiereExpedition(t); else brancherBandeauReprendre(t);
  const ter = document.getElementById("cn-terrain");
  if (ter) ter.onclick = () => allerAuTerrain();
  zone.querySelectorAll(".cn-fam").forEach(b => b.onclick = () => ouvrirPagesDuCarnet(b.dataset.famille));
  const toutes = document.getElementById("cn-toutes");
  if (toutes) toutes.onclick = () => ouvrirPagesDuCarnet("Toutes");
  // R352 : chaque tuile lance son jeu (une tuile fermée dit ce qui manque) ; « Mode arcade › » ouvre la page du mode arcade
  zone.querySelectorAll(".cn-jeu").forEach(b => b.onclick = () => {
    if (b.classList.contains("ferme")) { afficherBulle(b.querySelector(".cn-jeu-rec").textContent); return; }
    lancerJeuLibre(b.dataset.jeu, false);
  });
  const arc = document.getElementById("cn-arcade");
  if (arc) arc.onclick = () => { jeuArcade = true; montrer("arcade"); window.scrollTo(0, 0); };
  // Aujourd'hui (les fonctions de l'ancienne page d'accueil du téléphone)
  dessinerDefisMaison(t);
  dessinerTuileJour();
  dessinerEnCeMomentMaison(t);
  if (avantProchainTerritoire() === 0) setTimeout(verifierOuverture, 300);   // étape R152 : palier atteint → le territoire s'ouvre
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
