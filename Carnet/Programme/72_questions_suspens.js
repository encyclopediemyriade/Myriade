// ==================================================================
// Étape R487 (19/12/2026, chantier « Sensations », lot S2 : LES QUESTIONS EN SUSPENS ; choix d'Aubin du 19/12, 14 h 03 et
//   16 h 34 : 8A · 9A · 10A · 11B · 12B ; fiche reprise_sensations.md ; contenu Données\questions_suspens.xlsx →
//   Outils\gen_questions_suspens.py → Code\questions_suspens.js).
//   Remarque d'Aubin : « Il faut que ce soit clair et que ça ne complique pas trop le jeu. »
//   • Une sortie sur trois (8A : la 3e, la 6e, la 9e… sortie terminée, toutes sorties comptées) laisse ouverte la question de son
//     lieu, si elle peut être posée : jamais posée, moins de trois questions ouvertes, son fait (fait_id) jamais vu par le joueur
//     (sortie, finale, « Vos animaux du jour », défi, pari…), ni l'anecdote « Le saviez-vous ? » d'où vient ce fait (règle 8).
//     Sinon, rien ne se passe : pas de remplaçante, rien n'est dit.
//   • Une question par lieu. Dans son lieu de départ, son fait n'est pas posé tant que la question attend (la sortie qui la pose
//     comprise, règle 3) : QS_RESERVER_AU_DEPART.
//   • En fin de sortie (11B) : une carte sobre en pointillés sous « Sortie terminée ! » (« Question en suspens », la question,
//     son indice de lieu, 10A) ; la première fois, une ligne dessous : « Sa réponse vous attend plus tard, dans un autre lieu.
//     Rien à faire. » Après un temps de lecture, la carte s'envole vers l'onglet Carnet (environ 1 s) et laisse une ligne
//     « Rangée dans votre carnet » ; un petit point reste sur l'onglet Carnet jusqu'à ce qu'on l'ouvre. « Réduire les
//     animations » : pas d'envol ; la carte reste, la ligne et le point tout de suite.
//   • La réponse (règle 4) : quand le fait d'une question ouverte est posé dans une sortie d'un AUTRE lieu (juste ou faux, peu
//     importe), la carte « Question résolue » (12B : la question, la photo de l'espèce, la réponse, « D'accord ») vient juste
//     après l'écran d'explication. Dans une sortie d'un autre lieu où vit l'espèce, ce fait passe en priorité : il prend la place
//     d'un autre fait de cette espèce, jamais une question en plus. Ailleurs (le lieu de départ, « Vos animaux du jour », la
//     ligne de l'erreur qui apprend…), le fait d'une question ouverte n'est pas posé : sa réponse ne vient que d'une sortie.
//   • Le Carnet : une entrée « Questions en suspens » sous le titre, dès la première question posée ; sa page : les ouvertes en
//     haut (question et indice), les résolues dessous (question et réponse, en vert pâle). La réponse s'écrit aussi sur la page
//     de l'espèce quand le fait a une case (case_page, R436 : ecrireCaseFait, comme tout fait posé) ; sinon rien n'est ajouté.
//   • Aucun compteur, aucun gain, aucun badge ; une question jamais résolue ne coûte rien. Les sons « Bois » (S1) : la page qui
//     se tourne pour l'envol, « bois_resolue » (le dernier accord en plus court, fabriquer_sons_bois.py) pour la carte résolue.
//   • Les sauvegardes d'avant se chargent telles quelles (suivi.qs naît vide : aucune question ouverte).
//   • R488 (19/12, choix B1 d'Aubin après la mesure : 81 sorties d'attente, la réponse ne venant que d'un autre territoire) : la
//     réponse vient d'abord dans la sortie de SON lieu où vit l'espèce (une seule par espèce), quelques sorties plus loin ; une
//     question n'est posée que si cette sortie reste à jouer ; « une sortie sur trois » devient « au moins trois sorties
//     d'écart ». Ligne : « Sa réponse vous attend un peu plus loin, au fil de vos sorties. Rien à faire. » Les sorties
//     d'autres lieux donnent toujours la réponse aussi.
//   Retour en arrière : QUESTIONS_SUSPENS = false (le jeu d'avant).
// ==================================================================
let QUESTIONS_SUSPENS = true;
const QS_RYTHME = 3, QS_OUVERTES_MAX = 3;
let QS_CARTE_RESOLUE = true;        // R488 : la carte « Question résolue » (éteint : la réponse est notée sans carte ; les anciens blocs du test)
let QS_RESERVER_AU_DEPART = true;   // le fait d'une question pas encore posée n'est posé nulle part (il attend sa question)
const QS_RANG_PRIO = -10;           // la priorité d'un fait attendu (une note très basse = choisi d'abord)
const QS_LECTURE_MS = 2600;         // le temps de lire la carte avant l'envol
const QS_ENVOL_MS = 1000;
const QS_LIGNE_PREMIERE = "Sa réponse vous attend un peu plus loin, au fil de vos sorties. Rien à faire.";   // R488
if (typeof SENS_NOMS !== "undefined" && !SENS_NOMS.includes("resolue")) SENS_NOMS.push("resolue");   // lu à l'avance avec les sons de S1

