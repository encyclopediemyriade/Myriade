// ==================================================================
// 56. CE QU'ON SUIT À L'ÉCRAN (étape R431, 14/12/2026 ; chantier C, lot 3, choix 5A « Long terme »)
//   Demande d'Aubin : « deux nombres (rencontrés, connus) et la médaille du lieu. Plus de clés ni de rangs, une dizaine de badges. »
//   Choix d'Aubin du 14/12 (quatre questions, les quatre préférences de Claude) :
//     • Ouverture « A · Chemin seul » : la médaille d'argent d'un lieu ouvre le suivant, les lieux terminés ouvrent les territoires
//       (comme avant) ; plus de clé pour ouvrir en avance. Ce qui est déjà ouvert le reste ; les clés en poche ne se montrent plus.
//     • Médaille « A · Les sorties » : bronze à la 1re sortie finie, argent à la moitié des sorties du lieu (le lieu suivant s'ouvre),
//       or à toutes les sorties + la finale. On lit « 4 sorties sur 7 ».
//     • Accueil « A · Retirer les défis » : les Défis du moment partent ; l'espèce du jour reste (sans empreinte à récupérer).
//     • Badges « Ma liste, gagnés gardés » : 10 badges en vitrine (BADGES_SIMPLES) ; un badge déjà gagné hors de la liste reste
//       visible, plus discret, sous « Gagnés avant ».
//   Critère : « En un coup d'œil, on sait combien d'animaux on a rencontrés, combien on en connaît, et où l'on en est dans le lieu.
//   Rien ne se dépense, rien ne recule. Chaque badge raconte une chose sur la nature, pas sur le jeu. »
//
//   COMMENT : rien n'est supprimé. Ce fichier, lu en dernier, enveloppe les fonctions qui montrent les empreintes, les clés, les
//   rangs et les défis : interrupteur allumé, elles font la nouvelle chose ; éteint, l'ancienne. Les empreintes, les clés et les
//   rangs continuent d'être comptés en coulisse (la sauvegarde ne change pas : un retour en arrière ne perd rien).
//   Retour en arrière : SUIVI_SIMPLE = false. Les anciens blocs de test_carnet.py l'éteignent dès le chargement
//   (window.ANCIEN_SUIVI = true, avant le programme) ; le bloc R431 teste le jeu tel qu'il est.
// ==================================================================
let SUIVI_SIMPLE = !(typeof window !== "undefined" && window.ANCIEN_SUIVI);
// Les dix badges, dans l'ordre de la vitrine (le terrain, puis les animaux, puis le temps)
const BADGES_SIMPLES = ["gardien", "voyageur", "sur-la-piste", "leurs-liens", "toutes-familles", "proteger", "raretes", "venues-ailleurs", "etonnant", "quatre-saisons"];

// Envelopper une fonction du programme : allumé, f(ancienne, ...arguments) ; éteint, l'ancienne telle quelle
function envelopperSuivi(nom, f) {
  const ancienne = window[nom];
  if (typeof ancienne !== "function") return;
  window[nom] = function (...a) { return SUIVI_SIMPLE ? f.call(this, ancienne, ...a) : ancienne.apply(this, a); };
}
// Un petit texte HTML passé dans un modèle de DOM, pour retirer ou remplacer des morceaux par leur classe
function apresDom(html, faire) {
  if (typeof html !== "string" || !html) return html;
  const t = document.createElement("template");
  t.innerHTML = html;
  faire(t.content);
  const d = document.createElement("div");
  d.appendChild(t.content.cloneNode(true));
  return d.innerHTML;
}
const retirerSel = (racine, sel) => racine.querySelectorAll(sel).forEach(n => n.remove());

