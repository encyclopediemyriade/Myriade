// ==================================================================
// 85. LA RENCONTRE (étape R531, 25/12/2026 ; choix d'Aubin du 25/12, « 1A · 2A · 3A · 4A · 5A » ; fiche prompt_rencontre_code.md)
//   Critère : « Une partie, un animal. On le trouve en réfléchissant, on reste avec lui, et le lendemain on sait encore en
//   raconter deux choses. Deux parties de suite ne se jouent pas pareil. »
//   • Où : les lieux de RENCONTRE_LIEUX, c'est-à-dire les 110 lieux, dans la vraie partie depuis R783 (01/01/2027). Les 767 anciennes sorties restent
//     dans le code, les données et la sauvegarde ; elles ne se montrent plus.
//   • La page du lieu : sa photo en plein écran, son nom, trois signes de sortes différentes (rctSignes).
//   • Une rencontre (écran #vue-rct, R533, choix d'Aubin du 25/12, « 1A · 2A · 3A · 4A · 5A · 6A ») : la piste (deux indices, quatre
//     animaux : deux pourraient correspondre, puis un seul) · l'apparition · un milieu qui change à chaque partie (l'entrée « Et si c'était… ? », des cartes, un geste) · le fait étonnant, toujours en
//     dernier, un autre à chaque retour · la fin (trois repères, l'animal croisé en chemin).
//     Toutes les trois rencontres, la halte. Une information n'est jamais dite deux fois dans une partie (colonnes « sujet »).
//   • Le fil du lieu (R534) : un rond par rencontre sur la page du lieu ; la finale : 86_finale_tissee.js.
//   • La règle « épuré » : un écran = une image, une phrase utile, un geste ; la question qui dit quoi faire reste à chaque partie.
//   • Le contenu : Données\rencontres.xlsx, Outils\gen_rencontres.py → rencontres.js (RENCONTRES).
//   Comment c'est branché : pour ces lieux, expeditionsDuChapitre (17) rend une « sortie » par rencontre (x.rencontre). La médaille,
//     la finale, l'Accueil et la carte comptent alors tout seuls. Les vraies sorties du lieu (expeditionsDuChapitreTout) continuent
//     de décrire le lieu et sa finale ; celles déjà faites restent dans la sauvegarde.
//   Sauvegarde : suivi.sorties["rencontre|territoire|lieu|clé"] (comme une sortie finie), suivi.rencontre = { derniere (manière), suite,
//     milieu (le dernier), dits (R559 : « clé|sujet » → combien de fois dit), vus : par animal { faits, dernierFait, entree, milieux, dernierMilieu, cartes (« animal|sujet »), halte (le sujet) } }.
//     Une sauvegarde de R531 à R539 marche telle quelle (« vus.pari » : le premier fait est déjà vu ; les cartes notées par leur texte sont oubliées).
//   L'essai : essai_rencontre.html (jeu.html?essai=arree) a SA sauvegarde (00_ouverture.js, 02) : la vraie partie n'est pas touchée.
//   R552 : l'habit « plus vivant » (le décor, les noms ou les photos, le mouvement) est dans 90_rencontre_vivante.js (rvOui, rvDeux…).
//   R560 (26/12/2026, choix d'Aubin « 3A · 7A », puis « 1A » sur la maquette ; fiche prompt_retouches_ecrans_code.md) : plus de « Continuer » après
//     une réponse. L'écran montre un instant le juste ou le faux, puis l'écran suivant arrive en fondu avec, juste au-dessus de sa question, une
//     case sombre : ce que c'était, et l'explication (rctApres, rctCase). « Et si c'était… ? » n'est plus un écran : sa phrase se pose au-dessus
//     de la première carte. À la fin, la case du fait étonnant remplace le repère « Son secret ». Gardent un bouton : l'apparition, les deux
//     animaux après une erreur sur la piste, le détail une fois trouvé. Critère : « Chaque touche fait choisir ou découvrir, presque jamais
//     juste avancer. Et du premier écran au dernier, on ne quitte pas le paysage. »
//   R583 (27/12/2026, retours d'Aubin sur la baie, choix « 1A » ; fiche prompt_retours_27-12_code.md) : LA RÉPONSE RESTE AVEC SA QUESTION. Elle remplace
//     le principe de R560. Après une réponse (une carte, un geste, le fait étonnant), sur le même écran, l'encadré de l'information devient
//     « La réponse » (la bonne réponse, puis l'explication) ; la question et les réponses marquées restent. En bas : « Touchez pour continuer » ;
//     un toucher n'importe où avance (rctApres). Plus rien de la question d'avant sur l'écran suivant (rctCase n'existe plus), fin comprise.
//     Critère : « À tout moment, on sait à quelle question on vient de répondre, et pourquoi la suivante arrive. »
//   R584 (27/12/2026, choix d'Aubin « 2A · 3A ») : L'ENTRÉE ET LA SORTIE DE LA COMPARAISON. Juste avant la première carte, à chaque rencontre, la page
//     « Comparons-les » (rctComparer) : les deux photos l'une au-dessus de l'autre, chacune avec son nom, et, la première fois, « Et si c'était… ? »
//     et sa raison (elle n'est plus sur la carte). La règle des photos d'Aubin : les cartes dont la réponse se lit sur les photos (c.p) ne sont plus
//     tirées ; un animal qui n'aurait alors plus deux cartes garde les siennes, et sa page se passe de photos (rct.duo). Le retour : sur l'écran du
//     fait étonnant, une bande ocre « Revenons au… ». Un fait étonnant sans phrase avant la question n'a plus d'encadré avec le nom de l'animal :
//     seulement le petit titre « Un fait étonnant ».
//   R783 (01/01/2027, choix d'Aubin) : LA RENCONTRE EST OUVERTE À TOUS. Retour en arrière : RENCONTRE = false ci-dessous, puis assembler_programme.py.
//     L'essai (« Pour tester », 11) garde sa partie à lui et l'a toujours allumée. Les anciens contrôles l'éteignent (window.SANS_RENCONTRE, tests/commun.py).
//     Rien n'est converti dans la sauvegarde. Ce qui PROPOSE une partie lit sortiesAffichees ; ce qui COMPTE ce qui est fait lit sortiesToutes ;
//     une ancienne sortie encore demandée par un bouton oublié ouvre la page de son lieu (rctAncienne, les branchements).
// ==================================================================
let RENCONTRE = true;   // R783 : ouverte à tous ; false : les anciennes sorties reviennent
if (typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE) RENCONTRE = true; else if (window.SANS_RENCONTRE) RENCONTRE = false;
const RENCONTRE_LIEUX = [   // une ligne par lieu ; ajouter à la fin, ne jamais changer l'ordre (&lieu=N). R582 : la baie ; R604 et suivantes : les autres
  "Massif armoricain|Monts d'Arrée",
  "Massif armoricain|Baie du Mont-Saint-Michel",
  "Massif armoricain|Golfe du Morbihan",
  "Massif armoricain|Marais de Brière",
  "Massif armoricain|Suisse normande",
  "Massif armoricain|Lac de Grand-Lieu",
  "Massif armoricain|Bocage vendéen",
  "Massif armoricain|Forêt de Brocéliande",
  "Massif armoricain|Presqu'île de Crozon",
  "Massif armoricain|Les Sept-Îles",
  "Massif central|Chaîne des Puys",
  "Massif central|Brioude et le val d'Allier",
  "Massif central|Causse Méjean",
  "Massif central|Aubrac",
  "Massif central|Gorges du Tarn et de la Jonte",
  "Massif central|Puy Mary",
  "Massif central|Salers",
  "Massif central|Étangs du Forez",
  "Massif central|Mont Aigoual",
  "Massif central|Plateau de Millevaches",
  "Bassin parisien et Val de Loire|La Brenne",
  "Bassin parisien et Val de Loire|Forêt de Fontainebleau",
  "Bassin parisien et Val de Loire|Lac du Der",
  "Bassin parisien et Val de Loire|Paris, ses bois et ses parcs",
  "Bassin parisien et Val de Loire|Falaises d'Étretat",
  "Bassin parisien et Val de Loire|Forêt de Compiègne",
  "Bassin parisien et Val de Loire|Estuaire de la Seine",
  "Bassin parisien et Val de Loire|Sologne",
  "Bassin parisien et Val de Loire|Chinon et la Vienne",
  "Bassin parisien et Val de Loire|Chambord et la Loire",
  "Alpes|Massif de la Chartreuse",
  "Alpes|Gorges du Verdon",
  "Alpes|Vallée de la Vésubie",
  "Alpes|La Vallouise",
  "Alpes|Lac d'Annecy",
  "Alpes|Lac de Serre-Ponçon",
  "Alpes|Le Diois",
  "Alpes|Mont Ventoux",
  "Alpes|Vercors",
  "Alpes|Pralognan-la-Vanoise",
  "Pyrénées|Cerdagne",
  "Pyrénées|Vallée d'Ossau",
  "Pyrénées|Forêt d'Iraty",
  "Pyrénées|Tourbière de Bernadouze",
  "Pyrénées|Saint-Jean-Pied-de-Port",
  "Pyrénées|Villefranche-de-Conflent",
  "Pyrénées|Cirque de Gavarnie",
  "Pyrénées|Vallée de Baïgorry",
  "Pyrénées|Lac de Lourdes",
  "Pyrénées|Vallée d'Aspe",
  "Jura|Pontarlier et le château de Joux",
  "Jura|Vallée de la Loue",
  "Jura|Forêt du Risoux et Les Rousses",
  "Jura|Saut du Doubs et lac de Chaillexon",
  "Jura|Reculée de Baume-les-Messieurs",
  "Jura|Tourbières de Frasne",
  "Jura|Lacs de Remoray et de Saint-Point",
  "Jura|Haute Chaîne du Jura",
  "Jura|Le Mont d'Or",
  "Jura|Lac de Nantua",
  "Vosges|Gérardmer et son lac",
  "Vosges|Riquewihr et le vignoble",
  "Vosges|Remiremont et la vallée de la Moselle",
  "Vosges|Mont Sainte-Odile",
  "Vosges|Vallée de Munster",
  "Vosges|Plateau des Mille Étangs",
  "Vosges|Le Donon et la vallée de la Bruche",
  "Vosges|Château du Falkenstein et étang de Hanau",
  "Vosges|Ballon d'Alsace",
  "Vosges|Le Grand Ballon",
  "Plaines de l'Est et val de Saône|Rhinau et la forêt du Rhin",
  "Plaines de l'Est et val de Saône|Metz et la vallée de la Moselle",
  "Plaines de l'Est et val de Saône|Tournus et le val de Saône",
  "Plaines de l'Est et val de Saône|Louhans et le bocage bressan",
  "Plaines de l'Est et val de Saône|L'étang de Lindre",
  "Plaines de l'Est et val de Saône|Dijon et la Côte de Nuits",
  "Plaines de l'Est et val de Saône|L'Isle Crémieu",
  "Plaines de l'Est et val de Saône|Langres et son plateau",
  "Plaines de l'Est et val de Saône|Monthermé et la vallée de la Meuse",
  "Plaines de l'Est et val de Saône|Strasbourg et le Rhin",
  "Bassin aquitain|Moissac, entre Tarn et Garonne",
  "Bassin aquitain|Coteaux du Gers",
  "Bassin aquitain|Barthes de l'Adour",
  "Bassin aquitain|Rocamadour et le causse",
  "Bassin aquitain|Dune du Pilat",
  "Bassin aquitain|Marais poitevin",
  "Bassin aquitain|Île d'Oléron",
  "Bassin aquitain|Vallée de la Dordogne",
  "Bassin aquitain|Lac de Cazaux-Sanguinet",
  "Bassin aquitain|Estuaire de la Charente",
  "Méditerranée|Gorges de l'Hérault",
  "Méditerranée|Pic Saint-Loup",
  "Méditerranée|Lac du Salagou",
  "Méditerranée|Étang de Thau",
  "Méditerranée|Camargue",
  "Méditerranée|La Crau",
  "Méditerranée|Les Alpilles",
  "Méditerranée|Gorges du Gardon",
  "Méditerranée|Massif des Maures",
  "Méditerranée|Les Calanques",
  "Corse|Réserve naturelle de Scandola",
  "Corse|Monte Cinto et le Niolo",
  "Corse|Plateau du Coscione",
  "Corse|Cap Corse",
  "Corse|Désert des Agriates",
  "Corse|Forêt d'Aïtone",
  "Corse|Corte et la vallée de la Restonica",
  "Corse|Ajaccio et les îles Sanguinaires",
  "Corse|Étang de Biguglia",
  "Corse|Bouches de Bonifacio",
];
// R572 (27/12/2026, « Les autres lieux ») : PLUS RIEN NE SUPPOSE UN SEUL LIEU. Ajouter un lieu = une ligne de plus ci-dessus (et son contenu, rencontres.js).
//   • L'essai s'ouvre sur le lieu demandé (…&lieu=1 : sa place dans RENCONTRE_LIEUX), sinon sur le dernier lieu ouvert dans l'essai, sinon sur le premier.
//   • Ce qui a été dit (suivi.rencontre.dits) se compte par lieu : « territoire|lieu|clé|sujet ». Les Monts d'Arrée gardent leurs compteurs d'avant
//     (« clé|sujet ») : aucune sauvegarde ne change. Sans cela, un animal revu ailleurs aurait vite « tout dit », et le quizz du lieu n'aurait plus de question neuve.
//   • Les faits étonnants déjà vus se comptent pour l'animal, tous lieux réunis : revu ailleurs, il montre d'abord un fait pas encore vu.
function rctLieuEssai() {
  const m = /[?&]lieu=(\d+)/.exec(location.search), k = m ? RENCONTRE_LIEUX[+m[1]] : rctLu().lieuEssai;
  return RENCONTRE_LIEUX.includes(k) && typeof RENCONTRES !== "undefined" && RENCONTRES[k] ? k : RENCONTRE_LIEUX[0];
}
function rctCleDits(t, nom, cle) { const k = rctCle(t, nom); return k === RENCONTRE_LIEUX[0] ? cle : `${k}|${cle}`; }
// R603 (28/12/2026) : UN FICHIER PAR TERRITOIRE. rencontres.js ne donne que le léger (clé, animal, manière, signe, dessin) : de quoi dessiner la page du lieu, la
//   carte et la médaille. Le reste (Rencontres/<territoire>.js) est demandé une seule fois, à l'ouverture d'un lieu de ce territoire ; le téléphone le garde
//   (service-worker.js) : un territoire déjà ouvert marche hors connexion.
const rctDemandes = new Map();
const rctPret = t => typeof RENCONTRES_LUES === "undefined" || RENCONTRES_LUES.has(t) || !RENCONTRES_FICHIERS[t];
function rctLireTerritoire(t) {   // une promesse : tenue quand les rencontres du territoire sont là
  if (rctPret(t)) return Promise.resolve();
  if (!rctDemandes.has(t)) rctDemandes.set(t, new Promise((oui, non) => {
    const s = document.createElement("script"); s.src = `../${RENCONTRES_FICHIERS[t]}?v=${VERSION_JEU}`;
    s.onload = () => { if (rctPret(t)) oui(); else s.onerror(); }; s.onerror = () => { rctDemandes.delete(t); s.remove(); non(); };   // on pourra redemander
    document.head.appendChild(s);
  }));
  return rctDemandes.get(t);
}
// R784 : le toucher se voit tout de suite (« Le lieu s'ouvre… »), sans rien bloquer ; deux touchers n'ouvrent que le dernier demandé
let rctAttendu = null;
function rctAvec(t, suite) {
  const moi = rctAttendu = {}; let z = document.getElementById("rct-charge");
  if (!z) { z = document.createElement("div"); z.id = "rct-charge"; z.setAttribute("role", "status"); document.body.appendChild(z); }
  z.textContent = "Le lieu s'ouvre…";
  const fin = f => () => { if (rctAttendu !== moi) return; rctAttendu = null; z.remove(); f(); };
  rctLireTerritoire(t).then(fin(suite), fin(() => afficherBulle("Pour ouvrir ce lieu la première fois, il faut une connexion")));
}
const RCT_GAIN = 3, RCT_GAIN_CROISE = 1;   // comme une sortie : +1 l'animal, +2 la fin ; +1 par animal croisé, une seule fois
function reglerRencontre(oui) { RENCONTRE = !!oui; }