// ---- Les données ----
let qsIdx = null;
function qsDonnees() { return typeof QUESTIONS_SUSPENS_DONNEES !== "undefined" && Array.isArray(QUESTIONS_SUSPENS_DONNEES) ? QUESTIONS_SUSPENS_DONNEES : []; }
function qsIndex() {
  if (qsIdx) return qsIdx;
  qsIdx = { id: {}, lieu: {}, fait: {}, espece: {} };
  for (const q of qsDonnees()) { qsIdx.id[q.id] = q; qsIdx.lieu[q.territoire + "|" + q.lieu] = q; qsIdx.fait[q.fait] = q; qsIdx.espece[q.espece] = q; }
  return qsIdx;
}
function qsActif() { return !!QUESTIONS_SUSPENS && qsDonnees().length > 0 && typeof suivi === "object" && !!suivi; }
function qsEtat() {
  const s = suivi.qs = suivi.qs && typeof suivi.qs === "object" ? suivi.qs : {};
  if (!Array.isArray(s.ouvertes)) s.ouvertes = [];
  for (const k of ["posees", "resolues", "vus", "anec"]) if (!s[k] || typeof s[k] !== "object") s[k] = {};
  return s;
}
function qsPosee(q) { return !!(q && qsEtat().posees[q.id]); }
function qsOuverte(q) { return !!q && qsEtat().ouvertes.includes(q.id); }
function qsResolue(q) { return !!(q && qsEtat().resolues[q.id]); }
function qsOuvertes() { return qsEtat().ouvertes.map(id => qsIndex().id[id]).filter(Boolean); }
// Les sorties terminées (toutes, rejouées comprises : suivi.sorties[id].jouees, 45)
function qsSortiesTerminees() { let n = 0; for (const k in (suivi && suivi.sorties) || {}) n += Number(suivi.sorties[k].jouees) || 0; return n; }
// Le fait déjà vu : trouvé ou lu (sortie, finale, défi, pari : suivi.insolites, suivi.insolitesVus), lu dans « Vos animaux du
//   jour » (suivi.qs.vus), ou son anecdote déjà montrée (suivi.qs.anec, règle 8)
function qsFaitVu(q) {
  const id = q.fait, s = qsEtat();
  return !!((suivi.insolites && suivi.insolites[id]) || (suivi.insolitesVus && suivi.insolitesVus[id]) || s.vus[id] || (q.anecdote && s.anec[q.espece + "|" + q.anecdote]));
}
function qsPeutPoser(q) { return !!q && !qsPosee(q) && qsEtat().ouvertes.length < QS_OUVERTES_MAX && !qsFaitVu(q); }

