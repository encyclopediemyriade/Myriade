// ==================================================================
// Étape R434 (16/12/2026, lot A des choix du 16/12 ; choix d'Aubin de 19 h 42 : « Critère ✓ · 1B · 2A · 3A ») — LES ÉCRANS
//   Consigne : Claude\Reference\prompts_lots_16-12_code.md (Lot A).
//   Critère : « Le joueur comprend sans explication où il est et ce qu'il peut toucher ; rien de nouveau à apprendre, aucun
//   écran de plus que nécessaire. »
//   • 1B · après le choix du premier territoire : « C'est parti pour <territoire> ! », le premier lieu et trois animaux qui y
//     attendent vraiment (ceux de la première sortie proposée), « En route ▶ » ouvre la page de ce lieu. L'écran remplace la
//     bienvenue d'avant (33, choisirPremierTerritoire). Interrupteur : TRANSITION_PREMIER_LIEU.
//   • 2A · page d'un animal, « Ce que vous savez » : une seule ligne d'onglets soulignés (06, blocChapitres). ONGLETS_SOULIGNES.
//   • 3A · le Carnet : la recherche, les dix familles ; une famille ouvre la liste de ses animaux ; un animal, sa page ; « ← »
//     ramène à sa famille, puis au Carnet. « Vos pages » n'est plus un écran. CARNET_PAR_FAMILLE (false : l'ancienne
//     Encyclopédie, 06, gardée entière). « Mes trésors » passe sous les familles (il était dans « Toutes vos pages »).
// ==================================================================

// ---- 1B · « C'est parti pour … ! » ----
function pourTerritoire(t) { const a = articleTerritoire(t); return `${a === "en" ? "la" : a} ${t}`; }
// Trois animaux de la première sortie que propose la page du lieu : les communs d'abord, sinon les moins rares
function animauxDuDepart(t, c) {
  const x = sortieProposeeDuLieu(t, c);
  if (!x) return [];
  const rang = { "Commun": 0, "Peu commun": 1 };
  return x.liste.filter(e => estRenseigne(e.photo)).map((e, i) => ({ e, i, r: rang[e.rarete_observation] ?? 2 }))
    .sort((a, b) => a.r - b.r || a.i - b.i).slice(0, 3).map(z => z.e);
}
function feteDepart(t, c) {
  const neuf = c && rencontreOuverte() && rctActif(t, c.nom), l = c && !neuf ? animauxDuDepart(t, c).map(leLEspece) : [];   // R784 : nommer l'animal donnerait la réponse de la première piste
  return { titre: `C'est parti pour ${echapper(pourTerritoire(t))} !`, son: "badge", taille: "grande", photo: photoFeteTerritoire(t), classe: "fete-r288-depart",
    detail: `${c ? `Votre premier lieu : <b>${echapper(c.nom)}</b>.` : ""}${neuf ? "<br>Neuf animaux vous y attendent." : ""}${l.length ? `<br>${echapper(majuscule(listeEt(l)))} vous y ${l.length > 1 ? "attendent" : "attend"}.` : ""}`,
    bouton: `En route <span aria-hidden="true">▶</span>`,
    action: () => { if (c) ouvrirLieu(t, c.nom); window.scrollTo(0, 0); } };
}

// ---- 2A · les onglets soulignés de « Ce que vous savez » ----
//   Pas de compte à côté des noms : il ne comptait que les « ? » et faisait passer les onglets sur deux rangées.
function htmlOngletsSoulignes(chapitres, actif) {
  return `<div class="pe-onglets pe-chapitres pe-lignes" role="tablist" aria-label="Ce que vous savez">${chapitres.map((x, i) =>
    `<button type="button" role="tab" id="pe-tab-${i}" class="pe-ligne-onglet${x.cle === actif ? " actif" : ""}" data-onglet="${echapper(x.cle)}" aria-selected="${x.cle === actif}" aria-controls="pe-panneau"${x.cle === actif ? "" : ` tabindex="-1"`}><span data-mot="${echapper(x.nom)}">${echapper(x.nom)}</span></button>`).join("")}</div>`;
}
// Après chaque dessin de la page : les flèches passent d'un onglet à l'autre ; l'onglet ouvert reste visible dans la ligne
function brancherOngletsSoulignes(zone) {
  const liste = zone.querySelector(".pe-lignes");
  if (!liste) return;
  const l = [...liste.querySelectorAll("[role=tab]")], ouvrir = cle => {
    const gauche = liste.scrollLeft;
    ongletEspece = cle;
    afficherPageEspece();
    const n = zone.querySelector(".pe-lignes"), b = n && n.querySelector(".actif");
    if (!b) return;
    n.scrollLeft = gauche;
    b.focus({ preventScroll: true });
    n.scrollLeft = Math.max(Math.min(n.scrollLeft, b.offsetLeft), b.offsetLeft + b.offsetWidth - n.clientWidth);
  };
  l.forEach((b, i) => {
    b.onclick = () => ouvrir(b.dataset.onglet);
    b.onkeydown = ev => {
      const k = { ArrowRight: i + 1, ArrowLeft: i - 1 + l.length, Home: 0, End: l.length - 1 }[ev.key];
      if (k === undefined) return;
      ev.preventDefault(); ev.stopPropagation();
      ouvrir(l[k % l.length].dataset.onglet);
    };
  });
}