// ---- Le contenu et l'ordre des signes ----
function rctCle(t, nom) { return t + "|" + nom; }
function rctActif(t, nom) { return RENCONTRE && RENCONTRE_LIEUX.includes(rctCle(t, nom)) && typeof RENCONTRES !== "undefined" && !!RENCONTRES[rctCle(t, nom)]; }
const rctMemo = new Map();
function rctSorties(t, nom) {   // une « sortie » par rencontre, dans l'ordre du classeur ; son titre est le signe, jamais l'animal
  const k = rctCle(t, nom);
  if (!rctMemo.has(k)) {
    const c = chapitreParNom(t, nom);
    rctMemo.set(k, (RENCONTRES[k] || []).map((z, i) => ({ id: `rencontre|${k}|${z.cle}`, territoire: t, chapitre: nom, ordre: i + 1, titre: z.signe, milieu: "",
      photo: c ? c.photo : "", especes: [z.espece], liste: [especeParNom(z.espece)].filter(Boolean), rencontre: z })).filter(x => x.liste.length));
  }
  return rctMemo.get(k).slice();
}
function rctParId(id) {
  if (!String(id || "").startsWith("rencontre|")) return null;
  for (const k of RENCONTRE_LIEUX) { const i = k.indexOf("|"), x = rctActif(k.slice(0, i), k.slice(i + 1)) && rctSorties(k.slice(0, i), k.slice(i + 1)).find(y => y.id === id); if (x) return x; }
  return null;
}
function rctSuivi() { const r = suivi.rencontre = suivi.rencontre || {}; for (const c of ["derniere", "suite", "vus"]) r[c] = r[c] || {}; return r; }
// R559 : combien de fois chaque information a été dite à l'écran, pour chaque animal, d'une partie à l'autre (suivi.rencontre.dits["clé|sujet"]).
//   Le quizz (87) ne redemande pas ce qui a déjà été dit deux fois. Une sauvegarde sans compteur part de zéro.
//   R572 : « cle » est la clé de l'animal dans le lieu en cours (rctCleDits) ; rctIci(cle) la donne pendant une rencontre.
const rctIci = cle => rctCleDits(rct.t, rct.nom, cle);
function rctDit(cle, sujets) { const r = rctSuivi(), d = r.dits = r.dits || {}; for (const s of sujets || []) { const k = `${cle}|${s}`; d[k] = (d[k] || 0) + 1; } }
function rctDits(cle, sujets) { const d = rctLu().dits || {}; return Math.max(0, ...(sujets || []).map(s => d[`${cle}|${s}`] || 0)); }   // le plus dit des sujets
function rctLu() { return (typeof suivi === "object" && suivi && suivi.rencontre) || {}; }
// Les signes du moment : trois au plus, de sortes différentes, les animaux de la saison d'abord. La sorte qu'on vient de jouer
//   n'y est pas, ni un choix qui obligerait plus tard à jouer deux fois de suite la même sorte.
function rctSignes(t, nom) {
  const rang = x => { const v = seVoitEnSaison(x.liste[0]); return v === false ? 1 : 0; };
  const reste = rctSorties(t, nom).filter(x => !sortieFinie(x)).sort((a, b) => rang(a) - rang(b) || a.ordre - b.ordre);
  const derniere = (rctLu().derniere || {})[rctCle(t, nom)] || "", nb = {};
  for (const x of reste) nb[x.rencontre.maniere] = (nb[x.rencontre.maniere] || 0) + 1;
  const possible = m => {   // après m, le reste peut-il encore alterner ?
    const n = reste.length - 1;
    return Object.keys(nb).every(k => { const c = nb[k] - (k === m ? 1 : 0); return c <= n - c + (k === m ? 0 : 1); });
  };
  const choisir = ok => { const pris = []; for (const x of reste) { const m = x.rencontre.maniere; if (pris.length < 3 && ok(m) && !pris.some(y => y.rencontre.maniere === m)) pris.push(x); } return pris; };
  for (const ok of [m => m !== derniere && possible(m), m => m !== derniere, () => true]) { const l = choisir(ok); if (l.length) return l; }
  return [];
}