// ---- La partie en cours ----
function qsSortieJouee(S) { return !!(S && S.genre === "sortie" && !S.essai && S.x); }
function qsLieuDe(S) { return S && S.x ? S.x.territoire + "|" + S.x.chapitre : ""; }
// Ce fait peut-il être posé ici ? (la sortie qui pose la question le garde ; une question ouverte n'a sa réponse que dans une
//   sortie, R488 : celle de son lieu où vit l'espèce, ou une sortie d'un autre lieu)
function qsFaitBloque(id) {
  if (!qsActif()) return false;
  const q = qsIndex().fait[id];
  if (!q || qsResolue(q)) return false;
  const S = typeof sortie !== "undefined" ? sortie : null;
  if (S && S.qsDepart === q) return true;
  if (qsOuverte(q)) return !qsSortieJouee(S);
  return !!(QS_RESERVER_AU_DEPART && !qsFaitVu(q));   // pas encore posée : son fait attend la question (mesure du 19/12)
}
// Le fait d'une question ouverte, dans une autre sortie (R488 : du même lieu ou d'ailleurs) : en priorité
function qsFaitPrioritaire(id) {
  if (!qsActif()) return false;
  const q = qsIndex().fait[id], S = typeof sortie !== "undefined" ? sortie : null;
  return !!(q && qsOuverte(q) && qsSortieJouee(S) && S.qsDepart !== q);
}
// R488 (choix B1 d'Aubin, 19/12) : la sortie de son lieu où vit l'espèce n'est pas encore jouée (la réponse viendra là, quelques
//   sorties plus loin ; chaque espèce d'une question ne sort que dans une sortie de son lieu)
function qsAttendueAuLieu(q, S) {
  if (typeof expeditionsDuChapitre !== "function") return false;
  const x0 = S && S.x;
  return expeditionsDuChapitre(q.territoire, q.lieu).some(x => x !== x0 && (!x0 || x.id !== x0.id) && (x.liste || []).some(e => e && e.nom_courant === q.espece)
    && !(suivi.sorties && suivi.sorties[x.id] && Number(suivi.sorties[x.id].jouees) > 0));
}
function qsEnvelopper(nom, f) {
  const a = window[nom];
  if (typeof a !== "function") return;
  window[nom] = function (...x) { return f.call(this, a, ...x); };
}

