// ==================================================================
// 78. LE CALENDRIER DE LA NATURE (étape R515, 21/12/2026 ; chantier « Sensations », lot S4 ; choix d'Aubin du 20/12, 21 h 17 :
//   « Critère ✓ · 1B · 2B · 3A · 4B » ; fiche prompt_sensations_S4_code.md ; contenu Données\calendrier_nature.xlsx →
//   Outils\gen_calendrier.py → Code\calendrier_nature.js).
//   Critère : « Quelques fois par mois, en ouvrant le jeu, on apprend qu'il se passe quelque chose de vrai dehors, près de chez
//   soi, en ce moment. Une seule ligne, jamais une obligation ; on peut aller le voir dans un lieu où ça se passe. Rien à mettre
//   à jour : ça revient chaque année. »
//   • La date de l'appareil décide : le jour 1 à 15 est la 1re quinzaine du mois, le reste la 2e. Un moment est en cours dans un
//     territoire quand la quinzaine est entre son début et sa fin (une période peut passer le 31 décembre).
//   • Le grand moment (plusieurs en cours) : celui qui a commencé le plus récemment, puis le plus court. Un seul à la fois.
//   • 3A, l'Accueil : en tête du bloc « En ce moment », le grand moment (photo de sa 1re espèce, son titre, sa phrase), puis deux
//     petites lignes d'espèces au lieu de trois. Sans moment : le bloc exactement comme avant. Toucher le moment ouvre la page de
//     l'espèce si elle est déjà rencontrée, sinon la bulle « Vous la rencontrerez … ». L'ordre de l'Accueil ne change pas.
//   • 2B, la page du lieu : « En ce moment ici : … » en tête, si une sortie du lieu contient une espèce d'un moment en cours dans
//     ce territoire. Une ligne, sans bouton.
//   • 4B, la sortie : une espèce d'un moment en cours dans le territoire de la sortie passe en premier ; sa question est le fait
//     du moment (une fois par sortie). Le fait n'est posé que pour son espèce (celle de faits_questions.xlsx) : pour l'isard, le
//     fait du chamois n'est pas posé.
//   • 4B, « Vos animaux du jour » : l'espèce du moment déjà rencontrée (au carnet, pas encore « connue ») entre d'office dans les
//     huit, une fois par moment et par an, avec le fait du moment comme question (niveaux 0 et 1 ; au niveau 2, « De mémoire »
//     reste). Le compte des huit ne change pas ; les listes des sorties non plus.
//   • Le fait du moment n'est jamais posé deux fois le même jour (suivi.cal.f).
//   Pour l'essai : calDateEssai = "2026-09-20" (une date ; vide = la date de l'appareil).
//   Retour en arrière : CALENDRIER_NATURE = false (le jeu d'avant).
// ==================================================================
let CALENDRIER_NATURE = true;
let calDateEssai = "";
const CAL_RANG_PRIO = -10;   // la priorité du fait du moment dans la sortie (une note très basse = choisi d'abord)

function calDonnees() { return typeof CALENDRIER_NATURE_DONNEES !== "undefined" && Array.isArray(CALENDRIER_NATURE_DONNEES) ? CALENDRIER_NATURE_DONNEES : []; }
function calActif() { return !!CALENDRIER_NATURE && calDonnees().length > 0; }
function calEnvelopper(nom, f) {
  const a = window[nom];
  if (typeof a !== "function") return;
  window[nom] = function (...x) { return calActif() ? f.call(this, a, ...x) : a.apply(this, x); };
}

// ---- Les dates ----
function calJour() { return calDateEssai || aujourdhui(); }
function calQuinzaineDu(iso) { const m = Number(iso.slice(5, 7)), d = Number(iso.slice(8, 10)); return (m - 1) * 2 + (d <= 15 ? 0 : 1); }   // 0 à 23
function calQ(s) { const [m, x] = String(s).split("-").map(Number); return (m - 1) * 2 + x - 1; }
function calDuree(m) { return (calQ(m.fin) - calQ(m.debut) + 24) % 24 + 1; }   // en quinzaines
function calDepuis(m, q) { return (q - calQ(m.debut) + 24) % 24; }            // 0 = il commence cette quinzaine
function calEnCours(m, q) { return calDepuis(m, q) < calDuree(m); }
// l'année où ce moment a commencé (un moment de décembre à janvier, vu en janvier, a commencé l'année d'avant)
function calOccurrence(m, iso) { const an = Number(iso.slice(0, 4)); return `${m.id}|${calQuinzaineDu(iso) < calQ(m.debut) ? an - 1 : an}`; }

