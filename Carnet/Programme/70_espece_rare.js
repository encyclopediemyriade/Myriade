// ==================================================================
// Étape R485 (19/12/2026, retours du 18/12 au soir, session 4, Notion 70.13, note 17, choix d'Aubin « 5A · 6A » du 19/12, 11 h 03) :
//   « L'espèce rare du lieu » remplace « trésor », et la piste qui s'ouvre s'annonce par un écran à part.
//   Critère : « Quand une piste s'ouvre, on le voit tout de suite, et on la retrouve sans chercher sur la page du lieu. »
//   • Les mots (32, 51, 12, 11 ; motRare dans 32) : « L'espèce rare du lieu », « Sur la piste de l'espèce rare », « Espèce rare
//     trouvée », « Mes espèces rares », « Découvrir l'espèce rare ». Les clés de la sauvegarde ne changent pas (suivi.tresors).
//   • 5A · l'écran à part : à la fin de la sortie qui termine le lieu (la piste s'ouvre), le bouton « Retour au lieu » (ou la
//     flèche ←, ou la touche retour) passe d'abord par un écran plein : la silhouette de l'animal, « Une espèce rare se cache
//     ici », sa famille, ce que la piste montre, « Suivre la piste ▶ » et « Plus tard ». Une seule fois par lieu
//     (suivi.finLieuRarete, la même marque que l'ancienne fête de fin de lieu, qui ne se montrait plus depuis R426).
//     « Plus tard » mène à la page du lieu ; « Suivre la piste » aussi, puis ouvre la piste par-dessus.
//   • 6A · la page du lieu : l'encadré de la piste ouverte juste sous le bouton principal (avant : plus bas, sous la phrase du
//     lieu) ; l'espèce rare trouvée reste à sa place, plus bas.
//   ESPECE_RARE_LIEU = false (32) : les mots d'avant, pas d'écran à part, l'encadré à son ancienne place.
// ==================================================================

// ---- 5A · Quelle sortie annonce la piste ----
// Une sortie du terrain (pas un essai, pas « De mémoire », le défi, le site…) dont le lieu est fini, avec une espèce rare pas
//   encore trouvée et pas encore annoncée. Une ancienne sauvegarde dont le lieu était déjà fini l'apprend à sa prochaine sortie là.
function rareAAnnoncer(S) {
  if (!ESPECE_RARE_LIEU || !RARETE_R288 || !S || !S.fin || S.essai || !S.x || !S.x.chapitre || !suivi) return null;
  if (S.genre && S.genre !== "sortie") return null;
  if (typeof toutDebloque === "function" && toutDebloque()) return null;
  const t = S.x.territoire, c = chapitreParNom(t, S.x.chapitre);
  if (!c || !estLieu(c) || !chapitreFini(t, c)) return null;
  const T = tresorDuLieu(t, c.nom), e = especeDuTresor(T);
  if (!T || !e || tresorTrouve(T)) return null;
  if (suivi.finLieuRarete && suivi.finLieuRarete[t + "|" + c.nom]) return null;
  return { T, e, c, t };
}
function noterRareAnnoncee(A) {
  suivi.finLieuRarete = suivi.finLieuRarete || {};
  suivi.finLieuRarete[A.t + "|" + A.c.nom] = Date.now();
  sauvegarder();
}
function htmlAnnonceRare(A) {
  const fam = typeof classeDe === "function" && classeDe(A.e) ? minuscule(classeDe(A.e).nom) : "";
  return `<div class="er-fond"><img class="er-photo" src="${srcEcran(A.c.photo)}" alt="" onerror="if (this.src.includes('/moy/')) this.src='${A.c.photo}'; else this.remove();"><div class="er-voile" aria-hidden="true"></div></div>
    <div class="er-corps">
      <small class="er-kick">L'espèce rare du lieu · ${echapper(A.c.nom)}</small>
      <div class="er-sil" aria-hidden="true"><img src="${fichierSilhouette(A.e)}" alt="" onerror="this.remove()"><span class="er-q">?</span></div>
      <h1 class="er-titre">Une espèce rare se cache ici.</h1>
      <p class="er-texte">${fam ? `Parmi les ${echapper(fam)}. ` : ""}Toutes les sorties du lieu sont faites : sa piste s'est ouverte.</p>
    </div>
    <div class="er-pied">
      <button type="button" class="er-go" id="er-suivre">Suivre la piste <span aria-hidden="true">▶</span></button>
      <button type="button" class="er-tard" id="er-plus-tard">Plus tard</button>
    </div>`;
}
const SEL_RETOUR_RARE = "#er-annonce.on #er-plus-tard";
let annonceRare = null;   // { A, apres } pendant que l'écran est ouvert
function ouvrirAnnonceRare(A, apres) {
  let z = document.getElementById("er-annonce");
  if (!z) { z = document.createElement("div"); z.id = "er-annonce"; z.setAttribute("role", "dialog"); z.setAttribute("aria-modal", "true"); document.body.appendChild(z); }
  z.setAttribute("aria-label", "Une espèce rare se cache ici");
  annonceRare = { A, apres };
  // La touche retour du téléphone (14, chargé après ce fichier) : sur l'annonce, c'est « Plus tard »
  if (typeof RETOURS_ECRAN !== "undefined" && !RETOURS_ECRAN.includes(SEL_RETOUR_RARE)) RETOURS_ECRAN.unshift(SEL_RETOUR_RARE);
  noterRareAnnoncee(A);   // vue une fois : « Plus tard » la laisse sur la page du lieu, jamais un second écran
  z.innerHTML = htmlAnnonceRare(A);
  z.classList.add("on"); document.documentElement.classList.add("er-ouverte");
  if (typeof jouerSon === "function") { try { jouerSon("badge"); } catch (err) { /* rien */ } }
  const suivre = z.querySelector("#er-suivre");
  suivre.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; fermerAnnonceRare(true); };
  z.querySelector("#er-plus-tard").onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; fermerAnnonceRare(false); };
  suivre.focus({ preventScroll: true });
  document.removeEventListener("keydown", clavierAnnonceRare); document.addEventListener("keydown", clavierAnnonceRare);
}
function fermerAnnonceRare(suivre) {
  const z = document.getElementById("er-annonce"), a = annonceRare;
  if (z) { z.classList.remove("on"); z.innerHTML = ""; }
  document.documentElement.classList.remove("er-ouverte");
  document.removeEventListener("keydown", clavierAnnonceRare);
  annonceRare = null;
  if (!a) return;
  if (typeof a.apres === "function") a.apres();   // la page du lieu (quitterSortie)
  if (suivre) ouvrirPisteTresor(a.A.T);
}
function clavierAnnonceRare(ev) {
  if (!annonceRare) return;
  if (ev.key === "Escape") { ev.preventDefault(); fermerAnnonceRare(false); }
}
function annonceRareOuverte() { return !!annonceRare; }

