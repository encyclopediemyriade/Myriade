// ==================================================================
// 74. RETOURS DU 19/12 AU SOIR, SESSION 2 : LES CHOIX D'AUBIN DU 20/12 (11 h 19 : « 1A · 2A · 3A · 4A · 5A · 6A · 7B · 8C » ;
//   consigne prompt_retours_19-12-soir_code.md, section Session 2 ; fiche reprise_retours_19-12-soir_session2.md)
//
//   R496 · 72.04 (2A) · RDV_LIGNE_VIDE : quand aucun animal n'est à revoir, une ligne discrète en pointillés, sans bouton, à la
//     place de la carte « Vos animaux du jour » (avant : rien du tout, la carte disparaissait sans un mot ; note 3, Cia).
//     Critère : « une carte ne disparaît jamais sans qu'on sache pourquoi ».
//       • aucun animal encore à revoir (carnet vide, ou tous rencontrés aujourd'hui, jamais revus) :
//         « Vos animaux du jour · Les animaux de vos sorties reviendront ici dès demain. »
//       • sinon : « Vos animaux du jour · Rien à revoir aujourd'hui. Prochains : demain. » (ou après-demain, ou la date).
//   R497 · 72.05 (3A) : la case réagit tout de suite, le verdict vient après 0,2 s : dans 71_sensations.js (REPONSE_RECUE).
//   R498 · 72.06 (4A) · PARI_NOMS : le pari (« Nouvelle espèce · Qui suis-je ? », 62) montre le nom sous chaque photo dès le
//     départ ; la loupe reste. Critère : « celui qui connaît l'animal peut le montrer ».
//   R499 · 72.07 (8C) · TERRITOIRES_LIBRES : chaque territoire s'ouvre librement depuis l'onglet Territoires (son aperçu :
//     « Ouvrir ce territoire », on entre par son premier lieu). Le chemin reste conseillé : la suite de l'Accueil et le
//     « Prochain territoire » ne changent pas, ni la règle qui ouvre les territoires en jouant. Pas de monnaie, pas de clé
//     (72.12, à part). Rien n'est retiré de ce qui est compté en coulisse (empreintes, clés, rangs).
//   R500 · 72.08 (5A) · JOUER_AVEC_ANIMAUX et DUEL : dans le Carnet, sous la recherche et avant les familles, le bloc
//     « Jouer avec vos animaux » : « Reconnaître sur photo » (l'entraînement de R462, remonté d'en bas ; même règle des 8
//     espèces) et « Le duel » (nouveau) : deux animaux du carnet face à face, « Lequel est le plus lourd ? », « … le plus
//     grand ? », « … vit le plus longtemps ? ». Chiffres habituels (taille, poids des pages ; durée de vie HABITUELLE de 70.15,
//     jamais le record), cases roses écartées ; seulement des paires à écart net (la plus petite valeur de l'un au moins le
//     double de la plus grande de l'autre) ; la taille seulement entre deux animaux mesurés de la même façon (garrot, du bec à la
//     queue…) et de la même famille. Après la réponse, les deux chiffres. 10 duels, « N sur 10 », rien à gagner ni à perdre, rien n'est écrit.
//     Règle d'Aubin : « Je pense que c'est sympa de jouer comme ça avec les animaux. »
//
//   Retour en arrière : chaque interrupteur à false (seul).
// ==================================================================
let RDV_LIGNE_VIDE = true, PARI_NOMS = true, TERRITOIRES_LIBRES = true, JOUER_AVEC_ANIMAUX = true, DUEL = true;

function envelopper74(nom, actif, f) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { return actif() ? f.call(this, ancienne, ...a) : ancienne.apply(this, a); };
}

