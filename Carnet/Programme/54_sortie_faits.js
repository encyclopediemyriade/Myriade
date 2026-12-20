// ==================================================================
// 54. LA SORTIE « FAITS ÉTONNANTS » (étape R425, 14/12/2026 ; choix d'Aubin du 14/12 après l'essai joué,
//   prompt_nouvelle_sortie_code.md, fiche reprise_essai_faits_etonnants.md)
//   Critère : « À la fin d'une sortie, on a envie d'en refaire une, et on peut raconter une chose qu'on vient d'apprendre. »
//
//   Dans les lieux de LIEUX_SORTIE_FAITS (un interrupteur par lieu : d'abord « Paris, ses bois et ses parcs »), cette partie
//   REMPLACE la sortie d'apprentissage (45). Les autres lieux ne changent pas. Pour étendre : ajouter « territoire|lieu » à la
//   liste, et écrire les « Qui suis-je ? » de ses espèces (Données\qui_suis_je.xlsx → gen_qui_suis_je.py → qui_suis_je.js).
//
//   UNE SORTIE = 10 questions, sans fiche avant :
//     • 3 « Lequel de ces animaux… ? » (trois photos avec le nom : l'espèce et deux pièges du classeur des faits) ;
//     • 2 vrai ou faux (la photo et le nom de l'espèce, puis la phrase vraie ou la phrase fausse, une fois sur deux) ;
//     • 2 ou 3 « Qui suis-je ? » (indices un par un, quatre photos avec le nom, « Un indice de plus ») ;
//     • 2 ou 3 questions pour reconnaître (les formes de la sortie d'avant : photo, « Où est… ? », repère, silhouette, cri,
//       trace), sur une espèce déjà passée dans la sortie ou déjà au carnet, jamais avec une photo déjà montrée dans la partie ;
//     • jamais deux fois de suite la même forme quand c'est possible.
//   Les questions portent sur les espèces de la sortie ; chaque espèce nouvelle est le sujet d'au moins une question : après la
//   réponse vient sa fiche courte (photo, nom, « À retenir » en une ligne, son cri), et elle entre au carnet.
//   Les faits : faits_questions.js (QUESTIONS_INSOLITES.faits) ; un fait trouvé est noté (suivi.insolites, comme en 21) et n'est
//   plus reposé ; un « Qui suis-je ? » trouvé est noté dans suivi.qsjFaits. Une sortie rejouée tire d'autres questions ; quand
//   la sortie n'en a plus, celles des espèces du lieu déjà au carnet ; ensuite des questions déjà trouvées, et la fin le dit.
//   Une erreur est expliquée et ne revient pas dans la même sortie.
//   Les empreintes ne changent pas (+1 par espèce nouvelle, +2 à la fin, +1 pour une sortie rejouée : 48). Chaque question a
//   une valeur (Lequel 2, vrai ou faux 1, Qui suis-je ? 4 à 1 selon les indices demandés, reconnaître 1) : c'est le score de la
//   partie, montré à la fin (« 17 sur 22 »), jamais ajouté aux empreintes.
//   Retour en arrière : vider LIEUX_SORTIE_FAITS (la sortie d'apprentissage revient partout).
//
//   R426 (14/12/2026, prompt_sortie_faits_enrichir_code.md ; critère ajouté : « deux sorties de suite ne se ressemblent pas ») :
//     • UNE FORME RARE par sortie, au plus (2 points) : « Que se passe-t-il si… ? » (QUESTIONS_INSOLITES.si), la scène
//       (.scenes) ou l'intrus (.intrus). Elle prend la place du troisième « Lequel… ? » ou d'une question pour reconnaître :
//       la sortie reste à 10 questions, avec toujours 2 questions pour reconnaître au moins. Elle porte sur une espèce de la
//       sortie ; sinon sur une espèce du lieu déjà au carnet ; sinon on s'en passe. Trouvée, elle n'est plus reposée.
//       Les questions écartées à la relecture (une réponse devinable par le nom) : SF_RARES_ECARTEES.
//     • « Qui fait ce cri ? » seulement pour une espèce dont le joueur a écouté le cri (note de terrain « cri entendu »).
//     • Une question pour reconnaître a toujours trois réponses au moins (sinon une autre forme, ou une autre espèce).
//     • D'une sortie à l'autre : la première question change de forme, la forme rare change de sorte et de place
//       (suivi.sfMemo, par lieu).
//     • La fin : plus de carte de fête « Sortie terminée ! » par-dessus (45) ; « Ce que vous venez d'apprendre » se lit en
//       premier, le score ensuite.
// ==================================================================
// R427 (14/12/2026) : tout le Bassin parisien et Val de Loire. Un lieu n'est ajouté ici que si toutes ses espèces ont leur
//   « Qui suis-je ? » (Données\qui_suis_je.xlsx) et si ses sorties passent la mesure (Outils\mesure_sortie_faits.py).
const LIEUX_SORTIE_FAITS = new Set(["Paris, ses bois et ses parcs", "Chinon et la Vienne", "Chambord et la Loire", "Sologne", "Forêt de Fontainebleau",
  "Forêt de Compiègne", "Lac du Der", "La Brenne", "Estuaire de la Seine", "Falaises d'Étretat"].map(l => "Bassin parisien et Val de Loire|" + l));
// R428 (14/12/2026, prompt_sortie_faits_sept_territoires_code.md) : les dix autres territoires, chacun allumé quand ses sorties
// ont passé la mesure (mesure_sortie_faits.py --tous : dix questions partout, aucune redite, 0 erreur).
["Strasbourg et le Rhin", "Dijon et la Côte de Nuits", "Metz et la vallée de la Moselle", "Tournus et le val de Saône", "Louhans et le bocage bressan", "L'étang de Lindre", "Rhinau et la forêt du Rhin", "Monthermé et la vallée de la Meuse", "L'Isle Crémieu", "Langres et son plateau"].forEach(l => LIEUX_SORTIE_FAITS.add("Plaines de l'Est et val de Saône|" + l));
["Gérardmer et son lac", "Riquewihr et le vignoble", "Remiremont et la vallée de la Moselle", "Mont Sainte-Odile", "Vallée de Munster", "Plateau des Mille Étangs", "Le Donon et la vallée de la Bruche", "Château du Falkenstein et étang de Hanau", "Ballon d'Alsace", "Le Grand Ballon"].forEach(l => LIEUX_SORTIE_FAITS.add("Vosges|" + l));
["Golfe du Morbihan", "Marais de Brière", "Suisse normande", "Lac de Grand-Lieu", "Bocage vendéen", "Forêt de Brocéliande", "Baie du Mont-Saint-Michel", "Monts d'Arrée", "Presqu'île de Crozon", "Les Sept-Îles"].forEach(l => LIEUX_SORTIE_FAITS.add("Massif armoricain|" + l));
["Pontarlier et le château de Joux", "Reculée de Baume-les-Messieurs", "Lac de Nantua", "Vallée de la Loue", "Lacs de Remoray et de Saint-Point", "Le Mont d'Or", "Saut du Doubs et lac de Chaillexon", "Tourbières de Frasne", "Forêt du Risoux et Les Rousses", "Haute Chaîne du Jura"].forEach(l => LIEUX_SORTIE_FAITS.add("Jura|" + l));
["Salers", "Puy Mary", "Aubrac", "Brioude et le val d'Allier", "Chaîne des Puys", "Plateau de Millevaches", "Étangs du Forez", "Gorges du Tarn et de la Jonte", "Mont Aigoual", "Causse Méjean"].forEach(l => LIEUX_SORTIE_FAITS.add("Massif central|" + l));
["Moissac, entre Tarn et Garonne", "Coteaux du Gers", "Marais poitevin", "Vallée de la Dordogne", "Estuaire de la Charente", "Lac de Cazaux-Sanguinet", "Barthes de l'Adour", "Île d'Oléron", "Rocamadour et le causse", "Dune du Pilat"].forEach(l => LIEUX_SORTIE_FAITS.add("Bassin aquitain|" + l));
["Lac d'Annecy", "Massif de la Chartreuse", "Vercors", "Le Diois", "Lac de Serre-Ponçon", "Mont Ventoux", "Gorges du Verdon", "Vallée de la Vésubie", "La Vallouise", "Pralognan-la-Vanoise"].forEach(l => LIEUX_SORTIE_FAITS.add("Alpes|" + l));
["Saint-Jean-Pied-de-Port", "Vallée de Baïgorry", "Lac de Lourdes", "Villefranche-de-Conflent", "Cerdagne", "Forêt d'Iraty", "Vallée d'Aspe", "Tourbière de Bernadouze", "Vallée d'Ossau", "Cirque de Gavarnie"].forEach(l => LIEUX_SORTIE_FAITS.add("Pyrénées|" + l));
["Ajaccio et les îles Sanguinaires", "Étang de Biguglia", "Corte et la vallée de la Restonica", "Désert des Agriates", "Forêt d'Aïtone", "Cap Corse", "Plateau du Coscione", "Bouches de Bonifacio", "Monte Cinto et le Niolo", "Réserve naturelle de Scandola"].forEach(l => LIEUX_SORTIE_FAITS.add("Corse|" + l));
["Camargue", "Étang de Thau", "Gorges du Gardon", "Les Alpilles", "La Crau", "Lac du Salagou", "Pic Saint-Loup", "Gorges de l'Hérault", "Massif des Maures", "Les Calanques"].forEach(l => LIEUX_SORTIE_FAITS.add("Méditerranée|" + l));
const SF_QSJ_MAX = 1, SF_RECO_MIN = 2;   // R444 (4A) : au moins deux questions pour reconnaître ; R452 (3B du 18/12) : un seul « Qui suis-je ? » (avant : deux)
//   R452 : la place libérée va à une forme rare de plus (Et si… ?, la scène, l'intrus) quand il y en a une possible ; le « Qui
//   suis-je ? » porte de préférence sur une espèce déjà rencontrée (il est difficile)
const SF_RARE_EN_PLUS = true;
const SF_LEQUEL = 3, SF_VRAI_FAUX = 2, SF_QUESTIONS = 10;
const SF_POINTS = { lequel: 2, vf: 1, qsj: 4, reco: 1, si: 2, scene: 2, intrus: 2, vie: 2 };   // R436 : « vie », une question à la façon des enquêtes (59)
const SF_NOMS_FORME = { lequel: "Lequel… ?", vf: "Vrai ou faux", qsj: "Qui suis-je ?", si: "Et si… ?", scene: "La scène", intrus: "L'intrus", vie: "Leur vie", reco: "Reconnaître" };
// R426 : les trois formes rares, et où les lire dans faits_questions.js
const SF_RARES = { si: "si", scene: "scenes", intrus: "intrus" };
// Écartées à la relecture du 14/12 (règles des questions, etat_du_jeu_regles.md § 7 : aucune réponse devinable par le nom) :
//   C0130 (scène du Martinet noir : « des oiseaux sombres », seul nom avec une couleur sombre parmi les réponses) ;
//   I0092 (intrus de la Coccinelle à sept points : « ses points augmentent d'un chaque année », que le nom contredit).
const SF_RARES_ECARTEES = new Set(["C0130", "I0092"]);
function sfEstRare(forme) { return Object.prototype.hasOwnProperty.call(SF_RARES, forme); }