// ---- Les deux nombres ----
function nbRencontres() { return typeof especesDuCarnet === "function" ? especesDuCarnet().length : ESPECES.filter(estReconnue).length; }
function nbConnusSuivi() { return typeof nbConnues === "function" ? nbConnues() : 0; }
const PICTO_RENCONTRES = `<svg class="ss-picto" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 3.5v17M9.5 8h6M9.5 11.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const PICTO_CONNUS = `<svg class="ss-picto" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 12.3l2.7 2.7L16.2 9.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function texteRencontres(n) { return `${nombre(n)} rencontré${n > 1 ? "s" : ""}`; }
function texteConnus(n) { return `${nombre(n)} connu${n > 1 ? "s" : ""}`; }
// R472 (68.03, ajout d'Aubin) : « K connus » seulement à partir d'un, partout (Profil, territoire), comme dans la barre du haut (65)
function cacherConnus(n) { return n === 0 && typeof CONNU_DEUX_JOURS !== "undefined" && CONNU_DEUX_JOURS; }
function suiteConnus(n) { return cacherConnus(n) ? "" : ` · ${texteConnus(n)}`; }
// La barre du haut : « 112 rencontrés · 18 connus » ; un toucher ouvre le Carnet
envelopperSuivi("afficherStats", function (ancienne, ...a) {
  ancienne.apply(this, a);   // le reste (légende du bandeau, pictos de l'accueil) ; la barre est réécrite juste après
  const stats = document.getElementById("stats");
  if (!stats) return;
  const r = nbRencontres(), k = nbConnusSuivi();
  stats.innerHTML = `<button class="stat pastille-carnet pastille-r431" type="button" title="Votre carnet" aria-label="${texteRencontres(r)}, ${texteConnus(k)} : ouvrir votre carnet">`
    + `<span class="ss-n">${PICTO_RENCONTRES}<b>${nombre(r)}</b><span class="ss-mot"> rencontré${r > 1 ? "s" : ""}</span></span>`
    + `<span class="ss-n ss-connus">${PICTO_CONNUS}<b>${nombre(k)}</b><span class="ss-mot"> connu${k > 1 ? "s" : ""}</span></span></button>`;
  stats.onclick = ev => { if (ev.target.closest(".pastille-carnet")) { montrer("carnet"); window.scrollTo(0, 0); } };
});