// ---- R496 · 72.04 : la ligne quand rien n'est à revoir ----
// Le prochain jour où un animal est à revoir (« AAAA-MM-JJ »), ou "" s'il n'y en a pas
function rdvProchainJour() {
  const a = rdvLu().a || {}, j = rdvJour();
  let p = "";
  for (const e of rdvAnimaux()) { const z = a[e.nom_courant]; if (z && z[0] < RDV_CONNU && z[1] && z[1] > j && (!p || z[1] < p)) p = z[1]; }
  return p;
}
function texteJourRdv(iso) {
  const j = rdvJour();
  if (iso === rdvPlus(j, 1)) return "demain";
  if (iso === rdvPlus(j, 2)) return "après-demain";
  const [, m, d] = iso.split("-").map(Number);
  return `le ${d === 1 ? "1er" : d} ${MOIS_NOTE[m - 1]}`;
}
// « encore » : aucun animal n'a jamais été à revoir (le carnet est vide, ou tout a été rencontré aujourd'hui et rien revu)
function rdvJamaisRevu() {
  const r = rdvLu(), a = r.a || {};
  if (r.s) return false;   // une séance a déjà eu lieu un autre jour
  return rdvAnimaux().every(e => { const z = a[e.nom_courant]; return !z || (z[0] === 0 && z[1] && z[1] > rdvJour()); });
}
function ligneRdvVide() {
  if (typeof RDV_ACTIF !== "undefined" && !RDV_ACTIF) return "";
  rdvRecenser();
  let texte;
  if (rdvJamaisRevu()) texte = "Les animaux de vos sorties reviendront ici dès demain.";
  else { const p = rdvProchainJour(); texte = `Rien à revoir aujourd'hui. ${p ? `Prochains : ${texteJourRdv(p)}.` : "Les prochains viendront de vos sorties."}`; }
  return `<p class="rdv-vide" id="rdv-vide"><span class="rdv-eti">Vos animaux du jour</span> · ${echapper(texte)}</p>`;
}
envelopper74("blocRendezVous", () => RDV_LIGNE_VIDE, function (ancienne, ...a) {
  const h = ancienne.apply(this, a);
  if (h) return h;
  try { return ligneRdvVide(); } catch (err) { return ""; }
});

// ---- R498 · 72.06 : le nom sous chaque photo du pari ----
envelopper74("htmlDecouverte", () => PARI_NOMS, function (ancienne, S, s) {
  const h = ancienne.call(this, S, s);
  if (!s || s.decouverte === "d" || S.choisi !== null || !s.options) return h;
  const t = document.createElement("template");
  t.innerHTML = h;
  t.content.querySelectorAll(".dc-pari-choix > .dc-tuile").forEach((b, k) => {
    const o = s.options[k];
    if (o && !b.querySelector(".ct-nom")) b.insertAdjacentHTML("beforeend", `<span class="ct-nom dc-nom">${echapper(o.nom_courant)}</span>`);
  });
  const d = document.createElement("div");
  d.appendChild(t.content.cloneNode(true));
  return d.innerHTML;
});
envelopper74("preparerChoixPhotos", () => PARI_NOMS, function (ancienne, zone, ...a) {
  const r = ancienne.call(this, zone, ...a);
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (zone && s && s.decouverte && s.options && S.choisi === null)
    zone.querySelectorAll(".dc-pari-choix > .dc-tuile").forEach((b, k) => { const o = s.options[k]; if (o) b.setAttribute("aria-label", `${o.nom_courant} : je parie sur celle-ci`); });
  return r;
});

