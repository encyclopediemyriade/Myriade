// ==================================================================
// 41. « QUI SUIS-JE ? » — un jeu du carnet (étape R352, 29/11/2026)
// ==================================================================
// Choix 7A (« Qui suis-je ? » : Espèce mystère et Portrait-robot réunis) et choix d'Aubin « Jeux du carnet · série 1 · 3A ».
//   • Une partie = 5 espèces. Pour chacune, 6 noms (l'espèce et 5 autres, de la même famille d'abord), sans photo.
//   • Les indices arrivent un à un, toujours dans le même ordre (réponse déjà donnée à Aubin) :
//       Où · Sa taille · Quand · Ce qu'il mange · Ses traces · Son signe, puis Sa photo en secours.
//     Un indice qui n'écarte aucune espèce de plus est sauté. Chaque indice montré écarte au moins une espèce de plus ;
//     avec son signe, il n'en reste qu'une (le plateau est choisi pour cela). On ne peut écarter que sur une vraie
//     contradiction (les règles de Me tester, 27 : R284-R285 ; « Son signe » = un repère de sa page que la carte ou la
//     fiche de l'autre espèce contredit, comme « Le repère » de Me tester).
//   • On touche un nom dès qu'on pense savoir. Un nom faux se barre et l'indice suivant vient. Points : 5 au 1er indice,
//     4 au 2e… 1 au moins, 1 avec la photo ; 0 si l'on passe. Record = le total d'une partie (25 au plus).
//   • Espèce mystère (les indices) et Portrait-robot (le signe vient des repères du portrait) s'y fondent ; leur code reste (08).
//   • Rien ne s'écrit sur les pages. Au carnet, les espèces trouvées comptent pour le badge Détective (statsJeux.indices).
// Le jeu a son écran (#vue-quisuisje) et son état (qsj).
const QSJ_ESPECES = 5;
const QSJ_NOMS = 6;
const QSJ_MINIMUM = 6;
const ORDRE_QSJ = ["ou", "taille", "quand", "mange", "traces", "signe"];
// R371 : la case de la page que chaque indice fait connaître ; la taille (comparée), les traces (parfois une autre case que celle
//   de la page) et le signe (il sert à reconnaître : terrain) n'écrivent rien
const CASE_INDICE_QSJ = { ou: "milieu_principal", quand: "activite", mange: "regime_alimentaire_type" };
const ETIQ_QSJ = { ou: "Où", taille: "Sa taille", quand: "Quand", mange: "Ce qu'il mange", traces: "Ses traces", signe: "Son signe", photo: "Sa photo" };
let qsj = null;

JEUX.quisuisje = { nom: "Qui suis-je ?", detail: `${QSJ_ESPECES} espèces` };
PICTOS.quisuisje = '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.8v.6"/><circle cx="12" cy="16.9" r=".9"/>';
REGLES_ARCADE.quisuisje = `Une espèce se cache parmi six noms. Les indices arrivent un à un, toujours dans le même ordre : où elle vit, sa taille, quand on la voit, ce qu'elle mange, ses traces, son signe ; sa photo en dernier secours. ${QSJ_ESPECES} espèces par partie.`;
REGLES_COURTES.quisuisje = "Six noms, des indices un à un : qui est-ce ?";

function etatQsj() {
  if (typeof jeuArcade !== "undefined" && jeuArcade) return etatArcade("quisuisje");
  suivi.quiSuisJe = suivi.quiSuisJe || {};
  return suivi.quiSuisJe;
}
// Les noms qu'on peut proposer : au carnet, les espèces reconnues ; en mode arcade, toutes ; toujours avec une photo (le secours)
function especesQsj(especes) { return especes.filter(e => estRenseigne(e.photo) && (modeCaddie() || estReconnue(e))); }   // (= jouableEnJeu, 27, qui se charge après le premier dessin du carnet)
function possibiliteQuiSuisJe(especes) {
  const n = especesQsj(especes).length;
  if (n >= QSJ_MINIMUM) return { possible: true };
  const m = QSJ_MINIMUM - n;
  return { possible: false, raison: `encore ${m} espèce${m > 1 ? "s" : ""} à rencontrer` };
}