function lieuSortieFaits(t, nom) {
  return LIEUX_SORTIE_FAITS.has(t + "|" + nom) && typeof QUI_SUIS_JE !== "undefined" && typeof donneesInsolites === "function" && !!donneesInsolites();
}
function estSortieFaits(x) { return !!x && lieuSortieFaits(x.territoire, x.chapitre); }
function sfPoints(n) { return `${n} point${n > 1 ? "s" : ""}`; }
// R442 (17/12/2026, choix d'Aubin « 2A · 1B ») : plus de points dans les étiquettes des questions (le score reste à la fin) ; la
//   première question sur une espèce jamais vue le dit : « Nouvelle espèce · devinez avant de la découvrir ». L'étiquette reste
//   l'ordinaire quand la bonne réponse serait la seule nouvelle parmi des animaux déjà connus : elle la donnerait.
const SF_ETIQ_NOUVELLE = "Nouvelle espèce · devinez avant de la découvrir", SF_PAS_CETTE_FOIS = "Pas cette fois : vous allez la découvrir.";
function sfDevinette(S, s) { return !!(S && S.sf && S.genre === "sortie" && s.type === "fait" && !estIdentifiee(s.e)); }
function sfEtiquette(S, s, texte) { return sfDevinette(S, s) && !s.seuleNouvelle ? SF_ETIQ_NOUVELLE : texte; }

// ---- Ce qu'on peut demander sur une espèce ----
function sfFaitsDe(nom) { return donneesInsolites().faits.filter(f => f.espece === nom && f.fait); }
// R494 (20/12/2026, retours du 19/12 au soir, notes 2 et 5, Notion 72.03) : « aucune mauvaise réponse à moitié vraie ».
//   Un fait (ou le 3e indice d'un « Qui suis-je ? ») vrai aussi pour d'autres animaux le dit dans sa colonne « vrai_aussi_pour »
//   (classeurs faits_questions.xlsx et qui_suis_je.xlsx) : ces animaux ne sont jamais proposés comme mauvaise réponse.
//   Pour les mauvaises réponses tirées au hasard (« Ce qu'il fait » de « Vos animaux du jour »), une règle de plus : un fait qui
//   raconte une case de la page (case_page : son régime, son hiver, sa vie sociale, son activité) écarte les animaux qui ont la même
//   valeur dans cette case (le pinson nourrit ses petits d'insectes « bien que granivore » : pas un autre granivore à côté).
//   Retour en arrière : VRAI_AUSSI_POUR = false.
let VRAI_AUSSI_POUR = true;
const CASES_PARTAGEES = new Set(["regime_alimentaire_type", "hiver", "vie_sociale", "activite"]);
function faitVraiAussi(f, o, auHasard) {
  if (!VRAI_AUSSI_POUR || !f || !o) return false;
  if ((f.aussi || []).includes(o.nom_courant)) return true;
  if (!auHasard || !f.case_page || !CASES_PARTAGEES.has(f.case_page)) return false;
  const e = especeParNom(f.espece), v = x => { const t = x && x[f.case_page]; return t == null || t === "" || t === "NA" ? "" : String(t).toLowerCase(); };
  return !!e && !!v(e) && v(e) === v(o);
}
function sfPieges(f) { return (f.pieges || []).map(especeParNom).filter(o => o && jouableEnJeu(o) && o.nom_courant !== f.espece && !faitVraiAussi(f, o)); }
function sfLequelOk(f) { return f.format === "lequel" && !!f.question && sfPieges(f).length >= 2; }
function sfVfOk(f) { return !!(f.fait && f.faux); }
function sfQsj(e) {
  const q = typeof QUI_SUIS_JE !== "undefined" ? QUI_SUIS_JE[e.nom_courant] : null;
  if (!q || q.indices.length !== 4) return null;
  const pieges = q.pieges.map(especeParNom).filter(o => o && jouableEnJeu(o) && o !== e);
  return pieges.length === 3 ? { indices: q.indices, pieges, aussi3: VRAI_AUSSI_POUR ? q.aussi3 || [] : [] } : null;   // R494 : à qui le 3e indice va aussi
}
function sfQsjTrouve(nom) { return !!(suivi && suivi.qsjFaits && suivi.qsjFaits[nom]); }
// Les candidats d'une espèce : rang 0 = pas encore trouvé (espèce de la sortie), 1 = pas encore trouvé (espèce du lieu, au
//   carnet), 2 = déjà trouvé (une redite)
function sfCandidats(e, duLieu) {
  const r = { lequel: [], vf: [], qsj: [] }, nom = e.nom_courant;
  for (const f of sfFaitsDe(nom)) {
    const trouve = insoliteTrouve(f.id);
    if (duLieu && trouve) continue;
    const rang = duLieu ? 1 : trouve ? 2 : 0;
    if (sfLequelOk(f)) r.lequel.push({ forme: "lequel", e, f, rang });
    if (sfVfOk(f)) r.vf.push({ forme: "vf", e, f, rang, second: f.format === "lequel" });   // un fait « Lequel… ? » sert aussi en vrai ou faux, en second
  }
  const q = sfQsj(e);
  if (q && !(duLieu && sfQsjTrouve(nom))) r.qsj.push({ forme: "qsj", e, q, rang: duLieu ? 1 : sfQsjTrouve(nom) ? 2 : 0 });
  return r;
}

// ---- R426 : les formes rares (« Que se passe-t-il si… ? », la scène, l'intrus) ----
function sfSceneEspeces(r) { return (r.mauvaises || []).map(especeParNom).filter(o => o && jouableEnJeu(o) && o.nom_courant !== r.espece); }
function sfRareOk(forme, r) {
  if (!r || !r.id || SF_RARES_ECARTEES.has(r.id)) return false;
  if (forme === "intrus") return (r.vraies || []).length === 3 && !!r.fausse;
  if (!r.question || !r.bonne || (r.mauvaises || []).length < 2) return false;
  if (forme === "si") return !!r.situation;
  if (!r.scene) return false;
  return r.type !== "qui" || (r.bonne === r.espece && sfSceneEspeces(r).length >= 2);   // « De quel animal s'agit-il ? » : des photos avec le nom
}
// Les formes rares encore à trouver pour une espèce
function sfRaresDe(e) {
  const d = donneesInsolites(), l = [];
  for (const forme in SF_RARES) for (const r of (d[SF_RARES[forme]] || [])) if (r.espece === e.nom_courant && !insoliteTrouve(r.id) && sfRareOk(forme, r)) l.push({ forme, e, r });
  return l;
}
// Une forme rare pour la sortie : une espèce de la sortie (rang 0), sinon une espèce du lieu déjà au carnet (rang 1), sinon rien ;
//   pas la sorte de la dernière fois quand il y a le choix
//   R444 : avant = la forme rare déjà prise dans cette sortie (jamais la même sorte ; une autre espèce si possible)
//   R452 : avant peut être une liste (la forme rare en plus) ; souple = la même sorte permise s'il n'y a rien d'autre (autre question)
//   R455 (E) : le lieu passe la même famille que la sortie d'abord (sfLieuParFamille), les autres seulement s'il n'y a rien d'autre
function sfChoisirRare(liste, lieu, memo, avant, souple) {
  const lf = sfLieuParFamille(liste, lieu), groupes = [liste, lf.meme, lf.autres], av = [].concat(avant || []);
  for (let rang = 0; rang < groupes.length; rang++) {
    let l = groupes[rang].flatMap(sfRaresDe).filter(c => !av.some(a => a.r === c.r));
    if (av.length) {
      const sortes = l.filter(c => !av.some(a => a.forme === c.forme));
      l = sortes.length || !souple ? sortes : l;
      const a = l.filter(c => !av.some(z => z.e === c.e)); if (a.length) l = a;
    }
    if (!l.length) continue;
    const autres = l.filter(c => c.forme !== memo.rare);
    return Object.assign(auHasard(autres.length ? autres : l), { rang: Math.min(rang, 1) });
  }
  return null;
}
// R455 (E, note 8 du 17/12 : pas de question hors thème) : la famille de la sortie, la plus présente dans sa liste ; les espèces du
//   lieu de cette famille d'abord
function sfFamilleSortie(liste) {
  const n = new Map(); for (const e of liste) if (e && e.onglet) n.set(e.onglet, (n.get(e.onglet) || 0) + 1);
  let f = "", m = 0; for (const [k, v] of n) if (v > m) { f = k; m = v; }
  return f;
}
function sfLieuParFamille(liste, lieu) {
  const f = sfFamilleSortie(liste);
  return { famille: f, meme: lieu.filter(e => e.onglet === f), autres: lieu.filter(e => e.onglet !== f) };
}
function sfEtapeRare(c) {
  const r = c.r, s = { type: "fait", forme: c.forme, e: c.e, r, rang: c.rang };
  if (c.forme === "intrus") { s.bonne = r.fausse; s.options = melanger([...r.vraies, r.fausse]); }
  else if (c.forme === "scene" && r.type === "qui") { s.qui = true; s.bonne = c.e; s.options = melanger([c.e, ...melanger(sfSceneEspeces(r)).slice(0, 3)]); }
  else { s.bonne = r.bonne; s.options = melanger([r.bonne, ...melanger(r.mauvaises.slice()).slice(0, 3)]); }
  return s;
}
// La place de la bonne réponse d'une question de fait
function sfBon(s) { return s.forme === "vf" ? (s.dit ? 0 : 1) : s.options.indexOf(sfEstRare(s.forme) ? s.bonne : s.e); }
// Ce qu'on retient d'une sortie à l'autre, par lieu : la forme de la première question, la sorte et la place de la forme rare
function sfMemo(x) {
  suivi.sfMemo = suivi.sfMemo || {};
  const k = x.territoire + "|" + x.chapitre;
  return suivi.sfMemo[k] = suivi.sfMemo[k] || {};
}