// ---- La partie (R533 : une question qui dit quoi faire reste toujours affichée) ----
//   j'écarte (deux indices, quatre animaux) → l'apparition → le milieu (il change à chaque partie) → le fait étonnant → la fin
let rct = null;   // { x, z, e, t, nom, neuf, crois: [espèces], fait, moment, file: [écrans à venir], total, erreurs, fini, medaille }
const rctZone = () => document.getElementById("vue-rct");
const rctQ = s => rctZone().querySelector(s);
const rctMaj = s => s.charAt(0).toUpperCase() + s.slice(1);
const rctNom = e => rctMaj(leNom(e));
const rctDuNom = e => leNom(e).replace(/^le /, "du ").replace(/^(la |l')/, "de $1");
const rctDeNom = n => (n.charAt(0).toLowerCase() + n.slice(1)).replace(/^le /, "du ").replace(/^les /, "des ").replace(/^(la |l')/, "de $1");   // « La loutre » → « de la loutre » (le nom court)
const rctAuNom = n => (n.charAt(0).toLowerCase() + n.slice(1)).replace(/^le /, "au ").replace(/^les /, "aux ").replace(/^(la |l')/, "à $1");
const rctImg = (src, alt, cl) => `<img class="${cl || "rct-ph"}" src="${srcEcran(src)}" alt="${echapper(alt || "")}" onerror="if (this.src.includes('/moy/')) this.src='${src}'">`;
const rctSon = s => { if (typeof jouerSon === "function") { try { jouerSon(s); } catch (err) { /* rien */ } } };
const rctTrop = ev => typeof toucherTropRapproche === "function" && toucherTropRapproche(ev);
const rctCalme = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rctBoutons = () => [...rctZone().querySelectorAll("[data-i]")];
const rctCroise = (a, b) => (a || []).some(x => (b || []).includes(x));   // deux textes disent-ils la même chose ? (colonne « sujet »)
function slugPhotoRct(e) { return String(e.photo || "").split("/").pop().replace(/\.\w+$/, ""); }
// Les images d'une partie (R535) : toutes demandées dès le choix de la piste, gardées en mémoire. Un écran et ses images paraissent
//   ensemble : on attend celles qui manquent, une seconde au plus ; leur place est déjà prise, le texte ne bouge pas.
const rctImages = new Map(), RCT_ATTENTE = 1000;
function rctCharger(srcs) { for (const s of srcs) if (s && !rctImages.has(s)) { const i = new Image(); i.src = s; rctImages.set(s, i); } }
const rctPetite = src => typeof photoMini === "function" ? photoMini(src) : src;
function rctEnsemble(z) {
  const l = z ? [...z.querySelectorAll("img")].filter(i => { i.loading = "eager"; return !i.complete; }) : []; if (!l.length) return;
  z.classList.add("rct-attend");
  let n = l.length; const voir = () => { clearTimeout(m); z.classList.remove("rct-attend"); }, m = setTimeout(voir, RCT_ATTENTE);
  for (const i of l) { let vu = false; const fin = () => { if (!vu && i.complete) { vu = true; if (!--n) voir(); } }; i.addEventListener("load", fin); i.addEventListener("error", () => setTimeout(fin, 60)); }
}
function rctPhotosDe(x) {
  const z = x.rencontre, e = x.liste[0], o = especeParNom(z.autre.e), g = z.geste && especeParNom(z.geste.e), grandes = [(innerHeight > innerWidth && z.photoHaute) || z.photo || photoEsp(e), z.photo || photoEsp(e), photoEsp(e), o && rdOui() ? photoEsp(o) : ""], petites = [e, o, g, ...z.pistes.filter(p => p.k !== 1 || z.maniere === "voix").map(p => especeParNom(p.e))].filter(Boolean).map(y => rctPetite(photoEsp(y)));
  for (const n of z.indices) if (n.cadre) petites.push(n.gros || n.img); else if (n.img) grandes.push(n.img); for (const f of z.paris) grandes.push(f.img, f.apres); for (const m of z.moments) grandes.push(m.img);
  if (z.geste && z.geste.g === "traces") for (const y of [e, g]) petites.push(`Empreintes/${slugPhotoRct(y)}.svg`);
  if (RENCONTRE_MOUSSE && rdOui()) petites.push(...grandes.filter(Boolean).map(rctPetite));   // R804 : la lumière du fond
  return [...new Set([...grandes.filter(Boolean).map(srcEcran), ...petites, ...rvPhotosDe(z)])];
}
// Les couleurs. R598 (27/12/2026, choix d'Aubin « 2A ») : dans la rencontre redessinée, la bonne réponse est en vert plein avec sa coche, juste
//   ou faux : on la voit au premier coup d'œil. Elle garde la classe « juste » quand on s'est trompé : l'onde qui part du doigt et le son de
//   réussite restent réservés à une vraie réussite (« ok »). Faux : « Votre réponse » se pose sur l'autre. Ce qu'on n'a pas touché s'éteint.
//   Jamais de rouge. (Avant, R535 : vert seulement si le joueur a réussi, la bonne réponse manquée prenait un simple bord.)
function rctMarquer(B, bon, choisi) {
  B.forEach((b, i) => { b.disabled = true; b.classList.add(i === bon ? (bon === choisi ? "ok" : "juste") : i === choisi ? "choisi" : "eteint"); });
  if (bon !== choisi) B[choisi].insertAdjacentHTML("beforeend", `<small class="rct-votre">Votre réponse</small>`);
}
// Après une erreur entre deux animaux (R537, 6A) : les deux restent côte à côte, ce qu'on a choisi et ce que c'était, avec leur voix
//   si c'en était une ; l'indice d'avant quitte l'écran ; une phrase nomme les deux.
function rctEtait(choisi, juste, texte, suite, voix) {
  const un = (e, dit, cl) => `<div class="${cl}"><small>${dit}</small>${imgMini(photoEsp(e), "")}<b>${echapper(rctNom(e))}</b>${voix && fichierSon(e) !== "NA" ? boutonEcoute(fichierSon(e), { taille: "petit", texte: "Écouter" }) : ""}</div>`;
  //   R566 : dans la fiche, l'encadré devient « La réponse » ; le nom n'est écrit qu'une fois, sous sa photo
  rctQ(".rct-corps").innerHTML = fiInfo("La réponse", `<div class="rct-etait">${un(choisi, "Votre réponse", "choisi")}${un(juste, `C'était ${pe(juste).elle === "il" ? "lui" : "elle"}`, "juste")}</div><p class="rct-dit">${echapper(texte)}</p>`);
  rctZone().querySelectorAll(".ecoute").forEach(b => b.onclick = ev => { rctZone().querySelectorAll(".ecoute").forEach(y => { if (y !== ev.currentTarget && y.lecteurEcoute && !y.lecteurEcoute.paused) y.lecteurEcoute.pause(); }); toucherEcoute(ev.currentTarget); });
  rctEnsemble(rctQ(".rct-corps")); window.scrollTo(0, 0); rctSuite("Continuer", suite);
}
const rctQuestionHaut = t => `<h1 class="rct-qg">${echapper(t)}</h1>`;
// Un dessin d'empreinte : son échelle, trop petite dans le fichier, est cachée et redessinée en grand
//   sansEchelle (R539) : au premier temps de la piste, quand la taille trancherait entre les deux animaux possibles ; elle paraît au second
function rctTrace(f, sansEchelle, nue) {   // nue (R595) : sans « taille réelle » ni « agrandie ×2 » : les deux empreintes à choisir se présentent pareil
  const k = (typeof RENCONTRE_ECHELLES !== "undefined" && RENCONTRE_ECHELLES[f]) || null;
  return `<span class="rct-trace"><span><img src="${(nue && typeof RENCONTRE_TRACES_NUES !== "undefined" && RENCONTRE_TRACES_NUES[f]) || f}" alt=""></span>${k ? `<small${sansEchelle ? ` class="plus-tard"` : ""}><i style="width:${k[0]}%"></i>${k[1]}</small>` : ""}</span>`;
}

function lancerRencontre(x) {
  if (!x || !x.rencontre) return;
  if (!rctPret(x.territoire)) { rctAvec(x.territoire, () => lancerRencontre(x)); return; }   // R603
  if (!estOuverte(x)) { afficherBulle("Ce lieu n'est pas encore ouvert"); return; }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof noterPartie === "function") noterPartie(true);
  if (typeof prendreDepuisAccueil === "function") prendreDepuisAccueil();
  if (typeof choisirChapitre === "function") choisirChapitre(x.territoire, x.chapitre);
  suivi.derniereExpedition = suivi.derniereExpedition || {}; suivi.derniereExpedition[x.territoire] = x.id;   // R783 : le lieu en cours de l'Accueil et de la carte
  const c = chapitreParNom(x.territoire, x.chapitre);
  rct = { x, z: x.rencontre, e: x.liste[0], t: x.territoire, nom: x.chapitre, crois: [], file: [], total: 1, erreurs: 0, fini: false,
    empreintes: empreintesTotal(), medaille: medailleLieu(x.territoire, c) };
  rctCharger(rctPhotosDe(x));
  if (rdOui()) rdPretes(rctPhotosDe(x), 8000);   // R591 : toutes les photos de la rencontre sont décodées pendant la piste
  montrer("rct");
  rctPiste();
}
// Un écran : son avancée (0 à 100), son contenu, le bouton du bas
function rctEcran(pc, html, bouton, action, fond) {   // fond : seulement dans l'habit vivant (90)
  if (rvOui()) { rvEcran(pc, html, bouton, action, fond); return; }
  rvEteindre();
  arreterCri();
  rctZone().classList.remove("noir");
  rctZone().innerHTML = `<div class="rct-tete"><button type="button" id="rct-quitter" aria-label="Quitter la rencontre">←</button><div class="rct-barre" role="progressbar" aria-label="Avancée" aria-valuenow="${Math.round(pc)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div></div>
    <div class="rct-corps" aria-live="polite">${html}</div><div class="rct-pied"></div>`;
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) rctQuitter(); };
  if (bouton) rctSuite(bouton, action);
  rctEnsemble(rctQ(".rct-corps"));
  window.scrollTo(0, 0);
}
const rctHtmlSuite = texte => `<button type="button" class="rct-go">${echapper(texte)}</button>`;
function rctSuite(texte, action, pose) {   // pose (R588) : le bouton est déjà dans l'écran (rvPoser l'a mis avant de caler la photo)
  const p = rctQ(".rct-pied"); if (!pose) p.innerHTML = rctHtmlSuite(texte);
  p.firstChild.onclick = ev => { if (!rctTrop(ev)) action(); };
  if (!pose && rctZone().classList.contains("vivant")) { rvTenir(); const x = rctQ(".rct-ex:not(:empty)"); if (x) rctAmener(x); }
}
function rctAmener(z) { if (z) z.scrollIntoView({ block: "nearest", behavior: rctCalme() ? "auto" : "smooth" }); }
function rctDire(texte) {   // l'explication, sous les réponses, amenée sous les yeux
  if (rdOui()) { rdRaison(texte); return; }   // R690 : sous la question
  const z = rctQ(".rct-ex"); z.innerHTML = `<p class="rct-dit">${echapper(texte)}</p>`; rctAmener(z);
}
// R560 : après une réponse. Le juste ou le faux se voit un instant, puis l'écran suivant vient en fondu ; il pose la case (rctCase) juste
//   au-dessus de sa question. Les boutons gardent leur place d'un écran à l'autre : les touches sont ignorées pendant le fondu et un court
//   instant après (rctGele), pour qu'un double toucher ne réponde pas à la question suivante. Jamais de photo dans la case.
let RCT_GEL = 400, RCT_GEL_AILLEURS = 800;   // R590 : le temps mort après une réponse ; plus long pour un toucher hors du bouton « Continuer »
const rctGele = () => !!rct && Date.now() < (rct.gel || 0);
const rctPoint = t => /[.!?…]$/.test(t) ? t : t + ".";
function rctFondu(dessiner) {
  if (rctCalme()) { dessiner(); return; }
  if (document.startViewTransition) { const t = document.startViewTransition(dessiner); t.ready.catch(() => {}); t.finished.catch(() => {}); return; }
  dessiner(); const z = rctZone(); if (z.animate) z.animate([{ opacity: 0 }, { opacity: 1 }], 250);
}
// R583 : la réponse sur l'écran de sa question. cas : { ok, t (ce que c'était), x (l'explication) }. L'encadré de l'information devient « La réponse »,
//   dans un fondu ; la fiche grandit vers le haut, les réponses ne bougent pas (leur place en bas est gardée dès la question : rctReserver).
//   « Touchez pour continuer » est un vrai bouton (clavier : Entrée ou Espace) qui couvre tout l'écran, sauf la flèche de retour. RCT_GEL : un double
//   toucher ne saute pas l'explication.
function rctApres(cas, suite) {
  const partie = rct, corps = rctQ(".rct-corps"), info = corps.querySelector(".fi-info:not(.rct-avant), .rct-fait-k");
  rct.cas = cas;   // (lu par les contrôles)
  const boite = fiInfo("La réponse", `<p class="rct-case ${cas.ok ? "bien" : "autre"}">${cas.t ? `<b>${echapper(cas.t)}</b> ` : ""}${cas.x ? `<span>${echapper(cas.x)}</span>` : ""}</p>`, "rct-reponse");
  arreterCri();
  const haut = info && !rdOui() ? info.offsetHeight : 0;   // l'encadré ne rapetisse pas : la fiche ne fait que grandir, la photo ne se recadre pas (R598, redessinée : l'encadré a la taille de son texte, la question est en bas et ne bouge pas)
  if (rdOui()) { const z = rdExpl(); z.innerHTML = (cas.html || "") + rdBoite(cas.x, cas.t); }   // R690 : sous les réponses, dans la place gardée ; la mise en situation reste
  else if (info) info.outerHTML = boite; else corps.insertAdjacentHTML("afterbegin", boite);
  if (haut) corps.querySelector(".rct-reponse").style.minHeight = haut + "px";
  rct.gel = Date.now() + RCT_GEL;
  // R590 (27/12/2026, retour d'Aubin, note 10) : un vrai bouton « Continuer », le bouton clair habituel. Critère : « On voit toujours où appuyer ;
  //   ceux qui vont vite peuvent toucher n'importe où. » Toucher ailleurs avance aussi (.rct-partout : un voile sans rôle, pas un second bouton),
  //   sauf la flèche de retour, les boutons d'écoute et l'onglet « Essai ». Hors du bouton, le temps mort est plus long (RCT_GEL_AILLEURS).
  const titre = rdOui() && corps.querySelector(":scope > .rct-qg"), hautTitre = titre ? titre.getBoundingClientRect().top : 0;
  const p = rctQ(".rct-pied"), debut = Date.now(); p.innerHTML = `${rctHtmlSuite("Continuer")}<div class="rct-partout" aria-hidden="true"></div>`;
  const b = p.firstChild; b.classList.add("rct-continuer"); let fait = false;
  const aller = (ev, ailleurs) => {
    if (fait || rctTrop(ev) || rctGele() || rct !== partie || (ailleurs && Date.now() < debut + (RCT_GEL ? RCT_GEL_AILLEURS : 0))) return;
    fait = true; rct.gel = Infinity; rvFondus++;
    rctFondu(() => { if (rct === partie && corps.isConnected) { rct.cas = null; suite(); if (rct === partie) rct.gel = Date.now() + RCT_GEL; } });
  };
  //   Le voile est au-dessus de tout : un toucher sur la flèche, un bouton d'écoute ou « Continuer » est rendu à ce bouton (jamais d'avancée par un bouton d'écoute)
  b.onclick = ev => aller(ev, false);
  p.lastChild.onclick = ev => {
    const n = document.elementsFromPoint(ev.clientX, ev.clientY).map(y => y.closest("#rct-quitter, .ecoute, .rct-continuer")).find(Boolean);
    if (n === b) aller(ev, false); else if (n) n.click(); else aller(ev, true);
  };
  try { b.focus({ preventScroll: true }); } catch (err) { /* rien */ }
  if (rctZone().classList.contains("vivant")) rvTenir();
  if (titre) rctMonter(corps, titre, hautTitre - titre.getBoundingClientRect().top);
}
// R651 (28/12/2026, choix d'Aubin « 1A », maquette retours_28-12) : « Continuer » prend la place de la dernière réponse ; la question et les réponses marquées
//   montent ensemble d'un cran, en glissant (avant, leur place restait vide sous elles : deux réponses s'arrêtaient plus haut que quatre).
function rctMonter(corps, titre, d) {
  if (d < 1 || rctCalme() || !titre.animate) return;
  corps.style.overflow = "visible"; let n; for (const x of [titre, titre.nextElementSibling]) if (x) n = x.animate([{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.2,.8,.3,1)" });
  const fin = () => { corps.style.overflow = ""; }; n.finished.then(fin, fin);
}
// La place du bouton « Continuer », gardée dès la question : après la réponse, rien ne bouge sous l'encadré. R590 : c'est la hauteur du vrai bouton,
//   mesurée avec lui (le texte se resserre d'abord s'il manque de la place, jamais le bouton).
function rctReserver() {
  const p = rctQ(".rct-pied"), c = rctQ(".rct-corps"); if (rdOui() || !p || p.firstChild) return;   // R690 : rdReserver garde la place de l'explication et du bouton
  p.innerHTML = rctHtmlSuite("Continuer"); p.firstChild.style.visibility = "hidden";
  //   la mesure se fait sans les animations d'entrée (les réponses arrivent en glissant de quelques points : elles faisaient croire que la fiche débordait, et le texte se resserrait pour rien)
  const z = rctZone(); if (z.classList.contains("vivant")) { z.classList.add("rv-mesure"); delete c.dataset.cale; rvTenir(); z.classList.remove("rv-mesure"); }
  const h = p.firstChild.getBoundingClientRect().height;
  p.innerHTML = `<span class="rct-place" aria-hidden="true" style="height:${h}px"></span>`;
}
// R574 : après une bonne réponse qui mène à un autre écran (l'apparition, le détail à toucher) : la même validation
function rctValider(b, suite) { const partie = rct; rct.gel = Infinity; rvValider(() => rct === partie && b.isConnected, () => { suite(); if (rct === partie) rct.gel = Date.now() + RCT_GEL; }); }
// R564 : l'instant où la réponse marquée se voit, avant la suite (le site, le quizz). Un toucher passe plus vite : les réponses sont
//   déjà éteintes, il ne répond à rien. ms = 0 : tout de suite, sans attendre (les contrôles).
function rctInstant(ms, vivante, suite) {
  if (!ms) { suite(); return; }
  const z = rctZone(); let fait = false;
  const aller = ev => {
    if (fait || (ev && (rctTrop(ev) || (ev.target.closest && ev.target.closest("#rct-quitter"))))) return;
    fait = true; clearTimeout(m); z.removeEventListener("click", aller, true); if (vivante()) suite();
  };
  const m = setTimeout(aller, ms); setTimeout(() => { if (!fait) z.addEventListener("click", aller, true); }, 0);
}
// R567 : une phrase dite en passant (« Possible, mais… »), sur l'écran suivant. R583 : dans sa propre case, « Votre réponse », au-dessus du nouvel indice
//   (avant : en tête de l'encadré « L'indice », où elle se lisait comme une partie de l'indice).
function rctAvant() { const t = rct && rct.avant; if (!t) return ""; rct.avant = ""; return fiInfo("Votre réponse", `<p class="rct-possible">${echapper(t)}</p>`, "rct-avant"); }
function rctQuitter() {
  const r = rct; arreterCri(); rct = null; rctZone().classList.remove("noir"); rvEteindre();
  if (!r) { montrer("maison"); return; }
  const retour = () => {
    if (r.arrive) rctArrive = r.x.id;   // R534 : son portrait vient se poser dans son rond
    ouvrirLieu(r.t, r.nom);
    setTimeout(() => { rctArrive = ""; }, 1500);
    if (r.fini) {
      const n = empreintesTotal() - r.empreintes, m = medailleLieu(r.t, chapitreParNom(r.t, r.nom)), dit = [];
      if (m > r.medaille && MEDAILLES_LIEU[m]) dit.push(MEDAILLES_LIEU[m].titre);
      if (n > 0) dit.push(`+ ${n} empreinte${n > 1 ? "s" : ""}`);
      if (dit.length) afficherBulle(dit.join(" · "));
      setTimeout(() => { if (typeof verifierOuverture === "function") verifierOuverture(); }, 500);
    }
    if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, r.arrive ? 1500 : 700);
  };
  // la piste de l'espèce rare s'ouvre quand le lieu est fini : son annonce passe avant la page du lieu, comme après une sortie (70)
  const rare = r.fini && typeof rareAAnnoncer === "function" ? rareAAnnoncer({ fin: true, x: r.x }) : null;
  if (rare) { ouvrirAnnonceRare(rare, retour); const b = document.getElementById("er-suivre"); if (b) b.textContent = "Suivre sa piste"; document.querySelectorAll(".er-texte").forEach(rctMots); } else retour();
}
// Un animal entre au carnet, comme un animal rencontré aujourd'hui
function rctAuCarnet(e) {
  const nouvelle = !estReconnue(e);
  if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); }
  if (typeof noterTerrain === "function") noterTerrain(e, cleLieuNote(rct.t, rct.nom), "A", { nouvelle });
  sauvegarder();
}
function rctCroiser(e) { if (e && e !== rct.e && !rct.crois.includes(e)) { rct.crois.push(e); rctAuCarnet(e); } }

// 1. La piste (R536, 2A et 3A) : le premier indice pourrait correspondre à deux animaux, on les cherche ; le second départage ces deux-là.
//   Celui qui pourrait correspondre passe en vert et reste ; un autre s'efface avec sa raison, sans rouge, et compte comme une erreur.
//   Les voix se jouent autrement : les animaux viennent un par un, « Possible » ou « Pas possible ».
const rctCadre = c => `transform:scale(${(100 / c[2]).toFixed(3)}) translate(-${c[0]}%,-${c[1]}%)`;   // un morceau carré de la vraie photo, dans un rond (R578)
// R566 : l'image d'un indice prend la place de la photo (rctFondIndice) ; son texte va dans l'information. Sans l'habit vivant, l'image reste au-dessus du texte.
function rctIndice(i) {
  const n = rct.z.indices[i]; if (rvOui() || !n.img) return "";
  return n.cadre ? `<div class="rct-cadre"><img src="${n.img}" alt="Un détail de l'animal" style="${rctCadre(n.cadre)}"></div>` : /^Empreintes\//.test(n.img) ? rctTrace(n.img, n.sansEchelle) : rctImg(n.img, "", "rct-ph basse");
}
function rctFondIndice(i, de) {   // de : le morceau de photo d'avant (la vue se déplace vers le nouveau)
  const z = rct.z, n = z.indices[i], decor = { src: z.decor, genre: "decor", teinte: z.teinte };
  if (!rvOui()) return null;
  if (z.maniere === "voix" && rdOui()) return { ...decor, objet: rctSonPhoto() };   // R652 : on écoute dès le premier indice, au milieu de la photo
  if (!n.img) { const a = i ? z.indices[0] : null; return a && a.img && /^Empreintes\//.test(a.img) ? { ...decor, objet: rctTrace(a.img) } : null; }   // l'empreinte reste, avec son échelle
  if (n.cadre && rdOui() && !rdNet(n)) return null;   // R591 : un gros plan qu'il faudrait agrandir ne se montre pas : l'indice se lit en texte
  if (n.cadre) return { src: n.img, gros: n.gros, genre: "cadre", cadres: [de || n.cadre, n.cadre] };   // R578 : dans le rond (la larve de R569 aussi)
  if (/^Empreintes\//.test(n.img)) return { ...decor, objet: rctTrace(n.img, n.sansEchelle) };
  return { src: n.img, genre: "indice" };
}
// R652 (28/12/2026, choix d'Aubin « 2A ») : LE CHANT DÈS LA PREMIÈRE QUESTION. Critère : « Si l'indice est un son ou une trace, on l'entend ou on la voit tout de
//   suite. » Le bouton est au milieu du paysage, un peu assombri ; rien ne se lance tout seul ; il ne dit que « Écouter » (jamais un nom, lecteur d'écran compris).
//   « Pas de son ? », en petit sous la phrase, écrit le cri en mots (rctCriMots) ; au second indice, le bouton reste et le texte de l'indice 2 s'ajoute.
const rctSonPhoto = () => boutonEcoute(fichierSon(rct.e), { taille: "moyen", texte: "Écouter" }).replace('class="ecoute ', 'class="rd-ecoute ecoute ');
const rctVoixOui = () => rdOui() && rvOui() && rct.z.maniere === "voix";
function rctBrancherSon() {
  const b = rctQ(".rd-ecoute"), l = rctQ(".rct-lire"); if (b) b.onclick = ev => toucherEcoute(ev.currentTarget);
  if (l) l.onclick = ev => { const n = document.createElement("p"); n.className = "rct-lire"; n.textContent = rctCriMots(rct.e) || rct.z.indices[1].t; ev.currentTarget.replaceWith(n); rvTenir(); };
}
const rctPetit = (b, texte) => { const s = b.querySelector("small") || b.appendChild(document.createElement("small")); s.textContent = texte; };
// R567 (choix d'Aubin « 3A · 5A ») : une seule question, un seul animal à toucher. Le bon : il apparaît tout de suite, et l'indice qui n'a pas
//   servi se lit à l'apparition. L'autre animal possible : ce n'est pas une erreur, « Possible, mais… », puis l'indice suivant et le choix entre
//   les deux. Un animal qui ne convient pas : sa raison, il s'efface, on réessaie (une erreur, sans rouge). Critère : « Dès qu'on sait, on peut
//   le dire, sans devoir toucher un animal auquel on ne croit pas. » Avant : « Deux animaux pourraient correspondre. Lesquels ? », et pour
//   les voix « … : est-ce possible ? », un animal après l'autre.
const RCT_QUI = "Qui est-ce ?";
function rctQuestionPiste() { const z = rct.z; return z.maniere !== "voix" ? RCT_QUI : `Qui peut ${/\bcri/i.test(z.indices[0].t) ? "crier" : "chanter"} ainsi ?`; }
function rctPiste() {
  const z = rct.z, l = melanger(z.pistes.slice());
  rctDit(rctIci(z.cle), z.d || z.sujets); rct.premier = false; rct.avant = "";
  rctEcran(10, `${fiInfo("L'indice", `${rctIndice(0)}<p class="rct-indice-t">${echapper(z.indices[0].t)}</p>${rctVoixOui() ? `<button type="button" class="rct-lien rct-lire">Pas de son ?</button>` : ""}`)}${rctQuestionHaut(rctQuestionPiste())}
    <div class="rct-choix rct-noms">${l.map((p, i) => `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(p.n)}</b></button>`).join("")}</div>`, "", null, rctFondIndice(0));
  if (rctVoixOui()) rctBrancherSon();
  if (rdOui()) { rdPrevoirRencontre(); rdReserverRaisons(l.filter(p => p.k === 1).map(p => p.x)); }
  rctBoutons().forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || rctGele()) return;
    const p = l[b.dataset.i]; b.disabled = true;
    if (p.k === 1 && rdOui()) { rct.erreurs++; b.classList.add("parti"); rdRaison(p.x); rctSon("mauvaise"); return; }   // R591 : la raison se lit dans l'information, les réponses ne bougent pas
    if (p.k === 1) { rct.erreurs++; b.classList.add("parti"); rctPetit(b, p.x); rctSon("mauvaise"); rvTenir(); return; }
    rctBoutons().forEach(y => { y.disabled = true; if (y !== b && !y.classList.contains("parti")) y.classList.add("eteint"); });
    rctSon("bonne");
    if (!p.k) {   // le bon, dès le premier indice
      b.classList.add("ok"); rct.premier = true;
      rctValider(b, () => { if (z.maniere === "detail") rctDetail(); else rctTrouve(); }); return;
    }
    b.classList.add("possible"); rctPetit(b, "Possible, mais…");
    rct.avant = `${p.oui ? p.oui.replace(/^Oui : /, "Possible : ").replace(/\.$/, "") + ". Mais" : "Possible, mais"} un autre animal l'est aussi.`;
    rctValider(b, () => rctSecondIndice(l));
  });
}
// R554, la règle d'Aubin (« Attention aux photos de l'animal, toujours ») : ph, l'indice parle du corps, ou un des animaux a plusieurs allures
const rctCache = i => rvOui() && !!rct.z.indices[i].ph;
function rctTrouve() { rctCroiser(especeParNom(rct.z.croise)); rctApparition(); }   // l'animal croisé entre au carnet ; il ne se montre qu'à la fin
const RCT_LEQUEL = "Et maintenant, lequel est-ce ?";
function rctSecondIndice(l) {   // seulement les deux animaux qui restent
  const m = rct.z.maniere, deux = l.filter(p => p.k !== 1);
  if (m === "detail") { rctDetail(); return; }
  if (m === "voix") { rctVoix(deux); return; }
  const [a, b] = rct.z.indices;
  rctEcran(20, `${rctAvant()}${fiInfo("L'indice", `${rctIndice(1) || (b.img ? "" : rctIndice(0))}<p class="rct-indice-t">${echapper(b.t)}</p>`)}${rctQuestionHaut(RCT_LEQUEL)}
    <div class="rct-choix rct-noms">${l.map((p, i) => p.k === 1 ? "" : `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(p.n)}</b></button>`).join("")}</div>`, "", null, rctFondIndice(1, a.cadre));
  rctZone().querySelectorAll(".rct-trace .plus-tard").forEach(s => s.classList.remove("plus-tard"));
  if (rdOui()) rdReserverInfo(deux.filter(p => p.k).map(p => ["", p.x]));
  rctDepartager(l);
}
function rctDepartager(l) {
  const B = rctBoutons(), bon = B.findIndex(b => !l[b.dataset.i].k);
  B.forEach((b, i) => {
    b.onclick = ev => {
      if (rctTrop(ev) || rctGele()) return;
      rctMarquer(B, bon, i);
      if (i === bon) { rctSon("bonne"); rctValider(b, rctTrouve); return; }
      const p = l[b.dataset.i]; rct.erreurs++; rctSon("mauvaise"); arreterCri();
      if (rdOui()) { rctApres({ ok: false, t: `C'était ${leNom(rct.e)}.`, x: p.x }, rctTrouve); return; }   // R690 : la question et les réponses restent, l'explication vient dessous
      rctEtait(especeParNom(p.e), rct.e, p.x, rctTrouve);
    };
  });
}
// Rendre un cri à son animal : une écoute, deux photos ; « Pas de son ? » l'écrit. Une erreur : rctEtait.
function rctCri(p, juste, texte, faux, suite, titre, cache, avant) {   // p : les deux animaux ; faux(e) : la phrase quand on se trompe ; avant : une phrase au-dessus du son (R589 : seulement la piste ; le geste a sa forme, rctGesteCris)
  const l = melanger(p.slice());
  //   R566 : le son et « Pas de son ? » sont dans l'information ; les deux noms, un par ligne (avec leur portrait quand la règle des photos le permet)
  return { html: `${rctAvant()}${fiInfo("L'indice", `${avant ? `<p>${echapper(avant)}</p>` : ""}${rctVoixOui() ? `<p class="rct-indice-t">${echapper(texte)}</p>` : fiSon(fichierSon(juste), "Sa voix", `<button type="button" class="rct-lien rct-lire">Pas de son ?</button>`)}`)}${rctQuestionHaut(titre || RCT_QUI)}
    <div class="rct-deux fi-noms${cache ? " rv-sans" : ""}">${l.map((e, i) => `<button type="button" data-i="${i}">${cache ? "" : imgMini(photoEsp(e), "")}<span>${echapper(rctNom(e))}</span></button>`).join("")}</div><div class="rct-ex" role="status"></div>`,
    brancher() {
      if (rctVoixOui()) rctBrancherSon(); else rctQ(".ecoute").onclick = ev => toucherEcoute(ev.currentTarget);
      if (rctQ(".rct-lire")) rctQ(".rct-lire").onclick = ev => { const n = document.createElement("p"); n.className = "rct-lire"; n.textContent = texte; ev.currentTarget.replaceWith(n); rvTenir(); };
      const B = rctBoutons();
      B.forEach(b => b.onclick = ev => {
        if (rctTrop(ev) || rctGele()) return;
        const e = l[b.dataset.i], bon = B.find(y => l[y.dataset.i] === juste);
        if (rdOui() && e !== juste) {   // R690 : rien ne bouge ; les deux voix s'écoutent sous les réponses, l'une après l'autre
          rctMarquer(B, B.indexOf(bon), B.indexOf(b)); rct.erreurs++; rctSon("mauvaise");
          rctApres({ ok: false, t: `C'était ${leNom(juste)}.`, x: faux(e), html: rdDeuxVoix([e, juste]) }, suite); rdBrancherVoix(); return;
        }
        B.forEach(y => y.disabled = true);
        if (e === juste) { bon.classList.add("ok"); rctSon("bonne"); rctValider(b, suite); return; }
        rct.erreurs++; rctSon("mauvaise"); arreterCri();
        rctEtait(e, juste, faux(e), suite, true);
      });
    } };
}
function rctVoix(l) {
  const z = rct.z, c = rctCri(l.map(p => especeParNom(p.e)), rct.e, z.indices[1].t, e => l.find(p => p.e === e.nom_courant).x, rctTrouve, RCT_LEQUEL, rctCache(1), z.avecVoix);
  rctEcran(20, c.html, "", null, rdOui() ? rctFondIndice(1) : null);
  if (rdOui()) rdReserver(l.filter(p => p.k).map(p => rdDeuxVoix(l.map(y => especeParNom(y.e))) + rdBoite(p.x)), "Continuer");
  c.brancher();
}
// Un détail à toucher sur la photo (5A) : la question, la consigne, un doigt qui montre le geste (jamais au bon endroit) ; deux aides, puis il se montre
//   R566 et R568 : la photo prend la place de la photo, et c'est elle qu'on touche ; l'endroit est toujours entier dans le cadre (rvCadrerToucher, 90)
function rctDetail() {
  const z = rct.z, dans = (x, y) => { const [g, h, d, bas] = rdZone(z.zone, rctQ(".rct-zoom")); return x >= g && x <= d && y >= h && y <= bas; }; let n = 0;   // R591 : 44 points au moins
  if (!rvOui()) { rctDetailAvant(); return; }
  const fond = rct.fondDetail = { src: z.indices[1].img, gros: z.gros, px: z.px, genre: "toucher", ratio: z.ratio, zone: z.zone, doigt: true };
  //   R593 : « Un seul détail de la photo le dit. » n'y est plus ; la consigne est dans la question
  rctEcran(20, rdOui() ? `${rctAvant()}<p class="fi-k rct-fait-k">Regardez bien la photo</p>${rdMousse() ? `<h1 class="rct-qg rd-detail">${echapper(z.qd)} <span>Touchez le détail qui les différencie.</span></h1>` : rctQuestionHaut(`${z.qd} Touchez le détail qui les différencie.`)}`
    : `${rctAvant()}${fiInfo("À vous", `<p class="rct-touchez">${echapper(z.indices[1].t)}</p><div class="rct-ex" role="status"></div>`)}${rctQuestionHaut(`${z.qd} Touchez le détail.`)}`, "", null, fond);
  if (rdOui()) rdReserverAides(z.aides);   // R596 : la place de l'aide la plus longue est gardée : la question ne descend pas quand elle s'affiche
  const b = rctQ(".rct-photo"), zoom = rctQ(".rct-zoom");
  const rond = (x, y, cl) => { rctZone().querySelectorAll(".rct-rond, .rct-doigt").forEach(i => i.remove()); zoom.insertAdjacentHTML("beforeend", `<i class="rct-rond ${cl}" style="left:${x}%;top:${y}%"></i>`); };
  const fini = trouve => {
    b.disabled = true; rond(z.rond[0], z.rond[1], trouve ? "ok" : "juste");
    if (!trouve) rct.erreurs++;
    rctSon(trouve ? "bonne" : "mauvaise");
    if (rdOui()) { rctValider(b, rctTrouve); return; }   // R593 : le nom et la raison arrivent sur cet écran, sur cette photo
    rctValider(b, () => {   // R574 : le rond se voit (vert, avec l'onde, s'il est trouvé), puis la réponse
      rctQ(".rct-corps").innerHTML = fiInfo("La réponse", `<div class="rct-ex" role="status"><p class="rct-dit">${echapper(z.trouve)}</p></div>`);
      rctSuite("Continuer", rctTrouve);
    });
  };
  b.onclick = ev => {
    if (rctGele()) return;
    if (!ev.detail) { fini(false); return; }   // au clavier : on ne peut pas viser, le détail se montre
    const r = zoom.getBoundingClientRect(), x = 100 * (ev.clientX - r.left) / r.width, y = 100 * (ev.clientY - r.top) / r.height;
    if (dans(x, y)) { fini(true); return; }
    if (n >= 2) { fini(false); return; }
    rond(x, y, "x"); rctDire(z.aides[n++]);
  };
}
function rctDetailAvant() {   // sans l'habit vivant : la photo dans la page, comme avant R566
  const z = rct.z, [g, h, d, bas] = z.zone, dans = (x, y) => x >= g && x <= d && y >= h && y <= bas; let n = 0;
  rctEcran(20, `${rctQuestionHaut(z.qd)}<p class="rct-q rct-touchez">${echapper(z.indices[1].t)} <b>Touchez‑le.</b></p>
    <button type="button" class="rct-photo" style="aspect-ratio:${z.ratio}" aria-label="La photo : touchez le détail"><span class="rct-zoom">${rctImg(z.indices[1].img, "")}</span></button><div class="rct-ex" role="status"></div>`);
  const b = rctQ(".rct-photo"), zoom = rctQ(".rct-zoom");
  const rond = (x, y, cl) => { b.querySelectorAll(".rct-rond").forEach(i => i.remove()); zoom.insertAdjacentHTML("beforeend", `<i class="rct-rond ${cl}" style="left:${x}%;top:${y}%"></i>`); };
  const fini = trouve => {
    b.disabled = true; rond(z.rond[0], z.rond[1], trouve ? "ok" : "juste");
    zoom.style.transformOrigin = `${z.rond[0]}% ${z.rond[1]}%`; zoom.classList.add("pres");
    if (!trouve) rct.erreurs++;
    rctSon(trouve ? "bonne" : "mauvaise");
    rctQ(".rct-touchez").remove(); rctDire(z.trouve);
    rctSuite("Continuer", rctTrouve);
  };
  b.onclick = ev => {
    if (!ev.detail) { fini(false); return; }
    const r = b.getBoundingClientRect(), x = 100 * (ev.clientX - r.left) / r.width, y = 100 * (ev.clientY - r.top) / r.height;
    if (dans(x, y)) { fini(true); return; }
    if (n >= 2) { fini(false); return; }
    rond(x, y, "x"); rctDire(z.aides[n++]);
  };
}