// ---- 3A · une famille du Carnet : la liste de ses animaux ----
function familleDuCarnet() { return Object.prototype.hasOwnProperty.call(CLASSES, filtreClasse) ? filtreClasse : null; }
function quitterFamilleCarnet() { const v = document.getElementById("vue-encyclopedie"); if (v) v.classList.remove("vue-famille"); }
// Le choix d'un animal (depuis le Profil) : le Carnet, ou l'ancienne Encyclopédie
function ouvrirChoixAnimal() { montrer("carnet"); window.scrollTo(0, 0); }
function dessinerFamilleCarnet(cle) {
  const vue = document.getElementById("vue-encyclopedie");
  majNouveaux(); fermerFenetre(); fermerPiste();
  filtreTerritoire = "Tous"; filtreTerritoireChoisi = true;
  if (plancheOuverte && plancheOuverte.famille !== cle) plancheOuverte = null;
  document.getElementById("grille").innerHTML = "";
  let zone = document.getElementById("famille-carnet");
  if (!zone) { zone = document.createElement("div"); zone.id = "famille-carnet"; vue.insertBefore(zone, vue.firstChild); }
  vue.classList.add("vue-famille");
  const especes = ESPECES.filter(e => e.onglet === cle), vus = especes.filter(e => estReconnue(e)), reste = especes.filter(e => !estReconnue(e));
  const rare = e => typeof marqueRarete === "function" && estRare(e);
  const vu = e => `<button type="button" class="fam-case${estNouvelle(e) ? " nouveau" : ""}" data-nom="${echapper(e.nom_courant)}">${imgMini(photoEsp(e), "")}${estNouvelle(e) ? TAG_NOUVEAU : ""}<span class="fam-nom">${echapper(e.nom_courant)}</span></button>`;
  const cache = e => `<button type="button" class="fam-case fam-vide${rare(e) ? " rare" : ""}" data-a-rencontrer="${echapper(e.nom_courant)}" aria-label="${rare(e) ? "Un animal rare à rencontrer" : "Un animal à rencontrer"}">${caseSilhouette(e, "fam-sil")}${rare(e) ? `<span class="fam-rare">${marqueRarete(e)}</span>` : ""}</button>`;
  const planche = htmlPlancheOuverte(cle), info = FAMILLES_INFO[cle], planches = htmlPlanchesFamille(cle);
  zone.innerHTML = `<button type="button" class="fam-retour" id="fam-retour"><span aria-hidden="true">←</span> Votre carnet</button>
    <h1>${echapper(CLASSES[cle].nom)}</h1>
    <p class="fam-compte"><b>${nombre(vus.length)}</b> ${vus.length > 1 ? "animaux rencontrés" : "animal rencontré"} sur ${nombre(especes.length)}</p>
    ${info || planches ? `<details class="bandeau-famille fam-plus" style="--couleur-classe:${CLASSES[cle].couleur}"${planche ? " open" : ""}><summary>${info ? info.accroche : "Comparer"}</summary>${info ? htmlSignesFamille(cle) : ""}${planches}</details>` : ""}
    ${planche || `${vus.length ? `<div class="fam-grille">${vus.map(vu).join("")}</div>` : ""}
    ${reste.length ? `<h2 class="fam-titre">À rencontrer sur le terrain <small>${nombre(reste.length)}</small></h2><div class="fam-grille">${reste.map(cache).join("")}</div>` : ""}`}`;
  zone.querySelector("#fam-retour").onclick = () => { montrer("carnet"); window.scrollTo(0, 0); };
  zone.querySelectorAll(".fam-case[data-nom]").forEach(b => b.onclick = () => ouvrirPageEspece(especeParNom(b.dataset.nom)));
  zone.querySelectorAll("[data-a-rencontrer]").forEach(b => b.onclick = () => { const e = especeParNom(b.dataset.aRencontrer);
    if (rare(e) && typeof ouvrirVoletRare === "function") ouvrirVoletRare(e); else ouvrirPiste(e, true); });
  brancherPlanches(zone);
}
// Le « ← » d'une page d'animal : sa famille, à l'endroit d'où l'on vient, sinon sur lui
let familleDeDepart = null;   // la famille affichée quand la page s'est ouverte (06, ouvrirPageEspece)
function noterFamilleDeDepart() {
  const v = document.getElementById("vue-encyclopedie");
  familleDeDepart = v && !v.classList.contains("cache") ? familleDuCarnet() : null;
}
function retourFamilleCarnet(e) {
  const memePlace = familleDeDepart === e.onglet, y = positionEncyclopedie;
  filtreClasse = e.onglet;
  if (!memePlace) plancheOuverte = null;
  montrer("encyclopedie");
  if (memePlace) { window.scrollTo(0, y); return; }
  const b = document.querySelector(`#famille-carnet .fam-case[data-nom="${CSS.escape(e.nom_courant)}"]`);
  if (b) b.scrollIntoView({ block: "center" }); else window.scrollTo(0, 0);
}
// Le haut du Carnet : la recherche par nom (R417), ou, tant qu'il est vide, une phrase
function rechercheDuCarnet(n) {
  return n ? htmlRecherchePages("cn-cherche") : `<p class="cn4-texte cn-vide-r434">Chaque animal rencontré sur le terrain a sa page ici, à feuilleter quand vous voulez.</p>`;
}
