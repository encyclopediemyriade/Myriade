// 50_retrouvailles.js — Une raison de revenir : les retrouvailles (étape R413, 11/12/2026, chantier 62.10).
// Une partie du programme du nouveau jeu, chargée par jeu.html après 49_chemin.js.
//
// Choix d'Aubin du 11/12, 9 h 06 (R411, 3A) : « Après quelques jours d'absence, l'Accueil propose de retrouver deux ou trois
//   espèces "à revoir" avant la suite. »
//   QUAND : RETOUR_JOURS jours ou plus sans partie, et au moins trois espèces au carnet. Dès qu'une partie commence (celle-ci
//     ou une autre), ou après « Passer », elle ne revient pas avant la prochaine absence. Fermée au milieu, elle est reproposée.
//   QUOI : RETOUR_ESPECES questions, une par espèce, par le moteur de la sortie (45, genre « retour »), sous une forme déjà
//     réussie pour cette espèce (sinon la photo) ; une erreur montre la réponse, rien ne revient, rien n'est retiré.
//     D'abord les espèces manquées la dernière fois, puis les plus anciennes vues. Environ une minute.
//   OÙ : la carte de la suite sur l'Accueil (49) ; la suite habituelle est annoncée dessous (« Ensuite : … »), « Passer » y mène.
//   GAIN : celui d'une partie rejouée (+1, 48). Le Défi du moment « revoir » (une sortie entière de mémoire, un défi de lieu)
//     est autre chose : il reste tel quel.
//   TON : jamais de reproche, jamais de nombre de jours.
// Dans la sauvegarde (suivi.chemin) : jour : « AAAA-MM-JJ », le dernier jour joué ; retour : { t, noms }, les retrouvailles
//   commencées ; revues : { espèce: AAAAMMJJ }, la dernière fois retrouvée. Une ancienne sauvegarde n'a rien : le dernier jour se
//   lit dans ses parties.
const RETOUR_JOURS = 3, RETOUR_ESPECES = 3;

// Le joueur est là : il joue (ou il a passé). Les retrouvailles attendront la prochaine absence.
let absenceEssai = "";   // simulerAbsence, en bas
function noterPresence() { absenceEssai = ""; const c = cheminSuivi(); c.jour = aujourdhui(); delete c.retour; }
// Le dernier jour joué (« AAAA-MM-JJ »), ou "" si aucune partie n'est connue
function dernierJourJoue() {
  if (absenceEssai) return absenceEssai;
  if (cheminLu().jour === aujourdhui()) return cheminLu().jour;
  const jours = [];
  const c = cheminLu(), jourDe = ms => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  if (c.jour) jours.push(c.jour);
  for (const j of suivi.jours || []) jours.push(String(j));
  for (const k of ["sorties", "enquetes", "defisLieu", "memoire"]) for (const z of Object.values(suivi[k] || {})) if (z && z.quand) jours.push(jourDe(z.quand));
  for (const l of Object.values(notesTerrain || {})) for (const n of l) jours.push(dateDeJour(n[0]).iso);
  return jours.reduce((a, b) => b > a ? b : a, "");
}
function retourApresAbsence() { const j = dernierJourJoue(); return !!j && ecartJours(j, aujourdhui()) >= RETOUR_JOURS; }

// Les espèces à retrouver : celles du territoire où l'on est (s'il y en a trois au carnet), sinon tout le carnet
function especesRetour() {
  const t = territoireActif(), bonnes = e => estIdentifiee(e) && estReconnue(e) && jouableEnJeu(e);
  let l = especesDe(t).filter(bonnes);
  if (l.length < RETOUR_ESPECES) l = ESPECES.filter(bonnes);
  if (l.length < RETOUR_ESPECES) return [];
  const revues = cheminLu().revues || {};
  const etat = e => {
    const notes = (notesTerrain[e.nom_courant] || []).slice().sort((a, b) => a[0] - b[0]);
    const r = revues[e.nom_courant] || 0, d = notes.length ? notes[notes.length - 1][0] : 0;
    // manquée la dernière fois qu'on l'a demandée, et pas retrouvée depuis
    const essais = notes.filter(n => n[4] & (NOTE_PREMIER_COUP | NOTE_APRES_ERREUR)), n = essais[essais.length - 1];
    return { e, manquee: !!n && !!(n[4] & NOTE_APRES_ERREUR) && n[0] > r, vue: Math.max(d, r), h: hasardDuJour(e.nom_courant) };
  };
  return l.map(etat).sort((a, b) => (b.manquee - a.manquee) || (a.vue - b.vue) || (a.h - b.h)).slice(0, RETOUR_ESPECES).map(z => z.e);
}
// Les formes sous lesquelles elle a déjà été reconnue (ses notes de terrain), et toujours la photo
function formesVuesRetour(e) {
  const lettres = (notesTerrain[e.nom_courant] || []).map(n => n[3]).join("");
  return new Set(["photo", ...Object.keys(FACON_FORME_SORTIE).filter(f => lettres.includes(FACON_FORME_SORTIE[f]))]);
}