// 2. L'apparition (R537, 7A) : la grande photo, calée sur la tête, se fond dans le noir ; le nom et une phrase de la saison se posent dessus.
//   Tout est là en une seconde, et une touche affiche l'écran complet. Déjà vue dans la piste (détail, morceaux) : elle s'élargit.
function rctApparition() {
  if (rdOui()) { rdDenouement(); return; }   // R593 : plus de page plein écran ; le nom se pose sur l'écran du dernier indice
  const { z, e } = rct, v = rctZone(), vue = z.indices[1], deja = !!vue.img && (!!vue.cadre || !!z.rond) && [z.photo, photoEsp(e)].includes(vue.img);   // R569 : seulement si l'indice montrait déjà sa photo (pas une larve)
  rct.neuf = !estReconnue(e);
  rctAuCarnet(e);
  rctComposer();
  rctDit(rctIci(z.cle), rct.moment.s);
  arreterCri();
  const [x, y] = z.rond || (vue.cadre ? [vue.cadre[0] + vue.cadre[2] / 2, 0] : [50, 50]), haut = innerHeight > innerWidth, src = deja ? vue.img : (haut && z.photoHaute) || z.photo || photoEsp(e), ou = haut && z.venue ? `;object-position:${z.venue[0]}% ${z.venue[1]}%` : "";   // R569 : sur un téléphone, la tête entière dans le cadre
  //   R567 : trouvé dès le premier indice, celui qui n'a pas servi se lit ici ; pour une voix, le cri s'y écoute
  const autre = !rct.premier || z.maniere === "detail" ? "" : `<p class="rct-autre"><small>L'autre indice</small>${echapper(vue.t)}${z.maniere === "voix" && fichierSon(e) !== "NA" ? boutonEcoute(fichierSon(e), { taille: "petit", texte: "Écouter" }) : ""}</p>`;
  v.innerHTML = `<div class="rct-vient${deja ? " deja" : ""}${rctCalme() ? " tout" : ""}"><button type="button" id="rct-quitter" aria-label="Quitter la rencontre">←</button><div class="rct-grande">${rctImg(src, e.nom_courant, "rct-venue").replace("<img ", `<img style="transform-origin:${x}% ${y}%${ou}" `)}</div>
    <div class="rct-nomme"><h1>${echapper(rctNom(e))}</h1>${autre}<p>${echapper(rctPhraseMois(rct.moment))}</p><button type="button" class="rct-go">Continuer</button></div></div>`;
  const ec = rctQ(".rct-nomme .ecoute"); if (ec) ec.onclick = ev => { ev.stopPropagation(); toucherEcoute(ev.currentTarget); };
  v.classList.add("noir"); rvEteindre();
  const a = rctQ(".rct-vient"), tout = () => a.classList.add("tout");
  const fin = setTimeout(tout, 1000);
  a.addEventListener("click", ev => { if (!a.classList.contains("tout")) { ev.stopPropagation(); ev.preventDefault(); clearTimeout(fin); tout(); } }, true);
  rctQ("#rct-quitter").onclick = rctQuitter;
  rctQ(".rct-go").onclick = ev => { if (!rctTrop(ev)) rctProchain(); };
  window.scrollTo(0, 0);
}