// Ce qu'il mange : seuls s'excluent les mangeurs de plantes et les mangeurs d'animaux (un omnivore, un détritivore,
//   un filtreur n'écartent personne et ne sont écartés par personne)
const MANGE_PLANTES = ["herbivore", "granivore"], MANGE_ANIMAUX = ["carnivore", "insectivore", "piscivore", "suceur de sang"];
function regimeQsj(e) { const v = lireCase(e, "regime_alimentaire_type"); return v ? minuscule(sansPoint(v)) : ""; }
function mangeExclu(a, b) {
  return (MANGE_PLANTES.includes(a) && MANGE_ANIMAUX.includes(b)) || (MANGE_ANIMAUX.includes(a) && MANGE_PLANTES.includes(b));
}
// Les indices d'une espèce face à des autres (exclus : toutes les espèces du plateau, pour la taille comparée)
// Chaque indice : { cle, texte, sep(o) } ; sep(o) = l'indice contredit vraiment l'espèce o (elle est écartée)
function indicesQsj(e, exclus) {
  const l = [];
  const milieu = lireCase(e, "milieu_principal");
  if (milieu) l.push({ cle: "ou", texte: majuscule(milieu), sep: o => separeParIndice(e, { etiq: "Où" }, o, exclus) });
  const t = tailleComparee(e, exclus);
  if (t) l.push({ cle: "taille", texte: t, sep: o => separeParIndice(e, { etiq: "Taille", taille: true }, o, exclus) });
  const act = lireCase(e, "activite");
  if (act && momentsActivite(act).length) l.push({ cle: "quand", texte: majuscule(act), sep: o => activitesExclues(act, lireCase(o, "activite")) });
  const reg = regimeQsj(e);
  if (reg && regimeSimple(reg)) l.push({ cle: "mange", texte: majuscule(regimeSimple(reg)), sep: o => mangeExclu(reg, regimeQsj(o)) });
  const tr = traceDefi(e);
  if (tr) l.push({ cle: "traces", texte: tr, sep: o => separeParIndice(e, { etiq: "Indice de présence" }, o, exclus) });
  for (const x of reperesInterrogeables(e))   // les signes possibles (on choisit plus bas celui qui écarte le plus)
    l.push({ cle: "signe", texte: majuscule(x.texte), sep: o => !!reperesDe(o) && repereContredit(x, o) && !repereCommun(x, o) });
  // jamais un indice qui dirait le nom de l'espèce ou celui d'une autre du plateau
  return l.filter(i => !texteDitNom(i.texte, e) && !exclus.some(o => o !== e && texteDitNom(i.texte, o)));
}
// La suite des indices montrés, dans l'ordre fixe : chacun écarte au moins une espèce de plus ; null si, après son signe,
//   il reste encore une autre espèce possible
function suiteQsj(e, autres) {
  const tous = indicesQsj(e, [e, ...autres]);
  let reste = autres.slice();
  const suite = [];
  for (const cle of ORDRE_QSJ) {
    if (!reste.length) break;
    const cands = tous.filter(i => i.cle === cle).map(i => ({ i, ec: reste.filter(o => i.sep(o)) })).filter(z => z.ec.length);
    if (!cands.length) continue;                              // n'écarte personne de plus : sauté
    cands.sort((a, b) => b.ec.length - a.ec.length);          // (le signe : celui qui écarte le plus)
    const z = cands[0];
    suite.push({ cle, texte: z.i.texte, ecarte: z.ec.map(o => o.nom_courant) });
    reste = reste.filter(o => !z.ec.includes(o));
  }
  return reste.length ? null : suite;
}
// Le plateau d'une espèce : 5 autres noms, de la même famille d'abord ; on garde le plateau où il faut le plus d'indices
//   (au moins 2 si possible : jamais tout écarté d'un coup quand on peut l'éviter)
function plateauQsj(e, pool) {
  const autres = pool.filter(o => o !== e && o.nom_courant !== e.nom_courant);
  const prelim = indicesQsj(e, [e]);
  const separables = autres.filter(o => prelim.some(i => i.sep(o)));
  if (separables.length < QSJ_NOMS - 1) return null;
  const meme = melanger(separables.filter(o => o.onglet === e.onglet)), loin = melanger(separables.filter(o => o.onglet !== e.onglet));
  let meilleur = null;
  for (let essai = 0; essai < 24; essai++) {
    const base = essai < 16 ? melanger(meme.slice()).concat(melanger(loin.slice())) : melanger(separables.slice());
    const choix = base.slice(0, QSJ_NOMS - 1);
    if (choix.length < QSJ_NOMS - 1) break;
    const suite = suiteQsj(e, choix);
    if (!suite) continue;
    if (!meilleur || suite.length > meilleur.suite.length) meilleur = { autres: choix, suite };
    if (meilleur.suite.length >= 3) break;
  }
  return meilleur;
}

