// ==================================================================
// 63. S'ENTRAÎNER À RECONNAÎTRE, L'ÉTIQUETTE « NOUVEAU » (étapes R462 et R463, 18/12/2026 ; retours du 17/12 au soir, session 3 ;
//   choix d'Aubin du 18/12 : « 4A », et pour « Nouveau » ses mots : « ce soit les espèces nouvelles depuis la dernière visite du
//   carnet. Remise à 0 une fois qu'on a quitté le carnet. »)
//
//   L · R462 · « S'entraîner : reconnaître sur photo » (ENTRAINEMENT_PHOTO) : dans le Carnet, tout en bas, « Pour aller plus
//     loin », dès 8 espèces rencontrées (avec une photo). Une partie : 10 photos d'espèces déjà rencontrées (une photo n'est
//     jamais montrée deux fois dans la partie ; des espèces différentes d'abord), quatre noms (la même famille d'abord, celles du
//     carnet avant les autres). Pas de chronomètre, d'empreintes, de badge ni de score gardé ; rien n'est écrit sur les pages
//     (aucune note, aucune case, aucun « Vos animaux du jour »). Une erreur : « C'était … », sa photo, sans rouge ni son.
//     Fin : « N sur 10 », « Encore une ▶ », « Retour au carnet ». La partie s'écrit dans la vue de la sortie (comme les
//     enquêtes du Carnet, 46), avec son habit ; l'onglet Carnet reste allumé.
//   M · R463 · « Nouveau » (NOUVEAU_DEPUIS_VISITE) : la marque (06, R278 : majNouveaux, estNouvelle, vueNouvelle) porte sur les
//     espèces entrées au carnet depuis la dernière visite ; elle s'efface pour toutes quand on quitte le Carnet (ses pages,
//     ses familles, la page d'une espèce et l'entraînement en font partie), et pour une seule quand on ouvre sa page.
//     Une page d'espèce ouverte depuis le terrain (« Voir sa page ») sans être passé par le Carnet n'efface rien.
// ==================================================================
const ENTRAINEMENT_PHOTO = true, NOUVEAU_DEPUIS_VISITE = true;
const EN_PHOTOS = 10, EN_SEUIL = 8, EN_NOMS = 4;
let entrainement = null;

function envelopper63(nom, f) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { return f.call(this, ancienne, ...a); };
}

// ---- L · les espèces et les photos ----
function especesEntrainementToutes() { return especesDuCarnet().filter(e => jouableEnJeu(e) && photosJeu(e).length); }
function especesEntrainement() {   // R480 : les familles choisies (toutes si aucune)
  const l = especesEntrainementToutes();
  if (typeof ENTRAINEMENT_FAMILLES === "undefined" || !ENTRAINEMENT_FAMILLES || !enFamilles || !enFamilles.length) return l;
  const f = l.filter(e => enFamilles.includes(e.onglet));
  return f.length ? f : l;
}
function entrainementOuvert() { return ENTRAINEMENT_PHOTO && especesEntrainementToutes().length >= EN_SEUIL; }
// Dix photos : une par espèce d'abord (au hasard), puis une autre photo d'une espèce déjà prise ; jamais deux fois la même
function tirerPhotosEntrainement() {
  const l = melanger(especesEntrainement()), tour = [], prises = new Set();
  for (let passe = 0; tour.length < EN_PHOTOS && passe < 3; passe++) {
    let ajout = false;
    for (const e of l) {
      if (tour.length >= EN_PHOTOS) break;
      const p = melanger(photosJeu(e).filter(p => !prises.has(p.src)))[0];
      if (!p) continue;
      prises.add(p.src); tour.push({ e, src: p.src }); ajout = true;
    }
    if (!ajout) break;
  }
  return passeMelangee(tour);
}
// (la même espèce ne revient pas juste après elle-même)
function passeMelangee(tour) {
  for (let essai = 0; essai < 30; essai++) {
    const l = melanger(tour.slice());
    if (l.every((z, i) => !i || z.e !== l[i - 1].e)) return l;
  }
  return tour;
}
// Quatre noms : elle, puis la même famille du carnet (la plus proche d'abord), puis la même famille ailleurs, puis le carnet
function nomsEntrainement(e) {
  const carnet = especesEntrainement().filter(o => o !== e), l = [];
  const prendre = liste => { for (const o of liste) { if (l.length >= EN_NOMS - 1) break; if (o !== e && !l.includes(o) && o.nom_courant !== e.nom_courant) l.push(o); } };
  prendre(parRessemblance(e, carnet.filter(o => o.onglet === e.onglet)));
  prendre(parRessemblance(e, ESPECES.filter(o => o && o.onglet === e.onglet && jouableEnJeu(o) && !carnet.includes(o))));
  prendre(parRessemblance(e, carnet));
  return melanger([e, ...l]);
}

