// ==================================================================
// 48. LA PROGRESSION (étape R409, 10/12/2026 ; chantier 62.02 ; prompt_progression_code.md)
//   Choix d'Aubin du 09/12, 20 h 25 : « Progression · série 1 : Q1 a·b·c · Q2 b · Q3 a · Critère ✓ · 1A · 2B · 3A · 4A · 5A · 6A · 7A ».
//   Critère : « Chaque partie qui vous apprend quelque chose de neuf, reconnaître sur le terrain ou comprendre au carnet, fait
//   avancer une chose qu'on voit : un lieu, un territoire, son carnet. On lit en une ligne ce qu'une partie a rapporté et à quoi
//   ça sert. Rejouer reste possible et utile, jamais nécessaire. Rien ne recule, rien ne presse, rien ne s'achète. Même quand
//   tout est ouvert, il reste une raison de revenir. »
//
//   UNE SEULE MONNAIE, les empreintes. LE BARÈME (1A, 2B) :
//     • sortie, première fois : +1 par espèce, +2 à la fin (17, inchangé) ; finale du lieu, première fois : +5 (17, inchangé) ;
//     • enquête : +1 par case écrite pour la première fois sur une page (case du thème ou chiffre d'un duel) ;
//     • R424 (2A, 13/12 ; revient sur la décision 5 de R422) : sur le terrain aussi (finale, halte du site, sortie), +1 par chose
//       écrite pour la première fois sur une page ; un rappel ou une chose déjà écrite ne rapporte rien. Dans un lieu, elles
//       comptent pour sa médaille ; dans une halte du site, pour le territoire. Une partie rejouée qui écrit une chose nouvelle
//       montre cette ligne à la place de « Rejouée · +1 » (pas les deux, et pas de +1 ce jour-là pour cette partie) ;
//     • défi du lieu : +3 la première fois qu'on le finit, quel que soit le score ;
//     • De mémoire : +2 la première fois « Tout de mémoire » pour cette sortie ;
//     • une partie déjà faite, rejouée jusqu'au bout sans rien de neuf : +1, au plus une fois par jour pour une même partie
//       (même sortie, même finale, même thème d'enquête dans un territoire, même défi du lieu, même De mémoire).
//   OÙ VONT LES EMPREINTES : celles gagnées dans un lieu (sortie, finale, défi du lieu, De mémoire, rejouées comprises)
//     remplissent sa médaille (suivi.prog.lieu, ajouté à empreintesDuLieu, 17) ; toutes comptent pour le rang du territoire et
//     pour les clés. Celles d'une enquête vont au territoire (ajouterEmpreinteBonus) : rang et clés, pas la médaille d'un lieu.
//   LA FIN DE CHAQUE PARTIE : une ligne par gain, le total, puis à quoi elles servent (la médaille du lieu, la prochaine clé).
//   LES BADGES (5A) : ce que la sortie et les enquêtes comptent désormais (cris, traces, premier coup, Qui suis-je ?, duels,
//     enquêtes finies) ; rien ne recule : les anciens comptes restent et s'ajoutent (12).
//   Sauvegarde : suivi.prog = { rejoue: { partie: jour }, faits: { partie: 1 }, lieu: { « territoire|lieu » : empreintes },
//     cris: { espèce: 1 }, traces: { espèce: 1 }, premier: { espèce: 1 }, qsj, duels, enquetes }.
// ==================================================================
// Au chargement (13), 27_defi_exp.js n'est pas encore lu : les Défis du moment regardent déjà si une enquête est possible (46),
//   qui a besoin de jouableEnJeu. La même règle est donc posée ici en attendant ; 27 la redéfinit à l'identique.
if (typeof jouableEnJeu !== "function") window.jouableEnJeu = e => !!e && estRenseigne(e.photo);
const GAIN_REJOUEE = 1, GAIN_DEFI_LIEU = 3, GAIN_TOUT_MEMOIRE = 2, GAIN_CASE_ENQUETE = 1, GAIN_CHOSE_TERRAIN = 1;

