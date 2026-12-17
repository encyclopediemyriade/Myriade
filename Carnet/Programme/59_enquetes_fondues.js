// ==================================================================
// Étape R436 (17/12/2026, lot B des choix du 16/12 ; « Ok pour A et B », « 4B · 5a une sur deux · 5b un jour sur trois »)
//   — LES ENQUÊTES SE FONDENT DANS LE JEU, ET LA RECONNAISSANCE D'UN TERRITOIRE À L'AUTRE
//   Consigne : Claude\Reference\prompts_lots_16-12_code.md (Lot B).
//   Critère : « Le jeu s'explique toujours en une phrase : on part sur le terrain, et chaque jour on revoit ses animaux. Ce
//   qu'apportent les enquêtes entre dans ces moments-là, sans nouveau nom ni nouveau bouton. »
//   1 · la sortie « faits étonnants » (54) : une fois sur deux, une question sur la vie des espèces (un tri, « Rangez-les dans
//     l'ordre », « Touchez toutes celles qui… » ; 46 et 53) prend la place de la forme rare. La finale en a déjà une ou deux
//     depuis R422 (53, savoirsFinale). FORMES_VIE_SORTIE.
//   2 · « Vos animaux du jour » (55) : une séance sur trois prend un thème (« Aujourd'hui : qui mange qui »). THEME_RDV.
//   3 · les cases « ? » : un « Lequel… ? » ou un vrai ou faux trouvé écrit la case de la page que son fait raconte. CASES_FAITS.
//   4 · le Carnet et la planche de la finale n'ont plus « Pour aller plus loin ». ENQUETES_AU_CARNET (true : le bloc revient).
//   5 · un animal déjà rencontré dans un autre territoire : « Le reconnaissez-vous ici ? ». DEJA_RENCONTRE.
// ==================================================================
let FORMES_VIE_SORTIE = true;
let THEME_RDV = true;
let CASES_FAITS = true;
let ENQUETES_AU_CARNET = false;
let DEJA_RENCONTRE = true;

// ---- Les règles communes aux questions de groupe (sortie, finale, site : 53, etapeSavoirGroupe) ----
// Une espèce active « de jour comme de nuit » n'a pas de case nette dans « Le jour · La nuit · Entre deux » (R424 le disait déjà
//   pour la question d'une seule espèce)
function nettePourTheme(th, e) { return !(th && th.champ === "activite" && e.activite === "De jour comme de nuit"); }
// « Rangez-les dans l'ordre » : un nom qui dit la taille donnerait l'ordre (Grand Tétras, Petit Rhinolophe…)
const NOM_DIT_TAILLE = /(^|[\s'-])(petite?|grande?|géante?|naine?|minuscule|pygmée|moyen(ne)?|gros(se)?|majeure?|mineure?|immense)(?=$|[\s'-])/i;
function nomDitTaille(e) { return NOM_DIT_TAILLE.test(e.nom_courant); }

