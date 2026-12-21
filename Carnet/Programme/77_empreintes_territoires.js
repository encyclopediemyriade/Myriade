// ==================================================================
// 77. LES EMPREINTES OUVRENT LES TERRITOIRES (étape R509, 20/12/2026 ; Notion 72.12 ; fiche reprise_empreintes_territoires.md)
//   Choix d'Aubin du 20/12 : façon B (19 h 16), puis « Empreintes · série 1 : Q1 A · Q2 A · Q3 A · Q4 A · Q5 A · Q6 A » (19 h 28) ;
//   « reprends bien le sigle empreinte qu'on avait avant, il était simple et efficace » (la patte PAS_SVG, 17_expeditions.js).
//   Critère : « Le joueur comprend en une phrase à quoi servent ses empreintes, voit après chaque partie ce qu'il a gagné et ce qu'il
//   peut s'offrir, et choisit lui-même son prochain territoire. Rien ne le bloque, rien ne le presse. »
//
//   LA RÈGLE
//   • Les empreintes ouvrent les territoires, et seulement eux. Les lieux s'ouvrent toujours par la médaille d'argent du lieu d'avant.
//   • Le barème ne change pas : ce que compte empreintesTotal() (17, 48). On les dépense : solde = gagnées − dépensées (jamais < 0).
//   • Un prix par territoire (PRIX_TERRITOIRES, Q1 A). Le premier, choisi à la bienvenue, est gratuit. Plus rien d'autre n'ouvre un
//     territoire : ni les lieux terminés (verifierOuverture), ni les clés, ni l'ouverture libre de R499 (TERRITOIRES_LIBRES).
//   • Une ancienne partie : à la première ouverture avec cette version, le solde part de 0 (suivi.empreintesDepart = le total déjà
//     gagné ; rien n'est effacé). Ses territoires, lieux et carnet restent.
//   ÉCRANS : la pastille « patte + solde » en haut (Q2 A) ; « +8 empreintes · Vous en avez 64. » en fin de partie, et « Assez pour
//     ouvrir … » quand un territoire fermé devient abordable (Q3 A) ; la patte et le prix sur la carte ; dans l'aperçu, « Ouvrir · 60 »
//     puis une petite confirmation (Q4 A), ou « Encore 23 empreintes » grisé (Q5 A) ; « Comment jouer », les règles et une annonce
//     une seule fois par partie (Q6 A) ; « Prochain territoire » = le moins cher.
//   Sauvegarde : suivi.empreintesDepart, suivi.empreintesDepensees, suivi.territoiresAchetes { territoire: prix }, suivi.annonceEmpreintes.
//   Retour en arrière : EMPREINTES_TERRITOIRES = false (reglerEmpreintesTerritoires(false)) : le jeu redevient celui de R499.
//   Rien n'est supprimé : ce fichier, lu en dernier, enveloppe les fonctions du programme.
// ==================================================================
let EMPREINTES_TERRITOIRES = true;
const PRIX_TERRITOIRES = {
  "Corse": 60, "Méditerranée": 80, "Pyrénées": 100, "Bassin aquitain": 120, "Massif armoricain": 120, "Alpes": 120,
  "Bassin parisien et Val de Loire": 150, "Jura": 150, "Massif central": 180, "Vosges": 180, "Plaines de l'Est et val de Saône": 200,
};
const PRIX_TERRITOIRE_INCONNU = 150;
// La patte (le dessin d'avant, PAS_SVG), dans une classe à elle
const PATTE_ET = `<span class="et-patte" aria-hidden="true">${typeof PAS_SVG !== "undefined" ? PAS_SVG : ""}</span>`;

// Allumé, le nouveau système ; éteint (ou l'ancien suivi des blocs d'avant, window.ANCIEN_SUIVI) : comme avant
function etActif() { return EMPREINTES_TERRITOIRES && (typeof SUIVI_SIMPLE === "undefined" || SUIVI_SIMPLE); }
// L'interrupteur : allumé, l'ouverture libre de R499 est éteinte ; éteint, elle revient
function reglerEmpreintesTerritoires(oui) {
  EMPREINTES_TERRITOIRES = !!oui;
  if (typeof TERRITOIRES_LIBRES !== "undefined") TERRITOIRES_LIBRES = !oui;
}
reglerEmpreintesTerritoires(EMPREINTES_TERRITOIRES);