// 3. Le milieu, puis le fait étonnant (la dernière question est toujours le fait étonnant)
//   R537 : la première fois, « Et si c'était un castor ? » (l'entrée) amène deux cartes, parfois précédées d'un geste. Aux retours,
//   l'entrée est connue : deux ou trois cartes, ou un geste et deux cartes. Quatre écrans au plus, fait étonnant compris.
//   R560 : l'entrée n'est plus un écran ; sa phrase se pose au-dessus de la première carte (p.entree). Deux cartes d'une même partie ne
//   disent jamais la même chose, explication comprise (« d ») : l'explication de l'une ne répond pas à l'autre.
//   Jamais le même deux fois de suite pour un animal, ni deux parties de suite tant qu'il y a le choix ; jamais deux fois la même
//   information (« sujet ») : ni celle de la piste, ni celle du fait, ni celle de la saison (dite à l'apparition).
const RCT_MILIEUX = { premier: ["icc", "iccg"], retour: ["ccc", "ccg", "cc"] };   // R540 : deux cartes au moins, trois au plus, partout
// R595 (rencontre redessinée) : deux cartes de comparaison, pas plus ; puis deux questions sur l'animal : le geste (g) ou une question (p), et le fait étonnant.
//   Sans geste ni question possibles : les deux cartes et le fait, comme avant.
const RD_MILIEUX = { premier: ["iccg", "iccp"], retour: ["ccg", "ccp"], repli: { premier: ["icc"], retour: ["cc"] } };
// Les questions sur l'animal, la moins posée d'abord, jamais sur le sujet de la piste ni du fait étonnant de cette partie
function rdQuestions(z, v, non) {
  const n = q => ((v.questions || {})[q.s[0]] || 0) + (q.s[0] === v.derniereQuestion ? .5 : 0);
  return (z.questions || []).filter(q => !rctCroise(q.d || q.s, non)).sort((a, b) => n(a) - n(b));
}
//   R589 (27/12/2026, retour d'Aubin, note 9) : le geste vient APRÈS la comparaison (avant : « gicc », « gcc », entre la découverte et « Comparons-les »).
//   Ordre : la découverte → « Comparons-les » → les cartes → le geste → le fait étonnant. Une partie gardée avec « gicc » ou « gcc » se relit sans souci.
//   Aucune carte de la partie ne parle de ce que le geste demande (RCT_GESTE_SUJETS) : son explication donnerait la réponse.
const RCT_GESTE_SUJETS = { voix: ["cri", "voix", "chant"], traces: ["empreinte", "empreintes", "trace", "traces"] };
const rctRens = s => s && s !== "NA" ? String(s).trim() : "";
// Un cri dit en mots, sans le nom de l'animal (« Pas de son ? ») : cri_son de la fiche, sinon son verbe
const RCT_SON_CHANT = ["Bruant zizi", "Bruant fou"];   // R659 : leur son est leur chant : on décrit le chant, pas le cri de la fiche
function rctCriMots(y) { const c = rctRens(RCT_SON_CHANT.includes(y.nom_courant) ? y.type_chant : y.cri_son), v = rctRens(y.verbe_cri); return c ? rctPoint(c) : v ? `Un animal qui ${v.toLowerCase()}.` : ""; }
// Le geste se pose-t-il ? Pour les cris : les deux ont un son, et leurs descriptions ne sont pas les mêmes
function rctGesteOk(z) {
  const g = z.geste; if (!g) return false; if (g.g !== "voix") return true;
  const a = especeParNom(z.espece), b = especeParNom(g.e);
  return !!a && !!b && fichierSon(a) !== "NA" && fichierSon(b) !== "NA" && !!rctCriMots(a) && rctCriMots(a) !== rctCriMots(b) && !!rctCriMots(b);
}
                      // i : l'entrée (au-dessus de la carte qui suit) · c : une carte · g : le geste
const rctDans = (m, mois) => !m.m || (m.m[0] <= m.m[1] ? mois >= m.m[0] && mois <= m.m[1] : mois >= m.m[0] || mois <= m.m[1]);
function rctMomentDuMois(z, mois, non) { return z.moments.find(m => rctDans(m, mois) && !rctCroise(m.s, non)) || null; }   // ceux du mois d'abord, puis un autre chapitre de sa vie
const rctPhraseMois = m => m ? m.t.replace("{mois}", NOMS_MOIS[new Date().getMonth()]) : "";
function rctVu() { const r = rctSuivi(), v = r.vus[rct.x.id] = r.vus[rct.x.id] || {}; v.cartes = Array.isArray(v.cartes) ? v.cartes.filter(c => /\|/.test(c)) : []; v.milieux = v.milieux || {}; return v; }
// Le fait du jour : l'actuel à la première rencontre, puis ceux pas encore vus, puis on recommence (une partie d'avant R533 : le premier est déjà vu)
function rctChoisirFait() {
  const v = rctVu(), l = rct.z.paris;
  if (!v.faits) v.faits = v.pari || sortieFinie(rct.x) ? { [l[0].s[0]]: 1 } : {};
  const ailleurs = Object.entries(rctSuivi().vus).filter(([id, y]) => id !== rct.x.id && id.endsWith("|" + rct.z.cle) && y && y.faits).map(([, y]) => y.faits);   // R572 : le même animal, dans un autre lieu
  const n = p => (v.faits[p.s[0]] || 0) + ailleurs.reduce((a, f) => a + (f[p.s[0]] || 0), 0), moins = Math.min(...l.map(n));
  return l.find(p => n(p) === moins && p.s[0] !== v.dernierFait) || l.find(p => p.s[0] !== v.dernierFait) || l[0];
}
const rctCleCarte = c => `${c.q ? rct.z.autre.e : rct.z.espece}|${c.s[0]}`;
const rctDitCarte = c => c.d || c.s;   // tout ce que la carte dit, explication comprise
const rctVont = (p, x) => !(x.p && p.some(y => y.p)) && !p.some(y => rctCroise(rctDitCarte(y), rctDitCarte(x)));   // p : la réponse se lit sur les photos ; jamais deux de ce genre dans une partie (R540) ; R560 : ni deux qui disent la même chose
const rctNbCartes = l => l.reduce((p, c) => (rctVont(p, c) ? [...p, c] : p), []).length;
// R563 : la carte suivante parle du même animal que la précédente une fois sur deux (avant : presque jamais, la seconde réponse se devinait),
//   tant que les cartes pas encore vues le permettent.
function rctTirerCartes(n, non, voulu, nonDits) {   // nonDits (R589) : ce que le geste demandera, explication des cartes comprise
    // celles pas encore vues d'abord ; celle qui dirait déjà la phrase du lieu, à la fin ; voulu : un sujet à y mettre
  const v = rctVu(), z = rct.z, p = [], ici = c => z.protection && rctCroise(c.s, z.protectionSujets) ? 1 : 0, vue = c => v.cartes.includes(rctCleCarte(c));
  const l = melanger(z.autre.cartes.filter(c => !rctCroise(c.s, non) && !(rct.duo && c.p) && !rctCroise(rctDitCarte(c), nonDits))).sort((x, y) => vue(x) - vue(y) || ici(x) - ici(y));
  const prendre = f => { const c = l.find(x => !p.includes(x) && rctVont(p, x) && f(x)); if (c) p.push(c); return !!c; };
  if (voulu) prendre(c => rctCroise(c.s, voulu));
  while (p.length < n) {
    const d = p[p.length - 1], q = !d ? -1 : Math.random() < .5 ? d.q : 1 - d.q;
    if (!((d && (prendre(c => c.q === q && !vue(c)) || prendre(c => !vue(c)) || prendre(c => c.q === q))) || prendre(() => true))) break;
  }
  return melanger(p);
}
function rctComposer(force, leMois) {   // force et leMois : pour les contrôles
  const z = rct.z, r = rctSuivi(), v = rctVu(), mois = leMois || new Date().getMonth() + 1;
  const fait = rct.fait = rctChoisirFait(), non = [...z.sujets, ...fait.s];
  const Q = rdOui() ? rdQuestions(z, v, [...z.sujets, ...(fait.d || fait.s)]) : [];
  const geste = rctGesteOk(z), nonG = geste ? RCT_GESTE_SUJETS[z.geste.g] : [], nb = k => k.split("c").length - 1, quand = v.entree ? "retour" : "premier";
  // R595 : ce qui dépend de la question posée après les cartes (p : la question sur l'animal ; g : le geste ; rien) : le petit fait de la
  //   présentation ne donne pas sa réponse, les cartes non plus
  const plan = (y, q) => {
    const nonDits = y === "g" ? nonG : q ? (q.d || q.s) : [], avec = moment => {
      const tout = [...non, ...moment.s], dispo = z.autre.cartes.filter(c => !rctCroise(c.s, tout));
      const duo = rdOui() || rctNbCartes(dispo.filter(c => !c.p)) >= 2;   // R584 : les deux photos sont montrées juste avant les cartes : aucune carte dont la réponse s'y lit ; sinon, pas de photos sur la page
      return { q, nonDits, moment, tout, duo, libre: rctNbCartes(dispo.filter(c => !(duo && c.p) && !rctCroise(rctDitCarte(c), nonDits))) };
    };
    if (!rdOui()) return avec(rctMomentDuMois(z, mois, non));
    if (rdMousse()) {   // R804 : « Le saviez-vous ? » n'est plus affiché, donc plus compté comme dit ; gardé seulement si aucune carte ne peut montrer une des phrases de la halte
      const sans = avec({ s: [], vide: true }), h = z.halte.filter(x => !rctCroise(x.s, non)), lues = z.autre.cartes.filter(c => !c.p && !rctCroise(c.s, non) && !rctCroise(rctDitCarte(c), nonDits));
      if (!h.length || h.some(x => lues.some(c => rctCroise(c.s, x.s)))) return sans;
      const aide = rdMoments(z, mois, [...non, ...nonDits.filter(() => !!q)], v).filter(m => h.some(x => rctCroise(x.s, m.s))).map(avec);
      return aide.find(x => x.libre >= 2) || sans;
    }
    const L = rdMoments(z, mois, [...non, ...nonDits.filter(() => !!q)], v).map(avec);   // le petit fait le moins vu qui laisse deux cartes
    return L.find(x => x.libre >= 2) || L[0] || avec({ s: [], vide: true });
  };
  //   la question : la moins posée, pourvu qu'elle laisse deux cartes et un « Le saviez-vous ? »
  const PQ = Q.map(q => plan("p", q)), P = { g: geste ? plan("g") : null, p: PQ.find(x => x.libre >= 2 && (rdMousse() || !x.moment.vide)) || (geste ? null : PQ.find(x => x.libre >= 2)) || null, "": plan("") };
  const de = k => k.includes("g") ? "g" : k.includes("p") ? "p" : "", q = P.p && P.p.q;
  const va = k => !!P[de(k)] && nb(k) <= P[de(k)].libre;
  let l = (rdOui() ? RD_MILIEUX : RCT_MILIEUX)[quand].filter(va);
  if (rdOui() && !l.length) l = RD_MILIEUX.repli[quand].filter(va);
  for (const evite of [v.dernierMilieu, r.milieu]) { const m = l.filter(k => k !== evite); if (m.length) l = m; }
  const moins = Math.min(...l.map(k => v.milieux[k] || 0));
  const k = rct.milieu = l.includes(force) ? force : l.find(y => (v.milieux[y] || 0) === moins);   // dans l'ordre : trois cartes avant deux
  const { nonDits, tout } = P[de(k)]; rct.moment = P[de(k)].moment; rct.duo = P[de(k)].duo; rct.question = k.includes("p") ? q : null;
  // la halte redemandera une chose vue une seule fois (R540) : ni le fait, ni le repère de la piste ; au besoin, une carte la montre
  rct.haltes = z.halte.filter(h => !rctCroise(h.s, non)); rct.vues = {}; rctVoir(rct.moment.s);
  const tirer = () => {
    const l = rctTirerCartes(nb(k), tout, null, nonDits);   // R560 : l'entrée ne montre plus de photo ; n'importe quelle carte peut la suivre
    return rct.haltes.some(h => rctCroise(h.s, [...rct.moment.s, ...l.flatMap(c => c.s)])) ? l : rctTirerCartes(nb(k), tout, rct.haltes.flatMap(h => h.s), nonDits);
  };
  let cartes = tirer();
  if (rdOui()) {   // R657 : des cartes qui laissent trois lignes à la présentation (rdReperes), sans rejouer plus de cartes déjà vues
    const lignes = l => rdReperes([...l.map(c => ({ t: "carte", c })), ...(k.includes("g") ? [{ t: "geste" }] : []), ...(k.includes("p") ? [{ t: "pari", p: q }] : [])]).filter(x => x[1]).length;
    const vues = l => l.filter(c => v.cartes.includes(rctCleCarte(c))).length, max = vues(cartes);
    for (let i = 0, n = lignes(cartes); i < 12 && n < RD_LIGNES; i++) { const l = tirer(), m = lignes(l); if (m > n && l.length === cartes.length && vues(l) <= max) { cartes = l; n = m; } }
  }
  rct.dits = [...tout, ...cartes.flatMap(c => c.s)];
  rct.file = []; rct.compare = false; let entree = false, page = false;
  for (const y of k) { if (y === "i") entree = true; else if (y === "g") rct.file.push({ t: "geste" }); else if (y === "p") rct.file.push({ t: "pari", p: q }); else if (cartes.length) { if (!page) { rct.file.push({ t: "comparer", entree }); page = true; } rct.file.push({ t: "carte", c: cartes.shift() }); } }
  rct.file.push({ t: "fait" });
  rct.total = rct.file.length - (page ? 1 : 0); rct.faits = 0; rct.cas = null;   // la page « Comparons-les » ne compte pas dans l'avancée
}
function rctVoir(sujets) { for (const s of sujets) rct.vues[s] = (rct.vues[s] || 0) + 1; }   // combien de fois chaque information a été vue
function rctProchain() {
  const p = rct.file.shift();
  if (!p) { rctFin(); return; }
  rct.pc = 30 + 60 * rct.faits / rct.total; if (!p.retour && p.t !== "comparer") rct.faits++;
  ({ carte: rctCarte, geste: rctGeste, fait: rctFait, pari: rctFait, comparer: rctComparer })[p.t](p);
}
// R584 : la bande « Revenons à la loutre », seulement après une comparaison. R589 : sur le PREMIER écran après les cartes (le geste s'il y en a un,
//   sinon le fait étonnant), une seule fois.
function rctRevenons() { if (!rct.compare || rdOui()) return "";   // R592 (choix 16A) : plus de bandeau ; la photo de l'animal revient, avec son nom (rdLui)
  rct.compare = false; return `<p class="rct-revenons">Revenons ${echapper(rctAuNom(rct.z.autre.noms[0]))}</p>`; }
