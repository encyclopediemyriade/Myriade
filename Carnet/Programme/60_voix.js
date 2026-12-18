// ==================================================================
// Étape R437 (17/12/2026, lot C des choix du 16/12 ; « Critère ✓ · Ton C · Moments tous · Place A · Fréquence A »)
//   — LA VOIX DU JEU : UNE LIGNE, À HUIT MOMENTS
//   Consigne : Claude\Reference\prompts_lots_16-12_code.md (Lot C).
//   Critère : « Une ligne, jamais un écran de plus ; tirée du réel (le lieu, la saison, un animal) plutôt que de l'enthousiasme
//   vide ; plusieurs tournures par moment ; peu de points d'exclamation ; vouvoiement. »
//   Les phrases sont dans Données\voix.xlsx → Code\Outils\gen_voix.py → Code\voix.js (VOIX). Ici : choisir la tournure (sa
//   condition est vraie, tous ses emplacements se remplissent, ce n'est pas la dernière dite à ce moment), et la poser.
//   Ton sobre : 1 la page du lieu · 2 le premier écran d'une sortie · 3 l'Accueil après une absence · 4 « Vos animaux du jour »
//   (le premier écran ; un jour à thème, la ligne du thème suffit : 59).
//   Ton enjoué : 5 la médaille d'argent · 6 le lieu terminé (56) · 7 le nouveau territoire (07) · 8 l'animal connu (55).
//   Les 11 sites remarquables n'ont pas de ligne d'arrivée (leur page a déjà la sienne).
// ==================================================================
let VOIX_DU_JEU = true;   // false : les textes d'avant
const VOIX_MEMOIRE = 2;   // les deux dernières tournures d'un moment ne reviennent pas tout de suite (une seule s'il n'y en a pas assez)
const VOIX_COURTES = ["arrivee_lieu", "debut_sortie", "retour"], VOIX_LONGUEUR = 74;   // signes : au-delà, une phrase à deux noms longs prendrait trois lignes sur un petit téléphone (les phrases des lieux : gen_voix.py)

function voixMois() { return new Date().getMonth() + 1; }
function voixLieu(t, nom) { return (typeof VOIX !== "undefined" && VOIX.lieux[t + "|" + nom]) || null; }
function voixTerritoire(t) { return (typeof VOIX !== "undefined" && VOIX.territoires[t]) || null; }
// « actif », « active », « actifs », « actives » selon l'accord (m, f, mp, fp)
function voixAccord(a, m, f) { return a === "f" ? f : a === "fp" ? f + "s" : a === "mp" ? m + "s" : m; }