// ==================================================================
// 1 · LA SORTIE : UNE FOIS SUR DEUX, LEUR VIE
//   suivi.sfTour : ce que la dernière sortie a posé (« rare » ou « vie »). La première sortie garde la forme rare. Quand la forme
//   du tour n'est pas possible (pas assez d'espèces, plus de forme rare à trouver), l'autre la remplace.
// ==================================================================
const VIE_EXACT = 2 / 3;   // moins que tout juste, mais les deux tiers au moins : un point sur deux
// R444 (17/12/2026, choix « 4A ») : il y a toujours une forme rare ; le tour dit ce que sera la SECONDE forme spéciale de la sortie
function sfTourVoulu() { return FORMES_VIE_SORTIE && suivi && suivi.sfTour === "rare" ? "vie" : "rare"; }
// La question sur la vie de la sortie : les espèces de la sortie seules ; sinon complétées par des espèces du lieu déjà au carnet
//   (deux espèces de la sortie au moins, le thème qui en a le plus) ; sinon, et s'il n'y a pas de forme rare, des espèces du lieu.
function sfEtapeVie(x, liste, lieu, dernier) {
  if (!FORMES_VIE_SORTIE || typeof etapeSavoirGroupe !== "function") return null;
  const t = x.territoire, tous = [...liste, ...lieu], o = { x: { liste } };
  let s = null;
  try {
    s = etapeSavoirGroupe(t, liste, o);
    if (!s && lieu.length) {
      const sv = suiviSavoir(), n = k => { const th = themeEnquete(k), l = choisirEspecesEnquete(k, t, { pool: tous.filter(e => nettePourTheme(th, e)), x: o.x }); return l ? l.filter(e => liste.includes(e)).length : 0; };
      const l = themesSavoir().map(k => ({ k, n: n(k) })).filter(z => z.n >= 2).sort((a, b) => (b.n - a.n) || ((sv.themes[a.k] || 0) - (sv.themes[b.k] || 0)));
      if (l.length) s = etapeSavoirGroupe(t, tous, { x: o.x, evite: { themes: themesSavoir().filter(k => k !== l[0].k), formes: ["ordre"] } });
      if (!s && dernier) s = etapeSavoirGroupe(t, tous, o);
    }
  } catch (err) { s = null; }
  if (!s) return null;
  s.forme = "vie";
  s.q.etiq = s.q.etiq || "Leur vie";   // R442 : plus de points dans l'étiquette
  return s;
}
// Les espèces qu'elle nomme doivent être déjà au carnet quand elle arrive : une espèce nouvelle entre à sa première question
function sfVieManque(s) { return s.E.especes.filter(e => !estIdentifiee(e)).length; }
function entrerVieSortie(S, s) {
  const F = S.sf;
  if (!F) return;
  S.derniereForme = "vie";
  F.dernier = "";
  F.avantNoms = new Set(s.E.especes.map(e => e.nom_courant));
  for (const e of s.E.especes) sfMontrer(S, e, photoEsp(e));
}
// La réponse est vérifiée (appelé par brancherSavoir, 53)
function noterVieSortie(S, s) {
  const F = S.sf, q = s.q, tous = q.type === "ordre" ? q.o.especes.length : s.E.especes.length;
  if (!F || s.notee) return;
  s.notee = true;
  s.juste = q.bons === tous;
  s.gagne = s.juste ? SF_POINTS.vie : q.bons >= tous * VIE_EXACT ? 1 : 0;
  F.score += s.gagne;
  if (s.juste) F.bons.vie++;
  F.appris.push(apprisVie(s));
}
// Ce qu'on vient d'apprendre, en une ligne : « L'hiver. Part : hirondelle rustique ; dort : hérisson d'Europe. »
function apprisVie(s) {
  const q = s.q, E = s.E, petit = e => minusculeTexte(e.nom_courant);
  if (q.type === "ordre") return { e: q.o.bon[0], titre: q.o.nom, texte: `${q.o.sens} : ${q.o.bon.map(e => `${petit(e)} (${q.o.textes.get(e)})`).join(", ")}.` };
  if (q.type === "toutes") return { e: E.especes[0], titre: majuscule(RDV_THEME_NOMS[s.theme] || E.th.court), texte: `${q.o.f.qui} ${majuscule(listeEt(E.especes.filter(e => E.info.get(e).facon === q.o.facon).map(petit)))}.` };
  return { e: E.especes[0], titre: majuscule(RDV_THEME_NOMS[s.theme] || E.th.court), texte: majuscule(E.facons.map(f => `${f.nom.toLowerCase()} : ${listeEt(E.especes.filter(e => E.info.get(e).facon === f.cle).map(petit))}`).join(" ; ")) + "." };
}

// ==================================================================
// 2 · « VOS ANIMAUX DU JOUR » : UN THÈME, UNE SÉANCE SUR TROIS
//   Deux séances ordinaires au moins entre deux séances à thème (suivi.rdv.th = { n : séances depuis la dernière, d : le dernier
//   thème, c : combien de fois chacun }). On compte les séances, pas les dates : revenir après une absence ne saute rien.
//   Les animaux, les niveaux et « connu » ne changent pas. Seules les questions « Ce qu'il fait » prennent le thème, quand la page
//   de l'animal a la donnée ; « À l'œil » et « De mémoire » restent. Deux animaux du jour au moins, sinon le thème n'est pas choisi ;
//   aucun thème possible : une séance ordinaire, et on réessaie à la suivante.
//   « Petits et grands » n'est pas un thème du jour : il compare des chiffres qui se lisent déjà sur la page.
// ==================================================================
const RDV_THEME_TOUS_LES = 3, RDV_THEME_MINIMUM = 2;
const RDV_THEME_NOMS = { hiver: "l'hiver", nuit: "la vie le jour et la nuit", table: "à table", chez: "chez eux", amours: "la saison des amours", fragiles: "qui est menacé en France",
  petits: "les petits et les œufs", ensemble: "vivre seul ou à plusieurs", liens: "qui mange qui" };
