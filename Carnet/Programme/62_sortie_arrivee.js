// ==================================================================
// 62. LA SORTIE : L'ARRIVÉE, LA DÉCOUVERTE, LA HALTE (étapes R459 à R461, 18/12/2026 ; retours du 17/12 au soir, session 2 ;
//   choix d'Aubin du 18/12 : « 1A », « Découverte · série 1 : d + a », « 7B »)
//   • R459 (I, 1A) : à chaque sortie, avant la première question, un écran d'arrivée : la grande photo de la sortie, son titre,
//     le lieu, sa présentation, les espèces à rencontrer en petits ronds (la photo de celles déjà au carnet, la silhouette grise
//     des nouvelles), et un seul bouton plein « Commencer ». La ligne de présentation en haut de la première question (R448)
//     disparaît ; celle sous le titre dans « Le chemin du lieu » reste.
//   • R460 (J, d + a) : critère « une espèce jamais vue donne envie de la découvrir, on n'a jamais l'impression d'avoir tort, et
//     celui qui la connaît peut le montrer ». La première question sur une espèce jamais vue prend l'une de deux formes, à tour
//     de rôle (d, puis a, puis d…) :
//       d · « Vous la connaissez ? » : sa photo en grand (on la touche pour l'agrandir), deux grands boutons. « Oui, je crois » :
//           trois noms (elle et deux de la même famille, de la sortie d'abord) ; le bon : « Bien vu ! » ; un autre : « Presque :
//           c'est le … », sans rouge ni croix. « Pas encore » : sa fiche courte tout de suite.
//       a · le pari : « Nouvelle espèce · À votre avis ? », une question tirée de ses faits (une « Lequel… ? », sinon les deux
//           premiers indices de son « Qui suis-je ? »), trois photos sans nom ; un toucher ouvre la photo en grand, et l'on
//           choisit avec « Je parie sur celle-ci ». Après : le pari entouré de pointillés, la bonne photo cerclée d'ocre,
//           « C'était le … » avec une ligne sur elle ; « Bien vu ! » en plus si le pari était bon.
//     Ni l'une ni l'autre ne compte dans le score (le total baisse d'autant) ; jamais de rouge, de croix ni de son de mauvaise
//     réponse. Les questions suivantes sur la même espèce restent celles d'avant. Une forme rare (« Et si… ? », la scène,
//     l'intrus) ou « Leur vie » sur une espèce nouvelle garde sa forme. L'étiquette R442 « Nouvelle espèce · devinez avant de
//     la découvrir » et « Pas cette fois » sont retirées.
//   • R461 (K, 7B, à l'essai) : après la 5e question de la sortie, une halte sans question : la photo du lieu en grand, une
//     phrase sur ce qu'on observerait là à cette saison (une par grand milieu et par saison, sans nom d'espèce), un seul bouton
//     « Reprendre la marche ». Aucun son d'ambiance n'existe encore : rien ne se joue. Jamais dans la finale, le défi ou le site.
//   Les trois ne jouent que dans la sortie « faits étonnants » (les 110 lieux) ; l'ancienne sortie d'apprentissage ne change pas.
//   Retour en arrière : ECRAN_ARRIVEE, DECOUVERTE_DA ou HALTE_CALME = false (chacun seul).
// ==================================================================
const DC_TEXTE_PARI = "Je parie sur celle-ci";

// Envelopper une fonction du programme (comme 56) : allumé, f(ancienne, ...arguments) ; éteint, l'ancienne telle quelle
function envelopper62(nom, allume, f) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { return allume() ? f.call(this, ancienne, ...a) : ancienne.apply(this, a); };
}