// ---- Les faits : retenus là où ils ne doivent pas venir, prioritaires là où la réponse est attendue ----
// (jamais au point de laisser une espèce sans aucun fait : elle ne pourrait plus entrer au carnet)
function qsFiltrer(l) { if (!qsActif() || !Array.isArray(l)) return l; const g = l.filter(f => !qsFaitBloque(f.id)); return g.length ? g : l; }
qsEnvelopper("sfFaitsDe", function (a, nom) { return qsFiltrer(a.call(this, nom)); });
qsEnvelopper("rdvFaits", function (a, e) { return qsFiltrer(a.call(this, e)); });
// la sortie « un animal à la fois » (66) et la sortie mêlée d'avant (54) : un fait attendu passe devant les autres faits de l'espèce
qsEnvelopper("paFaits", function (a, ...x) {
  const l = a.apply(this, x);
  if (qsActif()) for (const c of l) if (c.f && qsFaitPrioritaire(c.f.id)) { c.rang = QS_RANG_PRIO; c.qsPrio = true; }
  return l;
});
qsEnvelopper("sfCandidats", function (a, ...x) {
  const r = a.apply(this, x);
  if (qsActif()) for (const k in r) for (const c of r[k]) if (c.f && qsFaitPrioritaire(c.f.id)) { c.rang = QS_RANG_PRIO; c.qsPrio = true; }
  return r;
});
// (seulement dans la sortie « un animal à la fois » (66), où la forme spéciale prend la page de question d'un animal ; la sortie
//   mêlée d'avant pose ses formes à part)
function qsParAnimal() { return true; }
// la forme rare de la sortie (« Et si… ? », la scène, l'intrus) va sur un autre animal que celui dont la réponse est attendue
//   (sinon elle prenait sa page de question : mesure du 19/12)
qsEnvelopper("sfRaresDe", function (a, e, ...x) {
  if (qsActif() && qsParAnimal() && e) { const q = qsIndex().espece[e.nom_courant]; if (q && qsFaitPrioritaire(q.fait)) return []; }
  return a.call(this, e, ...x);
});
// R488 : de même, « Leur vie » ne prend pas la page de question d'un animal dont la réponse est attendue dans cette sortie
//   (mesure du 19/12 : 14 réponses manquées ainsi) ; la sortie a alors une forme rare à la place
qsEnvelopper("sfEtapeVie", function (a, x, liste, ...y) {
  const v = a.call(this, x, liste, ...y);
  if (!v || !qsActif() || !qsParAnimal() || !v.E || !Array.isArray(v.E.especes)) return v;
  const attendue = e => { const q = e && qsIndex().espece[e.nom_courant]; return !!q && qsFaitPrioritaire(q.fait) && (liste || []).some(z => z && z.nom_courant === e.nom_courant); };
  return v.E.especes.some(attendue) ? null : v;
});
// une fois la sortie composée, le rang reprend sa valeur ordinaire (rang 2 = une redite)
qsEnvelopper("composerSortieFaits", function (a, ...x) {
  const p = a.apply(this, x);
  if (p && Array.isArray(p.plan)) for (const s of p.plan) if (s && s.rang === QS_RANG_PRIO) { s.rang = 0; s.qsPrio = true; }
  return p;
});
// La sortie qui posera la question de son lieu : choisie au départ, pour ne pas poser son fait. R488 : au moins trois sorties
//   terminées depuis la dernière question posée (la 3e sortie pour la première), et seulement si la sortie de son lieu où vit
//   l'espèce reste à jouer ; sinon la question attend une sortie suivante (elle n'est pas perdue)
//   R505 (20/12, choix d'Aubin après le test de la 1.90.0 : « Dès la 1re sortie ») : la première sortie jouée dans un lieu pose
//   sa question, sans attendre trois sorties d'écart (avant : à Salers, le moineau de la 1re sortie, la question ne venait jamais ;
//   16 lieux ont leur espèce dans la 1re sortie, 19 dans la 2e). Toujours si la sortie de l'espèce, dans ce lieu, reste à jouer
//   (sa réponse vient là). Quand l'espèce est dans cette 1re sortie (16 lieux, dont Salers et Strasbourg), elle ne vit dans
//   aucun autre lieu de son territoire : la réponse ne viendrait que d'un autre territoire (mesure du 20/12 : 60 à 109 sorties
//   d'attente, 2 jamais) ; la question n'est pas posée là (pour ces lieux : changer l'espèce de la question, à décider).
//   Sinon (trois questions ouvertes…), la règle R488 reste pour les sorties suivantes du lieu. Retour : QS_PREMIERE_SORTIE = false.
let QS_PREMIERE_SORTIE = true;
function qsPremiereDuLieu(S) {
  if (!S || !S.x || typeof expeditionsDuChapitre !== "function") return false;
  return !expeditionsDuChapitre(S.x.territoire, S.x.chapitre).some(x => suivi.sorties && suivi.sorties[x.id] && Number(suivi.sorties[x.id].jouees) > 0);
}
qsEnvelopper("preparerSortieFaits", function (a, S) {
  const n = qsActif() && qsSortieJouee(S) ? qsSortiesTerminees() + 1 : 0;
  if (n) {
    const q = qsIndex().lieu[qsLieuDe(S)];
    if (q && qsPeutPoser(q)) {
      if (QS_PREMIERE_SORTIE && qsPremiereDuLieu(S) && qsAttendueAuLieu(q, S)) { S.qsDepart = q; S.qsRang = n; }
      else if (n - (Number(qsEtat().derniere) || 0) >= QS_RYTHME && qsAttendueAuLieu(q, S)) { S.qsDepart = q; S.qsRang = n; }
    }
  }
  return a.call(this, S);
});