function progSuivi() {
  const p = suivi.prog = suivi.prog || {};
  for (const k of ["rejoue", "faits", "lieu", "cris", "traces", "premier"]) p[k] = p[k] || {};
  return p;
}
function jourProg() { return typeof aujourdhui === "function" ? aujourdhui() : new Date().toISOString().slice(0, 10); }
function lieuProg(t, nom) { const c = nom && typeof chapitreParNom === "function" ? chapitreParNom(t, nom) : null; return c && estLieu(c) ? c : null; }
// Les empreintes gagnées dans un lieu en plus de ses sorties et de sa finale (défi du lieu, De mémoire, parties rejouées)
function empreintesLieuBonus(t, nom) { return (typeof suivi !== "undefined" && suivi && suivi.prog && suivi.prog.lieu && suivi.prog.lieu[t + "|" + nom]) || 0; }
function empreintesLieuxBonus(t) {
  const l = typeof suivi !== "undefined" && suivi && suivi.prog && suivi.prog.lieu;
  if (!l) return 0;
  let n = 0;
  for (const k in l) if (k.startsWith(t + "|")) n += l[k] || 0;
  return n;
}
// Ajouter des empreintes : dans le lieu (sa médaille, le rang, les clés) ou, sans lieu, dans le territoire (le rang, les clés)
function ajouterEmpreintesProg(t, nom, n) {
  if (!suivi || !t || !(n > 0)) return 0;
  if (lieuProg(t, nom)) { const p = progSuivi(); p.lieu[t + "|" + nom] = (p.lieu[t + "|" + nom] || 0) + n; sauvegarder(); }
  else ajouterEmpreinteBonus(t, n);
  return n;
}
// Une partie rejouée jusqu'au bout : +1, une fois par jour pour une même partie. Rend 1, ou 0 si elle a déjà été rejouée aujourd'hui.
function gainRejouee(cle, t, nom) {
  const p = progSuivi(), jour = jourProg();
  if (p.rejoue[cle] === jour) return 0;
  p.rejoue[cle] = jour;
  return ajouterEmpreintesProg(t, nom, GAIN_REJOUEE);
}
// R424 (2A) : les choses écrites pour la première fois sur une page pendant cette partie de terrain (53 : journalCarnet) : +1 chacune,
//   payées une seule fois par partie. Rend le nombre d'empreintes données.
function gainChosesTerrain(t, nom) {
  const j = typeof journalCarnet !== "undefined" ? journalCarnet : null, n = j ? j.choses.length : 0;
  if (!n || j.paye) return 0;
  j.paye = true;
  return ajouterEmpreintesProg(t, nom, n * GAIN_CHOSE_TERRAIN);
}
function ligneChosesProg(n) { return n === 1 ? "Une chose nouvelle dans votre carnet" : `${n} choses nouvelles dans votre carnet`; }
function marquerRejoueeProg(cle) { progSuivi().rejoue[cle] = jourProg(); }
// Un gain donné une seule fois (le défi du lieu fini, « Tout de mémoire »). Rend n, ou 0 s'il a déjà été donné.
function gainPremiere(cle, n, t, nom) {
  const p = progSuivi();
  if (p.faits[cle]) return 0;
  p.faits[cle] = 1;
  return ajouterEmpreintesProg(t, nom, n);
}
// Le lieu avant la partie : ses empreintes, sa médaille, le lieu suivant déjà ouvert ou non (pour dire ce que la partie a changé)
function etatLieuProg(t, nom) {
  const c = lieuProg(t, nom);
  if (!c) return null;
  const s = lieuSuivant(t, c);
  return { n: empreintesDuLieu(t, c), med: medailleLieu(t, c), suivantOuvert: !s || chapitreOuvert(t, s) };
}
// Reste-t-il quelque chose à ouvrir avec une clé ? (un territoire fermé, ou un lieu fermé d'un territoire ouvert)
function resteAOuvrir() {
  if (typeof toutDebloque === "function" && toutDebloque()) return false;
  const ouverts = territoiresOuverts();
  if (tousLesTerritoires().some(t => !ouverts.includes(t))) return true;
  return ouverts.some(t => lieuxDe(t).some(c => !chapitreOuvert(t, c)));
}
function clesUtiles() { return !!(suivi && suivi.cles) && resteAOuvrir(); }