// ---- L'écran suivant : l'arrivée d'abord, la halte après la 5e question ----
function arriveeVoulue(S) { return !!S && S.genre === "sortie" && !!S.x && !!S.sf && !S.arriveeVue && S.n === 0 && !S.fin; }
function halteVoulue(S) {
  return false;
}
envelopper62("sortieSuivante", () => true, function (ancienne) {
  const S = sortie;
  if (S && (arriveeVoulue(S) || halteVoulue(S))) {
    arreterCri();
    const arrivee = arriveeVoulue(S);
    if (arrivee) S.arriveeVue = true; else S.halteFaite = true;
    S.etape = { type: arrivee ? "arrivee" : "halte" }; S.choisi = arrivee ? null : "halte";   // (la halte : la jauge reste où elle est)
    dessinerSortie();
    window.scrollTo(0, 0);
    return;
  }
  return ancienne.apply(this);
});
envelopper62("dessinerSortie", () => true, function (ancienne) {
  const S = sortie, s = S && S.etape;
  if (S && !S.fin && s && (s.type === "arrivee" || s.type === "halte")) { dessinerEcranCalme(S, s); return; }
  return ancienne.apply(this);
});
// R459 : plus de ligne de présentation en haut de la première question (elle est sur l'écran d'arrivée)
function lignePresentation() { return ""; }

// ---- R459 (I) : l'écran d'arrivée ----
function htmlArrivee(S) {
  const x = S.x, liste = x.liste.filter(jouableEnJeu);
  const photo = typeof photoArrivee === "function" ? photoArrivee(x) : (estRenseigne(x.photo) ? x.photo : photoEsp(vedetteDe(x)));   // R501 : le paysage du milieu (75)
  const neuves = liste.filter(e => !estIdentifiee(e)).length;
  const rond = e => estIdentifiee(e)
    ? `<span class="ar-esp vu" title="${echapper(e.nom_courant)}">${imgMini(photoEsp(e), "")}</span>`
    : `<span class="ar-esp neuf" aria-hidden="true">${silhouetteConnue(e) ? `<img src="${fichierSilhouette(e)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`;
  const compte = `${liste.length} espèce${liste.length > 1 ? "s" : ""} à rencontrer${neuves ? ` · ${neuves === liste.length ? (neuves > 1 ? "toutes nouvelles" : "nouvelle") : `${neuves} nouvelle${neuves > 1 ? "s" : ""}`} pour vous` : ""}`;
  return `<div class="so-carte ar-carte">
      <div class="so-photo so-photo-ajustee ar-photo" data-ajuste="120|300">${imgEntiere(photo, "")}</div>
      <div class="so-corps">
        <small class="so-etiq">${echapper(x.chapitre)} · ${echapper(x.territoire)}</small>
        <h1 class="so-nom">${echapper(x.titre)}</h1>
        ${x.presentation ? `<p class="ar-presente">${echapper(x.presentation)}</p>` : ""}
        <div class="ar-especes" aria-hidden="true">${liste.map(rond).join("")}</div>
        <p class="ar-compte">${compte}</p>
      </div></div>`;
}

