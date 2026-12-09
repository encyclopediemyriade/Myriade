// ==================================================================
// 46. LES ENQUÊTES DU CARNET (étape R404, 08/12/2026 ; chantier 62.01, prompt_carnet_enquetes.md ; choix d'Aubin du 08/12 :
//   « Carnet · série 1 : 1A · 2B · 3A · 4A · 5A · 6A · 7A · 8A · 9A · 10A », essai jouable v2 « On essaie comme ça, c'est cool ! »)
//   Critère : « Dans le Carnet, on retrouve ses espèces avec un autre but. En une partie de 3 à 4 minutes autour d'une question
//   (qui passe l'hiver ici ?), on découvre sur elles une chose étonnante, puis on s'en sert un peu plus loin, et on revoit au
//   passage comment les reconnaître. Rien n'est demandé qu'on n'ait pas vu ; chaque réussite s'écrit sur sa page ; deux questions
//   de suite ne se ressemblent jamais. Chaque sortie ouvre une enquête au carnet, et chaque enquête renvoie vers un vrai lieu. »
//
//   Pour cette étape : UN thème (« L'hiver » : partir · dormir · rester), UN territoire (le Massif central). Le contenu vient de
//   Données\enquetes.xlsx (Outils\gen_enquetes.py → ../enquetes.js : ENQUETES_THEMES, ENQUETES[« thème|territoire|espèce »]).
//
//   UNE ENQUÊTE = 6 espèces du carnet (4 au moins), d'au moins deux façons de passer l'hiver (deux par façon si possible) ;
//     d'abord celles de la sortie qui a ouvert l'enquête, puis les moins revues.
//   LE DÉROULÉ (celui de l'essai v2) :
//     • l'écran d'entrée ; trois rencontres d'abord, puis rencontres et questions mêlées ;
//     • une rencontre : la photo entière, « À retenir » (comment elle passe l'hiver), pourquoi, le chiffre s'il sert à un duel,
//       « Étonnant » ;
//     • jamais une question sur une espèce moins de 3 écrans après sa rencontre (ENQ_ESPACE) ; jamais deux formes de suite ;
//     • les formes : « Pourquoi… ? » (3 réponses), le duel sur deux chiffres montrés (l'un vaut au moins 1,5 fois l'autre),
//       « L'hiver, que fait… ? » (trois pictos), une seule question de reconnaissance (une autre photo), le tri des six d'un coup
//       vers la fin, « Qui suis-je ? » en dernier (un nom faux se barre, un indice s'ajoute) ;
//     • une erreur : la bonne réponse et l'explication ; l'espèce revient 3 écrans plus loin sous une autre forme, une seule fois ;
//     • la fin : « N sur 6 du premier coup », « Ce qu'elles ont en commun », « Écrit dans vos pages », le renvoi au terrain
//       (une espèce du thème pas encore au carnet, gardée mystérieuse, et le lieu où elle attend).
//   LES PAGES (3A) : une case s'écrit quand l'enquête l'a montrée ET que le joueur s'en est servi juste (la case de la façon,
//     deplacement_saisonnier ou hibernation, quand la page de l'espèce l'a ; la case du chiffre d'un duel réussi) ; après une
//     erreur, elle s'écrit au retour réussi. Une note datée dans « Votre histoire » (39 : sorte E).
//   LA PROGRESSION (62.02) n'est pas touchée : une enquête ne rapporte ni empreintes ni clés. Elle garde seulement, dans
//     suivi.enquetes[« thème|territoire »] : jouees, finies, quand, revues { espèce: nombre de fois }, cases (écrites en tout),
//     ouverte (l'expédition dont la sortie a ouvert l'enquête, tant qu'elle attend).
//   Les écrans portent l'habit « Haie » de la sortie (ils s'écrivent dans #vue-sortie ; bloc .eq- de style.css).
// ==================================================================
const ENQ_ESPECES = 6, ENQ_MINIMUM = 4;
const ENQ_ESPACE = 3;            // une question sur une espèce : 3 écrans au moins après sa rencontre
const ENQ_RETOUR_APRES = 3;      // une espèce manquée revient 3 écrans plus loin
const ENQ_DUEL_RAPPORT = 1.5;    // un duel : l'un des deux chiffres vaut au moins 1,5 fois l'autre
const ENQ_DUELS_MIN = 2, ENQ_DUELS_MAX = 3;
const ENQ_DUELS = [
  { champ: "vitesse_max_kmh", nom: "Vitesse", question: "Qui est le plus rapide ?" },
  { champ: "poids_max_kg", nom: "Poids", question: "Qui est le plus lourd ?" },
  { champ: "longevite_max_annees", nom: "Longévité", question: "Qui peut vivre le plus longtemps ?" },
  { champ: "envergure_max_cm", nom: "Envergure", question: "Qui a la plus grande envergure ?" },
  { champ: "taille_max_cm", nom: "Taille", question: "Qui est le plus grand ?" }
];
const ENQ_PICTOS = {
  part: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c3-7 8-10 16-10"/><path d="M14 4l5 3-3 5"/></svg>`,
  dort: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4a8 8 0 1 0 4 13.5A7 7 0 0 1 16 4z"/></svg>`,
  reste: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>`,
  pourquoi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.3-1.5 2.4"/><path d="M12 17.5v.5"/><circle cx="12" cy="12" r="9"/></svg>`,
  chiffre: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16l13-13 5 5L8 21z"/><path d="M7.5 11.5l2 2M10.5 8.5l2 2M13.5 5.5l2 2"/></svg>`
};
const ENQ_NOMBRES = { 4: "Quatre", 5: "Cinq", 6: "Six" };

let enquete = null;              // l'enquête en cours (écran d'entrée compris)

