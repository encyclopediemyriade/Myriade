// ==================================================================
// 55. « VOS ANIMAUX DU JOUR » : LE RENDEZ-VOUS (étape R429, 14/12/2026 ; chantier C, lot 1 ; consigne
//   prompt_rendez_vous_code.md ; choix d'Aubin « Long terme : 1A · 2A · 3A · 4A · 5A », essai joué :
//   https://claude.ai/artifact/EBKrvgvzTS36y5hsWDUCRH, « Très cool », huit animaux par jour lui conviennent).
//
//   Pourquoi : sur un lieu joué en entier, deux animaux sur trois ne sont le sujet que d'une question ; on ne les retient pas,
//   et rien ne donne envie de revenir le lendemain.
//
//   OÙ : une carte sur l'Accueil, au-dessus de la suite (« Vos animaux du jour · 8 à retrouver »), puis, une fois joué,
//     « Vos animaux du jour · retrouvés » et ce qui attend demain. Rien à revoir : pas de carte.
//   QUI : tous les animaux rencontrés (leur page est au Carnet), quels que soient le territoire et la sortie, sauf ceux qui
//     n'ont pas de photo (ils ne peuvent pas être posés, jouableEnJeu). Un animal rencontré aujourd'hui attend demain.
//   COMBIEN : huit au plus, une question par animal ; une séance par jour (la date de l'appareil) ; une séance quittée se
//     reprend à l'animal où l'on était. Lesquels : ceux qui sont à revoir aujourd'hui ou en retard, les plus avancés d'abord,
//     puis au hasard du jour. Jours sautés : rien n'est perdu, aucun compteur ; ils attendent, toujours huit à la fois.
//   LES NIVEAUX (0 à 3, suivi.rdv.a[nom] = [niveau, "AAAA-MM-JJ" du prochain retour]) :
//     0 et 1 : « Ce qu'il fait » et « À l'œil », une fois chacune ; l'ordre dépend de l'animal (fixe, d'après son nom) :
//       pour une moitié « ce qu'il fait » d'abord, pour l'autre « à l'œil » (demande d'Aubin : des deux dès le premier jour) ;
//     2 : « De mémoire » ; réussi, l'animal est CONNU (niveau 3) et ne revient plus.
//     Réussi : niveau + 1, retour demain (après la 1re), dans 2 jours (après la 2e). Une erreur : niveau − 1 (jamais sous 0),
//     retour demain, rien d'autre.
//   LES FORMES :
//     « Ce qu'il fait » : « De qui parle-t-on ? » (un fait qui ne nomme pas l'animal, trois photos avec leur nom) ; sinon, ou une
//       fois sur trois, vrai ou faux sur un de ses faits (faits_questions.js, les mêmes que la sortie « faits étonnants »).
//     « À l'œil » : une fois sur deux la photo seule et quatre noms ; l'autre fois « Où est … ? » avec UN repère en indice
//       (reperes.js) et trois photos sans nom (les noms viennent après la réponse) ; sans repère utilisable : la photo.
//     « De mémoire » : la photo, le nom à écrire (des noms proposés dès 3 lettres, parmi toutes les espèces du jeu, comme
//       « De mémoire » d'un lieu) ; « Je ne sais plus » compte comme une erreur.
//     Après la réponse : le verdict, une ligne (l'explication du fait, ou deux repères au plus), puis la progression
//       (« 2 fois sur 3. Retour dans 2 jours, sous une autre forme. »). Très léger : ni liste de critères, ni fiche.
//   LES MAUVAISES RÉPONSES (remarque d'Aubin) : elles doivent pouvoir être la bonne aux yeux du joueur. Jamais un animal déjà
//     passé dans la séance du jour, jamais un animal au niveau 2 ou connu. D'abord les animaux du carnet : les pièges prévus
//     dans les données et de la même famille, puis la même famille (le plus ressemblant d'abord), puis les autres ; s'il en
//     manque (petit carnet), des espèces pas encore rencontrées, les plus ressemblantes.
//   RÉCOMPENSE : l'animal connu (ni empreinte ni clé ; réglage par défaut, à relire par Aubin). « Connu » remplace « familière »
//     et « choses comprises » là où elles s'affichaient (page de l'espèce, liste, Carnet, Profil ; 06, 38, 40, 05, 12, 46).
//   Pour l'essai (console) : rdvAvancer(n) avance la date de n jours (non sauvegardé), rdvBonne() la bonne réponse de la question
//     en cours, rdvJuste(faux) joue l'écran en cours (comme faitJuste). Moteur : 45 (genre « rdv »).
// ==================================================================
const RDV_PAR_JOUR = 8, RDV_CONNU = 3;
// Interrupteur : false = plus de carte sur l'Accueil (les retrouvailles après une absence, 50, reprennent leur place) ; les
//   niveaux restent dans la sauvegarde. Le test des retrouvailles (R413) l'éteint sur sa page d'essai.
let RDV_ACTIF = true;
const RDV_SORTES = { fait: "Ce qu'il fait", oeil: "À l'œil", memoire: "De mémoire" };