function envelopper77(nom, f) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { return etActif() ? f.call(this, ancienne, ...a) : ancienne.apply(this, a); };
}

// ---- Le solde ----
function prixTerritoire(t) { return PRIX_TERRITOIRES[t] !== undefined ? PRIX_TERRITOIRES[t] : PRIX_TERRITOIRE_INCONNU; }
// À la première ouverture avec cette version : ce qui était déjà gagné ne compte pas (sans rien effacer)
function preparerSoldeEmpreintes() {
  if (typeof suivi === "undefined" || !suivi) return false;
  if (typeof suivi.empreintesDepart !== "number") {
    suivi.empreintesDepart = typeof empreintesTotal === "function" ? empreintesTotal() : 0;
    suivi.empreintesDepensees = suivi.empreintesDepensees || 0;
    if (typeof sauvegarder === "function") sauvegarder();
  }
  return true;
}
function empreintesGagneesDepuis() {
  if (!preparerSoldeEmpreintes()) return 0;
  return Math.max(0, empreintesTotal() - suivi.empreintesDepart);
}
function soldeEmpreintes() {
  if (!preparerSoldeEmpreintes()) return 0;
  return Math.max(0, empreintesTotal() - suivi.empreintesDepart - (suivi.empreintesDepensees || 0));
}
// Les territoires fermés, du moins cher au plus cher (à prix égal, l'ordre de PRIX_TERRITOIRES)
function territoiresAOuvrir() {
  if (typeof premierChoixEnCours !== "undefined" && premierChoixEnCours) return [];
  if (typeof toutDebloque === "function" && toutDebloque()) return [];
  const ordre = Object.keys(PRIX_TERRITOIRES), rang = t => { const i = ordre.indexOf(t); return i < 0 ? 99 : i; };
  return territoiresFermes().sort((a, b) => (prixTerritoire(a) - prixTerritoire(b)) || (rang(a) - rang(b)));
}
function territoireMoinsCher() { return territoiresAOuvrir()[0] || null; }
function territoiresAbordables(solde) {
  const s = solde === undefined ? soldeEmpreintes() : solde;
  return territoiresAOuvrir().filter(t => prixTerritoire(t) <= s);
}
// « la Corse », « les Alpes », « le Jura », « l'… »
function leTerritoire(t) {
  const d = typeof deTerritoire === "function" ? deTerritoire(t) : "le " + t;
  return d.replace(/^des /, "les ").replace(/^du /, "le ").replace(/^de l'/, "l'").replace(/^de la /, "la ");
}
const motEmpreintes = n => `empreinte${n > 1 ? "s" : ""}`;

// ---- Ouvrir un territoire avec ses empreintes ----
function acheterTerritoire(t) {
  if (!etActif() || !t || !territoiresAOuvrir().includes(t)) return false;
  const prix = prixTerritoire(t), solde = soldeEmpreintes(), premier = lieuxDe(t)[0];
  if (solde < prix || !premier) return false;
  suivi.empreintesDepensees = (suivi.empreintesDepensees || 0) + prix;
  suivi.territoiresAchetes = Object.assign({}, suivi.territoiresAchetes, { [t]: prix });
  territoiresOuvertsListe = territoiresOuverts().concat(t);   // (un territoire ouvert le reste pour toujours)
  changerTerritoire(t);   // (sauvegarde)
  if (typeof feterNouveauTerritoire === "function") feterNouveauTerritoire(t);
  ouvrirLieu(t, premier.nom);
  window.scrollTo(0, 0);
  if (typeof afficherStats === "function") afficherStats();
  return true;
}
function ouvrirCarteEmpreintes() {
  if (typeof ouvrirAtlas === "function") ouvrirAtlas(null); else montrer("carte");
  window.scrollTo(0, 0);
}

// ---- Plus rien d'autre n'ouvre un territoire ----
envelopper77("verifierOuverture", function () {   // les médailles des lieux seulement (R133)
  if (typeof verifierMedaillesLieux === "function") for (const t of territoiresOuverts()) verifierMedaillesLieux(t);
});
envelopper77("avantProchainTerritoire", () => null);   // plus de « encore N lieux à terminer » (les lignes d'avant se taisent)
envelopper77("prochainTerritoire", function (ancienne) {   // le prochain territoire : le moins cher
  return territoiresFermes().length ? (territoireMoinsCher() || undefined) : undefined;
});

// ---- 1. La pastille du haut (Q2 A) ----
function htmlPastilleEmpreintes() {
  if (typeof premierChoixEnCours !== "undefined" && premierChoixEnCours) return "";
  const n = soldeEmpreintes();
  return `<button class="stat et-pastille" type="button" id="et-pastille" aria-label="Vos empreintes : ${n}. Elles ouvrent de nouveaux territoires. Ouvrir la carte">`
    + `${PATTE_ET}<b>${nombre(n)}</b></button>`;
}
envelopper77("afficherStats", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const stats = document.getElementById("stats");
  if (!stats || stats.querySelector("#et-pastille")) return r;
  stats.insertAdjacentHTML("beforeend", htmlPastilleEmpreintes());
  const b = stats.querySelector("#et-pastille");
  if (b) b.addEventListener("click", ev => { ev.stopPropagation(); ouvrirCarteEmpreintes(); });
  return r;
});

