// 34_regles.js — La page « Les règles du jeu » (étape CL4, 25/11/2026 ; textes validés par Aubin). Chargé par jeu.html avant 13_demarrage.js.
//   Une seule page, ouverte depuis le Profil, À propos et « Vos lieux ». Tous les chiffres viennent des réglages du code :
//   rien n'est à corriger ici quand un réglage change.
const PART_EN_LETTRES = { 0.25: "un quart", 0.5: "la moitié", 0.75: "les trois quarts" };
// Le lien d'une ligne vers la page (un seul écouteur, plus bas)
function lienRegles() { return `<button type="button" class="lien-regles" data-regles>Les règles du jeu <span aria-hidden="true">›</span></button>`; }
function especesParExpedition() {
  const n = toutesExpeditions().map(x => x.liste.length).filter(Boolean);
  return [Math.min(...n), Math.max(...n)];
}
function partiesRegles() {
  const trait = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const part = p => PART_EN_LETTRES[p] || `${Math.round(p * 100)} %`;
  const cles = n => clesTexte(n).replace(" ", "\u00a0");   // « 1 clé » ne se coupe pas en fin de ligne
  const plus = n => `<b>+${n}</b>`;
  // R424 (Rang A, 13/12) : Observateur à 15 empreintes, Pisteur au tiers du territoire, Naturaliste aux deux tiers (17 : seuilsRangs)
  const rg = i => `${RANGS_TERRITOIRE[i].nom}${i === 1 ? ` (${RANGS_EMPREINTES[1]} empreintes)` : i === 2 ? " (un tiers du territoire)" : i === 3 ? " (deux tiers)" : ""}`;
  const [mini, maxi] = especesParExpedition(), seuils = RANGS_NATURALISTE.map((r, i) => seuilRang(i)).slice(1), tout = seuils.pop();
  const premier = PREMIER_VOYAGE === 1 ? "au premier lieu terminé" : `après ${PREMIER_VOYAGE} lieux terminés`;
  return [
    ["boussole", trait('<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8 L13.2 13.2 L8.8 15.2 L10.8 10.8 Z"/>'), "Les sorties", [
      // R421 (5A, 13/12) : « sortie » partout ; plus d'enquête présentée comme une étape ; le retour au lieu après chaque sortie
      `Une sortie réunit ${mini === maxi ? mini : `${mini} à ${maxi}`} espèces d'un vrai lieu. Elle se joue d'un seul tenant, en quelques minutes.`,   // R402 : la sortie d'apprentissage (45)
      "Une espèce nouvelle vous est d'abord présentée, avec l'indice à retenir. Vous la reconnaissez ensuite : sa photo, sa silhouette, sa trace, son cri ou un repère.",
      "Une espèce manquée revient un peu plus loin. Rien n'est perdu : la sortie se termine quand toutes les espèces ont été reconnues. Une espèce déjà dans votre carnet n'est pas présentée de nouveau : la question vient directement, et porte parfois sur sa vie.",
      "Après chaque sortie, vous revenez à la page du lieu : vous choisissez de repartir ou non. Les sorties ouvertes d'un lieu se font dans l'ordre que vous voulez.",
      `Quand toutes les sorties d'un lieu sont faites, la finale du lieu s'ouvre : les liens entre ses espèces. Puis le défi du lieu : ${DEFI_LIEU_QUESTIONS} questions d'affilée, sans aide. Il est facultatif.`]],
    ["carnet", trait('<path d="M5 4.5 h10.5 a2 2 0 0 1 2 2 V19.5 H7 a2 2 0 0 1 -2 -2 Z M5 17.5 a2 2 0 0 1 2 -2 h10.5 M9 8.5 h5"/>'), "Le carnet", [
      "Chaque espèce rencontrée sur le terrain a sa page dans votre carnet, à feuilleter quand vous voulez. Le carnet ne demande rien.",
      typeof ENQUETES_AU_CARNET !== "undefined" && !ENQUETES_AU_CARNET ? "Les « ? » de ses pages se remplissent en route : une bonne réponse dans une sortie, à la finale d'un lieu ou avec vos animaux du jour écrit la case qu'elle concerne." :
      "Tout en bas, « Pour aller plus loin » propose des enquêtes sur vos espèces, pour comprendre comment elles vivent. Elles ne sont jamais nécessaires. Une espèce vous devient familière quand vous avez compris tout ce que les enquêtes apprennent sur elle."]],
    ["pas", PAS_SVG, "Les empreintes", [
      // R409 (62.02, choix d'Aubin du 09/12 : 1A, 2B) : le barème ; le neuf rapporte, rejouer rapporte un peu
      `Sur le terrain : ${plus(GAIN_ESPECE)} par espèce rencontrée en sortie, ${plus(GAIN_FIN_EXPEDITION)} à la fin de la sortie, ${plus(EMPREINTES_FINALE)} pour la finale du lieu, ${plus(GAIN_DEFI_LIEU)} la première fois que vous finissez le défi du lieu, ${plus(GAIN_TOUT_MEMOIRE)} la première fois qu'une sortie est refaite « Tout de mémoire ».`,
      `Dans votre carnet : ${plus(GAIN_CASE_ENQUETE)} par chose écrite pour la première fois sur une page, sur le terrain comme ${typeof ENQUETES_AU_CARNET !== "undefined" && !ENQUETES_AU_CARNET ? "avec vos animaux du jour" : "dans une enquête"}. Un rappel ne rapporte rien.`,   // R424 (2A)
      `Rejouer une partie déjà faite, jusqu'au bout : ${plus(GAIN_REJOUEE)}, une fois par jour pour une même partie. Ce n'est jamais nécessaire.`,
      `${plus(POINTS_DEFI)} par défi du moment réussi et ${plus(GAIN_ESPECE_DU_JOUR)} pour l'espèce du jour, à récupérer d'un toucher sur l'Accueil. Les empreintes ne baissent jamais.`]],
    ["medaille", medailleSvg(2), "La médaille du lieu", [
      `Les empreintes gagnées dans un lieu remplissent sa médaille. Bronze : ${part(PART_BRONZE)}. Argent : ${part(PART_ARGENT)}, et le lieu suivant s'ouvre. Celles des enquêtes comptent pour le rang du territoire et pour les clés.`,
      "Or : toutes les sorties et la finale sont terminées."]],
    ["cle", PICTO_CLE, "Les clés", [
      `Une clé toutes les ${EMPREINTES_PAR_CLE} empreintes, gagnées dans tous les territoires. ${cles(PRIX_LIEU)} ouvre un lieu en avance, ${cles(PRIX_TERRITOIRE)} un territoire.`,
      "Le compteur vert en haut les compte ; l'avancée vers la prochaine est dans le Profil. Quand tout est ouvert, le compteur disparaît."]],
    ["territoire", trait('<path d="M3.5 6.5 L9 4 L15 6.5 L20.5 4 V17.5 L15 20 L9 17.5 L3.5 20 Z M9 4 V17.5 M15 6.5 V20"/>'), "Les territoires", [
      `Le deuxième s'ouvre ${premier}, puis un nouveau tous les ${LIEUX_PAR_TERRITOIRE} lieux : toujours le plus différent des vôtres.`,
      `Ou tout de suite, celui que vous voulez, avec ${cles(PRIX_TERRITOIRE)}.`]],
    ["rang", picto("naturaliste"), "Les rangs", [
      `Dans chaque territoire : ${RANGS_EMPREINTES.map((s, i) => rg(i)).join(", ")}, puis ${RANGS_TERRITOIRE[RANGS_EMPREINTES.length].nom}, une fois le tour du site remarquable fait.`,
      `Le rang du carnet suit vos espèces : ${seuils.join(", ")}, puis toutes (${tout}).`,
      "Une médaille, un rang ou une espèce du carnet ne se perd jamais."]],
  ];
}
function afficherRegles() {
  const vue = document.getElementById("vue-regles");
  if (!vue) return;
  vue.innerHTML = `<article class="regles">
    <div class="rg-tete"><button type="button" class="at-retour" id="regles-retour" aria-label="Retour">←</button><h1>Les règles du jeu</h1></div>
    <div class="rg-liste">${partiesRegles().map(([cle, dessin, titre, phrases]) => `<section class="rg-partie"><span class="ej-picto ej-${cle}">${dessin}</span><div><h2>${titre}</h2>${phrases.map(p => `<p>${p}</p>`).join("")}</div></section>`).join("")}</div>
  </article>`;
  document.getElementById("regles-retour").onclick = () => { if (!revenirPagePrecedente()) montrer("progression"); };
}
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-regles]");
  if (b) { ev.preventDefault(); montrer("regles"); }
});