// ---- Ce que le joueur a déjà vu, en dehors des faits notés ailleurs ----
// « Vos animaux du jour » (55) : un fait posé, juste ou faux
qsEnvelopper("noterRdv", function (a, S, s, ...x) {
  if (qsActif() && s && s.f && s.f.id && qsIndex().fait[s.f.id]) qsEtat().vus[s.f.id] = 1;
  return a.call(this, S, s, ...x);
});
// les anecdotes « Le saviez-vous ? » montrées : sur la page de l'espèce (toutes celles qui se lisent), ailleurs la plus récente
function qsNoterAnecdote(e, niveaux) {
  if (!qsActif() || !e || !qsIndex().espece[e.nom_courant]) return;
  const s = qsEtat();
  for (const n of niveaux) s.anec[e.nom_courant + "|" + n] = 1;
}
qsEnvelopper("blocAnecdotes", function (a, e) {
  const h = a.call(this, e);
  try { if (qsActif() && e && typeof medailleAnecdotes === "function" && typeof anecdotesDe === "function" && anecdotesDe(e)) {
    const m = medailleAnecdotes(e), A = anecdotesDe(e); qsNoterAnecdote(e, [1, 2, 3].filter(n => n <= m && A[MEDAILLES[n]])); } } catch (err) { /* rien */ }
  return h;
});
qsEnvelopper("anecdotesGagnees", function (a, e) {
  const r = a.call(this, e);
  if (r && r[0]) qsNoterAnecdote(e, [r[0].niveau]);
  return r;
});
// la ligne de l'erreur qui apprend (71) : jamais le fait d'une question pas encore résolue
qsEnvelopper("sensFaitDe", function (a, e) {
  if (!qsActif() || !e) return a.call(this, e);
  const l = (typeof QUESTIONS_INSOLITES !== "undefined" && QUESTIONS_INSOLITES.faits || []).filter(f => f.espece === e.nom_courant && f.fait);
  const q = qsIndex().espece[e.nom_courant];
  if (!q || qsResolue(q) || !l.some(f => f.id === q.fait)) return a.call(this, e);
  const autres = l.filter(f => f.id !== q.fait);
  if (!autres.length) return "";
  const vus = suivi.insolites || {}, f = autres.find(x => vus[x.id]) || autres[0];
  return String(f.fait).trim();
});