// ---- Les moments ----
function calEspeces(m) { return m.especes.map(n => especeParNom(n)).filter(e => e && jouableEnJeu(e)); }
function momentsDuJour(t, jour = calJour()) {
  if (!calActif() || !t) return [];
  const q = calQuinzaineDu(jour);
  return calDonnees().filter(m => m.territoires.includes(t) && calEnCours(m, q) && calEspeces(m).length
      && !(typeof eniEvite === "function" && calEspeces(m).some(e => eniEvite(e, jour))))   // R527 (82) : un moment qui montre l'animal de l'énigme du jour attend demain
    .sort((a, b) => calDepuis(a, q) - calDepuis(b, q) || calDuree(a) - calDuree(b));
}
function grandMoment(t, jour) { return momentsDuJour(t, jour)[0] || null; }
// Le fait du moment, seulement pour son espèce, et s'il n'est retenu ailleurs (une question en suspens qui l'attend)
function calFait(m, e) {
  if (!m || !m.fait || !e || typeof donneesInsolites !== "function") return null;
  const d = donneesInsolites(), f = d && d.faits.find(x => x.id === m.fait);
  if (!f || f.espece !== e.nom_courant || !f.fait || !f.faux) return null;
  if (typeof qsFaitBloque === "function" && qsFaitBloque(f.id)) return null;
  return f;
}
// Le lieu (chapitre) d'un territoire dont une sortie contient l'espèce
function calLieuA(t, nom, e) {
  try { return expeditionsDuChapitreTout(t, nom).some(x => (x.liste || []).some(z => z && z.nom_courant === e.nom_courant)); } catch (err) { return false; }
}
function calLieuDe(t, e) {
  const l = typeof lieuAReprendre === "function" ? lieuAReprendre(t) : null;
  if (l && calLieuA(t, l.nom, e)) return l;
  return (typeof chapitresDe === "function" ? chapitresDe(t) : []).find(c => calLieuA(t, c.nom, e)) || null;
}

// ---- Ce qui a été posé (suivi.cal : f, les faits posés ce jour ; rdv, les moments déjà entrés dans « Vos animaux du jour ») ----
function calEtat() {
  if (typeof suivi !== "object" || !suivi) return { j: "", f: {}, rdv: {} };
  const c = suivi.cal = suivi.cal || { j: "", f: {}, rdv: {} };
  c.rdv = c.rdv || {};
  if (c.j !== calJour()) { c.j = calJour(); c.f = {}; }
  return c;
}
function calDejaPose(id) { return !!calEtat().f[id]; }
function calNoterPose(id) { if (id) calEtat().f[id] = 1; }