// Le fait étonnant : une question, deux réponses
function rctFait(x) {   // R595 : sert aussi à la question sur l'animal (x.t = « pari », x.p), posée juste avant
  const p = (x && x.p) || rct.fait, l = melanger([p.v, p.f]), src = p.img || photoEsp(rct.e), titre = x && x.p ? "Faisons connaissance" : "Un fait étonnant";
  rctDit(rctIci(rct.z.cle), p.d || p.s);
  const [info, question] = fiCouper(p.q);   // R566 : ce qu'on apprend d'abord, puis la question. R584 : sans phrase d'avant, plus d'encadré, seulement le petit titre
  const revenons = rctRevenons();
  rctEcran(rct.pc, `${rvOui() ? "" : rctImg(src, "", "rct-ph basse")}${revenons}${info ? fiInfo(rdOui() ? titre : "Fait étonnant", `<p>${echapper(info)}</p>`) : `<p class="fi-k rct-fait-k">${rdOui() ? titre : "Un fait étonnant"}</p>`}${rctQuestionHaut(question)}<div class="rct-choix">${l.map((r, i) => `<button type="button" class="rct-rep" data-i="${i}">${echapper(r)}</button>`).join("")}</div>`, "", null, rdOui() ? rdLui(src) : { src, genre: "animal" });
  rctReserver(); rdReserverInfo([[rctPoint(p.v), p.e], [`La bonne réponse : ${rctPoint(p.v)}`, p.e]]);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || rctGele()) return;
    const ok = l[b.dataset.i] === p.v;
    rctMarquer(B, l.indexOf(p.v), +b.dataset.i);
    if (p.apres && rdOui()) rdChanger(rdLui(p.apres));   // R591 : l'autre photo vient en fondu, au même endroit
    else if (p.apres) { const i = rctQ("img.rct-ph, img.rv-ph"); i.src = srcEcran(p.apres); i.onerror = () => { i.onerror = null; i.src = p.apres; }; if (i.parentNode.dataset.cle) i.parentNode.dataset.cle = rvCleFond({ src: p.apres, genre: "animal" }); }   // la photo qui aurait donné la réponse ; elle reste à la fin
    if (!ok) rct.erreurs++;
    rctSon(ok ? "bonne" : "mauvaise");
    rctApres({ ok, t: ok ? rctPoint(p.v) : `La bonne réponse : ${rctPoint(p.v)}`, x: p.e }, rctProchain);   // R583 : la réponse se lit ici ; l'écran de fin ne la redit plus
  });
}
// R584 : la page « Comparons-les », juste avant la première carte, à chaque rencontre. Les deux photos l'une au-dessus de l'autre, chacune avec son nom ;
//   la première fois, « Et si c'était… ? » et pourquoi il était possible ; aux retours, les photos, les noms et le titre suffisent.
//   Sans photos (rct.duo faux : l'animal n'a pas deux cartes qui ne se lisent pas sur les photos) : les deux noms, sur le paysage.
function rctComparer(p) {
  const a = rct.z.autre, o = especeParNom(a.e), bis = a.bis && rctCroise(a.s, rct.fait.s), v = rctVu();
  rctCroiser(o); rct.compare = true;
  if (p.entree) { v.entree = 1; rctDit(rctIci(rct.z.cle), bis ? a.dbis : a.d); }
  if (rdOui()) { rdComparer(p, a, o, bis); return; }   // R591 : la photo du jour reste en place, la seconde s'ouvre dessous
  //   R588 : le cadrage se règle photo par photo (colonnes cadre_duo et autre_cadre_duo de rencontres.xlsx) ; sans réglage, le centre
  const un = (e, nom, c) => `<div>${rct.duo ? rctImg(photoEsp(e), "", "rct-duo-ph").replace("<img ", `<img style="object-position:${c ? `${c[0]}% ${c[1]}%` : "50% 50%"}" `) : ""}<b>${echapper(rctMaj(nom))}</b></div>`;
  const duo = `<div class="rct-duo${rct.duo ? "" : " sans"}">${un(rct.e, a.noms[0], rct.z.duo)}${un(o, a.noms[1], a.duo)}</div>`, dessus = rvOui() && rct.duo;
  rctEcran(rct.pc, `<div class="rct-comparons">${dessus ? "" : duo}<h1 class="rct-qg">Comparons-les</h1>${p.entree ? `<p class="rct-pourquoi"><b>Et si c'était ${echapper(a.un)} ?</b> ${echapper(bis ? a.bis : a.phrase)}</p>` : ""}</div>`,
    "Comparer", rctProchain, dessus ? { genre: "libre", cle: "comparer", html: duo } : null);
}
// « Loutre ou castor ? » : le petit rappel au-dessus de chaque carte
function rctRappel(a) { const n = a.noms.map(x => x.replace(/^(le |la |l')/i, "")); return `${rctMaj(n[0])} ou ${n[1]} ?`; }
// L'un ou l'autre : la question reste en haut ; une carte ratée revient une seule fois, avant le fait étonnant
//   R560 : la première carte portait l'entrée (7A) ; R584 : elle est sur la page « Comparons-les », juste avant. Les deux noms sont les réponses.
//   Dans l'habit vivant, plus aucune photo sur une carte : la question d'après peut parler du corps des deux mêmes animaux.
function rctCarte(p) {
  const a = rct.z.autre, c = p.c, o = especeParNom(a.e);
  rctCroiser(o);
  const v = rctVu(); if (!v.cartes.includes(rctCleCarte(c))) v.cartes.push(rctCleCarte(c));
  rctVoir(c.s); rctDit(rctIci(rct.z.cle), c.d || c.s);
  const noms = rvOui(), ordre = melanger([0, 1]);   // R563 : la place de l'animal du jour se tire à chaque carte (0 : lui, 1 : l'autre)
  //   R566 : la phrase est l'information ; « Loutre ou castor ? » est la question ; les deux noms, un par ligne
  const E = [rct.e, o];
  rctEcran(rct.pc, `${fiInfo("L'indice", `<p class="rct-carte">${echapper(c.t)}</p>`)}<h1 class="rct-qg rct-lequel">${rdOui() ? "Touchez la bonne photo." : echapper(rctRappel(a))}</h1>
    ${rdOui() ? rdCartes(ordre.map(i => [E[i], i ? photoEsp(o) : rct.z.photo || photoEsp(rct.e), i]))
      : `<div class="rct-deux fi-noms${noms ? " rv-sans" : ""}">${ordre.map(i => `<button type="button" data-i="${i}">${noms ? "" : imgMini(photoEsp(E[i]), "")}<span>${echapper(a.noms[i])}</span></button>`).join("")}</div>`}`, "", null, rdOui() ? { src: "", genre: "nu", cle: "cartes" } : null);   // R691
  rctReserver();
  const B = rctBoutons(), nom = a.noms[c.q];
  rdReserverInfo([[rctPoint(rctMaj(nom)), c.e], [`C'était ${nom.charAt(0).toLowerCase() + nom.slice(1)}.`, c.e]]);
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || rctGele()) return;
    const ok = +b.dataset.i === c.q;
    rctMarquer(B, ordre.indexOf(c.q), B.indexOf(b));
    if (!ok) { rct.erreurs++; if (!p.retour && !rdOui()) { const i = rct.file.findIndex(y => y.t !== "carte"); rct.file.splice(i < 0 ? rct.file.length : i, 0, { t: "carte", c, retour: true }); } }   // R589 : elle revient dans la comparaison, avant le geste et le fait étonnant
    rctSon(ok ? "bonne" : "mauvaise");
    const revient = !rdOui() && !ok && !p.retour && rct.file[0].c === c;   // R598 (3A) : dans la rencontre redessinée, la carte ratée ne revient plus ; la vraie réponse et son explication sont toujours données   // elle revient tout de suite : on ne donne pas la réponse, on le dit (R583)
    rctApres(revient ? { ok: false, t: "Ce n'était pas ça.", x: "La question revient." } : { ok, t: ok ? rctPoint(rctMaj(nom)) : `C'était ${nom.charAt(0).toLowerCase() + nom.slice(1)}.`, x: c.e }, rctProchain);
  });
}
// Un geste sur l'animal du jour, seulement s'il ne répète pas la piste : comparer deux traces, ou rendre un cri
function rctGeste() {
  const e = rct.e, g = rct.z.geste, o = especeParNom(g.e);
  rctDit(rctIci(rct.z.cle), [g.g === "voix" ? "cri" : "empreinte"]);
  if (g.g === "voix") { rctGesteCris(e, o); return; }
  const l = melanger([e, o]);
  rctEcran(rct.pc, `${rctRevenons()}${fiInfo("À vous", `<p>${rdOui() ? "Sous chaque empreinte, un trait donne l'échelle." : "Deux empreintes. Une seule est la sienne."}</p>`)}${rctQuestionHaut(`Quelle empreinte est celle ${rctDuNom(e)} ?`)}<div class="rct-deux rct-traces">${l.map((y, i) => `<button type="button" data-i="${i}" aria-label="Empreinte ${i + 1} : ${echapper(EMPREINTES[slugPhotoRct(y)].texte)}">${rctTrace(`Empreintes/${slugPhotoRct(y)}.svg`, false, rdOui())}</button>`).join("")}</div>`, "", null, rdOui() ? rdLui() : null);
  rctReserver(); rdReserverInfo([["C'est bien son empreinte.", `Celle ${rctDuNom(e)} : ${EMPREINTES[slugPhotoRct(e)].texte}. L'autre est celle ${rctDuNom(o)}.`]]);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || rctGele()) return;
    const ok = l[b.dataset.i] === e;
    rctMarquer(B, l.indexOf(e), +b.dataset.i);
    if (!ok) rct.erreurs++;
    rctSon(ok ? "bonne" : "mauvaise");
    rctApres({ ok, t: ok ? "C'est bien son empreinte." : "C'était l'autre empreinte.", x: `Celle ${rctDuNom(e)} : ${EMPREINTES[slugPhotoRct(e)].texte}. L'autre est celle ${rctDuNom(o)}.` }, rctProchain);
  });
}
// R589 (27/12/2026, retour d'Aubin, note 9, son choix « A ») : DEUX CRIS À ÉCOUTER, « Lequel est celui de la loutre ? ».
//   Critère : « On ne pose une question que si la réponse n'est pas déjà connue, et chaque activité est annoncée. » Avant : un seul cri, toujours
//   celui de l'animal du jour, et deux noms : la réponse était connue d'avance.
//   Deux lignes, « Premier cri » et « Second cri », dans un ordre tiré au hasard. Sur chacune, écouter et choisir sont deux gestes à part.
//   Aucun nom, aucun portrait avant la réponse. « Pas de son ? » : les deux cris sont décrits en mots, sans les noms (rctCriMots).
//   Après la réponse : la bonne ligne est marquée, « La réponse » dit à qui est chaque cri ; on peut encore les réécouter (cela n'avance pas).
const RCT_RANGS_CRIS = ["Premier cri", "Second cri"];
function rctGesteCris(e, o) {
  const l = rct.cris = melanger([e, o]), bon = l.indexOf(e), R = RCT_RANGS_CRIS, court = rct.z.autre.noms[0], de = rctDeNom(court);   // rct.cris : lu par les contrôles
  rctEcran(rct.pc, `${rctRevenons()}${fiInfo("Écoutez bien", `<p>Deux cris. Un seul est le sien.</p><button type="button" class="rct-lien rct-lire">Pas de son ?</button>`)}${rctQuestionHaut(`Lequel est celui ${de} ?`)}
    <div class="rct-cris">${l.map((y, i) => `<div class="rct-cri-l" role="group" aria-label="${R[i]}">${boutonEcoute(fichierSon(y), { taille: "moyen", texte: "Écouter" })}<button type="button" class="rct-rep" data-i="${i}" aria-label="${R[i]}, choisir">${R[i]}</button></div>`).join("")}</div>`, "", null, rdOui() ? rdLui() : null);
  rctReserver(); rdReserverInfo([[`C'est bien le cri ${de}.`, l.map((y, k) => `${R[k]} : ${y === e ? court.charAt(0).toLowerCase() + court.slice(1) : leNom(y)}.`).join(" ")]]);
  const E = [...rctZone().querySelectorAll(".rct-cris .ecoute")];
  E.forEach((b, i) => {
    b.setAttribute("aria-label", `${R[i]}, écouter`);
    b.onclick = () => { for (const y of E) if (y !== b && y.lecteurEcoute && !y.lecteurEcoute.paused) y.lecteurEcoute.pause(); toucherEcoute(b); };   // lancer un cri arrête l'autre
  });
  rctQ(".rct-lire").onclick = ev => { const n = document.createElement("p"); n.className = "rct-lire rct-cris-mots"; n.innerHTML = l.map((y, i) => `<b>${R[i]}</b> ${echapper(rctCriMots(y))}`).join("<br>"); ev.currentTarget.replaceWith(n); rvTenir(); };
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || rctGele()) return;
    const i = +b.dataset.i, ok = i === bon;
    rctMarquer(B, bon, i);
    if (!ok) rct.erreurs++;
    rctSon(ok ? "bonne" : "mauvaise");
    rctApres({ ok, t: ok ? `C'est bien le cri ${de}.` : "C'était l'autre cri.", x: l.map((y, k) => `${R[k]} : ${y === e ? court.charAt(0).toLowerCase() + court.slice(1) : leNom(y)}.`).join(" ") }, rctProchain);
  });
}