// ---- R499 · 72.07 : ouvrir un territoire librement ----
function ouvrirTerritoireLibre(t) {
  if (!TERRITOIRES_LIBRES || !t || !territoiresFermes().includes(t)) return false;
  const premier = lieuxDe(t)[0];
  if (!premier) return false;
  territoiresOuvertsListe = territoiresOuverts().concat(t);   // (ni clé ni monnaie ; rien d'autre ne change en coulisse)
  suivi.territoiresLibres = (suivi.territoiresLibres || []).concat(t);   // pour mémoire : ouverts hors du chemin
  changerTerritoire(t);   // (sauvegarde)
  if (typeof feterNouveauTerritoire === "function") feterNouveauTerritoire(t);
  ouvrirLieu(t, premier.nom);
  window.scrollTo(0, 0);
  return true;
}
function blocTerritoireLibre(t) {
  const premier = lieuxDe(t)[0];
  if (!premier) return "";
  const suivant = prochainTerritoire();
  const conseil = suivant && suivant !== t ? ` Le chemin conseillé passe d'abord par <b>${echapper(suivant)}</b>, mais rien ne vous y oblige.` : "";
  return `<section class="at-pour-y-aller tlib-bloc" style="--couleur-t:${(TERRITOIRES[t] || {}).couleur || "#1F3A2E"}">
      <p>Vous pouvez y aller quand vous voulez : on entre par son premier lieu, <b>${echapper(premier.nom)}</b>.${conseil}</p>
      <button type="button" class="tlib-ouvrir" data-tlib="${echapper(t)}">Ouvrir ce territoire <span aria-hidden="true">›</span></button></section>`;
}
envelopper74("dessinerAtlasTerritoire", () => TERRITOIRES_LIBRES, function (ancienne, zone, t, ...a) {
  const r = ancienne.call(this, zone, t, ...a);
  if (!zone || (typeof premierChoixEnCours !== "undefined" && premierChoixEnCours) || !territoireEnApercu(t)) return r;
  const vieux = zone.querySelector("section.at-pour-y-aller");
  const h = blocTerritoireLibre(t);
  if (!h) return r;
  if (vieux) vieux.outerHTML = h; else zone.insertAdjacentHTML("beforeend", h);
  const b = zone.querySelector(".tlib-ouvrir");
  if (b) b.onclick = ev => { if (!(typeof toucherTropRapproche === "function" && toucherTropRapproche(ev))) ouvrirTerritoireLibre(b.dataset.tlib); };
  return r;
});
// La carte de France : « Plus tard » devient « Les autres territoires », avec une ligne qui dit qu'ils s'ouvrent librement
envelopper74("dessinerAtlasFrance", () => TERRITOIRES_LIBRES, function (ancienne, zone, ...a) {
  const r = ancienne.call(this, zone, ...a);
  if (!zone || (typeof premierChoixEnCours !== "undefined" && premierChoixEnCours)) return r;
  zone.querySelectorAll("h2.at-titre").forEach(h => {
    if (!/^Plus tard/.test(h.textContent.trim())) return;
    h.textContent = "Les autres territoires";
    h.insertAdjacentHTML("afterend", `<p class="tlib-ligne">Touchez-en un pour le regarder, et l'ouvrir si vous voulez.</p>`);
  });
  zone.querySelectorAll(".at-suivant-corps > small:last-child").forEach(s => { s.textContent = s.textContent.replace("voir l'aperçu", "le chemin conseillé"); });
  return r;
});

// ---- R500 · 72.08 : « Jouer avec vos animaux » et le duel ----
const DU_TOURS = 10, DU_SEUIL = 8;
const DU_SORTES = {
  poids: { question: "Lequel est le plus lourd ?", gagne: "le plus lourd", prefixe: "poids_" },
  taille: { question: "Lequel est le plus grand ?", gagne: "le plus grand", prefixe: "taille_" },
  vie: { question: "Lequel vit le plus longtemps ?", gagne: "celui qui vit le plus longtemps", prefixe: "duree_vie_habituelle_", sous: "dans la nature, en général" },
};
let duel = null;