function lancerQuiSuisJe() {
  const d = defiJeux();
  if (!d) { afficherBulle("Aucune espèce avec ce choix"); return; }
  const pool = especesQsj(d.especes);
  const etat = possibiliteQuiSuisJe(d.especes);
  if (!etat.possible) { afficherBulle(majuscule(etat.raison)); return; }
  const vues = etatQsj().vues || {};
  const ordre = melanger(pool.slice()).sort((a, b) => (vues[a.nom_courant] || 0) - (vues[b.nom_courant] || 0));
  const manches = [];
  for (const e of ordre) {
    if (manches.length >= QSJ_ESPECES) break;
    const p = plateauQsj(e, pool);
    if (p) manches.push({ espece: e, noms: melanger([e, ...p.autres]), suite: p.suite, montres: 0, photo: false, barres: [], fin: null, points: 0 });
  }
  if (!manches.length) { afficherBulle("Pas assez d'indices sur ces espèces pour l'instant"); return; }
  qsj = { manches, i: 0, score: 0, trouvees: 0 };
  if (typeof noterDepartCompteur === "function") noterDepartCompteur();   // R385 (3A)
  depuisArcade = true;
  montrer("quisuisje");
  afficherMancheQsj();
}
function valeurQsj(m) { return m.photo ? 1 : Math.max(1, 6 - m.montres); }
function enteteQsj() {
  const pts = qsj.manches.map((m, k) => `<i class="${m.fin ? (m.fin === "trouvee" ? "ok" : "ko") : ""}${k === qsj.i && !m.fin ? " cur" : ""}"></i>`).join("");
  return `<div class="cdo-haut"><button class="cdo-quitter" id="qsj-quitter">${flecheRetourJeux()}</button>`
    + `<span class="cdo-titre">Qui suis-je ? · ${Math.min(qsj.i + 1, qsj.manches.length)} / ${qsj.manches.length}</span><span class="cdo-pts">${pts}</span></div>`;
}
function ligneIndiceQsj(cle, texte, classe) {
  return `<li class="qsj-ind${classe ? " " + classe : ""}" data-cle="${cle}"><b>${ETIQ_QSJ[cle]}</b><span>${echapper(texte)}</span></li>`;
}
function afficherMancheQsj() {
  const m = qsj.manches[qsj.i];
  if (!m.montres) m.montres = 1;                              // le premier indice est donné d'office
  const zone = document.getElementById("vue-quisuisje");
  const reste = m.suite.length - m.montres;
  const bouton = m.photo ? "" : reste > 0
    ? `<button class="qsj-plus" id="qsj-plus">Indice suivant · ${ETIQ_QSJ[m.suite[m.montres].cle]}<small>trouvé${pe(m.espece).e} maintenant : ${valeurQsj(m)} point${valeurQsj(m) > 1 ? "s" : ""}</small></button>`
    : `<button class="qsj-plus" id="qsj-plus">Voir sa photo<small>en dernier secours : 1 point</small></button>`;
  zone.innerHTML = `<div class="cdo qsj">${enteteQsj()}
      <p class="cdo-q">Qui suis-je ?</p>
      <ol class="qsj-indices" id="qsj-indices">${m.suite.slice(0, m.montres).map(z => ligneIndiceQsj(z.cle, z.texte)).join("")}</ol>
      ${m.photo ? `<div class="qsj-photo">${celluleImage(m.espece, false)}<small>${ETIQ_QSJ.photo}</small></div>` : ""}
      <div class="qsj-noms" id="qsj-noms">${m.noms.map((e, k) => `<button class="qsj-nom${m.barres.includes(e.nom_courant) ? " barre" : ""}" data-k="${k}"${m.barres.includes(e.nom_courant) ? " disabled" : ""}>${echapper(e.nom_courant)}</button>`).join("")}</div>
      <p class="qsj-mot" id="qsj-mot" aria-live="polite">${m.mot || ""}</p>
      <div class="qsj-actions">${bouton}<button class="cdo-second qsj-passer" id="qsj-passer">Passer cette espèce</button></div>
      <div class="cdo-retour" id="qsj-retour"></div>
    </div>`;
  zone.querySelectorAll(".qsj-nom:not(.barre)").forEach(b => b.onclick = () => proposerQsj(m.noms[+b.dataset.k], b));
  const plus = document.getElementById("qsj-plus");
  if (plus) plus.onclick = () => { m.mot = ""; indiceSuivantQsj(m); };
  document.getElementById("qsj-passer").onclick = () => finirMancheQsj("passee");
  document.getElementById("qsj-quitter").onclick = () => { qsj = null; quitterVersJeux(); };
  if (m.montres === 1 && !m.photo && !m.barres.length) window.scrollTo(0, 0);
  if (typeof calerJeuSousPouce === "function") calerJeuSousPouce(zone, ".qsj-noms");
}
// L'indice suivant ; après le dernier, la photo ; après la photo, plus rien (false)
function indiceSuivantQsj(m) {
  if (m.montres < m.suite.length) { m.montres++; afficherMancheQsj(); return true; }
  if (!m.photo) { m.photo = true; afficherMancheQsj(); return true; }
  return false;
}
function proposerQsj(e, bouton) {
  const m = qsj.manches[qsj.i];
  if (m.fin) return;
  if (e === m.espece) { finirMancheQsj("trouvee"); return; }
  try { jouerSon("mauvaise"); } catch (err) {}
  m.barres.push(e.nom_courant);
  m.mot = `Ce n'est pas ${echapper(nomAvecArticle(e))}.${m.montres < m.suite.length || !m.photo ? " Un indice de plus." : ""}`;
  if (!indiceSuivantQsj(m)) finirMancheQsj("perdue");
}
function finirMancheQsj(fin) {
  const m = qsj.manches[qsj.i];
  m.fin = fin;
  m.points = fin === "trouvee" ? valeurQsj(m) : 0;
  qsj.score += m.points;
  if (fin === "trouvee") qsj.trouvees++;
  try { jouerSon(fin === "trouvee" ? "bonne" : "mauvaise"); } catch (err) {}
  const ec = etatQsj();
  ec.vues = ec.vues || {};
  ec.vues[m.espece.nom_courant] = (ec.vues[m.espece.nom_courant] || 0) + 1;
  // Au carnet, une espèce retrouvée compte pour le badge Détective (le compteur d'Espèce mystère, repris)
  // R371 : trouvée sans la photo, l'indice qui a fait trouver s'écrit sur sa page (chapitre « Sa vie »), au carnet seulement
  let noteQsj = "";
  if (fin === "trouvee" && !m.photo && m.montres > 0 && typeof noterDepuisJeu === "function") {
    const z = m.suite[m.montres - 1];
    noteQsj = noterDepuisJeu(m.espece, z && CASE_INDICE_QSJ[z.cle]);
  }
  if (fin === "trouvee" && !jeuArcade) { statsJeux.indices = statsJeux.indices || { parties: 0, decouvertes: 0 }; statsJeux.indices.decouvertes = (statsJeux.indices.decouvertes || 0) + 1; }
  sauvegarder();
  const zone = document.getElementById("vue-quisuisje");
  const dernier = qsj.i >= qsj.manches.length - 1;
  const n = m.suite.length;
  const mot = fin === "trouvee"
    ? (m.photo ? `Trouvé${pe(m.espece).e} avec sa photo · 1 point` : `Trouvé${pe(m.espece).e} ${m.montres === 1 ? "au 1er indice" : `au ${m.montres}e indice`} · ${m.points} point${m.points > 1 ? "s" : ""}`)
    : fin === "passee" ? "Passée · 0 point" : "Pas cette fois · 0 point";
  zone.innerHTML = `<div class="cdo qsj qsj-fin-manche">${enteteQsj()}
      <h2 class="qsj-nom-trouve">${echapper(majuscule(nomAvecArticle(m.espece)))}</h2>
      <div class="qsj-photo">${celluleImage(m.espece, false)}</div>
      <p class="qsj-resultat ${fin === "trouvee" ? "ok" : "ko"}">${mot}</p>
      ${noteQsj ? `<p class="qsj-note">${ligneNoteJeu(noteQsj)}</p>` : ""}
      <ol class="qsj-indices">${m.suite.map((z, k) => ligneIndiceQsj(z.cle, z.texte, k < m.montres ? "" : "reste")).join("")}</ol>
      <div class="cdo-retour"><button class="cdo-suivant" id="qsj-suivant">${dernier ? "Voir le résultat" : "Espèce suivante ▶"}</button></div>
    </div>`;
  document.getElementById("qsj-quitter").onclick = () => { qsj = null; quitterVersJeux(); };
  document.getElementById("qsj-suivant").onclick = () => { if (dernier) finQsj(); else { qsj.i++; afficherMancheQsj(); window.scrollTo(0, 0); } };
  window.scrollTo(0, 0);

}
function finQsj() {
  const ec = etatQsj();
  const ancien = ec.record || 0;
  ec.parties = (ec.parties || 0) + 1;
  ec.record = Math.max(ancien, qsj.score);
  statsJeux.quisuisje = statsJeux.quisuisje || { parties: 0 };
  statsJeux.quisuisje.parties = (statsJeux.quisuisje.parties || 0) + 1;
  sauvegarder();
  const max = qsj.manches.length * 5;
  const record = qsj.score > ancien && ancien > 0;
  const zone = document.getElementById("vue-quisuisje");
  zone.innerHTML = `<div class="cdo cdo-fin qsj-fin">
      <h2>${qsj.score} point${qsj.score > 1 ? "s" : ""} sur ${max}</h2>
      <p class="cdo-sous">Qui suis-je ? · ${qsj.trouvees} espèce${qsj.trouvees > 1 ? "s" : ""} trouvée${qsj.trouvees > 1 ? "s" : ""} sur ${qsj.manches.length}${record ? " · <b>nouveau record !</b>" : ` · record ${Math.max(ancien, qsj.score)} points`}</p>
      <ul class="qsj-bilan">${qsj.manches.map(m => `<li class="${m.fin === "trouvee" ? "" : "ko"}">${celluleImage(m.espece, true)}<span><b>${echapper(m.espece.nom_courant)}</b><small>${m.fin === "trouvee" ? (m.photo ? "avec sa photo" : `${m.montres === 1 ? "1er" : m.montres + "e"} indice`) + ` · ${m.points} pt${m.points > 1 ? "s" : ""}` : "pas trouvée"}</small></span></li>`).join("")}</ul>
      <button class="cdo-suivant" id="qsj-rejouer">Rejouer</button>
      <button class="cdo-second" id="qsj-jeux">${texteRetourJeux()}</button>
    </div>`;
  document.getElementById("qsj-rejouer").onclick = () => lancerQuiSuisJe();
  document.getElementById("qsj-jeux").onclick = () => { qsj = null; quitterVersJeux(); };
  if (!jeuArcade && typeof poserCompteurFin === "function") poserCompteurFin(zone.querySelector(".qsj-fin"));   // R385 (3A) : « +N réponses »
  window.scrollTo(0, 0);
}