// ---- Les jours ----
let rdvDecalage = 0;   // rdvAvancer : des jours ajoutés à la date de l'appareil, pour l'essai (jamais sauvegardé)
function rdvIso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function rdvPlus(iso, n) { return rdvIso(new Date(Date.parse(iso + "T12:00:00") + n * 86400000)); }
function rdvJour() { return rdvDecalage ? rdvPlus(aujourdhui(), rdvDecalage) : aujourdhui(); }
function rdvHasard(texte) {   // un nombre fixe pour le jour du rendez-vous et ce texte
  const cle = rdvJour() + "|" + texte;
  let h = 2166136261;
  for (let i = 0; i < cle.length; i++) { h ^= cle.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// La moitié des animaux commence par « ce qu'il fait », l'autre par « à l'œil » : fixe, d'après le nom
function rdvOrdre(e) {
  let h = 0; const n = e.nom_courant;
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0;
  return h % 2;
}

// ---- Ce que la sauvegarde garde : suivi.rdv = { a: { nom: [niveau, retour] }, s: la séance du jour } ----
function rdvLu() { return (typeof suivi !== "undefined" && suivi && suivi.rdv) || {}; }
function rdvSuivi() { suivi.rdv = suivi.rdv || {}; suivi.rdv.a = suivi.rdv.a || {}; return suivi.rdv; }
function niveauRdv(e) { const a = e && (rdvLu().a || {})[e.nom_courant]; return a ? a[0] : 0; }
function estConnue(e) { return !!e && niveauRdv(e) >= RDV_CONNU; }
function rdvAnimaux() { return typeof especesDuCarnet === "function" ? especesDuCarnet().filter(jouableEnJeu) : []; }
function nbConnues() { const a = rdvLu().a || {}; return rdvAnimaux().filter(e => a[e.nom_courant] && a[e.nom_courant][0] >= RDV_CONNU).length; }
function premiereNoteIso(nom) {
  const l = typeof notesTerrain !== "undefined" && notesTerrain ? notesTerrain[nom] : null;
  if (!l || !l.length) return "";
  return dateDeJour(Math.min(...l.map(n => n[0]))).iso;
}
// Chaque animal du carnet a sa ligne : rencontré aujourd'hui, il attend demain ; rencontré avant (ou une sauvegarde d'avant ce
//   lot), il est à revoir tout de suite, au niveau 0. Rien n'est sauvegardé ici : la ligne s'écrit avec la sauvegarde suivante
//   (si elle se perd, l'animal rencontré hier est à revoir aujourd'hui : c'est juste).
function rdvRecenser() {
  if (typeof suivi === "undefined" || !suivi) return 0;
  const r = rdvSuivi(), auj = aujourdhui();
  let n = 0;
  for (const e of rdvAnimaux()) {
    const k = e.nom_courant;
    if (r.a[k]) continue;
    r.a[k] = [0, premiereNoteIso(k) === auj ? rdvPlus(rdvJour(), 1) : ""];
    n++;
  }
  return n;
}
function rdvAVoir(nom, jour) { const a = (rdvLu().a || {})[nom]; return !!a && a[0] < RDV_CONNU && (!a[1] || a[1] <= jour); }
// Les animaux à revoir ce jour-là : en retard ou du jour, les plus avancés d'abord, puis au hasard du jour
function rdvDuJour(jour = rdvJour()) {
  rdvRecenser();
  return rdvAnimaux().filter(e => rdvAVoir(e.nom_courant, jour))
    .sort((x, y) => (niveauRdv(y) - niveauRdv(x)) || (rdvHasard(x.nom_courant) - rdvHasard(y.nom_courant))).slice(0, RDV_PAR_JOUR);
}
function rdvDemain() { return rdvDuJour(rdvPlus(rdvJour(), 1)).length; }
function seanceDuJour() { const s = rdvLu().s; return s && s.j === rdvJour() ? s : null; }

// ---- La carte de l'Accueil (au-dessus de la suite ; jamais un bouton plein : la suite garde le seul) ----
function etatRendezVous() {
  if (!RDV_ACTIF) return null;
  const s = seanceDuJour();
  if (s && s.fin) return { fin: true, s, demain: rdvDemain() };
  if (s && s.i < s.noms.length) return { reprendre: true, s, n: s.noms.length - s.i };
  const l = rdvDuJour();
  return l.length ? { n: l.length, l } : null;
}
function texteAnimaux(n) { return `${n === 1 ? "1 animal" : `${nombre(n)} animaux`}`; }
function texteDemain(n) { return n ? `Demain : ${texteAnimaux(n)} vous ${n > 1 ? "attendent" : "attend"}.` : "Demain : rien à retrouver."; }
function blocRendezVous() {
  let st = null;
  try { st = etatRendezVous(); } catch (err) { st = null; }
  if (!st) return "";
  const ronds = l => `<span class="rdv-ronds" aria-hidden="true">${l.slice(0, RDV_PAR_JOUR).map(e => `<i>${imgMini(photoEsp(e), "")}</i>`).join("")}</span>`;
  if (st.fin) {
    const s = st.s, bons = (s.res || []).filter(r => r[1]).length;
    return `<section class="rdv-carte rdv-fini" id="rdv-carte" aria-label="Vos animaux du jour">
        <span class="rdv-eti">Vos animaux du jour</span><b class="rdv-titre">Retrouvés</b>
        <span class="rdv-sous">${nombre(bons)} sur ${nombre(s.noms.length)} aujourd'hui · ${texteDemain(st.demain)}</span></section>`;
  }
  const l = st.reprendre ? st.s.noms.slice(st.s.i).map(especeParNom).filter(Boolean) : st.l;
  const theme = typeof ligneThemeRdv === "function" ? ligneThemeRdv(st.reprendre ? st.s.theme : rdvThemeDuJour(l)) : "";   // R436 (59)
  const titre = st.reprendre ? `Encore ${texteAnimaux(st.n)} à retrouver` : `${texteAnimaux(st.n)} à retrouver`;
  return `<button type="button" class="rdv-carte" id="rdv-carte" aria-label="Vos animaux du jour : ${titre}">
      <span class="rdv-eti">Vos animaux du jour</span><b class="rdv-titre">${titre}</b>
      ${theme ? `<span class="rdv-theme">${echapper(theme)}</span>` : ""}<span class="rdv-sous">Une question chacun · deux minutes</span>${ronds(l)}
      <span class="rdv-go">${st.reprendre ? "Reprendre" : "Les retrouver"} <span aria-hidden="true">›</span></span></button>`;
}
function brancherRendezVous() {
  const b = document.querySelector("button#rdv-carte");
  if (b) b.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; lancerRendezVous(); };
}
// La carte est là (à faire ou à reprendre) : les retrouvailles après une absence (50) lui laissent la place
function rdvOccupeAccueil() { try { const st = etatRendezVous(); return !!st && !st.fin; } catch (err) { return false; } }

// ---- La séance ----
function lancerRendezVous() {
  rdvRecenser();
  const r = rdvSuivi(), j = rdvJour();
  if (!r.s || r.s.j !== j) {
    const l = rdvDuJour();
    if (!l.length) { if (typeof dessinerMaison === "function") dessinerMaison(); return; }
    const theme = typeof rdvThemeDuJour === "function" ? rdvThemeDuJour(l) : "";   // R436 (5b) : une séance sur trois (59)
    r.s = { j, noms: l.map(e => e.nom_courant), i: 0, res: [] };
    if (theme) r.s.theme = theme;
    if (typeof rdvNoterTheme === "function") rdvNoterTheme(theme);
  }
  if (r.s.fin) return;
  const reprise = r.s.i > 0;
  sauvegarder();
  sortie = nouvellePartie("rdv", { t: territoireActif(), nom: "", titre: "Vos animaux du jour", seance: r.s, total: r.s.noms.length, reprise });
  montrer("sortie");
  sortieSuivante();
}
function prochaineRdv(S) {
  const s = S.seance;
  while (s.i < s.noms.length) {
    const e = especeParNom(s.noms[s.i]);
    if (e && jouableEnJeu(e) && niveauRdv(e) < RDV_CONNU) return composerRdv(S, e);
    s.i++;   // (ne devrait pas arriver : un animal devenu connu ailleurs, ou sans photo)
  }
  return null;
}
// La question d'un animal, selon son niveau
function composerRdv(S, e) {
  const niv = niveauRdv(e);
  const sorte = niv >= 2 ? "memoire" : (niv === 0) === (rdvOrdre(e) === 0) ? "fait" : "oeil";
  let q = sorte === "fait" ? (typeof rdvQuestionTheme === "function" && S.seance.theme && rdvQuestionTheme(S, e)) || rdvQuestionFait(S, e)   // R436 : le thème du jour (59)
    : sorte === "oeil" ? rdvQuestionOeil(S, e) : rdvQuestionMemoire(S, e);
  if (!q) q = rdvQuestionOeil(S, e, sorte === "fait");   // (aucun fait : la reconnaissance, notée comme « ce qu'il fait »)
  q.niveau = niv;
  return q;
}
function rdvPhoto(e) { const l = photosQuestion(e); return l.length ? auHasard(l) : photoEsp(e); }

// Les mauvaises réponses (voir l'en-tête) ; o.pieges : noms prévus dans les données ; o.ok : une règle propre à la forme ;
//   o.min : le moins qu'il en faut. Les animaux du carnet d'abord (la bonne réponse est toujours un animal rencontré : une
//   espèce jamais vue à côté se devinerait) ; des espèces pas encore rencontrées seulement pour atteindre o.min (petit carnet).
function rdvLeurres(S, e, n, o = {}) {
  const passees = new Set(S.seance.noms.slice(0, S.seance.i));
  const pieges = new Set((o.pieges || []).filter(Boolean));
  const permis = x => x && x !== e && jouableEnJeu(x) && !passees.has(x.nom_courant) && niveauRdv(x) <= 1 && (!o.ok || o.ok(x));
  const rang = x => (pieges.has(x.nom_courant) && x.onglet === e.onglet ? 0 : x.onglet === e.onglet ? 1 : pieges.has(x.nom_courant) ? 2 : 3);
  const trier = l => parRessemblance(e, l).map((x, k) => ({ x, k, r: rang(x) })).sort((a, b) => a.r - b.r || a.k - b.k).map(z => z.x);
  let l = trier(rdvAnimaux().filter(permis)).slice(0, n);
  const min = o.min === undefined ? n : o.min;
  if (l.length < min && !o.carnetSeul) {
    const dedans = new Set(rdvAnimaux().map(x => x.nom_courant));
    const t = territoireActif(), autres = ESPECES.filter(x => !dedans.has(x.nom_courant) && permis(x));
    const proches = autres.filter(x => pieges.has(x.nom_courant) || (typeof territoiresJeu === "function" && territoiresJeu(x).includes(t)) || x.onglet === e.onglet);
    l = l.concat(trier(proches.length >= min - l.length ? proches : autres)).slice(0, min);
  }
  return l;
}

// « Ce qu'il fait »
function rdvFaits(e) {
  const d = typeof donneesInsolites === "function" ? donneesInsolites() : null;
  if (!d) return [];
  return d.faits.filter(f => f.espece === e.nom_courant && f.fait && (typeof faitDisponible !== "function" || faitDisponible(f)));
}
function rdvQuestionFait(S, e) {
  const faits = rdvFaits(e);
  if (!faits.length) return null;
  const vus = l => { const t = l.filter(f => insoliteTrouve(f.id)); return t.length ? t : l; };   // un fait déjà rencontré d'abord : c'est le retrouver
  const qui = faits.filter(f => !texteDitNom(f.fait, e)), vf = faits.filter(f => f.faux);
  let forme = qui.length && (!vf.length || Math.random() >= 1 / 3) ? "qui" : vf.length ? "vf" : null;
  if (forme === "qui") {
    const f = auHasard(vus(qui)), leurres = rdvLeurres(S, e, 2, { pieges: f.pieges, carnetSeul: true,   // du carnet seulement : sinon le vrai ou faux
      ok: o => !(typeof faitVraiAussi === "function" && faitVraiAussi(f, o, true)) });   // R494 : jamais un animal pour qui le fait est vrai aussi
    if (leurres.length >= 2) return { type: "rdv", sorte: "fait", forme: "qui", e, f, options: melanger([e, ...leurres]) };
    if (!vf.length) return null;
    forme = "vf";
  }
  if (forme === "vf") { const f = auHasard(vus(vf)); return { type: "rdv", sorte: "fait", forme: "vf", e, f, dit: Math.random() < 0.5, options: [true, false] }; }
  return null;
}
// « À l'œil »
function rdvReperes(e) { return typeof reperesInterrogeables === "function" ? reperesInterrogeables(e) : []; }
function rdvQuestionOeil(S, e, commeFait) {
  const sorte = commeFait ? "fait" : "oeil";
  if (Math.random() < 0.5) {
    for (const rp of rdvReperes(e)) {
      // trois photos de la même famille (un poisson face à deux rongeurs se devine sans regarder) ; sinon, la photo seule
      const ok = o => o.onglet === e.onglet && !!reperesDe(o) && repereContredit(rp, o) && !repereCommun(rp, o) && !texteDitNom(rp.texte, o);
      const leurres = rdvLeurres(S, e, 2, { ok, pieges: [indiceDe(e) && indiceDe(e).sosie].filter(Boolean), carnetSeul: true });
      if (leurres.length < 2) continue;
      const options = melanger([e, ...leurres]);
      return { type: "rdv", sorte, forme: "ou", e, repere: rp, options, photos: options.map(o => o === e ? rdvPhoto(e) : photosQuestion(o)[0] || photoEsp(o)) };
    }
  }
  const leurres = rdvLeurres(S, e, 3, { pieges: [indiceDe(e) && indiceDe(e).sosie].filter(Boolean), min: 2 });   // trois noms du carnet ; deux au moins
  return { type: "rdv", sorte, forme: "photo", e, photo: rdvPhoto(e), options: melanger([e, ...leurres]) };
}
// « De mémoire »
function rdvQuestionMemoire(S, e) { return { type: "rdv", sorte: "memoire", forme: "memoire", e, photo: rdvPhoto(e), options: [] }; }

// ---- La réponse ----
function rdvBonIndex(s) { return s.forme === "vf" ? (s.dit ? 0 : 1) : s.forme === "vie" ? s.options.findIndex(o => o.bon) : s.options.indexOf(s.bonne || s.e); }   // R436 : « vie », « lien » (59)
function repondreRdv(S, s, i) {
  if (s.forme === "memoire") return;   // (le nom écrit : repondreRdvNom)
  let juste;
  if (s.forme === "vf") { s.reponse = i === 0; juste = s.reponse === s.dit; }
  else { s.choisie = s.options[i]; juste = i === rdvBonIndex(s); }
  noterRdv(S, s, juste);
}
function repondreRdvNom(nom) {
  const S = sortie, s = S && S.etape;
  if (!s || s.type !== "rdv" || s.forme !== "memoire" || S.choisi !== null) return;
  S.choisi = 0;
  s.ecrit = nom || "";
  noterRdv(S, s, !!nom && nom === s.e.nom_courant);
}
function noterRdv(S, s, juste) {
  const r = rdvSuivi(), nom = s.e.nom_courant, avant = niveauRdv(s.e);
  const apres = juste ? Math.min(RDV_CONNU, avant + 1) : Math.max(0, avant - 1);
  r.a[nom] = [apres, apres >= RDV_CONNU ? "" : rdvPlus(rdvJour(), juste && avant === 1 ? 2 : 1)];
  s.juste = juste; s.avant = avant; s.apres = apres;
  const se = S.seance;
  se.res = se.res || [];
  se.res.push([nom, juste ? 1 : 0, avant, apres]);
  se.i++;
  if (juste && typeof rdvEstTheme === "function" && rdvEstTheme(s)) rdvEcrireTheme(s);   // R436 (59) : la case du thème
  if (juste && s.f && typeof ecrireCaseFait === "function") ecrireCaseFait(s);
  if (s.f && juste) { suivi.insolites = suivi.insolites || {}; suivi.insolites[s.f.id] = (suivi.insolites[s.f.id] || 0) + 1; }
  sauvegarder();
  if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (err) { /* rien */ } }
  dessinerSortie();
}
function terminerRdv(S) {
  const s = S.seance;
  s.fin = true;
  S.connuesFin = nbConnues();
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
}