// ---- R461 (K) : la halte ----
const HALTE_MILIEUX = {
  "Lacs": "eau", "Mares et étangs": "eau", "Rivières et torrents": "eau", "Marais": "eau",
  "Campagne, haies et jardins": "campagne", "Forêt": "foret",
  "Landes et coteaux secs": "sec", "Garrigue et maquis": "sec",
  "Falaises et rochers": "montagne", "Alpages et pelouses d'altitude": "montagne",
  "Mer et océan": "mer", "Estuaires et lagunes": "mer", "Dunes et plages": "mer"
};
const HALTE_PHRASES = {
  eau: { "printemps": "Au printemps, l'eau s'anime : les chants montent des roseaux, et les premières libellules sèchent leurs ailes au soleil.",
    "été": "En été, au bord de l'eau, les libellules patrouillent ; le soir venu, les grenouilles prennent le relais.",
    "automne": "En automne, les oiseaux de passage font halte sur l'eau, et la brume tarde à quitter les rives.",
    "hiver": "En hiver, l'eau rassemble ceux qui restent : des oiseaux venus du nord se reposent loin des rives." },
  campagne: { "printemps": "Au printemps, les haies fleurissent et chaque buisson a son chanteur, dès le lever du jour.",
    "été": "En été, les prés bourdonnent d'insectes, et les hirondelles rasent les herbes hautes.",
    "automne": "En automne, les haies se couvrent de baies : les oiseaux s'y attardent avant le froid.",
    "hiver": "En hiver, les champs nus laissent voir les traces dans la terre et les oiseaux qui cherchent leur nourriture en groupe." },
  foret: { "printemps": "Au printemps, sous les jeunes feuilles, la forêt résonne de chants et de tambourinages.",
    "été": "En été, la forêt garde la fraîcheur ; tout se fait discret aux heures chaudes, puis s'éveille au crépuscule.",
    "automne": "En automne, les feuilles tombent, les graines s'amassent, et les grands animaux se font entendre à la tombée du jour.",
    "hiver": "En hiver, la forêt se tait : c'est le moment de lire les empreintes dans la boue ou dans la neige." },
  sec: { "printemps": "Au printemps, les coteaux se couvrent de fleurs, et les premiers papillons cherchent les pentes au soleil.",
    "été": "En été, la chaleur fait chanter les insectes, et les lézards se chauffent sur les pierres.",
    "automne": "En automne, les pentes sèches roussissent, et les oiseaux de passage s'y arrêtent pour manger.",
    "hiver": "En hiver, une journée douce suffit à réveiller quelques insectes sur les pierres tournées vers le sud." },
  montagne: { "printemps": "Au printemps, la neige recule, les pentes fleurissent, et des sifflets d'alerte résonnent entre les rochers.",
    "été": "En été, les alpages débordent de vie : on y voit loin, et les grands rapaces tournent au-dessus des crêtes.",
    "automne": "En automne, les nuits fraîchissent : ceux qui dormiront tout l'hiver font leurs dernières réserves.",
    "hiver": "En hiver, la montagne se tait sous la neige ; ceux qui restent ont changé de pelage ou de plumage." },
  mer: { "printemps": "Au printemps, les falaises et les rivages s'animent : les oiseaux de mer reviennent pour nicher.",
    "été": "En été, à marée basse, les flaques laissées par la mer sont pleines de vie.",
    "automne": "En automne, les oiseaux de passage longent la côte par milliers, vers le sud.",
    "hiver": "En hiver, les grandes marées découvrent les vasières, où les oiseaux venus du nord se nourrissent." }
};
function phraseHalte(S) {
  const g = HALTE_MILIEUX[S.x && S.x.milieu] || "", saison = typeof saisonActuelle === "function" ? saisonActuelle() : "";
  return (HALTE_PHRASES[g] && HALTE_PHRASES[g][saison]) || "Prenez un instant pour regarder et écouter ce qui vous entoure.";
}
function htmlHalte(S) {
  const c = typeof chapitreParNom === "function" ? chapitreParNom(S.t, S.nom) : null;
  const photo = c && estRenseigne(c.photo) ? c.photo : estRenseigne(S.x.photo) ? S.x.photo : "";
  return `<div class="so-carte ha-carte">
      ${photo ? `<div class="so-photo so-photo-ajustee ha-photo" data-ajuste="160|380">${imgEntiere(photo, "")}</div>` : ""}
      <div class="so-corps">
        <small class="so-etiq">Une halte</small>
        <h1 class="so-nom">${echapper(S.nom)}</h1>
        <p class="ha-phrase">${echapper(phraseHalte(S))}</p>
        <p class="ha-calme">Rien ne presse : regardez, écoutez.</p>
      </div></div>`;
}
function dessinerEcranCalme(S, s) {
  const zone = document.getElementById("vue-sortie");
  if (!zone) return;
  const arrivee = s.type === "arrivee";
  if (typeof rangerFamilleMontree === "function") rangerFamilleMontree();   // R427 : une « Nouvelle famille » ne reste jamais par-dessus (04)
  zone.innerHTML = `<div class="so so-calme${arrivee ? " so-arrivee" : " so-halte"}">${teteSortie(S)}<main class="so-main">${arrivee ? htmlArrivee(S) : htmlHalte(S)}</main>
    <footer class="so-pied"><button type="button" class="so-btn" id="so-suite">${arrivee ? "Commencer" : "Reprendre la marche"} <span aria-hidden="true">▶</span></button></footer></div>`;
  document.getElementById("so-quitter").onclick = quitterSortie;
  const suite = document.getElementById("so-suite");
  suite.onclick = ev => { if (!toucherTropRapproche(ev)) sortieSuivante(); };
  suite.focus({ preventScroll: true });
  ajusterPhotoEcran(zone);
  if (typeof prechargerSuiteFaits === "function") prechargerSuiteFaits(S);
  // R437 (60) : la ligne de la voix du début de sortie est sur l'arrivée, le premier écran (et sur lui seul)
  if (arrivee && typeof voixDebutSortie === "function") {
    try { const main = zone.querySelector(".so-main");
      if (!S.voixDepart) { const v = voixDebutSortie(S, main); S.voixDepart = { etape: s, texte: v ? v.texte : "" }; }
      if (S.voixDepart.etape === s) poserVoix(main, "afterbegin", S.voixDepart.texte, "voix-sortie"); } catch (err) { /* la voix ne gêne jamais l'écran */ }
  }
}

