// ==================================================================
// 53 · LA VIE DES ESPÈCES SUR LE TERRAIN, ET CE QUI ENTRE AU CARNET (R422, 13/12/2026)
// ==================================================================
// Enchaînements, étape 2 (choix d'Aubin du 13/12, 16 h 16, « 6A », et sa remarque : « il faut davantage développer l'ajout au
//   carnet nouvelles connaissances et nouvelle espèce »). Mesure : Claude\Reference\mesure_savoir_terrain.md (ça tient dans les 110 lieux).
// 6A : on REMPLACE des questions, on n'en ajoute pas (une sortie, une finale, une halte ne s'allongent pas) :
//   • la finale : un ou deux liens (montré puis demandé : deux écrans) deviennent une question à la façon des enquêtes, sur les espèces
//     du lieu (un tri « Que font-elles en hiver ? », « Rangez-les dans l'ordre », « Touchez toutes celles qui… ») : un écran ;
//   • le site remarquable : la dernière question propre à la halte devient une de ces questions ;
//   • la sortie : pour une espèce DÉJÀ au carnet (jamais une nouvelle), la question directe de reconnaissance devient une question
//     sur sa vie (« Que fait le hérisson en hiver ? ») : d'abord une chose déjà écrite sur sa page (un rappel), sinon une chose
//     nouvelle, annoncée comme telle. Deux au plus par sortie. Une erreur est expliquée, ne revient pas et ne retire rien.
//   Chaque bonne réponse s'écrit sur la page de l'espèce, comme dans une enquête (46 : enqueteRepondre, ecrireEnq).
// La remarque d'Aubin : une espèce rencontrée pour la première fois dit « Nouvelle page dans votre carnet » ; une chose comprise
//   dit « ✎ Écrit sur sa page · … » ; à la fin d'une partie, « Dans votre carnet » en tête des gains (les nouvelles pages, les
//   choses nouvelles ; un toucher ouvre le Carnet) ; dans le Carnet, « Nouveau » sur les pages et les familles qui ont changé.
// Retour en arrière : SAVOIR_TERRAIN = false (plus aucune question remplacée ; le reste de la remarque d'Aubin reste).
let SAVOIR_TERRAIN = true;
const SAVOIR_VIE_PAR_SORTIE = 2;           // une sortie : deux questions sur la vie au plus
const SAVOIR_FINALE_LIENS_DEUX = 6;        // une finale de 6 liens ou plus : deux liens remplacés ; moins : un seul
const SAVOIR_ECART = 4;                    // deux questions de savoir d'une finale : 4 écrans au moins entre elles
const SAVOIR_CHAMPS_ORDRE = ["taille_max_cm", "longevite_max_annees", "poids_max_kg"];