// ---- L'animal de la phrase ----
function voixAMoment(e, type, mois) {
  const l = typeof MOMENTS_SAISON !== "undefined" ? MOMENTS_SAISON[e.nom_courant] : null;
  return !!l && l.some(([k, de, a]) => k === type && (de <= a ? mois >= de && mois <= a : mois >= de || mois <= a));
}
function voixEstVisible(e, mois) { return (VOIX.visibles[e.nom_courant] || []).includes(mois) && e.rarete_observation !== "Rare"; }
function voixAnimalVa(cond, e, o) {
  const h = String(e.hiver || "");
  return cond.split(",").every(c => c === "visible" ? voixEstVisible(e, o.mois)
    : c === "nombreux_hiver" ? !!VOIX.nombreux[e.nom_courant]
    : c === "actif_hiver" ? /^reste actif/.test(h) && voixEstVisible(e, o.mois)
    : c === "part" ? /^part de la région/.test(h)
    : c === "part_ou_dort" ? /^(part de la région|s'endort)/.test(h)
    : c === "signature" ? (o.signature || []).includes(e.nom_courant)
    : c === "carnet" ? estIdentifiee(e)
    : c === "nouveau" ? !estIdentifiee(e) : true);   // (« anciens » et « bientot_connu » : des conditions de la séance, plus bas)
}

// ---- Une tournure, remplie ; "" si sa condition est fausse ou s'il manque quelque chose ----
//   o : mois, lieu (le nom), t, animaux (parmi qui choisir), signature, suivant (le lieu suivant, ou null), n, nombre, anciens, bientot, e (l'animal imposé)
const VOIX_ANIMAL_SEANCE = ["anciens", "bientot_connu"];
function remplirVoix(v, o) {
  const si = v.si || {}, T = v.texte;
  if (si.lieu && si.lieu !== o.lieu) return "";
  if (si.mois && !si.mois.includes(o.mois)) return "";
  if (si.famille && !(o.animaux || []).some(e => e.onglet === si.famille && voixEstVisible(e, o.mois))) return "";
  if (si.nombre && si.nombre !== o.nombre) return "";
  if (si.suivant && (si.suivant === "oui") !== !!o.suivant) return "";
  if (si.animal === "anciens" && !o.anciens) return "";
  if (si.animal === "bientot_connu" && !o.bientot) return "";
  const conds = si.animal && !VOIX_ANIMAL_SEANCE.includes(si.animal) ? si.animal : "", M = {};
  if (conds || si.moment_espece || /\{[lL]_animal|\{de_l_animal/.test(T)) {
    let l = o.e ? [o.e] : (o.animaux || []).filter(e => e && estRenseigne(e.nom_courant) && (!conds || voixAnimalVa(conds, e, o)) && (!si.moment_espece || (voixAMoment(e, si.moment_espece, o.mois) && e.rarete_observation !== "Rare")));
    const deux = /l_animal_2\}/.test(T);
    if (l.length < (deux ? 2 : 1)) return "";
    // l'animal de la dernière phrase du même moment laisse sa place
    const autres = l.filter(e => !(o.evite || []).includes(e.nom_courant));
    if (autres.length >= (deux ? 2 : 1)) l = autres;
    l = melanger(l.slice());
    const e = l[0];
    Object.assign(M, { l_animal: leNom(e), de_l_animal: deLEspece(e), connu: estNomMasculin(e) ? "connu" : "connue", actif: estNomMasculin(e) ? "actif" : "active", nombreux: VOIX.nombreux[e.nom_courant] });
    if (deux) M.l_animal_2 = leNom(l[1]);
    o.choisis = (deux ? l.slice(0, 2) : [e]).map(x => x.nom_courant);
  } else o.choisis = [];
  const c = o.lieu ? voixLieu(o.t, o.lieu) : null, s = o.suivant ? voixLieu(o.t, o.suivant) : null, tt = o.t ? voixTerritoire(o.t) : null, pl = a => /p$/.test(a);
  if (c) Object.assign(M, { arrivee: c.arrivee, le_lieu: c.le, a_lieu: c.a, du_lieu: c.de, est: pl(c.accord) ? "sont" : "est", a: pl(c.accord) ? "ont" : "a", n_a: pl(c.accord) ? "n'ont" : "n'a",
    boucle: voixAccord(c.accord, "bouclé", "bouclée"), explore: voixAccord(c.accord, "exploré", "explorée") });
  if (s) Object.assign(M, { direction: s.dir, le_lieu_suivant: s.le, s_ouvre: pl(s.accord) ? "s'ouvrent" : "s'ouvre", attend: pl(s.accord) ? "attendent" : "attend" });
  if (tt) Object.assign(M, { le_territoire: tt.le, au_territoire: tt.au, dans_territoire: tt.dans, trois_choses: tt.choses, attend_t: pl(tt.accord) ? "attendent" : "attend" });
  M.mois = NOMS_MOIS[o.mois - 1];
  if (o.n > 0) Object.assign(M, { n: nombre(o.n), n_lettres: enLettres(o.n) });
  let manque = false;
  const r = T.replace(/\{(\w+)\}/g, (_, k) => {
    const bas = k.charAt(0).toLowerCase() + k.slice(1), x = M[bas];
    if (x === undefined || x === null || x === "") { manque = true; return ""; }
    return bas === k ? x : majuscule(x);
  });
  return manque || (VOIX_COURTES.includes(v.moment) && T !== "{arrivee}" && r.length > (/l_animal/i.test(T) ? VOIX_LONGUEUR : VOIX_LONGUEUR + 4)) ? "" : r;
}
// Une tournure au hasard (poids) pour ce moment ; jamais la dernière. Rend { id, texte } ou null.
function direVoix(moment, o = {}) {
  if (!VOIX_DU_JEU || typeof VOIX === "undefined" || !suivi) return null;
  o = { mois: voixMois(), ...o };
  suivi.voix = suivi.voix || {};
  const m = suivi.voix[moment] || { d: [], a: [] };
  o.evite = m.a;
  const tous = VOIX.tournures.filter(v => v.moment === moment).map(v => { const z = { ...o }, texte = remplirVoix(v, z); return texte ? { id: v.id, poids: v.poids, texte, choisis: z.choisis } : null; }).filter(Boolean);
  // la phrase propre au lieu : la première fois qu'on y arrive ; ensuite une fois de temps en temps, comme les autres
  const premier = o.premiere && tous.find(v => v.texte === (voixLieu(o.t, o.lieu) || {}).arrivee);
  let l = tous.filter(v => !m.d.includes(v.id));
  if (!l.length) l = tous.filter(v => v.id !== m.d[0]);
  if (!l.length) l = tous;
  if (!l.length) return null;
  let v = premier;
  if (!v) { let k = Math.random() * l.reduce((s, x) => s + x.poids, 0); v = l.find(x => (k -= x.poids) < 0) || l[l.length - 1]; }
  suivi.voix[moment] = { d: [v.id, ...m.d.filter(x => x !== v.id)].slice(0, VOIX_MEMOIRE), a: v.choisis };
  sauvegarder();
  return { id: v.id, texte: v.texte };
}
// Les fêtes : la première phrase est le titre, la seconde la ligne dessous
function voixFete(moment, o) {
  const v = direVoix(moment, o);
  if (!v) return null;
  const k = v.texte.indexOf("! ");
  return k < 0 ? null : { titre: v.texte.slice(0, k + 1), detail: v.texte.slice(k + 2) };
}
function ligneVoix(texte, classe) { return `<p class="voix ${classe}">${echapper(texte)}</p>`; }
// Poser la ligne juste après (ou avant) un élément de l'écran
function poserVoix(cible, ou, texte, classe) { if (cible && texte) cible.insertAdjacentHTML(ou, ligneVoix(texte, classe)); }
function envelopperVoix(nom, apres) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { const r = ancienne.apply(this, a); if (VOIX_DU_JEU) { try { apres.apply(this, a); } catch (err) { console.warn("la voix (" + nom + ") :", err); } } return r; };
}

// ==================================================================
// 1 · L'ARRIVÉE DANS UN LIEU — sous son nom ; la même phrase tant qu'on reste sur la page
// ==================================================================
let voixArrivee = { cle: "", texte: "" };
function voixAnimauxLieu(t, c) { return [...new Set((typeof expeditionsDuChapitreTout === "function" ? expeditionsDuChapitreTout : expeditionsDuChapitre)(t, c.nom).flatMap(x => x.liste))]; }
envelopperVoix("dessinerPageLieu", () => {
  if (!lieuAffiche || lieuAffiche.site || lieuAffiche.finale) return;
  const { t, nom } = lieuAffiche, c = chapitreParNom(t, nom), titre = document.querySelector("#vue-lieu .tr-titre");
  if (!c || !titre || !voixLieu(t, c.nom)) return;
  const cle = t + "|" + c.nom;
  if (voixArrivee.cle !== cle) {
    suivi.voixLieux = suivi.voixLieux || {};
    const v = direVoix("arrivee_lieu", { t, lieu: c.nom, animaux: voixAnimauxLieu(t, c), premiere: !suivi.voixLieux[cle],
      signature: (identiteLieu(t, c).signature || []).map(s => s.nom) });
    if (v && !suivi.voixLieux[cle]) { suivi.voixLieux[cle] = 1; sauvegarder(); }
    voixArrivee = { cle, texte: v ? v.texte : "" };
  }
  poserVoix(titre, "afterend", voixArrivee.texte, "voix-lieu");
});
envelopperVoix("montrer", vue => { if (vue !== "lieu") voixArrivee = { cle: "", texte: "" }; if (vue !== "maison") voixRetour = { cle: "", texte: "" }; });

// ==================================================================
// 2 · LE DÉBUT D'UNE SORTIE et 4 · « VOS ANIMAUX DU JOUR » — en haut du premier écran, et de lui seul
//   Aucun animal du premier écran n'est nommé (ce serait donner, ou faire croire, une réponse) ; « reste actif l'hiver »,
//   « vit au ralenti »… ne sont pas dits si la sortie pose justement la question.
// ==================================================================
function voixDebutSortie(S, zone) {
  if (S.reprise) return null;
  // R466 (T5A) : une sortie sur deux, l'arrivée reste sans ligne de la voix (elle revenait trop pareille d'une sortie à l'autre)
  if (choixR466("variete") && suivi && !S.essai) {
    if (S.voixR466 === undefined) { S.voixR466 = !suivi.voixTaire; suivi.voixTaire = S.voixR466; }
    if (!S.voixR466) return null;
  }
  const s = S.etape, ecran = normaliserVoix(zone.textContent), vie = ((S.sf && S.sf.plan) || []).some(p => p && /hiver|repro/.test(String(p.theme || (p.q && p.q.theme) || "")));
  const pris = new Set([s.e, ...(s.options || []), ...((s.E && s.E.especes) || [])].filter(Boolean).map(e => e.nom_courant));
  // R465 : le premier écran est devenu l'arrivée (R459), qui cache le nom des nouvelles : la voix ne nomme qu'un animal déjà au carnet
  const animaux = S.x.liste.filter(e => estIdentifiee(e) && !pris.has(e.nom_courant) && !ecran.includes(normaliserVoix(e.nom_courant)));
  return direVoix("debut_sortie", { t: S.t, lieu: S.nom, animaux: vie ? animaux.map(e => ({ ...e, hiver: "" })).filter(e => !voixAMoment(e, "hiver_ralenti", voixMois())) : animaux });
}
function normaliserVoix(x) { return String(x || "").toLowerCase().replace(/\s+/g, " "); }
function voixSeance(S) {
  const r = S.seance;
  if (S.reprise || r.i > 0 || r.theme) return null;   // un jour à thème : « Aujourd'hui : … » (59) est déjà la ligne de l'écran
  const l = r.noms.map(especeParNom).filter(Boolean), n = l.length, hier = new Date(Date.now() - 3 * 86400000);
  const limite = `${hier.getFullYear()}-${String(hier.getMonth() + 1).padStart(2, "0")}-${String(hier.getDate()).padStart(2, "0")}`;
  return n ? direVoix("animaux_du_jour", { n, nombre: n > 1 ? "plusieurs" : "un", anciens: l.every(e => { const j = premiereNoteIso(e.nom_courant); return j && j <= limite; }),
    bientot: l.some(e => typeof CONNU_DEUX_JOURS !== "undefined" && CONNU_DEUX_JOURS ? c2Jours(e) === 1 && !estConnue(e) : niveauRdv(e) === RDV_CONNU - 1) }) : null;   // R470 (65)
}
envelopperVoix("dessinerSortie", () => {
  const S = sortie, zone = document.querySelector("#vue-sortie .so-main");
  if (!S || S.fin || !S.etape || !zone || (S.genre !== "sortie" && S.genre !== "rdv")) return;
  if (!S.voixDepart) { const v = S.genre === "rdv" ? voixSeance(S) : voixDebutSortie(S, zone); S.voixDepart = { etape: S.etape, texte: v ? v.texte : "" }; }
  if (S.voixDepart.etape === S.etape) poserVoix(zone, "afterbegin", S.voixDepart.texte, "voix-sortie");
});

// ==================================================================
// 3 · LE RETOUR APRÈS UNE ABSENCE — sous la date de l'Accueil, jusqu'à ce qu'on joue ; jamais le nombre de jours
// ==================================================================
let voixRetour = { cle: "", texte: "" };
envelopperVoix("dessinerMaison", () => {
  const date = document.querySelector("#vue-maison .acc-tete p");
  if (!date || !retourApresAbsence()) { voixRetour = { cle: "", texte: "" }; return; }
  const cle = aujourdhui() + "|" + dernierJourJoue();
  if (voixRetour.cle !== cle) {
    const t = territoireActif(), deja = /bon retour/i.test((document.querySelector("#vue-maison .ch-suite, #ch-suite") || {}).textContent || "");
    let v = direVoix("retour", { t, animaux: especesDe(t).filter(e => estIdentifiee(e) && estReconnue(e)) });
    for (let k = 0; deja && v && /^Bon retour/.test(v.texte) && k < 12; k++) v = direVoix("retour", { t, animaux: especesDe(t).filter(e => estIdentifiee(e) && estReconnue(e)) });   // la carte de la suite le dit déjà (retrouvailles de R413)
    voixRetour = { cle, texte: v ? v.texte : "" };
  }
  poserVoix(date, "afterend", voixRetour.texte, "voix-retour");
});

// ==================================================================
// 5 · LA MÉDAILLE D'ARGENT et 6 · LE LIEU TERMINÉ (appelées par 56) ; 7 · LE NOUVEAU TERRITOIRE (07) ; 8 · L'ANIMAL CONNU (55)
// ==================================================================
// Les animaux rencontrés pour la première fois dans ce lieu
function rencontresIci(t, c) {
  return voixAnimauxLieu(t, c).filter(e => { const l = estReconnue(e) && notesTerrain[e.nom_courant]; if (!l || !l.length) return false; const z = lieuDeNote(l[0][1]); return z.territoire === t && z.lieu === c.nom; }).length;
}
function voixMedaille(t, c, m, suivant) {
  if (!VOIX_DU_JEU || m < 2 || !voixLieu(t, c.nom)) return null;
  if (m === 2) return voixFete("medaille_argent", { t, lieu: c.nom, suivant: suivant && voixLieu(t, suivant.nom) ? suivant.nom : null });
  const n = rencontresIci(t, c);
  return voixFete("lieu_termine", { t, lieu: c.nom, n, nombre: n > 1 ? "plusieurs" : "un" });
}
function voixNouveauTerritoire(t, n) {
  const v = voixFete("nouveau_territoire", { t, n, nombre: n > 1 ? "plusieurs" : "un" });
  // R466 (T2A) : le territoire s'ouvre, on n'y part pas (le bouton de la fête reste dans le territoire en cours) : le titre le dit
  //   simplement ; la suite de la phrase de la voix reste dessous (« Trois choses vous attendent. », « 41 animaux nouveaux… »)
  if (!v || !choixR466("territoireOuvert")) return v;
  const tt = voixTerritoire(t), le = tt && tt.le ? tt.le : t;
  // le territoire est déjà dans le titre : une suite qui le redit (« … : voici la Corse. ») cède la place à « Ses trois choses vous attendent. »
  const redit = v.detail.toLowerCase().includes(le.toLowerCase()) || v.detail.includes(t);
  return { titre: `Nouveau territoire ouvert : ${le}`, detail: redit && tt && tt.choses ? `${majuscule(tt.choses)} vous attendent.` : v.detail };
}
// La phrase reste la même tant que la réponse est à l'écran
function voixConnu(s) {
  if (!VOIX_DU_JEU || !s || s.apres < RDV_CONNU) return "";
  if (s.voixConnu === undefined) { const v = direVoix("animal_connu", { e: s.e, nombre: nbConnues() <= 1 ? "premier" : "suivant" }); s.voixConnu = v ? v.texte : ""; }
  return s.voixConnu;
}
// « C'est parti pour le Jura ! » (58, le premier territoire) est la première de ces phrases : le territoire suivant en dit une autre
envelopperVoix("feteDepart", () => {
  const v = VOIX.tournures.find(x => x.moment === "nouveau_territoire" && /^C'est parti/.test(x.texte));
  if (v && suivi) { suivi.voix = suivi.voix || {}; suivi.voix.nouveau_territoire = { d: [v.id], a: [] }; }
});
