// ==================================================================
// 42. LES PLANCHES (étape R353, 29/11/2026 ; plan_nouveau_jeu.md, étape 5 « La forme du jeu » ; choix 6A)
//   Choix d'Aubin « Planches · série 1 : Critère ✓ · 1A · 2A · 3A · 4A » (https://claude.ai/artifact/VCB71bXRb4opAgTnHiTFEj).
//   Critère : « Dans la page d'une famille, les planches mettent côte à côte ce que vous avez appris de vos espèces (leurs
//     tailles, leurs becs, leurs nids, leurs empreintes), pour les comparer d'un coup d'œil. Une case ne montre que ce que vous
//     avez trouvé, au carnet ou sur le terrain, et seulement une donnée sûre de sa page : sans donnée, pas de case. Une case
//     vide dit comment la remplir. Une planche n'existe que si la famille a de quoi comparer. »
//   • 1A : toutes les planches qui passent le seuil (au moins 10 espèces ET au moins la moitié de la famille ont la case) :
//     les tailles (10 familles), les becs et les nids des oiseaux, les empreintes (mammifères, amphibiens), les œufs ou
//     petits (ordre de grandeur) des amphibiens, reptiles, poissons, araignées, crustacés, mollusques. Le seuil est recalculé
//     sur les données (planchesDeFamille) : une famille qui passe sous le seuil perd sa planche, sans rien casser.
//   • 2A : chaque planche a sa forme — une règle commune pour les tailles (une seule mesure par règle), des groupes par sorte
//     (becs, nids, œufs) avec leur dessin, les empreintes côte à côte à la même échelle (EMPREINTES_TAILLES).
//   • 3A : seulement les espèces du carnet (reconnues), tous territoires ; une espèce pas rencontrée n'est jamais nommée.
//   • 4A : toucher une case vide pose sa question tout de suite, sur le moteur de « Compléter sa page » (07, questionCarnet,
//     defi.planche), bec et empreinte compris ; trouvée, la case se remplit ; ratée, elle reste vide.
//   Rien n'est gardé à part : une case est remplie quand la case de sa page est trouvée (caseTrouvee, 06). Les jeux du carnet
//   n'écrivent rien. Une case n'existe que si sa page sait poser la question (listeQuestions : jamais une case rose).
// ==================================================================
const PLANCHES_ACTIVES = true;   // false = la page d'une famille d'avant R353
const SEUIL_PLANCHE_ESPECES = 10, SEUIL_PLANCHE_PART = 0.5;
const FAMILLES_OEUFS = ["Amphibiens", "Reptiles", "Poissons", "Insectes", "Araignees_mille_pattes", "Crustaces", "Mollusques", "Vers_meduses_compagnie"];
// Les planches possibles ; `champs` = les cases de la page qui la remplissent (la première décide si l'espèce a sa case)
const PLANCHES = [
  { cle: "tailles", nom: "Les tailles", picto: "taille", familles: null, champs: ["taille_max_cm"] },
  { cle: "becs", nom: "Les becs", familles: ["Oiseaux"], champs: ["bec_forme"] },
  { cle: "nids", nom: "Nids et œufs", familles: ["Oiseaux"], champs: ["emplacement_nid", "nb_petits_max", "incubation_jours"] },
  { cle: "empreintes", nom: "Les empreintes", familles: ["Mammiferes", "Oiseaux", "Amphibiens", "Reptiles"], champs: ["empreinte_nom"] },
  { cle: "oeufs", nom: "Œufs et petits", familles: FAMILLES_OEUFS, champs: ["nb_oeufs_ordre"] },
];
// Chez les insectes, la taille se lit aussi en envergure (papillons, libellules) : une deuxième règle
function champsTaille(famille) { return famille === "Insectes" ? ["taille_max_cm", "envergure_max_cm"] : ["taille_max_cm"]; }
function champsPlanche(p, famille) { return p.cle === "tailles" ? champsTaille(famille) : p.champs; }

let plancheOuverte = null;   // { famille, cle } : la planche montrée dans la page de la famille (rien n'est sauvegardé)