// ---- 3A · L'Accueil : le grand moment en tête du bloc « En ce moment » ----
calEnvelopper("dessinerEnCeMomentMaison", function (a, t) {
  const m = grandMoment(t), zone = document.getElementById("mai-moment");
  if (!m || !zone) return a.call(this, t);
  const es = calEspeces(m), e0 = es.find(e => estReconnue(e)) || es[0];
  let l = [];
  try { l = especesEnCeMoment(t).filter(x => !m.especes.includes(x.e.nom_courant)).slice(0, 2); } catch (err) { l = []; }
  zone.classList.remove("cache");
  zone.innerHTML = `<div class="mai-d-haut"><span>${echapper(titreEnCeMoment(t))}</span><small>${majuscule(saisonActuelle())}</small></div>
    <button type="button" class="cal-moment" id="cal-moment" data-moment="${echapper(m.id)}">
      <span class="mm-ph">${imgMini(photoEsp(e0), "")}</span>
      <span class="mm-texte"><b>${echapper(m.moment)}</b><small>${echapper(m.phrase)}</small></span></button>
    ${l.length ? `<div class="mm-liste">${l.map((x, i) => `<button type="button" class="mm-esp" data-i="${i}">
        <span class="mm-ph">${imgMini(photoEsp(x.e), "")}</span>
        <span class="mm-texte"><b>${echapper(x.e.nom_courant)}</b><small>${echapper(x.l.texte)}</small></span></button>`).join("")}</div>` : ""}`;
  document.getElementById("cal-moment").onclick = () => {
    if (estReconnue(e0)) { ouvrirPageEspece(e0); return; }
    const lieu = calLieuDe(t, e0);
    afficherBulle(lieu ? `Vous ${pe(e0).la} rencontrerez ${dansLieu(lieu)}` : `Vous ${pe(e0).la} rencontrerez en jouant`);
  };
  zone.querySelectorAll(".mm-esp").forEach(b => b.onclick = () => {
    const x = l[Number(b.dataset.i)];
    if (estReconnue(x.e)) ouvrirPageEspece(x.e);
    else afficherBulle(x.lieu ? `Vous ${pe(x.e).la} rencontrerez ${dansLieu(x.lieu)}` : `Vous ${pe(x.e).la} rencontrerez en jouant`);
  });
});

// ---- 2B · La page du lieu : « En ce moment ici : … » ----
function calMomentDuLieu(t, nom) { return momentsDuJour(t).find(m => calEspeces(m).some(e => calLieuA(t, nom, e))) || null; }
calEnvelopper("dessinerPageLieu", function (a, ...x) {
  const r = a.apply(this, x);
  try {
    const L = typeof lieuAffiche !== "undefined" ? lieuAffiche : null;
    if (L && !L.site && !L.finale) {
      const m = calMomentDuLieu(L.t, L.nom), zone = document.querySelector("#vue-lieu .lieu-sombre");
      if (m && zone && !zone.querySelector(".cal-lieu")) {
        const p = document.createElement("p");
        p.className = "cal-lieu"; p.dataset.moment = m.id;
        p.innerHTML = `En ce moment ici : <b>${echapper(m.lieu)}</b>`;
        zone.prepend(p);
      }
    }
  } catch (err) { /* la page du lieu reste comme avant */ }
  return r;
});

// ---- 4B · La sortie : l'espèce du moment en premier, sa question = le fait du moment ----
let calSortie = null;   // { m, e, f } le temps de composer la sortie
function calChoisirSortie(S) {
  if (!S || S.genre !== "sortie" || S.essai || !S.x) return null;
  const noms = new Set((S.x.liste || []).filter(e => e && jouableEnJeu(e)).map(e => e.nom_courant));
  for (const m of momentsDuJour(S.x.territoire)) for (const e of calEspeces(m)) {
    if (!noms.has(e.nom_courant)) continue;
    const f = calFait(m, e);
    return { m, e, f: f && !calDejaPose(f.id) ? f : null };
  }
  return null;
}
calEnvelopper("preparerSortieFaits", function (a, S) {
  try { calSortie = calChoisirSortie(S); } catch (err) { calSortie = null; }
  try {
    const r = a.call(this, S);
    if (calSortie && S) {
      const p = S.sf && S.sf.plan, pose = !!calSortie.f && Array.isArray(p) && p.some(s => s && s.f && s.f.id === calSortie.f.id);
      S.cal = { moment: calSortie.m.id, espece: calSortie.e.nom_courant, fait: pose ? calSortie.f.id : "" };
      if (pose) calNoterPose(calSortie.f.id);
    }
    return r;
  } finally { calSortie = null; }
});
calEnvelopper("paOrdre", function (a, neufs, connus) {
  const o = a.call(this, neufs, connus), c = calSortie && calSortie.e;
  if (!c) return o;
  const i = o.findIndex(e => e && e.nom_courant === c.nom_courant);
  if (i > 0) o.unshift(o.splice(i, 1)[0]);
  return o;
});
calEnvelopper("paFaits", function (a, ...x) {
  const l = a.apply(this, x), f = calSortie && calSortie.f;
  if (f) for (const c of l) if (c.f && c.f.id === f.id) { c.rang = CAL_RANG_PRIO; c.calPrio = true; }
  return l;
});
// la forme rare et « Leur vie » ne prennent pas la page de question de l'espèce du moment
const calEstEspeceSortie = e => !!(calSortie && calSortie.f && e && e.nom_courant === calSortie.e.nom_courant);
calEnvelopper("sfRaresDe", function (a, e, ...x) { return calEstEspeceSortie(e) ? [] : a.call(this, e, ...x); });
calEnvelopper("sfEtapeVie", function (a, x, liste, ...y) {
  const v = a.call(this, x, liste, ...y);
  return v && v.E && Array.isArray(v.E.especes) && v.E.especes.some(calEstEspeceSortie) ? null : v;
});
// une fois la sortie composée, le rang reprend sa valeur ordinaire
calEnvelopper("composerSortieFaits", function (a, ...x) {
  const p = a.apply(this, x);
  if (p && Array.isArray(p.plan)) for (const s of p.plan) if (s && s.rang === CAL_RANG_PRIO) { s.rang = 0; s.calMoment = true; }
  return p;
});

