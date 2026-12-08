// 44_pages_terrain.js — Les trois pages du terrain (lieu, expédition, Rencontre terminée) ont la même forme.
// Une partie du programme du jeu, chargée par jeu.html dans l'ordre des numéros.
// ==================================================================
// Étape R381 (04/12/2026, retours du 04/12, notes 6, 2 et 10b ; choix d'Aubin du 04/12, 22 h 07-22 h 09 :
//   B + C + D + la pastille du niveau en haut à droite + la photo qui se rapproche ; maquettes E1, E2, E3 de
//   https://claude.ai/artifact/GBTpyB5aRLdFSmbmPDdYEx).
//   Critère accepté : « Les trois pages qui se suivent ont la même allure : une vraie photo en haut, le texte posé sur un fond
//   qui le rend toujours lisible, une seule action principale bien visible, et rien qui sonne comme un échec. Sans défiler,
//   on voit où l'on est, ce qu'on y gagne et la suite. Retouche légère, pas refonte ; la grande photo du lieu reste. »
//   • B : une photo plein écran derrière la page, une carte PLEINE posée en bas (coins arrondis en haut) : le texte reste lisible
//     sur toutes les photos.
//   • C : en haut à gauche de la photo, le fil d'Ariane (« Méditerranée › Camargue › Sur la lagune ») ; le niveau en cours en
//     clair, les autres en sombre et touchables pour remonter (il remplace « ← Sortir vers… », « ← Retour à… » et la pastille M8).
//   • D : une couleur et un picto par niveau : lieu vert foncé, expédition bleu nuit, Rencontre terminée brun ; une pastille
//     sur le bord de la carte (« LIEU »…) et la pastille du niveau en haut à droite (un rond de sa couleur, son picto, son nom).
//   • La photo se rapproche, SANS animation (remarque d'Aubin, 22 h 08 : « si c'est comme le zoom pour le territoire […] plein
//     d'à-coups […] c'est pas la peine ») : lieu = son paysage ; expédition = sa propre photo (la bannière qui existait déjà,
//     cachée sur téléphone depuis M8) ; Rencontre terminée = la photo de l'espèce. La page change d'un coup, comme avant.
//   Revient sur M8 (07/11, « la photo de paysage est réservée au lieu ; l'expédition = une page de carnet ») pour l'expédition.
// ==================================================================
const NIVEAUX_TERRAIN = {
  lieu: { couleur: "#1F3A2F", nom: "Lieu", etiq: "Lieu" },
  expedition: { couleur: "#1E3550", nom: "Expédition", etiq: "Expédition" },
  rencontre: { couleur: "#5A3A1E", nom: "Rencontre", etiq: "Rencontre terminée" }
};
// Le picto de la Rencontre (un œil), à côté de ceux du territoire, du lieu et de l'expédition (M8, 15_territoire.js)
if (typeof ICONES_NIVEAU !== "undefined" && !ICONES_NIVEAU.rencontre)
  ICONES_NIVEAU.rencontre = '<path d="M2.5 12s3.6-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.6 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>';
function icoTerrain(k) { return typeof iconeNiveau === "function" ? iconeNiveau(k) : ""; }

// La page : o = { niveau, photo, alt, ariane: [{ k, texte }] (le dernier = où l'on est), carte (html), classe }
function pageTerrain(o) {
  const n = NIVEAUX_TERRAIN[o.niveau] || NIVEAUX_TERRAIN.lieu;
  const ar = (o.ariane || []).map((a, i, l) => {
    const dedans = `${icoTerrain(a.k)}<span class="tr-ar-texte">${echapper(a.texte)}</span>`;
    return (i ? `<span class="tr-sep" aria-hidden="true">›</span>` : "")
      + (i === l.length - 1 ? `<span class="tr-ar courant" aria-current="location">${dedans}</span>`
                            : `<button type="button" class="tr-ar" data-ariane="${i}" title="Revenir ${a.k === "territoire" ? "au territoire" : a.k === "lieu" ? "au lieu" : "à l'expédition"}">${dedans}</button>`);
  }).join("");
  return `<div class="terrain niv-${o.niveau}${o.classe ? " " + o.classe : ""}" style="--niv:${n.couleur}">
    <div class="tr-photo">${o.photo ? `<img src="${o.photo}" alt="${echapper(o.alt || "")}"${o.secours ? ` onerror="this.onerror=null;this.src='${o.secours}'"` : ""}>` : ""}</div>
    <div class="tr-haut"><nav class="tr-ariane" aria-label="Où vous êtes">${ar}</nav>
      <span class="tr-niveau" aria-hidden="true"><span class="tr-niveau-rond">${icoTerrain(o.niveau)}</span><span class="tr-niveau-nom">${n.nom}</span></span></div>
    <div class="tr-carte"><span class="tr-carte-etiq">${icoTerrain(o.niveau)}${n.etiq}</span>${o.carte || ""}</div></div>`;
}
// Les pastilles du fil d'Ariane : actions[i] est appelée par la pastille i (la dernière, où l'on est, n'a pas d'action)
function brancherAriane(racine, actions) {
  if (!racine) return;
  racine.querySelectorAll(".tr-ariane [data-ariane]").forEach(b => b.onclick = () => {
    const f = actions[Number(b.dataset.ariane)];
    if (f) { f(); window.scrollTo(0, 0); }
  });
}
// Revenir au territoire (sa page), comme « ← Sortir vers… » le faisait
function versPageTerritoire() { montrer("accueil"); }