// ---- Le contenu ----
function themeEnquete(cle) { return (typeof ENQUETES_THEMES !== "undefined" && ENQUETES_THEMES[cle]) || null; }
function ligneEnquete(theme, t, e) { return (typeof ENQUETES !== "undefined" && e && ENQUETES[theme + "|" + t + "|" + (e.nom_courant || e)]) || null; }
// 2B : le thème de la saison réelle d'abord (un seul thème pour l'instant : « hiver », proposé toute l'année tant qu'il est seul)
function themeDuJour() {
  const cles = typeof ENQUETES_THEMES !== "undefined" ? Object.keys(ENQUETES_THEMES) : [];
  const m = new Date().getMonth() + 1;
  return cles.find(c => (ENQUETES_THEMES[c].mois || []).includes(m)) || cles[0] || "";
}
function faconEnquete(th, cle) { return th.facons.find(f => f.cle === cle) || { cle, nom: cle, court: cle, phrase: cle }; }
function suiviEnquete(theme, t) {
  suivi.enquetes = suivi.enquetes || {};
  const k = theme + "|" + t;
  return suivi.enquetes[k] = suivi.enquetes[k] || { jouees: 0, finies: 0, revues: {}, cases: 0 };
}
function photosEnquete(e, t) {
  const i = typeof indiceDe === "function" ? indiceDe(e, t) : null;
  return i && i.photos && i.photos.length ? i.photos : (estRenseigne(e.photo) ? [e.photo] : []);
}
// « au Puy Mary », « à Salers », « sur l'Aubrac » (la table de « Vous êtes … », 17)
function auLieuEnquete(nom) {
  const v = vousEtesLieu(nom), prep = v.ligne.replace(/^Vous êtes /, ""), reste = /^(Le |La |Les |L')/.test(nom) ? v.titre : nom;
  return /'$/.test(prep) ? prep + reste : prep + " " + reste;
}

// ---- Composer une enquête ----
// Les espèces possibles : au carnet, avec une photo, et une ligne du thème dans ce territoire
function candidatsEnquete(theme, t) {
  if (!themeEnquete(theme) || typeof ENQUETES === "undefined") return [];
  const pre = theme + "|" + t + "|";
  return Object.keys(ENQUETES).filter(k => k.startsWith(pre)).map(k => especeParNom(k.slice(pre.length))).filter(e => e && estIdentifiee(e) && jouableEnJeu(e));
}
// Six espèces (quatre au moins), deux façons au moins, deux par façon si possible ; d'abord la vedette (10A) et les espèces de
//   la sortie qui a ouvert l'enquête, puis les moins revues ; l'ordre rendu alterne les façons (c'est l'ordre des rencontres)
function choisirEspecesEnquete(theme, t, o = {}) {
  const th = themeEnquete(theme);
  if (!th) return null;
  const su = (suivi.enquetes || {})[theme + "|" + t] || {}, revues = su.revues || {};
  const x = o.x || (su.ouverte && typeof expeditionParId === "function" ? expeditionParId(su.ouverte) : null);
  const deSortie = new Set(x && x.liste ? x.liste.map(e => e.nom_courant) : []);
  const rang = e => (o.vedette === e.nom_courant ? -2000 : deSortie.has(e.nom_courant) ? -1000 : 0) + (revues[e.nom_courant] || 0);
  const tous = melanger(candidatsEnquete(theme, t)).map(e => ({ e, r: rang(e) })).sort((a, b) => a.r - b.r).map(z => z.e);
  const listes = th.facons.map(f => tous.filter(e => ligneEnquete(theme, t, e).facon === f.cle)).filter(l => l.length);
  if (tous.length < ENQ_MINIMUM || listes.length < 2) return null;
  listes.sort((a, b) => rang(a[0]) - rang(b[0]));           // la façon de la vedette (ou de la sortie) d'abord
  const n = Math.min(ENQ_ESPECES, tous.length), pris = [];
  for (let k = 0; pris.length < n && listes.some(l => l.length > k); k++)
    for (const l of listes) if (l[k] && pris.length < n) pris.push(l[k]);
  return pris;
}
function enquetePossible(theme, t, o) { return !!choisirEspecesEnquete(theme, t, o); }
// Le chiffre d'une espèce pour un duel : une case de sa page (01), sûre (pas en rose), avec son texte (« 50 g »)
function chiffreEnquete(e, champ) {
  const q = listeQuestions(e).find(z => z.champ === champ);
  if (!q) return null;
  const v = valeurDe(e, q), debut = champ.replace(/_max.*$/, "");
  if (typeof v !== "number" || !(v > 0) || (e.a_confirmer || []).some(c => c.startsWith(debut))) return null;
  return { champ, v, texte: q.affichage ? q.affichage(v) : String(v), mesure: champ === "taille_max_cm" ? mesureTaille(e) : null };
}
function duelsPossiblesEnquete(especes) {
  const r = [];
  for (const d of ENQ_DUELS) for (let i = 0; i < especes.length; i++) for (let j = i + 1; j < especes.length; j++) {
    const a = chiffreEnquete(especes[i], d.champ), b = chiffreEnquete(especes[j], d.champ);
    if (!a || !b || a.mesure !== b.mesure) continue;       // deux tailles : seulement si la même chose est mesurée
    if (Math.max(a.v, b.v) / Math.min(a.v, b.v) < ENQ_DUEL_RAPPORT) continue;
    const g = a.v > b.v ? 0 : 1;
    r.push({ forme: "duel", champ: d.champ, nom: d.nom, question: d.question, deux: [especes[i], especes[j]], textes: [a.texte, b.texte], valeurs: [a.v, b.v], e: [especes[i], especes[j]][g], gagnant: g });
  }
  return r;
}
// Trois duels au plus : des chiffres différents d'abord, deux chiffres au plus par espèce
function choisirDuelsEnquete(especes) {
  const tous = melanger(duelsPossiblesEnquete(especes)), pris = [], charge = new Map();
  const c = e => charge.get(e) || 0;
  for (const passe of [0, 1, 2]) for (const d of tous) {
    if (pris.length >= ENQ_DUELS_MAX) break;
    if (pris.includes(d) || pris.some(p => p.champ === d.champ && p.deux.every(e => d.deux.includes(e)))) continue;
    const neuf = !pris.some(p => p.champ === d.champ), max = passe === 0 ? 0 : 1;
    if ((passe < 2 && !neuf) || d.deux.some(e => c(e) > max)) continue;
    if (d.deux.some(e => pris.some(p => p.champ === d.champ && p.deux.includes(e)))) continue;   // une espèce : jamais deux duels sur le même chiffre
    pris.push(d); d.deux.forEach(e => charge.set(e, c(e) + 1));
  }
  return pris;
}
function composerEnquete(theme, t, o = {}) {
  const th = themeEnquete(theme), especes = choisirEspecesEnquete(theme, t, o);
  if (!th || !especes) return null;
  const L = e => ligneEnquete(theme, t, e), N = especes.length, rg = e => especes.indexOf(e);
  const S = { theme, th, t, especes, x: o.x || null, depuis: o.depuis || "carnet", sansEcrire: !!o.sansEcrire,
    n: 0, etape: null, faites: [], aPresenter: especes.slice(), vuA: new Map(), pool: [], retours: [], derniereForme: "", dernierType: "",
    demande: new Map(), rates: new Set(), apres: new Set(), revenu: new Set(), reussies: new Set(), ecrites: [], triFait: false, qsjFait: false,
    choisi: null, fin: false, entree: true, relache: false };
  // Les duels (les chiffres qu'ils comparent sont montrés dans les rencontres)
  const duels = choisirDuelsEnquete(especes);
  S.duelsPossibles = duelsPossiblesEnquete(especes).length;
  S.chiffres = new Map(especes.map(e => [e, []]));
  for (const d of duels) d.deux.forEach((e, k) => S.chiffres.get(e).push({ champ: d.champ, nom: d.nom, texte: d.textes[k] }));
  // Les « pourquoi » : un par façon d'abord, trois au plus (deux pour une petite enquête), plutôt hors des gagnants des duels
  const gagnants = new Set(duels.map(d => d.e)), pourquoi = [];
  const nP = N >= ENQ_ESPECES ? 3 : 2;
  const parFacon = th.facons.map(f => melanger(especes.filter(e => L(e).facon === f.cle)).sort((a, b) => gagnants.has(a) - gagnants.has(b))).filter(l => l.length);
  for (let k = 0; pourquoi.length < nP && parFacon.some(l => l.length > k); k++) for (const l of parFacon) if (l[k] && pourquoi.length < nP) pourquoi.push(l[k]);
  // La question de reconnaissance (une seule) : une espèce qui a une autre photo où l'indice se voit
  const couvertes = new Set([...pourquoi, ...gagnants]);
  const avecPhoto = melanger(especes.filter(e => photosEnquete(e, t).length >= 2)).sort((a, b) => couvertes.has(a) - couvertes.has(b));
  const reco = avecPhoto[0] || null;
  if (reco) couvertes.add(reco);
  // « L'hiver, que fait… ? » : les espèces que rien d'autre ne demande, puis de quoi arriver à N + 2 questions avant le tri
  const quefait = especes.filter(e => !couvertes.has(e)).slice(0, 2);
  const cible = N + 2 - (pourquoi.length + duels.length + (reco ? 1 : 0));
  for (const e of melanger(especes.filter(z => !pourquoi.includes(z) && !quefait.includes(z)))) if (quefait.length < cible) quefait.push(e);
  if (!quefait.length) quefait.push(auHasard(especes.filter(e => !pourquoi.includes(e)).length ? especes.filter(e => !pourquoi.includes(e)) : especes));
  S.pool = [...pourquoi.map(e => ({ forme: "pourquoi", e })), ...duels, ...quefait.map(e => ({ forme: "quefait", e })), ...(reco ? [{ forme: "reco", e: reco }] : [])];
  // L'ordre : les questions sur les espèces rencontrées tôt d'abord ; le tirage évite ensuite deux formes de suite
  const tard = it => Math.max(...(it.deux || [it.e]).map(rg));
  S.pool = melanger(S.pool).sort((a, b) => tard(a) - tard(b));
  // « Qui suis-je ? » : une espèce qui a son indice écrit, plutôt pas celle de la question de reconnaissance
  const avecIndice = especes.filter(e => L(e).indice);
  S.cible = auHasard(avecIndice.filter(e => e !== reco).length ? avecIndice.filter(e => e !== reco) : avecIndice.length ? avecIndice : especes);
  return S;
}

// ---- Le déroulé (sans écran : le test de contenu le rejoue tel quel) ----
function especesEtapeEnq(it) { return it.deux || (it.e ? [it.e] : []); }
function eligibleEnq(S, it, espace = ENQ_ESPACE) {
  return especesEtapeEnq(it).every(e => S.vuA.has(e.nom_courant) && S.n + 1 - S.vuA.get(e.nom_courant) >= espace);
}
function dejaDemandeEnq(S, e, forme) { const d = S.demande.get(e.nom_courant); return !!d && d.has(forme); }
function optionsRecoEnq(S, e) {
  const autres = melanger(S.especes.filter(o => o !== e)).sort((a, b) => (b.onglet === e.onglet) - (a.onglet === e.onglet)).slice(0, 2);
  return melanger([e, ...autres]);
}
// Une question prête à poser
function questionEnq(S, it, plus = {}) {
  const L = ligneEnquete(S.theme, S.t, it.e), s = Object.assign({ type: "question" }, it, plus);
  if (it.forme === "pourquoi") s.options = melanger([{ v: L.reponse, bon: true }, ...L.pieges.slice(0, 2).map(v => ({ v, bon: false }))]);
  else if (it.forme === "quefait") s.options = S.th.facons.map(f => ({ v: f.cle, bon: f.cle === L.facon }));
  else if (it.forme === "reco") { s.photo = photosEnquete(it.e, S.t)[1]; s.noms = optionsRecoEnq(S, it.e); s.options = s.noms.map(o => ({ v: o.nom_courant, bon: o === it.e })); }
  else if (it.forme === "duel") s.options = it.deux.map((e, k) => ({ v: e.nom_courant, bon: k === it.gagnant }));
  return s;
}
// Les formes possibles pour redemander une espèce (un retour, ou une question d'appoint)
// Une seule question de reconnaissance par enquête : libre seulement si aucune n'a été posée et qu'aucune n'attend
function recoLibreEnq(S, e) { return !S.recoPosee && !S.pool.some(it => it.forme === "reco") && photosEnquete(e, S.t).length >= 2; }
function formesLibresEnq(S, e, sauf) {
  const f = ["quefait", "pourquoi"];
  if (recoLibreEnq(S, e)) f.push("reco");
  return f.filter(z => z !== sauf && z !== S.derniereForme).sort((a, b) => dejaDemandeEnq(S, e, a) - dejaDemandeEnq(S, e, b));
}
function retourEnq(S, r, force) {
  let f = formesLibresEnq(S, r.e, r.forme);
  if (!f.length && force) f = ["quefait", "pourquoi"].filter(z => z !== r.forme);
  return f.length ? questionEnq(S, { forme: f[0], e: r.e }, { retour: true }) : null;
}
// Rien n'est prêt (la dernière rencontre est trop proche) : une question de plus sur une espèce rencontrée plus tôt
function appointEnq(S, sansForme) {
  const prets = melanger(S.especes.filter(e => eligibleEnq(S, { e }) && !S.retours.some(r => r.e === e)));
  for (const forme of ["quefait", "pourquoi", "reco"]) {
    if (!sansForme && forme === S.derniereForme) continue;
    const e = prets.find(z => !dejaDemandeEnq(S, z, forme) && (forme !== "reco" || recoLibreEnq(S, z)));
    if (e) return questionEnq(S, { forme, e }, { appoint: true });
  }
  return null;
}
function prochaineEnquete(S) {
  const suivant = S.n + 1;
  // 1. Une espèce manquée revient (3 écrans plus loin, sous une autre forme)
  for (let k = 0; k < S.retours.length; k++) {
    if (S.retours[k].du > suivant) continue;
    const q = retourEnq(S, S.retours[k]);
    if (q) { S.retours.splice(k, 1); return q; }
  }
  // 2. Trois rencontres d'abord, puis rencontres et questions mêlées
  const varie = it => it.forme !== S.derniereForme;
  const prets = S.pool.filter(it => eligibleEnq(S, it) && varie(it));
  const rencontres = S.faites.filter(z => z.type === "rencontre").length;
  if (S.aPresenter.length && (rencontres < 3 || S.dernierType !== "rencontre" || !prets.length)) return { type: "rencontre", e: S.aPresenter.shift() };
  if (prets.length) { S.pool.splice(S.pool.indexOf(prets[0]), 1); return questionEnq(S, prets[0]); }
  const tousPrets = S.especes.every(e => eligibleEnq(S, { e }));
  // 3. Il reste des questions, mais aucune n'est prête (espacement, ou deux formes de suite) : une question d'appoint
  if (S.pool.length || (!S.triFait && !tousPrets)) {
    const a = appointEnq(S);
    if (a) return a;
    const memeForme = S.pool.find(it => eligibleEnq(S, it));          // dernier recours : la même forme deux fois plutôt qu'une question trop tôt
    if (memeForme) { S.relache = true; S.pool.splice(S.pool.indexOf(memeForme), 1); return questionEnq(S, memeForme); }
    const b = appointEnq(S, true);
    if (b) { S.relache = true; return b; }
    if (S.pool.length) { S.relache = true; return questionEnq(S, S.pool.shift()); }
  }
  // 4. Vers la fin : le tri des six d'un coup ; les retours qui attendent encore ; « Qui suis-je ? » en dernier
  if (!S.triFait) { S.triFait = true; return { type: "tri", forme: "tri", choix: {}, verifie: false }; }
  if (S.retours.length) {
    for (let k = 0; k < S.retours.length; k++) { const q = retourEnq(S, S.retours[k]); if (q) { S.retours.splice(k, 1); return q; } }
    S.relache = true;                                                  // (rare : la seule autre forme possible vient d'être posée)
    return retourEnq(S, S.retours.shift(), true);
  }
  if (!S.qsjFait) { S.qsjFait = true; return { type: "qsj", forme: "qsj", e: S.cible, indices: indicesQsjEnq(S, S.cible), montres: 1, barres: [], trouve: false, noms: melanger(S.especes.slice()) }; }
  return null;
}
// Les indices de « Qui suis-je ? » : tous vus pendant l'enquête (sa façon, son indice, son chiffre), puis comment la reconnaître
function indicesQsjEnq(S, e) {
  const L = ligneEnquete(S.theme, S.t, e), f = faconEnquete(S.th, L.facon), r = [f.indice];
  if (L.indice) r.push(L.indice);
  for (const c of S.chiffres.get(e) || []) r.push(`${c.nom} : jusqu'à ${c.texte}`);
  const i = typeof indiceDe === "function" ? indiceDe(e, S.t) : null;
  if (i && i.court && !(typeof texteDitNom === "function" && texteDitNom(i.court, e))) r.push(`Pour me reconnaître : ${minusculeTexte(i.court)}`);
  return r;
}
// Passer à l'écran suivant (rend l'étape, ou null à la fin)
function enqueteEtapeSuivante(S) {
  const s = prochaineEnquete(S);
  if (!s) return null;
  S.etape = s; S.choisi = null; S.n++;
  if (s.type === "rencontre") S.vuA.set(s.e.nom_courant, S.n);
  else {
    S.derniereForme = s.forme;
    if (s.forme === "reco") S.recoPosee = true;
    for (const e of (s.type === "question" && s.forme !== "duel" ? [s.e] : [])) { if (!S.demande.has(e.nom_courant)) S.demande.set(e.nom_courant, new Set()); S.demande.get(e.nom_courant).add(s.forme); }
  }
  S.dernierType = s.type === "rencontre" ? "rencontre" : "question";
  S.faites.push(s);
  return s;
}
// Écrire sur la page ce que l'enquête a montré et que le joueur vient d'utiliser juste (3A)
function ecrireEnq(S, e, champs) {
  if (S.sansEcrire || typeof noterDepuisJeu !== "function") return;
  for (const c of champs) { const ch = noterDepuisJeu(e, c); if (ch) S.ecrites.push({ nom: e.nom_courant, champ: c, chapitre: ch }); }
}
function compterEnq(S, s, e, juste, retourPossible) {
  const n = e.nom_courant;
  if (juste) {
    S.reussies.add(n);
    if (S.rates.has(n)) S.apres.add(n);
    ecrireEnq(S, e, ligneEnquete(S.theme, S.t, e).cases || []);
  } else {
    S.rates.add(n); S.apres.delete(n);
    if (retourPossible && !S.revenu.has(n)) { S.revenu.add(n); S.retours.push({ e, du: S.n + ENQ_RETOUR_APRES, forme: s.forme }); s.reviendra = true; }
  }
}
// Une réponse. rep : le rang de l'option (question) ; rien pour le tri (ses choix sont dans s.choix) ; le nom (Qui suis-je ?)
function enqueteRepondre(S, s, rep) {
  if (s.type === "question") {
    if (S.choisi !== null) return;
    S.choisi = rep; s.juste = !!s.options[rep].bon;
    compterEnq(S, s, s.e, s.juste, true);
    if (s.forme === "duel" && s.juste) for (const e of s.deux) ecrireEnq(S, e, [s.champ]);
  } else if (s.type === "tri") {
    if (s.verifie) return;
    s.verifie = true; S.choisi = 0; s.bons = 0;
    for (const e of S.especes) { const ok = s.choix[e.nom_courant] === ligneEnquete(S.theme, S.t, e).facon; if (ok) s.bons++; compterEnq(S, s, e, ok, false); }
  } else if (s.type === "qsj") {
    if (s.trouve || s.barres.includes(rep)) return;
    if (rep === s.e.nom_courant) { s.trouve = true; S.choisi = 0; compterEnq(S, s, s.e, true, false); }
    else { s.barres.push(rep); s.montres = Math.min(s.indices.length, s.montres + 1); if (s.barres.length === 1) compterEnq(S, s, s.e, false, false); }
  }
}
// La fin : ce que l'enquête garde (pour 62.02), la note de « Votre histoire », le renvoi au terrain
function enqueteFinir(S) {
  S.fin = true; S.etape = null;
  S.premier = S.especes.filter(e => !S.rates.has(e.nom_courant));
  S.renvoi = renvoiTerrainEnquete(S);
  if (S.sansEcrire) return;
  const su = suiviEnquete(S.theme, S.t);
  su.jouees++; su.finies++; su.quand = Date.now(); su.cases = (su.cases || 0) + S.ecrites.length;
  su.revues = su.revues || {};
  for (const e of S.especes) su.revues[e.nom_courant] = (su.revues[e.nom_courant] || 0) + 1;
  delete su.ouverte;
  if (typeof noterEnqueteHistoire === "function")
    for (const e of S.especes) noterEnqueteHistoire(e, S.theme, S.t, ligneEnquete(S.theme, S.t, e).retenir, !S.rates.has(e.nom_courant), S.apres.has(e.nom_courant));
  sauvegarder();
}
// Le renvoi au terrain (10A) : une espèce du thème pas encore au carnet, dans ce territoire, et un vrai lieu où elle attend :
//   de préférence un lieu ouvert, proche du lieu de la sortie (ou du lieu en cours), sinon un lieu à ouvrir
function renvoiTerrainEnquete(S) {
  const t = S.t, lieux = chapitresDe(t), rg = nom => lieux.findIndex(c => c.nom === nom);
  const ici = S.x && S.x.chapitre ? S.x.chapitre : (typeof lieuAReprendre === "function" && lieuAReprendre(t) ? lieuAReprendre(t).nom : "");
  const l = [];
  for (const x of expeditionsDe(t)) {
    if (!x.chapitre || !x.liste) continue;
    const c = chapitreParNom(t, x.chapitre);
    if (!c) continue;
    for (const e of x.liste) {
      const L = ligneEnquete(S.theme, t, e);
      if (!L || !L.mystere || estIdentifiee(e)) continue;
      l.push({ e, x, lieu: x.chapitre, mystere: L.mystere, ouvert: chapitreOuvert(t, c), expOuverte: typeof estOuverte === "function" && estOuverte(x),
        loin: rg(ici) < 0 ? rg(x.chapitre) : Math.abs(rg(x.chapitre) - rg(ici)), h: Math.random() });
    }
  }
  l.sort((a, b) => (b.ouvert - a.ouvert) || (b.expOuverte - a.expOuverte) || (a.loin - b.loin) || (a.h - b.h));
  return l[0] || null;
}

// ==================================================================
// LES ÉCRANS
// ==================================================================
function lancerEnquete(theme, t, o = {}) {
  const S = composerEnquete(theme, t, o);
  if (!S) { afficherBulle("L'enquête s'ouvrira quand votre carnet aura assez d'espèces de ce territoire"); return false; }
  if (typeof sortie !== "undefined") sortie = null;
  enquete = S;
  suiviEnquete(theme, t).jouees += 0;      // (la ligne existe ; une enquête compte « jouée » quand elle est finie)
  montrer("sortie");
  dessinerEnquete();
  window.scrollTo(0, 0);
  return true;
}
// L'enquête du jour, depuis le Carnet (7A)
function lancerEnqueteDuJour() { return lancerEnquete(themeDuJour(), territoireActif(), { depuis: "carnet" }); }
function enqueteSuivante() {
  const S = enquete;
  if (!S) return;
  S.entree = false;
  if (!enqueteEtapeSuivante(S)) enqueteFinir(S);
  dessinerEnquete();
  window.scrollTo(0, 0);
}
function quitterEnquete() {
  const S = enquete;
  enquete = null;
  if (S && S.depuis === "sortie" && S.x && !S.fin && S.entree) { ouvrirLieu(S.x.territoire, S.x.chapitre); return; }
  montrer("carnet"); window.scrollTo(0, 0);
}
function sonEnq(juste) { if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } } }

function rondEnq(e, classe) { return `<span class="so-rond ${classe || ""}">${imgMini(photoEsp(e), "")}</span>`; }
function pictoEnq(cle) { return `<span class="eq-picto" aria-hidden="true">${ENQ_PICTOS[cle] || ""}</span>`; }
function teteEnquete(S) {
  const s = S.etape, ici = s ? especesEtapeEnq(s).map(e => e.nom_courant) : [];
  const points = S.entree ? "" : `<div class="so-points" aria-hidden="true">${S.especes.map(e => { const n = e.nom_courant;
    const c = !S.fin && s && s.type !== "qsj" && ici.includes(n) ? "ici" : S.reussies.has(n) ? "fait" : S.vuA.has(n) ? "vu" : "";
    return `<i class="${c}"></i>`; }).join("")}</div>`;
  return `<header class="so-tete"><button type="button" class="so-quitter" id="so-quitter" aria-label="Quitter et revenir au carnet">←</button>
    <div class="so-titres"><b>${echapper(S.th.enquete)}</b><small>${echapper(S.t)} · ${S.especes.length} espèces de votre carnet</small></div></header>${points}`;
}
function htmlEntreeEnquete(S) {
  const th = S.th, presentes = new Set(S.especes.map(e => ligneEnquete(S.theme, S.t, e).facon));
  return `<div class="so-carte eq-entree"><div class="so-corps">
      <small class="so-etiq">${S.depuis === "sortie" ? "Une enquête s'ouvre" : "L'enquête du jour"}</small>
      <h1 class="so-nom">${echapper(th.titre)}</h1>
      <p class="so-sous">${echapper(th.accroche || "")}</p>
      <div class="eq-facons">${th.facons.map(f => `<span class="eq-facon${presentes.has(f.cle) ? "" : " absent"}">${pictoEnq(f.cle)}<b>${echapper(f.nom)}</b><small>${echapper(f.court)}</small></span>`).join("")}</div>
      <div class="so-ronds eq-ronds">${S.especes.map(e => rondEnq(e)).join("")}</div>
      <p class="eq-six"><b>${ENQ_NOMBRES[S.especes.length] || S.especes.length} espèces de votre carnet</b> · 3 à 4 minutes</p>
    </div></div>`;
}
function htmlRencontreEnquete(S, s) {
  const e = s.e, L = ligneEnquete(S.theme, S.t, e), f = faconEnquete(S.th, L.facon), ph = photosEnquete(e, S.t)[0] || photoEsp(e);
  const chiffres = S.chiffres.get(e) || [];
  return `<div class="so-carte"><div class="so-photo">${imgEntiere(ph, e.nom_courant)}</div><div class="so-corps">
      <small class="so-etiq">Déjà dans votre carnet</small>
      <h1 class="so-nom">${echapper(e.nom_courant)}</h1><p class="so-latin">${echapper(e.nom_scientifique || "")}</p>
      <div class="so-cle eq-cle"><small>À retenir · ${echapper(S.th.court)}</small><p>${pictoEnq(f.cle)}<span>${echapper(majuscule(L.retenir))}</span></p></div>
      <ul class="so-lignes">
        <li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.pourquoi}</span><span><b>Pourquoi</b>${echapper(L.pourquoi)}</span></li>
        ${chiffres.map(c => `<li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.chiffre}</span><span><b>${echapper(c.nom)}</b>Jusqu'à ${echapper(c.texte)}</span></li>`).join("")}
        ${L.etonnant ? `<li><span class="so-ico" aria-hidden="true">${ICONE_SO.etonnant}</span><span><b>Étonnant</b>${echapper(L.etonnant)}</span></li>` : ""}
      </ul></div></div>`;
}
function texteRetourEnq(S, s) { return s.reviendra ? `<small class="so-revient">${IlElle(s.e)} reviendra un peu plus loin.</small>` : ""; }
function htmlQuestionEnquete(S, s) {
  const rep = S.choisi !== null, e = s.e, L = ligneEnquete(S.theme, S.t, e);
  const etat = (o, k) => !rep ? "" : o.bon ? " ok" : k === S.choisi ? " non" : " eteint";
  const etiq = s.retour ? `${IlElle(e)} revient` : s.forme === "duel" ? "Duel" : s.forme === "pourquoi" ? "Pourquoi ?" : s.forme === "reco" ? "La reconnaître" : "L'hiver";
  let haut = "", titre = "", choix = "", fb = "";
  if (s.forme === "pourquoi") {
    haut = `<div class="eq-qui">${rondEnq(e, "moyen")}</div>`; titre = L.question;
    choix = `<div class="so-opts phrases">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.v)}</button>`).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "C'est cela." : "La raison :"}</b> ${echapper(L.pourquoi)}</p>`;
  } else if (s.forme === "quefait") {
    haut = `<div class="eq-qui">${rondEnq(e, "moyen")}</div>`; titre = `L'hiver, que fait ${leNom(e)} ?`;
    choix = `<div class="eq-trois">${s.options.map((o, k) => { const f = faconEnquete(S.th, o.v);
      return `<button type="button" class="eq-choix${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${pictoEnq(f.cle)}<b>${echapper(f.verbe)}</b><small>${echapper(f.court)}</small></button>`; }).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "Oui." : "Non :"}</b> ${echapper(ilElle(e))} ${echapper(L.retenir)}.</p>`;
  } else if (s.forme === "reco") {
    haut = `<div class="so-photo">${imgEntiere(s.photo, "")}</div>`; titre = "Qui est-ce ?";
    choix = `<div class="so-opts">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.v)}</button>`).join("")}</div>`;
    const i = typeof indiceDe === "function" ? indiceDe(e, S.t) : null;
    if (rep) fb = `<p><b>${s.juste ? "C'est bien" : "C'était"} ${echapper(leNom(e))}</b>${i ? ` : ${echapper(finCourt(i.court))}` : "."}</p>`;
  } else if (s.forme === "duel") {
    titre = s.question;
    choix = `<div class="eq-duel">${s.options.map((o, k) => { const d = s.deux[k];
      return `<button type="button" class="eq-duelliste${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}><span class="eq-duel-photo">${imgMini(photoEsp(d), "")}</span><b>${echapper(d.nom_courant)}</b>${rep ? `<small>${echapper(s.textes[k])}</small>` : ""}</button>`; }).join("")}</div>`;
    const p = s.deux[1 - s.gagnant];
    if (rep) fb = `<p><b>${echapper(LeNom(e))}</b> : jusqu'à ${echapper(s.textes[s.gagnant])}, contre ${echapper(s.textes[1 - s.gagnant])} pour ${echapper(leNom(p))}.</p>`;
  }
  const retour = rep ? `<div class="so-fb ${s.juste ? "ok" : "non"}">${fb}${s.juste ? "" : texteRetourEnq(S, s)}</div>` : "";
  return `<div class="so-carte so-q eq-q-${s.forme}">${s.forme === "reco" ? haut : ""}<div class="so-corps"><small class="so-etiq">${etiq}</small>${s.forme === "reco" ? "" : haut}
      <h1 class="so-question">${echapper(titre)}</h1>${choix}${retour}</div></div>`;
}
function htmlTriEnquete(S, s) {
  const lignes = S.especes.map(e => { const n = e.nom_courant, bonne = ligneEnquete(S.theme, S.t, e).facon, c = s.choix[n];
    const boutons = S.th.facons.map(f => { const etat = !s.verifie ? (c === f.cle ? " choisi" : "") : f.cle === bonne ? " ok" : c === f.cle ? " non" : " eteint";
      return `<button type="button" class="eq-tri-b${etat}" data-tri="${echapper(n)}" data-f="${f.cle}"${s.verifie ? " disabled" : ""} aria-label="${echapper(n)} : ${echapper(f.verbe)}"${c === f.cle ? ` aria-pressed="true"` : ""}>${pictoEnq(f.cle)}</button>`; }).join("");
    return `<li class="eq-tri-l${s.verifie ? (c === bonne ? " ok" : " non") : ""}">${rondEnq(e, "petit")}<b>${echapper(n)}</b><span class="eq-tri-bs">${boutons}</span></li>`; }).join("");
  const legende = `<div class="eq-tri-leg"><span></span><span class="eq-tri-bs">${S.th.facons.map(f => `<small>${echapper(f.verbe)}</small>`).join("")}</span></div>`;
  const fb = s.verifie ? `<div class="so-fb ${s.bons === S.especes.length ? "ok" : "non"}"><p><b>${s.bons} sur ${S.especes.length} bien rangée${s.bons > 1 ? "s" : ""}.</b>${s.bons < S.especes.length ? " Les bonnes cases sont en vert." : ""}</p></div>` : "";
  return `<div class="so-carte so-q eq-q-tri"><div class="so-corps"><small class="so-etiq">Toutes ensemble</small>
      <h1 class="so-question">${echapper(S.th.question_tri)}</h1>${legende}<ul class="eq-tri">${lignes}</ul>${fb}</div></div>`;
}
function htmlQsjEnquete(S, s) {
  const indices = s.indices.slice(0, s.trouve ? s.indices.length : s.montres).map((t, k) => `<li${k === s.montres - 1 && !s.trouve && k > 0 ? ` class="neuf"` : ""}>${echapper(t)}</li>`).join("");
  const noms = s.noms.map(e => { const n = e.nom_courant, barre = s.barres.includes(n), ok = s.trouve && e === s.e;
    return `<button type="button" class="so-opt${ok ? " ok" : barre ? " eq-barre" : s.trouve ? " eteint" : ""}" data-qsj="${echapper(n)}"${barre || s.trouve ? " disabled" : ""}>${echapper(n)}</button>`; }).join("");
  const L = ligneEnquete(S.theme, S.t, s.e);
  const fb = s.trouve ? `<div class="so-fb ok"><span class="so-fb-mini">${imgMini(photoEsp(s.e), "")}</span><p><b>C'est bien ${echapper(leNom(s.e))}.</b> ${echapper(majuscule(ilElle(s.e)))} ${echapper(L.retenir)}.</p></div>`
    : s.barres.length ? `<p class="so-aide eq-aide-qsj">Ce n'est pas ${echapper(leNom(especeParNom(s.barres[s.barres.length - 1])))}. ${s.montres > s.barres.length ? "Un indice de plus." : "Relisez les indices."}</p>` : "";
  return `<div class="so-carte so-q eq-q-qsj"><div class="so-corps"><small class="so-etiq">Pour finir</small>
      <h1 class="so-question">Qui suis-je ?</h1><ol class="eq-indices">${indices}</ol><div class="so-opts eq-noms">${noms}</div>${fb}</div></div>`;
}
function htmlFinEnquete(S) {
  const th = S.th, N = S.especes.length, p = S.premier.length;
  const presentes = th.facons.filter(f => S.especes.some(e => ligneEnquete(S.theme, S.t, e).facon === f.cle)).map(f => f.cle);
  const commun = th.commun[presentes.join("_")] || th.commun.general || "";
  const lignes = S.especes.map(e => { const L = ligneEnquete(S.theme, S.t, e), n = e.nom_courant, masc = estNomMasculin(e);
    const comment = !S.rates.has(n) ? "du premier coup" : S.apres.has(n) ? `${masc ? "retrouvé" : "retrouvée"} après une erreur` : `${masc ? "revu" : "revue"} dans l'enquête`;
    return `<li>${rondEnq(e, "petit")}<span><b>${echapper(n)}</b><small>${pictoEnq(L.facon)}${echapper(majuscule(L.retenir))} · ${comment}</small></span></li>`; }).join("");
  const r = S.renvoi;
  let renvoi = "", bouton = `<button type="button" class="so-btn" id="eq-carnet">Retour au carnet <span aria-hidden="true">▶</span></button>`;
  if (r) {
    const fem = /^Une\b/.test(r.mystere), ou = auLieuEnquete(r.lieu);
    renvoi = `<div class="eq-renvoi"><small class="so-etiq">Sur le terrain</small>
        <p><b>Il en manque ${fem ? "une" : "un"} dans votre carnet.</b> ${echapper(finCourt(r.mystere))} ${fem ? "Elle" : "Il"} vous attend ${r.ouvert ? "tout près, " : ""}${echapper(ou)}${r.ouvert ? "" : ", un lieu encore à ouvrir"}.</p></div>`;
    bouton = `<button type="button" class="so-btn" id="eq-terrain">Aller ${echapper(ou)} <span aria-hidden="true">▶</span></button>
      <button type="button" class="so-second so-pied-2" id="eq-carnet">Retour au carnet</button>`;
  }
  const ecrites = S.ecrites.length;
  return `<main class="so-main"><div class="so-carte so-fin eq-fin"><div class="so-corps">
      <small class="so-etiq">Enquête terminée</small><h1 class="so-nom">${echapper(th.titre)}</h1>
      <div class="so-ronds">${S.especes.map(e => rondEnq(e, S.rates.has(e.nom_courant) ? "apres" : "")).join("")}</div>
      <div class="so-chiffres"><span><b>${p} sur ${N}</b> du premier coup</span></div>
      ${commun ? `<h2 class="so-h">Ce qu'elles ont en commun</h2><p class="eq-commun">${echapper(commun)}</p>` : ""}
      <h2 class="so-h">Écrit dans vos pages · Son année</h2><ul class="so-histoire eq-ecrit">${lignes}</ul>
      ${ecrites ? `<p class="so-sous">✎ ${ecrites} case${ecrites > 1 ? "s" : ""} de plus dans vos pages.</p>` : ""}
      ${renvoi}
    </div></div></main><footer class="so-pied">${bouton}</footer>`;
}
function dessinerEnquete() {
  const S = enquete, zone = document.getElementById("vue-sortie");
  if (!S || !zone) return;
  const s = S.etape;
  if (S.fin) {
    zone.innerHTML = `<div class="so eq">${teteEnquete(S)}${htmlFinEnquete(S)}</div>`;
    document.getElementById("so-quitter").onclick = quitterEnquete;
    document.getElementById("eq-carnet").onclick = quitterEnquete;
    const tr = document.getElementById("eq-terrain");
    if (tr) { tr.onclick = () => { const r = S.renvoi; enquete = null; if (r.ouvert && r.expOuverte) ouvrirExpedition(r.x); else ouvrirLieu(S.t, r.lieu); }; tr.focus({ preventScroll: true }); }
    return;
  }
  let corps = "", pied = "";
  const btn = (texte, id = "so-suite", off = false) => `<button type="button" class="so-btn" id="${id}"${off ? " disabled" : ""}>${texte} <span aria-hidden="true">▶</span></button>`;
  if (S.entree) { corps = htmlEntreeEnquete(S); pied = btn("Commencer"); }
  else if (s.type === "rencontre") { corps = htmlRencontreEnquete(S, s); pied = btn("J'ai retenu"); }
  else if (s.type === "question") { corps = htmlQuestionEnquete(S, s); pied = S.choisi !== null ? btn("Continuer") : `<p class="so-aide">Touchez votre réponse</p>`; }
  else if (s.type === "tri") { corps = htmlTriEnquete(S, s); pied = s.verifie ? btn("Continuer") : btn("Vérifier", "eq-verifier", S.especes.some(e => !s.choix[e.nom_courant])); }
  else if (s.type === "qsj") { corps = htmlQsjEnquete(S, s); pied = s.trouve ? btn("Continuer") : `<p class="so-aide">Touchez un nom</p>`; }
  zone.innerHTML = `<div class="so eq">${teteEnquete(S)}<main class="so-main">${corps}</main><footer class="so-pied">${pied}</footer></div>`;
  document.getElementById("so-quitter").onclick = quitterEnquete;
  const suite = document.getElementById("so-suite");
  if (suite) { suite.onclick = enqueteSuivante; if (!S.entree && s.type !== "rencontre") suite.focus({ preventScroll: true }); }
  zone.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { enqueteRepondre(S, s, Number(b.dataset.i)); sonEnq(s.juste); dessinerEnquete(); });
  zone.querySelectorAll("[data-tri]").forEach(b => b.onclick = () => { s.choix[b.dataset.tri] = b.dataset.f; const y = window.scrollY; dessinerEnquete(); window.scrollTo(0, y); });
  const v = document.getElementById("eq-verifier");
  if (v) v.onclick = () => { enqueteRepondre(S, s); sonEnq(s.bons === S.especes.length); dessinerEnquete(); };
  zone.querySelectorAll("[data-qsj]").forEach(b => b.onclick = () => { enqueteRepondre(S, s, b.dataset.qsj); sonEnq(s.trouve); dessinerEnquete(); });
}

// ==================================================================
// LES PORTES
// ==================================================================
// 10A, terrain → carnet : sous la fin d'une sortie, si une de ses espèces a une ligne du thème et qu'une enquête est possible.
//   La vedette : une espèce qui part d'abord (le fait le plus frappant), sinon une qui dort, sinon une qui reste.
function porteEnqueteSortie(S) {
  if (S.porteEnq !== undefined) return S.porteEnq;
  S.porteEnq = null;
  const x = S.x, theme = themeDuJour(), th = themeEnquete(theme);
  if (!th || !x) return null;
  const avec = x.liste.filter(e => ligneEnquete(theme, x.territoire, e) && jouableEnJeu(e));
  if (!avec.length) return null;
  const ordre = ["part", "dort", "reste"], f = e => ordre.indexOf(ligneEnquete(theme, x.territoire, e).facon);
  const vedette = melanger(avec).sort((a, b) => f(a) - f(b))[0];
  if (!enquetePossible(theme, x.territoire, { x, vedette: vedette.nom_courant })) return null;
  // « Plus tard » ne fait rien perdre : dès que la carte s'affiche, l'enquête attend au Carnet avec les espèces de cette sortie
  suiviEnquete(theme, x.territoire).ouverte = x.id;
  sauvegarder();
  return S.porteEnq = { theme, th, vedette };
}
function carteEnqueteFinSortie(S) {
  if (!S || S.genre !== "sortie" || !S.x || !S.x.chapitre) return "";      // seulement la sortie d'apprentissage d'un lieu
  const p = porteEnqueteSortie(S);
  if (!p) return "";
  const x = S.x, e = p.vedette, L = ligneEnquete(p.theme, x.territoire, e), ou = auLieuEnquete(x.chapitre);
  const fait = L.facon === "part" ? `${LeNom(e)} ne passera pas l'hiver ${ou} : ${ilElle(e)} ${L.retenir}.` : `${LeNom(e)} ${L.retenir}.`;
  if (S.enqPlusTard) return `<div class="so-carte eq-porte eq-porte-tard"><div class="so-corps"><p class="so-sous">${echapper(p.th.enquete)} vous attend dans le Carnet.</p></div></div>`;
  return `<div class="so-carte eq-porte"><div class="so-corps">
      <small class="so-etiq">Une enquête s'ouvre</small>
      <p class="eq-porte-fait">${pictoEnq(L.facon)}<span>${echapper(fait)}</span></p>
      <p class="eq-porte-q">Et vos autres espèces ${echapper(deLieu(x.chapitre))}, que font-elles l'hiver ?</p>
      <button type="button" class="so-btn" id="eq-ouvrir">${echapper(p.th.enquete)} <span aria-hidden="true">▶</span></button>
      <button type="button" class="so-second" id="eq-plus-tard">Plus tard</button>
    </div></div>`;
}
function brancherCarteEnquete(S) {
  const o = document.getElementById("eq-ouvrir"), p = document.getElementById("eq-plus-tard");
  if (o) o.onclick = () => { const z = S.porteEnq; lancerEnquete(z.theme, S.x.territoire, { x: S.x, vedette: z.vedette.nom_courant, depuis: "sortie" }); };
  if (p) p.onclick = () => { S.enqPlusTard = true; dessinerSortie(); };
}
// 7A, le Carnet : « L'enquête du jour ▶ » en haut (rien si aucune enquête n'est possible ici)
function blocEnqueteDuJour() {
  const theme = themeDuJour(), t = territoireActif(), th = themeEnquete(theme);
  if (!th || !enquetePossible(theme, t)) return "";
  const su = (suivi.enquetes || {})[theme + "|" + t] || {};
  const x = su.ouverte && typeof expeditionParId === "function" ? expeditionParId(su.ouverte) : null;
  const n = Math.min(ENQ_ESPECES, candidatsEnquete(theme, t).length);
  return `<section class="eq-jour" aria-label="L'enquête du jour">
      <span class="eq-jour-eti">${x ? `Ouverte par votre sortie ${echapper(auLieuEnquete(x.chapitre))}` : "L'enquête du jour"}</span>
      <b class="eq-jour-titre">${echapper(th.titre)}</b>
      <span class="eq-jour-facons">${th.facons.map(f => `<span>${pictoEnq(f.cle)}${echapper(f.nom)}</span>`).join("")}</span>
      <button type="button" class="eq-jour-go" id="eq-jour-go">L'enquête du jour ▶ <small>${ENQ_NOMBRES[n] || n} espèces de votre carnet · 3 à 4 minutes</small></button>
    </section>`;
}
function brancherEnqueteDuJour() { const b = document.getElementById("eq-jour-go"); if (b) b.onclick = () => lancerEnqueteDuJour(); }

// Commande de test (console, F12) : après allerASalers(6), enqueteHiver() lance l'enquête de l'hiver du territoire où l'on est
function enqueteHiver() { return lancerEnquete("hiver", territoireActif(), { depuis: "carnet" }) ? "L'enquête de l'hiver est lancée." : "Pas d'enquête possible ici : il faut au moins 4 espèces du Massif central au carnet, de deux façons de passer l'hiver (essayez allerASalers(6))."; }