// ---- R480 (19/12/2026, Notion 70.08, note 19 ; choix d'Aubin du 18/12, 22 h 58 et 22 h 59) — ENTRAINEMENT_FAMILLES ----
//   Avant la partie, le menu des familles : une ou plusieurs familles, ou « Toutes ». Une famille où l'on a rencontré moins de
//   EN_SEUIL_FAMILLE espèces (avec photo) est grisée, on ne peut pas la choisir. Le dernier choix est gardé (suivi.enFamilles).
//   « Encore une » rejoue avec le même choix ; la porte du Carnet rouvre le menu. Retour en arrière : ENTRAINEMENT_FAMILLES = false.
const ENTRAINEMENT_FAMILLES = true, EN_SEUIL_FAMILLE = 4;
let enFamilles = null;   // null : toutes ; sinon la liste des familles (clés de CLASSES) de la partie en cours
function familleEn(e) { return e && e.onglet; }
function comptesFamillesEn() {
  const n = {};
  for (const e of especesEntrainementToutes()) { const f = familleEn(e); n[f] = (n[f] || 0) + 1; }
  return n;
}
function familleJouableEn(f, n) { return (n || comptesFamillesEn())[f] >= EN_SEUIL_FAMILLE; }
function choixFamillesGarde() {
  const g = typeof suivi === "object" && suivi ? suivi.enFamilles : null, n = comptesFamillesEn();
  if (!Array.isArray(g)) return null;
  const l = g.filter(f => familleJouableEn(f, n));
  return l.length ? l : null;
}
function ouvrirMenuEntrainement() {
  if (!ENTRAINEMENT_FAMILLES) return lancerEntrainement();
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof enquete !== "undefined") enquete = null;
  const g = choixFamillesGarde();
  entrainement = { menu: true, choix: new Set(g || []), toutes: !g, tour: [], i: 0, fin: false };
  montrer("sortie");
  dessinerMenuEntrainement();
  window.scrollTo(0, 0);
  return true;
}
function dessinerMenuEntrainement() {
  const E = entrainement, zone = document.getElementById("vue-sortie");
  if (!E || !zone) return;
  const n = comptesFamillesEn(), cles = Object.keys(CLASSES).filter(f => n[f]);
  const total = especesEntrainementToutes().length;
  const bouton = (f, k) => {
    const ok = familleJouableEn(f, n), pris = ok && !E.toutes && E.choix.has(f);
    return `<button type="button" class="enf-fam${pris ? " pris" : ""}" data-enf="${echapper(f)}"${ok ? "" : " disabled"} aria-pressed="${pris}" style="--couleur-classe:${CLASSES[f].couleur}">
      <b>${echapper(CLASSES[f].nom)}</b><small>${ok ? `${n[f]} espèce${n[f] > 1 ? "s" : ""}` : `${n[f]} espèce${n[f] > 1 ? "s" : ""} · il en faut ${EN_SEUIL_FAMILLE}`}</small></button>`;
  };
  const pret = E.toutes || E.choix.size > 0;
  zone.innerHTML = `<div class="so so-en en-menu"><header class="so-tete"><button type="button" class="so-quitter" id="so-quitter" aria-label="Revenir au carnet">←</button>
      <div class="so-titres"><b>S'entraîner</b><small>reconnaître sur photo</small></div></header>
    <main class="so-main"><div class="so-carte"><div class="so-corps"><small class="so-etiq">S'entraîner · reconnaître sur photo</small>
      <h1 class="so-question">Quelles familles ?</h1><p class="enf-consigne">Touchez une ou plusieurs familles.</p>
      <button type="button" class="enf-fam enf-toutes${E.toutes ? " pris" : ""}" data-enf="*" aria-pressed="${E.toutes}"><b>Toutes</b><small>${total} espèce${total > 1 ? "s" : ""} de votre carnet</small></button>
      <div class="enf-liste">${cles.map(bouton).join("")}</div></div></div></main>
    <footer class="so-pied"><button type="button" class="so-btn" id="so-suite"${pret ? "" : " disabled"}>Commencer <span aria-hidden="true">▶</span></button></footer></div>`;
  document.getElementById("so-quitter").onclick = quitterEntrainement;
  zone.querySelectorAll("[data-enf]").forEach(b => b.onclick = () => {
    const f = b.dataset.enf;
    if (f === "*") { E.toutes = true; E.choix.clear(); }
    else { if (E.toutes) { E.toutes = false; E.choix.clear(); } if (E.choix.has(f)) E.choix.delete(f); else E.choix.add(f); }
    const y = window.scrollY; dessinerMenuEntrainement(); window.scrollTo(0, y);
  });
  const s = document.getElementById("so-suite");
  s.onclick = ev => {
    if (toucherTropRapproche(ev) || !(E.toutes || E.choix.size)) return;
    enFamilles = E.toutes ? null : [...E.choix];
    if (typeof suivi === "object" && suivi) { suivi.enFamilles = enFamilles ? enFamilles.slice() : "toutes"; sauvegarder(); }
    lancerEntrainement(true);
  };
}