function duRose(e, prefixe) { return (e.a_confirmer || []).some(c => String(c).startsWith(prefixe)); }
// { bas, haut, texte, mesure } : la fourchette habituelle de l'espèce pour cette sorte ; bas = null si seule la borne haute est connue
function duValeurs(e, sorte) {
  if (!e || duRose(e, DU_SORTES[sorte].prefixe)) return null;
  if (sorte === "vie") {
    const a = valeurDuree(e.duree_vie_habituelle_min_annees), b = valeurDuree(e.duree_vie_habituelle_max_annees);
    if (!a && !b) return null;
    const t = texteDuree(a, b);
    return { bas: a || (t.seul ? null : b), haut: b || a, texte: t.seul ? `Vit rarement plus de ${t.texte}` : `Vit ${t.environ ? "environ " : ""}${t.texte}` };
  }
  const q = QUESTIONS.find(x => x.champ === (sorte === "poids" ? "poids_max_kg" : "taille_max_cm"));
  if (!q) return null;
  const v = q.valeur(e);
  if (typeof v !== "number" || !(v > 0)) return null;
  const f = q.fourchette ? q.fourchette(e) : null, plage = f && f[0] > 0 && f[0] < f[1];
  if (sorte === "poids") {
    const p = poidsRencontre(e);
    return { bas: plage ? f[0] : null, haut: plage ? f[1] : v, texte: (typeof texteDuPoids === "function" && texteDuPoids(e)) || (p ? p.texte : "") };
  }
  const t = tailleRencontre(e);
  return { bas: plage ? f[0] : null, haut: plage ? f[1] : v, texte: t ? t.texte : "", mesure: mesureTaille(e).question };
}
function especesDuel() { return especesDuCarnet().filter(e => jouableEnJeu(e) && photosJeu(e).length); }
// Toutes les paires possibles : [gagnant, perdant, sorte] ; écart net = le bas du gagnant au moins le double du haut de l'autre
function pairesDuel(liste) {
  const l = liste || especesDuel(), paires = [];
  for (const sorte of Object.keys(DU_SORTES)) {
    const vals = l.map(e => ({ e, v: duValeurs(e, sorte) })).filter(z => z.v && z.v.haut > 0);
    for (const g of vals) {
      if (!g.v.bas) continue;
      for (const p of vals) {
        if (p === g || p.e.nom_courant === g.e.nom_courant) continue;
        if (sorte === "taille" && (p.e.onglet !== g.e.onglet || p.v.mesure !== g.v.mesure)) continue;   // la même famille, mesurée de la même façon
        if (g.v.bas >= 2 * p.v.haut) paires.push({ g: g.e, p: p.e, sorte, vg: g.v, vp: p.v });
      }
    }
  }
  return paires;
}
function duelOuvert() { return DUEL && especesDuel().length >= DU_SEUIL && pairesDuel().length >= DU_TOURS; }
// Dix duels variés : les sortes tour à tour, jamais deux fois la même paire, un animal deux fois au plus
function tirerDuels() {
  const toutes = melanger(pairesDuel()), parSorte = {};
  for (const z of toutes) (parSorte[z.sorte] = parSorte[z.sorte] || []).push(z);
  const sortes = melanger(Object.keys(parSorte)), tour = [], vus = {}, paires = new Set();
  const ok = z => (vus[z.g.nom_courant] || 0) < 2 && (vus[z.p.nom_courant] || 0) < 2 && !paires.has([z.g.nom_courant, z.p.nom_courant].sort().join("|"));
  for (let k = 0, vide = 0; tour.length < DU_TOURS && vide < sortes.length; k++) {
    const l = parSorte[sortes[k % sortes.length]], i = l.findIndex(ok);
    if (i < 0) { vide++; continue; }
    vide = 0;
    const z = l.splice(i, 1)[0];
    tour.push(Object.assign({ gauche: Math.random() < .5 }, z));
    vus[z.g.nom_courant] = (vus[z.g.nom_courant] || 0) + 1; vus[z.p.nom_courant] = (vus[z.p.nom_courant] || 0) + 1;
    paires.add([z.g.nom_courant, z.p.nom_courant].sort().join("|"));
  }
  for (const z of toutes) {   // (petit carnet : on complète sans la limite de deux)
    if (tour.length >= DU_TOURS) break;
    const cle = [z.g.nom_courant, z.p.nom_courant].sort().join("|");
    if (!paires.has(cle)) { paires.add(cle); tour.push(Object.assign({ gauche: Math.random() < .5 }, z)); }
  }
  return tour;
}
function lancerDuel() {
  const tour = tirerDuels();
  if (!tour.length) { afficherBulle("Rencontrez d'abord quelques animaux sur le terrain"); return false; }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof enquete !== "undefined") enquete = null;
  entrainement = null;
  duel = { tour, i: 0, bons: 0, choisi: null, fin: false };
  montrer("sortie");
  dessinerDuel();
  window.scrollTo(0, 0);
  return true;
}
function quitterDuel() { duel = null; montrer("carnet"); window.scrollTo(0, 0); }
function duOptions(z) { return z.gauche ? [z.g, z.p] : [z.p, z.g]; }
function repondreDuel(k) {
  const D = duel;
  if (!D || D.fin || D.choisi !== null) return;
  D.choisi = k;
  const z = D.tour[D.i];
  if (duOptions(z)[k] === z.g) { D.bons++; if (typeof jouerSon === "function") { try { jouerSon("bonne"); } catch (err) { /* rien */ } } }   // jamais de son de perte
  dessinerDuel();
}
function duelSuivant() {
  const D = duel;
  if (!D) return;
  if (D.fin) { lancerDuel(); return; }
  if (D.choisi === null) return;
  D.i++;
  if (D.i >= D.tour.length) { D.fin = true; dessinerDuel(); window.scrollTo(0, 0); return; }
  D.choisi = null;
  dessinerDuel(); window.scrollTo(0, 0);
}
function teteDuel(D) {
  const n = D.tour.length, k = D.fin ? n : D.i + (D.choisi === null ? 0 : 1);
  return `<header class="so-tete"><button type="button" class="so-quitter" id="so-quitter" aria-label="Revenir au carnet">←</button>
    <div class="so-titres"><b>Le duel</b><small>${D.fin ? "terminé" : `duel ${D.i + 1} sur ${n}`}</small></div></header>
    ${D.fin ? "" : `<div class="so-jauge"><b style="width:${Math.round(100 * k / Math.max(1, n))}%"></b></div>`}`;
}
function dessinerDuel() {
  const D = duel, zone = document.getElementById("vue-sortie");
  if (!D || !zone) return;
  if (D.fin) {
    const n = D.tour.length;
    zone.innerHTML = `<div class="so so-en so-du du-fin">${teteDuel(D)}<main class="so-main"><div class="so-carte en-bilan">
        <small class="so-etiq">Jouer avec vos animaux · le duel</small>
        <p class="en-score"><b>${D.bons}</b> sur ${n}</p>
        <p class="en-texte">${D.bons === n ? "Tous trouvés." : "Rien n'est noté dans le carnet : c'est pour le plaisir."}</p></div></main>
      <footer class="so-pied en-pied"><button type="button" class="so-btn" id="so-suite">Encore une <span aria-hidden="true">▶</span></button>
        <button type="button" class="so-second en-retour" id="en-retour">Retour au carnet</button></footer></div>`;
    document.getElementById("so-quitter").onclick = quitterDuel;
    document.getElementById("en-retour").onclick = quitterDuel;
    const s = document.getElementById("so-suite"); s.onclick = ev => { if (!toucherTropRapproche(ev)) duelSuivant(); };
    s.focus({ preventScroll: true });
    return;
  }
  const z = D.tour[D.i], opts = duOptions(z), rep = D.choisi !== null, juste = rep && opts[D.choisi] === z.g, S = DU_SORTES[z.sorte];
  const val = o => o === z.g ? z.vg : z.vp;
  const etat = (o, k) => !rep ? "" : o === z.g ? " ok" : k === D.choisi ? " non" : " eteint";
  const tuile = (o, k) => `<button type="button" class="sf-opt du-tuile${etat(o, k)}" data-du="${k}"${rep ? " disabled" : ""} aria-label="${echapper(o.nom_courant)}">
      <span class="sf-agr">${imgMini(photoEsp(o), "")}</span><span class="du-nom">${echapper(o.nom_courant)}</span>
      ${rep ? `<small class="du-chiffre">${echapper(val(o).texte)}</small>` : ""}</button>`;
  const fb = !rep ? "" : `<div class="so-fb du-fb ${juste ? "ok" : "non"}"><p><b>${juste ? "Bien vu : " : "Non : "}${echapper(leNom(z.g))} est ${S.gagne}.</b></p></div>`;
  zone.innerHTML = `<div class="so so-en so-du">${teteDuel(D)}<main class="so-main"><div class="so-carte so-q sf du-carte"><div class="so-corps">
      <small class="so-etiq">Le duel · ${D.i + 1} sur ${D.tour.length}</small><h1 class="so-question">${S.question}</h1>
      ${S.sous ? `<p class="du-sous">${S.sous}</p>` : ""}
      <div class="sf-choix du-choix">${opts.map(tuile).join("")}</div>${fb}</div></div></main>
    <footer class="so-pied">${rep ? `<button type="button" class="so-btn" id="so-suite">${D.i + 1 >= D.tour.length ? "Voir le résultat" : "Continuer"} <span aria-hidden="true">▶</span></button>` : `<p class="so-aide">Touchez votre réponse</p>`}</footer></div>`;
  document.getElementById("so-quitter").onclick = quitterDuel;
  zone.querySelectorAll("[data-du]").forEach(b => b.onclick = ev => { if (!(typeof toucherTropRapproche === "function" && toucherTropRapproche(ev))) repondreDuel(Number(b.dataset.du)); });
  const s = document.getElementById("so-suite");
  if (s) { s.onclick = ev => { if (!toucherTropRapproche(ev)) duelSuivant(); }; if (!("ontouchstart" in window)) s.focus({ preventScroll: true }); }
}
// Commande de test : répond juste (ou faux), puis passe à la suite
function duelJuste(faux) {
  const D = duel;
  if (!D || D.fin) return false;
  if (D.choisi === null) {
    const z = D.tour[D.i], k = duOptions(z).indexOf(faux ? z.p : z.g);
    const b = document.querySelector(`#vue-sortie [data-du="${k}"]`); if (!b) return false; b.click();
  }
  const s = document.getElementById("so-suite"); if (!s) return false; s.click();
  return true;
}
// Le duel ne survit pas à un changement d'écran ; l'onglet Carnet reste allumé ; « Nouveau » (63) ne s'efface pas
envelopper74("montrer", () => true, function (ancienne, vue, ...a) {
  if (vue !== "sortie" && duel) duel = null;
  return ancienne.call(this, vue, ...a);
});
envelopper74("ongletDeVue", () => true, function (ancienne, vue, ...a) {
  if (vue === "sortie" && duel) return "carnet";
  return ancienne.call(this, vue, ...a);
});
envelopper74("dansLeCarnet", () => true, function (ancienne, vue, ...a) {
  return (vue === "sortie" && !!duel) || ancienne.call(this, vue, ...a);
});
envelopper74("sensPartieEnCours", () => true, function (ancienne, ...a) {
  return ancienne.apply(this, a) || (duel && !duel.fin ? duel : null);
});