// ---- Poser la question : à la fin de la sortie qui la porte ----
qsEnvelopper("terminerPartieSortie", function (a, ...x) {
  const S = typeof sortie !== "undefined" ? sortie : null;
  if (qsActif() && S && !S.fin && S.sf && S.qsDepart && qsSortieJouee(S) && qsPeutPoser(S.qsDepart)) {
    const q = S.qsDepart, s = qsEtat();
    s.ouvertes.push(q.id); s.posees[q.id] = Date.now(); s.point = true; s.derniere = S.qsRang || qsSortiesTerminees() + 1;
    S.qsPosee = q; S.qsPremiere = !s.explique; s.explique = true;
  }
  return a.apply(this, x);
});
function qsHtmlCartePosee(S) {
  const q = S.qsPosee;
  return `<div class="qs-pose" id="qs-pose"><div class="qs-carte" id="qs-carte"><small class="qs-etiq">Question en suspens</small>
      <p class="qs-q">${echapper(q.question)}</p><p class="qs-indice">${echapper(q.indice)}</p></div>
      <p class="qs-range" id="qs-range" hidden>Rangée dans votre carnet, avec vos questions en suspens.</p>
      ${S.qsPremiere ? `<p class="qs-premiere">${echapper(QS_LIGNE_PREMIERE)}</p>` : ""}</div>`;
}
qsEnvelopper("htmlFinSortieFaits", function (a, S, ...x) {
  const h = a.call(this, S, ...x);
  if (!qsActif() || !S || !S.qsPosee) return h;
  const k = h.indexOf("</h1>");
  return k < 0 ? h : h.slice(0, k + 5) + qsHtmlCartePosee(S) + h.slice(k + 5);
});
function qsReduit() { return typeof animationsReduites === "function" ? animationsReduites() : !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
function qsVisible(el) { if (!el) return null; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight ? r : null; }
// L'envol : une copie de la carte part vers l'onglet Carnet ; la carte laisse sa ligne
function qsRanger(S, anime) {
  const carte = document.getElementById("qs-carte"), ligne = document.getElementById("qs-range");
  if (!carte || S.qsRangee) return;
  S.qsRangee = true;
  // l'onglet Carnet ; pendant la sortie sur téléphone, il est caché : la pastille du carnet, en haut à droite (même porte)
  const cible = qsVisible(document.getElementById("onglet-carnet")) || qsVisible(document.querySelector(".pastille-carnet")) || qsVisible(document.getElementById("so-carnet"));
  // sans envol (animations réduites), la carte reste lisible : la ligne « Rangée… » s'ajoute dessous
  const finir = () => { if (carte.isConnected && anime) carte.classList.add("qs-partie"); if (ligne) ligne.hidden = false; qsMajPoint(); };
  const depart = anime && cible ? qsVisible(carte) : null;
  if (!depart) { finir(); return; }
  const v = carte.cloneNode(true); v.removeAttribute("id"); v.classList.add("qs-vol"); v.setAttribute("aria-hidden", "true");
  Object.assign(v.style, { left: depart.left + "px", top: depart.top + "px", width: depart.width + "px", height: depart.height + "px" });
  document.body.appendChild(v);
  const dx = cible.left + cible.width / 2 - (depart.left + depart.width / 2), dy = cible.top + cible.height / 2 - (depart.top + depart.height / 2);
  carte.classList.add("qs-envolee");   // sa place reste le temps du vol (rien ne saute à l'écran)
  if (typeof jouerSonBois === "function") jouerSonBois("page");
  const anim = v.animate ? v.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 30}px) scale(.55)`, opacity: .9, offset: .55 },
    { transform: `translate(${dx}px, ${dy}px) scale(.08)`, opacity: 0 }], { duration: QS_ENVOL_MS, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" }) : null;
  const fin = () => { v.remove(); finir(); };
  if (anim) anim.onfinish = fin; else setTimeout(fin, QS_ENVOL_MS);
}
qsEnvelopper("brancherFinSortie", function (a, S, ...x) {
  const r = a.call(this, S, ...x);
  if (qsActif() && S && S.qsPosee && !S.qsRangee) {
    if (qsReduit()) qsRanger(S, false);
    else setTimeout(() => { if (typeof sortie !== "undefined" && sortie === S && S.fin) qsRanger(S, true); else { S.qsRangee = true; qsMajPoint(); } }, QS_LECTURE_MS);
  }
  return r;
});

// ---- Le petit point sur l'onglet Carnet, jusqu'à ce qu'on l'ouvre ----
function qsMajPoint() {
  const b = document.getElementById("onglet-carnet");
  if (!b) return;
  const on = qsActif() && !!qsEtat().point;
  b.classList.toggle("qs-point", on);
  if (on) b.setAttribute("aria-label", "Carnet · une question en suspens rangée"); else b.removeAttribute("aria-label");
}
qsEnvelopper("montrer", function (a, vue, ...x) {
  if (vue !== "carnet") qsPageOuverte = false;
  const r = a.call(this, vue, ...x);
  if (qsActif() && vue === "carnet" && qsEtat().point) { qsEtat().point = false; if (typeof sauvegarder === "function") sauvegarder(); }
  // la carte est encore à l'écran de fin, pas encore rangée : le point attend qu'elle parte (sinon il s'allume tout de suite)
  const S = typeof sortie !== "undefined" ? sortie : null;
  if (!(S && S.qsPosee && !S.qsRangee && vue === "sortie")) qsMajPoint();
  return r;
});
if (document.readyState === "complete") setTimeout(qsMajPoint, 400); else window.addEventListener("load", () => setTimeout(qsMajPoint, 400), { once: true });

// ---- La réponse : le fait d'une question ouverte, posé dans une autre sortie (R488 : de son lieu ou d'ailleurs) ----
qsEnvelopper("noterEtonnantVu", function (a, id, ...x) {
  const r = a.call(this, id, ...x);
  if (!qsActif()) return r;
  const q = qsIndex().fait[id], S = typeof sortie !== "undefined" ? sortie : null;
  if (q && qsOuverte(q) && qsSortieJouee(S) && S.qsDepart !== q) {
    const s = qsEtat();
    s.ouvertes = s.ouvertes.filter(z => z !== q.id);
    s.resolues[q.id] = { quand: Date.now(), lieu: S.x.chapitre };
    if (QS_CARTE_RESOLUE) (S.qsAResoudre = S.qsAResoudre || []).push(q);
    if (typeof sauvegarder === "function") sauvegarder();
  }
  return r;
});
function qsHtmlResolue(S, q) {
  const e = typeof especeParNom === "function" ? especeParNom(q.espece) : null;
  const photo = e && typeof photoEsp === "function" && typeof estRenseigne === "function" && estRenseigne(photoEsp(e)) ? photoEsp(e) : "";
  return `<div class="so">${teteSortie(S)}<main class="so-main"><div class="so-carte qs-resolue-carte" role="status">
      <div class="so-corps"><small class="so-etiq qs-etiq-ok">Question résolue</small>
      <p class="qs-q">${echapper(q.question)}</p></div>
      ${photo ? `<div class="so-photo so-photo-ajustee qs-photo" data-ajuste="130|240">${imgEntiere(photo, q.espece)}</div>` : ""}
      <div class="so-corps"><p class="qs-nom">${echapper(q.espece)}</p><p class="qs-reponse">${echapper(q.reponse)}</p></div></div></main>
    <footer class="so-pied"><button type="button" class="so-btn" id="so-suite">D'accord <span aria-hidden="true">▶</span></button></footer></div>`;
}
function qsDessinerResolue(S) {
  const zone = document.getElementById("vue-sortie");
  if (!zone || !S.qsCarte) return;
  zone.innerHTML = qsHtmlResolue(S, S.qsCarte);
  document.getElementById("so-quitter").onclick = quitterSortie;
  const b = document.getElementById("so-suite");
  b.onclick = ev => { if (!(typeof toucherTropRapproche === "function" && toucherTropRapproche(ev))) sortieSuivante(); };
  b.focus({ preventScroll: true });
  if (typeof ajusterPhotoEcran === "function") ajusterPhotoEcran(zone);
}
// La carte « Question résolue » s'intercale entre l'explication et la suite ; « D'accord » reprend la sortie
qsEnvelopper("sortieSuivante", function (a, ...x) {
  const S = typeof sortie !== "undefined" ? sortie : null;
  if (S && S.qsCarte) S.qsCarte = null;   // « D'accord »
  if (S && !S.fin && S.qsAResoudre && S.qsAResoudre.length && QUESTIONS_SUSPENS) {   // (deux à la suite : l'une après l'autre)
    S.qsCarte = S.qsAResoudre.shift();
    if (typeof arreterCri === "function") arreterCri();
    qsDessinerResolue(S);
    if (typeof jouerSonBois === "function") jouerSonBois("resolue");
    window.scrollTo(0, 0);
    return;
  }
  return a.apply(this, x);
});
// un écran redessiné pendant la carte (retour du téléphone, changement de taille) : la carte reste
qsEnvelopper("dessinerSortie", function (a, ...x) {
  const S = typeof sortie !== "undefined" ? sortie : null;
  if (S && S.qsCarte && !S.fin) { qsDessinerResolue(S); return; }
  return a.apply(this, x);
});