// ---- La médaille du lieu, comptée en sorties ----
function sortiesDuLieu(t, c) {
  const l = expeditionsDuChapitre(t, c.nom);
  return { faites: l.filter(x => empreintesExp(x) >= NB_ETAPES).length, total: l.length };
}
// [0, bronze, argent, or] en sorties finies : 1, la moitié (arrondie au-dessus), toutes
function paliersSorties(t, c) { const s = sortiesDuLieu(t, c); return s.total ? [0, 1, Math.max(1, Math.ceil(s.total / 2)), s.total] : [0, 0, 0, 0]; }   // R432 : lieu sans sortie gardée
// R432 : « 3 / 7 sorties », ou, dans un lieu dont tous les animaux sont déjà au carnet, « tous au carnet »
function texteAvanceeLieu(s) { return s.total ? `${s.faites} / ${texteSorties(s.total)}` : "tous au carnet"; }
function texteSorties(n) { return `${n} sortie${n > 1 ? "s" : ""}`; }
envelopperSuivi("medailleLieu", function (ancienne, t, c) {
  if (lieuTermine(t, c)) return 3;
  const s0 = sortiesDuLieu(t, c), n = s0.faites, p = paliersSorties(t, c);
  // rien ne recule : une médaille déjà gagnée (avec les empreintes, avant R431) se garde
  const garde = !toutDebloque() && suivi && suivi.medaillesLieux ? Math.min(2, suivi.medaillesLieux[t + "|" + c.nom] || 0) : 0;
  // R432 : un lieu sans sortie gardée (tous ses animaux déjà au carnet) : l'argent d'office, une fois ouvert
  if (!s0.total) return typeof lieuSansSortieGardee === "function" && lieuSansSortieGardee(t, c) && chapitreOuvert(t, c) ? Math.max(2, garde) : garde;
  return Math.max(garde, n >= p[2] ? 2 : n >= p[1] ? 1 : 0);
});
envelopperSuivi("prochaineMedailleLieu", function (ancienne, t, c) {
  const m = medailleLieu(t, c);
  if (m >= 3) return null;
  const n = sortiesDuLieu(t, c).faites, p = paliersSorties(t, c);
  return { niveau: m + 1, manque: Math.max(0, p[m + 1] - n) };
});
envelopperSuivi("medailleAvant", function (ancienne, t, c, avant) { const p = paliersSorties(t, c); return avant >= p[2] ? 2 : avant >= p[1] ? 1 : 0; });
envelopperSuivi("texteManqueLieu", function (ancienne, t, c, court) {   // pour un lieu FERMÉ c : ce qui manque dans le lieu d'avant
  const p = lieuPrecedent(t, c);
  if (!p) return "";
  const manque = Math.max(1, paliersSorties(t, p)[2] - sortiesDuLieu(t, p).faites);
  return court ? `Encore ${texteSorties(manque)}` : `encore ${texteSorties(manque)} ${dansLieu(p)}`;
});
envelopperSuivi("phraseMedaille", function (ancienne, t, c) {
  const pm = prochaineMedailleLieu(t, c), s0 = lieuSuivant(t, c), s = s0 && !lieuDejaOuvert(t, s0) ? s0 : null;
  const enc = n => `Encore <b>${texteSorties(n)}</b>`;
  if (!pm) return `<b>Médaille d'or</b> : le lieu est terminé.`;
  if (pm.niveau === 1) return `${enc(Math.max(1, pm.manque))} : médaille de bronze.`;
  if (pm.niveau === 2) return `${enc(Math.max(1, pm.manque))} : médaille d'argent${s ? ` et <b>${echapper(s.nom)}</b> s'ouvre` : ""}.`;
  const reste = finaleCompte(t, c) ? "la finale du lieu" : "";
  if (!pm.manque) return reste ? `Il ne reste que la finale du lieu : elle donne la médaille d'or.` : `Médaille d'or.`;   // R445
  return `${enc(pm.manque)}${reste ? `, puis ${reste}` : ""} : médaille d'or.`;
});
// Le sentier des médailles, en sorties : une case par sortie, les trois médailles à leur place
// R445 (17/12/2026, choix d'Aubin « 5A », note 8 : « un petit cran supplémentaire dans ce cas qu'on le voit bien ») : la barre des
//   sorties porte le bronze et l'argent ; après elle, un morceau séparé, en pointillés, « Finale · or », que seule la finale
//   remplit (jamais le défi du lieu, « De mémoire » ni une partie rejouée). Un lieu sans finale garde l'or au bout de la barre.
function cranFinale(t, c) { return !!finaleCompte(t, c); }
function finaleDuLieuFaite(t, c) { return finaleFaite(t, c.nom) || lieuTermine(t, c); }
envelopperSuivi("sentierLieu", function (ancienne, t, c, opts = {}) {
  const s = sortiesDuLieu(t, c), p = paliersSorties(t, c), max = Math.max(1, p[3]), n = Math.min(max, s.faites), med = medailleLieu(t, c);
  if (!s.total) return "";   // R432 : lieu sans sortie gardée : pas de sentier
  const pc = v => (100 * Math.min(max, Math.max(0, v)) / max).toFixed(1);
  const avant = opts.avant === undefined ? n : Math.min(n, opts.avant);
  const cran = cranFinale(t, c), faite = cran && finaleDuLieuFaite(t, c);   // R445
  const jalons = (cran ? [1, 2] : [1, 2, 3]).map(k => `<span class="sent-jalon${k === 3 ? " bout" : ""}" style="left:${pc(p[k])}%">${medailleSvg(k, med < k)}${opts.court ? "" : `<small>${opts.avant !== undefined && med >= k && medailleAvant(t, c, avant) < k ? MEDAILLES_LIEU[k].nom + " !" : ""}</small>`}</span>`).join("");
  const barre = `<span class="sent-rail"></span>${avant < n ? `<span class="sent-ajout" style="left:${pc(avant)}%;width:${(pc(n) - pc(avant)).toFixed(1)}%"></span>` : ""}
      <span class="sent-plein" style="width:${pc(avant)}%"></span>${jalons}`;
  if (!cran) return `<div class="sentier-lieu${opts.court ? " court" : ""}" title="${texteSorties(n)} sur ${max} dans ce lieu">${barre}</div>`;
  return `<div class="sentier-lieu avec-cran${opts.court ? " court" : ""}" title="${texteSorties(n)} sur ${max} dans ce lieu · ${faite ? "finale faite" : "puis la finale"}">
      <div class="sent-sorties">${barre}</div><div class="sent-finale${faite ? " faite" : ""}"><span class="sent-cran"></span><span class="sent-jalon">${medailleSvg(3, !faite)}</span></div></div>${opts.court ? ""
      : `<div class="sent-legende"><span>Les sorties · bronze, argent</span><span>Finale · or</span></div>`}`;
});
envelopperSuivi("blocMedailleLieu", function (ancienne, t, c) {
  const s = sortiesDuLieu(t, c);
  const aFaire = s.total && s.faites >= s.total && finaleOuverte(t, c) && !finaleDuLieuFaite(t, c);   // R445 : la finale, juste sous la barre
  return `<div class="medaille-lieu"><div class="etiq-jeu ml-tete"><span>Votre avancée ici</span><b>${texteAvanceeLieu(s)}</b></div>${sentierLieu(t, c)}<p>${phraseMedaille(t, c)}</p>${aFaire
    ? `<button type="button" class="couv-go ml-finale" id="lieu-finale-or">La finale du lieu <span aria-hidden="true">▶</span></button>` : ""}</div>`;
});
// R445 (choix 13-1) : la même barre en fin, dans la liste des lieux d'un territoire ; rien pour un lieu « plus tard »
function barreLieuListe(t, c) {
  if (!SUIVI_SIMPLE || !c || c.type === "remarquable" || !chapitreOuvert(t, c)) return "";
  const s = sortiesDuLieu(t, c), cran = cranFinale(t, c), faite = cran && finaleDuLieuFaite(t, c);
  const part = s.total ? Math.round(100 * Math.min(1, s.faites / s.total)) : 100;
  return `<span class="bl${faite ? " or" : ""}" aria-hidden="true"><i class="bl-rail"><i style="width:${part}%"></i></i>${cran ? `<i class="bl-cran"></i>` : ""}</span>
    <small class="bl-mots">${texteAvanceeLieu(s)}${cran ? ` · ${faite ? "finale faite" : "puis la finale"}` : ""}</small>`;
}
envelopperSuivi("etatLieuProg", function (ancienne, t, nom) {
  const c = lieuProg(t, nom);
  if (!c) return null;
  const s = lieuSuivant(t, c);
  return { n: sortiesDuLieu(t, c).faites, med: medailleLieu(t, c), suivantOuvert: !s || chapitreOuvert(t, s) };
});
// La fête d'une médaille : la même, avec des sorties à la place des empreintes
envelopperSuivi("verifierMedaillesLieux", function (ancienne, t) {
  if (!suivi || !aDesLieux(t) || toutDebloque()) return;
  suivi.medaillesLieux = suivi.medaillesLieux || {};
  for (const c of lieuxDe(t)) {
    const k = t + "|" + c.nom, m = medailleLieu(t, c), avant = suivi.medaillesLieux[k] || 0;
    if (m <= avant) continue;
    suivi.medaillesLieux[k] = m; sauvegarder();
    const s0 = lieuSuivant(t, c), s = s0 && !lieuDejaOuvert(t, s0) ? s0 : null;
    const enOr = m === 3 && typeof TROIS_TAILLES !== "undefined" && TROIS_TAILLES && estRenseigne(c.photo);
    const manque = Math.max(1, paliersSorties(t, c)[2] - sortiesDuLieu(t, c).faites);
    const v = typeof voixMedaille === "function" ? voixMedaille(t, c, m, s) : null;   // R437 : la voix du jeu (60) : argent et or
    setTimeout(() => feter({ etiquette: v ? `${c.nom} · ${MEDAILLES_LIEU[m].titre}` : enOr ? MEDAILLES_LIEU[m].titre : c.nom, titre: v ? echapper(v.titre) : enOr ? c.nom : MEDAILLES_LIEU[m].titre, son: "badge", classe: v ? "fete-r288-voix" : "",
            taille: enOr ? "grande" : "", photo: enOr ? c.photo : "",
            detail: v ? echapper(v.detail) : m === 2 ? (s ? `${s.nom} s'ouvre : un nouveau lieu à explorer.` : "Le lieu est à moitié exploré.") : m === 1 ? `Encore ${texteSorties(manque)} pour l'argent${s ? ` : ${s.nom} s'ouvrira` : ""}.` : "Le lieu est terminé.",
            visuel: `<div class="fete-visuel medaille-fete">${medailleSvg(m)}</div>` }), 900);
  }
});
// Les petits compteurs d'empreintes des cartes de sortie (« 🐾 5 / 9 ») : plus rien
envelopperSuivi("dessinGain", () => "");