// Le bloc du Carnet : en haut, sous la recherche, avant les familles
function blocJouerAnimaux() {
  const n = especesEntrainementToutes().length;
  const manque = `dès ${DU_SEUIL} espèces (vous en avez ${nombre(n)})`;
  const reco = typeof entrainementOuvert === "function" && entrainementOuvert();
  const du = DUEL && duelOuvert();
  const tuile = (id, nom, ok, petit) => `<button type="button" class="ja-tuile${ok ? "" : " off"}" id="${id}"${ok ? "" : ` aria-disabled="true"`}>
      <b>${nom}</b><small>${petit}</small>${ok ? `<i aria-hidden="true">▶</i>` : ""}</button>`;
  return `<section class="ja-bloc" id="ja-bloc" aria-label="Jouer avec vos animaux"><h2 class="cn4-titre">Jouer avec vos animaux</h2>
      <div class="ja-tuiles">${tuile("ja-reco", "Reconnaître sur photo", reco, reco ? "10 photos de vos espèces" : manque)}
        ${DUEL ? tuile("ja-duel", "Le duel", du, du ? "Deux animaux face à face" : n >= DU_SEUIL ? "dès quelques espèces de plus" : manque) : ""}</div></section>`;
}
envelopper74("dessinerCarnet", () => JOUER_AVEC_ANIMAUX, function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const page = document.querySelector("#vue-carnet .cn5-page, #vue-carnet .mai-page");
  if (!page || page.querySelector("#ja-bloc")) return r;
  const bas = page.querySelector("#en-loin"); if (bas) bas.remove();   // l'entraînement remonte ici
  const ancre = page.querySelector(":scope > .pages-cherche, :scope > .cn-vide-r434") || page.querySelector(":scope > .cn-tete");
  if (ancre) ancre.insertAdjacentHTML("afterend", blocJouerAnimaux()); else page.insertAdjacentHTML("afterbegin", blocJouerAnimaux());
  const reco = page.querySelector("#ja-reco:not(.off)");
  if (reco) reco.onclick = () => (typeof ENTRAINEMENT_FAMILLES !== "undefined" && ENTRAINEMENT_FAMILLES ? ouvrirMenuEntrainement() : lancerEntrainement());
  const du = page.querySelector("#ja-duel:not(.off)");
  if (du) du.onclick = () => lancerDuel();
  page.querySelectorAll(".ja-tuile.off").forEach(b => b.onclick = () => afficherBulle(`Ce jeu s'ouvre dès ${DU_SEUIL} espèces rencontrées`));
  return r;
});