// ---- Composer les dix questions d'une sortie ----
function composerSortieFaits(x) {
  const liste = x.liste.filter(jouableEnJeu);
  const nouvelles = new Set(liste.filter(e => !estIdentifiee(e)).map(e => e.nom_courant));
  let lieu = [];
  try { lieu = especesLieuSortie(x.territoire, x.chapitre).filter(e => e && jouableEnJeu(e) && estIdentifiee(e) && !x.liste.includes(e)); } catch (err) { lieu = []; }
  const cands = { lequel: [], vf: [], qsj: [] };
  for (const e of liste) { const c = sfCandidats(e, false); for (const k in cands) cands[k].push(...c[k]); }
  const lf = sfLieuParFamille(liste, lieu);   // R455 (E) : une espèce du lieu d'une autre famille coûte plus (elle ne vient que s'il n'y a rien d'autre)
  for (const e of lieu) { const c = sfCandidats(e, true), hors = e.onglet !== lf.famille; for (const k in cands) cands[k].push(...c[k].map(z => Object.assign(z, { hors }))); }
  const memo = sfMemo(x);
  // R444 (4A) : deux formes spéciales par sortie. La première est toujours une forme rare ; la seconde est, une sortie sur deux,
  //   une autre forme rare ou une question sur leur vie (l'autre si la forme du tour n'est pas possible).
  const voulu = typeof sfTourVoulu === "function" ? sfTourVoulu() : "rare", prendreVie = dernier => typeof sfEtapeVie !== "function" ? null
    : (lf.meme.length ? sfEtapeVie(x, liste, lf.meme, dernier) : null) || (lf.autres.length || !lf.meme.length ? sfEtapeVie(x, liste, lieu, dernier) : null);   // R455 : le lieu de la même famille d'abord
  let vie = voulu === "vie" ? prendreVie() : null;
  const tirerRares = () => {
    const a = sfChoisirRare(liste, lieu, memo), b = a && !vie ? sfChoisirRare(liste, lieu, memo, a) : null;
    const l = [a, b].filter(Boolean);
    // R452 : la place du second « Qui suis-je ? » : une forme rare de plus, s'il y en a une
    if (SF_RARE_EN_PLUS && l.length && l.length + (vie ? 1 : 0) >= 2) { const c = sfChoisirRare(liste, lieu, memo, l, true); if (c) l.push(Object.assign(c, { enPlus: true })); }
    return l;
  };
  let rares = tirerRares();   // R426
  if (!vie && rares.length < 2) vie = prendreVie() || prendreVie(true);
  const nSpeciales = rares.length + (vie ? 1 : 0);
  const tirer = nQ => {
    let meilleur = null;
    // R444 : la seconde forme spéciale prend la place du troisième « Lequel… ? » (il reste toujours deux questions pour reconnaître)
    const nL = nSpeciales >= 2 ? SF_LEQUEL - 1 : SF_LEQUEL;
    for (let essai = 0; essai < 250; essai++) {
      const cases = melanger([...Array(nL).fill("lequel"), ...Array(SF_VRAI_FAUX).fill("vf"), ...Array(nQ).fill("qsj")]);
      const faits = new Set(), qsj = new Set(), usage = new Map(), pris = [];
      for (const r of rares) usage.set(r.e.nom_courant, (usage.get(r.e.nom_courant) || 0) + 1);   // l'espèce d'une forme rare a déjà sa question
      let cout = 0;
      let reste = cases.length;
      for (const forme of cases) {
        let c = null;
        // R427 : quand il reste autant d'espèces nouvelles sans question que de places, chaque place va à l'une d'elles,
        //   quitte à changer de forme (sinon un « Qui suis-je ? » de plus prenait la place d'une question pour reconnaître)
        const sansQ = [...nouvelles].filter(n => !usage.get(n)), juste = sansQ.length >= reste;
        reste--;
        // la forme voulue d'abord ; s'il n'y a plus rien pour elle, une autre forme de fait
        //   (R427 : parmi les autres, celle qui a servi le moins dans cette sortie, pour ne pas empiler les « Qui suis-je ? »)
        const servi = k => pris.filter(z => z.forme === k).length;
        for (const k of [forme, ...["qsj", "vf", "lequel"].filter(z => z !== forme).sort((u, v) => servi(u) - servi(v))]) {
          if (k === "qsj" && servi("qsj") >= SF_QSJ_MAX) continue;   // R444 : jamais plus de deux « Qui suis-je ? »
          let l = cands[k].filter(z => z.f ? !faits.has(z.f.id) : !qsj.has(z.e.nom_courant));
          if (juste) l = l.filter(z => sansQ.includes(z.e.nom_courant));
          if (!l.length) continue;
          // R452 : le « Qui suis-je ? » de préférence sur une espèce déjà rencontrée (sauf quand il faut couvrir une espèce nouvelle)
          const neuveQsj = z => k === "qsj" && nouvelles.has(z.e.nom_courant);
          const note = z => (nouvelles.has(z.e.nom_courant) && !usage.get(z.e.nom_courant) && !(neuveQsj(z) && !juste) ? -100 : 0) + (neuveQsj(z) ? 8 : 0) + (z.hors ? 30 : 0) + z.rang * 10 + (usage.get(z.e.nom_courant) || 0) * 4 + (z.second ? 1 : 0) + Math.random();
          c = l.map(z => ({ z, n: note(z) })).sort((a, b) => a.n - b.n)[0].z;
          if (k !== forme) cout += 3;
          break;
        }
        if (!c) continue;
        if (c.f) faits.add(c.f.id); else qsj.add(c.e.nom_courant);
        const n = c.e.nom_courant;
        cout += c.rang * 10 + (usage.get(n) || 0) * 4 + (c.second ? 1 : 0) + (c.forme === "qsj" && nouvelles.has(n) ? 2 : 0) + (c.hors ? 30 : 0);   // R452 ; R455
        usage.set(n, (usage.get(n) || 0) + 1);
        pris.push(c);
      }
      const oubliees = [...nouvelles].filter(n => !usage.get(n));
      cout += oubliees.length * 1000;
      if (!meilleur || cout < meilleur.cout) meilleur = { cout, pris, oubliees };
      if (cout === 0) break;
    }
    return meilleur;
  };
  // R444 : deux « Qui suis-je ? » ; si une espèce nouvelle reste sans question, d'autres formes rares sont essayées (une forme rare
  //   peut être la sienne)
  let plan = tirer(SF_QSJ_MAX);
  for (let k = 0; k < 8 && plan.oubliees.length && rares.length; k++) {
    const r0 = rares; rares = tirerRares();
    if (rares.length !== r0.length) { rares = r0; continue; }
    const p = tirer(SF_QSJ_MAX);
    if (p.oubliees.length < plan.oubliees.length) plan = p; else rares = r0;
  }
  const etapes = plan.pris.map(c => {
    if (c.forme === "lequel") return { type: "fait", forme: "lequel", e: c.e, f: c.f, rang: c.rang, options: melanger([c.e, ...melanger(sfPieges(c.f)).slice(0, 2)]) };
    if (c.forme === "vf") return { type: "fait", forme: "vf", e: c.e, f: c.f, rang: c.rang, dit: Math.random() < 0.5, options: [true, false] };
    return { type: "fait", forme: "qsj", e: c.e, q: c.q, rang: c.rang, n: 1, options: melanger([c.e, ...c.q.pieges]) };
  });
  // une espèce nouvelle restée sans question : R444, une « Lequel… ? » ou un vrai ou faux de plus (plus de « Qui suis-je ? »), à la
  //   place d'une question pour reconnaître tant qu'il en reste deux, sinon à la place de la seconde forme spéciale
  for (const n of plan.oubliees) {
    const e = especeParNom(n), pris = new Set(etapes.map(s => s.f && s.f.id)), c = [...cands.lequel, ...cands.vf].find(z => z.e === e && !pris.has(z.f.id));
    if (!c) continue;
    if (etapes.length + rares.length + (vie ? 1 : 0) >= SF_QUESTIONS - SF_RECO_MIN) { const k = rares.findIndex(r => r.enPlus); if (k >= 0) rares.splice(k, 1); else if (vie && rares.length) vie = null; else if (rares.length > 1 && !nouvelles.has(rares[1].e.nom_courant)) rares.pop(); else continue; }   // R452 : la forme rare en plus cède sa place d'abord
    etapes.push(c.forme === "lequel" ? { type: "fait", forme: "lequel", e, f: c.f, rang: c.rang, options: melanger([e, ...melanger(sfPieges(c.f)).slice(0, 2)]) }
      : { type: "fait", forme: "vf", e, f: c.f, rang: c.rang, dit: Math.random() < 0.5, options: [true, false] });
  }
  const etapesRares = rares.map((r, k) => Object.assign(sfEtapeRare(r), { seconde: k === 1 && !r.enPlus, enPlus: !!r.enPlus })), rare = rares[0] || null;   // R426, R444 ; R452 : la forme en plus ne compte pas dans le tour
  etapes.push(...etapesRares);
  if (vie) etapes.push(vie);   // R436
  const nReco = Math.max(0, SF_QUESTIONS - etapes.length);
  const tout = [...etapes, ...Array.from({ length: nReco }, () => ({ type: "reco", forme: "reco" }))];
  // L'ordre : jamais deux fois de suite la même forme quand c'est possible ; pas de reconnaissance avant la 4e question ;
  //   R426 : la première question n'a pas la forme de celle de la sortie d'avant ; la forme rare n'est pas à la même place
  // R429 : une question à photos dont la bonne réponse serait la seule nouvelle (ou la seule déjà au carnet) coûte aussi ; on sait
  //   d'avance qui sera nouveau à chaque question : une espèce de la sortie entre au carnet à sa première question
  const dejaAuCarnet = new Set(liste.filter(e => !nouvelles.has(e.nom_courant)).map(e => e.nom_courant));
  const seules = o => {
    if (!SF_EQUILIBRE) return 0;
    const vu = new Set(dejaAuCarnet), st = z => vu.has(z.nom_courant) || estIdentifiee(z);
    let n = 0;
    for (const s of o) {
      if (s.type !== "fait") continue;
      if (s.forme === "lequel" || s.forme === "qsj" || (s.forme === "scene" && s.qui)) {
        const autres = s.options.filter(z => z !== s.e);
        if (autres.length && autres.every(z => st(z) !== st(s.e))) n++;
      }
      vu.add(s.e.nom_courant);
    }
    return n;
  };
  let ordre = tout.slice(), mieux = Infinity;
  for (let k = 0; k < 4000 && mieux > 0; k++) {   // R428 : 4000 essais (400 ne suffisaient pas quand une forme manque : Calanques)
    const o = melanger(tout.slice());
    let n = 0;
    o.forEach((s, i) => { if (i && s.forme === o[i - 1].forme) n += 10; if (s.type === "reco" && i < 3) n += 25; });
    if (memo.premiere && o[0].forme === memo.premiere) n += 6;
    if (rare && typeof memo.place === "number" && o.findIndex(s => sfEstRare(s.forme)) === memo.place) n += 6;
    if (vie) {   // R436 : ses espèces sont déjà au carnet quand elle arrive ; jamais une question pour reconnaître juste après (les photos viennent d'être vues)
      const k = o.indexOf(vie), vus = new Set(o.slice(0, k).filter(s => s.type === "fait").map(s => s.e.nom_courant));
      n += 30 * vie.E.especes.filter(e => nouvelles.has(e.nom_courant) && !vus.has(e.nom_courant)).length;
      if (o[k + 1] && o[k + 1].type === "reco") n += 12;
    }
    for (let i = 1; i < o.length; i++) { const sp = s => s.forme === "vie" || sfEstRare(s.forme); if (sp(o[i]) && sp(o[i - 1])) n += 5; }   // R444 : les deux formes spéciales ne se suivent pas
    if (n < mieux) n += 4 * seules(o);   // R429
    if (n < mieux) { mieux = n; ordre = o; }
  }
  memo.premiere = ordre[0].forme;
  if (rare) { memo.rare = rare.forme; memo.place = ordre.findIndex(s => sfEstRare(s.forme)); }
  return { plan: ordre, redite: etapes.some(s => s.rang === 2), duLieu: etapes.some(s => s.rang === 1),
    max: ordre.reduce((t, s) => t + SF_POINTS[s.forme], 0) };
}
// Appelée par lancerSortie (45) quand le lieu joue la sortie « faits étonnants »
function preparerSortieFaits(S) {
  const formeAvant = sfMemo(S.x).premiere || "", p = composerSortieFaits(S.x), zero = () => ({ lequel: 0, vf: 0, qsj: 0, si: 0, scene: 0, intrus: 0, vie: 0, reco: 0 });
  S.sf = { formeAvant, plan: p.plan, i: 0, score: 0, max: p.max, redite: p.redite, duLieu: p.duLieu, appris: [], attente: null,
    bons: zero(), poses: zero(),
    montrees: new Map(), passees: [], reco: new Set(), dernier: "", deja: typeof preparerDejaRencontres === "function" ? preparerDejaRencontres(S) : [] };   // R436 : déjà rencontrés dans un autre territoire (59)
}
function sfMontrer(S, e, photo) { const m = S.sf.montrees, n = e.nom_courant; if (!m.has(n)) m.set(n, new Set()); m.get(n).add(photo); }
function sfPassee(S, e) {
  const n = e.nom_courant;
  if (!S.sf.passees.includes(n)) S.sf.passees.push(n);
  if (!S.vues.includes(n)) S.vues.push(n);
}