// ---- 2. La fin de partie (Q3 A) ----
// « +8 empreintes · Vous en avez 64. » ; puis, seulement si un territoire fermé est maintenant abordable, « Assez pour ouvrir … »
function htmlGainEmpreintes(gain) {
  if (!(gain > 0)) return "";
  const solde = soldeEmpreintes(), ab = territoiresAbordables(solde);
  let assez = "";
  if (ab.length) {
    // un seul : « la Corse (60) » ; plusieurs : « la Corse ou la Méditerranée » (les deux moins chers)
    const noms = ab.length > 1 ? ab.slice(0, 2).map(leTerritoire).join(" ou ") : `${leTerritoire(ab[0])} (${prixTerritoire(ab[0])})`;
    assez = `<p class="et-assez">Assez pour ouvrir ${echapper(noms)} · <button type="button" class="et-voir-carte">Voir la carte</button></p>`;
  }
  setTimeout(annoncerEmpreintes, 0);
  return `<div class="et-gain" data-et-gain="${gain}"><p>${PATTE_ET}<span><b class="et-plus">+${gain} ${motEmpreintes(gain)}</b> · Vous en avez <b>${nombre(solde)}</b>.</span></p>${assez}</div>`;
}
// Un toucher sur « Voir la carte », où que soit la ligne
document.addEventListener("click", ev => {
  const b = ev.target && ev.target.closest && ev.target.closest(".et-voir-carte");
  if (!b || !etActif()) return;
  ev.preventDefault();
  // on quitte l'écran de fin comme son bouton de retour le ferait, puis la carte
  if (typeof sortie !== "undefined" && sortie && sortie.fin && typeof quitterSortie === "function") { try { quitterSortie(); } catch (err) { /* rien */ } }
  if (typeof finale !== "undefined" && finale) { try { finale = null; } catch (err) { /* rien */ } }
  ouvrirCarteEmpreintes();
});
function gainDesLignes(g) {
  if (!g) return 0;
  return (g.gains || []).reduce((s, z) => s + (z.n || 0), 0) + (g.rejouee === 1 && typeof GAIN_REJOUEE !== "undefined" ? GAIN_REJOUEE : 0);
}
// La sortie, le défi du lieu, De mémoire (et les autres parties qui passent par là)
envelopper77("htmlGainsPartie", function (ancienne, g) {
  return (ancienne.call(this, g) || "") + htmlGainEmpreintes(gainDesLignes(g));
});
// La finale : +5 la première fois, +1 rejouée, +1 par chose nouvelle
envelopper77("dessinerPlancheFinale", function (ancienne, zone) {
  const r = ancienne.call(this, zone);
  const F = typeof finale !== "undefined" ? finale : null;
  if (!zone || !F || F.essai || F.revoir || zone.querySelector(".et-gain")) return r;
  const gain = (F.gagne ? EMPREINTES_FINALE : 0) + (F.rejouee === 1 ? GAIN_REJOUEE : 0) + (F.choses || 0);
  const h = htmlGainEmpreintes(gain);
  if (!h) return r;
  const ici = zone.querySelector(".pl-jauge");
  if (ici) ici.insertAdjacentHTML("beforebegin", h); else { const t = zone.querySelector(".pl-tete"); if (t) t.insertAdjacentHTML("beforeend", h); }
  return r;
});
// La halte du site remarquable : les choses nouvelles notées
envelopper77("htmlFinSite", function (ancienne, S) {
  const h = ancienne.call(this, S);
  const e = htmlGainEmpreintes(S && S.chosesGain);
  if (!e || typeof h !== "string") return h;
  return apresDom(h, r => {
    // (les lignes du tour du site restent ; celle des empreintes, déjà retirée par 56, est remplacée par la nôtre)
    r.querySelectorAll(".pg-lignes li.pg-total").forEach(li => { if (/empreinte/.test(li.textContent)) li.remove(); });
    const u = r.querySelector(".sh-gains .pg-lignes"), z = r.querySelector(".sh-gains") || r.querySelector(".so-carte");
    if (u) u.insertAdjacentHTML("afterend", e); else if (z) z.insertAdjacentHTML("beforeend", e);
  });
});