// ---- L'expédition : le numéro dans son lieu, la ligne sous le titre ----
function ligneExpeditionTerrain(x) {
  const c = x.chapitre ? chapitreParNom(x.territoire, x.chapitre) : null;
  const liste = c ? expeditionsDuChapitre(x.territoire, c.nom) : expeditionsDe(x.territoire), i = liste.indexOf(x);
  return `${i >= 0 ? `Expédition ${i + 1} sur ${liste.length} · ` : ""}${texteEspecesCarnet(x)}`;
}
function rondsExpeditionTerrain(x) {
  return `<div class="rep-ronds tr-ronds">${x.liste.map(e => `<span class="rep-rond${estRenseigne(e.photo) ? "" : " silh"}${especeFaite(e, 1) ? " fait" : ""}"><img src="${photoMini(photoEsp(e))}" alt="${estIdentifiee(e) ? echapper(e.nom_courant) : "À découvrir"}" loading="lazy" onerror="this.onerror=null;this.src='${photoEsp(e)}'"></span>`).join("")}</div>`;
}

// ---- Rencontre terminée (téléphone) : le résumé M16 est habillé de la même forme ----
//   La photo de l'espèce passe derrière la page ; le contenu du résumé (nom, fête du carnet, notes, la suite…) va dans la carte
//   brune. Rien d'autre ne change : les boutons gardent leurs actions (les fonctions de 17_expeditions.js les cherchent dedans).
function habillerFinRencontre(s) {
  if (!s || !s.focus || !(typeof surPetitEcran === "function" && surPetitEcran())) return;
  const fin = document.getElementById("fin-session");
  const z = fin && fin.querySelector(":scope > .resume-fin-tel:not(.rft-ordi)");
  if (!z || z.querySelector(".terrain")) return;
  const carte = z.querySelector(":scope > .rft-carte"), actions = z.querySelector(":scope > .rft-actions");
  if (!carte) return;
  const e = s.focus, x = s.expedition ? expeditionParId(s.expedition.id) : null;
  const lieu = x && x.chapitre ? chapitreParNom(x.territoire, x.chapitre) : null;
  // ce qui est déjà dans la photo de fond quitte la carte : l'étiquette du haut, la grande photo (son nom reste), la petite photo ronde
  const et = carte.querySelector(":scope > .rft-etiq"); if (et) et.remove();
  const grande = carte.querySelector(":scope > .rft-grande");
  if (grande) grande.replaceWith(...[...grande.querySelectorAll(".rft-titre, .rft-acquis")]);
  const petite = carte.querySelector(".rft-espece > img"); if (petite) petite.remove();
  const photo = estRenseigne(e.photo) ? srcEcran(e.photo) : lieu && estRenseigne(lieu.photo) ? lieu.photo : "";
  const ariane = x ? [lieu && estLieu(lieu) ? { k: "lieu", texte: lieu.nom } : { k: "territoire", texte: x.territoire },
                      { k: "expedition", texte: x.titre }, { k: "rencontre", texte: "Rencontre" }]
                   : [{ k: "rencontre", texte: "Rencontre terminée" }];
  const boite = document.createElement("div");
  boite.innerHTML = pageTerrain({ niveau: "rencontre", photo, alt: estIdentifiee(e) || x ? e.nom_courant : "", secours: estRenseigne(e.photo) ? e.photo : "",
                                  ariane, classe: "tr-fin" });
  const terr = boite.firstElementChild, dans = terr.querySelector(".tr-carte");
  dans.append(...carte.childNodes);
  if (actions) dans.append(actions);
  z.replaceChildren(terr);
  z.classList.add("tr-habille");
  const quitter = f => () => { session = null; f(); };
  brancherAriane(terr, x ? [quitter(() => lieu && estLieu(lieu) ? ouvrirLieu(x.territoire, lieu.nom) : versPageTerritoire()),
                            quitter(() => ouvrirExpedition(x))] : []);
  allegerFinRencontre(s, z, terr, !!x);
}

