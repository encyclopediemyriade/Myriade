// ==================================================================
// 64. CHOISIR UNE PHOTO : UN TOUCHER, UNE LOUPE (étape R469, 18/12/2026 ; Notion 68.04 et 68.07, choix d'Aubin « 3A »)
//   Critère : « un seul toucher pour choisir, on peut toujours voir la photo en grand. Après la réponse, on voit d'un coup d'œil
//   son choix, la bonne réponse et le nom des trois animaux. » Aubin : « le système de sélection est pas génial, franchement,
//   on comprend pas trop » ; « Il faudrait que les photos tiennent sur la page. »
//   • Partout où l'on choisit parmi des photos (le pari R460, « Où est… ? » R455/R457 dans la sortie, la finale, le défi du lieu,
//     « De mémoire », les retrouvailles, « Vos animaux du jour » ; le « Qui suis-je ? » R453 et les autres questions à photos
//     nommées) : un toucher sur la photo = la réponse. Une loupe bien visible dans un coin de chaque photo (zone à toucher de
//     44 px) ouvre la photo en grand, sans choisir ; dans la vue en grand, « Choisir celle-ci » (le pari : « Je parie sur
//     celle-ci ») reste possible.
//   • Après la réponse : « Votre choix » et « La bonne » écrits sur les photos ; quand le choix est le bon, une seule étiquette
//     « Bien vu » ; le nom sous chacune ; cartes de même hauteur. Plus de pointillés, ni d'ocre sans légende ; jamais de rouge
//     ni de croix (règle de R460).
//   • « Où est… ? » tient dans l'écran partout (68.07) : deux photos en haut, une en bas (R457), « Touchez votre réponse »
//     au-dessus des photos, jamais par-dessus (avant : dans « Vos animaux du jour », trois photos empilées, la troisième coupée).
//   COMMENT : après chaque dessin d'un écran de partie (dessinerSortie), les tuiles à photos sont reprises ici. Rien d'autre ne
//   change (les questions, les points, les notes).
//   Retour en arrière : CHOIX_UN_TOUCHER = false.
// ==================================================================
let CHOIX_UN_TOUCHER = true;
const CT_SEL_TUILES = ".so-popts > .so-popt, .sf-choix > .sf-opt, .dc-pari-choix > .dc-tuile";
const CT_LOUPE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>`;

// Les tuiles d'un écran, groupées par bloc de réponses (dans l'ordre des réponses)
function ctBlocs(zone) {
  const blocs = new Map();
  for (const b of zone.querySelectorAll(CT_SEL_TUILES)) {
    if (!b.querySelector("img")) continue;
    const c = b.parentElement; if (!blocs.has(c)) blocs.set(c, []); blocs.get(c).push(b);
  }
  return blocs;
}
function ctBonne(s) { return s && typeof sfEstRare === "function" && sfEstRare(s.forme) ? s.bonne : s ? s.e : null; }
function ctChoisie(S, s) { return s.choisie !== undefined && s.choisie !== null ? s.choisie : (typeof S.choisi === "number" && s.options ? s.options[S.choisi] : null); }
function ctNom(o) { return o && o.nom_courant ? o.nom_courant : ""; }
function ctSrc(b) { const i = b.querySelector("img"); return typeof sourceGrande === "function" ? sourceGrande(i.getAttribute("src")) : i.getAttribute("src"); }

function preparerChoixPhotos(zone) {
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (!CHOIX_UN_TOUCHER || !zone || !S || !s || !s.options) return;
  const rep = S.choisi !== null, blocs = ctBlocs(zone);
  if (!blocs.size) return;
  for (const [c, tuiles] of blocs) {
    if (tuiles.length !== s.options.length) continue;   // (un bloc qui n'est pas celui des réponses)
    c.classList.add("ct");
    if (c.classList.contains("so-popts") && tuiles.length === 3) c.classList.add("trois");
    if (!rep) {
      const pari = c.classList.contains("dc-pari-choix");
      tuiles.forEach((b, k) => {
        b.querySelectorAll(".agr-loupe").forEach(n => n.remove());
        b.classList.remove("sf-zoom");
        const agr = b.querySelector(".sf-agr[data-agr]"); if (agr) agr.removeAttribute("data-agr");
        if (pari) { b.removeAttribute("data-pari"); b.setAttribute("aria-label", `Photo ${k + 1} : je parie sur celle-ci`); }
        b.onclick = ev => { if (ev && ev.target && ev.target.closest && ev.target.closest(".ct-loupe")) return; if (!(typeof toucherTropRapproche === "function" && toucherTropRapproche(ev))) repondreSortie(k); };
        b.insertAdjacentHTML("beforeend", `<span class="ct-loupe" role="button" tabindex="-1" data-ct="${k}" aria-label="Voir la photo ${k + 1} en grand"><i>${CT_LOUPE}</i></span>`);
      });
      c.dataset.ctTexte = pari ? (typeof DC_TEXTE_PARI !== "undefined" ? DC_TEXTE_PARI : "Je parie sur celle-ci") : "Choisir celle-ci";
      // la consigne : au-dessus des photos, jamais par-dessus (le pied reste vide) ; « Qui suis-je ? » garde « Un indice de plus »
      const pied = zone.querySelector(".so-pied"), aide = pied && pied.querySelector(":scope > p.so-aide");
      if (aide) {
        if (c.classList.contains("so-popts") && !zone.querySelector(".so-aide-haut")) c.insertAdjacentHTML("beforebegin", `<p class="so-aide so-aide-haut">Touchez votre réponse</p>`);
        if (c.classList.contains("so-popts")) pied.innerHTML = `<span class="so-pied-vide"></span>`;
        else aide.textContent = "Touchez votre réponse";
      }
      continue;
    }
    // après la réponse : « Votre choix », « La bonne » (ou « Bien vu »), le nom sous chaque photo
    c.classList.add("ct-rep");
    const bonne = ctBonne(s), choisie = ctChoisie(S, s);
    tuiles.forEach((b, k) => {
      const o = s.options[k];
      b.classList.remove("ok", "non", "eteint", "dc-bonne", "dc-pari");
      b.querySelectorAll(":scope > small, :scope > span:not(.sf-agr):not(.ct-etiq):not(.ct-nom)").forEach(n => n.remove());
      const bon = o === bonne, pris = o === choisie;
      b.classList.add(bon ? "ct-la-bonne" : pris ? "ct-le-choix" : "ct-autre");
      const etiq = bon && pris ? "Bien vu" : bon ? "La bonne" : pris ? "Votre choix" : "";
      if (etiq) b.insertAdjacentHTML("afterbegin", `<span class="ct-etiq">${etiq}</span>`);
      b.insertAdjacentHTML("beforeend", `<span class="ct-nom">${echapper(ctNom(o))}</span>`);
    });
  }
}
// La loupe : la photo en grand (on glisse de l'une à l'autre), sans choisir ; « Choisir celle-ci » reste possible
document.addEventListener("click", ev => {
  const l = ev.target && ev.target.closest && ev.target.closest("#vue-sortie .ct-loupe");
  if (!l) return;
  ev.preventDefault(); ev.stopPropagation();
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape, c = l.closest(".ct");
  if (!S || !s || !c || S.choisi !== null) return;
  const tuiles = [...c.children].filter(b => b.matches(CT_SEL_TUILES) && b.querySelector("img"));
  const nomme = c.classList.contains("sf-choix");   // des photos avec leur nom (« Qui suis-je ? », « Lequel… ? ») : la légende est le nom
  const liste = tuiles.map((b, k) => ({ src: ctSrc(b), legende: nomme ? echapper(ctNom(s.options[k])) : `Photo ${k + 1} sur ${tuiles.length}` }));
  agrandirPhotos(liste, Number(l.dataset.ct), { texte: c.dataset.ctTexte || "Choisir celle-ci", faire: k => { if (sortie === S && S.etape === s && S.choisi === null) repondreSortie(k); } });
}, true);
(function () {
  const ancienne = window.dessinerSortie;
  if (typeof ancienne !== "function") return;
  window.dessinerSortie = function (...a) {
    const r = ancienne.apply(this, a);
    try { if (CHOIX_UN_TOUCHER) preparerChoixPhotos(document.getElementById("vue-sortie")); } catch (err) { /* l'écran reste celui d'avant */ }
    return r;
  };
})();