// ---- 6. L'annonce, une seule fois par partie, la première fois qu'un territoire devient abordable ----
function annoncerEmpreintes() {
  if (!etActif() || typeof suivi === "undefined" || !suivi || suivi.annonceEmpreintes) return false;
  const solde = soldeEmpreintes(), ab = territoiresAbordables(solde);
  if (!ab.length) return false;
  suivi.annonceEmpreintes = typeof aujourdhui === "function" ? aujourdhui() : true;
  sauvegarder();
  const t = ab[0];
  feter({ etAnnonce: true, garder: true, taille: "grande", photo: typeof photoFeteTerritoire === "function" ? photoFeteTerritoire(t) : "",
          etiquette: "Vos empreintes", titre: "Un nouveau territoire ?", son: "badge",
          detail: `Vous avez ${nombre(solde)} empreintes : assez pour ouvrir ${echapper(leTerritoire(t))}. Choisissez-le sur la carte.`,
          visuel: `<div class="fete-visuel rang et-fete-patte">${typeof PAS_SVG !== "undefined" ? PAS_SVG : ""}</div>`,
          bouton: "Voir la carte", action: () => ouvrirCarteEmpreintes() });
  return true;
}
// Le lien « Plus tard » sous le bouton de l'annonce ; Échap = plus tard
envelopper77("suiteFetes", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const f = typeof feteCourante !== "undefined" ? feteCourante : null, carte = document.getElementById("carte-fete");
  if (f && f.etAnnonce && carte && !carte.querySelector(".et-plus-tard")) {
    const c = carte.querySelector(".continuer");
    if (c) c.insertAdjacentHTML("afterend", `<button type="button" class="et-plus-tard">Plus tard</button>`);
  }
  return r;
});
function plusTardAnnonce() { if (typeof feteCourante !== "undefined" && feteCourante && feteCourante.etAnnonce) feteCourante.action = null; fermerFete(); }
document.addEventListener("click", ev => {
  if (ev.target && ev.target.closest && ev.target.closest("#carte-fete .et-plus-tard")) { ev.preventDefault(); ev.stopPropagation(); plusTardAnnonce(); }
}, true);
document.addEventListener("keydown", ev => {
  if (ev.key !== "Escape" || typeof feteCourante === "undefined" || !feteCourante || !feteCourante.etAnnonce || typeof feteOuverte === "undefined" || !feteOuverte) return;
  ev.preventDefault(); ev.stopImmediatePropagation(); plusTardAnnonce();
}, true);