// ---- L · la partie ----
function lancerEntrainement(depuisMenu) {
  if (!depuisMenu && ENTRAINEMENT_FAMILLES && !(entrainement && entrainement.fin)) enFamilles = choixFamillesGarde();
  const tour = tirerPhotosEntrainement();
  if (!tour.length) { afficherBulle("Rencontrez d'abord quelques espèces sur le terrain"); return false; }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof enquete !== "undefined") enquete = null;
  entrainement = { tour, i: 0, bons: 0, choisi: null, options: nomsEntrainement(tour[0].e), fin: false };
  montrer("sortie");
  dessinerEntrainement();
  window.scrollTo(0, 0);
  return true;
}
function quitterEntrainement() {
  entrainement = null;
  montrer("carnet"); window.scrollTo(0, 0);
}
function repondreEntrainement(i) {
  const E = entrainement;
  if (!E || E.fin || E.choisi !== null) return;
  E.choisi = i;
  const juste = E.options[i] === E.tour[E.i].e;
  if (juste) { E.bons++; if (typeof jouerSon === "function") { try { jouerSon("bonne"); } catch (err) { /* rien */ } } }   // jamais de son de mauvaise réponse
  dessinerEntrainement();
}
function entrainementSuivant() {
  const E = entrainement;
  if (!E) return;
  if (E.fin) { lancerEntrainement(); return; }
  if (E.choisi === null) return;
  E.i++;
  if (E.i >= E.tour.length) { E.fin = true; dessinerEntrainement(); window.scrollTo(0, 0); return; }
  E.choisi = null; E.options = nomsEntrainement(E.tour[E.i].e);
  dessinerEntrainement(); window.scrollTo(0, 0);
}
function teteEntrainement(E) {
  const n = E.tour.length, k = E.fin ? n : E.i + (E.choisi === null ? 0 : 1);
  return `<header class="so-tete"><button type="button" class="so-quitter" id="so-quitter" aria-label="Revenir au carnet">←</button>
    <div class="so-titres"><b>S'entraîner</b><small>${E.fin ? "reconnaître sur photo · terminé" : `reconnaître sur photo · photo ${E.i + 1} sur ${n}`}</small></div></header>
    ${E.fin ? "" : `<div class="so-jauge"><b style="width:${Math.round(100 * k / Math.max(1, n))}%"></b></div>`}`;
}
function dessinerEntrainement() {
  const E = entrainement, zone = document.getElementById("vue-sortie");
  if (!E || !zone) return;
  if (E.fin) {
    const n = E.tour.length;
    zone.innerHTML = `<div class="so so-en en-fin">${teteEntrainement(E)}<main class="so-main"><div class="so-carte en-bilan">
        <small class="so-etiq">S'entraîner · reconnaître sur photo</small>
        <p class="en-score"><b>${E.bons}</b> sur ${n}</p>
        <p class="en-texte">${E.bons === n ? "Toutes reconnues." : "Rien n'est noté dans le carnet : c'est pour vous entraîner."}</p>
        <div class="en-ronds">${E.tour.map(z => `<span class="en-rond" title="${echapper(z.e.nom_courant)}">${imgMini(z.src, "")}</span>`).join("")}</div></div></main>
      <footer class="so-pied en-pied"><button type="button" class="so-btn" id="so-suite">Encore une <span aria-hidden="true">▶</span></button>
        <button type="button" class="so-second en-retour" id="en-retour">Retour au carnet</button></footer></div>`;
    document.getElementById("so-quitter").onclick = quitterEntrainement;
    document.getElementById("en-retour").onclick = quitterEntrainement;
    const s = document.getElementById("so-suite"); s.onclick = ev => { if (!toucherTropRapproche(ev)) entrainementSuivant(); };
    s.focus({ preventScroll: true });
    return;
  }
  const z = E.tour[E.i], e = z.e, rep = E.choisi !== null, juste = rep && E.options[E.choisi] === e;
  const etat = (o, k) => !rep ? "" : o === e ? " en-bonne" : k === E.choisi ? " en-choix" : " eteint";
  const photo = `<button type="button" class="so-photo so-photo-ajustee dc-photo en-photo" data-ajuste="${rep ? "120|260" : "170|330"}" aria-label="Voir la photo en grand">${imgEntiere(z.src, "")}${LOUPE_SVG}</button>`;
  const fb = !rep ? "" : juste ? `<div class="so-fb dc en-fb"><p><b>Bien vu : c'est ${echapper(leNom(e))}.</b></p></div>`
    : `<div class="so-fb dc en-fb en-rate"><span class="en-fb-ph">${imgMini(photoEsp(e), "")}</span><p><b>C'était ${echapper(leNom(e))}.</b></p></div>`;
  zone.innerHTML = `<div class="so so-en">${teteEntrainement(E)}<main class="so-main"><div class="so-carte so-q sf en-carte">${photo}
      <div class="so-corps"><small class="so-etiq">S'entraîner · photo ${E.i + 1} sur ${E.tour.length}</small><h1 class="so-question">Qui est-ce ?</h1>
      <div class="so-opts phrases en-noms">${E.options.map((o, k) => `<button type="button" class="so-opt${etat(o, k)}" data-en="${k}"${rep ? " disabled" : ""}>${echapper(o.nom_courant)}</button>`).join("")}</div>${fb}</div></div></main>
    <footer class="so-pied">${rep ? `<button type="button" class="so-btn" id="so-suite">${E.i + 1 >= E.tour.length ? "Voir le résultat" : "Continuer"} <span aria-hidden="true">▶</span></button>` : `<p class="so-aide">Touchez votre réponse</p>`}</footer></div>`;
  document.getElementById("so-quitter").onclick = quitterEntrainement;
  zone.querySelectorAll("[data-en]").forEach(b => b.onclick = () => repondreEntrainement(Number(b.dataset.en)));
  zone.querySelector(".en-photo").onclick = () => agrandirPhotos([{ src: z.src, legende: rep ? e.nom_courant : "" }], 0);
  const s = document.getElementById("so-suite");
  if (s) { s.onclick = ev => { if (!toucherTropRapproche(ev)) entrainementSuivant(); }; if (!("ontouchstart" in window)) s.focus({ preventScroll: true }); }
  ajusterPhotoEcran(zone);
  const suivante = E.tour[E.i + 1];
  if (suivante) { const im = new Image(); im.src = srcEcran(suivante.src); }   // la photo suivante se charge d'avance
}
// Commande de test : répond juste (ou faux), puis passe à la suite
function entrainementJuste(faux) {
  const E = entrainement;
  if (!E) return false;
  if (E.fin) return false;
  if (E.choisi === null) {
    const k = E.options.indexOf(E.tour[E.i].e), j = faux ? E.options.findIndex(o => o !== E.tour[E.i].e) : k;
    const b = document.querySelector(`#vue-sortie [data-en="${j}"]`); if (!b) return false; b.click();
  }
  const s = document.getElementById("so-suite"); if (!s) return false; s.click();
  return true;
}