// ---- La fin d'une partie : ce qui est entré au carnet, puis la médaille du lieu ----
envelopperSuivi("htmlSertProg", function (ancienne, t, nom, avant) {
  const c = lieuProg(t, nom);
  if (!c) return "";
  const s = sortiesDuLieu(t, c), med = medailleLieu(t, c), sv = lieuSuivant(t, c), passe = avant && med > avant.med;
  const phrase = passe ? `<b>${MEDAILLES_LIEU[med].titre} atteinte</b>${med >= 2 && avant.med < 2 && sv && !avant.suivantOuvert ? ` : <b>${echapper(sv.nom)}</b> s'ouvre` : ""}.` : phraseMedaille(t, c);
  return `<div class="pg-sert"><div class="pg-lieu"><div class="pg-lieu-tete"><span>La médaille ${echapper(deLieu(nom))}</span><b>${texteAvanceeLieu(s)}</b></div>${sentierLieu(t, c, { court: true, avant: avant ? avant.n : undefined })}<p>${phrase}</p></div></div>`;
});
envelopperSuivi("htmlGainsPartie", function (ancienne, g) {
  const dc = typeof htmlDansCarnet === "function" ? htmlDansCarnet() : "";
  const sert = g && g.nom ? htmlSertProg(g.t, g.nom, g.avant) : "";
  return sert ? `${dc}<div class="pg-gains" data-gain="0">${sert}</div>` : dc;
});
// La planche de la finale : « +5 empreintes », « +1 empreinte », les choses payées : retirés ; la médaille reste
envelopperSuivi("dessinerPlancheFinale", function (ancienne, zone) {
  ancienne.call(this, zone);
  const ocre = zone.querySelector(".pl-case.pl-ocre span");
  if (ocre) ocre.textContent = ocre.textContent.replace(/ · (\+\d+ empreintes?|finale rejouée, \+1 empreinte|rien de neuf.*)$/, "");
  retirerSel(zone, ".pg-choses");
  if (finale && !finale.essai && !finale.revoir && !zone.querySelector(".pg-sert") && typeof htmlSertProg === "function") {
    const ici = zone.querySelector(".pl-jauge");
    if (ici) ici.insertAdjacentHTML("beforebegin", htmlSertProg(finale.t, finale.nom, finale.avantProg));
  }
});
// La fin d'une halte du site : plus de ligne d'empreintes
envelopperSuivi("htmlFinSite", function (ancienne, S) {
  return apresDom(ancienne.call(this, S), r => {
    r.querySelectorAll(".pg-lignes li.pg-total").forEach(li => { if (/empreinte/.test(li.textContent)) li.remove(); });
    r.querySelectorAll(".sh-gains-note").forEach(p => { p.textContent = "Au bout du tour, vous devenez Gardien du territoire."; });
  });
});
// Les fêtes qui annonçaient des empreintes (la finale) : le même moment, sans chiffre
//   (envelopperFeterSuivi : aussi rappelée par le test, qui remplace feter par un relevé des fêtes)
function envelopperFeterSuivi() {
  envelopperSuivi("feter", function (ancienne, o, ...a) {
    if (o && typeof o.titre === "string" && /^\+\d+ empreintes?$/.test(o.titre)) o = Object.assign({}, o, { titre: "Finale terminée" });
    if (o && typeof o.detail === "string") o = Object.assign({}, o, { detail: o.detail.replace(/\s*\+\d+ empreintes?\.?/g, "") });
    return ancienne.call(this, o, ...a);
  });
}
envelopperFeterSuivi();