// ---- Ce qui entre au carnet pendant une partie (en mémoire : l'écran de fin le montre) ----
let journalCarnet = { nouvelles: [], choses: [] };
function debutJournalCarnet() { journalCarnet = { nouvelles: [], choses: [] }; }
function noterNouvellePage(e) { if (e && !journalCarnet.nouvelles.includes(e.nom_courant)) journalCarnet.nouvelles.push(e.nom_courant); }
// Une case écrite sur une page (40 : noterDepuisJeu) : comptée pour la fin de partie, et la page porte « Nouveau » dans le Carnet
//   jusqu'à ce qu'on l'ouvre (06 : suivi.nouveaux, vueNouvelle)
function noterChoseCarnet(e, champ) {
  if (!e) return;
  journalCarnet.choses.push({ nom: e.nom_courant, champ });
  if (typeof MARQUE_NOUVEAU !== "undefined" && MARQUE_NOUVEAU && typeof suivi === "object" && suivi) {
    suivi.nouveaux = Array.isArray(suivi.nouveaux) ? suivi.nouveaux : [];
    if (!suivi.nouveaux.includes(e.nom_courant)) suivi.nouveaux.push(e.nom_courant);
  }
}
// « Dans votre carnet » : en tête des gains d'une fin de partie ; rien s'il n'est rien entré
function htmlDansCarnet() {
  const l = journalCarnet.nouvelles.map(especeParNom).filter(Boolean), n = journalCarnet.choses.length;
  if (!l.length && !n) return "";
  const photos = l.slice(0, 6).map(e => `<span class="so-rond petit">${imgMini(photoEsp(e), "")}</span>`).join("");
  const morceaux = [l.length ? `<b>${l.length === 1 ? "Une nouvelle page" : `${nombre(l.length)} nouvelles pages`}</b>` : "",
    n ? (l.length ? "" : "<b>") + (n === 1 ? "Une chose nouvelle" : `${nombre(n)} choses nouvelles`) + (l.length ? "" : "</b>") : ""].filter(Boolean).join(" · ");
  return `<button type="button" class="sv-carnet" data-sv-carnet><small class="sv-carnet-titre">Dans votre carnet</small>`
    + `${photos ? `<span class="sv-carnet-photos">${photos}</span>` : ""}<span class="sv-carnet-ligne">${morceaux}<span class="sv-carnet-voir">Voir <span aria-hidden="true">›</span></span></span></button>`;
}
// Un toucher sur « Dans votre carnet » ouvre le Carnet (la partie est finie : on la quitte comme « Retour »)
document.addEventListener("click", ev => {
  const b = ev.target && ev.target.closest ? ev.target.closest("[data-sv-carnet]") : null;
  if (!b) return;
  if (typeof arreterCri === "function") arreterCri();
  // R424 (choix 5B d'Aubin du 13/12 ; revient sur la décision 8 de R422) : le Carnet ouvert d'ici garde un « ← Retour au lieu »
  //   en haut (40 : dessinerCarnet), jusqu'à ce qu'on change d'onglet (07 : montrer)
  const S5 = typeof sortie !== "undefined" ? sortie : null, F5 = typeof finale !== "undefined" ? finale : null, P5 = S5 || F5;
  let r5 = null;
  if (P5 && !(typeof enquete !== "undefined" && enquete)) {
    const lieu = P5.t && P5.nom && typeof chapitreParNom === "function" ? chapitreParNom(P5.t, P5.nom) : null;
    if (P5.depuisAccueil || (S5 && S5.genre === "retour")) r5 = { accueil: true, texte: "Retour à l'Accueil" };
    else if (S5 && S5.genre === "site") r5 = { site: true, t: S5.t, texte: "Retour au site" };
    else if (lieu && estLieu(lieu)) r5 = { t: P5.t, nom: P5.nom, texte: "Retour au lieu" };
    else r5 = { accueil: true, texte: "Retour à l'Accueil" };
  }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof finale !== "undefined") finale = null;
  if (typeof enquete !== "undefined") enquete = null;
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 900);
  retourCarnet = r5;
  montrer("carnet"); window.scrollTo(0, 0);
});
let retourCarnet = null;   // R424 (5B) : { texte, t, nom } | { site, t } | { accueil } tant que le Carnet a été ouvert par « Voir › »
function htmlRetourCarnet() { return retourCarnet ? `<button type="button" class="cn5-retour" id="cn5-retour"><span aria-hidden="true">←</span> ${echapper(retourCarnet.texte)}</button>` : ""; }
function brancherRetourCarnet() {
  const b = document.getElementById("cn5-retour");
  if (!b) return;
  b.onclick = () => {
    const r = retourCarnet; retourCarnet = null;
    if (!r || r.accueil) { montrer("maison"); window.scrollTo(0, 0); }
    else if (r.site) ouvrirSite(r.t);
    else ouvrirLieu(r.t, r.nom);
  };
}
// « Nouvelle page dans votre carnet » : sous le nom d'une espèce qui entre au carnet à l'instant (la rencontre, 45)
function lignePageNouvelle(e) {
  return `<p class="sv-page"><span class="sv-page-photo">${imgMini(photoEsp(e), "")}</span><span>Nouvelle page dans votre carnet</span></p>`;
}