// ---- L · la porte dans le Carnet, tout en bas ----
function blocEntrainementCarnet() {
  if (!entrainementOuvert()) return "";
  return `<section class="cn5-loin en-loin" id="en-loin" aria-label="Pour aller plus loin"><h2 class="cn4-titre">Pour aller plus loin</h2>
      <div class="cn5-themes"><button type="button" class="cn5-theme" id="en-porte"><span class="cn5-th-nom">S'entraîner : reconnaître sur photo</span>
        <small>10 photos de vos espèces, quand vous voulez</small><i aria-hidden="true">▶</i></button></div></section>`;
}
envelopper63("dessinerCarnet", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const page = document.querySelector("#vue-carnet .cn5-page, #vue-carnet .mai-page");
  if (page && !page.querySelector("#en-loin")) {
    page.insertAdjacentHTML("beforeend", blocEntrainementCarnet());
    const b = page.querySelector("#en-porte"); if (b) b.onclick = () => ENTRAINEMENT_FAMILLES ? ouvrirMenuEntrainement() : lancerEntrainement();   // R480 : d'abord le menu des familles
  }
  return r;
});
// L'onglet Carnet reste allumé pendant l'entraînement
envelopper63("ongletDeVue", function (ancienne, vue, ...a) {
  if (vue === "sortie" && entrainement) return "carnet";
  return ancienne.call(this, vue, ...a);
});

// ---- M · « Nouveau » : depuis la dernière visite du Carnet, remis à zéro quand on le quitte ----
let carnetVisite = false;
envelopper63("majNouveaux", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  carnetVisite = true;
  return r;
});
function dansLeCarnet(vue) { return vue === "carnet" || vue === "encyclopedie" || vue === "espece" || (vue === "sortie" && !!entrainement); }
envelopper63("montrer", function (ancienne, vue, ...a) {
  if (vue !== "sortie" && entrainement) entrainement = null;   // l'entraînement ne survit pas à un changement d'écran
  if (NOUVEAU_DEPUIS_VISITE && carnetVisite && !dansLeCarnet(vue) && typeof suivi === "object" && suivi) {
    carnetVisite = false;
    if (Array.isArray(suivi.nouveaux) && suivi.nouveaux.length) { suivi.nouveaux = []; sauvegarder(); }
  }
  return ancienne.call(this, vue, ...a);
});