// ---- 3. La carte de France : la patte et le prix de chaque territoire fermé ; « Ouvrir un territoire » ----
const NOTE_OUVRIR_TERRITOIRE = "Dépensez vos empreintes pour ouvrir le territoire de votre choix.";
function htmlPrixCase(t) { return `<small class="et-prix">${PATTE_ET}${prixTerritoire(t)}</small>`; }
function texteEncore(t, solde) {
  const m = prixTerritoire(t) - solde;
  return m > 0 ? `encore ${nombre(m)} ${motEmpreintes(m)}` : "à votre portée";
}
envelopper77("dessinerAtlasFrance", function (ancienne, zone, ...a) {
  const r = ancienne.call(this, zone, ...a);
  if (!zone || (typeof premierChoixEnCours !== "undefined" && premierChoixEnCours)) return r;
  const solde = soldeEmpreintes();
  zone.querySelectorAll(".at-case[data-t]").forEach(b => {
    if (b.querySelector(".et-prix")) return;
    const t = b.dataset.t;
    b.insertAdjacentHTML("beforeend", htmlPrixCase(t));
    b.setAttribute("aria-label", `${t} : ${prixTerritoire(t)} empreintes pour l'ouvrir`);
  });
  const sv = zone.querySelector(".at-suivant[data-t]");
  if (sv) {
    const t = sv.dataset.t, s = sv.querySelector(".at-suivant-corps > small:last-child");
    if (s) s.innerHTML = `${PATTE_ET}${prixTerritoire(t)} · ${texteEncore(t, solde)}`;
    sv.querySelectorAll(".at-suivant-corps > small:last-child").forEach(x => x.classList.add("et-suivant-prix"));
  }
  // Le titre : « Ouvrir un territoire », et sa ligne, au-dessus du prochain territoire
  let h = [...zone.querySelectorAll("h2.at-titre")].find(x => /^(Plus tard|Les autres territoires)/.test(x.textContent.trim()));
  if (h || sv) {
    if (!h) { h = document.createElement("h2"); h.className = "at-titre"; }
    h.textContent = "Ouvrir un territoire";
    h.classList.add("et-titre");
    zone.querySelectorAll(".tlib-ligne").forEach(p => p.remove());
    if (sv) sv.before(h); else if (!h.isConnected) zone.appendChild(h);
    if (!zone.querySelector(".et-ligne")) h.insertAdjacentHTML("afterend", `<p class="et-ligne">${NOTE_OUVRIR_TERRITOIRE}</p>`);
  }
  return r;
});