// ---- Le dessin ----
function connuMot(e) { return estNomMasculin(e) ? "connu" : "connue"; }
function retrouveMot(e) { return estNomMasculin(e) ? "retrouvé" : "retrouvée"; }
// La ligne de progression, après la réponse
function ligneProgressionRdv(s) {
  const voix = typeof voixConnu === "function" ? voixConnu(s) : "";   // R437 : la voix du jeu (60)
  if (voix) return echapper(voix);
  if (s.apres >= RDV_CONNU) return `3 fois sur 3 : ${echapper(LeNom(s.e))} vous est maintenant ${connuMot(s.e)}.`;
  if (s.juste) return `${s.apres} fois sur 3. ${s.apres === 1 ? "Retour demain" : "Retour dans 2 jours"}, sous une autre forme.`;
  return s.apres ? `${s.apres} fois sur 3. Retour demain.` : "Retour demain.";
}
function rdvTuile(S, s, o, k) {
  const rep = S.choisi !== null, etat = !rep ? "" : o === (s.bonne || s.e) ? " ok" : o === s.choisie ? " non" : " eteint";
  return `<button type="button" class="sf-opt${etat}" data-i="${k}"${rep ? " disabled" : ""}>${imgMini(photoEsp(o), "")}<span>${echapper(o.nom_courant)}</span></button>`;
}
function rdvRepereLigne(x) { return `<span class="rdv-repere"><b>${echapper(nomPartieRepere(x.partie))} :</b> ${echapper(minusculeTexte(finCourt(x.texte)))}</span>`; }
// Deux repères au plus après une question « à l'œil » (le repère donné en indice d'abord) ; sinon l'indice clé
function rdvExplicationOeil(s) {
  const l = rdvReperes(s.e).filter(x => !s.repere || x !== s.repere);
  const deux = (s.repere ? [s.repere, ...l] : l).slice(0, 2);
  if (deux.length) return deux.map(rdvRepereLigne).join("");
  const i = indiceDe(s.e) || (typeof indiceRencontre === "function" ? indiceRencontre(s.e) : null), t = i && (i.court || i.cle);
  return t ? `<span class="so-fb-autre">${echapper(finCourt(String(t).split(" ; ")[0]))}</span>` : "";
}
function htmlRdv(S, s) {
  const rep = S.choisi !== null, e = s.e;
  const etiq = `<small class="so-etiq">${RDV_SORTES[s.sorte]}</small>`;
  let haut = "", question = "", choix = "", fb = "";
  if (typeof rdvEstTheme === "function" && rdvEstTheme(s)) ({ question, choix, fb } = htmlRdvTheme(S, s));   // R436 (59)
  else if (s.forme === "qui") {
    question = `<p class="sf-phrase rdv-fait">« ${echapper(s.f.fait)} »</p><h1 class="so-question">De qui parle-t-on ?</h1>`;
    choix = `<div class="sf-choix trois">${s.options.map((o, k) => rdvTuile(S, s, o, k)).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "Bien vu." : `C'était ${echapper(leNom(e))}.`}</b>${s.f.explication ? `<span class="so-fb-autre">${echapper(s.f.explication)}</span>` : ""}</p>`;
  } else if (s.forme === "vf") {
    const etat = v => !rep ? "" : v === s.dit ? " ok" : v === s.reponse ? " non" : " eteint";
    question = `<div class="sf-sujet">${imgMini(photoEsp(e), "")}<b>${echapper(e.nom_courant)}</b></div><h1 class="so-question">Vrai ou faux ?</h1>
      <p class="sf-phrase">« ${echapper(s.dit ? s.f.fait : s.f.faux)} »</p>`;
    choix = `<div class="sf-vf"><button type="button" class="sf-vf-btn${etat(true)}" data-i="0"${rep ? " disabled" : ""}>Vrai</button><button type="button" class="sf-vf-btn${etat(false)}" data-i="1"${rep ? " disabled" : ""}>Faux</button></div>`;
    const verdict = s.juste ? (s.dit ? "Oui, c'est vrai." : "Oui, c'était inventé.") : (s.dit ? "C'était pourtant vrai." : "C'était inventé.");
    if (rep) fb = `<p><b>${verdict}</b>${s.dit ? (s.f.explication ? `<span class="so-fb-autre">${echapper(s.f.explication)}</span>` : "") : `<span class="so-fb-autre">${echapper(s.f.fait)}</span>`}</p>`;
  } else if (s.forme === "photo") {
    const etat = o => !rep ? "" : o === e ? " ok" : o === s.choisie ? " non" : " eteint";
    haut = `<div class="so-photo">${imgEntiere(s.photo, "")}</div>`;
    question = `<h1 class="so-question">Qui est-ce ?</h1>`;
    choix = `<div class="so-opts">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.nom_courant)}</button>`).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? `C'est bien ${echapper(leNom(e))}.` : `C'était ${echapper(leNom(e))}.`}</b>${rdvExplicationOeil(s)}</p>`;
  } else if (s.forme === "ou") {
    const etat = o => !rep ? "" : o === e ? " ok" : o === s.choisie ? " non" : " eteint";
    question = `<h1 class="so-question">Où est ${echapper(leNom(e))} ?</h1>
      <div class="so-texte-q rdv-indice"><small>Indice · ${echapper(nomPartieRepere(s.repere.partie))}</small><p>« ${echapper(s.repere.texte)} »</p></div>`;
    choix = `<div class="so-popts">${s.options.map((o, k) => `<button type="button" class="so-popt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""} aria-label="Photo ${k + 1}">${imgEntiere(s.photos[k], "")}${rep ? `<small>${echapper(o.nom_courant)}</small>` : ""}</button>`).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "Bien vu." : `C'était la photo ${s.options.indexOf(e) + 1}.`}</b>${rdvExplicationOeil(s)}</p>`;
  } else {   // de mémoire
    haut = `<div class="so-photo so-photo-ajustee">${imgEntiere(s.photo, rep ? e.nom_courant : "")}</div>`;
    if (!rep) {
      question = `<h1 class="so-question">Qui est-ce ?</h1>
        <label class="so-saisie-lab" for="so-saisie">Écrivez son nom : des noms vous sont proposés dès ${MEMOIRE_LETTRES} lettres.</label>
        <input class="so-saisie" id="so-saisie" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Le nom de l'animal">
        <div class="so-sugg" id="so-sugg" aria-live="polite"></div>`;
    } else {
      const i = indiceDe(e) || (typeof indiceRencontre === "function" ? indiceRencontre(e) : null), t = i && (i.court || "");
      question = `<h1 class="so-nom">${echapper(e.nom_courant)}</h1>`;
      fb = `<p><b>${s.juste ? "C'est bien ça, de mémoire." : s.ecrit ? `Vous avez écrit : ${echapper(s.ecrit)}.` : "Ce sera pour une autre fois."}</b>${!s.juste && t ? `<span class="so-fb-autre">${echapper(finCourt(t))}</span>` : ""}</p>`;
    }
  }
  if (rep && s.f && typeof ligneCaseFait === "function") fb += ligneCaseFait(s);   // R436 (59)
  // R436 : le thème du jour, en tête de la première question et de celles qui le prennent
  const theme = typeof ligneThemeRdv === "function" && (S.seance.i - (rep ? 1 : 0) === 0 || rdvEstTheme(s)) ? ligneThemeRdv(S.seance.theme) : "";
  const retour = rep ? `<div class="so-fb ${s.juste ? "ok" : "non"} rdv-fb">${fb}<small class="rdv-prog${s.apres >= RDV_CONNU ? " connu" : ""}">${ligneProgressionRdv(s)}</small></div>` : "";
  return `<div class="so-carte so-q sf rdv-q">${haut}<div class="so-corps">${theme ? `<p class="rdv-theme">${echapper(theme)}</p>` : ""}${etiq}${question}${choix}${retour}</div></div>`;
}
function piedRdv(S, s) {
  if (S.choisi !== null) return `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>`;
  if (s.forme === "memoire") return `<button type="button" class="so-second so-pied-seul" id="rdv-oublie">Je ne sais plus</button>`;
  return `<p class="so-aide">Touchez votre réponse</p>`;
}
function majSuggestionsRdv() {
  const champ = document.getElementById("so-saisie"), zone = document.getElementById("so-sugg");
  if (!champ || !zone) return;
  const l = suggestionsMemoire(champ.value);
  zone.innerHTML = l.map(n => `<button type="button" class="so-sugg-nom" data-nom="${echapper(n)}">${echapper(n)}</button>`).join("")
    + (champ.value.trim().length >= MEMOIRE_LETTRES && !l.length ? `<small class="so-aide">Aucun nom ne commence ainsi</small>` : "");
  zone.querySelectorAll("[data-nom]").forEach(b => b.onclick = () => repondreRdvNom(b.dataset.nom));
}
function brancherRdv(S, s) {
  if (s.forme !== "memoire" || S.choisi !== null) return;
  const o = document.getElementById("rdv-oublie"); if (o) o.onclick = () => repondreRdvNom("");
  const champ = document.getElementById("so-saisie");
  if (!champ) return;
  champ.oninput = majSuggestionsRdv;
  champ.onfocus = () => setTimeout(() => champ.scrollIntoView({ block: "center", behavior: "smooth" }), 350);   // au-dessus du clavier du téléphone
  champ.onkeydown = ev => {
    if (ev.key !== "Enter") return;
    ev.preventDefault();
    const l = suggestionsMemoire(champ.value), exact = l.find(n => sansAccentMin(n) === sansAccentMin(champ.value.trim()));
    if (exact) repondreRdvNom(exact); else if (l.length === 1) repondreRdvNom(l[0]);
  };
}
function teteRdv(S) {
  const se = S.seance, k = Math.min(se.noms.length, se.i + (S.choisi === null && !S.fin ? 1 : 0));
  return { sous: S.fin ? "pour aujourd'hui, c'est fait" : `animal ${Math.max(1, k)} sur ${se.noms.length}`,
    points: S.fin ? "" : `<div class="so-jauge"><b style="width:${Math.round(100 * se.i / Math.max(1, se.noms.length))}%"></b></div>` };
}
// La planche des animaux rencontrés : gris (à retrouver), cerclé (en route), vert (connu)
function plancheRdv(aujourdhuiNoms) {
  const l = typeof especesDuCarnet === "function" ? especesDuCarnet() : [];
  const ordre = Object.keys(typeof CLASSES !== "undefined" ? CLASSES : {});
  l.sort((a, b) => (ordre.indexOf(a.onglet) - ordre.indexOf(b.onglet)) || a.nom_courant.localeCompare(b.nom_courant, "fr"));
  const classe = e => { const n = niveauRdv(e); return n >= RDV_CONNU || estConnue(e) ? "connu" : n >= 1 || (typeof c2Jours === "function" && CONNU_DEUX_JOURS && c2Jours(e)) ? "route" : "gris"; };   // R470 (65)
  return `<div class="rdv-planche${l.length > 120 ? " dense" : ""}" aria-label="Vos animaux rencontrés">${l.map(e =>
    `<i class="rdv-v ${classe(e)}${aujourdhuiNoms.has(e.nom_courant) ? " jour" : ""}" title="${echapper(e.nom_courant)}">${imgMini(photoEsp(e), "")}</i>`).join("")}</div>
    <div class="rdv-legende"><span><i class="rdv-v gris"></i>à retrouver</span><span><i class="rdv-v route"></i>en route</span><span><i class="rdv-v connu"></i>connu</span></div>`;
}
function htmlFinRdv(S) {
  const se = S.seance, res = se.res || [], bons = res.filter(r => r[1]).length, total = se.noms.length;
  const c2 = typeof CONNU_DEUX_JOURS !== "undefined" && CONNU_DEUX_JOURS;   // R470 (65) : connu = reconnu du premier coup deux jours différents
  const k = S.connuesFin !== undefined ? S.connuesFin : nbConnues(), nouveaux = c2 ? S.c2Nouveaux || 0 : res.filter(r => r[3] >= RDV_CONNU).length;
  const demain = rdvDemain();
  return `<main class="so-main"><div class="so-carte so-fin rdv-fin"><div class="so-corps">
      <small class="so-etiq">Vos animaux du jour</small>
      <h1 class="so-nom">${nombre(bons)} sur ${nombre(total)} ${bons > 1 ? "retrouvés" : "retrouvé"}</h1>
      <p class="so-sous rdv-connus">${k ? `<b>${nombre(k)}</b> ${k > 1 ? "animaux connus" : "animal connu"}${nouveaux ? ` · ${nombre(nouveaux)} de plus aujourd'hui` : ""}` : c2 ? "Un animal reconnu du premier coup deux jours différents vous est connu." : "Un animal retrouvé trois fois vous est connu."}</p>
      <p class="so-sous rdv-demain">${texteDemain(demain)}</p>
      ${plancheRdv(new Set(se.noms))}
    </div></div></main>
    <footer class="so-pied">${htmlPiedSuite(null, { id: "so-lieu", texte: "Retour à l'Accueil" })}</footer>`;
}

// ---- Commandes de test (console, F12) ----
function rdvAvancer(n = 1) { rdvRecenser(); rdvDecalage += n; if (!sortie) { const m = document.getElementById("vue-maison"); if (m && !m.classList.contains("cache")) dessinerMaison(); } return `Date du rendez-vous : ${rdvJour()}`; }
function rdvBonne() {
  const S = sortie, s = S && S.etape;
  if (!S || S.genre !== "rdv" || !s || s.type !== "rdv") return null;
  return s.forme === "memoire" ? s.e.nom_courant : s.forme === "vf" ? (s.dit ? "Vrai" : "Faux") : rdvBonIndex(s);
}
// Joue l'écran en cours : la bonne réponse (ou une mauvaise avec rdvJuste(true)), puis « Continuer »
function rdvJuste(faux) {
  const S = sortie, s = S && S.etape;
  if (!S || S.genre !== "rdv" || S.fin || !s) return false;
  const zone = document.getElementById("vue-sortie");
  if (S.choisi === null) {
    if (s.forme === "memoire") { if (faux) document.getElementById("rdv-oublie").click(); else repondreRdvNom(s.e.nom_courant); }
    else { const bon = rdvBonIndex(s); zone.querySelector(`[data-i="${faux ? (bon === 0 ? 1 : 0) : bon}"]`).click(); }
  }
  const suite = document.getElementById("so-suite"); if (suite) suite.click();
  return true;
}

// ---- R429 (2A) : ce que la page d'une espèce et le Carnet en disent ----
// « retrouvée 2 fois sur 3 » ; « connue » ; "" tant qu'elle n'a jamais été retrouvée
function ligneConnue(e) {
  if (!e || !estReconnue(e)) return "";
  const n = niveauRdv(e);
  if (n >= RDV_CONNU) return `${majuscule(connuMot(e))} · ${retrouveMot(e)} 3 fois sur 3`;
  return n ? `${retrouveMot(e)} ${n} fois sur 3` : "";
}