// ---- Étape R389 (06/12/2026, retours du 06/12, note 1 ; choix d'Aubin du 06/12, 19 h 14 : 1C) : la fin de Rencontre allégée ----
//   Critère : « En un écran, sans défiler : l'animal se voit en entier, son nom, ce qu'il apporte au carnet, et un seul bouton pour
//   continuer. "Rencontre terminée" n'est écrit qu'une fois. » Remarques d'Aubin : « tout ce qui est affiché soit pertinent » ;
//   « le bouton pour passer à l'espèce suivante soit visible dès la première page, qui n'est pas scrollée ».
//   • « Rencontre terminée » une seule fois : plus de pastille du niveau en haut à droite ; hors expédition, plus de fil d'Ariane
//     (il n'avait qu'une pastille, « Rencontre terminée ») : l'étiquette de la carte suffit. En expédition : le fil d'Ariane
//     (« Lac › Expédition › Rencontre ») et l'étiquette.
//   • La photo ne remplit plus toute la page (l'animal était caché derrière la carte) : elle occupe la place au-dessus de la carte,
//     cadrée sur la tête (18_cadrage.js), et se recale si la carte change de hauteur.
//   • La ligne du carnet (« 6 déc. · Espèce du jour · première rencontre… ») est repliée dans « Voir le détail » (en tête du détail) ;
//     « Une question reste » et « Voir sa page › » restent dans la carte.
//   • Le bouton principal reste collé en bas de l'écran (visible sans défiler) ; après l'espèce du jour, il dit « Continuer ▶ »
//     avec, en petite ligne dessous, où il mène (le lieu) ; même action qu'avant.
function allegerFinRencontre(s, z, terr, enExpedition) {
  const niv = terr.querySelector(".tr-niveau"); if (niv) niv.remove();
  if (!enExpedition) { const ar = terr.querySelector(".tr-ariane"); if (ar) ar.remove(); }
  // la ligne du carnet : dans le détail, juste après le résumé (c'est la première chose qu'on voit en l'ouvrant)
  const fin = z.parentElement;
  if (fin) fin.querySelectorAll(":scope > .tr-notes-detail").forEach(d => d.remove());
  const ligne = terr.querySelector(".nf-notes .nf-texte");
  if (ligne && fin) {
    const d = document.createElement("div");
    d.className = "nf-notes nf-seules nf-fini tr-notes-detail";
    d.append(ligne);
    z.after(d);
  }
  // après l'espèce du jour : « Continuer ▶ » et le lieu où il mène
  const suite = s.duJour && typeof suiteApresDuJour === "function" ? suiteApresDuJour() : null;
  const p = terr.querySelector(".rft-principal");
  if (suite && p) { p.innerHTML = `<span>Continuer <span aria-hidden="true">▶</span></span><small>${echapper(suite.ou || "")}</small>`; p.classList.add("tr-continuer"); }
  // la photo : la place au-dessus de la carte (sous ses coins arrondis)
  const carte = terr.querySelector(".tr-carte");
  if (!carte) return;
  const caler = () => { if (terr.isConnected) terr.style.setProperty("--tr-bas", `${Math.max(0, carte.offsetHeight - 24)}px`); };
  caler();
  if (typeof ResizeObserver === "function") new ResizeObserver(caler).observe(carte);
  terr.classList.add("tr-allege");
}

// ---- L'espèce du jour : après sa Rencontre, la suite est le lieu en cours (note 10b : « une suite proposée ») ----
//   Avant (R187) : « Rencontrée aujourd'hui. Une autre espèce vous attend demain. » et un seul bouton, « Retour à l'accueil ».
function suiteApresDuJour() {
  const t = typeof territoireActif === "function" ? territoireActif() : null;
  const lieu = t && typeof lieuAReprendre === "function" ? lieuAReprendre(t) : null;
  if (!lieu || !chapitreOuvert(t, lieu)) return null;
  const liste = expeditionsDuChapitre(t, lieu.nom);
  const commence = liste.some(y => expeditionCommencee(y) || empreintesExp(y) >= NB_ETAPES);
  return { texte: `${commence ? "Reprendre" : "Partir"} · ${lieu.nom} ▶`, ou: lieu.nom, action: () => ouvrirLieu(t, lieu.nom) };   // R389 : « ou » (le lieu, sous « Continuer ▶ »)
}

// ---- Étape R382 (04/12/2026, demande d'Aubin) : la photo de la page d'expédition = le paysage de son milieu dans son territoire ----
//   Les photos de milieux existent depuis le 22/10 (étape 246, reprise_milieux.md) : PAYSAGES (especes.js, depuis Données\paysages.xlsx),
//   38 photos, une ligne = un milieu + les territoires où elle s'affiche. Plusieurs pour le même milieu : une par expédition, toujours
//   la même (tirée de son identifiant) ; jamais la photo du lieu lui-même. Sans paysage pour son milieu dans son territoire :
//   la photo d'espèce de l'expédition, comme en R381.
function paysageExpedition(x) {
  const P = typeof PAYSAGES !== "undefined" ? PAYSAGES : [];
  const lieu = x.chapitre && typeof chapitreParNom === "function" ? chapitreParNom(x.territoire, x.chapitre) : null;
  const l = P.filter(p => p.milieu === x.milieu && (p.territoires || []).includes(x.territoire) && !(lieu && lieu.photo === p.fichier));
  if (!l.length) return null;
  let h = 0; for (const c of String(x.id)) h = (h * 31 + c.charCodeAt(0)) % 100003;
  return l[h % l.length];
}
function photoPageExpedition(x) { const p = paysageExpedition(x); return p ? p.fichier : photoExp(x); }