// ---- 4 et 5. L'aperçu d'un territoire fermé : « Ouvrir · 60 » puis la confirmation, ou « Encore 23 empreintes » grisé ----
function htmlBlocOuvrirEmpreintes(t, confirmer) {
  const prix = prixTerritoire(t), solde = soldeEmpreintes(), premier = lieuxDe(t)[0];
  const couleur = (TERRITOIRES[t] || {}).couleur || "#1F3A2E";
  if (!premier) return "";
  if (confirmer && solde >= prix) {
    return `<section class="at-pour-y-aller et-bloc et-confirmer" style="--couleur-t:${couleur}" role="group" aria-label="Confirmer">
        <p class="et-question"><b>Ouvrir ${echapper(leTerritoire(t))} pour ${nombre(prix)} empreintes ?</b> Il vous en restera ${nombre(solde - prix)}.</p>
        <div class="et-boutons"><button type="button" class="et-oui" data-et-t="${echapper(t)}">Ouvrir</button>
          <button type="button" class="et-non">Pas maintenant</button></div></section>`;
  }
  const assez = solde >= prix;
  return `<section class="at-pour-y-aller et-bloc" style="--couleur-t:${couleur}">
      <p>${PATTE_ET}<b>${nombre(prix)}</b> empreintes pour l'ouvrir · vous en avez ${nombre(solde)}. On y entre par son premier lieu, <b>${echapper(premier.nom)}</b>.</p>
      ${assez ? `<button type="button" class="et-ouvrir" data-et-t="${echapper(t)}">Ouvrir · ${PATTE_ET}${nombre(prix)}</button>`
        : `<button type="button" class="et-ouvrir et-manque" disabled aria-disabled="true">Encore ${nombre(prix - solde)} ${motEmpreintes(prix - solde)}</button>`}</section>`;
}
function brancherBlocEmpreintes(zone, t) {
  const bloc = zone.querySelector("section.et-bloc");
  if (!bloc) return;
  const remplacer = confirmer => {
    bloc.outerHTML = htmlBlocOuvrirEmpreintes(t, confirmer);
    brancherBlocEmpreintes(zone, t);
    const f = zone.querySelector(confirmer ? ".et-oui" : ".et-ouvrir:not(.et-manque)");
    if (f) f.focus({ preventScroll: true });
  };
  const trop = ev => typeof toucherTropRapproche === "function" && toucherTropRapproche(ev);
  const o = bloc.querySelector(".et-ouvrir:not(.et-manque)");
  if (o) o.onclick = ev => { if (!trop(ev)) remplacer(true); };
  const oui = bloc.querySelector(".et-oui");
  if (oui) oui.onclick = ev => { if (!trop(ev)) acheterTerritoire(oui.dataset.etT); };
  const non = bloc.querySelector(".et-non");
  if (non) non.onclick = ev => { if (!trop(ev)) remplacer(false); };
}
envelopper77("dessinerAtlasTerritoire", function (ancienne, zone, t, ...a) {
  const r = ancienne.call(this, zone, t, ...a);
  if (!zone) return r;
  zone.querySelectorAll(".at-tete .at-emp").forEach(n => n.remove());   // plus d'empreintes par territoire : un seul solde
  if ((typeof premierChoixEnCours !== "undefined" && premierChoixEnCours) || !territoireEnApercu(t)) return r;
  const h = htmlBlocOuvrirEmpreintes(t, false);
  if (!h) return r;
  const vieux = zone.querySelector("section.at-pour-y-aller");
  if (vieux) vieux.outerHTML = h; else zone.insertAdjacentHTML("beforeend", h);
  brancherBlocEmpreintes(zone, t);
  return r;
});

// ---- 7. « Prochain territoire » : le moins cher, son prix, « encore N empreintes » ou « à votre portée » ----
envelopper77("ligneProchainTerritoire", function (ancienne, cl) {
  const t = territoireMoinsCher();
  if (!t || (typeof premiereExpeditionFinie === "function" && !premiereExpeditionFinie())) return "";
  const c2 = TERRITOIRES[t] ? TERRITOIRES[t].couleur : "";
  return `<div class="prochain-terr et-prochain${cl ? " " + cl : ""}"><span class="rec-pastille"${c2 ? ` style="background:${c2}"` : ""}></span>`
    + `<span>Prochain territoire : <b>${echapper(t)}</b> · ${PATTE_ET}${prixTerritoire(t)} · ${texteEncore(t, soldeEmpreintes())}</span></div>`;
});

// ---- 6. Les règles du jeu : une phrase sur les empreintes ; plus de lieux terminés qui ouvrent les territoires ----
const PHRASE_EMPREINTES = "Chaque partie vous rapporte des empreintes. Dépensez-les pour ouvrir de nouveaux territoires, dans l'ordre que vous voulez.";
envelopper77("partiesRegles", function (ancienne, ...a) {
  const l = ancienne.apply(this, a);
  if (!Array.isArray(l)) return l;
  const prix = Object.values(PRIX_TERRITOIRES);
  for (const p of l) {
    if (p[0] === "territoire") {
      p[1] = `<svg viewBox="0 0 24 24" aria-hidden="true" class="et-regle-patte">${(typeof PAS_SVG !== "undefined" ? PAS_SVG : "").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`;
      p[2] = "Les empreintes et les territoires";
      p[3] = [PHRASE_EMPREINTES,
        `Une sortie vous en rapporte une par animal et deux à la fin ; la finale du lieu cinq, le défi du lieu trois. Chaque territoire a son prix, de ${Math.min(...prix)} à ${Math.max(...prix)} empreintes ; le premier est offert, et un territoire ouvert le reste.`];
    }
    if (p[0] === "badge") p[3] = p[3].map(x => x.replace(/^Rien ne se dépense et rien ne se perd : un animal, une médaille ou un badge vous restent\./, "Un animal, une médaille ou un badge vous restent."));
  }
  return l;
});
