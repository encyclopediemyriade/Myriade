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
//   QUIZZ_LIEU = false : la finale tissée (86) revient.
// ==================================================================
let QUIZZ_LIEU = true;
const QZ_CARTES = {   // le titre, la ligne, la photo recadrée : ce qu'elle montre, son auteur, sa licence, sa source (« À propos »)
  oeil: { titre: "Un détail", ligne: "À qui appartient-il ?", photos: [["geai_des_chenes", "Geai des chênes", "Luc Viatour", "CC BY-SA 3.0"]] },
  table: { titre: "À table", ligne: "Qui mange quoi ?", photos: [["muscardin", "Muscardin", "Danielle Schwarz", "CC BY-SA 3.0"]] },
  vf: { titre: "Vrai ou faux", ligne: "Un fait étonnant.", photos: [["martin_pecheur_d_europe_2", "Martin-pêcheur d'Europe", "Alexis Lours", "CC BY 4.0"]] },
  voix: { titre: "Une voix", ligne: "À reconnaître à l'oreille.", photos: [["rainette_verte_2", "Rainette verte", "Christian Fischer", "CC BY-SA 3.0"]] },
  jour: { titre: "Le jour", ligne: "Que fait-il au grand soleil ?", photos: [["paysage_foret_plaine_2", "Forêt en automne", "Romain Perrot", "CC BY-SA 4.0"]] },
  touche: { titre: "À toucher", ligne: "Un détail à trouver du doigt.", photos: [["lezard_vert_occidental", "Lézard vert occidental", "Mariomassone", "CC BY-SA 4.0"]] },
  qui: { titre: "Qui suis-je ?", ligne: "Un animal parle de lui.", photos: [["grand_duc_d_europe_2", "Grand-duc d'Europe", "Ulrich Schaub", "CC BY-SA 4.0"]] },
  saison: { titre: "La saison", ligne: "Tout change dans l'année.", photos: [["lagopede_alpin", "Lagopède alpin, l'été", "Hobbyfotowiki", "CC0"], ["lagopede_alpin_2", "Lagopède alpin, l'hiver", "Christoph Moning", "CC BY 4.0"]] },
  pluie: { titre: "Le temps", ligne: "Brume, pluie ou soleil.", photos: [["element_gros_arbres", "Sous-bois dans la brume", "Dietmar Rabich", "CC BY-SA 4.0"]] },
};
const QZ_THEMES_MIN = 7, QZ_FORME_MAX = 2, QZ_TOURNE = 290;
const qzPhoto = theme => `Images/cartes/c_${theme}.jpg`;
function qzQuestions(t, nom) { return (typeof RENCONTRE_QUIZZ !== "undefined" && RENCONTRE_QUIZZ[rctCle(t, nom)]) || []; }
function qzActif(t, nom) { return QUIZZ_LIEU && typeof rctActif === "function" && rctActif(t, nom) && qzQuestions(t, nom).length > 0; }
// Le nom du lieu dans une phrase : voix.js (« des monts d'Arrée »), avec les majuscules de son vrai nom
function qzNomLieu(t, nom, cas) { const l = typeof voixLieu === "function" && voixLieu(t, nom); return l && l[cas] ? l[cas].replace(new RegExp(nom.replace(/[^\p{L}\d]/gu, "."), "i"), nom) : cas === "de" ? deLieu(nom) : nom; }
function qzTitre(t, nom) { return `Le quizz ${qzNomLieu(t, nom, "de")}`; }

// ---- Le tirage ----
//   Une question par animal : les moins jouées d'abord, puis le plus de thèmes différents, puis le hasard ; au plus deux cartes de la
//   même forme, pour que les trois cartes de la main ne se ressemblent jamais toutes. Sans le son, « Une voix » n'est pas tirée.
function qzVus(t, nom) { const q = suivi.quizz = suivi.quizz || {}, k = rctCle(t, nom), z = q[k] = q[k] || {}; return (z.vus = z.vus || {}); }
function qzTirer(t, nom, sansVoix) {
  const vus = ((suivi.quizz || {})[rctCle(t, nom)] || {}).vus || {}, tous = qzQuestions(t, nom).filter(q => !(sansVoix && q.f === "cri"));
  const par = rctSorties(t, nom).map(x => melanger(tous.filter(q => q.e === x.rencontre.espece))).filter(l => l.length);
  let mieux = null;
  const essayer = (themesMin, formeMax) => {
    const pris = [], th = {}, fo = {}; let nbT = 0;
    const aller = (i, cout) => {
      if (mieux && cout > mieux.cout) return;
      if (nbT + par.length - i < themesMin) return;
      if (i === par.length) { const m = { cout, nbT, sort: Math.random(), l: pris.slice() }; if (!mieux || cout < mieux.cout || (cout === mieux.cout && (nbT > mieux.nbT || (nbT === mieux.nbT && m.sort > mieux.sort)))) mieux = m; return; }
      for (const q of par[i]) {
        if ((fo[q.f] || 0) >= formeMax) continue;
        const neuf = !th[q.t]; th[q.t] = (th[q.t] || 0) + 1; fo[q.f] = (fo[q.f] || 0) + 1; if (neuf) nbT++; pris.push(q);
        aller(i + 1, cout + (vus[q.id] || 0));
        pris.pop(); if (neuf) nbT--; th[q.t]--; fo[q.f]--;
      }
    };
    aller(0, 0);
  };
  essayer(QZ_THEMES_MIN, QZ_FORME_MAX); if (!mieux) essayer(1, 99);
  return melanger(mieux.l);
}

