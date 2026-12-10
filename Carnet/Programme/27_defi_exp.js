// ==================================================================
// 27. CE QUI DÉPARTAGE DEUX ESPÈCES SANS PHOTO (repères, traces, tailles, moments)
//   Ce fichier portait le test « Me tester » d'une expédition (étapes E2-8 à R358). R402 (08/12/2026) : le test, son
//   repêchage, son écran de fin et le petit bilan sont retirés avec l'ancien parcours (une expédition se joue en sortie
//   d'apprentissage, 45). Il reste ici les règles communes que la sortie, le défi du lieu, les planches et le carnet
//   utilisent pour poser une question sans photo : un repère ne doit ni dire le nom, ni convenir aussi à un piège.
//   Les marques des anciens tests réussis restent lues dans les sauvegardes (suivi.defisExp, expeditionValidee, 37).
// ==================================================================
// Un mot du nom dans un texte donnerait la réponse (« Calotte bleu vif » → la mésange bleue ; « Gorge » → le rougegorge)
function racinesNom(e) { return [...motsRepere(e.nom_courant)].filter(w => w.length >= 4); }
function texteDitNom(texte, e) {
  const r = racinesNom(e);
  return [...motsRepere(texte)].some(w => w.length >= 4 && r.some(n => n.slice(0, 4) === w.slice(0, 4) || n.includes(w)));
}
function cartesReperes(o) { const r = reperesDe(o); return r ? r.reperes : []; }
// Le même repère sur la carte d'une autre espèce : presque les mêmes mots ; ou, sur la même partie, la même couleur franche,
//   un même mot de couleur, ou deux mots en commun (« Tête noire, grandes joues blanches » et « Joues blanches… » : à moitié vrai)
const MOTS_COULEUR = ["noir", "blan", "jaun", "roug", "roux", "rous", "bleu", "vert", "gris", "brun", "oran", "rose", "viol", "dore", "beig", "fauv", "crem", "ocre", "somb", "argen", "pour"];
function couleursDe(t) { return [...motsRepere(t)].map(w => MOTS_COULEUR.find(c => w.startsWith(c))).filter(Boolean); }
// R377 (retours du 04/12, notes 4 et 5) : des couleurs voisines ne départagent pas sans photo (« Pattes rouge orangé » face à
//   « Pattes jaune orangé » ou « roses » ; « Bec rouge » face à un bec rouge orangé ou rose). Elles comptent comme une couleur commune.
const RACINES_VOISINES = (() => {
  const paires = [["roug", "oran"], ["roug", "rose"], ["roug", "roux"], ["roug", "rous"], ["roug", "pour"], ["rose", "pour"], ["rose", "viol"],
    ["oran", "jaun"], ["oran", "roux"], ["oran", "rous"], ["oran", "ocre"], ["oran", "fauv"], ["jaun", "dore"], ["jaun", "ocre"],
    ["roux", "rous"], ["roux", "brun"], ["rous", "brun"], ["roux", "fauv"], ["rous", "fauv"], ["brun", "fauv"], ["fauv", "ocre"], ["fauv", "beig"],
    ["beig", "crem"], ["dore", "ocre"]];
  const v = {};
  paires.forEach(([a, b]) => { (v[a] = v[a] || []).push(b); (v[b] = v[b] || []).push(a); });
  return v;
})();
function couleursProches(A, B) { return A.some(a => B.some(b => a === b || (RACINES_VOISINES[a] || []).includes(b))); }
function repereCommun(x, o) {
  const mx = motsRepere(x.texte), cx = couleursDe(x.texte);
  return cartesReperes(o).some(y => {
    if (!reperesDifferent(x.texte, y.texte)) return true;
    if (!x.partie || x.partie === "NA" || y.partie !== x.partie) return false;
    if (x.couleur && x.couleur !== "NA" && y.couleur === x.couleur) return true;
    if (couleursProches(couleursDe(y.texte), cx)) return true;
    return [...motsRepere(y.texte)].filter(w => mx.has(w)).length >= 2;
  }) || ficheCommune(x, o);
}