// ---- La question pour reconnaître : une espèce déjà passée (ou déjà au carnet), jamais avec une photo déjà montrée ----
function sfPhotosFraiches(S, e) { const m = S.sf.montrees.get(e.nom_courant); return photosQuestion(e).filter(p => !(m && m.has(p))); }
// R426 : le cri de l'espèce a-t-il été écouté (sur sa fiche courte, à une rencontre, sur sa page… : la note « cri entendu », 39) ?
function sfCriEcoute(e) {
  try { return (notesTerrain[e.nom_courant] || []).some(n => (n[4] & NOTE_CRI) !== 0); } catch (err) { return false; }
}
function sfFormesReco(S, e, sansRegle) {
  const fraiche = sfPhotosFraiches(S, e).length > 0;
  return formesPossibles(S, e, false).map(f => f.forme)
    .filter(f => sansRegle || fraiche || (f !== "photo" && f !== "laquelle")).filter(f => f !== S.derniereForme)
    .filter(f => f !== "cri" || sfCriEcoute(e));   // R426 : « Qui fait ce cri ? » seulement si le cri a été écouté
}
// R426 : une question pour reconnaître cette espèce, avec trois réponses au moins ; une forme qui n'en a que deux (un repère
//   que peu d'espèces contredisent) est laissée pour une autre ; null si aucune forme ne convient
function sfQuestionReco(S, e, secours) {
  let formes = sfFormesReco(S, e, secours);
  if (!formes.length) return null;
  const n = e.nom_courant, avant = S.essais[n];
  for (let k = 0; k < 8 && formes.length; k++) {
    if (avant !== undefined) S.essais[n] = Math.min(avant, 2);   // (45 : à partir de la 4e question sur une espèce, deux réponses seulement)
    const q = composerQuestion(S, e, { formes: new Set(formes) });
    if (formes.includes(q.forme) && q.options.length >= 3) { S.essais[n] = (avant || 0) + 1; return q; }
    if (avant === undefined) delete S.essais[n]; else S.essais[n] = avant;
    if (!formes.includes(q.forme)) return null;
    formes = formes.filter(f => f !== q.forme);
  }
  return null;
}
// R433 : le dernier secours n'avait parfois que deux réponses (un repère que peu d'espèces déjà vues contredisent) : on complète
//   jusqu'à trois avec les espèces de la sortie, puis du lieu, selon les mêmes règles de la forme (leurresForme, 45)
function sfCompleterReco(S, e, q) {
  if (q.options.length >= 3) return;
  let lieu = []; try { lieu = especesLieuSortie(S.t, S.nom); } catch (err) { lieu = []; }
  const large = Object.assign({}, S, { vues: [...S.vues, ...S.x.liste.map(o => o.nom_courant), ...lieu.map(o => o.nom_courant)] });
  const plus = leurresForme(large, e, q.forme, q.forme === "repere" ? q.repere : q.forme === "trace" ? q.trace : undefined).filter(o => o !== e && !q.options.includes(o));
  if (!plus.length) return;
  q.options = melanger([...q.options, ...plus.slice(0, 3 - q.options.length)]);
  if (q.photos) q.photos = q.options.map(z => z === e ? q.photo : photosQuestion(z)[0] || photoEsp(z));
}
//   R436 : d'abord un animal déjà rencontré dans un autre territoire (59) ; et avant le dernier secours : une espèce du lieu déjà
//     au carnet, puis (attendre = vrai) on laisse passer la question suivante de la sortie. Le dernier secours pouvait reposer la
//     photo de l'écran d'avant (trouvé au lot T : une fois de temps en temps, quand une seule espèce était déjà passée).
function sfRecoPosee(S, q, e) {
  const F = S.sf;
  q.sf = true; q.points = SF_POINTS.reco;
  F.reco.add(e.nom_courant);
  F.avantNoms = new Set(q.photos ? q.options.map(o => o.nom_courant) : [e.nom_courant]);   // R428
  return q;
}
function sfReco(S, attendre) {
  const F = S.sf;
  const ailleurs = typeof sfRecoDejaRencontre === "function" ? sfRecoDejaRencontre(S) : null;   // R436 (59)
  if (ailleurs) { sfMontrer(S, ailleurs.e, ailleurs.photo); return sfRecoPosee(S, ailleurs, ailleurs.e); }
  const noms = [...F.passees, ...S.x.liste.filter(e => S.connues.has(e.nom_courant)).map(e => e.nom_courant)].filter((n, i, l) => l.indexOf(n) === i);
  const especes = noms.map(especeParNom).filter(e => e && jouableEnJeu(e));
  if (!especes.length && attendre) return "attendre";   // R436
  if (!especes.length) return null;
  // L'ordre d'essai : une espèce pas encore redemandée et pas sur l'écran d'avant ; puis pas sur l'écran d'avant ; puis les autres
  const m = melanger(especes.slice());
  const ordre = [...m.filter(e => !F.reco.has(e.nom_courant) && e.nom_courant !== F.dernier), ...m.filter(e => F.reco.has(e.nom_courant) && e.nom_courant !== F.dernier), ...m.filter(e => e.nom_courant === F.dernier)];
  let q = null, e = null;
  for (const o of ordre) { q = sfQuestionReco(S, o, false); if (q) { e = o; break; } }
  // Secours (toutes les photos déjà montrées, aucune autre forme) : la photo d'une espèce qui n'était pas sur l'écran d'avant
  //   R428 : ni une espèce dont la photo était sur l'écran d'avant (une mauvaise réponse d'un « Lequel… ? » aussi)
  if (!q) for (const o of ordre) { if (o.nom_courant === F.dernier || (F.avantNoms && F.avantNoms.has(o.nom_courant))) continue; q = sfQuestionReco(S, o, true); if (q) { e = o; break; } }
  if (!q) {   // R436 : une autre espèce du lieu, déjà au carnet, pas sur l'écran d'avant
    let lieu = []; try { lieu = melanger(especesLieuSortie(S.t, S.nom).filter(o => o && jouableEnJeu(o) && estIdentifiee(o) && !noms.includes(o.nom_courant) && !(F.avantNoms && F.avantNoms.has(o.nom_courant)))); } catch (err) { lieu = []; }
    { const lf = sfLieuParFamille(S.x.liste, lieu); lieu = [...lf.meme, ...lf.autres]; }   // R455 (E) : la même famille que la sortie d'abord
    for (const o of lieu) { q = sfQuestionReco(S, o, false); if (q) { e = o; break; } }
  }
  if (!q && attendre) return "attendre";   // R436
  // Dernier secours (non rencontré dans les essais) : la question telle qu'elle vient, même avec deux réponses
  //   R433 : complétée jusqu'à trois réponses ; si le lieu n'a pas de quoi, l'espèce suivante
  //   R436 : les espèces de l'écran d'avant en dernier, et sans photo tant qu'une autre forme est possible
  const surEcran = o => o.nom_courant === F.dernier || !!(F.avantNoms && F.avantNoms.has(o.nom_courant));
  if (!q) for (const o of [...ordre.filter(o => !surEcran(o)), ...ordre.filter(surEcran)]) {
    let formes = sfFormesReco(S, o, true);
    if (surEcran(o) && formes.some(f => f !== "photo" && f !== "laquelle")) formes = formes.filter(f => f !== "photo" && f !== "laquelle");
    const avant = S.essais[o.nom_courant], z = composerQuestion(S, o, formes.length ? { formes: new Set(formes) } : {});
    sfCompleterReco(S, o, z);
    if (q && z.options.length < 3) { if (avant === undefined) delete S.essais[o.nom_courant]; else S.essais[o.nom_courant] = avant; continue; }
    if (q) { if (q.avantEssai === undefined) delete S.essais[e.nom_courant]; else S.essais[e.nom_courant] = q.avantEssai; }
    q = z; e = o; q.avantEssai = avant; q.peuDeReponses = q.options.length < 3;
    if (!q.peuDeReponses) break;
  }
  if (q.forme === "photo" || q.forme === "laquelle") {
    const fraiches = sfPhotosFraiches(S, e);
    if (fraiches.length) { const p = auHasard(fraiches); if (q.photos) q.photos[q.options.indexOf(e)] = p; q.photo = p; }
    else q.photoDejaVue = true;
    sfMontrer(S, e, q.photo);
    if (q.photos) q.options.forEach((o, k) => sfMontrer(S, o, q.photos[k]));   // « Où est… ? » : les photos des autres réponses sont montrées aussi
  }
  return sfRecoPosee(S, q, e);
}