// 4. La fin (R537, 9A) : la photo, le nom, des repères de même forme, toujours dans cet ordre (sa trace, sa voix, son allure ou à reconnaître ·
//   le lieu, « Dans les Monts d'Arrée » (R539, rctOu), seulement si la phrase est sûre et pas déjà dite), puis, à part et en petit, l'animal croisé en chemin.
//   R560 : le repère « Son secret », qui redirait le fait étonnant, n'y est plus. R583 : plus de case du fait étonnant non plus (sa réponse est déjà lue). L'animal croisé a son petit portrait rond.
const RCT_REPERES = {
  ici: '<path d="M20 36s-11-10-11-19a11 11 0 0 1 22 0c0 9-11 19-11 19z"/><circle cx="20" cy="17" r="4"/>',
  "Sa trace": "trace", "Sa voix": "voix", "À reconnaître": "detail",
  "Son allure": '<path d="M8 33V20q0-5 6-5h12l5-7M26 15v18M14 22v11M31 8l3 3M31 8l-4-3"/>',
};
function rctOu(t, nom) { const l = typeof voixLieu === "function" && voixLieu(t, nom); return l && l.a ? rctMaj(l.a) : nom; }   // « dans », « sur », « en »… : voix.js, une ligne par lieu, telle quelle (R786 : « Dans le Diois », plus « Dans Le Diois »)
function rctRepere(icone, titre, texte) { const d = RCT_REPERES[icone]; return `<li><svg viewBox="0 0 40 40" aria-hidden="true">${RCT_ICONES[d] || d}</svg><p><b>${titre}</b>${echapper(texte)}</p></li>`; }
function rctFin() {
  const { x, z, e, t, nom, crois, fait } = rct;
  if (!rct.fini) {
    rct.fini = true;
    const k = rctCle(t, nom), r = rctSuivi(), premiere = !sortieFinie(x);
    rctDit(rctIci(z.cle), [...z.sujets, ...(z.protection && !rctCroise(z.protectionSujets, rct.dits) ? z.protectionSujets : [])]);   // les repères de la fin
    suivi.sorties = suivi.sorties || {};
    const so = suivi.sorties[x.id] = suivi.sorties[x.id] || { jouees: 0 };
    const v = rctVu(); v.faits[fait.s[0]] = (v.faits[fait.s[0]] || 0) + 1; v.dernierFait = fait.s[0]; delete v.phrase;
    const fois = h => Math.max(...h.s.map(s => rct.vues[s] || 0)), h = rct.haltes.filter(fois).sort((a, b) => fois(a) - fois(b))[0]; v.halte = h ? h.s[0] : "";   // une carte ratée est revenue : l'autre phrase d'abord
    if (rct.question) { v.questions = v.questions || {}; v.questions[rct.question.s[0]] = (v.questions[rct.question.s[0]] || 0) + 1; v.derniereQuestion = rct.question.s[0]; }   // R595
    if (rdOui() && rct.moment && rct.moment.s.length) { v.petits = v.petits || {}; v.petits[rct.moment.s[0]] = (v.petits[rct.moment.s[0]] || 0) + 1; }   // R593 : le petit fait de la présentation, un autre au retour
    v.milieux[rct.milieu] = (v.milieux[rct.milieu] || 0) + 1; v.dernierMilieu = r.milieu = rct.milieu;
    suivi.parties = (suivi.parties || 0) + 1;   // R802
    so.jouees++; so.finie = true; so.premier = rct.erreurs ? 0 : 1; so.apres = rct.erreurs ? 1 : 0; so.quand = Date.now();
    suivi.uneExpTerminee = true;
    r.derniere[k] = z.maniere;
    if (premiere) { rct.arrive = true; r.suite[k] = [...(r.suite[k] || []).filter(c => c !== z.cle), z.cle]; if (r.suite[k].length % 3 === 0 && !(typeof sbPoserRappel === "function" && sbPoserRappel(t, nom, r.suite[k].length))) rct.point = r.suite[k].slice(-3); }   // R807 : les trois phrases se jouent depuis la page du lieu (93)
    let n = gainPremiere(x.id, RCT_GAIN, t, nom);
    for (const c of crois) n += gainPremiere(`croise|${k}|${c.nom_courant}`, RCT_GAIN_CROISE, t, nom);
    if (n) marquerRejoueeProg(x.id); else gainRejouee(x.id, t, nom);
    if (typeof noterFinChemin === "function") noterFinChemin("terrain", { id: x.id });
    sauvegarder();
    if (typeof afficherStats === "function") afficherStats();
    if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
    rctSon("badge");
  }
  const ici = z.protection && !rctCroise(z.protectionSujets, rct.dits);
  const noms = crois.map(c => { const p = z.pistes.find(y => y.e === c.nom_courant), m = p ? p.n : rctNom(c); return m.charAt(0).toLowerCase() + m.slice(1); }), elles = noms.every(n => /^une? /.test(n) && n.startsWith("une"));
  const src = fait.apres || z.photo || photoEsp(e);   // la photo qui donnait la réponse du fait reste
  if (rdOui()) {   // R654 : la page du carnet, sur papier
    rdFin(src, [[z.repere, z.appris], ...(fait.a ? [["Un fait étonnant", fait.a]] : []), ...(ici ? [[rctOu(t, nom), z.protection]] : [])],
      noms.length ? `<p class="rct-chemin">${crois.map(c => imgMini(photoEsp(c), "")).join("")}<span>Croisé${elles ? "e" : ""}${noms.length > 1 ? "s" : ""} en chemin : ${echapper(noms.join(" et "))}.</span></p>` : "",
      rct.point ? "Continuer" : texteRetourLieu(nom), rct.point ? () => { const o = rctOrdreHalte(rct.point); rct.portraits = o.portraits; rctHalte(o.file, []); } : rctQuitter);
    return;
  }
  rctEcran(100, `${rvOui() ? "" : rctImg(src, e.nom_courant, "rct-ph fin")}<div class="rct-qui-est"><h1 class="rct-titre">${echapper(rctNom(e))}</h1>${rct.neuf ? `<p>${pe(e).Elle} entre dans votre carnet.</p>` : ""}</div>
    <ul class="rct-reperes">${rctRepere(z.repere, z.repere, z.appris)}${ici ? rctRepere("ici", rctOu(t, nom), z.protection) : ""}</ul>
    ${noms.length ? `<p class="rct-chemin">${crois.map(c => imgMini(photoEsp(c), "")).join("")}<span>Croisé${elles ? "e" : ""}${noms.length > 1 ? "s" : ""} en chemin : ${echapper(noms.join(" et "))}.</span></p>` : ""}`,
    rct.point ? "Continuer" : texteRetourLieu(nom), rct.point ? () => { const o = rctOrdreHalte(rct.point); rct.portraits = o.portraits; rctHalte(o.file, []); } : rctQuitter, { src, genre: "animal" });
}
// La halte (R537, 10A ; R540 : l'animal dit une chose vue une seule fois, jamais le fait étonnant ; celui qu'on vient de quitter en dernier), toutes les trois rencontres : la photo du lieu, assombrie ; une phrase, trois grands portraits, le bon s'illumine
// R563 : les portraits sont mélangés à chaque halte et ne bougent plus pendant la halte ; les phrases viennent au hasard, sauf que
//   l'animal qu'on vient de quitter n'est pas demandé en premier (avant : portraits dans l'ordre des rencontres, lui toujours en dernier).
function rctOrdreHalte(point) {
  const dernier = point[point.length - 1]; let file;
  do file = melanger(point.slice()); while (point.length > 1 && file[0] === dernier);
  return { file, portraits: melanger(point.slice()) };
}
function rctHalte(file, rendus) {
  const c = file[0], L = rctSorties(rct.t, rct.nom), trois = (rct.portraits || rct.point).map(k => L.find(x => x.rencontre.cle === k)).filter(Boolean), v = rctZone();
  const laPhrase = k => { const x = L.find(y => y.rencontre.cle === k), l = x.rencontre.halte, v = rctSuivi().vus[x.id] || {}; return (l.find(h => h.s[0] === v.halte) || l.find(h => !h.s.includes(v.dernierFait)) || l[0]); }, phrase = k => laPhrase(k).t;
  const enNoms = rct.point.some(k => laPhrase(k).ph);   // R552 : une des trois phrases parle du corps : des noms ; chaque portrait se montre quand il est trouvé
  const rang = ["Première", "Deuxième", "Troisième"][(rctSuivi().suite[rctCle(rct.t, rct.nom)] || []).length / 3 - 1] || "Petite";
  if (c) { rctDit(rctIci(c), laPhrase(c).s); sauvegarder(); }
  // R566 : la halte est une fiche comme les autres : la photo du lieu en haut ; l'information (la phrase), la question, les trois noms, un par ligne.
  //   L'écran reste en place d'une phrase à l'autre : seuls la phrase, l'avancée et les trois cases changent.
  const noms = x => `<span>${echapper(rctNom(x.liste[0]))}</span>`;
  if (!v.querySelector(".rct-halte")) {
    arreterCri();
    rvPoser({ src: chapitreParNom(rct.t, rct.nom).photo, genre: "decor", cle: "halte" }, `<div class="rct-barre" role="progressbar" aria-label="Avancée" aria-valuenow="0" aria-valuemin="0" aria-valuemax="${trois.length}"><i style="width:0%"></i></div>`,
      `<div class="rct-halte"><div class="fi-info rct-halte-dit" aria-live="polite"></div><h1 class="rct-qg">Qui suis-je ?</h1>
        <div class="rct-trois fi-noms">${trois.map(x => `<button type="button" data-k="${x.rencontre.cle}">${enNoms ? "" : imgMini(photoEsp(x.liste[0]), "")}${noms(x)}</button>`).join("")}</div><p class="rct-non" role="status"></p></div>`, rctQuitter, "la rencontre");
    rctEnsemble(rctQ(".rct-corps")); window.scrollTo(0, 0);
  }
  if (c) { rctDit(rctIci(c), laPhrase(c).s); sauvegarder(); }
  rctQ(".rct-halte-dit").innerHTML = `<p class="fi-k">${rang} halte</p><p>${echapper(c ? phrase(c) : "Trois animaux, et vous savez les raconter.")}</p>`;
  rctQ(".rct-halte .rct-qg").hidden = !c; rctQ(".rct-non").textContent = "";
  { const b = rctQ(".rct-barre"); if (b) { b.setAttribute("aria-valuenow", rendus.length); b.firstElementChild.style.width = `${100 * rendus.length / trois.length}%`; } }
  v.querySelectorAll("[data-k]").forEach(b => {
    const k = b.dataset.k, vu = rendus.includes(k); if (vu && !b.querySelector("img")) { const x = trois.find(y => y.rencontre.cle === k); b.innerHTML = imgMini(photoEsp(x.liste[0]), "") + noms(x); }
    b.classList.toggle("allume", vu); b.classList.remove("passe"); b.disabled = vu || !c;
    b.onclick = ev => {
      if (rctTrop(ev)) return;
      if (k === c) { rctSon("bonne"); rctHalte(file.slice(1), [...rendus, c]); return; }
      b.classList.add("passe"); b.disabled = true; rctSon("mauvaise"); rctQ(".rct-non").textContent = "Pas cette fois. Un autre ?";
    };
  });
  if (!c) rctSuite(texteRetourLieu(rct.nom), rctQuitter);
  rvTenir();
}

// ---- La page du lieu : les signes à la place des sorties ----
const RCT_ICONES = {
  trace: '<ellipse cx="20" cy="26" rx="8" ry="7"/><circle cx="9" cy="17" r="3"/><circle cx="16" cy="11" r="3"/><circle cx="24" cy="11" r="3"/><circle cx="31" cy="17" r="3"/>',
  voix: '<path d="M6 24v-8h7l9-8v24l-9-8zM28 14q4 6 0 12M33 10q7 10 0 20"/>',
  rare: '<path d="M20 5l4.500 9.500 10.500 1.200-7.800 7.100 2.200 10.400-9.400-5.300-9.400 5.300 2.200-10.400-7.800-7.100 10.500-1.200z"/>',
  detail: '<path d="M4 20q16-20 32 0q-16 20-32 0z"/><circle cx="20" cy="20" r="5"/>',
};
// Les pictos des pistes (R541, choix d'Aubin « 1A ») : le dessin montre ce que dit la phrase ; colonne « picto » du classeur
const RCT_PICTOS = {
  empreinte: RCT_ICONES.trace, voix: RCT_ICONES.voix,
  herbes: '<path d="M8 33q1-9-3-15M14 33q0-13 4-22M21 33q0-11-3-15M27 33q0-12 5-20M33 33q0-7 3-11M3 34h34"/>',
  bruyere: '<path d="M20 36V9M20 30l-8-7M20 26l8-7"/><path d="M20 4q4 3 0 6q-4-3 0-6zM15 9q4 1 3 5q-4 0-3-5zM25 9q-4 1-3 5q4 0 3-5zM14 15q4 1 4 5q-5 0-4-5zM26 13q-4 1-4 5q5 0 4-5zM9 18q4 1 3 5q-4 0-3-5zM31 14q-4 1-3 5q4 0 3-5z"/>',
  terre: '<path d="M3 33h34M5 33q3-9 9-8q2-9 8-9q6 0 7 8q5 1 6 9M17 27h.1M23 23h.1M27 29h.1M12 30h.1M21 30h.1"/><circle cx="9" cy="18" r="1.5"/><circle cx="32" cy="17" r="1.5"/>',
  soir: '<path d="M27 26a12 12 0 1 1-6-20a10 10 0 0 0 6 20z"/><path d="M29 11q4 3 3 8M34 8q5 5 3 13"/>',
  eau: '<path d="M20 5q8 9 8 14a8 8 0 0 1-16 0q0-5 8-14z"/><path d="M4 33q4-4 8 0t8 0t8 0t8 0"/>',
  aile: '<path d="M4 10q16-6 32-1q-1 6-7 7q0 6-7 7q-1 6-7 7q-10-3-11-20zM8 13q10-1 21 3M9 18q7 0 13 5"/>',
  eclat: '<path d="M20 4q1 8 8 10q-7 2-8 10q-1-8-8-10q7-2 8-10z"/><path d="M4 32q4-4 8 0t8 0t8 0t8 0"/>',
};
// Le fil du lieu (R534, 5A) : un rond par rencontre, sur une seule ligne, un peu plus d'espace tous les trois (R536), dans l'ordre des rencontres faites ; vide, il ne dit rien
//   de l'animal. Un portrait touché rejoue la rencontre. Le nouveau vient se poser dans son rond (rctArrive).
let rctArrive = "";
function rctFaites(t, nom) {
  const suite = (rctLu().suite || {})[rctCle(t, nom)] || [], rang = x => { const i = suite.indexOf(x.rencontre.cle); return i < 0 ? 99 : i; };
  return rctSorties(t, nom).filter(sortieFinie).sort((a, b) => rang(a) - rang(b) || ((suivi.sorties[a.id] || {}).quand || 0) - ((suivi.sorties[b.id] || {}).quand || 0));
}
function rctHtmlFil(t, nom) {
  const f = rctFaites(t, nom), n = rctSorties(t, nom).length, ronds = [];
  for (let i = 0; i < n; i++) { const x = f[i], e = x && x.liste[0]; ronds.push(!x ? "<i></i>" : `<button type="button" data-rct="${x.id}" class="${x.id === rctArrive ? "arrive" : ""}" aria-label="${echapper(rctNom(e))} : rejouer sa rencontre">${x.id === rctArrive ? rctImg(photoEsp(e), "", "rct-portrait") : imgMini(photoEsp(e), "")}</button>`); }
  // R569 (26/12/2026 au soir, choix d'Aubin « 4A ») : deux rangées, cinq puis quatre, des ronds d'environ 60 px : on reconnaît chaque animal trouvé
  const groupes = [], moitie = Math.ceil(n / 2); for (let i = 0; i < n; i += moitie) groupes.push(`<span>${ronds.slice(i, i + moitie).join("")}</span>`);
  return `<div class="rct-fil" role="group" aria-label="${f.length} animaux trouvés sur ${n}">${groupes.join("")}</div>`;
}
// L'espèce rare (R535) : tant que sa piste est ouverte et qu'elle n'est pas trouvée, une ligne à part, sous les pistes ou la finale
function rctRare(t, nom) { const T = typeof tresorDuLieu === "function" ? tresorDuLieu(t, nom) : null, e = T && especeDuTresor(T); return e && !tresorTrouve(T) && pisteOuverte(T) ? T : null; }
// Le premier écran : la photo du lieu, son nom, le fil, trois signes ; une fois tout trouvé, la finale prend leur place
function rctHtmlSignes(t, nom) {
  const c = chapitreParNom(t, nom), s = rctSignes(t, nom), reste = rctSorties(t, nom).filter(x => !sortieFinie(x)).length, finale = !s.length && finaleOuverte(t, c) && !finaleFaite(t, nom), rare = rctRare(t, nom);
  return `<section class="rct-ouv${s.length || finale || rare ? "" : " courte"}">${rctImg(c.photo, "", "rct-ouv-ph")}<h1>${echapper(nom)}</h1>${rctHtmlFil(t, nom)}${s.length ? `<h2>${reste > 1 ? "Quelle piste suivez-vous ?" : "Une dernière piste"}</h2>` : ""}<div class="rct-signes">${s.map(x => `<button type="button" class="rct-signe" data-rct="${x.id}"><i aria-hidden="true"><svg viewBox="0 0 40 40">${RCT_PICTOS[x.rencontre.picto] || ""}</svg></i><b>${echapper(x.titre)}</b></button>`).join("")}${finale ? `<button type="button" class="rct-signe" id="rct-finale"><b>La finale du lieu</b></button>` : ""}${rare ? `<button type="button" class="rct-signe rare" id="rct-rare"><i aria-hidden="true"><svg viewBox="0 0 40 40">${RCT_ICONES.rare}</svg></i><b>L'espèce rare du lieu</b></button>` : ""}</div></section>`;
}
// « sortie » et « rencontre » : même genre, même accord ; dans ces lieux, le mot change partout où l'avancée s'écrit
function rctMots(racine) {
  if (!racine) return;
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) if (/sortie/i.test(w.currentNode.data)) w.currentNode.data = rctMotsTexte(w.currentNode.data);
}
function rctMotsTexte(s) { return String(s).replace(/sortie(s?)/g, "rencontre$1").replace(/Sortie(s?)/g, "Rencontre$1"); }