// ==================================================================
// Étape R284 (21/11 au soir, Notion 45.01, choix d'Aubin 5A ; notes 2b, 3, 6, 7 du 21/11 au soir) : dans Me tester, un repère
//   ou un indice n'est montré que s'il départage VRAIMENT. « Dos brun » posé face au campagnol agreste (« Pelage long et
//   ébouriffé », mais dos brun dans sa fiche), « Museau court et arrondi » face à la taupe, au renard et à la crossope (hors de
//   l'expédition, alors que les deux campagnols ont eux aussi le museau arrondi) : on gagnait sans lire le repère.
//   • Une fausse réponse doit CONTREDIRE le repère (pas seulement « dire autre chose ») : sur la même partie, une autre couleur
//     sans couleur commune, ou le contraire (court / long, pointu / arrondi, nu / poilu…) ; la fiche compte aussi (couleur,
//     couleur dominante, formes du museau, de la queue, des oreilles) : si elle porte le repère, la fausse réponse est écartée.
//   • Les fausses réponses ne viennent que de l'expédition ; s'il n'y en a pas 3 sûres, un autre repère, sinon une autre façon.
//   • Par les indices : plus d'indice ajouté « pour faire nombre » ; la taille ne sépare que si les fourchettes (mâles et
//     femelles comprises) ne se touchent pas ; fausses photos de l'expédition seulement.
// ==================================================================
const SENS_CONTRAIRES = [
  [/^court/, /^long/],
  [/^pointu/, /^(arrondi|rond)/],
  [/^nue?s?$/, /^(poilu|velu|touffu|fourni)/],
  [/^grand/, /^petit/],
  [/^clair/, /^(fonce|sombre)/],
  [/^large/, /^etroit/],
  [/^droit/, /^(courbe|recourbe|arque)/],
];
function motsSimples(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/[^a-z]+/).filter(Boolean); }
// Les « sens » d'un texte : "g:m" = le membre m du couple de contraires g (« Museau court et arrondi » → court, arrondi)
function sensDe(t) {
  const s = new Set(), mots = motsSimples(t);
  SENS_CONTRAIRES.forEach((g, gi) => g.forEach((re, mi) => { if (mots.some(w => re.test(w))) s.add(gi + ":" + mi); }));
  return s;
}
function sensContraires(a, b) {   // a et b disent le contraire l'un de l'autre sur au moins un couple, sans rien partager de ce couple
  for (const k of a) { const g = k.split(":")[0]; const autres = [...b].filter(z => z.split(":")[0] === g); if (autres.length && !autres.includes(k) && ![...a].some(z => z.split(":")[0] === g && autres.includes(z))) return true; }
  return false;
}
function sensCommun(a, b) { return [...a].some(k => b.has(k)); }
function couleursRepere(r) { return [...new Set([...couleursDe(r.texte), ...(r.couleur && r.couleur !== "NA" ? couleursDe(r.couleur) : [])])]; }
// Ce que la fiche dit de cette partie : couleurs (colonne « couleur », découpée par parties, et couleur dominante pour le dos,
//   le corps ou le pelage) et formes (museau, queue, oreilles)
const PARTIES_FICHE = { dos: /^(dos|dessus)/, corps: /^(corps|dessus)/, pelage: /^(pelage|dessus)/, ventre: /^(ventre|dessous)/, queue: /^queue/, tete: /^tete/,
  gorge: /^gorge/, poitrine: /^poitrine/, ailes: /^aile/, pattes: /^patte/, bec: /^bec/, museau: /^museau/, oreilles: /^oreille/, calotte: /^calotte/, cou: /^cou$/ };