function rdvSorteDe(e) { const n = niveauRdv(e); return n >= 2 ? "memoire" : (n === 0) === (rdvOrdre(e) === 0) ? "fait" : "oeil"; }
// Cet animal peut-il avoir une question de ce thème ?
function rdvDansTheme(k, e, passees) {
  const th = themeEnquete(k);
  if (!th) return false;
  if (k === "liens") return !!rdvLiens(e, passees);
  return dansThemeEnq(th, e) && nettePourTheme(th, e) && autresFaconsVie(th, e).length >= 1;
}
function rdvThemesPossibles(l) {
  const faits = l.filter(e => rdvSorteDe(e) === "fait");
  return Object.keys(RDV_THEME_NOMS).map(k => ({ k, n: faits.filter(e => rdvDansTheme(k, e, new Set())).length })).filter(z => z.n >= RDV_THEME_MINIMUM);
}
// Le thème de la prochaine séance ("" : aucun) ; le même tant qu'elle n'est pas lancée (la carte de l'Accueil l'annonce)
function rdvThemeDuJour(l) {
  if (!THEME_RDV || typeof themeEnquete !== "function") return "";
  const m = rdvLu().th || {};
  if ((m.n || 0) < RDV_THEME_TOUS_LES - 1) return "";
  const c = m.c || {}, p = rdvThemesPossibles(l);
  if (!p.length) return "";
  return p.sort((a, b) => ((a.k === m.d) - (b.k === m.d)) || ((c[a.k] || 0) - (c[b.k] || 0)) || ((b.n >= 3) - (a.n >= 3)) || (rdvHasard(a.k) - rdvHasard(b.k)))[0].k;
}
function rdvNoterTheme(k) {
  const r = rdvSuivi(), m = r.th = r.th || {};
  if (!k) { m.n = (m.n || 0) + 1; return; }
  m.n = 0; m.d = k; m.c = m.c || {}; m.c[k] = (m.c[k] || 0) + 1;
}
function ligneThemeRdv(k) { return k && RDV_THEME_NOMS[k] ? `Aujourd'hui : ${RDV_THEME_NOMS[k]}` : ""; }
// « Qui mange qui » : un lien entre cet animal et un autre animal du carnet, et deux animaux qui ne peuvent pas être la réponse
function rdvLiens(e, passees, S) {
  if (typeof donneesQmq !== "function" || !donneesQmq()) return null;
  const carnet = rdvAnimaux().filter(o => o !== e && !motCommunQmq(e, o));
  const l = [];
  for (const forme of ["chasse", "proie"]) {
    const bonnes = carnet.filter(o => forme === "chasse" ? chasseQmq(o, e) : chasseQmq(e, o));
    if (!bonnes.length) continue;
    const ok = o => !motCommunQmq(e, o) && (forme === "chasse" ? !chasseQmq(o, e) && nePeutPasMangerQmq(o, e) : !chasseQmq(e, o) && nePeutPasMangerQmq(e, o));
    const seance = S || { seance: { noms: [...passees], i: passees.size } };
    for (const b of bonnes) l.push({ forme, b, ok, seance });
  }
  // d'abord un lien pas encore trouvé
  const neufs = melanger(l).sort((a, b) => trouveLien(e, a) - trouveLien(e, b));
  for (const z of neufs) {
    const leurres = rdvLeurres(z.seance, z.b, 2, { ok: o => o !== e && z.ok(o), carnetSeul: true });
    if (leurres.length >= 2) return { forme: z.forme, bonne: z.b, leurres };
  }
  return null;
}
function trouveLien(e, z) { return z.forme === "chasse" ? lienTrouveQmq(z.b, e) : lienTrouveQmq(e, z.b); }
// La question à thème d'un animal (null : la question ordinaire)
function rdvQuestionTheme(S, e) {
  const k = S.seance.theme, th = THEME_RDV && k ? themeEnquete(k) : null;
  const passees = new Set(S.seance.noms.slice(0, S.seance.i));
  if (!th) return null;
  if (k === "liens") {
    const z = rdvLiens(e, passees, S);
    return z ? { type: "rdv", sorte: "fait", forme: "lien", theme: k, sens: z.forme, e, bonne: z.bonne, options: melanger([z.bonne, ...z.leurres]) } : null;
  }
  if (!rdvDansTheme(k, e, passees)) return null;
  const I = infoEnquete(k, S.t, e), fac = o => valeurThemeEnq(th, o).facon;
  if (I.qui && Math.random() < 0.5) {
    const leurres = rdvLeurres(S, e, 2, { carnetSeul: true, ok: o => dansThemeEnq(th, o) && nettePourTheme(th, o) && fac(o) !== I.facon && !moitieVraiEnq(th, o, I.facon) });
    if (leurres.length >= 2) return { type: "rdv", sorte: "fait", forme: "viequi", theme: k, e, I, options: melanger([e, ...leurres]) };
  }
  const autres = melanger(autresFaconsVie(th, e)).slice(0, 2);
  // l'ordre du thème (Partir, Dormir, Rester) : la place ne dit rien
  const gardes = new Set([I.facon, ...autres.map(f => f.cle)]);
  return { type: "rdv", sorte: "fait", forme: "vie", theme: k, e, I, options: th.facons.filter(f => gardes.has(f.cle)).map(f => ({ f, bon: f.cle === I.facon })) };
}
function rdvEstTheme(s) { return s.forme === "vie" || s.forme === "viequi" || s.forme === "lien"; }
// La bonne réponse s'écrit sur la page (la case du thème, ou « Ses liens » sur les deux pages)
function rdvEcrireTheme(s) {
  const E = { ecrites: [], sansEcrire: false };
  if (s.forme === "lien") { const [a, b] = s.sens === "chasse" ? [s.bonne, s.e] : [s.e, s.bonne]; s.neuf = noterLienQmq(E, a, b); s.case = `Ses liens : ${s.sens === "chasse" ? `${minusculeTexte(chasseParQmq(s.e))} ${leNom(a)}` : `chasse ${leNom(b)}`}`; return; }
  const th = themeEnquete(s.theme), c = ENQ_CASES[s.theme] || {};
  s.neuf = ecrireEnq(E, s.e, caseChampEnq(th, s.e)) > 0;
  s.case = `${c.nom || th.case_nom} : ${minusculeTexte(s.I.f[c.valeur || "nom"] || s.I.f.nom)}`;
}
function htmlRdvTheme(S, s) {
  const rep = S.choisi !== null, e = s.e;
  let question = "", choix = "", fb = "";
  const photos = `<div class="sf-choix trois">${s.options.map((o, k) => rdvTuile(S, s, o, k)).join("")}</div>`, sujet = `<div class="sf-sujet">${imgMini(photoEsp(e), "")}<b>${echapper(e.nom_courant)}</b></div>`;
  if (s.forme === "lien") {
    const T = themeEnquete("liens").textes, [a, b] = s.sens === "chasse" ? [s.bonne, e] : [e, s.bonne];
    question = `${sujet}<h1 class="so-question">${echapper(gabaritEnq(s.sens === "chasse" ? T.question_chasse : T.question_proie, e))}</h1>`;
    choix = photos;
    if (rep) fb = `<p><b>${s.juste ? "Oui." : `C'était ${echapper(leNom(s.bonne))}.`}</b> ${echapper(LeNom(a))} chasse ${echapper(leNom(b))}.</p>`;
  } else if (s.forme === "viequi") {
    question = `<h1 class="so-question">${echapper(s.I.qui)}</h1>`;
    choix = photos;
    if (rep) fb = `<p><b>${s.juste ? "Oui, c'est" : "C'était"} ${echapper(leNom(e))}.</b> ${echapper(IlElle(e))} ${echapper(s.I.retenir)}.</p>`;
  } else {
    const etat = (o, k) => !rep ? "" : o.bon ? " ok" : k === S.choisi ? " non" : " eteint";
    question = `${sujet}<h1 class="so-question">${echapper(gabaritEnq(themeEnquete(s.theme).question_facon, e))}</h1>`;
    choix = `<div class="eq-trois n${s.options.length}">${s.options.map((o, k) => `<button type="button" class="eq-choix${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${pictoEnq(o.f.cle)}<b>${echapper(o.f.verbe)}</b><small>${echapper(o.f.court)}</small></button>`).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "Oui." : "Non."}</b> ${echapper(IlElle(e))} ${echapper(s.I.retenir)}.</p>`;
  }
  if (rep && s.juste && s.case) fb += `<p class="sv-ecrit${s.neuf ? "" : " deja"}"><span aria-hidden="true">${s.neuf ? "✎" : "✓"}</span> ${s.neuf ? (s.forme === "lien" ? "Écrit sur leurs pages" : "Écrit sur sa page") : s.forme === "lien" ? "Déjà sur leurs pages" : "Déjà sur sa page"} · ${echapper(s.case)}</p>`;
  return { question, choix, fb };
}