// ---- L'essai (essai_rencontre.html) : une partie neuve, à part, ouverte sur le lieu ----
function rctOuvrirEssai() {
  if (typeof ESSAI_RENCONTRE === "undefined" || !ESSAI_RENCONTRE) return;
  const k = rctLieuEssai(), t = k.slice(0, k.indexOf("|")), nom = k.slice(t.length + 1), fete = window.feter;
  if (!rctPret(t)) {   // R603 : le contenu du territoire d'abord ; la page attend, vide, plutôt que de montrer un écran qui changerait
    const voir = () => { document.body.style.visibility = ""; }; document.body.style.visibility = "hidden";
    rctLireTerritoire(t).then(() => { voir(); rctOuvrirEssai(); }, () => { voir(); afficherBulle("Pour ouvrir ce lieu la première fois, il faut une connexion"); });
    return;
  }   // R572 : le lieu demandé, ou le dernier ouvert
  if (!profil) {
    window.feter = () => {};
    try {
      for (let i = 0; i < 6 && !document.getElementById("vue-bienvenue").classList.contains("cache"); i++) suiteBienvenue();
      choisirPremierTerritoire(t);
    } finally { window.feter = fete; }
  }
  if (!profil) return;
  suivi.lieuxOuverts = suivi.lieuxOuverts || {}; const l = suivi.lieuxOuverts[t] = suivi.lieuxOuverts[t] || [];
  if (!l.includes(nom)) l.push(nom);
  if (k !== RENCONTRE_LIEUX[0] || rctLu().lieuEssai) rctSuivi().lieuEssai = k;   // l'essai rouvre ce lieu la prochaine fois
  sauvegarder(); changerTerritoire(t); ouvrirLieu(t, nom);
  montrerBandeauEssai("Revenir à<br>ma partie", rctRevenir);
  const x = ESSAI_A_OUVRIR && ESSAIS_LIEU.find(y => y.cle === ESSAI_A_OUVRIR);   // R551 : un écran demandé par « Pour tester » (11)
  if (x && x.ouvrir) x.ouvrir(t, nom);
}
function rctRevenir() {   // R531b : retour aux Réglages de la vraie partie (11, reprendreApresEssai)
  sauvegarder();
  try { sessionStorage.setItem(CLE_RETOUR_ESSAI.replace("-essai-rencontre", ""), "1"); } catch (e) { /* rien */ }
  location.href = "jeu.html";
}
function rctRecommencerEssai() {
  if (typeof ESSAI_RENCONTRE === "undefined" || !ESSAI_RENCONTRE) return;   // jamais sur la vraie partie
  window.sauvegarder = () => {}; localStorage.removeItem(CLE_SAUVEGARDE); location.reload();
}

// ---- Les branchements ----
rencontrePrete = true;   // (17) avant cette ligne, au tout premier dessin, le jeu lit encore les anciennes listes
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return RENCONTRE ? f.call(this, a, ...x) : a.apply(this, x); }; };
  const nomDe = c => (c && c.nom) || "";
  // Les sorties du lieu : les rencontres (les signes du moment d'abord, puis les autres, puis celles déjà faites)
  env("expeditionsDuChapitre", (a, t, nom) => {
    if (!rctActif(t, nom)) return a(t, nom);
    const s = rctSignes(t, nom), l = rctSorties(t, nom);
    return [...s, ...l.filter(x => !s.includes(x) && !sortieFinie(x)), ...l.filter(sortieFinie)];
  });
  env("ouvrirLieu", (a, t, nom, ...y) => rctActif(t, nom) && !rctPret(t) ? rctAvec(t, () => ouvrirLieu(t, nom, ...y)) : a(t, nom, ...y));   // R603
  env("expeditionParId", (a, id) => a(id) || rctParId(id));
  env("expeditionsOuvertes", (a, t) => {   // aucune rencontre n'est jamais bloquée
    const o = new Set([...a(t)].filter(id => !rctAncienne(expeditionParId(id))));   // R783 : « Tout débloquer » rendait aussi les anciennes
    for (const c of lieuxDe(t)) if (rctActif(t, c.nom) && chapitreOuvert(t, c)) rctSorties(t, c.nom).forEach(x => o.add(x.id));
    return o;
  });
  env("sortieDeSaison", (a, x) => x && x.rencontre ? true : a(x));   // la saison est déjà dans l'ordre des signes
  // R783 : une ancienne sortie ne s'ouvre plus : son lieu à la place
  for (const f of ["lancerSortie", "ouvrirExpedition"]) env(f, (a, x, ...y) => x && x.rencontre ? lancerRencontre(x) : rctAncienne(x) ? ouvrirLieu(x.territoire, x.chapitre) : a(x, ...y));
  env("lancerMemoire", (a, x, ...y) => x && (x.rencontre || rctAncienne(x)) ? ouvrirLieu(x.territoire, x.chapitre) : a(x, ...y));
  env("nbSortiesCachees", (a, t, c) => rctActif(t, nomDe(c)) ? 0 : a(t, c));
  // Rien ne recule pour une partie commencée avant : un lieu ouvert, commencé ou fini par ses anciennes sorties le reste
  const anciennes = (t, c) => { const l = expeditionsDuChapitreTout(t, c.nom); return typeof sortiesGardees === "function" ? sortiesGardees(t, c.nom, l) : l; };
  env("lieuCommence", (a, t, c) => a(t, c) || (rctActif(t, nomDe(c)) && expeditionsDuChapitreTout(t, c.nom).some(x => expLancee(x) || empreintesExp(x) > 0)));
  env("chapitreFini", (a, t, c) => { if (a(t, c)) return true; if (!rctActif(t, nomDe(c))) return false; if (finaleFaite(t, c.nom)) return true; const l = anciennes(t, c); return l.length > 0 && l.every(x => empreintesExp(x) >= NB_ETAPES); });
  env("medailleLieu", (a, t, c) => {   // la médaille gagnée par les anciennes sorties (et le lieu suivant qu'elle a ouvert)
    const m = a(t, c); if (m >= 3 || !rctActif(t, nomDe(c))) return m;
    const l = anciennes(t, c), n = l.filter(x => empreintesExp(x) >= NB_ETAPES).length;
    return Math.max(m, n && n >= Math.ceil(l.length / 2) ? 2 : n ? 1 : 0);
  });
  // Les empreintes : celles des rencontres sont notées dans le lieu (48, gainPremiere) ; celles des anciennes sorties comptent toujours
  env("gainExp", (a, x) => x && x.rencontre ? 0 : a(x));
  env("empreintesDuLieu", (a, t, c) => a(t, c) + (rctActif(t, nomDe(c)) ? expeditionsDuChapitreTout(t, c.nom).reduce((s, x) => s + gainExp(x), 0) : 0));
  // L'Accueil et la carte : le signe, jamais l'animal
  env("suiteSortieChemin", (a, x, ...y) => { const s = a(x, ...y); if (x && x.rencontre && s) { s.sous = `${x.chapitre} · un animal à trouver`; s.eti = rctMotsTexte(s.eti || ""); } return s; });
  env("suiteFinaleChemin", (a, t, c, ...y) => { const s = a(t, c, ...y); if (s && rctActif(t, nomDe(c))) s.eti = rctMotsTexte(s.eti || ""); return s; });
  for (const f of ["texteSorties", "avantGoutLieu", "blocPremiereExpedition", "texteLieuFerme"]) env(f, (a, ...y) => { const r = a(...y); return typeof r === "string" ? rctMotsTexte(r) : r; });
  env("texteAvanceeLieu", (a, s) => { const r = a(s), n = s && s.rencontres && s.termine ? s.total - s.faites : 0; return n > 0 ? `Terminé · ${n} rencontre${n > 1 ? "s" : ""} à découvrir` : s && s.rencontres ? rctMotsTexte(r) : r; });   // R786 : un lieu fini avant la Rencontre le reste, et ses rencontres sont à jouer
  env("sortiesDuLieu", (a, t, c) => { const s = a(t, c); if (s && rctActif(t, nomDe(c))) { s.rencontres = true; s.termine = lieuTermine(t, c); } return s; });
  env("phraseMedaille", (a, t, c) => rctActif(t, nomDe(c)) ? rctMotsTexte(a(t, c)) : a(t, c));
  env("texteManqueLieu", (a, t, c, ...y) => { const p = lieuPrecedent(t, c), r = a(t, c, ...y); return p && rctActif(t, p.nom) ? rctMotsTexte(r) : r; });
  env("htmlSertProg", (a, t, nom, ...y) => { const r = a(t, nom, ...y); return rctActif(t, nom) ? rctMotsTexte(r) : r; });
  // R784 : les règles du jeu. Le mot, et ce qui n'était plus vrai (un animal par partie, la halte, le quizz à la place de la finale)
  env("partiesRegles", (a, ...y) => { const l = a(...y); if (!Array.isArray(l)) return l;
    const mots = s => rctMotsTexte(s).replace("rencontré en rencontre", "rencontré").replace("en rencontre, à la finale, de mémoire ou", "au quizz du lieu ou").replace("toutes les rencontres et la finale", "toutes les rencontres et le quizz").replace("Une rencontre vous en rapporte une par animal et deux à la fin ; la finale du lieu cinq", "Une rencontre vous en rapporte trois, et une par animal croisé en chemin ; le quizz du lieu cinq");
    for (const p of l) { p[2] = rctMotsTexte(p[2]); p[3] = p[3].map(mots);
      if (p[0] === "boussole") p[3] = ["Une rencontre vous fait suivre la piste d'un animal d'un vrai lieu, puis découvrir sa vie et un fait étonnant. Elle se joue en quelques minutes.", "L'animal trouvé entre dans votre carnet. Toutes les trois rencontres, vous retrouvez les trois derniers.",
        "Après chaque rencontre, vous revenez à la page du lieu. Quand ses neuf animaux sont trouvés, le quizz du lieu s'ouvre. Puis un animal rare vous attend."]; }
    return l; });
  // La page du lieu : le premier écran, puis, en descendant, ce qui existe déjà (rencontres faites, finale ouverte)
  env("cheminDuLieu", (a, t, c, ...y) => !rctActif(t, nomDe(c)) ? a(t, c, ...y) : taDom(a(t, c, ...y), r => {
    taRetirer(r, ".chemin-arret, .chemin-tete, .neuf-ligne");
    const z = r.querySelector(".chemin-arrets"), f = r.querySelector("#exp-finale");
    if (f && !finaleOuverte(t, c) && !finaleFaite(t, c.nom)) f.classList.add("cache");
    // R551 : pas de « Recommencer » pendant un écran ouvert par les Réglages (l'essai est de côté, il reviendrait)
    if (z && typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE) z.insertAdjacentHTML("afterend", `<p class="rct-essai"><button type="button" id="rct-retour">Revenir à ma partie</button>${essaiEcranEnCours() ? "" : `<button type="button" id="rct-neuf">Recommencer l'essai</button>`}</p>`);
  }));
  env("dessinerPageLieu", function (a, ...y) {
    const r = a.apply(this, y), z = document.getElementById("vue-lieu"), l = lieuAffiche, ici = !!z && !!l && !l.site && !l.finale && rctActif(l.t, l.nom);
    if (z) z.classList.toggle("rct-lieu", ici);
    if (!ici) return r;
    const page = z.querySelector(".lieu-page"); if (!page) return r;
    page.insertAdjacentHTML("afterbegin", rctHtmlSignes(l.t, l.nom));
    z.querySelectorAll("[data-rct]").forEach(b => b.onclick = ev => { if (!rctTrop(ev)) lancerRencontre(rctParId(b.dataset.rct)); });
    const f = z.querySelector("#rct-finale"), g = z.querySelector("#exp-finale");
    if (f) f.onclick = () => { if (g) g.click(); };
    const ra = z.querySelector("#rct-rare"), T = ra && rctRare(l.t, l.nom); if (T) ra.onclick = ev => { if (!rctTrop(ev)) ouvrirPisteTresor(T); };
    z.querySelectorAll(".chemin-lieu").forEach(rctMots);
    const neuf = z.querySelector("#rct-neuf"), ret = z.querySelector("#rct-retour");
    if (ret) ret.onclick = rctRevenir;
    if (neuf) neuf.onclick = () => { if (neuf.dataset.sur) rctRecommencerEssai(); else { neuf.dataset.sur = "1"; neuf.textContent = "Tout effacer dans l'essai ? Touchez encore"; } };
    return r;
  });
  // Les fêtes attendent la fin de la rencontre ; R535 : elles ne recouvrent ni l'annonce de l'espèce rare, ni sa piste
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!rct || (typeof annonceRare !== "undefined" && !!annonceRare) || document.documentElement.classList.contains("piste-ouverte"));
  // Les mots de la médaille : « rencontre » au lieu de « sortie », dans ces lieux seulement
  const enMots = o => o && ({ ...o, titre: rctMotsTexte(o.titre || ""), detail: rctMotsTexte(o.detail || "") });
  env("feter", (a, o, ...y) => a(o && RENCONTRE_LIEUX.some(k => String(o.etiquette || "").startsWith(k.slice(k.indexOf("|") + 1))) ? enMots(o) : o, ...y));
  env("presenterFamillesEnAttente", (a, ...y) => { if (!rct) return a(...y); });
  env("ongletDeVue", function (a, vue, ...y) { return a.call(this, vue === "rct" ? "sortie" : vue, ...y); });
  // L'écran (toujours branché : il se cache même si l'interrupteur vient d'être éteint)
  const m = window.montrer;
  window.montrer = function (vue, ...y) {
    const z = rctZone();
    if (z) { z.classList.toggle("cache", vue !== "rct"); rvEteindre(); if (vue !== "rct") { z.innerHTML = ""; rct = null; } }
    return m.call(this, vue, ...y);
  };
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof RETOURS_ECRAN !== "undefined" && !RETOURS_ECRAN.includes("#rct-quitter")) RETOURS_ECRAN.unshift("#rct-quitter");   // la touche retour du téléphone
    rctOuvrirEssai();
    if (RENCONTRE && profil && !document.getElementById("vue-maison").classList.contains("cache")) dessinerMaison();   // R783 : l'Accueil avait été dessiné avant ce fichier
  }, { once: true });
})();