// ---- Le Carnet : l'entrée « Questions en suspens », et sa page ----
let qsPageOuverte = false;
function qsAuMoinsUne() { return qsActif() && Object.keys(rencontreOuverte() ? qsEtat().resolues : qsEtat().posees).length > 0; }   // R783 : les rencontres n'en posent pas ; on relit celles qui sont résolues
function qsHtmlEntree() {
  const o = rencontreOuverte() ? [] : qsOuvertes();
  const petit = o.length ? o[o.length - 1].question : "Toutes résolues · relire les réponses";
  return `<section class="qs-bloc" aria-label="Questions en suspens"><div class="cn5-themes"><button type="button" class="cn5-theme qs-entree" id="qs-entree">
      <span class="cn5-th-nom">Questions en suspens</span><small>${echapper(petit)}</small><i aria-hidden="true">▶</i></button></div></section>`;
}
function qsHtmlPage() {
  const s = qsEtat(), I = qsIndex().id;
  const ouvertes = rencontreOuverte() ? [] : qsOuvertes().slice().reverse();
  const resolues = Object.keys(s.resolues).map(id => ({ q: I[id], t: s.resolues[id].quand || 0 })).filter(z => z.q).sort((u, v) => v.t - u.t).map(z => z.q);
  const li = q => `<li class="qs-ouverte"><p class="qs-q">${echapper(q.question)}</p><p class="qs-indice">${echapper(q.indice)}</p></li>`;
  const lr = q => `<li class="qs-resolue"><p class="qs-q">${echapper(q.question)}</p><p class="qs-reponse"><b>${echapper(q.espece)}.</b> ${echapper(q.reponse)}</p></li>`;
  return `<div class="mai-page cn-page cn5-page qs-page">
      <header class="cn-tete cn5-tete"><button type="button" class="cn5-retour" id="qs-retour"><span aria-hidden="true">←</span> Votre carnet</button>
        <h1>Questions en suspens</h1>
        ${rencontreOuverte() ? "" : `<p class="qs-intro">Leur réponse vient d'elle-même, au fil de vos sorties. Rien à faire.</p>`}</header>
      ${ouvertes.length ? `<ul class="qs-liste">${ouvertes.map(li).join("")}</ul>` : rencontreOuverte() ? "" : `<p class="qs-vide">Aucune question ouverte pour l'instant.</p>`}
      ${resolues.length ? `<h2 class="cn4-titre qs-h">Résolues</h2><ul class="qs-liste">${resolues.map(lr).join("")}</ul>` : ""}
    </div>`;
}
function ouvrirQuestionsSuspens() {
  qsPageOuverte = true;
  const vue = document.getElementById("vue-carnet");
  if (!vue || vue.classList.contains("cache")) { montrer("carnet"); qsPageOuverte = true; }
  dessinerQuestionsSuspens();
  window.scrollTo(0, 0);
}
function dessinerQuestionsSuspens() {
  const zone = document.getElementById("vue-carnet");
  if (!zone) return;
  zone.innerHTML = qsHtmlPage();
  const r = document.getElementById("qs-retour");
  if (r) { r.onclick = () => { qsPageOuverte = false; dessinerCarnet(); window.scrollTo(0, 0); }; }
}
// l'onglet Carnet touché depuis la page des questions : le Carnet lui-même
document.addEventListener("click", ev => { if (ev.target && ev.target.closest && ev.target.closest("#onglet-carnet")) qsPageOuverte = false; }, true);
qsEnvelopper("dessinerCarnet", function (a, ...x) {
  if (qsActif() && qsPageOuverte) { dessinerQuestionsSuspens(); return; }
  const r = a.apply(this, x);
  if (!qsAuMoinsUne()) return r;
  const page = document.querySelector("#vue-carnet .cn5-page, #vue-carnet .mai-page");
  if (page && !page.querySelector("#qs-entree")) {
    // sous les dix familles (elles restent visibles sans défiler)
    const fam = page.querySelector("#cn5-familles"), tete = page.querySelector(".cn-tete");
    if (fam) fam.insertAdjacentHTML("afterend", qsHtmlEntree()); else if (tete) tete.insertAdjacentHTML("afterend", qsHtmlEntree()); else page.insertAdjacentHTML("afterbegin", qsHtmlEntree());
    const b = page.querySelector("#qs-entree"); if (b) b.onclick = ouvrirQuestionsSuspens;
  }
  return r;
});

// ---- Pour les tests et la mesure : l'état lisible ----
function qsResume() {
  if (!qsActif()) return null;
  const s = qsEtat();
  return { ouvertes: s.ouvertes.slice(), posees: Object.keys(s.posees), resolues: Object.keys(s.resolues), point: !!s.point, sorties: qsSortiesTerminees() };
}