// ---- Plus de clés ----
envelopperSuivi("htmlCompteurCles", () => "");
envelopperSuivi("suivreCles", () => {});
envelopperSuivi("offrirCles", () => {});
envelopperSuivi("planifierFeteCle", () => {});
envelopperSuivi("planifierAnnonceCles", () => {});
envelopperSuivi("clesUtiles", () => false);
envelopperSuivi("envolCles", () => {});
// « Pour l'ouvrir » : le chemin seul (la médaille d'argent du lieu d'avant), compté en sorties
envelopperSuivi("blocOuvrirLieu", function (ancienne, t, c) {
  const p = lieuPrecedent(t, c);
  let gratuit = "Il s'ouvrira plus tard.", jauge = "";
  if (p && !chapitreOuvert(t, p)) gratuit = `Il s'ouvre après <b>${echapper(p.nom)}</b>.`;
  else if (p) {
    const but = paliersSorties(t, p)[2] || 1, fait = Math.min(but, sortiesDuLieu(t, p).faites), m = Math.max(1, but - fait);
    gratuit = `Médaille d'argent ${dansLieu(p).replace(p.nom, `<b>${echapper(p.nom)}</b>`)} : encore ${texteSorties(m)}.`;
    jauge = `<i class="cle-jauge"><b style="width:${Math.round(100 * fait / but)}%"></b></i>`;
  }
  return `<div class="cle-bloc"><b class="cle-titre">Pour l'ouvrir</b><p>${gratuit}</p>${jauge}</div>`;
});
// Le bouton « 2 clés » d'un territoire : seulement pour le premier choix (le premier territoire est offert)
envelopperSuivi("blocOuvrirTerritoire", function (ancienne, t, texte) {
  return typeof premierChoixEnCours !== "undefined" && premierChoixEnCours ? ancienne.call(this, t, texte) : "";
});
envelopperSuivi("dessinerAtlasFrance", function (ancienne, zone, ...a) {
  const r = ancienne.call(this, zone, ...a);
  if (zone && zone.querySelectorAll) zone.querySelectorAll("h2.at-titre").forEach(h => { h.textContent = h.textContent.replace(/\s*·\s*ou au choix, avec 2 ?\s?clés/i, ""); });
  return r;
});