// ==================================================================
// 3 · LES CASES « ? » : CE QU'UN FAIT TROUVÉ ÉCRIT
//   FAITS_CASES (faits_questions.js, colonne « case_page » de Données\faits_questions.xlsx, relue fait par fait) : le fait dit la
//   valeur de cette case. Une bonne réponse à un « Lequel… ? » ou à un vrai ou faux (sortie, finale, défi du lieu, animaux du jour)
//   l'écrit, quand l'espèce est au carnet (une espèce nouvelle : sur sa fiche courte, juste après).
// ==================================================================
function caseDuFait(f) { return CASES_FAITS && f && f.case_page ? String(f.case_page) : ""; }
function ecrireCaseFait(s) {
  const c = s && s.f ? caseDuFait(s.f) : "";
  if (!c || !s.juste || s.caseEcrite !== undefined || !estReconnue(s.e)) return;
  s.caseEcrite = ecrireEnq({ ecrites: [], sansEcrire: false }, s.e, c) > 0 ? c : "";
}
function ligneCaseFait(s) {
  if (!s || !s.caseEcrite) return "";
  const q = questionPage(s.e, s.caseEcrite);
  return q ? `<p class="sv-ecrit"><span aria-hidden="true">✎</span> Écrit sur sa page · ${echapper(q.libelle)}</p>` : "";
}