// ---- R429 (prompt_rendez_vous_code.md, § 4 ; remarque d'Aubin : « une mauvaise réponse doit pouvoir être la bonne aux yeux du
//   joueur ») : dans une question à photos (« Lequel… ? », « Qui suis-je ? », la scène « De quel animal… ? »), la bonne réponse
//   n'est jamais la seule espèce nouvelle parmi des espèces déjà au carnet (ni la seule déjà au carnet parmi des nouvelles) :
//   elle se trouverait sans lire la question. Mesure sur Paris avant : 34 questions sur 137 ; voir reprise_rendez_vous.md.
//   Correction, au moment de poser la question : (1) une question de la même forme plus loin dans la sortie, qui ne pose pas ce
//   problème maintenant, passe d'abord (l'ordre des formes ne change pas) ; (2) sinon, pour « Lequel… ? » et la scène, une
//   mauvaise réponse est remplacée par un autre piège prévu dans les données, du même état que la bonne réponse. Les « Qui
//   suis-je ? » gardent leurs trois pièges (les indices ont été écrits pour eux).
let SF_EQUILIBRE = true;
function sfSeuleDeSonEtat(s) {
  if (!s || s.type !== "fait" || !(s.forme === "lequel" || s.forme === "qsj" || (s.forme === "scene" && s.qui))) return false;
  const st = estIdentifiee(s.e), autres = s.options.filter(o => o !== s.e);
  return autres.length > 0 && autres.every(o => estIdentifiee(o) !== st);
}
function sfEquilibrer(S, s) {
  if (!SF_EQUILIBRE || !sfSeuleDeSonEtat(s)) return s;
  const F = S.sf;
  const libre = z => z && z.type === "fait" && !sfEstRare(z.forme) && !sfSeuleDeSonEtat(z);
  if (sfEstRare(s.forme)) return sfAutrePiege(s);   // la forme rare garde sa place (elle change d'une sortie à l'autre)
  // R436 : une espèce nouvelle que la question « Leur vie » attend n'est pas repoussée après elle
  const v = F.plan.findIndex((z, k) => k >= F.i && z.forme === "vie"), fin = v >= 0 && !estIdentifiee(s.e) && F.plan[v].E.especes.includes(s.e) ? v : F.plan.length;
  for (let j = F.i; j < fin; j++) {   // (1a) la même forme : l'ordre des formes ne bouge pas
    const z = F.plan[j];
    if (libre(z) && z.forme === s.forme) { F.plan[j] = s; F.plan[F.i - 1] = z; return z; }
  }
  // (1b) une autre forme, si l'échange ne met jamais deux fois la même forme de suite (ni ici, ni là où elle va)
  const avant = S.derniereForme || "", fo = z => z ? (z.type === "reco" ? "reco" : z.forme) : "";
  for (let j = F.i; j < fin; j++) {
    const z = F.plan[j];
    if (!libre(z) || z.forme === avant || (F.i === 1 && z.forme === F.formeAvant) ||   // R436 : la première question ne reprend pas la forme de celle de la sortie d'avant
      (F.i < F.plan.length && j !== F.i && fo(F.plan[F.i]) === z.forme)) continue;
    if (fo(F.plan[j - 1]) === s.forme && j - 1 >= F.i || fo(F.plan[j + 1]) === s.forme) continue;
    F.plan[j] = s; F.plan[F.i - 1] = z; return z;
  }
  return sfAutrePiege(s);
}
function sfAutrePiege(s) {
  const st = estIdentifiee(s.e), pieges = s.forme === "lequel" ? sfPieges(s.f) : s.forme === "scene" ? sfSceneEspeces(s.r) : [];
  const libres = pieges.filter(o => !s.options.includes(o) && estIdentifiee(o) === st);
  if (libres.length) { const k = s.options.findIndex(o => o !== s.e); s.options[k] = auHasard(libres); }
  return s;
}

// ---- L'écran suivant (appelé par sortieSuivante, 45) ----
// R436 : une question de fait passe devant celle du rang F.i - 1 ; celle qui laisse le moins de formes égales à la suite
function sfPasserDevant(F) {
  const i = F.i - 1, formes = F.plan.map(z => z.type === "fait" ? z.forme : z.type);
  let j = -1, mieux = Infinity;
  for (let k = F.i; k < F.plan.length; k++) {
    if (F.plan[k].type !== "fait") continue;
    const o = formes.slice(); [o[i], o[k]] = [o[k], o[i]];
    let n = 0; for (let m = Math.max(1, i); m < o.length; m++) if (o[m] === o[m - 1]) n++;
    if (n < mieux) { mieux = n; j = k; }
  }
  [F.plan[i], F.plan[j]] = [F.plan[j], F.plan[i]];
  F.i = i;
}
function prochaineSortieFaits(S) {
  const F = S.sf;
  if (F.attente) { const s = F.attente; F.attente = null; return s; }   // la fiche courte d'une espèce nouvelle
  while (F.i < F.plan.length) {
    let s = F.plan[F.i++];
    if (s.type === "reco") {
      s = sfReco(S, F.plan.slice(F.i).some(z => z.type === "fait"));
      if (s === "attendre") { sfPasserDevant(F); continue; }   // R436 : la prochaine question de fait passe devant
    }
    else if (s.type === "savoir") {   // R436 : une de ses espèces n'est pas encore au carnet (l'ordre a bougé en route) : une question de plus avant
      if (sfVieManque(s) && F.plan.slice(F.i).some(z => z.type === "fait")) { sfPasserDevant(F); continue; }
    }
    else s = sfEquilibrer(S, s);   // R429
    if (s) {
      if (s.forme === "vie") suivi.sfTour = "vie"; else if (s.seconde) suivi.sfTour = "rare";   // R436 (5a), R444 : le tour de la seconde forme spéciale
      if (!S.derniereForme && s.type === "fait" && S.x) sfMemo(S.x).premiere = s.forme;   // R436 : la forme vraiment posée en premier
      F.poses[s.type === "question" ? "reco" : s.forme]++; return s;
    }
  }
  return null;
}
// Un écran de fait ou une fiche courte devient l'écran en cours
function entrerSortieFaits(S, s) {
  if (!S.sf) { if (s.type === "fait") S.derniereForme = s.forme; return; }   // R430 : la finale, le défi du lieu
  const F = S.sf;
  if (s.type === "fait") {
    S.derniereForme = s.forme;
    F.dernier = s.e.nom_courant;
    s.seuleNouvelle = sfSeuleDeSonEtat(s);   // R442 : mesuré à l'affichage
    F.avantNoms = new Set();   // R428 : les espèces dont la photo est sur cet écran
    if (s.forme === "vf" || s.forme === "intrus") { sfMontrer(S, s.e, photoEsp(s.e)); F.avantNoms.add(s.e.nom_courant); }
    else if (!sfEstRare(s.forme) || s.qui) for (const o of s.options) { sfMontrer(S, o, photoEsp(o)); F.avantNoms.add(o.nom_courant); }   // (R426 : « si » et la scène en texte ne montrent pas de photo)
    return;
  }
  // la fiche courte : l'espèce entre au carnet
  const e = s.e;
  F.dernier = e.nom_courant;
  F.avantNoms = new Set([e.nom_courant]);   // R428
  sfMontrer(S, e, photoEsp(e));
  if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); s.nouvellePage = true; if (typeof noterNouvellePage === "function") noterNouvellePage(e); }
  if (s.fait && typeof ecrireCaseFait === "function") ecrireCaseFait(s.fait);   // R436 (59) : le fait trouvé juste avant écrit sa case, maintenant que la page existe
  if (typeof noterTerrain === "function") noterTerrain(e, S.x.id, "A", { nouvelle: !S.connues.has(e.nom_courant) });
  sauvegarder();
}
// La réponse à une question de fait (appelé par repondreSortie, 45)
function repondreFait(S, s, i) {
  if (!S.sf) { repondreFaitLieu(S, s, i); return; }   // R430 : la finale, le défi du lieu
  const F = S.sf, nom = s.e.nom_courant;
  let juste;
  if (s.forme === "vf") { s.reponse = i === 0; juste = s.reponse === s.dit; }
  else if (sfEstRare(s.forme)) { s.choisie = s.options[i]; juste = s.choisie === s.bonne; }   // R426
  else { s.choisie = s.options[i]; juste = s.choisie === s.e; }
  s.juste = juste;
  const pts = s.forme === "qsj" ? 5 - s.n : SF_POINTS[s.forme];
  if (juste) {
    F.score += pts; s.gagne = pts; F.bons[s.forme]++;
    const id = s.f ? s.f.id : s.r ? s.r.id : "";   // un fait, ou une forme rare (R426) : trouvé, plus reposé
    if (id) { suivi.insolites = suivi.insolites || {}; suivi.insolites[id] = (suivi.insolites[id] || 0) + 1; }
    else { suivi.qsjFaits = suivi.qsjFaits || {}; suivi.qsjFaits[nom] = (suivi.qsjFaits[nom] || 0) + 1; }
    // « Qui suis-je ? » trouvé : l'espèce est reconnue du premier coup (comme une question pour reconnaître)
    if (s.forme === "qsj" && !S.rates.has(nom) && !S.apres.has(nom)) S.premier.add(nom);
  }
  if (s.f && typeof noterEtonnantVu === "function") noterEtonnantVu(s.f.id);
  // R451 (A) : la forme est gardée (« Ce que vous venez d'apprendre » prend d'abord un fait de « Lequel… ? » ou de vrai ou faux) ;
  //   un « Qui suis-je ? » ne garde plus son indice à la première personne : son « À retenir » (sfApprisQsj)
  F.appris.push({ e: s.e, forme: s.forme, texte: s.forme === "qsj" ? sfApprisQsj(s.e) : s.r ? (s.r.explication || (s.forme === "intrus" ? s.r.vraies[0] : s.r.bonne)) : s.f.fait });
  sfPassee(S, s.e);
  if (typeof ecrireCaseFait === "function") ecrireCaseFait(s);   // R436 (59) : la case que ce fait raconte
  if (!estIdentifiee(s.e)) F.attente = { type: "fiche", e: s.e, fait: s };
  if (typeof noterTerrain === "function") noterTerrain(s.e, S.x.id, "A", { nouvelle: !S.connues.has(nom) });
  if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (err) { /* rien */ } }
  sauvegarder();
  dessinerSortie();
}
// La réponse à une question pour reconnaître (la suite ordinaire de repondreSortie, 45) : son point
function noterRecoFaits(S, s, juste) {
  if (!S.sf || !s.sf) return;
  if (juste) { S.sf.score += s.points || 1; S.sf.bons.reco++; }
  S.sf.dernier = s.e.nom_courant;
}
// « Un indice de plus »
function indiceDePlus() {
  const S = sortie, s = S && S.etape;
  if (!s || s.type !== "fait" || s.forme !== "qsj" || S.choisi !== null || s.n >= s.q.indices.length) return;
  s.n++;
  dessinerSortie();
}