// ---- Plus de rangs ----
envelopperSuivi("verifierMonteeRang", function (ancienne, t, r) {   // le rang reste noté (rien ne recule si l'on revient en arrière), sans fête
  if (!suivi) return;
  suivi.rangsTerritoire = suivi.rangsTerritoire || {};
  const avant = suivi.rangsTerritoire[t];
  suivi.rangsTerritoire[t] = avant === undefined ? r.i : Math.max(avant, r.i);
});
envelopperSuivi("verifierRangCarnet", function () { if (typeof rangCarnetVu !== "undefined") rangCarnetVu = rangActuel(); });
// Une ligne pour un territoire : ses animaux rencontrés et connus
function ligneTerritoireSuivi(t) {
  const l = especesDe(t), dans = l.filter(estReconnue), k = dans.filter(e => typeof estConnue === "function" && estConnue(e)).length;
  return { r: dans.length, k, total: l.length, part: l.length ? dans.length / l.length : 0 };
}
envelopperSuivi("dessinerProgressionTerritoire", function (ancienne, t, couleur) {   // ordinateur : la barre sous la photo
  const zone = document.getElementById("ac-progression");
  if (!zone) return;
  const s = ligneTerritoireSuivi(t);
  zone.classList.remove("cache");
  zone.style.setProperty("--couleur-territoire", couleur);
  zone.innerHTML = `
    <div class="rang-empreintes">${PICTO_RENCONTRES}<b>${nombre(s.r)}</b><small>rencontré${s.r > 1 ? "s" : ""} ici</small></div>
    <div class="rang-nom"><div class="etiq-jeu">Dans ce territoire</div><b>${cacherConnus(s.k) ? texteRencontres(s.r) : texteConnus(s.k)}</b>${typeof ligneRaretesTerritoire === "function" ? ligneRaretesTerritoire(t) : ""}</div>
    <div class="rang-recompense"><div class="rang-ligne"><span>Animaux rencontrés : <b>${nombre(s.r)} sur ${nombre(s.total)}</b></span></div>
      <i class="jauge-jeu"><b style="width:${Math.round(100 * s.part)}%"></b></i>${typeof ligneProchainTerritoire === "function" ? ligneProchainTerritoire() : ""}</div>`;
});
envelopperSuivi("dessinerTerrMobile", function (ancienne, t, ...a) {   // téléphone : la bannière du territoire
  const r = ancienne.call(this, t, ...a);
  const zone = document.querySelector(".tm-ban");
  const rang = zone && zone.querySelector(".tm-rang");
  if (rang) {
    const s = ligneTerritoireSuivi(t);
    rang.innerHTML = `<span class="tm-rang-etiq">Animaux rencontrés ici : </span><b>${nombre(s.r)} sur ${nombre(s.total)}</b>${suiteConnus(s.k)}`;
    const j = zone.querySelector(".tm-jauge b");
    if (j) j.style.width = `${Math.round(100 * s.part)}%`;
  }
  return r;
});