// ---- La partie ----
let qz = null;   // { t, nom, essai, main: [trois cartes], pile, jouees, neuves: [places], cours, S, fini, gagne, avant, medaille }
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
  qz = { t, nom, c, essai, main: [null, null, null], pile: l, jouees: [], neuves: [], S: { essai }, sansVoix, avant: empreintesTotal(), medaille: medailleLieu(t, c) };
  rctCharger([...l.map(x => qzPhoto(x.q.t)), ...l.flatMap(x => [x.q.img, x.q.apres]).filter(Boolean).map(srcEcran), ...l.map(x => rctPetite(photoEsp(especeParNom(x.q.e))))]);
  for (const x of l) if (x.q.f === "cri") { const a = new Audio(), partie = qz; a.preload = "auto"; a.onerror = () => { if (qz === partie) qzSansSon(); }; a.src = x.q.cri; }   // un cri illisible : sa carte s'en va
  qzRemplir(); qzMain();
}
// Les places vides de la main : la première carte du paquet qui ne donne ni trois fois la même forme, ni deux fois le même thème
function qzRemplir() {
  qz.neuves = [];
  for (let i = 0; i < 3; i++) {
    if (qz.main[i]) continue;
    const la = qz.main.filter(Boolean), forme = x => la.length < 2 || !la.every(y => qzVue(y).f === qzVue(x).f), autre = x => !la.some(y => y.q.t === x.q.t);
    const x = qz.pile.find(y => forme(y) && autre(y)) || qz.pile.find(forme);
    if (x) { qz.pile.splice(qz.pile.indexOf(x), 1); qz.main[i] = x; qz.neuves.push(i); }
  }
}
// Le son manque : chaque « Une voix » pas encore jouée devient une autre question du même animal
function qzSansSon() {
  qz.sansVoix = true;
  const toutes = [...qz.main, ...qz.pile].filter(Boolean), vus = ((suivi.quizz || {})[rctCle(qz.t, qz.nom)] || {}).vus || {};
  for (const x of toutes) if (!x.etat && x.q.f === "cri" && !(x === qz.cours && qz.repondu)) {
    const themes = toutes.filter(y => y !== x).map(y => y.q.t);
    const l = melanger(qzQuestions(qz.t, qz.nom).filter(q => q.e === x.q.e && q.f !== "cri")).sort((a, b) => themes.includes(a.t) - themes.includes(b.t) || (vus[a.id] || 0) - (vus[b.id] || 0));
    if (!l.length) continue;
    x.q = l[0]; if (x === qz.cours) qzQuestion(x); else if (!qz.cours && !qz.fini) { qz.neuves = []; qzMain(); }
  }
}
function qzEcran(html, cl) {
  const z = rctZone(); arreterCri(); z.classList.remove("noir"); z.innerHTML = html; z.classList.toggle("qz-tient", cl === "main");
  z.querySelector("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) qzQuitter(); };
  rctEnsemble(z.querySelector(".rct-corps, .qz-main")); window.scrollTo(0, 0);
}
const QZ_RETOUR = `<button type="button" id="rct-quitter" aria-label="Quitter le quizz">←</button>`;
const qzNom = e => rctNom(e).replace(/ (d'Europe|européen|élaphe|tachetée)$/, "");   // sous un petit portrait : « Le blaireau »
const qzPortrait = e => imgMini(photoEsp(e), e.nom_courant);

// 1. La main : trois grandes cartes, neuf petites places en bas
function qzMain() {
  qz.cours = null; qz.repondu = false;
  const h = qz.main.map((x, i) => ({ x, i })).filter(y => y.x), n = qz.jouees.length, reviennent = h.every(y => y.x.etat === "rate");
  qzEcran(`<div class="rct-tete qz-tete">${QZ_RETOUR}<h1>${reviennent ? (h.length > 1 ? "Celles‑ci reviennent" : "Celle‑ci revient") : "Quelle carte jouez‑vous ?"}</h1></div>
    <div class="qz-main">${h.map(({ x, i }) => { const c = QZ_CARTES[x.q.t]; return `<button type="button" class="qz-carte${qz.neuves.includes(i) ? " arrive" : ""}" data-carte="${i}"><img src="${qzPhoto(x.q.t)}" alt=""><span><b>${echapper(c.titre)}</b><small>${x.etat === "rate" ? "Une seconde chance." : echapper(c.ligne)}</small></span></button>`; }).join("")}</div>
    <div class="qz-places" role="img" aria-label="${n} carte${n > 1 ? "s" : ""} jouée${n > 1 ? "s" : ""} sur 9">${Array.from({ length: 9 }, (_, i) => qz.jouees[i] ? `<i class="pris">${qzPortrait(especeParNom(qz.jouees[i].q.e))}</i>` : "<i></i>").join("")}</div>`, "main");
  const B = [...rctZone().querySelectorAll("[data-carte]")];
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || qz.cours) return;
    const x = qz.main[b.dataset.carte], partie = qz; qz.cours = x;
    if (rctCalme()) { qzQuestion(x); return; }
    b.classList.add("tourne"); setTimeout(() => { if (qz === partie && b.isConnected) qzQuestion(x); }, QZ_TOURNE);
  });
}