// ---- La suite (49) ----
function suiteRetour() {
  const c = cheminLu(), commencee = c.retour && Array.isArray(c.retour.noms);
  if (!commencee && !retourApresAbsence()) return null;
  // R429 : « Vos animaux du jour » (55) fait déjà revoir les animaux après une absence : les retrouvailles lui laissent la place
  if (!commencee && typeof rdvOccupeAccueil === "function" && rdvOccupeAccueil()) return null;
  let l = commencee ? c.retour.noms.map(especeParNom).filter(e => e && estIdentifiee(e)) : [];
  if (l.length < 2) l = especesRetour();
  if (l.length < 2) return null;
  const mot = l.length === 2 ? "deux" : "trois";
  return { genre: "retour", habit: "terrain", id: "retour", t: territoireActif(), bouton: commencee ? "Reprendre" : "Les retrouver", eti: "Bon retour",
    titre: `Retrouvez ${mot} espèces`, court: "vos retrouvailles", sous: "de votre carnet · 1 minute", raison: "", photo: "", ronds: l,
    action: versTerrainChemin(() => lancerRetour(l)), apres: { sansRetour: true } };
}
function passerRetour() { noterPresence(); sauvegarder(); }

// ---- La partie ----
function lancerRetour(especes) {
  const t = territoireActif();
  let carnet = especesDe(t).filter(e => estIdentifiee(e) && jouableEnJeu(e));
  if (carnet.length < 4 || especes.some(e => !carnet.includes(e))) carnet = ESPECES.filter(e => estIdentifiee(e) && jouableEnJeu(e));
  noterPresence();
  cheminSuivi().retour = { t, noms: especes.map(e => e.nom_courant) };
  sauvegarder();
  sortie = nouvellePartie("retour", { t, nom: "", titre: "Retrouvailles", especes: especes.slice(), aPoser: especes.slice(), total: especes.length, tousNoms: carnet.map(e => e.nom_courant) });
  montrer("sortie");
  sortieSuivante();
}
function prochaineRetour(S) {
  const e = S.aPoser.shift();
  if (!e) return null;
  S.vues = melanger(S.tousNoms.filter(n => n !== e.nom_courant && especeParNom(n).onglet === e.onglet));   // des réponses de son monde d'abord
  S.carnet = S.tousNoms;
  return composerQuestion(S, e, { formes: formesVuesRetour(e) });
}
function terminerRetour(S) {
  noterPresence();
  const c = cheminSuivi(), j = jourNote();
  c.revues = c.revues || {};
  for (const n of S.premier) c.revues[n] = j;
  S.gains = []; S.rejouee = gainRejouee("retour", S.t, null);
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
}
function htmlFinRetour(S) {
  const lignes = S.especes.map(e => { const ok = S.premier.has(e.nom_courant), m = estNomMasculin(e);
    return `<li><span class="so-rond petit">${imgMini(photoEsp(e), "")}</span><span><b>${echapper(e.nom_courant)}</b><small>${ok ? (m ? "Retrouvé" : "Retrouvée") : (m ? "Revu" : "Revue")}</small></span></li>`; }).join("");
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps">
      <small class="so-etiq">Bon retour</small><h1 class="so-nom">Retrouvailles</h1>
      <p class="so-sous">Votre carnet est comme vous l'avez laissé.</p>
      <ul class="so-histoire" style="margin-top:14px">${lignes}</ul>
      ${htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Espèces retrouvées", t: S.t, nom: "" })}
    </div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: "Retour à l'Accueil" })}</footer>`;
}

// Pour l'essai (console, F12) : simulerAbsence(5) fait croire que la dernière partie date de 5 jours (rien n'est écrit dans la
//   sauvegarde ; jouer, « Passer » ou recharger la page y met fin)
function simulerAbsence(jours = 5) {
  const d = new Date(Date.now() - jours * 86400000);
  absenceEssai = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  montrer("maison"); window.scrollTo(0, 0);
  return `Retour simulé après ${jours} jours.`;
}