// ---- Le dessin ----
function sfTuile(S, s, o, k) {
  const rep = S.choisi !== null;
  const etat = !rep ? "" : o === s.e ? " ok" : o === s.choisie ? " non" : " eteint";
  // R453 (C) : dans un « Qui suis-je ? », un toucher sur la photo l'ouvre en grand (« Choisir celle-ci ») ; le nom garde le choix direct
  const agr = !rep && s.forme === "qsj";
  const img = agr ? `<span class="sf-agr" data-agr="${k}" role="button" aria-label="Voir en grand">${imgMini(photoEsp(o), "")}${LOUPE_SVG}</span>` : imgMini(photoEsp(o), "");
  return `<button type="button" class="sf-opt${etat}${agr ? " sf-zoom" : ""}" data-i="${k}"${rep ? " disabled" : ""}>${img}<span>${echapper(o.nom_courant)}</span></button>`;
}
// R453 (C) : la vue en grand des photos d'une question (toutes ses photos, on glisse de l'une à l'autre) ; « Choisir celle-ci » répond
const SF_TEXTE_CHOISIR = "Choisir celle-ci";
document.addEventListener("click", ev => {
  const a = ev.target && ev.target.closest && ev.target.closest("#vue-sortie .sf-agr[data-agr]");
  if (!a) return;
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (!s || !s.options || S.choisi !== null) return;
  ev.preventDefault(); ev.stopPropagation();
  const liste = s.options.map(o => ({ src: photoEsp(o), legende: echapper(o.nom_courant) }));
  agrandirPhotos(liste, Number(a.dataset.agr), { texte: s.texteChoisir || SF_TEXTE_CHOISIR, faire: k => { if (sortie === S && S.etape === s && S.choisi === null) repondreSortie(k); } });
}, true);
// R426 : « Si l'on bouche les trous sous un toit… » : la situation finit toujours par des points de suspension
function sfSituation(t) { return String(t || "").trim().replace(/[.…\s]+$/, "") + "…"; }
// R426 : les trois formes rares
function htmlFaitRare(S, s) {
  const rep = S.choisi !== null, r = s.r, deja = s.rang === 2 ? " · déjà trouvé" : "";
  const exp = r.explication ? `<span class="so-fb-autre">${echapper(r.explication)}</span>` : "";
  const etat = o => !rep ? "" : o === s.bonne ? " ok" : o === s.choisie ? " non" : " eteint";
  const phrases = () => `<div class="so-opts phrases sf-phrases">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o)}</button>`).join("")}</div>`;
  const rate = rep && !s.juste && sfDevinette(S, s);   // R442 : une espèce nouvelle manquée : on la découvre juste après
  const retour = t => !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${rate ? SF_PAS_CETTE_FOIS : t}</b>${rate ? ` ${t}` : ""}${exp}</p></div>`;
  const etiq = t => `<small class="so-etiq">${sfEtiquette(S, s, t)}${deja}</small>`;
  if (s.forme === "si")
    return `<div class="so-carte so-q sf sf-rare"><div class="so-corps">${etiq("Que se passe-t-il si… ?")}
      <p class="sf-situation">${echapper(sfSituation(r.situation))}</p>
      <h1 class="so-question">${echapper(r.question)}</h1>
      ${phrases()}${retour(s.juste ? "Bien vu." : `Plutôt ceci : ${echapper(minusculeTexte(r.bonne))}`)}</div></div>`;
  if (s.forme === "intrus")
    return `<div class="so-carte so-q sf sf-rare"><div class="so-corps">${etiq("L'intrus")}
      <div class="sf-grand" data-ajuste="96|230"><img src="${srcEcran(photoEsp(s.e))}" alt="" onerror="this.onerror=null;this.src='${photoEsp(s.e)}'"></div>
      <b class="sf-grand-nom">${echapper(s.e.nom_courant)}</b>
      <h1 class="so-question">Trois phrases sont vraies. Laquelle est fausse ?</h1>
      ${phrases()}${retour(s.juste ? "Oui, celle-ci était inventée." : `Celle-ci est vraie. La phrase inventée : « ${echapper(r.fausse)} »`)}</div></div>`;
  // la scène
  const choix = s.qui ? `<div class="sf-choix ${s.options.length === 4 ? "quatre" : "trois"}">${s.options.map((o, k) => sfTuile(S, s, o, k)).join("")}</div>` : phrases();
  const verdict = s.juste ? "Bien vu." : s.qui ? `C'était ${echapper(leNom(s.e))}.` : `Plutôt ceci : ${echapper(minusculeTexte(r.bonne))}`;
  return `<div class="so-carte so-q sf sf-rare"><div class="so-corps">${etiq("La scène")}
      <p class="sf-scene">${echapper(r.scene)}</p>
      <h1 class="so-question">${echapper(r.question)}</h1>
      ${choix}${retour(verdict)}</div></div>`;
}
function htmlFait(S, s) {
  if (sfEstRare(s.forme)) return htmlFaitRare(S, s);   // R426
  const rep = S.choisi !== null, f = s.f;
  const deja = s.rang === 2 ? " · déjà trouvé" : "";
  // R430 : hors de la sortie (finale, défi du lieu), pas de points ; dans le défi, le numéro de la question
  const rate = rep && !s.juste && sfDevinette(S, s), av = S.genre === "defi" ? `Question ${Math.min(S.n, DEFI_LIEU_QUESTIONS)} · ` : "";
  const exp = f && f.explication ? `<span class="so-fb-autre">${echapper(f.explication)}</span>` : "";
  const ecrit = rep && typeof ligneCaseFait === "function" ? ligneCaseFait(s) : "";   // R436 (59)
  if (s.forme === "lequel") {
    const fb = !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${s.juste ? "Bien vu." : rate ? SF_PAS_CETTE_FOIS : `C'était ${echapper(leNom(s.e))}.`}</b>${rate ? ` C'était ${echapper(leNom(s.e))}.` : ""} ${echapper(f.fait)}${exp}</p>${ecrit}</div>`;
    return `<div class="so-carte so-q sf"><div class="so-corps"><small class="so-etiq">${sfEtiquette(S, s, `${av}Lequel… ?`)}${deja}</small>
      <h1 class="so-question">${echapper(f.question)}</h1>
      <div class="sf-choix trois">${s.options.map((o, k) => sfTuile(S, s, o, k)).join("")}</div>${fb}</div></div>`;
  }
  if (s.forme === "vf") {
    const etat = v => !rep ? "" : v === s.dit ? " ok" : v === s.reponse ? " non" : " eteint";
    const verdict = s.juste ? (s.dit ? "Oui, c'est vrai." : "Oui, c'était inventé.") : (s.dit ? "C'était pourtant vrai." : "C'était inventé.");
    const fb = !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${rate ? SF_PAS_CETTE_FOIS : verdict}</b>${rate ? ` ${verdict}` : ""}${s.dit ? "" : ` ${echapper(f.fait)}`}${exp}</p>${ecrit}</div>`;
    return `<div class="so-carte so-q sf"><div class="so-corps"><small class="so-etiq">${sfEtiquette(S, s, `${av}Vrai ou faux ?`)}${deja}</small>
      <div class="sf-sujet">${imgMini(photoEsp(s.e), "")}<b>${echapper(s.e.nom_courant)}</b></div>
      <p class="sf-phrase">« ${echapper(s.dit ? f.fait : f.faux)} »</p>
      <div class="sf-vf"><button type="button" class="sf-vf-btn${etat(true)}" data-i="0"${rep ? " disabled" : ""}>Vrai</button><button type="button" class="sf-vf-btn${etat(false)}" data-i="1"${rep ? " disabled" : ""}>Faux</button></div>${fb}</div></div>`;
  }
  // « Qui suis-je ? »
  const n = rep ? s.q.indices.length : s.n, qui = sfEtiquette(S, s, `${av}Qui suis-je ?`);
  const fb = !rep ? "" : `<div class="so-fb ${s.juste ? "ok" : "non"}"><p><b>${s.juste ? `Oui : ${echapper(leNom(s.e))}, avec ${s.n === 1 ? "un seul indice" : `${s.n} indices`}.` : rate ? SF_PAS_CETTE_FOIS : `C'était ${echapper(leNom(s.e))}.`}</b>${rate ? ` C'était ${echapper(leNom(s.e))}.` : ""}${s.n < s.q.indices.length ? `<span class="so-fb-autre">Tous ses indices sont affichés au-dessus.</span>` : ""}</p></div>`;
  return `<div class="so-carte so-q sf"><div class="so-corps"><small class="so-etiq">${qui}${deja}</small>${qui === SF_ETIQ_NOUVELLE ? `<h1 class="so-question sf-qui">Qui suis-je ?</h1>` : ""}
    <ol class="sf-indices">${s.q.indices.slice(0, n).map(t => `<li>${echapper(t)}</li>`).join("")}</ol>
    <div class="sf-choix quatre${s.n >= 3 ? " serre" : ""}">${s.options.map((o, k) => sfTuile(S, s, o, k)).join("")}</div>${fb}</div></div>`;
}
function piedFait(S, s) {
  if (S.choisi !== null) return `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>`;
  if (s.forme === "qsj" && s.n < s.q.indices.length) return `<button type="button" class="so-second so-pied-seul" id="sf-indice">Un indice de plus</button>`;
  return `<p class="so-aide">Touchez votre réponse</p>`;
}
function brancherFait() { const b = document.getElementById("sf-indice"); if (b) b.onclick = indiceDePlus; }
// « À retenir » en une ligne : le début de l'indice clé, sans la comparaison avec le sosie
function sfRetenir(e) {
  const i = indiceDe(e) || (typeof indiceRencontre === "function" ? indiceRencontre(e) : null);
  const t = i && i.cle ? String(i.cle).split(" ; ")[0].trim() : "";
  return t ? finCourt(t) : "";
}
function htmlFicheFaits(S, s) {
  const e = s.e, cle = sfRetenir(e), son = fichierSon(e) !== "NA";
  return `<div class="so-carte sf-fiche">
      <div class="so-photo so-photo-ajustee sf-photo-fiche" data-ajuste="150|300">${imgEntiere(photoEsp(e), e.nom_courant)}</div>
      <div class="so-corps">
        <small class="so-etiq">Nouvelle rencontre</small>
        <h1 class="so-nom">${echapper(e.nom_courant)}</h1>
        <p class="so-latin">${echapper(e.nom_scientifique || "")}</p>${s.nouvellePage && typeof lignePageNouvelle === "function" ? lignePageNouvelle(e) : ""}${s.fait && typeof ligneCaseFait === "function" ? ligneCaseFait(s.fait) : ""}
        ${cle ? `<div class="so-cle"><small>À retenir</small><p>${echapper(cle)}</p></div>` : ""}
        ${son ? `<div class="sf-ecoute">${boutonEcoute(fichierSon(e), { id: "so-ecouter", texte: "Écouter son cri" })}</div>` : ""}
      </div></div>`;
}
// R441 (retour 16 du 16/12, « les photos sont lentes ») : pendant qu'on lit, les photos de la fiche courte qui suivra et des deux
//   questions suivantes se chargent (02, file d'attente : ce que l'écran demande passe toujours devant)
function prechargerSuiteFaits(S) {
  try {
    const F = S.sf, s = S.etape, grandes = [], petites = [];
    if (s && s.type === "fait" && !estIdentifiee(s.e)) grandes.push(photoEsp(s.e));
    if (F.attente) grandes.push(photoEsp(F.attente.e));
    for (const z of F.plan.slice(F.i, F.i + 2)) {
      if (z.type === "fait") {
        if (z.forme === "intrus") grandes.push(photoEsp(z.e)); else if (z.forme === "vf") petites.push(photoEsp(z.e));
        else if (!sfEstRare(z.forme) || z.qui) petites.push(...z.options.map(photoEsp));
        if (!estIdentifiee(z.e)) grandes.push(photoEsp(z.e));
      } else if (z.type === "reco") {   // l'espèce n'est pas encore tirée : une photo pas encore montrée des dernières passées
        for (const n of F.passees.slice(-4)) { const e = especeParNom(n), p = e && sfPhotosFraiches(S, e)[0]; if (p) grandes.push(p); }
      } else if (z.E && z.E.especes) petites.push(...z.E.especes.map(photoEsp));
    }
    prechargerPhotos(grandes, false, true); prechargerPhotos(petites, true, true);
  } catch (err) { /* un chargement d'avance ne doit jamais gêner la partie */ }
}
// La jauge du haut : les dix questions
function jaugeSortieFaits(S) {
  const F = S.sf, s = S.etape;
  const faites = S.fin ? F.plan.length : F.i - (s && s.type !== "fiche" && S.choisi === null ? 1 : 0);
  return `<div class="so-jauge"><b style="width:${Math.round(100 * Math.max(0, faites) / Math.max(1, F.plan.length))}%"></b></div>`;
}
// R451 (A, note 3b du 17/12) : « Ce que vous venez d'apprendre », une ligne par espèce, jamais deux fois la même. Le fait d'un
//   « Lequel… ? » ou d'un vrai ou faux d'abord, puis celui d'une forme rare ; une espèce qui n'a eu qu'un « Qui suis-je ? » : son
//   « À retenir » (à la 3e personne), sinon un de ses faits, sinon rien. Les lignes « Leur vie » (un thème) restent à part.
function sfApprisQsj(e) {
  const t = sfRetenir(e);
  if (t) return majuscule(t.replace(/[.\s]+$/, "")) + ".";
  const f = sfFaitsDe(e.nom_courant)[0];
  return f ? f.fait : "";
}
function sfLignesApprises(F) {
  const rang = a => a.forme === "lequel" || a.forme === "vf" ? 0 : a.forme === "qsj" ? 2 : 1;
  const ordre = [], meilleur = new Map();
  for (const a of F.appris) {
    if (!a || !a.texte) continue;
    const k = a.titre ? "vie|" + a.titre : a.e.nom_courant;
    if (!meilleur.has(k)) ordre.push(k);
    const b = meilleur.get(k);
    if (!b || rang(a) < rang(b)) meilleur.set(k, a);
  }
  return ordre.map(k => meilleur.get(k));
}
// La fin : le score de la partie, « Ce que vous venez d'apprendre », puis ce qui existe (« Dans votre carnet », les empreintes)
function htmlFinSortieFaits(S) {
  const F = S.sf, x = S.x;
  // R426 : plus de carte de fête par-dessus (45) ni de vignettes : « Sortie terminée ! » en une ligne, puis « Ce que vous venez
  //   d'apprendre » se lit en premier ; le score et le détail par forme viennent ensuite
  const cases = ["lequel", "vf", "qsj", "si", "scene", "intrus", "vie", "reco", "qeq"].filter(k => F.poses[k])   /* R471 : « Qui est qui ? » (66) */.map(k => `<div><b>${F.bons[k]}/${F.poses[k]}</b><span>${SF_NOMS_FORME[k]}</span></div>`).join("");
  const appris = sfLignesApprises(F).map(a => `<li><b>${echapper(a.titre || a.e.nom_courant)}.</b> ${echapper(a.texte)}</li>`).join("");
  const suite = suiteFinSortie(S);
  // R451 (A, notes 3 et 3a du 17/12) : le score, le détail et les gains d'abord ; « Ce que vous venez d'apprendre » ensuite, puis les boutons
  return `<main class="so-main"><div class="so-carte so-fin sf-fin"><div class="so-corps">
      <small class="so-etiq sf-fete">Sortie terminée !</small><h1 class="so-nom">${echapper(x.titre)}</h1>
      <p class="sf-score"><b>${F.score} sur ${F.max}</b><small>le score de cette partie</small></p>
      <div class="sf-bilan">${cases}</div>
      ${F.redite ? `<p class="so-sous sf-redite">Vous avez déjà trouvé tous les faits de cette sortie : certaines questions sont revenues.</p>` : ""}
      ${htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Sortie rejouée", t: x.territoire, nom: x.chapitre, avant: S.avantProg })}
      ${!appris ? "" : choixR466("finCourte")   // R466 (T4A) : replié, un toucher le déplie (l'écran de fin faisait 160 à 215 mots)
        ? `<details class="sf-appris-pli"><summary class="so-h">Ce que vous venez d'apprendre <small>· ${sfLignesApprises(F).length}</small></summary><ul class="sf-appris">${appris}</ul></details>`
        : `<h2 class="so-h">Ce que vous venez d'apprendre</h2><ul class="sf-appris">${appris}</ul>`}
      ${suite && typeof ligneDefiEnPassant === "function" ? ligneDefiEnPassant() : ""}
      ${boutonMemoireFin(x)}<button type="button" class="so-second" id="so-carnet">Voir votre carnet</button>
    </div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suite, { id: "so-lieu", texte: "Retour au lieu" }, "", true)}</footer>`;   // R427 : la ligne des défis du moment est dans la page (collée en bas, elle recouvrait la dernière ligne apprise)
}

// ==================================================================
// R430 (14/12/2026, chantier C, lot 2 ; choix d'Aubin du 14/12 : « 3 faits + 2 photos » pour la finale, « révision des faits +
//   photos » pour le défi du lieu, « De mémoire » en photos retouchées) : LES FAITS DANS LA FINALE ET LE DÉFI DU LIEU
//   • La finale du lieu (45, lancerFinaleSortie) : les liens ne changent pas (montrés, puis demandés plus loin). Les cinq
//     questions sur les espèces deviennent FINALE_FAITS (3) questions de faits (une « Lequel… ? », un vrai ou faux, un « Qui
//     suis-je ? » quand c'est possible, sur trois espèces différentes) et deux questions pour reconnaître sur photo (« Qui
//     est-ce ? », « Où est… ? »). Plus de silhouette ni de cri (ni de repère, ni de trace), relances et retours compris.
//     Les faits de la finale : d'abord ceux vus sans être trouvés (une seconde chance), puis ceux jamais posés, puis les trouvés.
//   • Le défi du lieu (45, lancerDefiLieu) : 15 questions d'affilée, sans aide : DEFI_LIEU_FAITS (7) faits du lieu, une révision
//     (« Lequel… ? » et vrai ou faux ; les faits trouvés d'abord, puis les vus, puis les autres) et des photos pour le reste ; pas
//     de « Qui suis-je ? » (il a une aide, « Un indice de plus »).
//   • Les deux : une erreur sur un fait est expliquée et ne revient pas (comme dans la sortie) ; pas de points à l'écran (le score
//     reste celui de la sortie) ; un fait trouvé est noté comme dans la sortie (jamais en essai).
//   • Les mauvaises réponses (R429) : les pièges du classeur déjà au carnet d'abord (toutes les espèces de la finale et du défi
//     sont au carnet) ; un « Qui suis-je ? » dont les trois pièges sont hors du carnet passe après les autres.
//   Retour en arrière : FAITS_LIEU = false (la finale et le défi reprennent leurs questions pour reconnaître, sur photo).
// ==================================================================
let FAITS_LIEU = true;
function faitVu(id) { return !!(suivi && suivi.insolitesVus && suivi.insolitesVus[id]); }
// Le rang d'un fait (le plus petit passe d'abord) : finale 0 vu pas trouvé · 1 jamais posé · 2 trouvé ; défi 0 trouvé · 1 vu · 2 jamais posé
function rangFaitLieu(id, defi) { const t = insoliteTrouve(id), v = faitVu(id); return defi ? (t ? 0 : v ? 1 : 2) : (t ? 2 : v ? 0 : 1); }
// Deux pièges pour « Lequel… ? » : ceux déjà au carnet d'abord
function piegesLieu(f) { const l = melanger(sfPieges(f)); return [...l.filter(estIdentifiee), ...l.filter(o => !estIdentifiee(o))].slice(0, 2); }
function etapeFaitLieu(c) {
  if (c.forme === "lequel") return { type: "fait", forme: "lequel", e: c.e, f: c.f, lieu: true, options: melanger([c.e, ...piegesLieu(c.f)]) };
  if (c.forme === "vf") return { type: "fait", forme: "vf", e: c.e, f: c.f, lieu: true, dit: Math.random() < 0.5, options: [true, false] };
  return { type: "fait", forme: "qsj", e: c.e, q: c.q, lieu: true, n: 1, options: melanger([c.e, ...c.q.pieges]) };
}
// n questions de faits sur les espèces données : les formes tour à tour, une espèce différente à chaque fois tant que c'est possible
function faitsDuLieu(especes, n, defi) {
  if (!FAITS_LIEU || !n || typeof donneesInsolites !== "function" || !donneesInsolites()) return [];
  const formes = defi ? ["lequel", "vf"] : ["lequel", "vf", "qsj"], cands = { lequel: [], vf: [], qsj: [] };
  for (const e of especes) {
    for (const f of sfFaitsDe(e.nom_courant)) {
      const r = rangFaitLieu(f.id, defi);
      if (sfLequelOk(f)) cands.lequel.push({ forme: "lequel", e, f, r });
      if (sfVfOk(f)) cands.vf.push({ forme: "vf", e, f, r: r + (f.format === "lequel" ? 0.5 : 0) });   // un fait « Lequel… ? » sert en vrai ou faux en second
    }
    const q = !defi && typeof QUI_SUIS_JE !== "undefined" ? sfQsj(e) : null;
    if (q) cands.qsj.push({ forme: "qsj", e, q, r: (sfQsjTrouve(e.nom_courant) ? 2 : 1) + (q.pieges.every(o => !estIdentifiee(o)) ? 3 : 0) });
  }
  const pris = [], parEspece = new Map(), faits = new Set(), ordre = melanger(formes.slice());
  // R432 : deux passes ; la première ne prend une espèce déjà prise que pour un fait vu et pas trouvé (trois espèces différentes
  //   dès que les données le permettent), la seconde complète si rien d'autre n'est possible
  for (let k = 0; pris.length < n && k < n * 12; k++) {
    const strict = k < n * 6;
    const l = cands[ordre[k % ordre.length]].filter(c => !(c.f && faits.has(c.f.id)) && !(c.q && pris.some(p => p.q && p.e === c.e))
      && (!strict || c.r === 0 || !parEspece.has(c.e.nom_courant)));
    if (!l.length) continue;
    const note = c => c.r * 15 + (parEspece.get(c.e.nom_courant) || 0) * (c.r === 0 ? 25 : 100) + Math.random();   // R432 : une espèce déjà prise ne revient que pour un fait vu et pas trouvé (avant : un « Qui suis-je ? » aux pièges hors du carnet pouvait céder la place à une espèce déjà prise)   // un fait vu et pas trouvé passe avant un fait trouvé, même sur une espèce déjà prise
    const c = l.map(z => ({ z, v: note(z) })).sort((a, b) => a.v - b.v)[0].z;
    pris.push(c);
    if (c.f) faits.add(c.f.id);
    parEspece.set(c.e.nom_courant, (parEspece.get(c.e.nom_courant) || 0) + 1);
  }
  return pris.map(etapeFaitLieu);
}
// Mêler les questions de faits (des étapes) et les espèces à reconnaître : jamais deux fois de suite la même forme si possible
//   (pas à pas : la sorte qui en a le plus, parmi celles qui ne viennent pas de passer ; à égalité, au hasard)
function melangerFaitsEtPhotos(l) {
  const sorte = z => z && z.type === "fait" ? z.forme : "photo", tas = new Map();
  for (const z of melanger(l.slice())) { const k = sorte(z); if (!tas.has(k)) tas.set(k, []); tas.get(k).push(z); }
  const o = []; let avant = "";
  while (o.length < l.length) {
    const ks = melanger([...tas.keys()].filter(k => tas.get(k).length));
    const pas = ks.filter(k => k !== avant), cand = pas.length ? pas : ks;
    // R466 (T5A) : la sorte est tirée au hasard, en proportion de ce qu'il en reste (avant : toujours la plus nombreuse, d'où un
    //   cycle fixe « laquelle, vrai ou faux, photo, lequel… » dans le défi du lieu)
    let choix;
    //   Une sorte qui fait plus de la moitié du reste passe d'abord (sinon elle finirait en deux questions de suite).
    const reste = [...tas.values()].reduce((s, a) => s + a.length, 0), grosse = cand.slice().sort((a, b) => tas.get(b).length - tas.get(a).length)[0];
    if (choixR466("variete") && 2 * tas.get(grosse).length > reste) choix = grosse;
    else if (choixR466("variete")) { let r = Math.random() * cand.reduce((s, k) => s + tas.get(k).length, 0); choix = cand.find(k => (r -= tas.get(k).length) < 0) || cand[cand.length - 1]; }
    else choix = cand.sort((a, b) => tas.get(b).length - tas.get(a).length)[0];
    o.push(tas.get(choix).shift()); avant = choix;
  }
  return o;
}
// La réponse à une question de fait hors de la sortie (finale, défi du lieu ; appelé par repondreFait)
function repondreFaitLieu(S, s, i) {
  let juste;
  if (s.forme === "vf") { s.reponse = i === 0; juste = s.reponse === s.dit; }
  else { s.choisie = s.options[i]; juste = s.choisie === s.e; }
  s.juste = juste;
  if (S.genre === "defi") S.bons = (S.bons || 0) + (juste ? 1 : 0);
  if (!S.essai) {
    if (juste && s.f) { suivi.insolites = suivi.insolites || {}; suivi.insolites[s.f.id] = (suivi.insolites[s.f.id] || 0) + 1; }
    if (juste && s.q) { suivi.qsjFaits = suivi.qsjFaits || {}; suivi.qsjFaits[s.e.nom_courant] = (suivi.qsjFaits[s.e.nom_courant] || 0) + 1; }
    if (s.f && typeof noterEtonnantVu === "function") noterEtonnantVu(s.f.id);
    if (typeof ecrireCaseFait === "function") ecrireCaseFait(s);   // R436 (59)
    if (S.genre === "finale" && typeof noterTerrain === "function" && typeof cleLieuNote === "function") noterTerrain(s.e, cleLieuNote(S.t, S.nom), "F", { nouvelle: false });
    sauvegarder();
  }
  if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (err) { /* rien */ } }
  dessinerSortie();
}
// « De mémoire » (45) : le fait appris sur cette espèce (trouvé d'abord, sinon vu), rappelé après la réponse
function faitAppris(e) {
  if (!e || typeof donneesInsolites !== "function" || !donneesInsolites()) return "";
  const l = sfFaitsDe(e.nom_courant), f = l.find(z => insoliteTrouve(z.id)) || l.find(z => faitVu(z.id));
  return f ? f.fait : "";
}

// ---- Commandes de test : jouer l'écran en cours (bonne réponse, ou une mauvaise avec faitJuste(true)) ----
// R430 : la place de la bonne réponse de n'importe quel écran à choix (question, fait, lien, question du site)
function bonneReponseEtape(s) {
  if (!s) return -1;
  if (s.type === "fait") return sfBon(s);
  if (s.type === "qlien") return s.choix.findIndex(c => c.bon);
  if (s.type === "qsite") return s.options.findIndex(o => o.bon);
  return s.options ? s.options.indexOf(s.e) : -1;
}
function faitJuste(faux) {
  const S = sortie, s = S && S.etape;
  if (!S || !S.sf || !s || S.fin) return false;
  if (s.type === "savoir") return savoirJuste();   // R436 (toujours juste)
  const zone = document.getElementById("vue-sortie");
  if (s.type === "fait" && S.choisi === null) {
    const bon = sfBon(s);
    zone.querySelector(`[data-i="${faux ? (bon === 0 ? 1 : 0) : bon}"]`).click();
  } else if (s.type === "question" && S.choisi === null) {
    const bon = s.options.indexOf(s.e);
    zone.querySelector(`[data-i="${faux ? (bon === 0 ? 1 : 0) : bon}"]`).click();
  } else if (s.type !== "fait" && s.type !== "fiche" && s.type !== "question") return false;
  const suite = document.getElementById("so-suite"); if (suite) suite.click();
  return true;
}