// ---- Les questions de savoir ----
function themesSavoir() { return typeof ENQUETES_THEMES === "undefined" ? [] : Object.keys(ENQUETES_THEMES).filter(k => themeEnquete(k)); }
function suiviSavoir() {
  suivi.savoir = suivi.savoir || {};
  const sv = suivi.savoir; sv.themes = sv.themes || {}; sv.formes = sv.formes || {};
  return sv;
}
// Le cadre d'enquête d'une question (46 le lit : th, info, façons, ce qui est écrit)
function contexteSavoir(theme, t, especes, essai) {
  const th = theme ? themeEnquete(theme) : null;
  const E = { theme, th, t, especes, sansEcrire: !!essai, savoir: true, info: new Map(), etat: new Map(), rates: new Set(), apres: new Set(),
    retours: [], ecrites: [], choisi: null, grandeurs: false };
  if (th) for (const e of especes) E.info.set(e, infoEnquete(theme, t, e));
  const presentes = new Set(th ? especes.map(e => E.info.get(e).facon) : []);
  E.facons = th ? th.facons.filter(f => presentes.has(f.cle)) : [];
  E.faconsQ = th && th.facons.length <= ENQ_FACONS_MAX ? th.facons : E.facons;
  // R436 : une réponse absente du groupe et à moitié vraie pour une de ses espèces ne s'affiche pas
  if (th && especes.length > 1) E.faconsQ = E.faconsQ.filter(f => presentes.has(f.cle) || !especes.some(e => moitieVraiEnq(th, e, f.cle)));
  return E;
}
// Rangés pour varier : pas le dernier pris (s'il y en a un autre), puis le moins pris, au hasard à égalité
function rangerSavoir(liste, compte, dernier, evites) {
  return melanger(liste.filter(k => !(evites || []).includes(k))).sort((a, b) => ((a === dernier) - (b === dernier)) || ((compte[a] || 0) - (compte[b] || 0)));
}
// Une question sur un groupe d'espèces (finale, site) : la forme et le thème qui ont le moins servi.
//   o.x : une « sortie » dont les espèces passent d'abord (la halte) ; o.evite : { themes, formes } déjà pris dans cette partie
function etapeSavoirGroupe(t, pool, o = {}) {
  if (!pool || pool.length < ENQ_MINIMUM) return null;
  const sv = suiviSavoir(), ev = o.evite || { themes: [], formes: [] };
  const formes = rangerSavoir(["tri", "toutes", "ordre"], sv.formes, sv.derniereForme, ev.formes);
  const themes = rangerSavoir(themesSavoir(), sv.themes, sv.dernierTheme, ev.themes);
  for (const f of formes) {
    if (f === "ordre") {
      const avecPhoto = pool.filter(e => estRenseigne(e.photo) && jouableEnJeu(e) && !(typeof nomDitTaille === "function" && nomDitTaille(e)));   // R436 : ni « Grand… » ni « Petit… » (59)
      // R424 (reste du test R423 : « Rangez-les » portait sur la taille 8 fois sur 9) : le chiffre qui a le moins servi d'abord
      //   (40 espèces au plus, tirées au hasard : la recherche essaie tous les groupes de quatre, et un site a jusqu'à 200 espèces)
      const z = ordrePossibleEnq(melanger(avecPhoto).slice(0, 40), rangerSavoir(SAVOIR_CHAMPS_ORDRE, sv.champsOrdre || {}, sv.dernierChampOrdre));
      if (!z) continue;
      const E = contexteSavoir("", t, z.especes, o.essai);
      return etapeSavoir(E, { type: "ordre", forme: "ordre", o: z, choix: [], verifie: false, etiq: "Ses chiffres" }, "", "ordre");
    }
    for (const th of themes) {
      const fiche = themeEnquete(th), net = typeof nettePourTheme === "function" ? pool.filter(e => nettePourTheme(fiche, e)) : pool;   // R436 (59)
      const especes = choisirEspecesEnquete(th, t, { pool: net, x: o.x });
      if (!especes) continue;
      const E = contexteSavoir(th, t, especes, o.essai), etiq = "Leur vie";
      if (f === "toutes") { const z = toutesPossibleEnq(E); if (!z) continue; return etapeSavoir(E, { type: "toutes", forme: "toutes", o: z, choix: {}, verifie: false, etiq }, th, f); }
      return etapeSavoir(E, { type: "tri", forme: "tri", choix: {}, verifie: false, etiq }, th, f);
    }
  }
  return null;
}
function etapeSavoir(E, q, theme, forme) { return { type: "savoir", groupe: true, E, q, theme, formeSavoir: forme }; }
// Noter ce qui a été posé (pour varier d'une partie à l'autre)
function noterSavoirPose(s) {
  if (!s || s.pose || (s.E && s.E.sansEcrire)) return;
  s.pose = true;
  const sv = suiviSavoir();
  if (s.theme) { sv.themes[s.theme] = (sv.themes[s.theme] || 0) + 1; sv.dernierTheme = s.theme; }
  if (s.formeSavoir) { sv.formes[s.formeSavoir] = (sv.formes[s.formeSavoir] || 0) + 1; sv.derniereForme = s.formeSavoir; }
  if (s.q && s.q.type === "ordre" && s.q.o && s.q.o.champ) { sv.champsOrdre = sv.champsOrdre || {}; sv.champsOrdre[s.q.o.champ] = (sv.champsOrdre[s.q.o.champ] || 0) + 1; sv.dernierChampOrdre = s.q.o.champ; }   // R424
  if (s.formeSavoir === "vie" && s.e) { sv.dernier = sv.dernier || {}; sv.dernier[s.e.nom_courant] = s.rappel ? "r" : "n"; }   // R424 (1A) : ce qui a été posé en dernier pour cette espèce
}

