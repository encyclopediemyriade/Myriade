// ==================================================================
// 90. LA RENCONTRE, PLUS VIVANTE (étape R552, 26/12/2026 ; choix d'Aubin « 1A · 2A · 3A · 4A » ; fiche prompt_rencontre_vivante_code.md)
//   Critère : « Dès le premier écran, on sent qu'on est dehors, au bord du ruisseau ou dans la nuit. L'écran est rempli, il répond quand
//   on le touche, et deux rencontres n'ont pas la même allure. Pas un mot de plus à lire qu'aujourd'hui. »
//   • Le décor : la photo du milieu (colonnes « decor » et « teinte » de rencontres.xlsx) sur les trois quarts hauts, l'indice en grand
//     dessus, la question et les réponses en bas. Le fait étonnant et la fin ont l'animal en haut. Même aspect le jour et la nuit.
//   • Photos ou noms, la règle d'Aubin : « quand il y a des questions qui doivent amener à la réflexion avec des indices sur le physique de
//     l'animal, les photos, faut les éviter ». La colonne « physique » (ph dans rencontres.js) le dit : des noms, puis les photos après la réponse.
//   • Le mouvement : la photo avance très lentement, les réponses se posent une à une, une onde part du doigt quand c'est juste.
//   Ce fichier porte l'habit ; le déroulé reste dans 85_rencontre.js, qui l'appelle quand rvOui() est vrai.
//   Éteint (RENCONTRE_VIVANTE = false), ou sans décor dans le classeur : la rencontre d'avant.
// ==================================================================
let RENCONTRE_VIVANTE = true;
const RV_AVANCE = true;   // la photo avance ; false : elle reste fixe (Aubin a refusé un zoom « plein d'à-coups » le 04/12)
const RV_JUSTE = 900;     // le temps de voir l'onde avant l'écran suivant
function reglerRencontreVivante(oui) { RENCONTRE_VIVANTE = !!oui; }
const rvPour = z => RENCONTRE_VIVANTE && !!(z && z.decor);
const rvOui = () => !!rct && rvPour(rct.z);
const rvDeux = (haut, bas) => rvOui() ? `<div class="rv-haut">${haut}</div><div class="rv-bas">${bas}</div>` : haut + bas;
const rvPause = ms => rvOui() ? RV_JUSTE : ms;
function rvPhotosDe(z) { return rvPour(z) ? [z.decor, rctPetite(z.decor)] : []; }

