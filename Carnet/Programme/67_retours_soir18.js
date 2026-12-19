// ==================================================================
// 67. RETOURS DU 18/12 AU SOIR, SESSION 1 (19/12/2026 ; Notion 70.01 et 70.04 ; fiche reprise_retours_18-12-soir.md)
//
//   R473 · 70.01 · VERT QUAND C'EST BON, ORANGE QUAND C'EST FAUX, PARTOUT (COULEURS_VERT_ORANGE). Choix d'Aubin du 18/12, 22 h 22 :
//     « vert quand c'est bon et orange quand c'est pas bon. Comme avant ». L'ocre de la découverte (R460 : « Vous la
//     connaissez ? », le pari), des photos à choisir (R469 : « La bonne », « Bien vu », « Votre choix ») et de l'entraînement
//     sur photo (R462) laisse la place aux couleurs de la sortie : --so-ok (vert) pour la bonne réponse, --so-no (orange) pour
//     un choix faux. « Presque : c'est … » reste écrit, en orange. Le style est dans style.css, sous la classe « vf473 » que ce
//     fichier pose sur la page ; la case de l'explication reçoit ici « ok » ou « non » (la découverte, l'entraînement).
//
//   R476 · 70.04 · « SIGNALER » SOUS L'EXPLICATION (SIGNALER_SOUS_FB). 30_signaler.js ne posait le petit lien que sous les
//     explications de l'ancien jeu (#retour, #dfx-retour, #en-retour) : dans le nouveau jeu, il avait disparu. Il est posé sous
//     la case d'explication (.so-fb) des parties du nouveau jeu : sortie, finale, défi du lieu, « De mémoire », « Vos animaux du
//     jour », enquêtes, entraînement. Même formulaire, mêmes cases cachées (choix du 18/11 : 1A · 2A · 3A · 4A · 5A · 6B).
//
//   Retour en arrière : COULEURS_VERT_ORANGE = false, SIGNALER_SOUS_FB = false (chacun seul).
// ==================================================================
let COULEURS_VERT_ORANGE = true, SIGNALER_SOUS_FB = true;
document.documentElement.classList.toggle("vf473", COULEURS_VERT_ORANGE);

// ---- 70.01 : la case de l'explication, verte ou orange ----
function marquerCouleurs473(zone) {
  if (!COULEURS_VERT_ORANGE || !zone) return;
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (S && s && s.decouverte && S.choisi !== null) {
    zone.querySelectorAll(".so-fb.dc").forEach(fb => { fb.classList.toggle("ok", !!s.juste); fb.classList.toggle("non", !s.juste); });
  }
  const E = typeof entrainement !== "undefined" ? entrainement : null;
  if (E && !E.fin && E.choisi !== null) {
    zone.querySelectorAll(".so-fb.en-fb").forEach(fb => { const rate = fb.classList.contains("en-rate"); fb.classList.toggle("ok", !rate); fb.classList.toggle("non", rate); });
  }
}

// ---- 70.04 : le lien « Signaler » sous l'explication ----
function texte476(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }
function contexte476(zone) {
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  const E = typeof entrainement !== "undefined" ? entrainement : null;
  const e = E && !E.fin && E.tour && E.tour[E.i] ? E.tour[E.i].e : s && s.e && s.e.nom_courant ? s.e : null;
  const q0 = s && (s.question || (s.f && s.f.question) || (s.r && s.r.question));
  const question = texte476(zone.querySelector(".so-question")) || (typeof q0 === "string" ? q0 : "") || texte476(zone.querySelector(".so-corps h1, .so-nom")) || texte476(zone.querySelector(".so-etiq"));
  const phrase = texte476(zone.querySelector(".sf-phrase"));   // le vrai ou faux : la phrase jugée
  const sans = el => texte476(el).replace(/^(La bonne|Bien vu|Votre choix)\s*/, "");
  const bonnes = [...zone.querySelectorAll(".ok:not(.so-fb), .dc-bonne, .ct-la-bonne, .en-bonne, .place")].map(sans).filter(Boolean);
  const choisies = [...zone.querySelectorAll(".non:not(.so-fb), .ct-le-choix, .en-choix, .eq-barre")].map(sans).filter(Boolean);
  const cases = Object.assign(typeof casesEspece === "function" ? casesEspece(e) : {}, {
    question: (phrase ? `${question} ${phrase}` : question).slice(0, 300), bonne_reponse: [...new Set(bonnes)].join(" ; ").slice(0, 400),
    reponse_choisie: choisies.length ? [...new Set(choisies)].join(" ; ").slice(0, 400) : (bonnes.length ? "la bonne" : ""),
    media: e && typeof nomFichier === "function" ? nomFichier(e.photo) : "",
  }, typeof casesCommunes === "function" ? casesCommunes() : {});
  if (S && S.t) cases.territoire = S.t;
  if (S && (S.nom || S.titre)) cases.lieu = S.nom || S.titre;
  if (S && S.genre) cases.question = `[${S.genre}] ${cases.question}`.slice(0, 300);
  else if (E) cases.question = `[entraînement] ${cases.question}`.slice(0, 300);
  return cases;
}
function poserSignaler476(zone) {
  if (!SIGNALER_SOUS_FB || !zone || zone.classList.contains("cache")) return;
  const fbs = [...zone.querySelectorAll(".so-fb")].filter(fb => !fb.closest(".en-bilan"));
  const fb = fbs[fbs.length - 1];
  const deja = zone.querySelector(".sig-so");
  if (!fb) { if (deja) deja.remove(); return; }
  if (deja && deja.previousElementSibling === fb) return;
  if (deja) deja.remove();
  const p = document.createElement("p");
  p.className = "sig-sous-retour sig-so";
  p.innerHTML = `<button type="button" class="sig-lien">Signaler</button>`;
  p.querySelector("button").onclick = ev => { ev.stopPropagation(); if (typeof ouvrirSignalement === "function") ouvrirSignalement("question", contexte476(zone)); };
  fb.insertAdjacentElement("afterend", p);
}
// Après chaque dessin d'un écran de partie (la sortie et tout ce qui s'écrit dans sa vue : enquêtes, entraînement)
function apresDessin473() {
  const zone = document.getElementById("vue-sortie");
  if (!zone) return;
  try { marquerCouleurs473(zone); } catch (err) { /* l'écran reste celui d'avant */ }
  try { poserSignaler476(zone); } catch (err) { /* pas de lien */ }
}
// (tout de suite après le dessin d'une sortie ou de l'entraînement ; les autres écrans de la vue, enquêtes comprises, juste après)
for (const nom of ["dessinerSortie", "dessinerEntrainement", "dessinerEnquete"]) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") continue;
  window[nom] = function (...a) { const r = ancienne.apply(this, a); apresDessin473(); return r; };
}
(function () {
  try {
    let attente = false;
    const zone = document.getElementById("vue-sortie");
    if (!zone) return;
    new MutationObserver(() => {
      if (attente) return;
      attente = true;
      Promise.resolve().then(() => { attente = false; apresDessin473(); });
    }).observe(zone, { childList: true, subtree: true });
  } catch (err) { /* navigateur sans MutationObserver */ }
})();