// ---- R460 (J) : la découverte d'une espèce jamais vue ----
// R442 retiré : plus d'étiquette « Nouvelle espèce · devinez avant de la découvrir », plus de « Pas cette fois »
function sfDevinette() { return false; }
function decouvertePossible(S, s) {
  return !!S && !!S.sf && S.genre === "sortie" && !!s && s.type === "fait" && !s.decouverte
    && (s.forme === "lequel" || s.forme === "vf" || s.forme === "qsj") && !estIdentifiee(s.e);
}
// Deux espèces de la même famille, la plus ressemblante d'abord (la sortie, puis le lieu ; celles déjà rencontrées en premier)
function familleDecouverte(S, e, avecPhoto) {
  let l = [];
  for (const niveau of [2, 1]) {
    l = famillePlusProche(S, e, "laquelle", !avecPhoto, niveau).filter(o => o !== e && jouableEnJeu(o));
    if (l.length >= 2) break;
  }
  // trop peu dans la sortie et le lieu : la même famille ailleurs (au carnet d'abord), puis seulement une autre famille
  const ok = o => o && o !== e && !l.includes(o) && jouableEnJeu(o) && (!avecPhoto || photosQuestion(o).length);
  if (l.length < 2) for (const o of parRessemblance(e, ESPECES.filter(o => o && o.onglet === e.onglet && ok(o)), o => estIdentifiee(o) ? 1 : 0)) { if (l.length >= 2) break; l.push(o); }
  if (l.length < 2) for (const o of parRessemblance(e, S.x.liste.filter(ok))) { if (l.length >= 2) break; l.push(o); }
  const vue = o => estIdentifiee(o) || S.vues.includes(o.nom_courant) ? 1 : 0;
  return l.map((o, k) => ({ o, k, r: ressemblance(e, o), v: vue(o) })).sort((a, b) => (b.r - a.r) || (b.v - a.v) || (a.k - b.k)).map(z => z.o).slice(0, 2);
}
// Le pari (a) : une « Lequel… ? » de ses faits (celle du plan d'abord), sinon les deux premiers indices de son « Qui suis-je ? »
// R483 (19/12/2026, Notion 70.10, choix « 2A » ; Aubin, 11 h 07 : « Alors on garde le je. ») : le pari montre un seul indice, le plus
//   étonnant : le 3e de son « Qui suis-je ? », tel quel, à la première personne. Il ne compte plus comme le « Qui suis-je ? » de la
//   sortie (ce n'est plus le jeu des quatre indices) ; sans « Qui suis-je ? » à quatre indices, le pari d'avant.
//   Retour en arrière : PARI_UN_INDICE = false.
// R516 (21/12/2026, retours du 21/12 ; choix d'Aubin de 13 h 24 et 13 h 26). Critère : « on comprend la phrase du premier coup, et
//   les photos permettent de raisonner. » Le 3e indice était écrit pour être lu avec les autres : pour 156 espèces, le classeur
//   donne une phrase faite pour être lue seule (QUI_SUIS_JE[…].pari), avec ses animaux à ne pas proposer (pariExclure, à la place
//   d'aussi3) ; « photo » : pas de pari pour cette espèce, on montre « Vous la connaissez ? ». Les autres gardent leur 3e indice.
//   « Un indice de plus » (tous les paris à un indice) : un petit bouton sous la phrase, qui affiche le 4e indice (l'aspect) ;
//   aucun effet sur le score ni sur les gains (le pari ne compte déjà pas).
//   Retour en arrière : PARI_PHRASE_SEULE = false (le 3e indice partout, sans bouton).
let PARI_PHRASE_SEULE = true;
function pariSansPari(e) {   // « photo » dans le classeur : pas de pari du tout pour cette espèce
  const q = PARI_PHRASE_SEULE && e && typeof QUI_SUIS_JE !== "undefined" ? QUI_SUIS_JE[e.nom_courant] : null;
  return !!q && q.pari === "photo";
}
function pariUnIndice(S, s) {
  const e = s.e, q = sfQsj(e);
  if (!q || !q.indices[2] || !photosQuestion(e).length) return null;
  if (((S.sf && S.sf.plan) || []).some(z => z !== s && z.e === e && z.forme === "qsj" && !z.unIndice)) return null;   // (son « Qui suis-je ? » vient plus tard)
  const sosies = typeof choixR466 === "function" && choixR466("pariSansSosie") ? new Set(sosiesDe(e)) : new Set();
  const phrase = PARI_PHRASE_SEULE && q.pari && q.pari !== "photo" ? q.pari : "";
  const pasAvec = phrase ? q.pariExclure || [] : q.aussi3 || [];   // R494, R516 : pas un animal pour qui la phrase est vraie aussi
  const pieges = parRessemblance(e, q.pieges.filter(o => photosQuestion(o).length && !sosies.has(o) && !pasAvec.includes(o.nom_courant))).slice(0, 2);
  return pieges.length === 2 ? { forme: "qsj", q, unIndice: true, question: phrase || q.indices[2], options: melanger([e, ...pieges]), ligne: sfApprisQsj(e) } : null;
}
function pariDe(S, s) {
  if (pariSansPari(s.e)) return null;   // R516 : ni l'ancien pari à deux indices, ni une « Lequel… ? »
  const p = pariUnIndice(S, s); if (p) return p;
  // l'ordre : la « Lequel… ? » prévue ; sinon son « Qui suis-je ? » (il ne consomme aucun fait) ; une autre « Lequel… ? » en dernier
  //   (sinon les paris épuisaient les « Lequel… ? » d'un lieu en quelques sorties) ; jamais un fait déjà prévu ailleurs dans la sortie
  const e = s.e, plan = (S.sf && S.sf.plan) || [];
  // R466 (T3C) : jamais un sosie déclaré de l'espèce parmi les photos du pari (avec deux indices, Belette et Hermine se valent)
  const sosies = typeof choixR466 === "function" && choixR466("pariSansSosie") ? new Set(sosiesDe(e)) : new Set(), pasSosie = o => !sosies.has(o);
  const lequel = f => {
    const pieges = s.forme === "lequel" && f === s.f ? s.options.filter(o => o !== e) : melanger(sfPieges(f).filter(pasSosie)).slice(0, 2);
    return pieges.length === 2 && pieges.every(o => photosQuestion(o).length && pasSosie(o)) && photosQuestion(e).length
      ? { forme: "lequel", f, question: f.question, options: melanger([e, ...pieges]), ligne: f.fait } : null;
  };
  if (s.forme === "lequel" && s.f) { const p = lequel(s.f); if (p) return p; }
  const q = s.q || sfQsj(e);
  // R466 (T3C) : un seul « Qui suis-je ? » par sortie, pari compris (SF_QSJ_MAX) : un autre déjà prévu ou déjà posé, et le pari prend une autre forme
  const autresQsj = plan.filter(z => z !== s && z.forme === "qsj" && !z.unIndice).length;   // (R483 : le pari à un indice n'en est pas un)
  const qsjLibre = !(typeof choixR466 === "function" && choixR466("pariUnQsj")) || autresQsj < SF_QSJ_MAX;
  if (q && qsjLibre && !plan.some(z => z !== s && z.forme === "qsj" && z.e === e)) {
    const pieges = parRessemblance(e, q.pieges.filter(o => photosQuestion(o).length && pasSosie(o))).slice(0, 2);
    if (pieges.length === 2 && photosQuestion(e).length) return { forme: "qsj", q, question: "Qui suis-je ?", indices: q.indices.slice(0, 2), options: melanger([e, ...pieges]), ligne: sfApprisQsj(e) };
  }
  const prevus = new Set(plan.filter(z => z !== s && z.f).map(z => z.f.id));
  for (const f of sfFaitsDe(e.nom_courant).filter(f => sfLequelOk(f) && !insoliteTrouve(f.id) && !prevus.has(f.id) && f !== s.f)) { const p = lequel(f); if (p) return p; }
  return null;
}
function preparerDecouverte(S, s) {
  const F = S.sf, avant = s.forme, tour = suivi.decouverteTour === "a" ? "a" : "d";
  const p = tour === "a" ? pariDe(S, s) : null;
  F.max = Math.max(0, F.max - (SF_POINTS[avant] || 0));   // ne compte pas dans le score
  if (F.poses[avant]) F.poses[avant]--;
  s.formeAvant = avant;
  if (p) {
    s.decouverte = "a"; s.forme = p.forme; s.options = p.options; s.question = p.question; s.indices = p.indices || null; s.ligne = p.ligne; s.unIndice = !!p.unIndice;
    if (p.f) s.f = p.f; else { s.f = null; s.q = p.q; }
  } else {
    s.decouverte = "d"; s.forme = "lequel"; s.f = null; s.etapeD = 0;
    s.options = melanger([s.e, ...familleDecouverte(S, s.e, false)]);
    s.ligne = sfApprisQsj(s.e);
  }
  suivi.decouverteTour = s.decouverte === "a" ? "d" : "a";   // à tour de rôle ; un pari impossible attend la suivante
}
envelopper62("prochaineSortieFaits", () => true, function (ancienne, S) {
  const s = ancienne.call(this, S);
  if (decouvertePossible(S, s)) preparerDecouverte(S, s);
  return s;
});
// La réponse : i, l'index du nom ou de la photo choisie ; -1 : « Pas encore »
function repondreDecouverte(S, s, i) {
  const F = S.sf, nom = s.e.nom_courant;
  s.pasEncore = i < 0;
  s.choisie = i < 0 ? null : s.options[i];
  s.juste = s.choisie === s.e;
  if (s.juste && s.decouverte === "a" && s.f) {   // un fait trouvé par un pari : il compte comme trouvé (il ne revient pas)
    suivi.insolites = suivi.insolites || {}; suivi.insolites[s.f.id] = (suivi.insolites[s.f.id] || 0) + 1;
  }
  if (s.f && typeof noterEtonnantVu === "function") noterEtonnantVu(s.f.id);
  if (s.ligne) F.appris.push({ e: s.e, forme: s.forme, texte: s.ligne });
  sfPassee(S, s.e);
  if (!estIdentifiee(s.e)) F.attente = { type: "fiche", e: s.e, fait: s.decouverte === "a" && s.f ? s : null };
  if (typeof noterTerrain === "function") noterTerrain(s.e, S.x.id, "A", { nouvelle: !S.connues.has(nom) });
  if (s.juste && typeof jouerSon === "function") { try { jouerSon("bonne"); } catch (err) { /* rien */ } }   // jamais de son de mauvaise réponse
  sauvegarder();
  if (s.pasEncore) { sortieSuivante(); return; }   // « Pas encore » : sa fiche courte tout de suite
  dessinerSortie();
}
envelopper62("repondreFait", () => true, function (ancienne, S, s, i) {
  if (S && s && s.decouverte) { repondreDecouverte(S, s, i); return; }
  return ancienne.call(this, S, s, i);
});
// R516 : « Un indice de plus » sous la phrase du pari ; ouvert, le 4e indice (l'aspect) à sa place
function indiceDePlus(s) { return PARI_PHRASE_SEULE && s && s.unIndice && s.q && s.q.indices && s.q.indices[3] ? s.q.indices[3] : ""; }
function htmlIndiceDePlus(s, rep) {
  const t = indiceDePlus(s);
  if (!t) return "";
  if (s.plusOuvert) return `<p class="dc-plus-indice">« ${echapper(t)} »</p>`;
  return rep ? "" : `<button type="button" class="dc-plus" id="dc-plus">Un indice de plus</button>`;
}
// Le dessin
function htmlDecouverte(S, s) {
  const rep = S.choisi !== null, e = s.e;
  const etat = o => !rep ? "" : `${o === e ? " dc-bonne" : ""}${o === s.choisie ? " dc-pari" : ""}${o !== e && o !== s.choisie ? " eteint" : ""}`;
  if (s.decouverte === "d") {
    const photo = `<button type="button" class="so-photo so-photo-ajustee dc-photo" data-ajuste="${s.etapeD || rep ? "110|240" : "160|330"}" aria-label="Voir la photo en grand">${imgEntiere(photoEsp(e), "")}${LOUPE_SVG}</button>`;
    let bas = "";
    if (!s.etapeD && !rep) bas = `<div class="dc-deux"><button type="button" class="dc-btn dc-oui" id="dc-oui">Oui, je crois</button><button type="button" class="dc-btn dc-pas" id="dc-pas">Pas encore</button></div>`;
    else {
      bas = `<p class="dc-consigne">${rep ? "" : "Quel est son nom ?"}</p><div class="so-opts phrases dc-noms">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.nom_courant)}</button>`).join("")}</div>`;
      if (rep) bas += `<div class="so-fb dc"><p><b>${s.juste ? `Bien vu ! C'est ${echapper(leNom(e))}.` : `Presque : c'est ${echapper(leNom(e))}.`}</b></p></div>`;
    }
    return `<div class="so-carte so-q sf dc-carte">${photo}<div class="so-corps"><small class="so-etiq">Nouvelle espèce</small>
      <h1 class="so-question">Vous la connaissez ?</h1>${bas}</div></div>`;
  }
  // a · le pari : trois photos sans nom ; après, le nom de l'espèce et de celles déjà rencontrées
  const montre = o => o === e || estIdentifiee(o) || S.vues.includes(o.nom_courant);
  const tuile = (o, k) => `<button type="button" class="sf-opt dc-tuile${etat(o)}" ${rep ? "disabled" : `data-pari="${k}" aria-label="Photo ${k + 1} : voir en grand"`}>
      <span class="sf-agr">${imgMini(photoEsp(o), "")}${rep ? "" : LOUPE_SVG}</span>${rep && montre(o) ? `<span>${echapper(o.nom_courant)}</span>` : ""}</button>`;
  const fb = !rep ? "" : `<div class="so-fb dc"><p><b>${s.juste ? "Bien vu ! " : ""}C'était ${echapper(leNom(e))}.</b>${s.ligne ? ` ${echapper(s.ligne)}` : ""}</p></div>`;
  const indices = s.indices ? `<ol class="sf-indices">${s.indices.map(t => `<li>${echapper(t)}</li>`).join("")}</ol>` : "";
  const titre = s.unIndice ? `<small class="so-etiq">Nouvelle espèce · Qui suis-je ?</small>
      <h1 class="so-question dc-indice">« ${echapper(s.question)} »</h1>${htmlIndiceDePlus(s, rep)}` : `<small class="so-etiq">Nouvelle espèce · À votre avis ?</small>
      <h1 class="so-question">${echapper(s.question)}</h1>`;   // R483 : l'indice seul, entre guillemets
  return `<div class="so-carte so-q sf dc-carte"><div class="so-corps">${titre}${indices}
      <div class="sf-choix trois dc-pari-choix">${s.options.map(tuile).join("")}</div>${fb}</div></div>`;
}
envelopper62("htmlFait", () => true, function (ancienne, S, s) {
  return s && s.decouverte ? htmlDecouverte(S, s) : ancienne.call(this, S, s);
});
envelopper62("piedFait", () => true, function (ancienne, S, s) {
  if (!s || !s.decouverte) return ancienne.call(this, S, s);
  if (S.choisi !== null) return `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>`;
  if (s.decouverte === "a") return `<p class="so-aide">Touchez une photo pour la voir en grand</p>`;
  return s.etapeD ? `<p class="so-aide">Touchez votre réponse</p>` : `<span class="so-pied-vide"></span>`;
});
envelopper62("brancherFait", () => true, function (ancienne) {
  ancienne.apply(this);
  const S = sortie, s = S && S.etape;
  if (!s || !s.decouverte) return;
  const oui = document.getElementById("dc-oui"), pas = document.getElementById("dc-pas");
  if (oui) oui.onclick = ev => { if (toucherTropRapproche(ev)) return; s.etapeD = 1; delete s.hPhoto; dessinerSortie(); };
  if (pas) pas.onclick = ev => { if (!toucherTropRapproche(ev)) repondreSortie(-1); };
  const plus = document.getElementById("dc-plus");   // R516 : l'indice s'affiche sur place, sans redessiner l'écran
  if (plus) plus.onclick = ev => {
    ev.stopPropagation();
    if (S.choisi !== null || !indiceDePlus(s)) return;
    s.plusOuvert = true;
    plus.outerHTML = htmlIndiceDePlus(s, false);
  };
});
// Un toucher sur une photo : la vue en grand (le pari : « Je parie sur celle-ci » ; « Vous la connaissez ? » : ses photos)
document.addEventListener("click", ev => {
  const t = ev.target && ev.target.closest ? ev.target : null;
  const pari = t && t.closest("#vue-sortie [data-pari]"), photo = t && t.closest("#vue-sortie .dc-photo");
  if (!pari && !photo) return;
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (!s || !s.decouverte) return;
  ev.preventDefault(); ev.stopPropagation();
  if (pari) {
    if (S.choisi !== null) return;
    const liste = s.options.map((o, k) => ({ src: photoEsp(o), legende: `Photo ${k + 1} sur ${s.options.length}` }));
    agrandirPhotos(liste, Number(pari.dataset.pari), { texte: DC_TEXTE_PARI, faire: k => { if (sortie === S && S.etape === s && S.choisi === null) repondreSortie(k); } });
    return;
  }
  const ph = photosQuestion(s.e).length ? photosQuestion(s.e) : [photoEsp(s.e)];
  agrandirPhotos(ph.map(src => ({ src, legende: "" })), 0);
}, true);

// ---- Commande de test : faitJuste (54) traverse aussi l'arrivée, la halte et la découverte, par de vrais touchers ----
//   (la découverte « d » : « Oui, je crois » puis le nom ; « a » : la photo, puis « Je parie sur celle-ci » ; faux : une autre)
envelopper62("faitJuste", () => true, function (ancienne, faux) {
  const S = sortie, s = S && S.etape, zone = document.getElementById("vue-sortie");
  if (!S || !s || S.fin || !zone) return ancienne.call(this, faux);
  if (s.type === "arrivee" || s.type === "halte") { document.getElementById("so-suite").click(); return true; }
  if (s.type === "fait" && s.decouverte && S.choisi === null) {
    const bon = s.options.indexOf(s.e), k = faux ? (bon === 0 ? 1 : 0) : bon;
    if (s.decouverte === "d") { const oui = document.getElementById("dc-oui"); if (oui) oui.click(); zone.querySelector(`[data-i="${k}"]`).click(); }
    else zone.querySelectorAll(".dc-pari-choix > .dc-tuile")[k].click();
    const suite = document.getElementById("so-suite"); if (suite) suite.click();
    return true;
  }
  return ancienne.call(this, faux);
});