// ---- 4B · « Vos animaux du jour » ----
// L'espèce du moment qui peut entrer d'office ce jour-là (une fois par moment et par an)
function calRdvCandidat(jour) {
  if (typeof rdvAnimaux !== "function" || typeof niveauRdv !== "function") return null;
  if (calDateEssai) jour = calDateEssai;   // (l'essai : la date choisie, pas celle de « Vos animaux du jour »)
  const t = typeof territoireActif === "function" ? territoireActif() : "", c = calEtat();
  const carnet = new Set(rdvAnimaux().map(e => e.nom_courant));
  for (const m of momentsDuJour(t, jour)) {
    if (c.rdv[calOccurrence(m, jour)]) continue;
    const e = calEspeces(m).find(z => carnet.has(z.nom_courant) && niveauRdv(z) < RDV_CONNU);
    if (e) return { m, e, cle: calOccurrence(m, jour) };
  }
  return null;
}
calEnvelopper("rdvDuJour", function (a, ...x) {
  const l = a.apply(this, x), jour = x[0] || rdvJour();
  let c = null;
  try { c = calRdvCandidat(jour); } catch (err) { c = null; }
  if (!c || l.some(e => e.nom_courant === c.e.nom_courant)) return l;
  return [c.e, ...l].slice(0, RDV_PAR_JOUR);   // d'office, sans changer le compte des huit
});
calEnvelopper("composerRdv", function (a, S, e) {
  const se = S && S.seance;
  if (se && se.cal === undefined) {   // la première question de la séance : le moment est-il dedans ?
    let c = null;
    try { c = calRdvCandidat(se.j); } catch (err) { c = null; }
    se.cal = c && se.noms.includes(c.e.nom_courant) ? { nom: c.e.nom_courant, moment: c.m.id } : null;
    if (se.cal) calEtat().rdv[c.cle] = 1;
  }
  if (se && se.cal && e && e.nom_courant === se.cal.nom && niveauRdv(e) < 2) {
    const m = calDonnees().find(z => z.id === se.cal.moment), f = calFait(m, e);
    if (f && !calDejaPose(f.id)) {
      calNoterPose(f.id);
      return { type: "rdv", sorte: "fait", forme: "vf", e, f, dit: Math.random() < 0.5, options: [true, false], niveau: niveauRdv(e), calMoment: true };
    }
  }
  return a.call(this, S, e);
});

// ---- Pour le test et la console ----
function calResume(t = territoireActif()) {
  const m = grandMoment(t);
  return { actif: calActif(), jour: calJour(), quinzaine: calQuinzaineDu(calJour()), territoire: t, moments: momentsDuJour(t).map(z => z.id), grand: m ? m.id : "" };
}