// La finale (45, lancerFinaleSortie) : un lien sur deux écrans devient une question sur un écran (deux si la finale a 6 liens ou plus)
function savoirsFinale(t, nom, liens, especes, essai) {
  if (!SAVOIR_TERRAIN || !liens.length) return { liens, etapes: [] };
  const k = liens.length >= SAVOIR_FINALE_LIENS_DEUX ? 2 : 1, etapes = [], evite = { themes: [], formes: [] };
  for (let i = 0; i < k; i++) {
    const s = etapeSavoirGroupe(t, especes, { essai, evite });
    if (!s) break;
    etapes.push(s); evite.themes.push(s.theme); evite.formes.push(s.formeSavoir);
  }
  if (!etapes.length || liens.length - etapes.length < 1) return { liens, etapes: [] };
  // R423 : on retire les derniers, mais d'abord des liens déjà trouvés : une finale rejouée garde ceux qui restent à découvrir
  //   (première finale : rien n'est trouvé, ce sont les derniers qui partent, comme en R422)
  const garde = liens.slice(); let aRetirer = etapes.length;
  if (typeof lienTrouve === "function") for (let i = garde.length - 1; i >= 0 && aRetirer > 0; i--) if (garde[i].l && lienTrouve(garde[i].l)) { garde.splice(i, 1); aRetirer--; }
  while (aRetirer-- > 0) garde.pop();
  return { liens: garde, etapes };
}
// … et quand la poser : jamais avant le 3e écran, ni deux de suite, SAVOIR_ECART écrans au moins entre deux
function savoirFinaleMaintenant(S, fin) {
  if (!S.savoirs || !S.savoirs.length) return null;
  if (!fin && (S.n < (S.prochainSavoir || 3) || S.dernierType === "savoir")) return null;
  S.prochainSavoir = S.n + SAVOIR_ECART;
  return S.savoirs.shift();
}
// Le site (51, lancerHalteSortie) : la dernière question propre à la halte devient une question de savoir (sinon la dernière espèce)
function savoirSite(t, etapes, especesHalte, essai) {
  if (!SAVOIR_TERRAIN) return etapes;
  const pool = especesDuSite(t).filter(e => estIdentifiee(e) && jouableEnJeu(e));
  const s = etapeSavoirGroupe(t, pool, { x: { liste: especesHalte }, essai });
  if (!s) return etapes;
  let k = -1;
  for (let i = etapes.length - 1; i >= 0; i--) if (etapes[i].type === "special") { k = i; break; }
  if (k < 0 && etapes.length >= 2) k = etapes.length - 1;
  if (k < 0) return etapes;
  const l = etapes.slice(); l[k] = { type: "savoir", s };
  return l;
}
// La sortie (45, prochaineSortie) : une espèce déjà au carnet ; rend l'étape, ou null (on garde la question directe)
// R424 (choix d'Aubin du 13/12 : « 1A » et « 2B ») :
//   • 1A, alterner : pour une même espèce, un rappel, puis une chose nouvelle la fois suivante, et ainsi de suite. Page sans rien
//     d'écrit : une chose nouvelle ; page où tout est écrit : des rappels ; entre les deux : l'inverse de la dernière fois
//     (suivi.savoir.dernier[espèce] = "r" ou "n" ; la première fois, un rappel). Avant : dès qu'une chose était écrite, la
//     question ne faisait plus que des rappels, le « du nouveau » ne revenait jamais.
//   • 2B, d'autres espèces et d'autres places à chaque fois : les deux espèces qui auront une question de vie sont tirées au
//     lancement de la sortie (jamais deux qui se suivent), au lieu de la première et de la troisième à chaque reprise.
function themesVie(e) { return themesSavoir().map(k => ({ k, th: themeEnquete(k) })).filter(z => z.th && dansThemeEnq(z.th, e) && autresFaconsVie(z.th, e).length); }
function choisirVieSortie(S) {
  if (!SAVOIR_TERRAIN || !S || S.essai) return new Set();
  const l = S.aPresenter.map((e, i) => ({ e, i })).filter(z => S.connues.has(z.e.nom_courant) && themesVie(z.e).length);
  let mieux = [];
  for (let essai = 0; essai < 6 && mieux.length < SAVOIR_VIE_PAR_SORTIE; essai++) {
    const pris = [];
    for (const z of melanger(l.slice())) { if (pris.length >= SAVOIR_VIE_PAR_SORTIE) break; if (pris.every(p => Math.abs(p.i - z.i) > 1)) pris.push(z); }
    if (pris.length > mieux.length) mieux = pris;
  }
  return new Set(mieux.map(z => z.e.nom_courant));
}
function vieSortie(S, e) {
  if (!SAVOIR_TERRAIN || !S || S.genre !== "sortie" || S.essai || !e) return null;
  if ((S.vieFaites || 0) >= SAVOIR_VIE_PAR_SORTIE || (S.etape && (S.etape.savoir || S.etape.type === "savoir"))) return null;
  if (S.viePour && !S.viePour.has(e.nom_courant)) return null;   // 2B : pas cette espèce, cette fois
  const possibles = themesVie(e);
  if (!possibles.length) return null;
  const ecrits = possibles.filter(z => caseEcriteEnq(e, caseChampEnq(z.th, e))), neufs = possibles.filter(z => !ecrits.includes(z));
  const sv = suiviSavoir();
  const rappel = !neufs.length ? true : !ecrits.length ? false : (sv.dernier || {})[e.nom_courant] !== "r";   // 1A
  const liste = rappel ? ecrits : neufs;
  const z = liste.slice().sort((a, b) => ((a.k === sv.dernierTheme) - (b.k === sv.dernierTheme)) || ((sv.themes[a.k] || 0) - (sv.themes[b.k] || 0)) || (Math.random() - .5))[0];
  const bonne = valeurThemeEnq(z.th, e).facon;
  const E = contexteSavoir(z.k, S.t, [e], S.essai);
  const options = melanger([{ v: bonne, bon: true }, ...melanger(autresFaconsVie(z.th, e)).slice(0, 2).map(f => ({ v: f.cle, bon: false }))]);
  const q = { type: "question", forme: "quefait", e, pourFinir: true, options, etiq: rappel ? "Déjà dans votre carnet · un rappel" : "Déjà dans votre carnet · du nouveau" };
  S.vieFaites = (S.vieFaites || 0) + 1;
  // (les boucles de test répondent par s.options.indexOf(s.e) : la bonne réponse est rangée comme l'espèce elle-même)
  return { type: "question", savoir: true, forme: "vie", e, E, q, theme: z.k, formeSavoir: "vie", rappel, options: options.map(o => o.bon ? e : null),
    annonce: rappel ? "" : "Pas encore sur sa page : la bonne réponse s'y écrira." };
}
function autresFaconsVie(th, e) {
  // R424 (reste du test R423) : une espèce active « de jour comme de nuit » n'a pas de mauvaise réponse nette (« Le jour » et
  //   « La nuit » sont à moitié vraies) : on ne lui pose pas cette question sur le terrain
  if (th.champ === "activite" && e.activite === "De jour comme de nuit") return [];
  const v = valeurThemeEnq(th, e);
  return v ? th.facons.filter(f => f.cle !== v.facon && !moitieVraiEnq(th, e, f.cle)) : [];
}