const FORMES_FICHE = { museau: ["museau_forme"], queue: ["queue_forme"], oreilles: ["oreilles_forme", "oreilles_taille"] };
function ficheDe(o, partie) {
  const re = PARTIES_FICHE[partie];
  const morceaux = String(estRenseigne(o.couleur) ? o.couleur : "").split(/[,;]/).map(s => s.trim()).filter(Boolean);
  const general = ["dos", "corps", "pelage"].includes(partie);
  const couleurs = re ? morceaux.filter((m, k) => { const mots = motsSimples(m); return mots.some(w => re.test(w)) || (general && k === 0 && !Object.values(PARTIES_FICHE).some(r => mots.some(w => r.test(w)))); }) : [];
  if (general && estRenseigne(o.couleur_dominante)) couleurs.push(o.couleur_dominante);
  // R377 : la couleur du bec et celle des pattes ont leur propre colonne (le flamant « Bec : Rose » n'était pas lu)
  const propre = { bec: "bec_couleur", pattes: "pattes_aspect" }[partie];
  if (propre) { const v = lireCase(o, propre); if (estRenseigne(v) && v !== "NA") couleurs.push(v); }
  const formes = (FORMES_FICHE[partie] || []).map(c => lireCase(o, c)).filter(v => estRenseigne(v) && v !== "NA");
  return { couleurs: [...new Set(couleurs.flatMap(couleursDe))], sens: sensDe(formes.join(" ")) };
}
function ficheCommune(x, o) {
  if (!x.partie || x.partie === "NA") return false;
  const f = ficheDe(o, x.partie), cx = couleursRepere(x);
  return couleursProches(cx, f.couleurs) || sensCommun(sensDe(x.texte), f.sens);
}
// La fausse réponse contredit le repère : sur la même partie, sa carte (ou sa fiche) dit une autre couleur, ou le contraire
function contreditPar(x, couleurs, sens) {
  const cx = couleursRepere(x);
  return (cx.length && couleurs.length && !couleursProches(couleurs, cx)) || sensContraires(sensDe(x.texte), sens);
}
function ligneContredit(x, y) { return y.partie === x.partie && contreditPar(x, couleursRepere(y), sensDe(y.texte)); }
function repereContredit(x, o) {
  if (!x.partie || x.partie === "NA") return false;
  if (cartesReperes(o).some(y => ligneContredit(x, y))) return true;
  const f = ficheDe(o, x.partie);
  return contreditPar(x, f.couleurs, f.sens);
}
// R284 (45.04, choix 2A) : une espèce sans photo libre reste rencontrée (sa silhouette), mais n'est jamais posée dans les jeux,
//   ni comme bonne réponse ni comme fausse réponse (une silhouette « photo à venir » à côté de vraies photos n'aide pas)
function jouableEnJeu(e) { return !!e && estRenseigne(e.photo); }
// Les fourchettes de taille (mâles et femelles comprises) ; sans minimum connu : « jusqu'à » pour la bonne réponse (tout ce qui
//   est plus petit colle), les 6/10 du maximum pour une fausse réponse
function fourchetteTailleDefi(e, bonne) {
  const q = QUESTIONS.find(z => z.champ === "taille_max_cm"), v = q ? q.valeur(e) : null;
  if (typeof v !== "number") return null;
  const f = q.fourchette ? q.fourchette(e) : null;
  return f && f[0] < f[1] ? [Math.min(f[0], v), Math.max(f[1], v)] : [bonne ? 0 : v * 0.6, v];
}
function taillesDisjointes(e, o) {
  const a = fourchetteTailleDefi(e, true), b = fourchetteTailleDefi(o, false);
  if (!a || !b) return false;
  const [p, g] = a[1] < b[0] ? [a, b] : b[1] < a[0] ? [b, a] : [null, null];
  return !!p && g[0] / Math.max(p[1], 0.01) >= 1.2;   // un écart net entre les deux fourchettes
}
// R285 (47.02, note 4) : un repère de silhouette ne se comprend pas seul (« Petite, ronde, queue courte », « Trapu, pattes
//   courtes », « Papillon de taille moyenne ») : il n'est jamais donné sans photo
const MOTS_SILHOUETTE = /^(et|tres|petit|petite|petits|petites|grand|grande|gros|grosse|rond|ronde|trapu|trapue|massif|massive|elance|elancee|svelte|mince|fin|fine|dodu|dodue|robuste|allonge|allongee|compact|compacte|minuscule|enorme|fluet|fluette)$/;
function repereDeSilhouette(t) {
  const debut = motsSimples(String(t).split(",")[0]);
  return (debut.length > 0 && debut.every(w => MOTS_SILHOUETTE.test(w))) || /silhouette|allure|taille moyenne/.test(motsSimples(t).join(" "));
}
// Les repères qu'on peut donner seuls : ceux de la photo principale, sur une partie dite, sans le nom dedans (parties visibles d'abord)
function reperesInterrogeables(e) {
  const r = reperesDe(e);
  if (!r) return [];
  return reperesPourForme(r, formePourPhoto(r, "")).filter(x => x.partie && x.partie !== "NA" && x.texte && !texteDitNom(x.texte, e) && !repereDeSilhouette(x.texte))
    .map((x, i) => ({ x, i })).sort((a, b) => rangPartie(a.x.partie) - rangPartie(b.x.partie) || a.i - b.i).map(o => o.x);
}
// ==================================================================
// Étape R285 (47.02, choix « B » d'Aubin du 21/11, 20 h 25 ; notes 2, 4 et 5 du 21/11 au soir sur la 1.28.0) : « Par les
//   indices » et « Le repère » restent, à la même fréquence, mais justes et qui orientent. Aubin : « L'indice ne doit pas
//   forcément être unique à une espèce mais la combinaison d'indices doit l'être » ; un joueur qui connaît les animaux trouve
//   à coup sûr. Le défaut de R284 : une simple différence de fiche passait pour une exclusion (la chevêche « écartée » parce
//   que sa fiche dit « Pelotes de réjection » et non « Cris nocturnes », ou « À l'aube et au crépuscule » et non « la nuit »).
//   • Activité : l'aube et le crépuscule recoupent le jour ET la nuit ; seuls « le jour » et « la nuit » s'excluent.
//   • Indice de présence : chaque fiche n'en a qu'un, son absence ne prouve rien. N'écartent que les indices propres à un
//     groupe (pelotes et fientes : oiseaux ; guano : chauves-souris ; mue : reptiles, insectes, araignées, crustacés…).
//     Les cris et les chants ne sont pas un indice de présence ici (ils sont retirés du texte).
//   • Où : le milieu principal n'est qu'un milieu parmi d'autres ; il n'écarte que ce qui vit dans l'eau face à ce qui vit
//     sur la terre ferme (un poisson face à un renard), jamais deux milieux de terre ou deux milieux d'eau.
//   • Taille : dite en comparaison avec un animal connu (« De la taille d'un merle »), seulement si les 4 réponses ont la même
//     mesure (du bec à la queue, sans la queue…), avec des fourchettes nettement séparées.
// ==================================================================
const CRIS_INDICE = /^(des |les )?(cris?|chants?|choeurs?|roucoulements?|hurlements?|claquements?|stridulations?|sifflements?)\b/;
// Les indices propres à un groupe : qui peut les laisser (familles du jeu, ou ordre pour les chauves-souris)
const INDICES_DE_GROUPE = [
  { re: /pelote/, peut: o => o.onglet === "Oiseaux" },
  { re: /fiente|rochers blanchis/, peut: o => o.onglet === "Oiseaux" },
  { re: /^plumes?\b/, peut: o => o.onglet === "Oiseaux" },
  { re: /proies? (parfois )?empalee|empales/, peut: o => o.onglet === "Oiseaux" },
  { re: /guano/, peut: o => o.ordre === "Chiroptères" },
  { re: /^poils?$/, peut: o => o.onglet === "Mammiferes" },
  { re: /taupiniere|tumuli|souille|griffade|griffure|troncs? griffe|hutte|barrage/, peut: o => o.onglet === "Mammiferes" },
  { re: /\bmue\b|exuvie/, peut: o => ["Reptiles", "Insectes", "Araignees_mille_pattes", "Crustaces"].includes(o.onglet) },
  { re: /trace de reptation/, peut: o => o.onglet === "Reptiles" },
  { re: /^toiles? (ronde|en nappe|pouponniere)|^toile$/, peut: o => o.onglet === "Araignees_mille_pattes" },
  { re: /chenille|toiles? de chenilles|oothequ/, peut: o => o.onglet === "Insectes" },
  { re: /tetard/, peut: o => o.onglet === "Amphibiens" },
  { re: /frayere/, peut: o => o.onglet === "Poissons" },
  { re: /turricule|tortillons de sable/, peut: o => o.onglet === "Vers_meduses_compagnie" },
];
function elementsTrace(t) { return String(t || "").split(/,|;| et /).map(z => z.trim()).filter(Boolean); }
// Le texte de l'indice de présence pour Me tester : sans les cris ; vide s'il ne reste rien
function traceDefi(e) {
  const l = elementsTrace(traceDe(e)).filter(z => !CRIS_INDICE.test(simplifier(z)));
  return l.length ? majuscule(l.join(", ")) : "";
}
function groupesTrace(e) {
  const l = elementsTrace(traceDefi(e)).map(simplifier);
  return INDICES_DE_GROUPE.filter(g => l.some(z => g.re.test(z)));
}
// Les moments d'activité : jour, nuit, aube et crépuscule (« de jour comme de nuit » = tous)
function momentsActivite(t) {
  const s = motsSimples(t).join(" ");
  if (!s) return [];
  if (/jour comme de nuit|nuit comme de jour|toute la journee|a toute heure|jour et nuit/.test(s)) return ["jour", "nuit", "crepuscule"];
  const m = [];
  if (/\bjour\b|diurne|journee/.test(s)) m.push("jour");
  if (/\bnuit\b|nocturne/.test(s)) m.push("nuit");
  if (/aube|crepuscul|soir|matin/.test(s)) m.push("crepuscule");
  return m;
}
// R285 : deux activités ne s'excluent que si l'une est « le jour » seul et l'autre « la nuit » seule
function activitesExclues(a, b) {
  const x = momentsActivite(a), y = momentsActivite(b);
  const pur = m => m.length === 1 && m[0] !== "crepuscule";
  return pur(x) && pur(y) && x[0] !== y[0];
}
// R285 : vivre dans l'eau (poissons ; mollusques, crustacés, vers des eaux) ou sur la terre ferme
const MILIEUX_DE_BORD = ["Marais", "Dunes et plages", "Estuaires et lagunes"];
function especeDansLEauDefi(o) {
  const m = lireCase(o, "milieu_principal");
  return o.onglet === "Poissons" || (["Mollusques", "Crustaces", "Vers_meduses_compagnie"].includes(o.onglet) && MILIEUX_AQUATIQUES.includes(m) && !MILIEUX_DE_BORD.includes(m));
}
function especeSurTerreDefi(o) {
  const m = lireCase(o, "milieu_principal");
  return !!m && o.onglet !== "Poissons" && !MILIEUX_AQUATIQUES.includes(m) && !MILIEUX_DE_BORD.includes(m) && !["Mares et étangs", "Marais"].includes(m)
    && ["Mammiferes", "Oiseaux", "Reptiles", "Insectes", "Araignees_mille_pattes", "Mollusques"].includes(o.onglet);
}
// R285 : la taille dite en comparaison, avec des animaux connus mesurés de la même façon
const TAILLES_CONNUES = {
  "du bec à la queue": [["un roitelet", 9], ["une mésange", 12], ["un moineau", 15], ["un merle", 25], ["un pigeon", 32], ["une corneille", 47], ["une buse", 53], ["un héron cendré", 95], ["un cygne", 150]],
  "de long, sans la queue": [["une souris", 8], ["un rat", 20], ["un écureuil", 22], ["un hérisson", 25], ["un lapin", 40], ["un chat", 50], ["un renard", 70], ["un chevreuil", 120], ["un sanglier", 150], ["un cerf", 210]],
  "au garrot": [["un chat", 30], ["un renard", 40], ["un chevreuil", 70], ["un cerf", 120]],
  "de long|Poissons": [["un vairon", 8], ["une sardine", 20], ["une truite", 40], ["un brochet", 90], ["un thon", 200]],
  "de long|Reptiles": [["un lézard des murailles", 20], ["un lézard vert", 35], ["une vipère", 65], ["une couleuvre", 130]],
  "de long|Amphibiens": [["une rainette", 4.5], ["une grenouille", 9], ["une salamandre", 18]],
  "de long|Crustaces": [["une crevette", 5], ["une écrevisse", 11], ["un homard", 45]],
  "de long": [["une fourmi", 0.6], ["une coccinelle", 0.7], ["une abeille", 1.3], ["un hanneton", 2.7], ["une sauterelle verte", 5], ["un ver de terre", 12]],
  "(coquille)": [["un petit-gris (escargot)", 3.5], ["une moule", 6], ["une huître", 10]],
};
function mesureDefi(o) { return mesureTaille(o).fiche; }
function tailleMilieu(o) { const f = fourchetteTailleDefi(o, false); return f ? Math.sqrt(Math.max(f[0], 0.01) * f[1]) : null; }
// R296 (« Un peu plus petit qu'un pigeon » quand le pigeon ramier est une des 4 photos : ambigu) : `exclus` = les espèces
//   de la question ; l'animal de comparaison n'est jamais l'une d'elles (ni le pigeon pour le pigeon ramier, ni le merle pour le merle noir)
function tailleComparee(o, exclus) {
  const m = tailleMilieu(o), mes = mesureDefi(o);
  const refs = TAILLES_CONNUES[mes + "|" + o.onglet] || TAILLES_CONNUES[mes];
  if (!m || !refs) return "";
  const noms = [o, ...(exclus || [])].map(z => simplifier(z.nom_courant));   // jamais « un peu plus petit qu'un rat » pour le rat noir
  const meilleur = refs.filter(r => { const mot = simplifier(r[0].replace(/^(un|une) /, "").split(/[ (]/)[0]); return !noms.some(n => n.includes(mot)); }).sort((a, b) => Math.abs(Math.log(m / a[1])) - Math.abs(Math.log(m / b[1])))[0];
  if (!meilleur) return "";
  const [nom, v] = meilleur;
  const k = m / v, de = nom.replace(/^(un|une) /, "$1 ");
  if (k > 1.6) return `Plus grand que ${de}`.replace("que un", "qu'un").replace("que une", "qu'une");
  if (k < 0.62) return `Plus petit que ${de}`.replace("que un", "qu'un").replace("que une", "qu'une");
  if (k > 1.18) return `Un peu plus grand qu'${de}`;
  if (k < 0.85) return `Un peu plus petit qu'${de}`;
  return `De la taille d'${de}`;
}
// 3A : un indice sépare-t-il la bonne espèce de cette fausse photo ? (R285 : seulement si l'indice la contredit vraiment)
function separeParIndice(e, i, o, exclus) {
  if (i.taille || i.etiq === "Taille") return mesureDefi(e) === mesureDefi(o) && taillesDisjointes(e, o) && !!tailleComparee(e, exclus)
    && Math.abs(Math.log(tailleMilieu(e) / tailleMilieu(o))) >= Math.log(1.5) && tailleComparee(o, exclus) !== tailleComparee(e, exclus);
  if (i.etiq === "Indice de présence") {
    if (!traceDefi(e)) return false;
    const mien = simplifier(traceDefi(o));
    return groupesTrace(e).some(g => !g.peut(o) && !elementsTrace(mien).some(z => g.re.test(z)));
  }
  if (i.etiq === "Activité") return activitesExclues(lireCase(e, "activite"), lireCase(o, "activite"));
  if (i.etiq === "Où") return (especeDansLEauDefi(e) && especeSurTerreDefi(o)) || (especeSurTerreDefi(e) && especeDansLEauDefi(o));
  return false;
}
// R407 : la manche « Qui est qui ? » n'a plus de porte (son code était déjà parti) ; reste ce petit outil, qui sert ailleurs
// « du merle noir », « de la mésange bleue », « de l'hermine », « des… »
function deNomAvecArticle(e) { const t = nomAvecArticle(e); return /^le /.test(t) ? "du " + t.slice(3) : /^les /.test(t) ? "des " + t.slice(4) : "de " + t; }


// L'erreur expliquée, côte à côte (choix d'Aubin 2A) : votre choix, la bonne réponse, puis ce qui les sépare
// R243 : le bloc « Ce qui les sépare » seul (sert aussi à Coup d'œil)
function blocSepare(bonne, choisie, sujet) {
  const s = separeEntre(bonne, choisie, sujet);
  const ligne = (e, rp, cls) => `<li><i class="${cls}"></i><span><b>${echapper(majuscule(nomCourt(e)))} :</b> ${echapper(minusculeTexte(rp.texte))}</span></li>`;
  return s ? `<div class="dfx-separe"><small>${s.titre}</small>${s.critere ? `<p>${echapper(majuscule(s.critere))}</p>`
      : `<ul>${ligne(bonne, s.bonne, "ok")}${s.choisie ? ligne(choisie, s.choisie, "ko") : ""}</ul>`}</div>` : "";
}
function erreurCoteACote(bonne, choisie, sujet, autreBloc) {   // R283 : autreBloc = l'explication propre à la façon (repère, indices) ; R294 : "" = aucune
  const bloc = autreBloc !== null && autreBloc !== undefined ? autreBloc : blocSepare(bonne, choisie, sujet);
  return `<div class="dfx-erreur"><small class="dfx-pas">Pas cette fois</small><b class="dfx-cetait">C'était ${echapper(nomAvecArticle(bonne))}</b>
      <div class="dfx-duo agrandir-groupe"><figure class="ko agr" data-legende="Votre choix · ${echapper(choisie.nom_courant)}"><figcaption>Votre choix</figcaption><span class="agr-cadre">${celluleImage(choisie, true)}${LOUPE_SVG}</span><span>${echapper(choisie.nom_courant)}</span></figure>`
    + `<figure class="ok agr" data-legende="La bonne réponse · ${echapper(bonne.nom_courant)}"><figcaption>La bonne réponse</figcaption><span class="agr-cadre">${q2Image(bonne, sujet)}${LOUPE_SVG}</span><span>${echapper(bonne.nom_courant)}</span></figure></div>${bloc}</div>`;   // R239 (16b) : toucher pour agrandir
}
// La bonne espèce sous la forme de la photo posée (la femelle si c'était la femelle)
function q2Image(e, sujet) {
  const p = sujet ? photosDe(e).find(x => x.sujet === sujet) : null;
  return p ? imagePhoto(p.src, e.nom_courant, true) : celluleImage(e, true);
}
function nomCourt(e) { return e.nom_courant; }
function minusculeTexte(t) { return t ? t.charAt(0).toLowerCase() + t.slice(1) : ""; }
// Ce qui sépare deux espèces : un repère de chaque carte sur la même partie du corps, mais différent
// (« cravate noire sur le ventre jaune » / « tache blanche sur la nuque » s'il n'y a pas de partie commune) ;
// sinon le critère du groupe « À ne pas confondre » ; sinon le premier repère de chacune ; sinon rien.
// Étape R243 (17/11, note 21 du 16/11, tâche 36.21) : on cherche d'abord sur les parties presque toujours visibles sur une photo
//   (tête, museau, couleur du dos, ailes, coquille…), ensuite seulement queue, pattes, dessous ou détails à la loupe.
const ORDRE_PARTIES_VISIBLES = ["tete", "museau", "calotte", "bec", "oeil", "gorge", "cou", "poitrine", "dos", "corps", "ailes", "ailes_avant",
  "coquille", "carapace", "abdomen", "thorax", "cephalothorax", "crete", "cornes", "oreilles", "ventre", "ailes_arriere", "bouche", "antennes",
  "pinces", "nageoire_dos", "nageoire_cote", "queue", "nageoire_queue", "nageoires_dessous", "pattes"];
function rangPartie(p) { const i = ORDRE_PARTIES_VISIBLES.indexOf(p); return i < 0 ? ORDRE_PARTIES_VISIBLES.length : i; }
function separeEntre(bonne, choisie, sujet) {
  const rb = typeof reperesDe === "function" ? reperesDe(bonne) : null, rc = typeof reperesDe === "function" ? reperesDe(choisie) : null;
  const lb = (rb ? reperesPourForme(rb, formePourPhoto(rb, sujet || "")) : []).map((x, i) => ({ x, i }))
    .sort((a, b) => rangPartie(a.x.partie) - rangPartie(b.x.partie) || a.i - b.i).map(o => o.x);   // R243 : les parties visibles d'abord
  const lc = rc ? reperesPourForme(rc, formePourPhoto(rc, "")) : [];
  const different = (a, b) => typeof reperesDifferent === "function" ? reperesDifferent(a.texte, b.texte) : a.texte !== b.texte;
  // R243 : partie par partie (les plus visibles d'abord), la paire la plus comparable (le plus de mots en commun, mais différente)
  const communs = (a, b) => { if (typeof motsRepere !== "function") return 0; const A = motsRepere(a.texte), B = motsRepere(b.texte); return [...A].filter(w => B.has(w)).length; };
  for (const p of [...new Set(lb.map(x => x.partie))]) {
    if (!p || p === "NA") continue;
    let meilleure = null;
    for (const x of lb.filter(z => z.partie === p)) for (const y of lc.filter(z => z.partie === p))
      if (different(x, y) && (!meilleure || communs(x, y) > meilleure.n)) meilleure = { x, y, n: communs(x, y) };
    if (meilleure) return { titre: "Ce qui les sépare", bonne: meilleure.x, choisie: meilleure.y };
  }
  const g = typeof CONFUSIONS !== "undefined" ? CONFUSIONS.find(gr => gr.especes.includes(bonne.nom_courant) && gr.especes.includes(choisie.nom_courant) && gr.critere) : null;
  if (g) return { titre: "Ce qui les sépare", critere: g.critere };
  if (lb.length && lc.length) {
    const y = lc.find(z => different(lb[0], z));
    if (y) return { titre: "Pour les reconnaître", bonne: lb[0], choisie: y };
  }
  if (lb.length) return { titre: `Pour ${pe(bonne).la} reconnaître`, bonne: lb[0], choisie: null };
  return null;
}

// Les espèces gagnées : toutes si le défi est réussi ; sinon celles réussies 2 fois sur 2
function reconnaitreParDefi(x, especes) {
  suivi.reconnuesDefi = suivi.reconnuesDefi || [];
  for (const e of especes) {
    if (!estIdentifiee(e)) acquerir(e, IDENTIFICATION);
    if (!suivi.reconnuesDefi.includes(e.nom_courant)) suivi.reconnuesDefi.push(e.nom_courant);
    if (typeof marquerRevue === "function") marquerRevue(x.id, e);   // elle compte pour cette expédition (étape 316)
  }
  sauvegarder();
}