// ---- Les données sûres ----
const questionsDeCache = new Map();
function champsDePage(e) {
  if (!questionsDeCache.has(e.nom_courant)) {
    let l = [];
    try { l = listeQuestions(e).map(q => q.champ); } catch (err) { l = []; }
    questionsDeCache.set(e.nom_courant, new Set(l));
  }
  return questionsDeCache.get(e.nom_courant);
}
// L'espèce a-t-elle cette case sur sa page (donnée sûre, posable) ?
function aCasePlanche(e, champ) { return !!e && jouableEnJeu(e) && champsDePage(e).has(champ); }
// L'espèce a-t-elle sa case sur cette planche ? (au moins une des cases de la planche)
function dansPlanche(e, p) { return champsPlanche(p, e.onglet).some(c => aCasePlanche(e, c)); }
function especesFamille(famille) { return ESPECES.filter(e => e.onglet === famille && jouableEnJeu(e)); }
// Le seuil (1A) : au moins 10 espèces de la famille ET au moins la moitié ont la case
const planchesCache = {};
function planchesDeFamille(famille) {
  if (!PLANCHES_ACTIVES) return [];
  if (!planchesCache[famille]) {
    const toutes = especesFamille(famille);
    planchesCache[famille] = PLANCHES.filter(p => !p.familles || p.familles.includes(famille))
      .filter(p => { const n = toutes.filter(e => dansPlanche(e, p)).length; return n >= SEUIL_PLANCHE_ESPECES && n >= SEUIL_PLANCHE_PART * toutes.length; });
  }
  return planchesCache[famille];
}
// ------------------------------------------------------------------
// Étape R409 (10/12/2026, chantier 62.02 « la progression », choix 7A d'Aubin du 09/12) : LES PLANCHES SE REMPLISSENT AVEC LE CARNET.
//   Une espèce au carnet prend sa place sur toutes les planches de sa famille, avec les données de sa page (plus besoin
//   d'avoir « trouvé » la case : revient sur « une case ne montre que ce que vous avez trouvé » de R353). Une case vide =
//   une espèce pas encore rencontrée : sa silhouette, jamais nommée (règle de l'album) ; le compte dit « 4 sur 6 ».
//   Une espèce n'est sur une planche que si sa page a la donnée (dansPlanche). Les espèces comptées sont celles que
//   l'Encyclopédie montre (le territoire choisi, ou tous : especesDuFiltre, 06), comme l'album juste en dessous.
//   Toujours en lecture seule (R386) : aucun bouton ne lance une partie.
// ------------------------------------------------------------------
const SILHOUETTES_PLANCHE_MAX = 12;   // au-delà : « et N autres »
function universPlanche(famille, p) {
  const tous = typeof especesDuFiltre === "function" ? especesDuFiltre() : ESPECES;
  return tous.filter(e => e.onglet === famille && jouableEnJeu(e) && dansPlanche(e, p));
}
// Les espèces du carnet sur une planche, et celles qui restent à rencontrer (silhouettes)
function especesPlanche(famille, p) { return universPlanche(famille, p).filter(estReconnue); }
function attenduesPlanche(famille, p) { return universPlanche(famille, p).filter(e => !estReconnue(e)); }
// Les cases d'une espèce sur une planche ; une case est remplie dès que l'espèce est au carnet (donnée de sa page)
function casesPlanche(e, p) { return champsPlanche(p, e.onglet).filter(c => aCasePlanche(e, c)); }
function caseRemplie(e, champ) { return aCasePlanche(e, champ) && estReconnue(e); }
function especeComplete(e, p) { const l = casesPlanche(e, p); return l.length > 0 && l.every(c => caseRemplie(e, c)); }
function avanceePlanche(famille, p) {
  const l = universPlanche(famille, p);
  return { total: l.length, completes: l.filter(estReconnue).length };
}
function textePlanche(a) { return `${nombrePlanche(a.completes)} sur ${nombrePlanche(a.total)}`; }
// Les espèces pas encore rencontrées : des silhouettes sans nom (12 au plus, puis « et N autres »)
function htmlAttenduesPlanche(l) {
  if (!l.length) return "";
  const vues = l.slice(0, SILHOUETTES_PLANCHE_MAX), autres = l.length - vues.length;
  return `<div class="pl-attente" aria-label="${l.length} espèce${l.length > 1 ? "s" : ""} pas encore rencontrée${l.length > 1 ? "s" : ""}">
      <p class="pl-att-titre">Pas encore rencontrée${l.length > 1 ? "s" : ""} · ${nombrePlanche(l.length)}</p>
      <div class="pl-att-sils">${vues.map(e => `<span class="pl-att-sil" aria-hidden="true"><img src="${fichierSilhouette(e)}" alt="" loading="lazy" onerror="this.remove()"></span>`).join("")}${autres > 0 ? `<span class="pl-att-plus">et ${nombrePlanche(autres)} autre${autres > 1 ? "s" : ""}</span>` : ""}</div></div>`;
}
// La valeur d'une case, lue comme la page la lit (la question du jeu) : jamais autre chose
function valeurPlanche(e, champ) {
  const q = QUESTIONS.find(x => x.champ === champ);
  if (!q) return null;
  const v = valeurDe(e, q);
  return v === null || v === undefined || v === "" || v === "NA" ? null : v;
}
// La fourchette d'une taille (min, max), seulement si les deux chiffres sont dans les données ; sinon le maximum seul (« jusqu'à »)
function fourchettePlanche(e, champ) {
  const q = QUESTIONS.find(x => x.champ === champ), v = valeurPlanche(e, champ);
  if (typeof v !== "number") return null;
  const f = q && q.fourchette ? q.fourchette(e) : null;
  // le maximum est TOUJOURS celui de sa page (la question) : la fourchette ne le dépasse jamais (Dauphin de Risso : 380, pas 400)
  return f && typeof f[0] === "number" && typeof f[1] === "number" && f[0] < f[1] && f[0] < v ? [f[0], v, true] : [v, v, false];
}
// La mesure d'une taille, comme la page la dit (« du bec à la queue », « au garrot »…) : une règle par mesure
function mesurePlanche(e, champ) { return champ === "envergure_max_cm" ? "d'envergure, ailes déployées" : mesureTaille(e).fiche; }