// L'écran de fin : « Retour au lieu », la flèche ← (et la touche retour, qui la touche) passent d'abord par l'annonce
{
  const ancienne = window.brancherFinSortie;
  window.brancherFinSortie = function (S) {
    ancienne.apply(this, arguments);
    const A = rareAAnnoncer(S);
    if (!A) return;
    for (const id of ["so-lieu", "so-quitter"]) {
      const b = document.getElementById(id); if (!b || !b.onclick) continue;
      const avant = b.onclick;
      b.onclick = ev => {
        if (sortie !== S || !rareAAnnoncer(S)) { avant.call(b, ev); return; }
        if (typeof toucherTropRapproche === "function" && ev && toucherTropRapproche(ev)) return;   // (le toucher compte : un double toucher ne touche pas « Suivre la piste »)
        if (typeof arreterCri === "function") arreterCri();
        ouvrirAnnonceRare(A, () => avant.call(b));   // sans l'événement : il a déjà servi
      };
    }
  };
}
// « Nouvelle famille » (04) attend que l'annonce et la piste soient fermées
{
  const ancienne = window.presenterFamillesEnAttente;
  window.presenterFamillesEnAttente = function () {
    if (ESPECE_RARE_LIEU && (annonceRare || document.documentElement.classList.contains("piste-ouverte"))) { setTimeout(presenterFamillesEnAttente, 600); return; }
    return ancienne.apply(this, arguments);
  };
}

// ---- 6A · La page du lieu : l'encadré de la piste juste sous le bouton principal ----
function encadrePisteLieu(t, c) {
  if (!ESPECE_RARE_LIEU || !RARETE_R288 || !c || !estLieu(c)) return "";
  const T = tresorDuLieu(t, c.nom), e = especeDuTresor(T);
  if (!T || !e || tresorTrouve(T) || !pisteOuverte(T)) return "";
  const fam = typeof classeDe === "function" && classeDe(e) ? minuscule(classeDe(e).nom) : "";
  return `<section class="tresor-lieu er-encadre"><span class="er-mini" aria-hidden="true"><img src="${fichierSilhouette(e)}" alt="" onerror="this.remove()"></span>`
    + `<div class="er-enc-txt"><small class="tl-kick">L'espèce rare du lieu</small><b class="tl-titre">Une espèce rare se cache ici</b>`
    + `<p>${fam ? `Parmi les ${echapper(fam)}. ` : ""}Sa piste est ouverte : ${motsPiste(T, e)}.</p>`
    + `<button type="button" class="tl-go" id="rarete-piste">Suivre la piste <span aria-hidden="true">▶</span></button></div></section>`;
}
