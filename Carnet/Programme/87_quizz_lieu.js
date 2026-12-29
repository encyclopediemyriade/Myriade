// ==================================================================
// 87. LE QUIZZ DU LIEU (étapes R542 à R544, 26/12/2026 ; choix d'Aubin du 26/12 ; fiche prompt_quizz_lieu_code.md)
//   Critère : « On se dit plusieurs fois "ça, je le sais !", deux questions de suite ne se ressemblent pas, et une erreur apprend
//   quelque chose sans rien faire perdre. »
//   • Où : seulement les lieux de la rencontre (rctActif, 85). Il y remplace la finale ; partout ailleurs, la finale ne change pas.
//   • Une partie : neuf cartes, un animal chacune, sept thèmes au moins. Une main de trois cartes ; la carte jouée est remplacée à sa
//     place. Une carte ratée va au bout du paquet et revient une seule fois, sa question posée autrement.
//   • La fin : le score, les neuf animaux, puis l'espèce rare du lieu, dont la piste ne s'ouvre qu'ici (R544).
//   • Le contenu : Données\rencontres.xlsx, onglet « quizz » → rencontres.js (RENCONTRE_QUIZZ). Les photos des cartes : Images\Cartes.
//   Sauvegarde : suivi.finales["territoire|lieu"], comme la finale (la médaille d'or, les empreintes et la suite en découlent) ;
//     suivi.quizz["territoire|lieu"].vus : combien de fois chaque question a été jouée (les autres passent d'abord).
//   R553 (retours d'Aubin du 26/12, « 1A · 2A · 6B · 7A · 8A · 9C ») : « Choisissez une carte » en grand, plus de petites lignes ; les places
//     sont des cases pleines, celle d'un animal raté attend son retour ; la dernière carte s'ouvre toute seule ; la carte ne se retourne
//     plus : elle s'enfonce à peine, puis la question vient en fondu, ses images déjà prêtes (qzFondu).
//   R554 (« 3A · 4A · 5A ») : la question prend l'habit de la rencontre vivante (90) ; la photo de sa carte, qui montre souvent un autre
//     animal, ne sert jamais de fond.
//   R559 (choix d'Aubin « 5A ») : le quizz ne redemande jamais une information que la rencontre a déjà dite deux fois (rctDits, 85). S'il ne
//     reste rien pour un animal, sa question la moins dite (un secours, jamais un blocage). La seconde chance n'est pas concernée.
//   R561 (choix d'Aubin « 6A », puis « 2A » sur la maquette ; fiche prompt_retouches_ecrans_code.md) : la main de cartes et l'écran de fin sont
//     posés sur la photo du lieu, voilée de sombre, dans l'habit de la rencontre vivante (rvPoser, 90) : on ne quitte plus le paysage. « Du bout
//     du doigt » a un paysage en haut, comme la même question dans la rencontre. Les règles de R553 ne changent pas.
//   R566 (26/12/2026 au soir, choix d'Aubin « 1A ») : la question est une fiche (90) : la photo en haut, sans texte ; dessous, l'information (le
//     titre de la carte, la phrase d'avant la question, le son), la question, les réponses. Après la réponse, l'encadré devient « La réponse » :
//     la bonne réponse une seule fois, en grand, l'explication, le bouton de suite.
//   QUIZZ_LIEU = false : la finale tissée (86) revient.
// ==================================================================
let QUIZZ_LIEU = true;
const QZ_CARTES = {   // le titre ; les photos recadrées (gen : Images/cartes/c_<nom>.jpg) : nom, ce qu'elle montre, auteur, licence, page de l'original (« À propos »)
  oeil: { titre: "Un détail", photos: [
    ["oeil_1", "Feuille givrée", "Tord Dellsen", "CC0", "https://commons.wikimedia.org/wiki/File:Leaf_with_frost_3.jpg"],
    ["oeil_2", "Trois petits champignons", "Holger Krisp", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Dehnbare_Helmling_Mycena_epipterygia.jpg"],
  ] },
  table: { titre: "À table", photos: [
    ["table_1", "Une mûre", "Michael Mueller", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Unreif_und_reif_%2828722777171%29.jpg"],
    ["table_2", "Sorbes en automne", "Freddy2001", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Vogelbeeren_vor_Baum.jpg"],
    ["table_3", "Gland de chêne", "hedera.baltica", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Acorn_%2850554336561%29.jpg"],
  ] },
  vf: { titre: "Vrai ou faux", photos: [
    ["vf_1", "Colline et son reflet", "Daniel Kraft", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Glencoe_Lochan_reflections_3_20211022.jpg"],
    ["vf_2", "Étang miroir", "David Martin", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Woodland_reflections_in_Eyeworth_Pond_-_geograph.org.uk_-_6306725.jpg"],
    ["vf_3", "Arbres reflétés dans l'eau", "David Martin", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Woodland_reflected_in_pond_at_The_Warren_-_geograph.org.uk_-_6345254.jpg"],
  ] },
  voix: { titre: "À l'oreille", photos: [
    ["voix_1", "Lac sous la lune", "Adrian Schott", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Moon_In_The_Sky_%28123267337%29.jpeg"],
    ["voix_2", "Roseaux dans la brume", "Dominicus Johannes Bergsma", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Go%C3%ABngarijpsterpoelen_%28Frysk%29_Goai%C3%AFngarypster_Puollen_%28d.j.b.%29_26.jpg"],
    ["voix_3", "Bois dans la brume", "Forester2009", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Misty_dawn_in_Oakenhill%2C_January_2014_-_panoramio.jpg"],
    ["voix_4", "Lune au-dessus des arbres", "Dietmar Rabich", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:D%C3%BClmen%2C_Hausd%C3%BClmen%2C_Mond_%C3%BCber_Schmalo_--_2020_--_6307.jpg"],
  ] },
  jour: { titre: "Au quotidien", photos: [
    ["jour_1", "Soleil dans la forêt", "Harald Hoyer", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Morning_Sun_Rays_%285077976668%29.jpg"],
    ["jour_2", "Coquelicots et bleuets", "Rosa-Maria Rinkl", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kornblumen%2C_Mohnblumen.jpg"],
    ["jour_3", "Sous-bois au lever du jour", "Daniel Kraft", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Sihlwald_fog_sun_20200122.jpg"],
    ["jour_4", "Rivière au soleil levant", "Burnett0305", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sonnenaufgang_im_H%C3%B6llental_%28Frankenwald%29_191220-0135-HDR.jpg"],
  ] },
  touche: { titre: "Du bout du doigt", photos: [
    ["touche_1", "Mousse", "Marc Schneider", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Moos_in_Wald.jpg"],
    ["touche_2", "Crosses de fougère", "BenPfulli", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:DSCN3195_%282%29.jpg"],
    ["touche_3", "Écorce de hêtre", "Salicyna", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fagus_sylvatica_2018-04-20_9227b.jpg"],
  ] },
  qui: { titre: "Qui suis-je ?", photos: [
    ["qui_1", "Traces dans la neige", "W.carter", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Animal_tracks_in_snow_at_Rix%C3%B6_Marina.jpg"],
    ["qui_2", "Entrée d'un terrier", "Mænsard vokser", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rabbit_den_hole_in_Parco_Alto_Milanese_-_Busto_Arsizio%2C_Lombardy%2C_Italy_-_2021-04-05.jpg"],
    ["qui_3", "Entrées d'un terrier de blaireau", "Jeff Buck", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Badger_sett_on_Bickerton_Hill_-_geograph.org.uk_-_4533220.jpg"],
  ] },
  saison: { titre: "La saison", photos: [
    ["saison_1", "Arbres dorés sur l'herbe givrée", "Marathon", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Autumn_colours_and_frost_on_East_Wickham_Open_Space_-_geograph.org.uk_-_7362948.jpg"],
    ["saison_2", "Perce-neige", "Kora27", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Schneegl%C3%B6ckchen_%28Galanthus_sp.%29_im_Schnee_IMG_6734WI.jpg"],
    ["saison_3", "Fruits rouges dans la neige", "Rosa-Maria Rinkl", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Heckenrosenstrauch_im_Winter.jpg"],
  ] },
  pluie: { titre: "La météo", photos: [
    ["pluie_1", "Nuages sur les champs", "Gerda Arendt", "CC0", "https://commons.wikimedia.org/wiki/File:Storm_clouds%2C_Ehrenbach.jpg"],
    ["pluie_2", "Gouttes sur une feuille", "4028mdk09", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Blatt_mit_Regentropfen.JPG"],
    ["pluie_3", "Arbre seul sous les nuages", "LarsRudolph", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:S%C3%A4chsische_Schweiz%2C_Baum_im_Rapsfeld_DSF3661.jpg"],
  ] },
};
const QZ_THEMES_MIN = 7, QZ_FORME_MAX = 2, QZ_DIT_MAX = 2, QZ_FONDU = 250, QZ_ATTENTE = 300;
// R698 (29/12/2026, choix d'Aubin « 8A » : « plusieurs images par type de question, pour pas que ça fasse répétitif ») : la photo d'une carte, choisie une fois pour
//   toutes (x.ph). Jamais deux fois la même dans un quizz tant qu'il en reste une autre du thème ; d'un quizz à l'autre, d'abord les moins vues (suivi.rencontre.cartes).
const qzPhotosVues = th => { const r = rctSuivi(); r.cartes = r.cartes || {}; return (r.cartes[th] = r.cartes[th] || {}); };
function qzPhoto(x) {
  const th = x.q.t, P = QZ_CARTES[th].photos;
  if (x.ph == null) {
    const vues = qzPhotosVues(th), ici = [...qz.main, ...qz.pile, ...qz.jouees].filter(y => y && y !== x && y.q.t === th && y.ph != null).map(y => y.ph);
    const rang = P.map((p, i) => [ici.filter(k => k === i).length, vues[p[0]] || 0, Math.random(), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]); x.ph = rang[0][3];
  }
  return `Images/cartes/c_${P[x.ph][0]}.jpg`;
}
function qzPhotoVue(x) { if (x.phVue) return false; x.phVue = true; const v = qzPhotosVues(x.q.t), n = QZ_CARTES[x.q.t].photos[x.ph][0]; v[n] = (v[n] || 0) + 1; return true; }
function qzQuestions(t, nom) {   // R572 : chaque question sait où lire ce que la rencontre a déjà dit, dans SON lieu (dk, rctCleDits)
  const l = (typeof RENCONTRE_QUIZZ !== "undefined" && RENCONTRE_QUIZZ[rctCle(t, nom)]) || [];
  for (const q of l) if (!q.dk) q.dk = rctCleDits(t, nom, qzCle(q));
  return l;
}
function qzActif(t, nom) { return QUIZZ_LIEU && typeof rctActif === "function" && rctActif(t, nom) && qzQuestions(t, nom).length > 0; }
// Le nom du lieu dans une phrase : voix.js (« des monts d'Arrée »), avec les majuscules de son vrai nom
function qzNomLieu(t, nom, cas) { const l = typeof voixLieu === "function" && voixLieu(t, nom); return l && l[cas] ? l[cas].replace(new RegExp(nom.replace(/[^\p{L}\d]/gu, "."), "i"), nom) : cas === "de" ? deLieu(nom) : nom; }
function qzTitre(t, nom) { return `Le quizz ${qzNomLieu(t, nom, "de")}`; }

// ---- Le tirage ----
//   Une question par animal : les moins jouées d'abord, puis le plus de thèmes différents, puis le hasard ; au plus deux cartes de la
//   même forme, pour que les trois cartes de la main ne se ressemblent jamais toutes. Sans le son, « Une voix » n'est pas tirée.
function qzVus(t, nom) { const q = suivi.quizz = suivi.quizz || {}, k = rctCle(t, nom), z = q[k] = q[k] || {}; return (z.vus = z.vus || {}); }
const qzCle = q => q.id.slice(0, q.id.lastIndexOf("-"));
const qzDits = q => rctDits(q.dk || qzCle(q), q.s);   // combien de fois la rencontre a déjà dit ce que la question demande
// Les questions d'un animal qu'on peut poser : celles qui ne redisent rien ; à défaut, la moins dite
function qzPermises(l) { const ok = l.filter(q => qzDits(q) < QZ_DIT_MAX); if (ok.length || !l.length) return ok; const m = Math.min(...l.map(qzDits)); return l.filter(q => qzDits(q) === m); }
function qzTirer(t, nom, sansVoix) {
  const vus = ((suivi.quizz || {})[rctCle(t, nom)] || {}).vus || {}, tous = qzQuestions(t, nom).filter(q => !(sansVoix && q.f === "cri"));
  const par = rctSorties(t, nom).map(x => melanger(qzPermises(tous.filter(q => q.e === x.rencontre.espece)))).filter(l => l.length);
  let mieux = null;
  // Ce qui n'a pas encore été posé doit tenir dans les quizz suivants : on n'y laisse pas trop de questions d'une même forme (R554)
  const reste = pris => {
    const n = {}, seules = []; let manque = 0;
    for (const l of par) { const r = l.filter(q => !vus[q.id] && !pris.includes(q)); r.forEach(q => { n[q.f] = (n[q.f] || 0) + 1; }); if (r.length === 1) seules.push(r[0]); }
    const f = {}; seules.forEach(q => { f[q.f] = (f[q.f] || 0) + 1; }); Object.values(f).forEach(x => { manque += Math.max(0, x - QZ_FORME_MAX); });
    manque += Math.max(0, QZ_THEMES_MIN - (par.length - seules.length) - new Set(seules.map(q => q.t)).size);
    return manque * 100 + Math.max(0, ...Object.values(n));
  };
  const essayer = (themesMin, formeMax) => {
    const pris = [], th = {}, fo = {}; let nbT = 0;
    const aller = (i, cout) => {
      if (mieux && cout > mieux.cout) return;
      if (nbT + par.length - i < themesMin) return;
      if (i === par.length) {
        const sus = pris.filter(q => qzDits(q) === 1).length, m = { cout, nbT, reste: reste(pris), moitie: Math.min(Math.abs(sus - 4), Math.abs(sus - 5)), sort: Math.random(), l: pris.slice() };   // R559 : environ la moitié de « ça, je le sais ! » (dit une fois), la moitié de nouveau
        const rang = x => [x.cout, x.moitie, x.reste, -x.nbT, -x.sort], a = rang(m), b = mieux && rang(mieux), i = b ? a.findIndex((v, k) => v !== b[k]) : 0;
        if (!mieux || (i >= 0 && a[i] < b[i])) mieux = m; return;
      }
      for (const q of par[i]) {
        if ((fo[q.f] || 0) >= formeMax) continue;
        const neuf = !th[q.t]; th[q.t] = (th[q.t] || 0) + 1; fo[q.f] = (fo[q.f] || 0) + 1; if (neuf) nbT++; pris.push(q);
        aller(i + 1, cout + (vus[q.id] || 0));
        pris.pop(); if (neuf) nbT--; th[q.t]--; fo[q.f]--;
      }
    };
    aller(0, 0);
  };
  for (let n = QZ_THEMES_MIN; n >= 1 && !mieux; n--) essayer(n, QZ_FORME_MAX);   // R559 : d'abord ne rien redire, puis deux cartes de la même forme au plus, puis le plus de thèmes possible
  if (!mieux) essayer(1, 99);
  return melanger(mieux.l);
}

// ---- La partie ----
let qz = null;   // { t, nom, essai, main: [trois cartes], pile, jouees, cours, passe (un fondu se prépare), S, fini, gagne, avant, medaille }
                 //   une carte : { q (la question), etat : "" | "rate" (elle revient) | "premier" | "retour" | "perdu" }
let qzBulle = null;   // les gains, dits en bulle à la prochaine page du lieu
const qzVue = c => c.etat === "rate" ? c.q.retour : c.q;   // ce qui est demandé : la question, ou sa seconde forme
function lancerQuizz(t, nom, essai = false) {
  const c = chapitreParNom(t, nom); if (!c || !qzActif(t, nom)) return;
  if (typeof sortie !== "undefined") sortie = null;
  if (!essai && typeof noterPartie === "function") noterPartie();
  if (typeof prendreDepuisAccueil === "function") prendreDepuisAccueil();
  if (typeof choisirChapitre === "function") choisirChapitre(t, nom);
  const sansVoix = typeof sonActif !== "undefined" && !sonActif, l = qzTirer(t, nom, sansVoix).map(q => ({ q, etat: "" }));
  montrer("rct");
  qz = { t, nom, c, essai, main: [null, null, null], pile: l, jouees: [], S: { essai }, sansVoix, avant: empreintesTotal(), medaille: medailleLieu(t, c) };
  rctCharger([srcEcran(c.photo), rctPetite(c.photo), ...l.map(qzPhoto), ...l.map(x => rctPetite(photoEsp(especeParNom(x.q.e)))), ...l.flatMap(x => [...qzImages(x), srcEcran(x.q.apres || photoEsp(especeParNom(x.q.e)))])]);
  for (const x of l) if (x.q.f === "cri") { const a = new Audio(), partie = qz; a.preload = "auto"; a.onerror = () => { if (qz === partie) qzSansSon(); }; a.src = x.q.cri; }   // un cri illisible : sa carte s'en va
  qzRemplir(); qzMain();
}
// Les places vides de la main : jamais trois fois la même forme, JAMAIS deux fois le même thème.
//   R655 (28/12/2026, note 9 d'Aubin) : on prend d'abord le thème le plus présent dans ce qui reste, pour que les dernières cartes soient différentes (avant : la
//   première qui convenait ; à la fin il restait deux cartes du même thème, et la règle était abandonnée). Si c'est impossible, la place reste vide : les deux
//   questions viennent l'une après l'autre, sans écran de choix (qzSuivant). La carte qu'on vient de rater ne revient pas aussitôt, sauf s'il n'y a qu'elle.
function qzRemplir() {
  for (let i = 0; i < 3; i++) {
    if (qz.main[i]) continue;
    const la = qz.main.filter(Boolean), forme = x => la.length < 2 || !la.every(y => qzVue(y).f === qzVue(x).f), autre = x => !la.some(y => y.q.t === x.q.t);
    const reste = y => qz.pile.filter(k => k.q.t === y.q.t).length, l = qz.pile.filter(y => forme(y) && autre(y)).sort((a, b) => (a === qz.ratee) - (b === qz.ratee) || reste(b) - reste(a) || (a.etat === "rate") - (b.etat === "rate"));
    const x = l[0];
    if (x) { qz.pile.splice(qz.pile.indexOf(x), 1); qz.main[i] = x; }
  }
}
// Le son manque : chaque « Une voix » pas encore jouée devient une autre question du même animal
function qzSansSon() {
  qz.sansVoix = true;
  const toutes = [...qz.main, ...qz.pile].filter(Boolean), vus = ((suivi.quizz || {})[rctCle(qz.t, qz.nom)] || {}).vus || {};
  for (const x of toutes) if (!x.etat && x.q.f === "cri" && !(x === qz.cours && qz.repondu)) {
    const themes = toutes.filter(y => y !== x).map(y => y.q.t);
    const l = melanger(qzPermises(qzQuestions(qz.t, qz.nom).filter(q => q.e === x.q.e && q.f !== "cri"))).sort((a, b) => themes.includes(a.t) - themes.includes(b.t) || (vus[a.id] || 0) - (vus[b.id] || 0));
    if (!l.length) continue;
    x.q = l[0]; x.ph = null; x.phVue = false;   // R716 : la carte change de thème, donc de photo
    if (x === qz.cours) qzQuestion(x); else if (!qz.cours && !qz.fini) qzMain();
  }
}
function qzEcran(Q, tete, html) {   // R561 : la photo du lieu derrière, entière, voilée de sombre ; la même le jour et la nuit
  arreterCri();
  rvPoser({ src: Q.c.photo, genre: "plein" }, tete, html, qzQuitter, "le quizz");
  rctEnsemble(rctQ(".rct-corps")); window.scrollTo(0, 0);
}
const qzNom = e => rctNom(e).replace(/ (d'Europe|européen|élaphe|tachetée)$/, "");   // sous un petit portrait : « Le blaireau »
const qzPortrait = e => imgMini(photoEsp(e), e.nom_courant);

// Le passage d'un écran à l'autre (R553) : un simple fondu, rien ne se déplace. Les images du nouvel écran sont décodées avant ;
//   si elles tardent, on passe sans attendre. Aucun effet quand le téléphone demande moins d'animations.
function qzFondu(images, dessiner, lire = () => qz) {   // lire : la partie en cours (l'espèce rare, 88, a la sienne)
  const partie = lire(); if (partie.passe) return;
  const faire = () => { if (lire() === partie) { partie.passe = false; dessiner(); } };
  if (rctCalme()) { faire(); return; }
  partie.passe = true;
  let parti = false;
  const aller = () => {
    if (parti || lire() !== partie) return; parti = true;
    if (document.startViewTransition) { const t = document.startViewTransition(faire); t.ready.catch(() => {}); t.finished.catch(() => {}); return; }
    faire(); const z = rctZone(); if (z.animate) z.animate([{ opacity: 0 }, { opacity: 1 }], QZ_FONDU);
  };
  setTimeout(aller, QZ_ATTENTE);
  rctCharger(images); Promise.all(images.map(s => rctImages.get(s).decode().catch(() => {}))).then(aller);
}
function qzImages(x) {   // celles que la question montre avant la réponse
  const v = qzVue(x), f = v.f;
  return [...(f === "toucher" ? [x.q.gros || x.q.img] : [qzLui(x) || v.decor]), ...(f === "photo" ? [x.q.gros || x.q.img, rvFlou(v.decor)] : []), ...(qzEnPhotos(v) ? v.r.map(n => rctPetite(photoEsp(especeParNom(n)))) : [])].filter(Boolean);
}
// Après une réponse : la main ; s'il ne reste qu'une carte, sa question tout de suite (7A) ; sinon, la fin
function qzSuivant() {
  const l = qz.main.filter(Boolean);
  if (!l.length) qzFondu([], qzFin); else if (l.length === 1) qzFondu(qzImages(l[0]), () => qzQuestion(l[0])); else qzFondu(l.map(qzPhoto), qzMain);
}

// 1. La main : trois grandes cartes (deux, à la fin, se partagent la hauteur), neuf petites places en bas
// R568 (26/12/2026 au soir, choix d'Aubin « 2A ») : la rangée des neuf places. Toute carte jouée marque la sienne aussitôt. Réussie : le portrait,
//   contour vert. Ratée : contour ocre et flèche ↻, sans portrait (il aiderait à répondre). Au retour de la carte : le portrait, contour vert si
//   c'est juste, ocre sinon. Pas jouée : vide. Le lecteur d'écran l'entend aussi. (Avant, choix 8A de l'après-midi : la place d'une carte ratée restait vide.)
function qzPlaces() {
  const J = qz.jouees, n = k => J.filter(x => k.includes(x.etat)).length, ok = n(["premier", "retour"]), att = n(["rate"]), non = n(["perdu"]), reste = 9 - J.length;
  const dit = [`${ok} ${ok > 1 ? "animaux trouvés" : "animal trouvé"} sur 9`, att ? `${att} ${att > 1 ? "cartes" : "carte"} à rejouer` : "", non ? `${non} pas ${non > 1 ? "trouvés" : "trouvé"}` : "", reste ? `${reste} ${reste > 1 ? "cartes" : "carte"} à jouer` : ""].filter(Boolean).join(", ");
  return `<div class="qz-places" role="img" aria-label="${dit}">${Array.from({ length: 9 }, (_, i) => { const x = J[i];
    return !x ? "<i></i>" : x.etat === "rate" ? `<i class="attend">↻</i>` : `<i class="pris ${x.etat === "perdu" ? "non-vu" : "vu"}">${qzPortrait(especeParNom(x.q.e))}</i>`; }).join("")}</div>`;
}
function qzMain() {
  qz.cours = null; qz.repondu = false;
  const h = qz.main.map((x, i) => ({ x, i })).filter(y => y.x), faits = qz.jouees.map(x => x.etat !== "rate"), n = faits.filter(Boolean).length;   // 8A : la place d'un animal raté attend son retour
  qzEcran(qz, `<h1 class="qz-choisir">Choisissez une carte</h1>`, `<div class="qz-main" style="--n:${h.length}">${h.map(({ x, i }) => `<button type="button" class="qz-carte" data-carte="${i}"><img src="${qzPhoto(x)}" alt=""><span><b>${echapper(QZ_CARTES[x.q.t].titre)}</b>${x.etat === "rate" ? "<small>Une seconde chance.</small>" : ""}</span></button>`).join("")}</div>
    ${qzPlaces()}`);
  if (h.filter(({ x }) => qzPhotoVue(x)).length) sauvegarder();
  rctZone().querySelectorAll("[data-carte]").forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || qz.cours) return;
    const x = qz.cours = qz.main[b.dataset.carte]; qzFondu(qzImages(x), () => qzQuestion(x));
  });
}

// 2. La question (R554) : l'habit de la rencontre vivante (90), un paysage derrière, la question en grand, les réponses sous le pouce.
//   Avant la réponse, aucune photo d'animal si la phrase parle du corps ou si l'un d'eux a plusieurs allures (v.ph) : des noms. Seule exception : la
//   photo qui est la question (un détail, un endroit à toucher). Puis l'explication, et la photo de l'animal prend la place du paysage.
//   R564 : la réponse se marque et rien d'autre ne bouge ; la photo, chargée et décodée pendant la lecture de la question, vient en fondu
//   par-dessus le paysage (pas prête : le paysage reste) ; l'explication et le nom viennent ensuite, dans un seul fondu : aucune réponse ne saute.
//   R574 : la validation commune (rvValider, 90). La réponse se voit 0,9 s (0,6 avant), puis la photo, la fiche et le fond changent ENSEMBLE, dans
//   un seul fondu (avant : la photo en fondu, puis la fiche dans un second fondu pendant que le paysage s'effaçait : « un peu saccadé »). La photo
//   est décodée avant ; pas prête, on l'attend une demi-seconde, puis le paysage reste et la photo vient doucement quand elle arrive.
//   R585 (27/12/2026, choix d'Aubin « 4A ») : quand la question nomme l'animal et que sa photo ne donne pas la réponse (v.a, colonne « animal » du
//   classeur, contrôlée par le générateur), sa photo prend la place du paysage DÈS la question, et ne change plus après la réponse : on voit de qui
//   l'on parle, et rien ne saute. Le paysage reste quand l'animal est à trouver, quand la question parle du corps, pour « Un détail », « Du bout du doigt ».
const qzEnPhotos = v => v.f === "portraits" && !v.ph;
const qzLui = x => { const v = qzVue(x); return v.a && v.f !== "toucher" && v.f !== "photo" ? srcEcran(photoEsp(especeParNom(x.q.e))) : ""; };
// R690 : la fiche d'une question, la même pour l'écran et pour la mesure de départ (rdPrevoir)
function qzFiche(x, R, retour) {
  const q = x.q, v = retour ? q.retour : q, f = v.f, fixe = f === "vf" || f === "saisons";
  // R566 : l'information (ce qu'on sait avant de répondre), puis la question. Un vrai ou faux : la phrase est l'information.
  const [info, question] = f === "vf" ? [v.q, "Vrai ou faux ?"] : f === "toucher" ? ["La réponse est sur la photo.", v.q] : fiCouper(v.q);
  const nu = t => t.replace(/[\s\u00a0\u202f?]+/g, "").toLowerCase(), titre = nu(QZ_CARTES[q.t].titre) !== nu(question) ? QZ_CARTES[q.t].titre : f === "vf" ? "La phrase" : "L'indice";   // jamais deux fois les mêmes mots
  const reponses = qzEnPhotos(v) ? `<div class="rct-deux qz-trois">${R.map((y, i) => `<button type="button" data-i="${i}">${imgMini(photoEsp(y.e), "")}<span>${echapper(qzNom(y.e))}</span></button>`).join("")}</div>`
    : f === "toucher" ? "" : `<div class="rct-choix${fixe ? " rct-ouinon" : ""}">${R.map((y, i) => `<button type="button" class="rct-rep" data-i="${i}">${echapper(y.e ? rctNom(y.e) : y.r)}</button>`).join("")}</div>`;
  const son = f === "cri" ? fiSon(q.cri, "Écoutez", `<button type="button" class="rct-lien qz-sans-son">Pas de son ?</button>`) : "";
  return `<div class="qz-corps"><div class="fi-info qz-info"><p class="fi-k qz-titre">${echapper(titre)}${retour ? "<small>&nbsp;· une seconde chance</small>" : ""}</p>${info ? `<p class="qz-avant">${echapper(info)}</p>` : ""}${son}${f === "toucher" ? `<div class="rct-ex" role="status"></div>` : ""}</div>
      <h1 class="rct-qg">${echapper(question)}</h1>${reponses}</div>`;
}
const qzReponses = v => (v.r || []).map((r, i) => ({ r, bon: i === v.ok, e: v.noms ? especeParNom(r) : null }));
function qzQuestion(x) {
  const q = x.q, v = qzVue(x), f = v.f, retour = x.etat === "rate", e = especeParNom(q.e); qz.cours = x; qz.repondu = false;
  const l = qzReponses(v), fixe = f === "vf" || f === "saisons", R = fixe ? l : melanger(l), bon = R.findIndex(y => y.bon);
  arreterCri();
  const n = qz.jouees.length, lui = qzLui(x);
  rvPoser(f === "toucher" ? { src: q.img, gros: q.gros, px: q.px, genre: "toucher", ratio: q.ratio, zone: q.zone } : f === "photo" ? { src: q.img, gros: q.gros, genre: "cadre", cadres: [q.cadre], dessous: v.decor } : lui ? { src: lui, genre: "animal" } : { src: v.decor, genre: "decor", teinte: v.teinte },
    `<div class="rct-barre" role="progressbar" aria-label="Cartes jouées" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="9"><i style="width:${100 * n / 9}%"></i></div>`,
    qzFiche(x, R, retour), qzQuitter, "le quizz");
  const ecran = rctQ(".rct-corps"), partie = qz, apres = srcEcran(q.apres || photoEsp(e));
  if (f !== "toucher" && !lui) rctCharger([apres]);   // décodée pendant la lecture de la question
  if (rdOui()) {
    if (!qz.k) { qz.k = 1; qz.kmin = .74; rdPrevoir([...qz.main, ...qz.pile].filter(Boolean).flatMap(y => y.q.f === "toucher" ? [] : [false, true].filter(r => !r || y.q.retour).map(r => { const w = r ? y.q.retour : y.q; return { html: qzFiche(y, qzReponses(w), r), expl: rdBoite(y.q.x, `La bonne réponse : ${rctPoint(w.noms ? rctNom(especeParNom(w.r[w.ok])) : (w.r || [])[w.ok] || "")}`) }; }))); }
    rdReserverInfo([["", q.x], ...(f === "toucher" && q.aide ? [["", q.aide]] : [])], "Carte suivante");
  }
  const fini = ok => {
    qz.repondu = true; qzNoter(x, ok, retour);
    rctSon(ok ? "bonne" : "mauvaise");
    const la = () => qz === partie && ecran.isConnected && !qz.passe;
    // l'encadré devient « La réponse » : la bonne réponse une seule fois, en grand (le nom de l'animal quand c'est lui), puis l'explication
    const grand = f === "toucher" ? "" : v.noms ? rctNom(especeParNom(v.r[v.ok])) : v.r[v.ok];
    // R690 : la question et les réponses marquées restent ; l'explication arrive dessous tout de suite, et la photo de l'animal vient en fondu
    if (rdOui()) {
      const nom = rctNom(e), f0 = rctZone().querySelector(":scope > .rv-fond");
      rdExpl().innerHTML = rdBoite(q.x, ok ? "Bonne réponse." : grand ? `La bonne réponse : ${rctPoint(grand)}` : "");
      rctSuite(qz.main.some(Boolean) ? "Carte suivante" : "Voir le résultat", qzSuivant);
      if (f === "toucher" || lui) rdEtiquette(nom); else rdPretes([apres], RV_TARDE * 4).then(() => { if (la() && f0.isConnected) rdChanger({ src: q.apres || photoEsp(e), genre: "animal", nom }); });
      return;
    }
    const dire = () => {
      rctQ(".qz-corps").innerHTML = fiInfo("La réponse", `${grand ? `<h1 class="fi-nom qz-lui${v.noms ? "" : " long"}">${echapper(grand)}</h1>` : ""}<div class="rct-ex" role="status"><p class="rct-dit">${echapper(q.x)}</p></div>`, ok ? "bien" : "autre");
      rctSuite(qz.main.some(Boolean) ? "Carte suivante" : "Voir le résultat", qzSuivant);
    };
    if (f === "toucher" || lui) { rvValider(la, dire); return; }   // un détail à toucher, ou l'animal montré dès la question (R585) : la photo est déjà là
    rvValider(la, prete => { if (prete) rvRemplacer(apres); dire(); }, [apres], () => rvChanger(apres));
  };
  if (f === "toucher") { qzToucher(q, fini); return; }
  if (f === "cri") { rctQ(".ecoute").onclick = ev => toucherEcoute(ev.currentTarget); rctQ(".qz-sans-son").onclick = ev => { if (!rctTrop(ev)) qzSansSon(); }; }
  const B = rctBoutons();
  B.forEach((b, i) => b.onclick = ev => { if (rctTrop(ev) || qz.repondu || qz.passe) return; rctMarquer(B, bon, i); fini(i === bon); });
}
// (qzMontrer, d'avant R566 : le nom à la place de la question ; l'encadré « La réponse » le remplace)
function qzMontrer(src) { if (src) rvChanger(src); }
// Un détail à toucher : deux essais, une aide entre les deux ; puis il se montre
//   R576 : un autre endroit peut être « presque » (q.aussi : « Oui, là aussi ! Mais… ») : ce n'est pas une erreur, on réessaie. Le rond a la taille du détail (q.rond[2]).
function qzToucher(q, fini) {
  const b = rctQ(".rct-photo"), zoom = rctQ(".rct-zoom"), [g, h, d, bas] = q.zone, dans = (z, x, y) => x >= z[0] && x <= z[2] && y >= z[1] && y <= z[3]; let n = 0;
  const rond = (x, y, cl, t) => { zoom.querySelectorAll(".rct-rond").forEach(i => i.remove()); zoom.insertAdjacentHTML("beforeend", `<i class="rct-rond ${cl}" style="left:${x}%;top:${y}%${t ? `;width:${t}%` : ""}"></i>`); };
  b.onclick = ev => {
    if (qz.repondu || rctTrop(ev)) return;
    const r = zoom.getBoundingClientRect(), x = 100 * (ev.clientX - r.left) / r.width, y = 100 * (ev.clientY - r.top) / r.height;   // R568 : sur l'image entière, quel que soit son recadrage
    const trouve = !!ev.detail && dans(rdZone(q.zone, zoom), x, y);   // R591 : la zone fait au moins 44 points   // au clavier, on ne peut pas viser : le détail se montre
    if (!trouve && ev.detail && q.aussi && dans(q.aussi.zone, x, y)) { rond(x, y, "x aussi"); rctDire(q.aussi.t); return; }   // pas une erreur
    if (!trouve && ev.detail && !n++) { rond(x, y, "x"); rctDire(q.aide); return; }
    b.disabled = true; rond(q.rond[0], q.rond[1], trouve ? "ok" : "juste", q.rond[2]); fini(trouve);
  };
}
// Une réponse : la carte quitte la main ; ratée la première fois, elle va au bout du paquet. Ce qu'elle apprend au carnet : la règle de la finale
//   (45, 39, 12) ; « connu » (65) : seulement un animal reconnu du premier coup (un détail, une voix, « Qui suis-je ? »).
function qzNoter(x, ok, retour) {
  const { t, nom, essai } = qz, q = x.q, e = especeParNom(q.e);
  x.etat = ok ? (retour ? "retour" : "premier") : retour ? "perdu" : "rate";
  qz.main[qz.main.indexOf(x)] = null;
  if (!retour) qz.jouees.push(x);
  qz.ratee = x.etat === "rate" ? x : null; if (qz.ratee) qz.pile.push(x);
  if (!essai) {
    if (!retour) { const v = qzVus(t, nom); v[q.id] = (v[q.id] || 0) + 1; }
    if (typeof noterReponseProg === "function") noterReponseProg(qz.S, { e, forme: q.f === "cri" && !retour ? "cri" : "" }, ok);
    if (ok) {
      const lien = q.lien && reserveLiensLieu(t, nom).find(k => k.a === q.e && k.b === q.lien);
      if (lien) { noterLienFinale(t, nom, lien); noterLienConnu(lien.cle); } else if (typeof noterTerrain === "function") noterTerrain(e, cleLieuNote(t, nom), "F", { nouvelle: false });
      if (!retour && ["oeil", "voix", "qui"].includes(q.t) && typeof c2Noter === "function") c2Noter(e);
    }
    sauvegarder();
  }
  qzRemplir();
}

// 3. La fin : le score, les neuf animaux, l'espèce rare
function qzPhrase(t, nom, n) { return n >= 9 ? "Rien ne vous a échappé." : n >= 6 ? `Vous connaissez bien ${qzNomLieu(t, nom, "le")}.` : `Un beau tour ${qzNomLieu(t, nom, "de")}.`; }
function qzFin() {
  const Q = qz, { t, nom } = Q, premiers = Q.jouees.filter(x => x.etat === "premier").length, n = premiers + Q.jouees.filter(x => x.etat === "retour").length;
  if (!Q.fini) {
    Q.fini = true;
    if (!Q.essai) {
      if (typeof noterFinChemin === "function") noterFinChemin("terrain");
      if (finaleFaite(t, nom)) gainFinaleRejoueeProg(t, nom);   // +1, une fois par jour, comme une finale rejouée
      else {
        suivi.finales = suivi.finales || {}; suivi.finales[rctCle(t, nom)] = true; Q.gagne = true;
        if (typeof lieuSelTerr !== "undefined") lieuSelTerr = null;
      }
      const s = suivi.quizz && suivi.quizz[rctCle(t, nom)]; if (s) s.fini = Date.now();
      sauvegarder();
      if (typeof afficherStats === "function") afficherStats();
      if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
    }
    rctSon("badge");
  }
  const T = Q.essai ? null : rctRare(t, nom);
  if (T && Q.gagne) noterRareAnnoncee({ t, c: Q.c });
  qzEcran(Q, "", `<div class="qz-fin">${n ? `<p class="qz-score">${n} sur 9</p>` : ""}<h1>${echapper(qzPhrase(t, nom, n))}</h1>${premiers && premiers < n ? `<p class="qz-dont">${rdOui() ? "" : "dont "}${premiers} du premier coup</p>` : ""}
    <div class="qz-neuf">${Q.jouees.map((x, i) => `<button type="button" data-animal="${i}"${x.etat === "premier" && !rdOui() ? ` class="premier"` : ""} aria-label="${echapper(rctNom(especeParNom(x.q.e)))}${x.etat === "premier" ? ", trouvé du premier coup" : ""} : voir sa page">${qzPortrait(especeParNom(x.q.e))}</button>`).join("")}</div>
    ${T && !rdOui() ? `<p class="qz-rare"><b>Une espèce rare vit ici.</b> ${Q.gagne ? "Sa piste vient de s'ouvrir." : "Sa piste est ouverte."}</p>` : ""}</div>`);
  if (T && rdOui()) rctSuite("Continuer", () => flRare(Q, T));   // R695 (9A) : le résultat seul, puis une page pour l'animal rare (92)
  else if (T) {
    rctSuite("Suivre sa piste", () => { qz = null; ouvrirLieu(t, nom); qzGains(Q); ouvrirPisteTresor(T); });   // les gains se disent quand la piste se referme
    rctQ(".rct-pied").insertAdjacentHTML(rdOui() ? "afterbegin" : "beforeend", `<button type="button" class="rct-lien qz-tard">Plus tard</button>`);
    rctQ(".qz-tard").onclick = ev => { if (!rctTrop(ev)) qzQuitter(); };
  } else rctSuite(!Q.essai && flAFeter(t, nom) ? "Continuer" : texteRetourLieu(nom), qzQuitter);
  rctZone().querySelectorAll("[data-animal]").forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    if (typeof retourPageSuivant !== "undefined") retourPageSuivant = { texte: "← Le quizz", action: () => { montrer("rct"); qz = Q; qzFin(); } };
    ouvrirPageEspece(especeParNom(Q.jouees[b.dataset.animal].q.e)); window.scrollTo(0, 0);
  });
}
function qzGains(Q) {   // en bulle, une seule fois, au retour sur le lieu, comme pour une rencontre
  if (!Q.fini || Q.essai || Q.dit) return;
  Q.dit = true;
  const n = empreintesTotal() - Q.avant, m = medailleLieu(Q.t, Q.c), dit = [];
  if (m > Q.medaille && MEDAILLES_LIEU[m]) dit.push(MEDAILLES_LIEU[m].titre);
  if (n > 0) dit.push(`+ ${n} empreinte${n > 1 ? "s" : ""}`);
  qzBulle = { t: Q.t, nom: Q.nom, texte: dit.join(" · ") };
}
function qzDire(t, nom) {   // la page du lieu est là, rien ne la recouvre
  if (!qzBulle || qzBulle.t !== t || qzBulle.nom !== nom || document.documentElement.classList.contains("piste-ouverte")) return;
  const b = qzBulle; qzBulle = null;
  if (b.texte) afficherBulle(b.texte);
  setTimeout(() => { if (typeof verifierOuverture === "function") verifierOuverture(); }, 500);
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 700);
}
function qzQuitter() {
  const Q = qz; arreterCri(); qz = null;
  if (!Q) { montrer("maison"); return; }
  qzGains(Q);
  if (Q.essai && !chapitreOuvert(Q.t, Q.c)) montrer("accueil"); else ouvrirLieu(Q.t, Q.nom);
}

// ---- Le mot « finale » (R544) : dans ces lieux, c'est le quizz ----
function qzMotsTexte(s) {
  return String(s).replace(/finale du lieu : elle/g, "quizz du lieu : il").replace(/\bla finale\b/g, "le quizz").replace(/\bLa finale\b/g, "Le quizz").replace(/finale faite/g, "quizz joué").replace(/\bla (?=quizz)/g, "le ").replace(/\bFinale\b/g, "Quizz").replace(/\bfinale\b/g, "quizz");
}
//   nom : seulement les textes proches du nom de ce lieu (une liste où d'autres lieux gardent leur finale)
function qzMots(racine, nom) {
  if (!racine) return;
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), pres = n => { let p = n.parentElement; for (let i = 0; p && i < 4; i++, p = p.parentElement) if (p.textContent.includes(nom)) return p.textContent.length < 400; return false; };
  while (w.nextNode()) { const n = w.currentNode; if (/finale/i.test(n.data) && (!nom || pres(n))) n.data = qzMotsTexte(n.data); }
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return f.call(this, a, ...x); }; };
  const nomDe = c => (c && c.nom) || "", ici = (t, c) => qzActif(t, nomDe(c));
  env("montrer", function (a, vue, ...y) { if (vue === "rct") { const b = document.getElementById("bulle"); if (b) b.classList.remove("visible"); }   // R557 : la bulle des gains ne recouvre plus le titre de l'écran suivant
    if (vue !== "rct") qz = null; return a.call(this, vue, ...y); });
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!qz);
  env("presenterFamillesEnAttente", (a, ...y) => { if (!qz) return a(...y); });
  // R544 : tous les chemins vers la finale mènent au quizz ; sa planche des liens ne se montre plus (les liens trouvés restent sur les pages des animaux)
  env("lancerFinaleSortie", (a, t, nom, essai, ...y) => qzActif(t, nom) ? lancerQuizz(t, nom, essai) : a(t, nom, essai, ...y));
  env("ouvrirPlanche", (a, t, nom, ...y) => qzActif(t, nom) ? lancerQuizz(t, nom) : a(t, nom, ...y));
  env("essayerFinale", (a, nom) => { const r = a(nom); return qz && qz.essai ? qzMotsTexte(r) : r; });
  // L'espèce rare : après le quizz, quel que soit le score ; déjà trouvée, elle le reste
  env("pisteOuverte", (a, T) => a(T) && (!T || !qzActif(T.territoire, T.lieu) || finaleFaite(T.territoire, T.lieu) || tresorTrouve(T)));
  env("rareAAnnoncer", (a, S, ...y) => S && S.x && qzActif(S.x.territoire, S.x.chapitre) ? null : a(S, ...y));   // l'écran de fin du quizz l'annonce
  env("fermerPisteTresor", function (a, ...y) { const r = a.apply(this, y); if (qzBulle && typeof lieuAffiche !== "undefined" && lieuAffiche) setTimeout(() => { if (lieuAffiche) qzDire(lieuAffiche.t, lieuAffiche.nom); }, 300); return r; });
  // La page du lieu : un seul bouton, « Le quizz des Monts d'Arrée » ; joué, il se rejoue
  env("rctHtmlSignes", (a, t, nom) => {
    const h = a(t, nom); if (!qzActif(t, nom)) return h;
    if (!finaleFaite(t, nom)) return h.replace("<b>La finale du lieu</b>", `<b>${echapper(qzTitre(t, nom))}</b>`);
    if (rctSignes(t, nom).length) return h;   // une ancienne partie, finale faite : les pistes d'abord
    return h.replace(`<section class="rct-ouv courte">`, `<section class="rct-ouv">`).replace(`<div class="rct-signes">`, `<div class="rct-signes"><button type="button" class="rct-signe" id="rct-finale"><b>Rejouer le quizz</b></button>`);
  });
  env("dessinerPageLieu", function (a, ...y) {
    const r = a.apply(this, y), l = lieuAffiche, z = document.getElementById("vue-lieu");
    if (z && l && !l.site && !l.finale && qzActif(l.t, l.nom)) { const f = z.querySelector("#exp-finale"); if (f) f.classList.add("cache"); qzMots(z); setTimeout(() => qzDire(l.t, l.nom), 250); }
    return r;
  });
  // L'Accueil, la carte, les listes de lieux, les défis
  env("suiteFinaleChemin", (a, t, c) => { const s = a(t, c); if (!s || !ici(t, c)) return s; const q = qzTitre(t, c.nom); return { ...s, eti: rctMotsTexte(s.eti), titre: q, court: q.replace(/^Le/, "le"), sous: `${c.nom} · neuf cartes à jouer` }; });
  env("texteCarteSuite", (a, s) => { const r = a(s); return s && s.genre === "finale" && qzActif(s.t, s.lieu) ? { ...r, sous: `${s.titre} · neuf cartes à jouer` } : r; });
  env("suiteDuLieu", (a, t, c, ...y) => { const s = a(t, c, ...y); return s && s.texte && ici(t, c) ? { ...s, texte: qzMotsTexte(s.texte) } : s; });
  env("suiteApresExpedition", (a, x, ...y) => { const s = a(x, ...y); return s && s.texte && x && qzActif(x.territoire, x.chapitre) ? { ...s, texte: qzMotsTexte(s.texte) } : s; });
  const parDom = h => typeof h === "string" && /finale/i.test(h) ? taDom(h, r => { qzMots(r); r.querySelectorAll("[title]").forEach(n => { n.title = qzMotsTexte(n.title); }); }) : h;
  for (const f of ["phraseMedaille", "sentierLieu", "barreLieuListe", "blocMedailleLieu", "carteLieu"]) env(f, (a, t, c, ...y) => { const h = a(t, c, ...y); return ici(t, c) ? parDom(h) : h; });
  const lieuxQz = () => !RENCONTRE ? [] : RENCONTRE_LIEUX.map(k => [k.slice(0, k.indexOf("|")), k.slice(k.indexOf("|") + 1)]).filter(([t, nom]) => qzActif(t, nom));
  env("majTerrMobile", function (a, ...y) { const r = a.apply(this, y); for (const [, nom] of lieuxQz()) qzMots(document.getElementById("terr-m"), nom); return r; });
  env("dessinerAtlasTerritoire", function (a, zone, ...y) { const r = a.call(this, zone, ...y); for (const [, nom] of lieuxQz()) qzMots(zone, nom); return r; });
  env("histoireEspece", (a, e, ...y) => { const l = a(e, ...y); return RENCONTRE && Array.isArray(l) ? l.map(n => n && qzActif(n.territoire, n.lieu) ? Object.fromEntries(Object.entries(n).map(([k, v]) => [k, typeof v === "string" && k !== "expedition" ? qzMotsTexte(v) : v])) : n) : l; });
  if (typeof SORTES_DEFI !== "undefined") {
    const D = SORTES_DEFI, dans = d => { const c = d && d.lieu && CHAPITRES.find(x => x.nom === d.lieu); return !!c && qzActif(c.territoire, c.nom) ? c : null; };
    const enDefi = (sorte, champ, f) => { const a = D[sorte] && D[sorte][champ]; if (a) D[sorte][champ] = (...x) => f(a, ...x); };
    enDefi("finale", "texte", (a, d) => { const c = dans(d); return c ? `Jouer ${qzTitre(c.territoire, c.nom).replace(/^Le/, "le")}` : a(d); });
    enDefi("liens", "texte", (a, d) => { const c = dans(d); return c ? `Jouer ${qzTitre(c.territoire, c.nom).replace(/^Le/, "le")}` : a(d); });   // un défi d'avant, gardé dans la partie
    enDefi("liens", "creer", (a, ...x) => { for (let i = 0; i < 12; i++) { const d = a(...x); if (!d || !dans(d)) return d; } return null; });
    enDefi("liens", "mesure", (a, t, d) => { const c = dans(d); return c && ((suivi.quizz || {})[rctCle(c.territoire, c.nom)] || {}).fini ? d.but : a(t, d); });
  }
  // La page d'un animal : les liens trouvés ici restent ; plus de liens « à découvrir » dans une finale qui n'existe plus
  env("liensFinalesDe", (a, e) => { const r = a(e); return { ...r, reste: r.reste.filter(l => !qzActif(l.t, l.lieu)) }; });
  env("rangFinales", (a, e) => { const h = a(e); if (!h || !RENCONTRE) return h; const f = liensFinalesDe(e); return f.trouves.length && f.trouves.every(l => qzActif(l.t, l.lieu)) ? h.replace("Trouvés en finale", "Liens trouvés") : h; });
})();
