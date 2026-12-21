// ==================================================================
// 79. LE HAUT DE L'ÉCRAN : DEUX PETITS BLOCS (étape R516, 21/12/2026 ; retours du 21/12, choix d'Aubin de 13 h 24 et 13 h 26)
//   Critère : « tout tient sur une ligne, les deux blocs vont ensemble, et chaque nombre se comprend. »
//   Avant : « 36 rencontrés · 2 connus » (56) plus la pastille des empreintes (77) dépassaient la largeur du téléphone.
//   • Deux blocs de même forme et de même hauteur, sans aucun mot : une tête de chouette + un nombre (ouvre le Carnet),
//     la patte + un nombre (ouvre la carte, comme avant ; c'est la pastille de 77, inchangée).
//   • La chouette compte les animaux rencontrés tant qu'il en reste à rencontrer. Tous rencontrés (le total vient des données :
//     ESPECES.length) : le bloc passe en vert, avec un signe coché, et compte ceux que le joueur sait reconnaître (les connus).
//     Ce jour-là, un message, une seule fois (suivi.annonceTousRencontres).
//   • « Connus » se lit dans le Carnet, en toutes lettres : « 36 animaux rencontrés, dont 2 que vous savez reconnaître ».
//     Le Profil ne change pas.
//   • Pendant une partie (sortie, finale, défi du lieu, « De mémoire », halte du site : tout ce qui se joue dans l'écran de la
//     sortie) : les deux blocs sont cachés (style.css, html.bh). Les gains se lisent à la fin, comme avant.
//   Retour en arrière : BLOCS_DU_HAUT = false (reglerBlocsDuHaut(false)) : la ligne « N rencontrés · K connus » revient.
//   Rien n'est supprimé : ce fichier, lu en dernier, enveloppe les fonctions du programme.
// ==================================================================
let BLOCS_DU_HAUT = true;
function reglerBlocsDuHaut(oui) {
  BLOCS_DU_HAUT = !!oui;
  document.documentElement.classList.toggle("bh", BLOCS_DU_HAUT);
}
reglerBlocsDuHaut(BLOCS_DU_HAUT);
function envelopper79(nom, f) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { return BLOCS_DU_HAUT ? f.call(this, ancienne, ...a) : ancienne.apply(this, a); };
}

// Les dessins, pleins, en currentColor (la chouette montrée à Aubin le 21/12)
const CHOUETTE_BH = `<svg class="bh-picto" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M3.5 2.5Q12 6.5 20.5 2.5V13.5a8.5 8.5 0 0 1-17 0ZM8.2 8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6ZM15.8 8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6ZM10.7 15h2.6L12 18Z"/><circle cx="8.2" cy="11.3" r="1.4"/><circle cx="15.8" cy="11.3" r="1.4"/></svg>`;
const COCHE_BH = `<svg class="bh-coche" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M9.6 18.4 3.9 12.7l2.3-2.3 3.4 3.4 8.2-8.2 2.3 2.3Z"/></svg>`;

// ---- Ce que compte la chouette ----
function bhTotal() { return typeof ESPECES !== "undefined" ? ESPECES.length : 0; }
function bhToutRencontre() { const t = bhTotal(); return t > 0 && nbRencontres() >= t; }
function bhAnimaux(n) { return `${nombre(n)} ${n > 1 ? "animaux" : "animal"}`; }
function bhTexteRencontres(n) { return `${bhAnimaux(n)} rencontré${n > 1 ? "s" : ""}`; }
function bhTexteConnus(k) { return `${bhAnimaux(k)} que vous savez reconnaître`; }
function htmlBlocChouette() {
  const vert = bhToutRencontre(), n = vert ? nbConnusSuivi() : nbRencontres();
  const dit = vert ? `Tous les animaux rencontrés. ${bhTexteConnus(n)}` : bhTexteRencontres(n);
  return `<button class="stat pastille-carnet bh-bloc bh-chouette${vert ? " bh-vert" : ""}" type="button" id="bh-chouette" title="Votre carnet" aria-label="${dit}. Ouvrir le Carnet">`
    + `${CHOUETTE_BH}${vert ? COCHE_BH : ""}<b>${nombre(n)}</b></button>`;
}
// La barre : la chouette à la place de « N rencontrés · K connus » ; la patte (77) reste, avec la même forme
envelopper79("afficherStats", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const stats = document.getElementById("stats");
  if (!stats) return r;
  const vieux = stats.querySelector(".pastille-carnet");
  if (vieux) vieux.outerHTML = htmlBlocChouette(); else stats.insertAdjacentHTML("afterbegin", htmlBlocChouette());
  const patte = stats.querySelector("#et-pastille");
  if (patte) patte.classList.add("bh-bloc");
  annoncerTousRencontres();
  return r;
});

// ---- Le jour où tout est rencontré : un message, une seule fois (jamais pendant une partie, ni avec « tout débloquer ») ----
const PHRASE_TOUS_RENCONTRES = "Vous avez rencontré tous les animaux. Ce nombre compte maintenant ceux que vous savez reconnaître.";
function annoncerTousRencontres() {
  if (typeof suivi === "undefined" || !suivi || suivi.annonceTousRencontres || !bhToutRencontre()) return false;
  if (typeof toutDebloque === "function" && toutDebloque()) return false;
  if (document.querySelector("#vue-sortie:not(.cache)") || document.body.classList.contains("finale-tisse")) return false;
  suivi.annonceTousRencontres = typeof aujourdhui === "function" ? aujourdhui() : true;
  sauvegarder();
  feter({ etiquette: "Votre carnet", titre: "Tous les animaux rencontrés", son: "badge", garder: true, detail: PHRASE_TOUS_RENCONTRES,
          visuel: `<div class="fete-visuel rang bh-fete">${CHOUETTE_BH}</div>` });
  return true;
}

// ---- Le Carnet : les deux nombres en toutes lettres ----
function phraseCarnetBh() {
  const n = nbRencontres(), k = nbConnusSuivi();
  return `<b>${nombre(n)}</b> ${n > 1 ? "animaux" : "animal"} rencontré${n > 1 ? "s" : ""}${k ? `, dont <b>${nombre(k)}</b> que vous savez reconnaître` : ""}`;
}
envelopper79("dessinerCarnet", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const p = document.querySelector("#vue-carnet .cn5-compte-tout");
  if (p) p.innerHTML = phraseCarnetBh();
  return r;
});

// ---- Les règles du jeu : la chouette et le Carnet à la place des « deux nombres » ----
envelopper79("partiesRegles", function (ancienne, ...a) {
  const l = ancienne.apply(this, a);
  if (!Array.isArray(l)) return l;
  for (const p of l) {
    if (p[0] !== "carnet" || !Array.isArray(p[3])) continue;
    p[3] = p[3].map(x => x
      .replace("Le premier nombre en haut de l'écran les compte.", "La chouette, en haut de l'écran, les compte.")
      .replace("un animal devient connu : c'est le second nombre. Il le reste.", "un animal devient connu : vous savez le reconnaître, et il le reste. Leur nombre se lit dans le Carnet."));
  }
  return l;
});