// ---- Le Profil : les deux nombres à la place des rangs et de la prochaine clé ----
envelopperSuivi("profilVitrine", function (ancienne, rc) {
  return apresDom(ancienne.call(this, rc), r => {
    retirerSel(r, ".pgv-cle");
    const rang = r.querySelector(".pgv-rang");
    if (rang) rang.textContent = `${texteRencontres(nbRencontres())}${suiteConnus(nbConnusSuivi())}`;
  });
});
envelopperSuivi("carteNaturaliste", function (ancienne, rc) {
  return apresDom(ancienne.call(this, rc), r => {
    const rang = r.querySelector(".pg-cn-rang");
    if (rang) rang.textContent = `${texteRencontres(nbRencontres())}${suiteConnus(nbConnusSuivi())}`;
  });
});

// ---- Plus de Défis du moment (l'espèce du jour reste, sans empreinte à récupérer) ----
envelopperSuivi("dessinerDefisMaison", function () { const z = document.getElementById("mai-defis"); if (z) { z.classList.add("cache"); z.innerHTML = ""; } });
envelopperSuivi("dessinerDefis", function () { const z = document.getElementById("ac-defis"); if (z) { z.classList.add("cache"); z.innerHTML = ""; } });
envelopperSuivi("ligneDefiEnPassant", () => "");
envelopperSuivi("dessinerTuileJour", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  document.querySelectorAll(".mai-tj-gain").forEach(n => n.remove());
  document.querySelectorAll(".mai-jour-grand .recup").forEach(n => n.remove());
  return r;
});

// ---- Les badges : dix en vitrine, les autres gagnés « avant » ----
envelopperSuivi("tousLesBadges", function (ancienne) {
  if (!BADGES) BADGES = BADGES_TOUT_LE_JEU.slice();
  const dix = BADGES_SIMPLES.map(k => BADGES.find(b => b.cle === k)).filter(Boolean);
  const avant = BADGES.filter(b => !BADGES_SIMPLES.includes(b.cle) && palierDe(b) > 0);
  return dix.concat(avant);
});
function badgeDeLaVitrine(b) { return BADGES_SIMPLES.includes(b.cle); }
envelopperSuivi("htmlBadgesPage", function () {
  const tous = tousLesBadges(), dix = tous.filter(badgeDeLaVitrine), avant = tous.filter(b => !badgeDeLaVitrine(b));
  const filtre = l => filtreBadges === "obtenus" ? l.filter(b => palierDe(b) > 0) : filtreBadges === "avenir" ? l.filter(b => prochainSeuil(b) !== null) : l;
  let html = "";
  const groupe = (titre, liste, compte, cls) => {
    const l = filtre(liste);
    if (!l.length) return;
    const ouvert = l.find(b => b.cle === badgeOuvert);
    html += `<div class="pg-cat${cls ? " " + cls : ""}"><span>${titre}</span>${compte ? `<span>${liste.filter(b => palierDe(b) > 0).length} / ${liste.length}</span>` : ""}</div>`
          + `<div class="pg-minis${cls ? " " + cls : ""}">${l.map(b => htmlBadgeMini(b, true)).join("")}</div>` + (ouvert ? htmlBadgeDetail(ouvert) : "");
  };
  groupe("Vos badges", dix, true, "");
  if (filtreBadges !== "avenir") groupe("Gagnés avant", avant, false, "ss-avant");
  return html || `<p class="pg-cat">Aucun badge ici pour l'instant.</p>`;
});