// Un écran. fond : rien (le décor), ou { src, genre : « animal » (en haut), « indice » (une image d'indice, à la place du décor) ou « cadre »
//   (un morceau de photo), cadres }. Le même fond reste en place d'un écran à l'autre : la photo continue d'avancer, sans repartir.
function rvEcran(pc, html, bouton, action, fond) {
  arreterCri();
  rct.pcVu = pc;
  const v = rctZone(), z = rct.z, src = fond ? fond.src : z.decor, genre = fond ? fond.genre : "decor", cle = genre + "|" + src;
  let f = v.querySelector(":scope > .rv-fond");
  if (!v.classList.contains("vivant") || !f || f.dataset.cle !== cle) {
    v.innerHTML = `<div class="rv-fond ${genre}${RV_AVANCE ? " avance" : ""}" aria-hidden="true"${genre === "decor" || genre === "cadre" ? ` style="background-image:url('${genre === "cadre" ? z.decor : rctPetite(src)}')"` : ""}></div><div class="rv-scene"></div>`;   // la miniature, en attendant ; sous un morceau de photo, le décor reste
    f = v.firstChild; f.dataset.cle = cle;
    f.innerHTML = genre === "cadre" ? `<span><img src="${src}" alt="" style="${rctCadre(fond.cadres[0])}"></span>` : rctImg(src, "", "rv-ph");
    if (genre === "cadre") requestAnimationFrame(() => requestAnimationFrame(() => { const i = f.querySelector("img"); if (i) i.style.cssText = rctCadre(fond.cadres[1]); }));   // la vue se déplace sur l'autre détail
  }
  v.classList.remove("noir"); v.classList.add("vivant");
  v.dataset.teinte = fond ? "" : z.teinte || "";
  rctQ(".rv-scene").innerHTML = `<div class="rct-tete"><button type="button" id="rct-quitter" aria-label="Quitter la rencontre">←</button><div class="rct-barre" role="progressbar" aria-label="Avancée" aria-valuenow="${Math.round(pc)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div></div>
    <div class="rct-corps" aria-live="polite">${html}</div><div class="rct-pied"></div>`;
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) rctQuitter(); };
  if (bouton) rctSuite(bouton, action);
  rctEnsemble(rctQ(".rct-corps"));
  rvTenir();
}
function rvEteindre() { const v = rctZone(); if (v) { v.classList.remove("vivant"); delete v.dataset.teinte; } }
// Tout tient sans défiler, même sur un petit téléphone : l'indice réduit d'abord, puis les photos, puis les réponses
const RV_CRANS = 6;
function rvTenir() {
  const v = rctZone(), c = v && v.classList.contains("vivant") && v.querySelector(".rct-corps"); if (!c) return;
  let n = +v.dataset.serre || 0; if (!c.dataset.vu) { n = 0; c.dataset.vu = "1"; }   // un nouvel écran repart de la grande taille ; ensuite, on ne regrandit pas
  v.dataset.serre = n;
  const b = c.querySelector(".rv-bas"), trop = () => b && b.offsetTop + b.offsetHeight + 6 > c.clientHeight;   // les places, sans les mouvements en cours
  while (n < RV_CRANS && trop()) v.dataset.serre = ++n;
}
// Le second indice (deux noms restent) : une image prend la place du décor ; sinon l'empreinte reste, avec son échelle, et le nouvel indice se lit en grand
function rvSecond(l) {
  const [a, b] = rct.z.indices, noms = `${rctQuestionHaut(RCT_LEQUEL)}<div class="rct-choix rct-noms">${l.map((p, i) => p.k === 1 ? "" : `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(p.n)}</b></button>`).join("")}</div>`;
  if (b.img) rctEcran(20, b.cadre ? rvDeux(`<div class="rct-indice rv-sous"><p>${echapper(b.t)}</p></div>`, noms) : rvDeux("", `<div class="rct-indice"><p>${echapper(b.t)}</p></div>${noms}`), "", null, b.cadre ? { src: b.img, genre: "cadre", cadres: [a.cadre || b.cadre, b.cadre] } : { src: b.img, genre: "indice" });
  else rctEcran(20, rvDeux(`<div class="rct-indices rv-suite">${rctIndice(0)}${rctIndice(1)}</div>`, noms));
  rctZone().querySelectorAll(".rct-trace .plus-tard").forEach(s => s.classList.remove("plus-tard"));
}
// Une carte sur le corps : deux noms ; après la réponse, les deux photos paraissent, l'animal juste en grand
function rvMontrer(B, especes, bon) {
  if (!B[0].parentNode.classList.contains("rv-sans")) return;
  B[0].parentNode.classList.replace("rv-sans", bon ? "rv-grand-2" : "rv-grand-1");
  B.forEach((b, i) => b.insertAdjacentHTML("afterbegin", rctImg(photoEsp(especes[i]), "", "rv-apres")));
}
// L'onde part du doigt ; au clavier, du milieu de la case
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("#vue-rct.vivant :is(.rct-rep, .rct-deux button)"); if (!b || !ev.detail) return;
  const r = b.getBoundingClientRect(); b.style.setProperty("--x", `${ev.clientX - r.left}px`); b.style.setProperty("--y", `${ev.clientY - r.top}px`);
}, true);
window.addEventListener("resize", () => { const c = rctZone() && rctZone().querySelector(".rct-corps"); if (c) { delete c.dataset.vu; rvTenir(); } });