// ==================================================================
// 5 · DÉJÀ RENCONTRÉ DANS UN AUTRE TERRITOIRE : « LE RECONNAISSEZ-VOUS ICI ? »
//   Jamais dans le premier territoire. Les questions pour reconnaître de la sortie (2 ou 3, elles ne changent pas de nombre) vont
//   d'abord à ces animaux : d'abord ceux qu'on n'a pas encore revus ici, un animal « connu » après les autres, puis ceux qui
//   n'ont pas encore été nommés dans la sortie. La photo : une autre que la photo principale quand il y en a une (jamais un jeune,
//   une larve ou une chenille), jamais une photo déjà montrée dans la partie. Les mauvaises réponses : des animaux du carnet, de la
//   même famille, les plus ressemblants d'abord (trois ; deux au moins, sinon la question ordinaire).
// ==================================================================
// Le lieu de la première rencontre : la première note (39) ; une sauvegarde sans note : le premier lieu fini qui a cet animal, dans
//   un autre territoire. { t, lieu } ; lieu vide : on ne sait dire que le territoire ; null : on ne sait pas.
function premiereRencontre(e, ici) {
  const l = typeof notesTerrain !== "undefined" && notesTerrain ? notesTerrain[e.nom_courant] : null;
  if (l && l.length) {
    const z = lieuDeNote(l[0][1]);
    if (z.territoire && TERRITOIRES[z.territoire]) return { t: z.territoire, lieu: z.lieu && chapitreParNom(z.territoire, z.lieu) ? z.lieu : "" };
  }
  for (const t of tousLesTerritoires()) {
    if (t === ici || !territoiresJeu(e).includes(t)) continue;
    const x = expeditionsDe(t).find(x => x.chapitre && x.liste && x.liste.includes(e) && (sortieFinie(x) || expeditionValidee(x)));
    if (x) return { t, lieu: x.chapitre };
  }
  return null;
}
// Le nom court du lieu : « à Paris », « à Chinon » (et pas « à Chinon et la Vienne ») ; « les Gorges du Tarn et de la Jonte » reste entier
function ouRencontre(r) { return r.lieu ? auLieuEnquete(r.lieu).replace(/,.*$/, "").replace(/ et (?!de |du |des |d').*$/, "") : dansTerritoire(r.t); }
function vuIci(e, t) { const l = (typeof notesTerrain !== "undefined" && notesTerrain && notesTerrain[e.nom_courant]) || []; return l.some(n => lieuDeNote(n[1]).territoire === t); }
// Au lancement de la sortie : les animaux de la sortie déjà rencontrés ailleurs
function preparerDejaRencontres(S) {
  if (!DEJA_RENCONTRE || !S.x || S.t === premierTerritoireJoueur()) return [];
  return S.x.liste.filter(e => S.connues.has(e.nom_courant) && jouableEnJeu(e))
    .map(e => ({ e, r: premiereRencontre(e, S.t), ici: vuIci(e, S.t) })).filter(z => z.r && z.r.t !== S.t);
}
function photoDejaRencontre(S, e) {
  const m = S.sf.montrees.get(e.nom_courant), libre = p => !(m && m.has(p.src));
  const l = photosJeu(e).filter(p => p.sujet !== "jeune" && libre(p)), autres = l.filter(p => p.src !== e.photo);
  return (autres.length ? autres.slice().sort((a, b) => (b.sujet === "autre vue") - (a.sujet === "autre vue")) : l)[0] || null;
}
function sfRecoDejaRencontre(S) {
  const F = S.sf, l = (F.deja || []).filter(z => !F.reco.has(z.e.nom_courant) && z.e.nom_courant !== F.dernier && !(F.avantNoms && F.avantNoms.has(z.e.nom_courant)));
  const rang = z => (z.ici ? 4 : 0) + (estConnue(z.e) ? 2 : 0) + (F.passees.includes(z.e.nom_courant) ? 1 : 0);
  for (const z of melanger(l.slice()).sort((a, b) => rang(a) - rang(b))) {
    const e = z.e, p = photoDejaRencontre(S, e);
    if (!p) continue;
    const i = indiceDe(e), sosie = i && i.sosie ? especeParNom(i.sosie) : null;
    const carnet = ESPECES.filter(o => o !== e && o.onglet === e.onglet && jouableEnJeu(o) && estIdentifiee(o) && estReconnue(o));
    const leurres = [...(sosie && carnet.includes(sosie) ? [sosie] : []), ...parRessemblance(e, carnet.filter(o => o !== sosie))].slice(0, 3);
    if (leurres.length < 2) continue;
    return { type: "question", forme: "photo", e, photo: p.src, sujetPhoto: p.sujet, options: melanger([e, ...leurres]), deja: z.r };
  }
  return null;
}
function ligneDejaRencontre(s) { return `<p class="dr-deja">Vous l'avez déjà rencontré <b>${echapper(ouRencontre(s.deja))}</b>.</p>`; }
function ligneDeuxTerritoires(S, s) {
  const f = etiquetteForme(s.sujetPhoto);
  return `<span class="so-fb-autre dr-deux">${echapper(IlElle(s.e))} vit ${echapper(dansTerritoire(S.t))} comme ${echapper(dansTerritoire(s.deja.t))}.${f ? ` Sur cette photo : ${echapper(minusculeTexte(f))}.` : ""}</span>`;
}
// Commandes de test (console, F12)
function rdvAvecTheme(k) { const r = rdvSuivi(); r.th = r.th || {}; r.th.n = RDV_THEME_TOUS_LES - 1; if (k) { r.th.c = {}; for (const z of Object.keys(RDV_THEME_NOMS)) r.th.c[z] = z === k ? 0 : 9; r.th.d = ""; } return rdvThemeDuJour(rdvDuJour()); }