// ---- Les dessins ----
function nombrePlanche(v) { return typeof nombre === "function" ? nombre(v) : String(v).replace(".", ","); }
function pictoPlanche(colonne, valeur) { return `<img src="Pictos/${colonne}__${nomDeFichier(valeur)}.svg" alt="" onerror="this.remove()">`; }
function boutonVide(e, champ, texte) {
  // Étape R386 (retours du 05/12, critère « on lit et on feuillette ») : la case vide est écrite, plus un bouton (avant : 4A, sa question tout de suite)
  return `<span class="pl-vide" data-nom="${echapper(e.nom_courant)}" data-champ="${champ}" aria-label="${echapper(e.nom_courant)} : à trouver">${texte || "?"}</span>`;
}
function nomCase(e) { return `<button type="button" class="pl-nom" data-page="${echapper(e.nom_courant)}">${echapper(e.nom_courant)}</button>`; }

// Les tailles : une règle par mesure, toutes les espèces sur la même échelle
function corpsTailles(famille, especes) {
  const regles = {};
  for (const e of especes) for (const c of champsTaille(famille)) {
    if (!aCasePlanche(e, c)) continue;
    const m = mesurePlanche(e, c);
    (regles[m] = regles[m] || []).push({ e, c });
  }
  const noms = Object.keys(regles).sort((a, b) => regles[b].length - regles[a].length);
  return noms.map(m => {
    const l = regles[m], pleines = l.filter(x => caseRemplie(x.e, x.c)), vides = l.filter(x => !caseRemplie(x.e, x.c));
    const fs = pleines.map(x => ({ ...x, f: fourchettePlanche(x.e, x.c) })).filter(x => x.f).sort((a, b) => a.f[1] - b.f[1] || a.f[0] - b.f[0]);
    const maxi = Math.max(1, ...fs.map(x => x.f[1]));
    const pas = [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find(s => maxi / s <= 4) || 1000;
    const haut = Math.ceil(maxi * 1.05 / pas) * pas;
    const pc = v => (100 * v / haut).toFixed(2);
    const graduations = [];
    for (let v = 0; v <= haut + 1e-9; v += pas) graduations.push(`<span style="left:${pc(v)}%">${nombrePlanche(Math.round(v * 10) / 10)}</span>`);
    const lignes = fs.map(x => {
      const [a, b, fourchette] = x.f;
      const barre = fourchette ? `<i style="left:${pc(a)}%;width:max(4px, ${pc(b - a)}%)"></i>` : `<i class="pt" style="left:calc(${pc(b)}% - 4px)"></i>`;
      // R358 (56.16) : les chiffres écrits comme dans la Rencontre (au centimètre près à partir de 10 cm : « 13 à 14 cm », pas « 12,5 à 14 cm »)
      const r = n => n >= 10 ? Math.round(n) : n, ra = r(a), rb = r(b);
      const texte = fourchette && ra < rb ? `${nombrePlanche(ra)} à ${nombrePlanche(rb)} cm` : fourchette ? `${nombrePlanche(rb)} cm` : `jusqu'à ${nombrePlanche(rb)} cm`;
      return `<div class="pl-rg">${nomCase(x.e)}<span class="pl-rg-p">${barre}</span><span class="pl-rg-v">${texte}</span></div>`;
    }).join("");
    // Étape R358 (essai R357, Notion 56.16, tranché par Claude, à relire) : la Rencontre montre la taille ; sur la planche, une taille
    //   déjà vue en Rencontre le dit (« Vue en Rencontre ») au lieu de « Sa taille ? » ; le toucher pose toujours la question
    const lignesVides = vides.map(x => `<div class="pl-rg vide${x.c === "taille_max_cm" && typeof estMontree === "function" && estMontree(x.e, x.c) ? " vue" : ""}">${nomCase(x.e)}<span class="pl-rg-p">${boutonVide(x.e, x.c, x.c === "taille_max_cm" && typeof estMontree === "function" && estMontree(x.e, x.c) ? "Vue en Rencontre · à retrouver" : "Sa taille ?")}</span><span class="pl-rg-v"></span></div>`).join("");
    return `<div class="pl-regle"><p class="pl-mesure">${echapper(majuscule(m))}</p>
        ${fs.length ? `<div class="pl-rg pl-ech"><span></span><span class="pl-rg-p">${graduations.join("")}</span><span class="pl-rg-v">cm</span></div>` : ""}
        ${lignes}${lignesVides}</div>`;
  }).join("");
}
// Les groupes par sorte (becs, œufs) : une ligne par valeur, avec son dessin
function corpsGroupes(especes, champ, ordre, avecPicto) {
  const groupes = new Map(), vides = [];
  for (const e of especes) {
    if (!caseRemplie(e, champ)) { vides.push(e); continue; }
    const v = String(valeurPlanche(e, champ));
    if (!groupes.has(v)) groupes.set(v, []);
    groupes.get(v).push(e);
  }
  const cles = [...groupes.keys()].sort((a, b) => ordre ? ordre.indexOf(a) - ordre.indexOf(b) : groupes.get(b).length - groupes.get(a).length || a.localeCompare(b, "fr"));
  return cles.map(v => `<div class="pl-gp">${avecPicto ? `<span class="pl-gp-d">${pictoPlanche(champ, v)}</span>` : ""}
        <div><b>${echapper(v)}</b><span class="pl-gp-l">${groupes.get(v).map(nomCase).join("")}</span></div></div>`).join("")
    + (vides.length ? `<div class="pl-gp vide"><span class="pl-gp-d"><span class="pl-q">?</span></span><div><b>À trouver</b>
        <span class="pl-gp-l">${vides.map(e => boutonVide(e, champ, e.nom_courant)).join("")}</span></div></div>` : "");
}
// Les nids et les œufs des oiseaux : par emplacement du nid ; le nombre d'œufs et la couvaison quand ils sont trouvés
function corpsNids(especes) {
  const groupes = new Map(), vides = [], sansNid = [];
  for (const e of especes) {
    if (!aCasePlanche(e, "emplacement_nid")) sansNid.push(e);   // pas de lieu de nid sûr dans sa page : jamais « à trouver »
    else if (caseRemplie(e, "emplacement_nid")) {
      const v = String(valeurPlanche(e, "emplacement_nid"));
      if (!groupes.has(v)) groupes.set(v, []);
      groupes.get(v).push(e);
    } else vides.push(e);
  }
  const chiffres = e => {
    const oeufs = !aCasePlanche(e, "nb_petits_max") ? "" : caseRemplie(e, "nb_petits_max")
      ? (() => { const f = fourchettePlanche(e, "nb_petits_max"); return f[2] ? `${nombrePlanche(f[0])} à ${nombrePlanche(f[1])} œufs` : f[1] === 1 ? "1 œuf" : `jusqu'à ${nombrePlanche(f[1])} œufs`; })()   // R409 : « 1 œuf » (avant : « jusqu'à 1 œufs »)
      : boutonVide(e, "nb_petits_max", "œufs ?");
    const jours = !aCasePlanche(e, "incubation_jours") ? "" : caseRemplie(e, "incubation_jours")
      ? `${nombrePlanche(valeurPlanche(e, "incubation_jours"))} j` : boutonVide(e, "incubation_jours", "jours ?");
    return `<b>${oeufs}</b><small>${jours}</small>`;
  };
  const ligne = (e, avecNid) => `<li>${nomCase(e)}${avecNid ? chiffres(e) : `${boutonVide(e, "emplacement_nid", "son nid ?")}${chiffres(e)}`}</li>`;
  const cles = [...groupes.keys()].sort((a, b) => groupes.get(b).length - groupes.get(a).length || a.localeCompare(b, "fr"));
  return cles.map(v => `<div class="pl-nd"><div class="pl-nd-t"><span class="pl-gp-d">${pictoPlanche("emplacement_nid", v)}</span><b>${echapper(v)}</b></div>
        <ul>${groupes.get(v).map(e => ligne(e, true)).join("")}</ul></div>`).join("")
    + (vides.length ? `<div class="pl-nd vide"><div class="pl-nd-t"><span class="pl-gp-d"><span class="pl-q">?</span></span><b>À trouver</b></div>
        <ul>${vides.map(e => ligne(e, false)).join("")}</ul></div>` : "")
    + (sansNid.length ? `<div class="pl-nd"><div class="pl-nd-t"><b>Nid pas encore décrit dans le carnet</b></div>
        <ul>${sansNid.map(e => ligne(e, true)).join("")}</ul></div>` : "")
    + `<p class="pl-note">Œufs par couvée · jours de couvaison</p>`;
}
// Les empreintes : côte à côte, à la même échelle (EMPREINTES_TAILLES : unités du dessin par cm)
function upcEmpreinte(e) {
  const t = typeof EMPREINTES_TAILLES !== "undefined" ? EMPREINTES_TAILLES[cleEmpreinte(e)] : null;
  return t && t.upc > 0 ? t.upc : 10;
}
function corpsEmpreintes(especes) {
  const pleines = especes.filter(e => caseRemplie(e, "empreinte_nom")), vides = especes.filter(e => !caseRemplie(e, "empreinte_nom"));
  const largeurDessin = e => 136 / upcEmpreinte(e);   // en cm : tous les dessins ont un cadre de 136 unités
  const pxCm = Math.min(7, 120 / Math.max(1, ...pleines.map(largeurDessin)));
  const fig = pleines.map(e => { const w = Math.round(largeurDessin(e) * pxCm); return `<figure><button type="button" class="pl-emp" data-page="${echapper(e.nom_courant)}">
      <img src="${fichierEmpreinte(e)}" alt="" style="width:${w}px;height:${w}px"></button><figcaption>${echapper(e.nom_courant)}</figcaption></figure>`; }).join("");
  const vid = vides.map(e => `<figure class="vide">${boutonVide(e, "empreinte_nom", "?")}<figcaption>${echapper(e.nom_courant)}</figcaption></figure>`).join("");
  return `<div class="pl-emps" style="--pl-cm:${pxCm.toFixed(2)}px">${fig}${vid}</div><p class="pl-note">Toutes à la même échelle · un carreau = 1 cm</p>`;
}
function corpsPlanche(famille, p, especes) {
  if (p.cle === "tailles") return corpsTailles(famille, especes);
  if (p.cle === "becs") return `<div class="pl-gps">${corpsGroupes(especes, "bec_forme", null, true)}</div>`;
  if (p.cle === "nids") return `<div class="pl-gps">${corpsNids(especes)}</div>`;
  if (p.cle === "empreintes") return corpsEmpreintes(especes);
  if (p.cle === "oeufs") return `<div class="pl-gps">${corpsGroupes(especes, "nb_oeufs_ordre", ORDRES_GRANDEUR, false)}</div><p class="pl-note">À chaque ponte, ou à chaque portée pour celles qui mettent au monde des petits</p>`;
  return "";
}

// ---- Dans la page de la famille ----
// La rangée « Vos planches » (une tuile par planche, avec son avancée)
function htmlPlanchesFamille(famille) {
  const l = planchesDeFamille(famille);
  if (!l.length) return "";
  const tuiles = l.map(p => {
    const a = avanceePlanche(famille, p), on = plancheOuverte && plancheOuverte.famille === famille && plancheOuverte.cle === p.cle;
    return `<button type="button" class="pl-tuile${on ? " on" : ""}" data-planche="${p.cle}" aria-pressed="${on}"><b>${p.nom}</b>
        <span>${a.total ? textePlanche(a) : "à venir"}</span><em class="pl-jauge"><i style="width:${a.total ? Math.round(100 * a.completes / a.total) : 0}%"></i></em></button>`;
  }).join("");
  return `<section class="pl-rangee" aria-label="Vos planches"><h3 class="pl-titre">Vos planches</h3><div class="pl-tuiles">${tuiles}</div></section>`;
}
// La planche ouverte (à la place des espèces de la famille)
function htmlPlancheOuverte(famille) {
  const p = plancheOuverte && plancheOuverte.famille === famille ? planchesDeFamille(famille).find(x => x.cle === plancheOuverte.cle) : null;
  if (!p) return "";
  const especes = especesPlanche(famille, p), a = avanceePlanche(famille, p), attendues = attenduesPlanche(famille, p);   // R409
  const corps = especes.length ? corpsPlanche(famille, p, especes)
    : `<p class="pl-rien">Aucune espèce de votre carnet ici pour l'instant : la planche se remplira avec vos rencontres.</p>`;
  return `<section class="pl-planche" data-planche="${p.cle}" aria-label="${p.nom}">
      <div class="pl-tete"><h3>${p.nom}</h3><span>${textePlanche(a)}</span></div>
      ${attendues.length && especes.length ? `<p class="pl-aide">Chaque espèce rencontrée sur le terrain prend sa place ici. Les silhouettes sont celles qui restent à rencontrer.</p>` : ""}
      ${corps}
      ${htmlAttenduesPlanche(attendues)}
      <button type="button" class="pl-fermer" id="plf-retour">← ${echapper(CLASSES[famille].nom)}</button>
    </section>`;
}
// Branchements (après chaque dessin de la page de la famille)
function brancherPlanches(zone) {
  if (!zone) return;
  zone.querySelectorAll(".pl-tuile").forEach(b => b.onclick = () => {
    const famille = b.closest("[data-famille-planche]") ? b.closest("[data-famille-planche]").dataset.famillePlanche : filtreClasse;
    plancheOuverte = plancheOuverte && plancheOuverte.famille === famille && plancheOuverte.cle === b.dataset.planche ? null : { famille, cle: b.dataset.planche };
    afficherEncyclopedie();
    const pl = document.querySelector(".pl-planche, .pl-rangee");
    if (pl) pl.scrollIntoView({ block: "start" });
  });
  const f = zone.querySelector("#plf-retour");
  if (f) f.onclick = () => { plancheOuverte = null; afficherEncyclopedie(); window.scrollTo(0, 0); };
  zone.querySelectorAll(".pl-planche [data-page]").forEach(b => b.onclick = () => { const e = especeParNom(b.dataset.page); if (e) ouvrirPageEspece(e); });
  // R386 : plus de question depuis une case vide (toucherCaseVide reste pour mémoire)
}

// ---- 4A : la case vide → sa question, tout de suite ----
// La question est-elle possible maintenant ? (le moteur de « Compléter sa page » la sait poser)
function questionPlanchePossible(e, champ) {
  return !!e && typeof aDecouvrirCarnet === "function" && aDecouvrirCarnet([e]).some(x => x.champ === champ);
}
function toucherCaseVide(e, champ) {
  if (!e || !champ) return;
  if (!questionPlanchePossible(e, champ)) { afficherBulle("Cette case se remplira en la retrouvant sur le terrain."); return; }
  lancerQuestionPlanche(e, champ);
}
// Un passage d'une question (le moteur de lancerChoseDePlus, 35, et de lancerFicheEspece, 06), sur CETTE case
// Étape R355 (3A) : options.page = la question qui reste, posée depuis la page de l'espèce (43) : retour à la page
function lancerQuestionPlanche(e, champ, options = {}) {
  const retour = { famille: plancheOuverte ? plancheOuverte.famille : e.onglet, cle: plancheOuverte ? plancheOuverte.cle : "" };
  const versPage = !!options.page, retourPage = versPage && typeof retourPageEspece !== "undefined" ? retourPageEspece : null;
  const d = { cle: "fiche|" + e.nom_courant, nom: e.nom_courant, especes: [e], ouvert: true };
  const avant = photoPage(e);
  jeuChoisi = "revision"; revisionsSeules = false; photosSeules = false; questionsClassique = 1;
  territoiresDefi = [territoireActif()]; famillesDefi = [e.onglet];
  depuisArcade = false; modeLibre = false;
  lancementDirect = true; montrer("jouer"); lancementDirect = false;
  demarrerDefi(d, { jouer: true, carnet: true, page: avant, planche: { champ, retour, page: versPage, retourPage, nom: e.nom_courant } });
  questionsClassique = QUESTIONS_REVISION;
  if (typeof majHautJeu === "function") majHautJeu();   // « ← Planche »
  window.scrollTo(0, 0);
}
// La fin du passage (07, terminerDefi) : retour à la planche, la case remplie (ou non), les empreintes de sa page
function finQuestionPlanche(d) {
  const e = especeParNom(d.nom), pl = d.planche;
  for (const id of ["fin-defi", "carte-rencontre", "hud-defi"]) { const el = document.getElementById(id); if (el) el.classList.add("cache"); }
  session = null;
  const trouvee = !!e && caseTrouvee(e, pl.champ);
  const b = e && d.pageAvant ? bilanPage(e, d.pageAvant) : null;
  if (b && b.gain && typeof ajouterRecompense === "function") {
    const id = ajouterRecompense(b.territoire, b.gain, `Page ${typeof deLEspece === "function" ? deLEspece(e) : e.nom_courant}`, `page|${e.nom_courant}|${Date.now()}`);
    setTimeout(() => { if (id && typeof recupererRecompenses === "function" && recompenseEnAttente(id)) recupererRecompenses([id], null); }, 700);
  }
  if (e && typeof verifierFichesCompletes === "function") verifierFichesCompletes([e]);
  if (pl.page) revenirPageQQR(pl, e); else revenirPlanche(pl.retour, e, pl.champ);
  afficherBulle(trouvee ? `✎ Noté sur sa page${b && b.chapitres.length ? ` · ${b.chapitres[0]} complet` : ""}` : pl.page ? "Pas cette fois : la question reste ouverte." : "Pas cette fois : la case reste à remplir.");
}
function revenirPlanche(r, e, champ) {
  filtreClasse = r.famille; filtreTerritoire = "Tous"; filtreTerritoireChoisi = true; decouvertesSeules = true;
  plancheOuverte = r.cle ? { famille: r.famille, cle: r.cle } : null;
  montrer("encyclopedie");
  const cible = e && document.querySelector(`.pl-planche [data-page="${CSS.escape(e.nom_courant)}"], .pl-planche [data-nom="${CSS.escape(e.nom_courant)}"]`);
  if (cible) { cible.scrollIntoView({ block: "center" }); cible.closest(".pl-rg, .pl-gp, li, figure")?.classList.add("pl-neuve"); }
  else window.scrollTo(0, 0);
}
// « ← Planche » (ou la touche retour) pendant la question
function quitterQuestionPlanche(pl) { if (pl.page) revenirPageQQR(pl, especeParNom(pl.nom)); else revenirPlanche(pl.retour, null, null); }
// Étape R355 : retour à la page de l'espèce (la question qui reste), avec son « ← » d'avant (l'expédition, si elle venait de là)
function revenirPageQQR(pl, e) {
  e = e || (pl.nom && especeParNom(pl.nom));
  if (!e) { montrer(typeof vueAccueil === "function" ? vueAccueil() : "accueil"); return; }
  if (typeof retourPageSuivant !== "undefined") retourPageSuivant = pl.retourPage || null;
  ouvrirPageEspece(e);
  window.scrollTo(0, 0);
}