// 2. La question : la photo de la carte en bandeau, la question, les réponses ; puis l'explication et « Carte suivante »
function qzQuestion(x) {
  const q = x.q, v = qzVue(x), f = v.f, retour = x.etat === "rate"; qz.cours = x; qz.repondu = false;
  const l = (v.r || []).map((r, i) => ({ r, bon: i === v.ok, e: v.noms ? especeParNom(r) : null })), R = f === "vf" || f === "saisons" ? l : melanger(l), bon = R.findIndex(y => y.bon);
  const titre = `<h1 class="rct-qg">${echapper(v.q)}</h1>`, texte = y => echapper(y.e ? rctNom(y.e) : y.r);
  const reponses = f === "portraits" ? `<div class="rct-deux qz-trois">${R.map((y, i) => `<button type="button" data-i="${i}">${imgMini(photoEsp(y.e), "")}<span>${echapper(qzNom(y.e))}</span></button>`).join("")}</div>`
    : `<div class="rct-choix${f === "vf" || f === "saisons" ? " rct-ouinon" : ""}">${R.map((y, i) => `<button type="button" class="rct-rep" data-i="${i}">${texte(y)}</button>`).join("")}</div>`;
  const corps = f === "toucher" ? `${titre}<button type="button" class="rct-photo" style="aspect-ratio:${q.ratio}" aria-label="La photo : touchez le détail"><span class="rct-zoom">${rctImg(q.img, "")}</span></button>`
    : `${f === "photo" ? `<div class="rct-cadre qz-cadre"><img src="${srcEcran(q.img)}" onerror="if (this.src.includes('/moy/')) this.src='${q.img}'" alt="Un détail de la photo d'un animal" style="${rctCadre(q.cadre)}"></div>` : f === "cri" ? `<div class="rct-ecoute">${boutonEcoute(q.cri, { taille: "moyen", texte: "Écouter" })}</div>` : ""}${titre}${reponses}${f === "cri" ? `<button type="button" class="rct-lien qz-sans-son">Pas de son ?</button>` : ""}`;
  qzEcran(`<div class="qz-bande"><img src="${qzPhoto(q.t)}" alt="">${QZ_RETOUR}<b>${echapper(QZ_CARTES[q.t].titre)}</b></div><div class="rct-corps qz-corps" aria-live="polite">${corps}<div class="rct-ex" role="status"></div></div><div class="rct-pied"></div>`, "question");
  const fini = ok => {
    qz.repondu = true; qzNoter(x, ok, retour);
    const lien = rctQ(".qz-sans-son"), cadre = rctQ(".qz-cadre img"); if (lien) lien.remove(); if (cadre) cadre.style.transform = "none";
    if (q.apres) { rctQ(".rct-ex").insertAdjacentHTML("beforebegin", rctImg(q.apres, q.e, "rct-ph qz-apres")); }
    rctSon(ok ? "bonne" : "mauvaise"); rctDire((f === "vf" ? `${v.r[v.ok]}. ` : "") + q.x);
    rctSuite(qz.main.some(Boolean) || qz.pile.length ? "Carte suivante" : "Voir le résultat", () => { if (qz.main.some(Boolean)) qzMain(); else qzFin(); });
    rctAmener(rctQ(".rct-ex"));
  };
  if (f === "toucher") { qzToucher(q, fini); return; }
  if (f === "cri") { rctQ(".ecoute").onclick = ev => toucherEcoute(ev.currentTarget); rctQ(".qz-sans-son").onclick = ev => { if (!rctTrop(ev)) qzSansSon(); }; }
  const B = rctBoutons();
  B.forEach((b, i) => b.onclick = ev => { if (rctTrop(ev) || qz.repondu) return; rctMarquer(B, bon, i); fini(i === bon); });
}
// Un détail à toucher : deux essais, une aide entre les deux ; puis il se montre
function qzToucher(q, fini) {
  const b = rctQ(".rct-photo"), zoom = rctQ(".rct-zoom"), [g, h, d, bas] = q.zone; let n = 0;
  const rond = (x, y, cl) => { zoom.querySelectorAll(".rct-rond").forEach(i => i.remove()); zoom.insertAdjacentHTML("beforeend", `<i class="rct-rond ${cl}" style="left:${x}%;top:${y}%"></i>`); };
  b.onclick = ev => {
    if (qz.repondu || rctTrop(ev)) return;
    const r = b.getBoundingClientRect(), x = 100 * (ev.clientX - r.left) / r.width, y = 100 * (ev.clientY - r.top) / r.height;
    const trouve = !!ev.detail && x >= g && x <= d && y >= h && y <= bas;   // au clavier, on ne peut pas viser : le détail se montre
    if (!trouve && ev.detail && !n++) { rond(x, y, "x"); rctDire(q.aide); return; }
    b.disabled = true; rond(q.rond[0], q.rond[1], trouve ? "ok" : "juste"); fini(trouve);
  };
}
// Une réponse : la carte quitte la main ; ratée la première fois, elle va au bout du paquet. Ce qu'elle apprend au carnet : la règle de la finale
//   (45, 39, 12) ; « connu » (65) : seulement un animal reconnu du premier coup (un détail, une voix, « Qui suis-je ? »).
function qzNoter(x, ok, retour) {
  const { t, nom, essai } = qz, q = x.q, e = especeParNom(q.e);
  x.etat = ok ? (retour ? "retour" : "premier") : retour ? "perdu" : "rate";
  qz.main[qz.main.indexOf(x)] = null;
  if (!retour) qz.jouees.push(x);
  if (x.etat === "rate") qz.pile.push(x);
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
  qzEcran(`${QZ_RETOUR}<div class="rct-corps qz-fin">${n ? `<p class="qz-score">${n} sur 9</p>` : ""}<h1>${echapper(qzPhrase(t, nom, n))}</h1>${premiers && premiers < 9 ? `<p class="qz-dont">dont ${premiers} du premier coup</p>` : ""}
    <div class="qz-neuf">${Q.jouees.map((x, i) => `<button type="button" data-animal="${i}"${x.etat === "premier" ? ` class="premier"` : ""} aria-label="${echapper(rctNom(especeParNom(x.q.e)))}${x.etat === "premier" ? ", trouvé du premier coup" : ""} : voir sa page">${qzPortrait(especeParNom(x.q.e))}</button>`).join("")}</div>
    ${T ? `<p class="qz-rare"><b>Une espèce rare vit ici.</b> ${Q.gagne ? "Sa piste vient de s'ouvrir." : "Sa piste est ouverte."}</p>` : ""}</div><div class="rct-pied"></div>`, "fin");
  if (T) {
    rctSuite("Suivre sa piste", () => { qz = null; ouvrirLieu(t, nom); qzGains(Q); ouvrirPisteTresor(T); });   // les gains se disent quand la piste se referme
    rctQ(".rct-pied").insertAdjacentHTML("beforeend", `<button type="button" class="rct-lien qz-tard">Plus tard</button>`);
    rctQ(".qz-tard").onclick = ev => { if (!rctTrop(ev)) qzQuitter(); };
  } else rctSuite(texteRetourLieu(nom), qzQuitter);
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
  env("montrer", function (a, vue, ...y) { if (vue !== "rct") { qz = null; const z = rctZone(); if (z) z.classList.remove("qz-tient"); } return a.call(this, vue, ...y); });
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