// ---- Les gains d'une partie ----
// La sortie (45, terminerPartieSortie) : S.empreintes = ce que la sortie vient de rapporter de neuf (17, gainExp)
function gainsSortieProg(S) {
  const x = S.x, p = progSuivi();
  for (const n of S.premier) p.premier[n] = 1;                       // « Œil de lynx » : reconnues du premier coup dans une sortie
  S.gains = [];
  if (S.empreintes > 0) {
    const fin = S.dejaFinie ? 0 : Math.min(GAIN_FIN_EXPEDITION, S.empreintes), esp = S.empreintes - fin;
    if (esp > 0) S.gains.push({ texte: `${esp} espèce${esp > 1 ? "s" : ""} reconnue${esp > 1 ? "s" : ""}`, n: esp });
    if (fin > 0) S.gains.push({ texte: "Sortie finie", n: fin });
  }
  // R424 (2A) : les choses nouvelles écrites sur les pages pendant la sortie ; sinon, une sortie rejouée : +1 par jour
  const choses = gainChosesTerrain(x.territoire, x.chapitre);
  if (choses) { S.gains.push({ texte: ligneChosesProg(choses), n: choses }); if (!(S.empreintes > 0)) marquerRejoueeProg("sortie|" + x.id); }
  else if (!(S.empreintes > 0)) S.rejouee = gainRejouee("sortie|" + x.id, x.territoire, x.chapitre);
  // R424 (badge « De saison ») : une sortie finie alors qu'elle est de saison, une fois par sortie et par jour
  if (typeof sortieDeSaison === "function" && sortieDeSaison(x)) {
    p.saisonJour = p.saisonJour || {};
    if (p.saisonJour[x.id] !== jourProg()) { p.saisonJour[x.id] = jourProg(); p.saison = (p.saison || 0) + 1; }
  }
  sauvegarder();
}
// Le défi du lieu : +3 la première fois qu'on le finit, quel que soit le score ; ensuite c'est une partie rejouée
function gainsDefiLieuProg(S) {
  S.gains = [];
  const cle = "defi|" + S.t + "|" + S.nom, n = gainPremiere(cle, GAIN_DEFI_LIEU, S.t, S.nom);
  if (n) { S.gains.push({ texte: "Défi du lieu fini", n }); progSuivi().rejoue[cle] = jourProg(); }
  else S.rejouee = gainRejouee(cle, S.t, S.nom);
  sauvegarder();
}
// De mémoire : +2 la première fois « Tout de mémoire » pour cette sortie ; sinon une partie rejouée
function gainsMemoireProg(S, tout) {
  S.gains = [];
  const x = S.x, cle = "mem|" + x.id, n = tout ? gainPremiere(cle, GAIN_TOUT_MEMOIRE, x.territoire, x.chapitre) : 0;
  if (n) { S.gains.push({ texte: "Tout de mémoire", n }); progSuivi().rejoue[cle] = jourProg(); }
  else S.rejouee = gainRejouee(cle, x.territoire, x.chapitre);
  sauvegarder();
}
// L'enquête : +1 par case écrite pour la première fois ; aucune case neuve : une partie rejouée (une fois par jour et par thème)
function gainsEnqueteProg(S) {
  S.gains = [];
  const n = S.ecrites.length * GAIN_CASE_ENQUETE, p = progSuivi();
  p.enquetes = (p.enquetes || 0) + 1;                                 // « Enquêteur »
  if (n > 0) { ajouterEmpreinteBonus(S.t, n); S.gains.push({ texte: `${S.ecrites.length} case${S.ecrites.length > 1 ? "s" : ""} de plus dans votre carnet`, n }); }   // (R406 : jamais le mot « Écrit » à l'écran)
  else S.rejouee = gainRejouee("enquete|" + S.theme + "|" + S.t, S.t, null);
  sauvegarder();
}
// La finale du lieu déjà faite, rejouée jusqu'au bout (17, terminerFinale)
function gainFinaleRejoueeProg(t, nom) { const r = gainRejouee("finale|" + t + "|" + nom, t, nom); sauvegarder(); return r; }