// ---- Le dessin et les réponses (dans le moteur de la sortie, 45 : dessinerSortie, repondreSortie) ----
function savoirRepondu(s) { return s.q.type === "question" ? s.E.choisi !== null : !!s.q.verifie; }
function htmlSavoir(S, s) {
  const E = s.E, q = s.q;
  let h = q.type === "tri" ? htmlTriEnquete(E, q) : q.type === "ordre" ? htmlOrdreEnquete(E, q) : q.type === "toutes" ? htmlToutesEnquete(E, q) : htmlQuestionEnquete(E, q);
  h = h.replace(/<span class="eq-case">[\s\S]*?<\/span><\/span>/, "");   // la case de l'enquête devient la ligne « ✎ Écrit sur sa page »
  const ligne = ligneEcritSavoir(s);
  if (ligne) h = h.replace(/(<div class="so-fb [^"]*">[\s\S]*?)(<\/div><\/div><\/div>)$/, `$1${ligne}$2`);
  if (s.annonce && !savoirRepondu(s)) h = h.replace("</h1>", `</h1><p class="sv-annonce">${echapper(s.annonce)}</p>`);
  return h;
}
function nomCaseSavoir(s) {
  const q = s.q;
  if (q.type === "ordre") return `Ses chiffres · ${q.o.nom}`;
  if (q.type === "question") return `${caseCourteEnq(s.E)} : ${minusculeTexte(valeurCourteEnq(s.E, q.e))}`;
  return caseCourteEnq(s.E);
}
function ligneEcritSavoir(s) {
  if (!savoirRepondu(s)) return "";
  const q = s.q, n = s.E.ecrites.length, bons = q.type === "question" ? (q.juste ? 1 : 0) : q.bons || 0;
  if (!bons) return "";
  const qui = q.type === "question" ? "sa page" : n === 1 ? "sa page" : `${nombre(n)} pages`;
  return n ? `<p class="sv-ecrit"><span aria-hidden="true">✎</span> Écrit sur ${qui} · ${echapper(nomCaseSavoir(s))}</p>`
    : `<p class="sv-ecrit deja"><span aria-hidden="true">✓</span> Déjà sur ${q.type === "question" ? "sa page" : "leurs pages"} · ${echapper(nomCaseSavoir(s))}</p>`;
}
function piedSavoir(S, s) {
  const q = s.q, btn = (texte, id, off) => `<button type="button" class="so-btn" id="${id}"${off ? " disabled" : ""}>${texte} <span aria-hidden="true">▶</span></button>`;
  if (savoirRepondu(s)) return btn("Continuer", "so-suite", false);
  if (q.type === "question") return `<p class="so-aide">Touchez votre réponse</p>`;
  const vide = q.type === "tri" ? s.E.especes.some(e => !q.choix[e.nom_courant]) : q.type === "ordre" ? q.choix.length < q.o.especes.length : !Object.values(q.choix).some(Boolean);
  return btn("Vérifier", "sv-verifier", vide && !(typeof VERIFIER_TOUJOURS !== "undefined" && VERIFIER_TOUJOURS));   // R478 (70.06) : toujours actif, une ligne vide compte comme une erreur (46)
}
function brancherSavoir(S, s) {
  const zone = document.getElementById("vue-sortie"), q = s.q;
  if (!zone) return;
  noterSavoirPose(s);
  const redessiner = () => { const y = window.scrollY; dessinerSortie(); window.scrollTo(0, y); };
  zone.querySelectorAll("[data-tri]").forEach(b => b.onclick = () => { q.choix[b.dataset.tri] = b.dataset.f; redessiner(); });
  zone.querySelectorAll("[data-ordre]").forEach(b => b.onclick = () => { const n = b.dataset.ordre, k = q.choix.indexOf(n); if (k >= 0) q.choix.splice(k, 1); else q.choix.push(n); redessiner(); });
  zone.querySelectorAll("[data-toutes]").forEach(b => b.onclick = () => { const n = b.dataset.toutes; q.choix[n] = !q.choix[n]; redessiner(); });
  const v = document.getElementById("sv-verifier");
  if (v) v.onclick = () => {
    enqueteRepondre(s.E, q);
    if (!q.verifie) return;
    S.choisi = 0;
    if (S.sf && typeof noterVieSortie === "function") noterVieSortie(S, s);   // R436 : les points de la sortie (59)
    const tous = q.type === "ordre" ? q.o.especes.length : s.E.especes.length;
    if (typeof jouerSon === "function") { try { jouerSon(q.bons === tous ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
    if (q.bons === tous && !s.E.sansEcrire && typeof compterProg === "function") compterProg("vie");   // R424 : le badge « Leur vie » (une question sans faute)
    if (!s.E.sansEcrire) sauvegarder();
    dessinerSortie();
  };
}
// La réponse à une question sur la vie (un toucher : 45, repondreSortie)
function repondreSavoir(S, s, i) {
  enqueteRepondre(s.E, s.q, i);
  s.juste = !!s.q.juste;
  if (s.juste && !s.E.sansEcrire && typeof compterProg === "function") compterProg("vie");   // R424 : le badge « Leur vie » (rappels compris)
  if (typeof jouerSon === "function") { try { jouerSon(s.juste ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
  if (!s.E.sansEcrire) sauvegarder();
  dessinerSortie();
}
// Commande de test (console, tests) : répond juste à la question de savoir en cours, par de vrais touchers, puis « Continuer »
function savoirJuste() {
  const S = sortie, s = S && S.etape;
  if (!s || !(s.type === "savoir" || s.savoir)) return false;
  const zone = document.getElementById("vue-sortie"), q = s.q, E = s.E;
  if (!savoirRepondu(s)) {
    if (q.type === "question") zone.querySelector(`[data-i="${q.options.findIndex(o => o.bon)}"]`).click();
    else if (q.type === "tri") for (const e of E.especes) { const b = [...document.querySelectorAll("#vue-sortie [data-tri]")].find(x => x.dataset.tri === e.nom_courant && x.dataset.f === E.info.get(e).facon); if (b) b.click(); }
    else if (q.type === "ordre") for (const e of q.o.bon) { const b = [...document.querySelectorAll("#vue-sortie [data-ordre]")].find(x => x.dataset.ordre === e.nom_courant); if (b) b.click(); }
    else for (const e of E.especes) if (E.info.get(e).facon === q.o.facon) { const b = [...document.querySelectorAll("#vue-sortie [data-toutes]")].find(x => x.dataset.toutes === e.nom_courant); if (b) b.click(); }
    const v = document.getElementById("sv-verifier"); if (v) v.click();
  }
  const suite = document.getElementById("so-suite"); if (suite) suite.click();
  return true;
}