// ---- Les règles du jeu ----
envelopperSuivi("partiesRegles", function () {
  const trait = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const premier = PREMIER_VOYAGE === 1 ? "au premier lieu terminé" : `après ${PREMIER_VOYAGE} lieux terminés`;
  return [
    ["boussole", trait('<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8 L13.2 13.2 L8.8 15.2 L10.8 10.8 Z"/>'), "Les sorties", [
      typeof RYTHME_PAR_ANIMAL !== "undefined" && RYTHME_PAR_ANIMAL   // R472 (68.05) : la sortie un animal à la fois (66)
        ? "Une sortie vous fait rencontrer les animaux d'un vrai lieu, un à la fois : pour chacun, deux ou trois pages, avec un fait étonnant sur sa vie ou une photo pour le reconnaître. À la fin, « Qui est qui ? » les réunit tous. Elle se joue en quelques minutes."
        : "Une sortie, c'est une dizaine de questions sur les animaux d'un vrai lieu : des faits étonnants sur leur vie, et quelques photos pour les reconnaître. Elle se joue en quelques minutes.",
      "Un animal nouveau vous est d’abord présenté : sa photo, son nom, une chose à retenir. Il entre alors dans votre carnet.",
      "Après chaque sortie, vous revenez à la page du lieu. Quand toutes ses sorties sont faites, la finale du lieu s'ouvre : les liens entre ses animaux. Puis le défi du lieu, facultatif."]],
    ["carnet", trait('<path d="M5 4.5 h10.5 a2 2 0 0 1 2 2 V19.5 H7 a2 2 0 0 1 -2 -2 Z M5 17.5 a2 2 0 0 1 2 -2 h10.5 M9 8.5 h5"/>'), "Rencontrés et connus", [
      "Chaque animal rencontré en sortie a sa page dans votre carnet, à feuilleter quand vous voulez. Le premier nombre en haut de l'écran les compte.",
      typeof CONNU_DEUX_JOURS !== "undefined" && CONNU_DEUX_JOURS   // R470 (65)
        ? "Reconnu du premier coup deux jours différents (en sortie, à la finale, au défi du lieu, de mémoire ou parmi vos animaux du jour), un animal devient connu : c'est le second nombre. Il le reste."
        : `Chaque jour, « Vos animaux du jour » vous en fait retrouver quelques-uns, une question chacun. Retrouvé ${RDV_CONNU} fois, un animal devient connu : c'est le second nombre. Un jour sauté ne fait rien perdre.`,
      ...(typeof CONNU_DEUX_JOURS !== "undefined" && CONNU_DEUX_JOURS ? ["Chaque jour, « Vos animaux du jour » vous en fait retrouver quelques-uns, une question chacun : d'abord ceux que vous avez reconnus un seul jour. Un jour sauté ne fait rien perdre."] : [])]],
    ["medaille", medailleSvg(2), "La médaille du lieu", [
      "Bronze : une première sortie finie. Argent : la moitié des sorties du lieu, et le lieu suivant s'ouvre. Or : toutes les sorties et la finale."]],
    ["territoire", trait('<path d="M3.5 6.5 L9 4 L15 6.5 L20.5 4 V17.5 L15 20 L9 17.5 L3.5 20 Z M9 4 V17.5 M15 6.5 V20"/>'), "Les territoires", [
      `Le deuxième s'ouvre ${premier}, puis un nouveau tous les ${LIEUX_PAR_TERRITOIRE} lieux : toujours le plus différent des vôtres.`]],
    ["badge", trait('<circle cx="12" cy="9.5" r="5.5"/><path d="M8.5 14 L7 21 L12 18.5 L17 21 L15.5 14"/>'), "Les badges", [
      `${BADGES_SIMPLES.length} badges racontent ce que vous avez vu : des animaux rares ou menacés, toutes les familles, des territoires, des saisons. Ils sont dans le Profil.`,
      "Rien ne se dépense et rien ne se perd : un animal, une médaille ou un badge vous restent. Tout se rejoue."]],
  ];
});

// ---- La page du lieu : « N / M animaux rencontrés » à la place des empreintes du lieu ----
function animauxDuLieu(t, c) {
  const vus = new Map();
  for (const x of (typeof expeditionsDuChapitreTout === "function" ? expeditionsDuChapitreTout : expeditionsDuChapitre)(t, c.nom)) for (const e of x.liste) vus.set(e.nom_courant, e);   // R432 : tous les animaux du lieu
  const l = [...vus.values()];
  return { r: l.filter(estReconnue).length, total: l.length };
}
envelopperSuivi("dessinerPageLieu", function (ancienne, ...a) {
  const r = ancienne.apply(this, a);
  const fi = document.getElementById("lieu-finale-or"), h = document.querySelector("#vue-lieu .tr-titre h1");   // R445
  if (fi && h) fi.onclick = ev => { if (!(typeof toucherTropRapproche === "function" && toucherTropRapproche(ev))) lancerFinale(territoireActif(), h.textContent); };
  const z = document.querySelector("#vue-lieu .tr-chiffres");
  if (document.querySelector("#vue-lieu .sh-page")) return r;   // R456 (F, note 9a) : la page du site garde « Au bout : Gardien du territoire »
  if (z && z.children.length > 1) {
    const t = territoireActif(), nom = (document.querySelector("#vue-lieu .tr-titre h1") || {}).textContent || "", c = nom ? chapitreParNom(t, nom) : null;
    if (c) { const s = animauxDuLieu(t, c); z.children[1].innerHTML = `<b>${s.r} / ${s.total}</b> animaux rencontrés`; }
    else z.children[1].remove();
  }
  return r;
});