// ---- Ce que les badges comptent (5A) ----
function compterProg(quoi) { const p = progSuivi(); p[quoi] = (p[quoi] || 0) + 1; }
// Une réponse dans une sortie, une finale ou un défi du lieu (45, repondreSortie)
function noterReponseProg(S, s, juste) {
  if (!suivi || S.essai || !s || !s.e) return;
  const nom = s.e.nom_courant, p = progSuivi();
  S.erreurs = S.erreurs || {};
  // R424 : « bonnes réponses de suite » du Profil (suivi.meilleureSerie), rebranché sur les parties d'aujourd'hui
  S.serie = juste ? (S.serie || 0) + 1 : 0;
  if (S.serie > (suivi.meilleureSerie || 0)) suivi.meilleureSerie = S.serie;
  if (!juste) { S.erreurs[nom] = (S.erreurs[nom] || 0) + 1; return; }
  if (s.forme === "cri") p.cris[nom] = 1;                              // « Oreille fine »
  if (s.forme === "trace") p.traces[nom] = 1;                          // « Lecteur de traces »
  if (S.genre === "sortie" && (S.erreurs[nom] || 0) >= 3) suivi.tenacite = true;   // « Ténacité » : retrouvée après trois erreurs
}
function nbClesProg(quoi) { return Object.keys((typeof suivi !== "undefined" && suivi && suivi.prog && suivi.prog[quoi]) || {}).length; }
function nbProg(quoi) { return (typeof suivi !== "undefined" && suivi && suivi.prog && suivi.prog[quoi]) || 0; }
function nbToutDeMemoire() { return Object.values((typeof suivi !== "undefined" && suivi && suivi.memoire) || {}).filter(m => m && m.tout).length; }

// ---- L'écran de fin : une ligne par gain, puis à quoi elles servent ----
// g = { gains: [{ texte, n }], rejouee: 1 | 0 | undefined, motRejouee, t, nom (le lieu, ou rien pour une enquête), avant (etatLieuProg) }
function htmlSertProg(t, nom, avant) {
  if (typeof empreintesBarre === "function") empreintesBarre();   // la réserve des clés est à jour avant d'écrire « Prochaine clé »
  let lieu = "";
  const c = lieuProg(t, nom);
  if (c) {
    const med = medailleLieu(t, c), s = lieuSuivant(t, c), max = empreintesMaxLieu(t, c), n = Math.min(max, empreintesDuLieu(t, c));
    const passe = avant && med > avant.med;
    const phrase = passe ? `<b>${MEDAILLES_LIEU[med].titre} atteinte</b>${med >= 2 && avant.med < 2 && s && !avant.suivantOuvert ? ` : <b>${echapper(s.nom)}</b> s'ouvre` : ""}.` : phraseMedaille(t, c);
    lieu = `<div class="pg-lieu"><div class="pg-lieu-tete"><span>La médaille ${echapper(deLieu(nom))}</span><b>${n} / ${max}</b></div>${sentierLieu(t, c, { court: true, avant: avant ? avant.n : undefined })}<p>${phrase}</p></div>`;
  }
  let cle = "";
  if (clesUtiles()) {
    const m = empreintesAvantCle(), vol = typeof clesEnVol !== "undefined" && clesEnVol > 0;
    cle = `<p class="pg-cle">${PICTO_CLE}<span>${vol ? "<b>Une nouvelle clé !</b>" : `Prochaine clé : encore <b>${m} empreinte${m > 1 ? "s" : ""}</b>`}</span></p>`;
  }
  return lieu || cle ? `<div class="pg-sert">${lieu}${cle}</div>` : "";
}
function htmlGainsPartie(g) {
  const gains = g.gains || [], total = gains.reduce((s, z) => s + z.n, 0);
  const dc = typeof htmlDansCarnet === "function" ? htmlDansCarnet() : "";   // R422 : ce qui est entré au carnet (53)
  const pas = typeof PAS_SVG !== "undefined" ? PAS_SVG : "";
  let haut = "";
  if (total > 0) {
    haut = `<ul class="pg-lignes">${gains.map(z => `<li><span>${echapper(z.texte)}</span><b>+${z.n}</b></li>`).join("")}`
      + `<li class="pg-total"><span>${gains.length > 1 ? "Total" : "Gagné"}</span><b>+${total} empreinte${total > 1 ? "s" : ""} ${pas}</b></li></ul>`;
  } else if (g.rejouee === 1) haut = `<p class="pg-rejouee">${echapper(g.motRejouee || "Rejouée")} · <b>+${GAIN_REJOUEE} empreinte ${pas}</b></p>`;
  else if (g.rejouee === 0) haut = dc ? "" : `<p class="pg-rejouee pg-rien">Rien de neuf à noter.</p>`;
  else return dc;
  const sert = total > 0 || g.rejouee === 1 ? htmlSertProg(g.t, g.nom, g.avant) : "";
  return `${dc}<div class="pg-gains" data-gain="${total || (g.rejouee === 1 ? GAIN_REJOUEE : 0)}">${haut}${sert}</div>`;
}
