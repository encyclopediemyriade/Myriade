// ==================================================================
// 17. LES EXPÉDITIONS (étape 282, 25/10/2026) — la gamification revue (maquette E2)
//   « Je pars en expédition, je découvre les espèces d'un coin de nature et leurs liens,
//     je gagne des empreintes, elles font monter mon rang et ouvrent la suite. »
//   • Une expédition = 4 à 10 espèces d'un même milieu (Données\expeditions.xlsx → expeditions.js).
//   • 3 étapes : 1. les reconnaître (photo) ; 2. leur mode de vie ; 3. leurs liens (proies, prédateurs, plantes).
//     Une étape n'échoue jamais : elle est finie quand chaque espèce a atteint son but ; on rejoue et on reprend.
//   • Étape PR1 (01/11) : 1 empreinte par espèce faite + 2 en fin d'expédition + 1 par espèce approfondie ; 2 par défi du jour (suivi.empreintesBonus) ; 5 par finale.
//   • Les empreintes du territoire font monter son rang ; le total des empreintes ouvre les territoires.
//   • Un chemin : les expéditions s'ouvrent dans l'ordre, 3 nouvelles à la fois (finir l'étape 1 en ouvre une autre).
//   Rien n'est enregistré pour les étapes : tout se recalcule à partir du carnet (progression).
// ==================================================================
const RENCONTRE_COMPLETE = true;          // étape RF1 (voir plus bas) ; false = le jeu d'avant la refonte
const CHAMPS_MODE_DE_VIE = ["milieu_principal", "regime_alimentaire_type", "activite", "hibernation", "deplacement_saisonnier",
  "saison_observation", "saison_reproduction", "emplacement_nid", "chasse_principale", "defense_principale",
  "metamorphose", "naissance", "indice_presence", "toile", "pelage_hiver", "niveau_estran"];
const CHAMPS_LIENS = ["proies", "predateurs", "plantes_liees"];
// Étape R128 (05/11, choix de l'utilisateur : « toutes les mettre, tirées au hasard, sur la même durée ») :
//   des réserves plus grandes, dans lesquelles chaque étape pioche au hasard, sans poser plus de questions qu'avant.
//   • Étape 2 « Leur vie » : + la reproduction et les petits.
//   • Étape 3 « Approfondir » : + d'autres chiffres, le corps, le danger, les noms (petit, femelle, groupe…), le statut.
//   Le nombre de choses exigées ne change pas (QUOTA : le même qu'avant R128) ; ce qui reste au-delà se pose ailleurs
//   (R129 : dans les autres expéditions de l'espèce, depuis sa fiche, avec le défi du jour).
const CHAMPS_REPRODUCTION = ["gestation_jours", "incubation_jours", "nb_oeufs_ordre", "nb_petits_max", "soin_des_petits",
  "saison_frai", "vie_larve"];
const CHAMPS_APPROFONDIR_PLUS = ["vitesse_max_kmh", "altitude_max_m", "pinces", "cornes_ou_bois", "coquille", "regeneration",
  "venimeux", "danger_homme", "nom_petit", "nom_femelle", "nom_groupe", "nom_logis", "verbe_cri", "periode_reproduction_nom",
  "statut_conservation", "tendance_france"];   // R268 : la tendance en France (oiseaux)
// Étape 288 (25/10/2026, décisions de l'utilisateur) :
//   1. « Faire connaissance » : une Rencontre par espèce, une espèce par partie, sur ses caractéristiques
//      physiques — sa photo, ses traits d'allure les plus parlants (photo cachée, silhouette en aide),
//      son cri, son empreinte, et son sosie montré à côté (« À ne pas confondre »).
//   2. « Leur vie » : les espèces mélangées, 2 traits de vie par espèce (sans révision de photo).
//   3. « Leurs liens » : inchangée.
//   Après les empreintes de l'expédition (2 depuis l'étape 298) : « Approfondir » (facultatif, sans empreinte) — le reste des traits pertinents.
const ETAPES = [
  null,
  RENCONTRE_COMPLETE ? { titre: "Rencontres", texte: "Une espèce à la fois : la reconnaître, son allure, un fait étonnant" }   // étape RF1 ; R347 : sa vie passe au carnet
    : { titre: "Faire connaissance", texte: "Une espèce à la fois : sa photo, son allure, son cri, son empreinte" },
  RENCONTRE_COMPLETE ? { titre: "Leurs liens", texte: "Qui mange qui, qui vit avec qui : quelques questions, puis ce qui reste de leur vie" }   // étape RF3
    : { titre: "Leur vie", texte: "Où vivent-elles, que mangent-elles, quand les voir, comment naissent leurs petits ?" },   // étape R128
  { titre: "Leurs liens", texte: "Qui mange qui, quelles plantes, quels prédateurs" },   // étape 298 : plus jouée (les liens passent à la finale du lieu)
  { titre: "Approfondir", texte: "Ce qui ne se voit pas : leurs mesures, ce qu'elles mangent, qui les mange, leurs noms, leur statut… À votre rythme (facultatif)" },   // R250 : plus de « parties de 10 questions » (deux portes)   // étape R167 (choix d'Aubin, option 1 : des étapes par thème) ; R166 ; R124 : « en plusieurs parties » ; R128 : tirés au hasard ; R130 : sans médaille
];
// Étape 298 (26/10/2026, décision de l'utilisateur « option 2 ») : une expédition n'a plus que 2 étapes
// (Faire connaissance, Leur vie) ; « Leurs liens » quitte l'expédition : les liens entre espèces passent à la finale
// « Tout est lié » du lieu, et ce qu'une espèce mange ou qui la mange passe dans « Approfondir ».
const NB_ETAPES = 2;
function titreEtape(k) { return k === 4 ? "Approfondir" : ETAPES[k] ? ETAPES[k].titre : ""; }
// ---- Étape RF1 (11/11/2026, refonte des étapes, choix d'Aubin : « une vraie rencontre par espèce ») ----
//   La Rencontre de l'étape 1 devient complète : la photo, UN trait d'allure (le plus parlant ; Aubin : « le bec est évident
//   et n'apporte rien »), le cri et l'empreinte s'il y en a, puis SA VIE en vrai ou faux (2 choses, sujets qui tournent d'une
//   espèce à l'autre), puis un fait ÉTONNANT (deux affirmations, une vraie). L'étape 2 ne garde que ce qui reste
//   (une chose de vie manquée) ; elle deviendra « Leurs liens » (étape RF3).
//   false = le jeu d'avant (étape 1 = l'allure, étape 2 = la vie). Copie complète du jeu d'avant : jeu_1.6.5.html.
// ---- Étape R282 (21/11/2026, Notion 44.08, note 3 du 20/11 au soir, choix d'Aubin « C✓ · 1B · 2B · 3A » du 21/11, 13 h 20) ----
//   Critère : « Une expédition de 7 espèces se fait en une quinzaine de minutes, sans lassitude. Chaque Rencontre garde un moment
//   où l'on apprend quelque chose de neuf, mais aucune ne repasse par les mêmes temps que la précédente. Rien de ce qui sort de la
//   Rencontre n'est perdu : on le retrouve dans la fiche et dans Approfondir. »
//   1B : une Rencontre = l'entrée, la carte, UN SEUL TEMPS À ELLE, puis « Étonnant ». Le temps tourne d'une espèce à l'autre
//        (« Sa vie », son cri, son empreinte, son autre forme, son détail) : jamais celui de l'espèce d'avant, le moins vu de
//        l'expédition d'abord (comme les entrées, R280). Avant : toutes ces questions dans chaque Rencontre (4 à 7 réponses,
//        10 à 15 écrans ; 3 réponses et 5 à 7 écrans maintenant).
//   2B : « Sa vie » montre toujours 3 faits, puis UN seul vrai ou faux (2 avant).
//   3A : « Étonnant » reste à chaque Rencontre.
//   false = la Rencontre complète d'avant (R281).
const RENCONTRE_TROIS_TEMPS = true;
const VIE_APRES_ETONNANT = true;       // étape R295 (51.01, 1A) : la question sur sa vie après « Étonnant », carte cachée, dite autrement
const VIE_QUESTIONS = RENCONTRE_TROIS_TEMPS ? 1 : 2;   // étape E2-7 (note 12) : des 3 faits montrés sur l'écran « Sa vie », 2 étaient demandés en vrai ou faux ; R282 (2B) : 1
const VIE_PAR_RENCONTRE = 3;           // étape RF1 : les choses de sa vie posées dans la Rencontre (RF2 : 3 cartes « vrai ou faux » ; 2 restent exigées)
const NB_TRAITS_ALLURE = RENCONTRE_COMPLETE ? 1 : 2;   // étape 1 : les traits d'allure les plus parlants (ET1 : 2 au lieu de 4 ; RF1 : 1)
const NB_TRAITS_ALLURE_AVANT = 4;      // étape ET1 : les traits 3 et 4 passent dans Approfondir, posés mais pas exigés (rien ne recule)
const SEUIL_PERTINENCE = 0.3;          // note minimale d'un trait d'allure parlant (voir traitsAllure)
const TRAITS_PEU_PARLANTS = ["nb_dents", "paupieres"];   // jamais en expédition (difficiles à voir sur le terrain)
const CHIFFRES_APPROFONDIR = ["taille_max_cm", "envergure_max_cm", "poids_max_kg", "longevite_max_annees"];
const NOUVELLES_OUVERTES = 3;          // expéditions pas encore commencées, ouvertes en même temps (territoires sans chapitres)
// Étape 287 (25/10/2026) : le chemin en chapitres (un chapitre = un milieu ; onglet chapitres de expeditions.xlsx).
//   • Départ : le chapitre du carrefour 0 ; à chaque carrefour suivant, deux chapitres au choix (l'autre reste ouvert).
//   • Un carrefour s'ouvre quand FINIES_POUR_CARREFOUR expéditions d'un chapitre du carrefour d'avant sont terminées.
//   • Dans un chapitre : les expéditions lancées ou terminées, plus OUVERTES_PAR_CHAPITRE nouvelles, dans l'ordre.
//   • « En cours » seulement si le joueur a lancé l'expédition (suivi.expLancees) ; ce qu'il savait déjà compte en bonus.
//   • La finale « Qui vit avec qui ? » de chaque chapitre est annoncée ; son jeu viendra à l'étape suivante.
const OUVERTES_PAR_CHAPITRE = 2;
const FINIES_POUR_CARREFOUR = 2;
// Étape PR1 (01/11/2026, chantier « progression », choix de l'utilisateur : 1 empreinte par espèce) :
//   • +1 par espèce faite à l'étape 1 (ou revue par sa photo si déjà connue ailleurs) ;
//   • +2 quand l'étape 2 est finie (fin de l'expédition) ; +1 par espèce approfondie (étape 3, facultative) ;
//   • +5 par finale « Tout est lié » ; +2 par défi du jour (15_territoire.js).
//   Les empreintes d'une expédition sont recalculées d'après ce que le joueur a fait : rien ne se perd.
const GAIN_ESPECE = 1, GAIN_FIN_EXPEDITION = 2, GAIN_APPROFONDIR = 1;
const RANGS_EMPREINTES = [0, 15, 60, 200];   // Promeneur, Observateur, Pisteur, Naturaliste ; Gardien = le tour du site remarquable fait
// R424 (choix d'Aubin du 13/12, 20 h 57, « Rang A ») : ces seuils fixes tombaient tous dans le premier tiers d'un territoire (461 à
//   634 empreintes). Observateur reste à 15 empreintes ; Pisteur au TIERS du territoire, Naturaliste aux DEUX TIERS, arrondis à 5.
//   « Le territoire » = ses empreintes en première fois (les sorties et les finales de ses lieux : empreintesMaxLieu).
//   RANGS_EMPREINTES ne sert plus qu'à compter les rangs et à donner le 15 ; les anciens seuils servent à ne rien faire reculer.
const RANGS_AVANT_R424 = [0, 15, 60, 200];
const memoSeuilsRangs = {};
function empreintesPremiereFois(t) { return (typeof lieuxDe === "function" ? lieuxDe(t).filter(estLieu) : []).reduce((s, c) => s + empreintesMaxLieu(t, c), 0); }
function seuilsRangs(t) {
  if (memoSeuilsRangs[t]) return memoSeuilsRangs[t];
  const total = empreintesPremiereFois(t), cinq = n => Math.round(n / 5) * 5, un = RANGS_EMPREINTES[1];
  if (!(total > 0)) return RANGS_AVANT_R424;
  const tiers = Math.max(un + 5, cinq(total / 3)), deux = Math.max(tiers + 5, cinq(2 * total / 3));
  return memoSeuilsRangs[t] = [0, un, tiers, deux];
}
// Rien ne recule : le rang déjà obtenu se garde (suivi.rangsTerritoire garde le plus haut). La première fois, on y note le rang
//   que donnaient les anciens seuils (un joueur déjà « Naturaliste » à 200 empreintes le reste). Pas de sauvegarde ici : la
//   marque part avec la prochaine sauvegarde du jeu.
function rangGardeR424(t) {
  if (typeof suivi === "undefined" || !suivi) return 0;
  if (!suivi.rangsR424) {
    suivi.rangsTerritoire = suivi.rangsTerritoire || {};
    for (const x of tousLesTerritoires()) {
      const n = empreintesTerritoire(x); let i = 0;
      RANGS_AVANT_R424.forEach((s, j) => { if (n >= s) i = j; });
      if (i > (suivi.rangsTerritoire[x] || 0)) suivi.rangsTerritoire[x] = i;
    }
    suivi.rangsR424 = true;
  }
  return Math.min(RANGS_EMPREINTES.length - 1, (suivi.rangsTerritoire || {})[t] || 0);
}
const FACTEUR_SEUILS_LIEUX = 4;        // (plus utilisé depuis l'étape R133) ancienne règle : colonne seuil × 4, empreintes de tout le territoire
function seuilLieu(c) { return (c && c.seuil || 0) * FACTEUR_SEUILS_LIEUX; }
// Étape R133 (05/11/2026, choix de l'utilisateur) : les lieux s'ouvraient trop vite (1 à 2 expéditions par lieu).
//   LES MÉDAILLES DU LIEU (idée de l'utilisateur : « on passe les médailles des espèces aux lieux, argent = ouvre le prochain »).
//   Les empreintes gagnées DANS le lieu remplissent sa médaille (maquette B « le sentier des médailles ») :
//     • bronze = un quart des empreintes du lieu ; • argent = la moitié : le lieu suivant s'ouvre ;
//     • or = toutes les expéditions terminées + la finale du lieu (lieuTermine).
//   Empreintes du lieu = celles de ses expéditions (étapes 1-2, Approfondir compris) + sa finale ; total = étapes 1-2 + finale.
//   Un seul lieu ouvert au départ. Rien ne recule : un lieu commencé reste ouvert, et ceux ouverts par l'ancienne règle aussi.
const PART_BRONZE = 0.25, PART_ARGENT = 0.5;
const MEDAILLES_LIEU = [null, { nom: "bronze", titre: "Médaille de bronze", couleur: "#B07A45" },
  { nom: "argent", titre: "Médaille d'argent", couleur: "#9AA3A8" }, { nom: "or", titre: "Médaille d'or", couleur: "#C9A23A" }];
function finaleCompte(t, c) { return typeof finaleDisponible !== "function" || finaleDisponible(t, c); }
function empreintesMaxLieu(t, c) { return expeditionsDuChapitre(t, c.nom).reduce((s, x) => s + gainPrincipalMax(x), 0) + (finaleCompte(t, c) ? EMPREINTES_FINALE : 0); }
// R409 (62.02) : + les empreintes gagnées dans ce lieu par le défi du lieu, De mémoire et les parties rejouées (48)
function empreintesDuLieu(t, c) { return expeditionsDuChapitre(t, c.nom).reduce((s, x) => s + gainExp(x), 0) + (finaleFaite(t, c.nom) ? EMPREINTES_FINALE : 0) + (typeof empreintesLieuBonus === "function" ? empreintesLieuBonus(t, c.nom) : 0); }
function paliersLieu(t, c) { const m = empreintesMaxLieu(t, c); return [0, Math.round(m * PART_BRONZE), Math.round(m * PART_ARGENT), m]; }
function medailleLieu(t, c) {   // 0 = aucune, 1 = bronze, 2 = argent, 3 = or
  if (lieuTermine(t, c)) return 3;
  const n = empreintesDuLieu(t, c), p = paliersLieu(t, c);
  // Étape R288 : une médaille déjà gagnée ne se perd pas quand le nombre d'espèces d'une expédition change (le trésor l'a quittée)
  const garde = !toutDebloque() && typeof suivi === "object" && suivi && suivi.medaillesLieux ? Math.min(2, suivi.medaillesLieux[t + "|" + c.nom] || 0) : 0;
  return Math.max(garde, n >= p[2] ? 2 : n >= p[1] ? 1 : 0);
}
function lieuPrecedent(t, c) { const l = lieuxDe(t), i = l.indexOf(c); return i > 0 ? l[i - 1] : null; }
// R479 (70.07) : « Lieu suivant : … ▶ » même quand l'Accueil proposerait autre chose ; au bout d'un territoire, le territoire suivant
const LIEU_SUIVANT_TOUJOURS = true;
var lieuParContinuer479 = null;   // { t, lieu } : la page ouverte par « Continuer » de l'Accueil (49) ; elle garde la suite qu'il proposait
// Le territoire suivant : le prochain territoire ouvert (dans l'ordre de la liste) où il reste un lieu à terminer
function territoireSuivant479(t) {
  const o = typeof territoiresOuverts === "function" ? territoiresOuverts() : [];
  const i = o.indexOf(t), rang = o.slice(i + 1).concat(o.slice(0, Math.max(0, i)));
  const reste = x => { try { return lieuxDe(x).some(c => !lieuTermine(x, c)); } catch (err) { return false; } };
  return rang.find(x => x !== t && reste(x)) || null;
}
function lieuSuivant(t, c) { const l = lieuxDe(t), i = l.indexOf(c); return i >= 0 && i < l.length - 1 ? l[i + 1] : null; }
function lieuCommence(t, c) { return expeditionsDuChapitre(t, c.nom).some(x => expLancee(x) || empreintesExp(x) > 0); }
function lieuDejaOuvert(t, c) { return lieuGardeOuvert(t, c) || lieuCommence(t, c); }   // CL2 : ouvert avec une clé (ou déjà commencé) : la médaille d'argent d'avant n'a plus à l'ouvrir
function lieuGardeOuvert(t, c) { return !!(suivi && suivi.lieuxOuverts && (suivi.lieuxOuverts[t] || []).includes(c.nom)); }
function ouvertureLieu(t, c) {
  const l = lieuxDe(t);
  if (l[0] === c || lieuGardeOuvert(t, c) || lieuCommence(t, c)) return true;
  const p = lieuPrecedent(t, c);
  return !!p && medailleLieu(t, p) >= 2;
}
// Ce qui manque pour la prochaine médaille du lieu : { niveau, manque } (manque = empreintes ; null pour l'or s'il ne reste que des expéditions ou la finale)
function prochaineMedailleLieu(t, c) {
  const m = medailleLieu(t, c);
  if (m >= 3) return null;
  const n = empreintesDuLieu(t, c), p = paliersLieu(t, c);
  return { niveau: m + 1, manque: Math.max(0, p[m + 1] - n) };
}
function texteManqueLieu(t, c, court) {   // pour un lieu FERMÉ c : ce qui manque dans le lieu d'avant
  const p = lieuPrecedent(t, c);
  if (!p) return "";
  const manque = Math.max(0, paliersLieu(t, p)[2] - empreintesDuLieu(t, p));
  const e = `${manque} empreinte${manque > 1 ? "s" : ""}`;
  return court ? `Encore ${e}` : `encore ${e} à gagner ${dansLieu(p)}`;
}
function dansLieu(c) {   // « à Saint-Jean-Pied-de-Port », « dans la Vallée d'Aspe »… d'après « Vous êtes … » (R124)
  const v = vousEtesLieu(c.nom);
  return `${v.ligne.replace(/^Vous êtes\s*/, "")} ${v.titre}`;
}
function medailleSvg(niveau, pale) {
  const m = MEDAILLES_LIEU[niveau];
  return `<svg class="med-lieu${pale ? " pale" : ""}" viewBox="0 0 24 24" aria-hidden="true" style="color:${m.couleur}"><path d="M7 1h4l2 6H9zM13 1h4l-2 6h-4z" fill="#7a8a7d"/><circle cx="12" cy="15" r="7.5" fill="currentColor"/><circle cx="12" cy="15" r="5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/></svg>`;
}
// Le sentier des médailles (maquette B) : une barre d'empreintes, les 3 médailles posées à leur place, un pas « vous êtes ici ».
//   opts.avant : empreintes du lieu avant la partie (la part gagnée pendant la partie est en sable) ; opts.court : version carte.
function sentierLieu(t, c, opts = {}) {
  const p = paliersLieu(t, c), max = p[3] || 1, n = Math.min(max, empreintesDuLieu(t, c)), med = medailleLieu(t, c);
  const pc = v => (100 * Math.min(max, Math.max(0, v)) / max).toFixed(1);
  const avant = opts.avant === undefined ? n : Math.min(n, opts.avant);
  const jalons = [1, 2, 3].map(k => `<span class="sent-jalon${k === 3 ? " bout" : ""}" style="left:${pc(p[k])}%">${medailleSvg(k, med < k)}${opts.court ? "" : `<small>${opts.avant !== undefined && med >= k && medailleAvant(t, c, avant) < k ? MEDAILLES_LIEU[k].nom + " !" : p[k]}</small>`}</span>`).join("");
  return `<div class="sentier-lieu${opts.court ? " court" : ""}" title="${n} empreintes sur ${max} dans ce lieu">
      <span class="sent-rail"></span>${avant < n ? `<span class="sent-ajout" style="left:${pc(avant)}%;width:${(pc(n) - pc(avant)).toFixed(1)}%"></span>` : ""}
      <span class="sent-plein" style="width:${pc(avant)}%"></span>${opts.court ? "" : `<span class="sent-ici" style="left:${pc(n)}%">${PAS_SVG}</span>`}${jalons}</div>`;
}
function medailleAvant(t, c, avant) { const p = paliersLieu(t, c); return avant >= p[2] ? 2 : avant >= p[1] ? 1 : 0; }
// La phrase sous le sentier : où l'on en est, et ce que la prochaine médaille apporte
// Étape R153 (08/11, maquette A choisie par Aubin) : une seule phrase — ce qui manque, puis ce que ça apporte
//   (avant : « 23 empreintes sur 74 · encore 14 pour l'argent : X s'ouvre », le compte étant déjà en tête de la jauge)
function phraseMedaille(t, c) {
  const pm = prochaineMedailleLieu(t, c), s0 = lieuSuivant(t, c), s = s0 && !lieuDejaOuvert(t, s0) ? s0 : null;
  const enc = n => `Encore <b>${n} empreinte${n > 1 ? "s" : ""}</b>`;
  if (!pm) return `<b>Médaille d'or</b> : le lieu est terminé.`;
  if (pm.niveau === 1) return `${enc(pm.manque)} : médaille de bronze.`;
  if (pm.niveau === 2) return `${enc(pm.manque)} : médaille d'argent${s ? ` et <b>${echapper(s.nom)}</b> s'ouvre` : ""}.`;
  const reste = chapitreFini(t, c) ? "la finale du lieu" : "toutes ses sorties et la finale";   // R409 : sans empreinte manquante, la phrase commence par une majuscule
  return `${pm.manque ? `${enc(pm.manque)}, puis ${reste}` : reste.charAt(0).toUpperCase() + reste.slice(1)} : médaille d'or.`;
}
function blocMedailleLieu(t, c) {   // étape R153 : « Votre avancée ici · 23 / 74 », la jauge, une phrase
  const n = Math.min(empreintesDuLieu(t, c), empreintesMaxLieu(t, c));
  return `<div class="medaille-lieu"><div class="etiq-jeu ml-tete"><span>Votre avancée ici</span><b>${n} / ${empreintesMaxLieu(t, c)}</b></div>${sentierLieu(t, c)}<p>${phraseMedaille(t, c)}</p></div>`;
}
// Étape R153 : la carte d'identité du lieu, repliée sous « Le lieu en bref » (le milieu reste dit dans la ligne fermée)
function blocLieuEnBref(t, c) {
  const html = blocIdentiteLieu(c);
  if (!html) return "";
  const mil = (c.identite && c.identite.milieu_principal) || milieuxLieu(t, c).join(", ");
  return `<details class="lieu-bref"><summary><span class="lieu-bref-t">Le lieu en bref</span><small>${echapper(mil)} · pourquoi ici, ce qui le menace, ce qui marche</small></summary>${html}</details>`;
}
// Une fête quand une médaille de lieu est gagnée (suivi.medaillesLieux, jamais pour ce qui était déjà acquis)
function verifierMedaillesLieux(t) {
  if (!suivi || !aDesLieux(t) || toutDebloque()) return;
  suivi.medaillesLieux = suivi.medaillesLieux || {};
  for (const c of lieuxDe(t)) {
    const k = t + "|" + c.nom, m = medailleLieu(t, c), avant = suivi.medaillesLieux[k] || 0;
    if (m <= avant) continue;
    suivi.medaillesLieux[k] = m; sauvegarder();
    const s0 = lieuSuivant(t, c), s = s0 && !lieuDejaOuvert(t, s0) ? s0 : null;   // CL2
    // Étape R277 (37.02) : la médaille d'or est une grande fête, plein écran sur la photo du lieu (bronze et argent : la carte au centre)
    const enOr = m === 3 && typeof TROIS_TAILLES !== "undefined" && TROIS_TAILLES && estRenseigne(c.photo);
    setTimeout(() => feter({ etiquette: enOr ? MEDAILLES_LIEU[m].titre : c.nom, titre: enOr ? c.nom : MEDAILLES_LIEU[m].titre, son: "badge",
            taille: enOr ? "grande" : "", photo: enOr ? c.photo : "",
            detail: m === 2 ? (s ? `${s.nom} s'ouvre : un nouveau lieu à explorer.` : "Le lieu est à moitié exploré.") : m === 1 ? `Encore ${Math.max(0, paliersLieu(t, c)[2] - empreintesDuLieu(t, c))} empreintes pour l'argent${s ? ` : ${s.nom} s'ouvrira` : ""}.` : "Le lieu est terminé.",
            visuel: `<div class="fete-visuel medaille-fete">${medailleSvg(m)}</div>` }), 900);   // après la fête de l’étape
  }
}
// Une fois, au chargement : les lieux ouverts par l'ancienne règle dans un territoire déjà joué restent ouverts.
function migrerLieuxR133() {
  if (!suivi || suivi.lieuxR133) return;
  suivi.lieuxOuverts = suivi.lieuxOuverts || {};
  for (const t of (typeof tousLesTerritoires === "function" ? tousLesTerritoires() : [])) {
    if (!aDesLieux(t) || empreintesTerritoire(t) <= 0) continue;
    const garder = lieuxDe(t).filter(c => empreintesTerritoire(t) >= seuilLieu(c)).map(c => c.nom);
    if (garder.length) suivi.lieuxOuverts[t] = garder;
  }
  suivi.medaillesLieux = suivi.medaillesLieux || {};      // les médailles déjà acquises ne font pas de fête
  for (const c of (typeof CHAPITRES !== "undefined" ? CHAPITRES : [])) if (estLieu(c)) {
    const m = medailleLieu(c.territoire, c); if (m) suivi.medaillesLieux[c.territoire + "|" + c.nom] = m; }
  suivi.lieuxR133 = true;
  sauvegarder();
}

let memoExp = null;
function toutesExpeditions() {
  if (memoExp) return memoExp;
  const parNom = new Map(ESPECES.map(e => [e.nom_courant, e]));
  memoExp = (typeof EXPEDITIONS !== "undefined" ? EXPEDITIONS : []).map(x => ({ ...x,
    liste: x.especes.map(n => parNom.get(n)).filter(Boolean) })).filter(x => x.liste.length);   // étape 293 : une espèce sans photo y reste (silhouette, « photo à venir »)
  return memoExp;
}
// Étape R239b (36.03, lenteurs) : ces listes ne dépendent que des données ; rangées une fois (copie rendue à chaque appel)
const memoExpTerr = new Map(), memoExpId = new Map();
function expeditionsDe(t) {
  // Étape R268 (40.02) : dans l'ordre du chemin (rang, sinon ordre) ; l'ordre reste l'identifiant (id = territoire|ordre)
  if (!memoExpTerr.has(t)) memoExpTerr.set(t, toutesExpeditions().filter(x => x.territoire === t).sort((a, b) => (a.rang || a.ordre) - (b.rang || b.ordre) || a.ordre - b.ordre));
  return memoExpTerr.get(t).slice();
}
function expeditionParId(id) {
  if (!memoExpId.size) for (const x of toutesExpeditions()) if (!memoExpId.has(x.id)) memoExpId.set(x.id, x);
  return memoExpId.get(id) || null;
}

// ---- Les étapes ----
function champsPossibles(e) { return questionsPossibles(e).map(q => q.champ); }
// Étape 288 : les champs possibles, cri compris même si le son n'a pas encore été demandé
function champsAvecCri(e) {
  const avant = avecCriQuandMeme; avecCriQuandMeme = true;
  const l = champsPossibles(e); avecCriQuandMeme = avant;
  return l;
}
// ---- Étape 288 : les traits d'allure PARLANTS d'une espèce ----
// Un trait est parlant s'il distingue l'espèce : part des espèces de sa famille (même onglet) qui ont une autre valeur,
// + 0,5 s'il la distingue d'un de ses sosies (« À ne pas confondre »). On garde ceux qui dépassent SEUIL_PERTINENCE,
// du plus parlant au moins parlant. (Un trait que toute la famille partage — 6 pattes pour un insecte — ne sort pas.)
const memoAllure = new Map();
// Le poids d'un trait : ce qui se voit d'abord sur le terrain (1), puis les détails (0,7), puis les petits détails (0,4)
const POIDS_TRAITS = {
  couleur_dominante: 1, robe: 1, bec_forme: 1, ornement_tete: 1, oreilles_forme: 1, oreilles_taille: 1, queue_forme: 1, cornes_bois_forme: 1,
  poil_longueur: 1, silhouette: 1, corps_forme: 1, antennes_forme: 1, ailes_repos: 1, bec_couleur: 1, coquille: 1,
  ventre_couleur: 0.7, pattes_type: 0.7, museau_forme: 0.7, queue_poisson: 0.7, nageoires_dos: 0.7, barbillons: 0.7,
  queue_adulte: 0.7, peau_texture: 0.7, pattes_arriere: 0.7, ailes_visibles: 0.7, pupille_forme: 0.7, ecailles_corps: 0.7,
  pattes_aspect: 0.4, yeux_couleur: 0.4, doigts_disposition: 0.4, bouche_type: 0.4, bouche_position: 0.4,
  difference_male_femelle: 0.4, tete_ecailles: 0.4, ecailles_taille: 0.4, pattes_nombre: 0.4,
};
// Deux traits sur la même partie du corps : on n'en garde qu'un à l'étape 1 (le plus parlant)
const PARTIES_DU_CORPS = { oreilles_forme: "oreilles", oreilles_taille: "oreilles", ailes_visibles: "ailes", ailes_repos: "ailes", queue_forme: "queue", queue_adulte: "queue", queue_poisson: "queue",
  bouche_type: "bouche", bouche_position: "bouche", ecailles_corps: "ecailles", ecailles_taille: "ecailles", tete_ecailles: "ecailles" };
function lireTrait(q, e) {
  const v = q.lecture ? q.lecture(e) : e[q.champ];
  return Array.isArray(v) ? v.join(";") : String(v === undefined || v === null ? "" : v).toLowerCase().trim();
}
// Un trait parlant distingue l'espèce de ses proches : la part des espèces de son ORDRE (même onglet) qui ont une autre valeur,
// et celle de toute sa famille (l'onglet), à parts égales ; + 0,5 s'il la distingue d'un de ses sosies ; le tout × le poids du trait.
// « Aucune différence visible » entre mâle et femelle n'est jamais un trait parlant.
// Étape R156 (08/11, choix d'Aubin) : un coquillage dont la couleur varie (huîtres, coque, bigorneau, patelle…) n'a plus de
// question de couleur dans les expéditions (étape 1 ni Approfondir) : la réponse était presque toujours « Gris » ou « Brun »,
// face à des couleurs vives, trop facile et répétitif. Les limaces gardent la leur. La question reste possible hors expédition
// (Rencontre depuis la fiche), pour que rien ne recule sur la fiche.
function coquillageCouleurVariable(e) {
  return e.onglet === "Mollusques" && !/^(Limace|Grande loche)/.test(e.nom_courant) && couleurVariable(e);
}
function traitsAllure(e, limite = NB_TRAITS_ALLURE, seuil = SEUIL_PERTINENCE) {   // étape ET1 : limite = combien de premiers traits évitent deux fois la même partie du corps ; R347 : seuil (0 = tous les traits, du plus parlant au moins parlant)
  const cle = limite + "|" + seuil + "|" + e.nom_courant;
  if (memoAllure.has(cle)) return memoAllure.get(cle).slice();
  const portrait = new Set(QUESTIONS_PORTRAIT.map(q => q.champ));
  const famille = ESPECES.filter(o => o !== e && o.onglet === e.onglet);
  const proches = famille.filter(o => o.ordre && o.ordre === e.ordre);
  const sosies = sosiesDe(e);
  const part = (liste, q, v) => { const l = liste.filter(o => estRenseigne(q.valeur(o)) && q.valeur(o) !== "NA");
                                  return l.length ? l.filter(o => lireTrait(q, o) !== v).length / l.length : null; };
  const notes = champsPossibles(e).filter(c => portrait.has(c) && !TRAITS_PEU_PARLANTS.includes(c))
    .filter(c => !(c === "couleur_dominante" && coquillageCouleurVariable(e))).map(c => {   // étape R156
    const q = QUESTIONS.find(x => x.champ === c), v = lireTrait(q, e);
    if (c === "difference_male_femelle" && /aucune/.test(v)) return { c, note: 0 };
    const pf = part(famille, q, v) || 0, po = part(proches, q, v);
    const bonus = sosies.some(o => estRenseigne(q.valeur(o)) && q.valeur(o) !== "NA" && lireTrait(q, o) !== v) ? 0.5 : 0;
    return { c, note: ((po === null ? pf : (pf + po) / 2) + bonus) * (POIDS_TRAITS[c] || 0.7) };
  }).filter(x => x.note >= seuil).sort((a, b) => b.note - a.note);
  const pris = [], parties = new Set();
  for (const x of notes) {                         // une seule question par partie du corps dans les premiers traits
    const p = PARTIES_DU_CORPS[x.c];
    if (p && parties.has(p) && pris.length < limite) continue;
    if (p) parties.add(p);
    pris.push(x.c);
  }
  memoAllure.set(cle, pris);
  return pris.slice();
}
// ---- Étape RF6 (11/11, choix d'Aubin « A · Seulement un détail ») : la question d'allure de la Rencontre complète porte
//   sur UN DÉTAIL (œil, pattes, couleur du bec, queue, oreilles, ornement de tête, antennes, cornes…), jamais sur l'ensemble
//   qu'on voit d'un coup d'œil sur la photo (couleur dominante, aspect de la robe, forme du corps, forme du bec, silhouette).
//   L'ensemble est MONTRÉ en pictogrammes quand la photo est reconnue (choix « a », note d'Aubin : « on reprend l'ensemble
//   des pictos à ce moment-là »). Une espèce sans détail à poser n'a pas de question d'allure (choix « a »).
const TRAITS_ENSEMBLE = ["couleur_dominante", "robe", "corps_forme", "bec_forme", "silhouette"];
function traitDetailAncien(e) { return traitsAllure(e).find(c => !TRAITS_ENSEMBLE.includes(c) && c !== "museau_forme") || null; }   // museau : un indice, pas une question (R181)
// Étape E2-5 (15/11, choix d'Aubin « A » ; décision du 14/11 « faire porter la question d'allure sur un repère ») : la question
//   d'allure de la Rencontre est prise, parmi les détails parlants, sur une partie du corps dont parle la carte « Pour la
//   reconnaître » (forme de la photo principale). Sans carte, ou sans détail sur une de ses parties : comme avant.
//   Rien ne recule : une espèce dont l'étape 1 était faite avant E2-5 le reste (etape1AvantE25, especeFaite).
const TRAIT_SUIT_CARTE = true;
const PARTIES_DES_TRAITS = { cornes_bois_forme: ["tete"], queue_forme: ["queue"], oreilles_forme: ["oreilles"], oreilles_taille: ["oreilles"],
  poil_longueur: ["dos", "corps"], pattes_aspect: ["pattes"], pattes_type: ["pattes"], pattes_arriere: ["pattes"], doigts_disposition: ["pattes"],
  ornement_tete: ["tete", "calotte"], bec_couleur: ["bec"], yeux_couleur: ["oeil"], pupille_forme: ["oeil"], ventre_couleur: ["ventre", "poitrine"],
  peau_texture: ["dos", "corps"], ecailles_corps: ["corps", "dos"], ecailles_taille: ["corps", "dos"], tete_ecailles: ["tete"],
  nageoires_dos: ["nageoire_dos"], queue_poisson: ["nageoire_queue", "queue"], bouche_position: ["bouche"], bouche_type: ["bouche"],
  barbillons: ["bouche", "museau"], antennes_forme: ["antennes"], ailes_visibles: ["ailes", "ailes_avant"], ailes_repos: ["ailes", "ailes_avant"] };
let traitCarteEteint = false;   // vrai pendant le calcul de la liste « rien ne recule »
// Étape R262 (lenteurs) : le résultat ne dépend que des repères de l'espèce (et du mode test) : gardé en mémoire
const memoPartiesCarte = new Map();
function partiesDeLaCarte(e) {
  if (typeof reperesDe !== "function") return calculerPartiesDeLaCarte(e);   // repères pas encore chargés (23 vient après) : rien en mémoire
  const cle = (typeof modeTestReperes === "function" && modeTestReperes() ? "t|" : "j|") + e.nom_courant;
  if (memoPartiesCarte.has(cle)) return memoPartiesCarte.get(cle);
  const res = calculerPartiesDeLaCarte(e);
  memoPartiesCarte.set(cle, res);
  return res;
}
function calculerPartiesDeLaCarte(e) {
  const r = typeof reperesDe === "function" ? reperesDe(e) : null;
  if (!r) return null;
  const l = typeof reperesPourForme === "function" ? reperesPourForme(r, formePourPhoto(r, "")) : r.reperes;
  const parties = new Set(l.map(x => x.partie).filter(p => p && p !== "NA"));
  // les mots du repère comptent aussi (« Grands bois très ramifiés » parle de la tête même sans partie dessinée)
  for (const x of l) for (const [re, p] of MOTS_DES_PARTIES) if (re.test(String(x.texte || ""))) parties.add(p);
  return parties;
}
const MOTS_DES_PARTIES = [[/\bbois\b|corne/i, "tete"], [/huppe|aigrette|crête|plumet/i, "tete"], [/oreille/i, "oreilles"], [/\bœil|\byeux|\boeil|iris|pupille/i, "oeil"],
  [/patte|doigt/i, "pattes"], [/queue/i, "queue"], [/\bbec\b/i, "bec"], [/\bailes?\b|élytre/i, "ailes"], [/antenne/i, "antennes"],
  [/ventre|dessous/i, "ventre"], [/barbillon/i, "bouche"], [/nageoire dorsale/i, "nageoire_dos"]];
// ---- Étape R272 (test du 19/11, n° 6, choix 2A d'Aubin) : la question de détail n'est posée que si la carte « Pour la
//   reconnaître » le dit, avec les mots de la réponse (« Bec jaune » sur la carte → « De quelle couleur est son bec ? Jaune »).
//   Avant : il suffisait que la carte parle de la même partie du corps (pigeon ramier : carte « Bec rosé, bout jaune »,
//   réponse attendue « Multicolore »), et sans carte on gardait l'ancien choix. Maintenant, sinon : pas de question de détail.
//   Rien ne recule : une espèce dont l'étape 1 était faite avant R272 le reste (etape1AvantR272, especeFaite).
const TRAIT_MEMES_MOTS = true;
let traitMotsEteint = false;   // vrai pendant le calcul de la liste « rien ne recule » (règle d'avant R272)
// Le mot qui doit figurer dans le repère pour qu'il parle bien de ce trait (« pattes courtes » ne dit rien du poil)
const NOMS_DES_TRAITS = { cornes_bois_forme: /\bbois\b|corne/, queue_forme: /queue/, oreilles_forme: /oreille/, oreilles_taille: /oreille/,
  poil_longueur: /poil|pelage|piquant|fourrure/, pattes_aspect: /patte/, pattes_type: /patte|doigt|griffe|sabot/, pattes_arriere: /patte/,
  doigts_disposition: /doigt/, bec_couleur: /\bbec\b/, yeux_couleur: /\boeil|\byeux|iris/, pupille_forme: /pupille/, ventre_couleur: /ventre|dessous/,
  peau_texture: /peau/, ecailles_corps: /ecaille/, ecailles_taille: /ecaille/, tete_ecailles: /ecaille|plaque/, nageoires_dos: /nageoire/,
  queue_poisson: /queue/, bouche_position: /bouche/, bouche_type: /bouche/, barbillons: /barbillon/, antennes_forme: /antenne/,
  ailes_visibles: /\bailes?\b|elytre/, ailes_repos: /\bailes?\b|elytre/ };
const TRAITS_DE_COULEUR = ["bec_couleur", "yeux_couleur", "ventre_couleur", "pattes_aspect"];
const MOTS_VIDES_TRAIT = new Set(["en", "et", "a", "de", "du", "des", "la", "le", "les", "un", "une", "ou", "au", "aux", "sur"]);
function sansAccentMin(t) { return String(t).replace(/œ/g, "oe").replace(/Œ/g, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function racineMot(m) { return m.replace(/(es|e|s|x)$/, ""); }
// Le repère dit-il la réponse ? Tous les mots de la réponse s'y retrouvent (au pluriel ou au féminin près), sans négation
//   (« sans huppe »), et pas dans un mot composé (« gris-bleu » ne dit pas « Gris ») ni dans une fourchette de couleurs (« jaune à orange »).
function repereDitLaReponse(texte, reponse, champ) {
  const t = sansAccentMin(texte);
  const nom = NOMS_DES_TRAITS[champ];
  if (nom && !nom.test(t)) return false;
  if (/\b(sans|pas de|pas d|ni|aucun|aucune)\b/.test(t)) return false;
  const C = "(jaune|orange|rouge|brun|noir|gris|blanc|rose|vert|bleu|roux|sombre|clair)";
  if (TRAITS_DE_COULEUR.includes(champ) && new RegExp(C + "[a-z]*\\s+(a|ou)\\s+" + C).test(t)) return false;
  const simples = t.split(/[^a-z-]+/).filter(m => m && !m.includes("-")).map(racineMot);
  const mots = sansAccentMin(reponse).split(/[^a-z-]+/).filter(m => m && !MOTS_VIDES_TRAIT.has(m)).map(racineMot);
  if (!mots.length) return false;
  return mots.every(r => simples.some(s => s === r || (r.length >= 4 && s.length >= 4 && (s.startsWith(r) || r.startsWith(s)) && Math.abs(s.length - r.length) <= 1)));
}
// Le premier détail parlant que la carte dit avec les mots de la réponse (ou rien)
const memoTraitDit = new Map();
function traitDitParLaCarte(e) {
  if (typeof reperesDe !== "function") return null;   // repères pas encore chargés (23 vient après) : rien en mémoire
  const cle = (typeof modeTestReperes === "function" && modeTestReperes() ? "t|" : "j|") + e.nom_courant;
  if (memoTraitDit.has(cle)) return memoTraitDit.get(cle);
  let res = null;
  const r = reperesDe(e);
  if (r) {
    const l = typeof reperesPourForme === "function" ? reperesPourForme(r, formePourPhoto(r, "")) : r.reperes;
    for (const c of traitsAllure(e)) {
      if (TRAITS_ENSEMBLE.includes(c) || c === "museau_forme" || !PARTIES_DES_TRAITS[c]) continue;
      const q = QUESTIONS.find(x => x.champ === c), ps = PARTIES_DES_TRAITS[c];
      const v = q ? q.valeur(e) : null;
      if (!estRenseigne(v) || String(v).startsWith("NA")) continue;
      const surLaPartie = l.filter(x => ps.includes(x.partie) || MOTS_DES_PARTIES.some(([re, p]) => ps.includes(p) && re.test(String(x.texte || ""))));
      if (surLaPartie.some(x => repereDitLaReponse(x.texte, v, c))) { res = c; break; }
    }
  }
  memoTraitDit.set(cle, res);
  return res;
}
function etape1AvantR272() {
  if (!suivi) return new Set();
  // Tant que les repères ne sont pas chargés, la liste ne peut pas être calculée juste (et la nouvelle règle ne demande alors aucun détail)
  if (!suivi.etape1R272 && typeof reperesDe !== "function") return new Set();
  if (!suivi.etape1R272) {
    traitMotsEteint = true;
    try { suivi.etape1R272 = ESPECES.filter(e => estIdentifiee(e) && calculerEspeceFaite(e, 1)).map(e => e.nom_courant); }
    finally { traitMotsEteint = false; }
    sauvegarder();
  }
  if (!etape1AvantR272.cache || etape1AvantR272.cache.src !== suivi.etape1R272) { etape1AvantR272.cache = new Set(suivi.etape1R272); etape1AvantR272.cache.src = suivi.etape1R272; }
  return etape1AvantR272.cache;
}
function traitDetail(e) {
  const ancien = traitDetailAncien(e);
  if (!TRAIT_SUIT_CARTE || traitCarteEteint || !ancien) return ancien;
  if (TRAIT_MEMES_MOTS && !traitMotsEteint) return traitDitParLaCarte(e);   // R272 (choix 2A)
  const parties = partiesDeLaCarte(e);
  if (!parties || !parties.size) return ancien;
  const surLaCarte = traitsAllure(e).find(c => !TRAITS_ENSEMBLE.includes(c) && c !== "museau_forme" && (PARTIES_DES_TRAITS[c] || []).some(p => parties.has(p)));
  return surLaCarte || ancien;
}
function etape1AvantE25() {
  if (!suivi) return new Set();
  if (!suivi.etape1E25) {
    traitCarteEteint = true;
    try { suivi.etape1E25 = ESPECES.filter(e => estIdentifiee(e) && especeFaite(e, 1)).map(e => e.nom_courant); }
    finally { traitCarteEteint = false; }
    sauvegarder();
  }
  if (!etape1AvantE25.cache || etape1AvantE25.cache.src !== suivi.etape1E25) { etape1AvantE25.cache = new Set(suivi.etape1E25); etape1AvantE25.cache.src = suivi.etape1E25; }
  return etape1AvantE25.cache;
}
function traitsEtape1(e) {
  if (!RENCONTRE_COMPLETE) return traitsAllure(e).slice(0, NB_TRAITS_ALLURE);
  const d = traitDetail(e);
  return d ? [d] : [];
}
// Étape R262 (lenteurs) : pour les étapes 1 à 3, la liste ne dépend que des données de l'espèce et des réglages (son,
//   cri « quand même », règle d'avant E2-5, mode test des repères) : elle est gardée en mémoire. Elle était recalculée
//   des milliers de fois à chaque page (Profil, Carte, Encyclopédie, territoire). L'étape 4 (Approfondir) dépend de ce
//   que le joueur a trouvé : toujours recalculée.
const memoChampsEtape = new Map();
function champsEtape(e, k) {
  if (k === 4 || typeof reperesDe !== "function") return calculerChampsEtape(e, k);   // repères pas encore chargés : rien en mémoire
  const cle = k + "|" + (sonActif ? 1 : 0) + (avecCriQuandMeme ? 1 : 0) + (traitCarteEteint ? 1 : 0) + (traitMotsEteint ? 1 : 0)
            + (typeof modeTestReperes === "function" && modeTestReperes() ? 1 : 0) + "|" + e.nom_courant;
  let l = memoChampsEtape.get(cle);
  if (!l) { l = calculerChampsEtape(e, k); memoChampsEtape.set(cle, l); }
  return l.slice();
}
function calculerChampsEtape(e, k) {
  if (k === 1) {                                    // étape 288 : la Rencontre physique
    const possibles = champsAvecCri(e);
    const sens = ["cri_son", "empreinte_nom"].filter(c => possibles.includes(c));
    return [IDENTIFICATION, ...traitsEtape1(e), ...sens];   // RF6 : un détail, pas l'ensemble
  }
  const possibles = champsPossibles(e);
  const vie = possibles.filter(c => CHAMPS_MODE_DE_VIE.includes(c));
  const repro = possibles.filter(c => CHAMPS_REPRODUCTION.includes(c));          // étape R128
  if (k === 2) return [...vie, ...repro];
  if (k === 4) {
    // Étape R167 (08/11, Revoir 13, choix d'Aubin « option 1 ») : des étapes PAR THÈME. Étape 1 = l'allure, étape 2 = la vie,
    //   Approfondir = ce qui ne se voit pas : mesures, liens (ce qu'elle mange, qui la mange), noms, statut… Avant (R128),
    //   Approfondir reprenait aussi les traits d'allure et de vie que les étapes 1 et 2 n'avaient pas tirés : « on retrouve
    //   presque la même chose dans les trois ». Ces caractéristiques ne sont pas perdues : jeu « Compléter le carnet » (16),
    //   défi du jour « Découvrir N choses nouvelles », fiche de l'espèce, autres expéditions de l'espèce.
    //   Seule exception : un trait manqué à l'étape 1 revient ici (R146), posé mais pas exigé.
    return [...possibles.filter(c => CHIFFRES_APPROFONDIR.includes(c)), ...possibles.filter(c => CHAMPS_LIENS.includes(c)),
            ...possibles.filter(c => CHAMPS_APPROFONDIR_PLUS.includes(c)),
            ...champsRequis(e, 1).filter(c => c !== IDENTIFICATION && nbBonnes(e, c) === 0)];   // étape R132 : traits manqués à l'étape 1
  }
  const liens = possibles.filter(c => CHAMPS_LIENS.includes(c));
  return liens.length ? liens : vie;                 // une espèce sans liens connus : le reste de son mode de vie
}
// Étape 288 : ce qui compte pour finir l'étape 1 — la photo et les traits physiques, SANS le cri
// (le cri est posé quand le son est là, mais il ne bloque jamais : on peut jouer sans le son).
function champsRequis(e, k) {
  if (k === 1 && RENCONTRE_TROIS_TEMPS && suivi && suivi.tempsRencontre && e.nom_courant in suivi.tempsRencontre) {
    // Étape R282 : une fois sa Rencontre faite, l'étape 1 demande la photo et la question de SON temps (le détail ou
    //   l'empreinte ; le cri n'a jamais été exigé). Ce que la Rencontre n'a pas montré (cri, empreinte, détail d'une autre
    //   espèce) n'est pas exigé : il reste dans la fiche, À l'oreille et « Me tester ». Avant la Rencontre : la règle d'avant.
    //   Rien ne recule : la liste ne peut que raccourcir.
    const t = suivi.tempsRencontre[e.nom_courant];
    return [IDENTIFICATION, ...(t && t !== "cri_son" && champsEtape(e, 1).includes(t) ? [t] : [])];
  }
  if (k === 1) return champsEtape(e, 1).filter(c => c !== "cri_son");
  if (k === 4) return casesFamiliere(e);          // étape R346 : toutes les cases de ses chapitres (avant, R167 : les sujets d'Approfondir)
  return champsEtape(e, k);
}
// Étape R346 (choix d'Aubin du 28/11 : « Tous ses chapitres ») : « Familière » (étape 4) = TOUS les chapitres de sa page
//   complets (Sa vie · Ses chiffres · Son année · Son avenir, ceux qu'elle a ; 38_chapitres.js). Avant (R128 à R345) : un quota
//   tiré des « sujets » d'Approfondir (quotaApprofondir, sujetsApprof : retirés, archive Carnet_17_expeditions_avant_etapeR346.js).
//   Rien ne recule : une espèce déjà familière (palier gardé dans progression[nom].medailleMax, 02) le reste (calculerEspeceFaite).
// Étape R167 : rien ne recule — une espèce déjà « Familière » avec les règles d'avant (réserve R128) le reste.
//   La liste est calculée une fois, avec les règles d'avant, et gardée dans la sauvegarde (suivi.approfondiAvantR167).
function ancienRequisApprofondir(e) {
  const possibles = champsPossibles(e);
  const vie = possibles.filter(c => CHAMPS_MODE_DE_VIE.includes(c)), repro = possibles.filter(c => CHAMPS_REPRODUCTION.includes(c));
  const tous = [...traitsAllure(e).slice(NB_TRAITS_ALLURE), ...possibles.filter(c => CHIFFRES_APPROFONDIR.includes(c)),
                ...vie, ...repro, ...possibles.filter(c => CHAMPS_LIENS.includes(c)), ...possibles.filter(c => CHAMPS_APPROFONDIR_PLUS.includes(c))];
  const exigesAvant = traitsAllure(e, NB_TRAITS_ALLURE_AVANT).slice(NB_TRAITS_ALLURE_AVANT), traits = traitsAllure(e);
  const requis = tous.filter(c => !traits.includes(c) || exigesAvant.includes(c));
  const ajoutes = new Set([...CHAMPS_REPRODUCTION, ...CHAMPS_APPROFONDIR_PLUS]), etape1 = new Set(champsEtape(e, 1));
  return { requis, quota: requis.filter(c => !ajoutes.has(c) && !etape1.has(c)).length };
}
function approfondiesAvantR167() {
  if (!suivi) return new Set();
  if (!suivi.approfondiAvantR167) {
    suivi.approfondiAvantR167 = ESPECES.filter(e => estIdentifiee(e)).filter(e => {
      const a = ancienRequisApprofondir(e);
      return a.requis.length && a.requis.filter(c => nbBonnes(e, c) >= 1).length >= Math.min(a.requis.length, a.quota);
    }).map(e => e.nom_courant);
  }
  const c = approfondiesAvantR167.cache;
  if (!c || c.src !== suivi.approfondiAvantR167) { approfondiesAvantR167.cache = new Set(suivi.approfondiAvantR167); approfondiesAvantR167.cache.src = suivi.approfondiAvantR167; }
  return approfondiesAvantR167.cache;
}
function butEspece(e, k) {
  const champs = champsRequis(e, k);
  if (k === 1) return champs.length;                   // étape R132 : la photo et tous ses traits (avant : une erreur permise)
  if (k === 4) return champs.length;                 // étape R346 : tous ses chapitres (R128 à R345 : un quota)
  if (k === 2) return Math.min(2, champs.length);    // étape 288 : 2 traits de vie (au lieu de 3)
  return CHAMPS_LIENS.some(c => champs.includes(c)) ? champs.length : Math.min(champs.length, 5);   // sans liens : 5 traits de vie
}
function trouvesEspece(e, k) { return champsRequis(e, k).filter(c => c === IDENTIFICATION ? estIdentifiee(e) : nbBonnes(e, c) >= 1).length; }
// Étape RF6 : rien ne recule — les espèces dont l'étape 1 était faite avec l'ancien trait (l'ensemble) le restent
function etape1AvantRF6() {
  if (!suivi) return new Set();
  if (!suivi.etape1RF6) {
    suivi.etape1RF6 = ESPECES.filter(e => estIdentifiee(e)).filter(e => {
      const possibles = champsAvecCri(e);
      const ancien = [...traitsAllure(e).slice(0, NB_TRAITS_ALLURE), ...["empreinte_nom"].filter(c => possibles.includes(c))];
      return ancien.every(c => nbBonnes(e, c) >= 1);
    }).map(e => e.nom_courant);
    sauvegarder();
  }
  if (!etape1AvantRF6.cache || etape1AvantRF6.cache.src !== suivi.etape1RF6) {
    etape1AvantRF6.cache = new Set(suivi.etape1RF6); etape1AvantRF6.cache.src = suivi.etape1RF6;
  }
  return etape1AvantRF6.cache;
}
// Étape R262 (lenteurs) : pendant le dessin d'une page (memoPage, 02_progression.js), la réponse est gardée : une page
//   la demandait plusieurs fois pour chaque espèce. Hors dessin d'une page (pendant une partie), toujours recalculée.
function especeFaite(e, k) {
  if (!memoPage || traitCarteEteint || traitMotsEteint) return calculerEspeceFaite(e, k);
  const cle = "f" + k + "|" + e.nom_courant;
  let v = memoPage.get(cle);
  if (v === undefined) { v = calculerEspeceFaite(e, k); memoPage.set(cle, v); }
  return v;
}
function calculerEspeceFaite(e, k) {
  if (k === 2 && typeof especeComprise === "function" && especeComprise(e)) return true;   // étape E2-3 : comprise à l'étape 2 « Ensemble »
  if (k === 1 && RENCONTRE_COMPLETE && estIdentifiee(e) && etape1AvantRF6().has(e.nom_courant)) return true;   // étape RF6 : rien ne recule
  if (k === 1 && TRAIT_SUIT_CARTE && !traitCarteEteint && estIdentifiee(e) && etape1AvantE25().has(e.nom_courant)) return true;   // étape E2-5 : rien ne recule
  if (k === 1 && TRAIT_MEMES_MOTS && !traitMotsEteint && !traitCarteEteint && estIdentifiee(e) && etape1AvantR272().has(e.nom_courant)) return true;   // étape R272 : rien ne recule
  if (k === 1 && estIdentifiee(e) && etape1Acquises().has(e.nom_courant)) return true;   // étape R132 : rien ne recule
  if (k === 4 && approfondiesAvantR167().has(e.nom_courant)) return true;                // étape R167 : rien ne recule
  if (k === 4 && estIdentifiee(e) && progression[e.nom_courant] && progression[e.nom_courant].medailleMax >= 3) return true;   // étape R346 : déjà familière, elle le reste
  if (k === 1 && estIdentifiee(e) && suivi && suivi.etape1Passees && suivi.etape1Passees.includes(e.nom_courant)) return true;   // étape R146
  if (k === 1 && estIdentifiee(e) && suivi && suivi.reconnuesDefi && suivi.reconnuesDefi.includes(e.nom_courant)) return true;   // étape E2-8 : reconnue par un défi « Me tester »
  if (k === 4 && suivi && suivi.approfondiesDefi && suivi.approfondiesDefi.includes(e.nom_courant)) return true;   // étape R250 : connue par cœur par « Me tester » d'Approfondir
  return (k !== 1 || estIdentifiee(e)) && trouvesEspece(e, k) >= butEspece(e, k);
}
// Étape R132 (05/11, choix de l'utilisateur « 2 bis ») : à l'étape 1, tout ce qui est demandé doit être trouvé (plus d'erreur
// permise). Un trait manqué (même après sa reprise) revient seul, à la fin de l'étape (« Revoir les traits manqués »),
// jamais toute la Rencontre. Les espèces déjà validées avec une erreur avant R132 le restent (liste gardée dans la sauvegarde) ;
// leur trait manqué revient dans Approfondir.
function etape1Acquises() {
  if (!suivi) return new Set();
  if (!suivi.etape1R132) {
    suivi.etape1R132 = ESPECES.filter(e => estIdentifiee(e)).filter(e => {
      const n = champsRequis(e, 1).length, t = trouvesEspece(e, 1);
      return t < n && t >= Math.max(1, n - 1);
    }).map(e => e.nom_courant);
  }
  if (!etape1Acquises.cache || etape1Acquises.cache.src !== suivi.etape1R132) {
    etape1Acquises.cache = new Set(suivi.etape1R132); etape1Acquises.cache.src = suivi.etape1R132;
  }
  return etape1Acquises.cache;
}
// Les espèces déjà rencontrées dans cette expédition à qui il manque encore quelque chose
function tentees(x) { return (suivi && suivi.expTentees && suivi.expTentees[x.id]) || []; }
function estTentee(x, e) { return tentees(x).includes(e.nom_courant); }
// Étape R146 (07/11/2026, choix d'Aubin : « un joueur qui bloque peut enchaîner longtemps les Revoir la chose manquée ») :
// au plus 2 rattrapages par espèce et par expédition. Le 1er pose la question normale ; le 2e ne propose que 2 réponses
// (la bonne et un piège ; pas de ligne de rappel, choix d'Aubin). Si c'est encore raté, l'espèce compte pour avancer
// (l'étape 2 s'ouvre), mais le trait reste « à trouver » : sa case reste vide et il revient dans Approfondir (comme en R132).
// Sauvegarde : suivi.expRattrapages[id][espèce] = tours faits ; suivi.etape1Passees = espèces passées ainsi.
const RATTRAPAGES_MAX = 2;
function toursRattrapage(x, e) { return (suivi && suivi.expRattrapages && suivi.expRattrapages[x.id] && suivi.expRattrapages[x.id][e.nom_courant]) || 0; }
function questionAidee(e) {
  if (!defi || !defi.expedition || !defi.expedition.rattrapage) return false;
  const x = expeditionParId(defi.expedition.id);
  return !!x && toursRattrapage(x, e) >= RATTRAPAGES_MAX - 1;
}
// Étape 316 (27/10, choix de l'utilisateur « option 2 ») : ce qu'on sait d'une espèce compte dans tout le jeu, mais une
// expédition ne donne ses empreintes que si le joueur l'a parcourue. Une espèce déjà connue ailleurs (autre territoire,
// Rencontre depuis l'encyclopédie, Plus de jeux) doit être « revue » dans l'expédition : sa photo reconnue dans une courte
// révision (une question par espèce). Une espèce sans photo libre compte d'office. Sauvegarde : suivi.expRevues[id].
function revuesExp(x) {
  if (!suivi) return [];
  if (suivi.expRevuesV !== 316) {                     // une seule fois : les expéditions déjà lancées gardent leur acquis
    suivi.expRevuesV = 316; suivi.expRevues = suivi.expRevues || {};
    for (const y of EXPEDITIONS) if (suivi.expLancees && suivi.expLancees[y.id])
      suivi.expRevues[y.id] = [...new Set([...(suivi.expRevues[y.id] || []), ...y.especes.filter(n => { const e = ESPECES.find(z => z.nom_courant === n); return e && especeFaite(e, 1); })])];
    sauvegarder();
  }
  return (suivi.expRevues && suivi.expRevues[x.id]) || [];
}
function estRevue(x, e) { return !estRenseigne(e.photo) || revuesExp(x).includes(e.nom_courant); }
function marquerRevue(id, e) {
  if (!suivi) return;
  suivi.expRevues = suivi.expRevues || {};
  const l = suivi.expRevues[id] = suivi.expRevues[id] || [];
  if (!l.includes(e.nom_courant)) { l.push(e.nom_courant); sauvegarder(); }
}
function faiteDans(x, e, k) { return (especeFaite(e, k) && (k !== 1 || estRevue(x, e))) || (typeof gardeR288 === "function" && gardeR288(x, e, k)); }   // R288 : une espèce arrivée dans une expédition déjà faite y compte comme faite
function avanceeEtape(x, k) { const faites = x.liste.filter(e => faiteDans(x, e, k)).length; return { faites, total: x.liste.length }; }
function etapeFinieSansLiens(x, k) { return k >= 1 && k <= NB_ETAPES && (k === 1 || etapeFinieSansLiens(x, k - 1)) && x.liste.every(e => faiteDans(x, e, k)); }
// Étape RF3 : avec la Rencontre complète, l'étape 2 « Leurs liens » est finie quand leur vie est connue ET que leurs liens ont été vus
//   (une expédition sans lien à poser : comme avant). Rien ne recule : une expédition finie avant RF3 le reste (liensOk).
function etapeFinie(x, k) {
  // Étape R337 (37_simplifier.js) : dans la nouvelle formule, une expédition validée compte pour ses deux étapes
  if (k === 1 || k === 2) return expeditionValidee(x);   // R342 : la seule formule (37) ; plus d'étape « Ensemble » à jouer
  // Étape E2-3 (15/11) : la nouvelle étape 2 « Ensemble, dans ce lieu » (26_ensemble.js) ; l'ancienne règle reste ci-dessous
  if (k === 2 && typeof ETAPE2_ENSEMBLE !== "undefined" && ETAPE2_ENSEMBLE) return etapeFinie(x, 1) && etape2EnsembleFinie(x);
  return etapeFinieAncienne(x, k);
}
function etapeFinieAncienne(x, k) {
  if (k === 2 && RENCONTRE_COMPLETE && typeof migrerLiensRF3 === "function") migrerLiensRF3();   // avant tout calcul (sinon une expédition finie ensuite serait prise pour ancienne)
  return etapeFinieSansLiens(x, k) && (k !== 2 || !RENCONTRE_COMPLETE || typeof liensOk !== "function" || liensOk(x));
}
function approfondie(x) { return x.liste.every(e => especeFaite(e, 4) || (typeof gardeR288 === "function" && gardeR288(x, e, 4))); }   // étape 288 ; R288 : rien ne recule
// Étape R131 (05/11, choix de l'utilisateur, option 1) : « Terminée » dit aussi ce qu'il reste dans Approfondir (facultatif),
// « Terminée · Approfondir 2/7 », puis « Terminée » tout court quand Approfondir est fini.
// Étape R267 (Notion 40.17, choix 10A du 19/11) : quand Approfondir est fini aussi, l'expédition est « complète »
//   (petite étoile sur le chemin du lieu, ✓ sur l'étape 3, petite fête). Approfondir reste facultatif : rien d'autre n'en dépend.
const EXPEDITION_COMPLETE = false;   // R342 : plus d'Approfondir, donc plus d'expédition « complète »
function expeditionComplete(x) { return EXPEDITION_COMPLETE && empreintesExp(x) >= NB_ETAPES && approfondie(x); }
const ETOILE_COMPLETE = `<span class="exp-etoile" aria-hidden="true">★</span>`;
function libelleTerminee(x) {
  return "Terminée";   // R342 : plus d'Approfondir (avant : « Terminée · Approfondir 2/7 », « Complète »)
}
function empreintesExp(x) { let n = 0; while (n < NB_ETAPES && etapeFinie(x, n + 1)) n++; return n; }   // le nombre d'ÉTAPES finies (0 à 2)
// Étape PR1 : les empreintes gagnées dans une expédition (la monnaie). Seulement si le joueur l'a lancée.
function gainEtape(x, k) { return k === 1 ? x.liste.length * GAIN_ESPECE : k === 2 ? GAIN_FIN_EXPEDITION : x.liste.length * GAIN_APPROFONDIR; }
function gainPrincipalMax(x) { return gainEtape(x, 1) + gainEtape(x, 2); }
// Étape R361 (Notion 57.01, choix B d'Aubin du 01/12) : le carnet ne rapporte plus que +1 par chapitre complet (38, bilanPage).
//   Une espèce devenue familière ne rapporte plus rien. Rien ne recule : les familières déjà comptées avant R361 sont gardées
//   une fois pour toutes (suivi.familieresR361 = { id d'expédition: [noms] }) et continuent de compter, ici comme dans la médaille du lieu.
//   Le relevé se fait quand tout le programme est chargé (les chapitres, 38, et les repères, 23, servent à dire « familière ») ;
//   avant ce moment, le calcul d'avant (rien ne bouge pendant le chargement).
let programmeChargeR361 = false;
function familiereAvantR361(x) { return x.liste.filter(e => faiteDans(x, e, 1) && especeFaite(e, 4)); }
function figerFamilieresR361() {
  if (!suivi || suivi.familieresR361) return;
  const g = {};
  for (const x of toutesExpeditions()) {
    if (!(expLancee(x) || empreintesExp(x) > 0)) continue;
    const l = familiereAvantR361(x).map(e => e.nom_courant);
    if (l.length) g[x.id] = l;
  }
  suivi.familieresR361 = g;
  sauvegarder();
}
document.addEventListener("DOMContentLoaded", () => { programmeChargeR361 = true; figerFamilieresR361(); });
function gainApprofondir(x) {
  if (!(expLancee(x) || empreintesExp(x) > 0)) return 0;
  if (suivi && !suivi.familieresR361) { if (programmeChargeR361) figerFamilieresR361(); else return familiereAvantR361(x).length * GAIN_APPROFONDIR; }
  return ((suivi && suivi.familieresR361 && suivi.familieresR361[x.id]) || []).length * GAIN_APPROFONDIR;
}
function gainPrincipal(x) {
  if (!(expLancee(x) || empreintesExp(x) > 0)) return 0;
  return x.liste.filter(e => faiteDans(x, e, 1)).length * GAIN_ESPECE + (etapeFinie(x, 2) ? GAIN_FIN_EXPEDITION : 0);
}
function gainExp(x) { return gainPrincipal(x) + gainApprofondir(x); }
// Le petit compteur d'une carte d'expédition : « 🐾 5 / 9 » (+ ce qu'Approfondir a rapporté)
function dessinGain(x) {
  const g = gainPrincipal(x), a = gainApprofondir(x), max = gainPrincipalMax(x);
  return `<span class="pas pas-gain${g >= max ? " complet" : ""}" title="Empreintes gagnées dans cette sortie"><span class="${g ? "pris" : ""}">${PAS_SVG}</span><b>${g}</b><small>/ ${max}${a ? ` +${a}` : ""}</small></span>`;
}
function etapeEnCours(x) { const n = empreintesExp(x); return n < NB_ETAPES ? n + 1 : null; }
// Étape R239 (17/11, notes 8 et 15 du 16/11, choix 8A) : UNE seule règle pour le bouton qui suit l'état d'une expédition
//   (bandeau du haut de l'expédition, page d'un lieu et son bandeau) : rien de commencé → « Choisir » (les deux portes) ;
//   un défi mis de côté → « Reprendre le défi » ; Rencontres en cours → « Continuer » ; étape 1 faite → « Étape 2 » ; tout fini → rien.
function suiteExpedition(x) {
  if (!x) return null;
  if (!etapeFinie(x, 1)) return partirExp(x);   // étape R338 (37) : partir d'un toucher (R342 : la seule règle)
  return null;
}
// Étape R247 (17/11, 36.20, choix 20B et cas non prévus 6A, 7A) : une expédition dont la partie obligatoire est faite
//   (étape 1, et l'étape 2 s'il y en a une ; aussi validée par le défi) propose la suite DANS LE LIEU, avec la même règle partout :
//   la prochaine expédition du lieu pas encore terminée → « Expédition suivante » ; plus aucune et la finale à jouer → « La finale » ;
//   finale jouée → « Lieu suivant » (s'il est ouvert). « commencee » : la suite est déjà entamée (l'encadré « Et maintenant ? » s'efface).
function obligatoireFaite(y) { return etapeFinie(y, 1) && !suiteExpedition(y); }
function suiteApresExpedition(x) {
  if (!x || !obligatoireFaite(x)) return null;
  const t = x.territoire, c = x.chapitre ? chapitreParNom(t, x.chapitre) : null;
  const ouv = expeditionsOuvertes(t);
  const liste = c ? expeditionsDuChapitre(t, c.nom) : expeditionsDe(t), i = liste.indexOf(x);
  const y = [...liste.slice(i + 1), ...liste.slice(0, Math.max(0, i))].find(z => z !== x && ouv.has(z.id) && !obligatoireFaite(z));
  if (y) return { texte: "Sortie suivante", quoi: y.titre, action: () => allerExpedition(y),   // étape R339 : part d'un toucher dans la nouvelle formule (37)
                  commencee: expLancee(y) || avanceeEtape(y, 1).faites > 0 || y.liste.some(e => estTentee(y, e)) };
  if (c && estLieu(c) && finaleAJouer(t, c) && finaleOuverte(t, c))
    return { texte: "La finale", quoi: c.nom, action: () => lancerFinale(t, c.nom), commencee: false };
  const s = c && estLieu(c) && finaleFaite(t, c.nom) ? lieuSuivant(t, c) : null;
  if (s && chapitreOuvert(t, s)) return { texte: "Lieu suivant", quoi: s.nom, action: () => ouvrirLieu(t, s.nom), commencee: lieuCommence(t, s) };
  return null;
}
// Étape R247 (36.14, 14A) : le bouton d'un lieu ouvert, même règle (8A) partout où un lieu est proposé (carte du lieu en cours,
//   bandeau « Reprendre » de l'Accueil) : il REPREND ce qui est à suivre ; « Commencer » ouvre la page de l'expédition (portes).
function suiteDuLieu(t, c) {
  if (!c) return null;
  if (c.type === "remarquable") return chapitreOuvert(t, c) ? { texte: "Réviser le territoire", action: () => ouvrirSite(t) } : null;
  if (!chapitreOuvert(t, c)) return null;
  const x0 = expeditionDuLieu(t, c);
  if (x0) {
    const s = suiteExpedition(x0);
    if (s && !s.choisir) return { texte: s.texte, quoi: x0.titre, action: s.action };
    return { texte: expeditionCommencee(x0) ? "Voir la sortie" : "Commencer", quoi: x0.titre, action: () => allerExpedition(x0) };   // étape R339
  }
  if (finaleAJouer(t, c) && finaleOuverte(t, c)) return { texte: "Jouer la finale", action: () => lancerFinale(t, c.nom) };
  return { texte: "Revoir le lieu", action: () => ouvrirLieu(t, c.nom) };
}
// L'encadré « Expédition terminée · Et maintenant ? », en haut de la page de l'expédition (pas d'écran de plus, 20B)
function encadreEtMaintenant(x) {
  const a = suiteApresExpedition(x);
  if (!a || a.commencee) return "";
  return `<section class="exp-maintenant">
      <div class="em-tete"><span class="em-coche${expeditionComplete(x) ? " complete" : ""}" aria-hidden="true">${expeditionComplete(x) ? "★" : "✓"}</span><div><small>${expeditionComplete(x) ? "Sortie complète" : "Sortie terminée"}</small><b>Et maintenant ?</b></div></div>
      <button class="couv-go em-suite" type="button"><span class="em-suite-txt">${a.texte} <span aria-hidden="true">▶</span></span><small>${echapper(a.quoi)}</small></button>
    </section>`;
}
// « Choisir » : la page de l'expédition, à hauteur des deux portes « Découvrir » / « Me tester »
function expLancee(x) { return !!(suivi && suivi.expLancees && suivi.expLancees[x.id]); }
function expeditionCommencee(x) {
  if (x.chapitre) return expLancee(x);                                    // étape 287 : seulement si le joueur l'a lancée
  return empreintesExp(x) > 0 || x.liste.some(e => estIdentifiee(e));
}
function dejaConnues(x) { return x.liste.filter(e => estIdentifiee(e)).length; }
// Étape R350 (8A, « la nouveauté mise en avant ») : « 2 nouvelles · 5 retrouvailles » sur les cartes et le chemin, tant que
//   l'expédition n'est pas commencée. Une retrouvaille = une espèce déjà rencontrée ailleurs (étape 1 faite) : c'est elle
//   qui passe par lancerRevueExpedition au lieu d'une Rencontre. Sans retrouvailles : « 7 nouvelles » ; tout connu : « 7 retrouvailles ».
function texteNouveautes(x) {
  const r = x.liste.filter(e => especeFaite(e, 1)).length, n = x.liste.length - r;
  const pn = n ? `${n} nouvelle${n > 1 ? "s" : ""}` : "", pr = r ? `${r} ${motRetrouvailles(x, r)}` : "";
  return [pn, pr].filter(Boolean).join(" · ");
}
function htmlNouveautes(x) {
  const r = x.liste.filter(e => especeFaite(e, 1)).length, n = x.liste.length - r;
  return `${n ? `<span class="nv-nouv">${n} nouvelle${n > 1 ? "s" : ""}</span>` : ""}${n && r ? `<span class="nv-sep" aria-hidden="true"> · </span>` : ""}${r ? `<span class="nv-retr">${r} ${motRetrouvailles(x, r)}</span>` : ""}`;
}
// Étape R391 (45) : à Salers, pas de retrouvailles : une espèce déjà connue est « déjà au carnet » (question directe dans la sortie)
function motRetrouvailles() { return "déjà au carnet"; }   // R402 : plus de retrouvailles (une espèce déjà connue est « déjà au carnet », question directe dans la sortie)
function avantDepart(x, etat) { return (etat === "nouvelle" || etat === "fermee") && !expeditionCommencee(x); }

// ---- Étape 287 : les chapitres ----
const memoChapitres = new Map();   // R239b (lenteurs)
function chapitresDe(t) {
  if (!memoChapitres.has(t)) memoChapitres.set(t, (typeof CHAPITRES !== "undefined" ? CHAPITRES : []).filter(c => c.territoire === t)
    .sort((a, b) => a.carrefour - b.carrefour || a.rang - b.rang));
  return memoChapitres.get(t).slice();
}
function aDesChapitres(t) { return chapitresDe(t).length > 0 && expeditionsDe(t).some(x => x.chapitre); }
function chapitreParNom(t, nom) { return chapitresDe(t).find(c => c.nom === nom) || null; }
const memoExpChap = new Map();   // R239b (lenteurs)
function expeditionsDuChapitreClasseur(t, nom) {   // R329 : l'ordre du classeur (rang, puis ordre)
  const k = t + "|" + nom;
  if (!memoExpChap.has(k)) memoExpChap.set(k, expeditionsDe(t).filter(x => x.chapitre === nom));
  return memoExpChap.get(k).slice();
}
// Étape R329 (1B) : dans l'ordre du joueur (35_revision_lieu.js : le plus d'espèces nouvelles, puis la plus propre au lieu)
function expeditionsDuChapitreTout(t, nom) {   // R432 : toutes les sorties du lieu (ce qui DÉCRIT le lieu : espèces, milieux, finale…)
  const l = expeditionsDuChapitreClasseur(t, nom);
  return typeof rangerLieu === "function" ? rangerLieu(t, nom, l) : l;
}
// R432 (chantier C, lot 4, 57_sorties_neuf.js) : hors du premier territoire, seulement les sorties qui apportent du neuf
//   (celles qui comptent l'avancée du lieu : chemin, médaille, finale, lieu suivant)
function expeditionsDuChapitre(t, nom) {
  const l = expeditionsDuChapitreTout(t, nom);
  return typeof sortiesGardees === "function" ? sortiesGardees(t, nom, l) : l;
}
function finiesChapitre(t, nom) { return expeditionsDuChapitre(t, nom).filter(x => empreintesExp(x) >= NB_ETAPES).length; }
function carrefourOuvert(t, k) {
  if (k <= 0) return true;
  return chapitresDe(t).some(p => p.carrefour === k - 1 && carrefourOuvert(t, k - 1) && finiesChapitre(t, p.nom) >= FINIES_POUR_CARREFOUR);
}
// Revoir 7 (étape 332) : « Tout débloquer » (choix de la première visite, ou bouton de la page À propos) —
// territoires, lieux, expéditions, étapes et finales ouverts d'office ; les empreintes restent à gagner en jouant.
function toutDebloque() { return !!(typeof suivi !== "undefined" && suivi && suivi.toutDebloque); }
// Étape PR6 (03/11, décision de l'utilisateur : « Tout débloquer, c'est espèces comprises ») : toutes les espèces
//   sont aussi reconnues sur photo (dans le carnet). Leurs caractéristiques restent à trouver et les empreintes à gagner.
//   Les espèces ainsi ajoutées sont notées (suivi.especesDebloquees) : « Revenir au jeu pas à pas » les retire,
//   sauf celles que le joueur a reconnues lui-même entre-temps. Pendant ce mode, ni badge ni rang global ne sont gagnés
//   (ils ne se perdent jamais : on ne les donne pas pour des espèces offertes) ; ils se recalculent au retour.
function reglerToutDebloque(oui) {
  if (!suivi) return;
  oui = !!oui;
  if (oui) debloquerEspeces();
  else if (suivi.toutDebloque || suivi.especesDebloquees) rebloquerEspeces();
  suivi.toutDebloque = oui;
  if (oui) territoiresOuvertsListe = null;
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  if (!oui && typeof verifierBadges === "function") verifierBadges(false);
}
function debloquerEspeces() {
  const notees = suivi.especesDebloquees = suivi.especesDebloquees || {};
  for (const e of ESPECES) {
    const nom = e.nom_courant;
    if (!estRenseigne(e.photo)) {                            // sans photo : rien à reconnaître, il suffit de lui ouvrir sa fiche
      if (!progression[nom]) { progression[nom] = { acquis: {} }; notees[nom] = "vide"; }
      else if (progression[nom].cachee) { delete progression[nom].cachee; notees[nom] = "cachee"; }
      continue;
    }
    if (estIdentifiee(e)) continue;
    const p = progression[nom];
    if (!(nom in notees)) notees[nom] = !p ? "rien" : p.cachee ? "cachee" : "fiche";   // ce qu'il y avait avant
    if (!p) progression[nom] = { acquis: {} };
    delete progression[nom].cachee;
    progression[nom].acquis[IDENTIFICATION] = 1;
  }
}
function rebloquerEspeces() {
  const notees = suivi.especesDebloquees || {};
  for (const nom of Object.keys(notees)) {
    const p = progression[nom];
    if (!p || !p.acquis) continue;
    if (notees[nom] === "vide") { if (!Object.keys(p.acquis).length) delete progression[nom]; continue; }
    if ((p.acquis[IDENTIFICATION] || 0) > 1) continue;      // reconnue aussi en jouant : elle reste au carnet
    delete p.acquis[IDENTIFICATION];
    if (notees[nom] === "rien" && !Object.keys(p.acquis).length) delete progression[nom];
    else if (notees[nom] === "cachee") p.cachee = true;
  }
  delete suivi.especesDebloquees;
}
// Une partie déjà en « Tout débloquer » avant l'étape PR6 : ses espèces sont débloquées une fois, au chargement
function migrerToutDebloque() {
  if (suivi && suivi.toutDebloque && !suivi.especesDebloquees) { debloquerEspeces(); sauvegarder(); }
}
function chapitreOuvert(t, c) {
  if (!c) return false;
  if (toutDebloque()) return true;
  if (c.type === "remarquable") return lieuxDe(t).every(l => chapitreFini(t, l));   // étape 290 : la révision, à la fin du territoire
  if (estLieu(c)) return ouvertureLieu(t, c);                                   // étape R133 : les empreintes gagnées dans le lieu d'avant ouvrent le suivant
  return carrefourOuvert(t, c.carrefour);
}
function chapitreFini(t, c) {
  const l = expeditionsDuChapitre(t, c.nom);
  // R432 : un lieu dont toutes les sorties sont cachées (tous ses animaux déjà au carnet) compte comme fait, une fois ouvert
  if (!l.length && typeof lieuSansSortieGardee === "function" && lieuSansSortieGardee(t, c)) return chapitreOuvert(t, c);
  return l.length > 0 && l.every(x => empreintesExp(x) >= NB_ETAPES);
}
function chapitreCourant(t) {
  const choisi = suivi && suivi.chapitreCourant && chapitreParNom(t, suivi.chapitreCourant[t]);
  if (choisi && chapitreOuvert(t, choisi)) return choisi;
  const x = expeditionAReprendre(t);
  return (x && chapitreParNom(t, x.chapitre)) || chapitresDe(t)[0] || null;
}
function choisirChapitre(t, nom) {
  if (!suivi) return;
  suivi.chapitreCourant = suivi.chapitreCourant || {};
  suivi.chapitreCourant[t] = nom;
  sauvegarder();
}

// ---- Étape 290 (25/10/2026) : les vrais lieux ----
// Un lieu réel = un chapitre (onglet chapitres, type « lieu ») qui réunit des expéditions de plusieurs milieux.
// Le joueur choisit librement parmi les lieux ouverts ; les empreintes du territoire ouvrent les suivants (colonne seuil).
// Le site remarquable (type « remarquable ») s'ouvre quand tous les lieux sont terminés : on y révise le territoire.
function estLieu(c) { return !!c && c.type === "lieu"; }
function lieuxDe(t) { return chapitresDe(t).filter(estLieu); }
function aDesLieux(t) { return lieuxDe(t).length > 0; }
function siteRemarquable(t) { return chapitresDe(t).find(c => c.type === "remarquable") || null; }
// Étape R149 (07/11, retour en jouant) : un lieu n'est « Terminé » qu'avec sa finale ; avant, il reste « en cours »
function finaleAJouer(t, c) { return !!c && chapitreFini(t, c) && finaleDisponible(t, c) && !finaleFaite(t, c.nom); }
function etatLieu(t, c) {
  if (!chapitreOuvert(t, c)) return "ferme";
  if (chapitreFini(t, c)) return finaleAJouer(t, c) ? "cours" : "fini";
  return expeditionsDuChapitre(t, c.nom).some(x => expLancee(x) || empreintesExp(x) > 0) ? "cours" : "ouvert";
}
function milieuxLieu(t, c) { return [...new Set(expeditionsDuChapitreTout(t, c.nom).map(x => x.milieu).filter(Boolean))]; }
function especesLieu(t, c) { return new Set(expeditionsDuChapitreTout(t, c.nom).flatMap(x => x.liste.map(e => e.nom_courant))).size; }
function vedetteLieu(t, c) {
  const toutes = expeditionsDuChapitreTout(t, c.nom).flatMap(x => x.liste);   // R432 : toutes les sorties du lieu
  return (c.vedette && toutes.find(e => e.nom_courant === c.vedette)) || toutes[0] || null;
}
function pastilleMilieu(m) { return `<span class="lieu-milieu">${typeof dessinReponse === "function" ? dessinReponse("milieu_principal", m) : ""}${echapper(m)}</span>`; }
function expeditionDuLieu(t, c) {          // l'expédition à reprendre dans ce lieu (sinon la première ouverte)
  const ouvertes = expeditionsOuvertes(t), liste = expeditionsDuChapitre(t, c.nom).filter(x => ouvertes.has(x.id) && empreintesExp(x) < NB_ETAPES);   // R402 : plus de Révision du lieu
  const derniere = suivi && suivi.derniereExpedition && suivi.derniereExpedition[t];
  return liste.find(x => x.id === derniere) || liste.find(x => expeditionCommencee(x)) || liste[0] || null;
}
function bulleLieuFerme(t, c, sujet) {   // étape R133
  const p = lieuPrecedent(t, c);
  if (p && !chapitreOuvert(t, p)) return `${sujet} s'ouvrira plus tard : ouvrez d'abord ${p.nom}`;
  return `${sujet} s'ouvre avec ${texteManqueLieu(t, c)}`;
}
function prochainLieu(t) { return lieuxDe(t).find(c => !chapitreOuvert(t, c)) || null; }

// ---- Le chemin : quelles expéditions sont ouvertes ----
function expeditionsOuvertes(t) {
  if (toutDebloque()) return new Set(expeditionsDe(t).map(x => x.id));   // étape 332
  if (aDesChapitres(t)) {                                                   // étape 287
    const ouvertes = new Set();
    for (const c of chapitresDe(t)) {
      if (!chapitreOuvert(t, c)) continue;
      let nouvelles = 0;
      for (const x of expeditionsDuChapitre(t, c.nom)) {
        if (empreintesExp(x) >= NB_ETAPES || expLancee(x)) { ouvertes.add(x.id); continue; }
        if (nouvelles < OUVERTES_PAR_CHAPITRE) { ouvertes.add(x.id); nouvelles++; }
      }
    }
    return ouvertes;
  }
  const liste = expeditionsDe(t), ouvertes = new Set();
  let nouvelles = 0;
  for (const x of liste) {
    if (empreintesExp(x) >= 1 || expeditionCommencee(x)) { ouvertes.add(x.id); continue; }
    if (nouvelles < NOUVELLES_OUVERTES) { ouvertes.add(x.id); nouvelles++; }
  }
  return ouvertes;
}
function estOuverte(x) { return expeditionsOuvertes(x.territoire).has(x.id); }
function etatExpedition(x, ouvertes) {
  const n = empreintesExp(x);
  if (n >= NB_ETAPES) return "finie";
  if (!(ouvertes || expeditionsOuvertes(x.territoire)).has(x.id)) return "fermee";
  return expeditionCommencee(x) ? "encours" : "nouvelle";
}

// ---- Empreintes, rangs, ouverture des territoires ----
function empreintesBonus(t) {
  if (suivi && suivi.empreintesBonus && !suivi.bonusPR1) {   // étape PR1 : les défis déjà réussis valaient 1, ils valent 2 désormais
    for (const k in suivi.empreintesBonus) suivi.empreintesBonus[k] *= 2;
    suivi.bonusPR1 = true; sauvegarder();
  }
  return (suivi && suivi.empreintesBonus && suivi.empreintesBonus[t]) || 0;
}
function empreintesTerritoire(t) { return expeditionsDe(t).reduce((s, x) => s + gainExp(x), 0) + empreintesBonus(t) + empreintesFinales(t) + (typeof empreintesLieuxBonus === "function" ? empreintesLieuxBonus(t) : 0); }   // R409 : + celles des lieux (48)   // étape PR1 : gainExp   // étape 301 : + la finale de chaque lieu
function empreintesTotal() { return tousLesTerritoires().reduce((s, t) => s + empreintesTerritoire(t), 0); }
function ajouterEmpreinteBonus(t, n) {
  if (!suivi) return;
  suivi.empreintesBonus = suivi.empreintesBonus || {};
  if (!suivi.bonusPR1) { empreintesBonus(t); suivi.bonusPR1 = true; }
  suivi.empreintesBonus[t] = (suivi.empreintesBonus[t] || 0) + n;
  sauvegarder();
}
function rangEmpreintes(t) {
  const n = empreintesTerritoire(t), seuils = seuilsRangs(t);   // R424 : les seuils du territoire (un tiers, deux tiers)
  let i = 0;
  seuils.forEach((s, j) => { if (n >= s) i = j; });
  i = Math.max(i, rangGardeR424(t));                            // R424 : un rang déjà obtenu se garde
  // Étape PR1 : « Gardien » n'a plus qu'un sens — le territoire terminé (tour du site remarquable fait)
  if (estGardien(t)) return { i: RANGS_EMPREINTES.length, nom: nomRang(RANGS_EMPREINTES.length, t), empreintes: n, suivant: null };
  const s = seuils[i + 1];
  if (s === undefined) {
    const lieux = typeof lieuxDe === "function" ? lieuxDe(t).filter(estLieu) : [];
    const finis = lieux.filter(c => chapitreFini(t, c)).length;
    return { i, nom: nomRang(i, t), empreintes: n,
             suivant: { nom: nomRang(i + 1, t), seuil: null, gardien: true, part: lieux.length ? finis / lieux.length : 0,
                        texte: `finissez les lieux (${finis} sur ${lieux.length}), puis le tour du site remarquable` } };
  }
  return { i, nom: nomRang(i, t), empreintes: n,
           suivant: { nom: nomRang(i + 1, t), seuil: s, part: Math.max(0, Math.min(1, (n - seuils[i]) / (s - seuils[i]))) } };
}

// ---- L'expédition à reprendre (le gros bouton de la couverture) ----
function expeditionAReprendre(t) {
  const ouvertes = expeditionsOuvertes(t);
  let liste = expeditionsDe(t).filter(x => ouvertes.has(x.id) && empreintesExp(x) < NB_ETAPES);
  if (typeof rangerLieu === "function" && aDesChapitres(t)) {   // R329 (1B) : dans chaque lieu, l'ordre du joueur ; la Révision du lieu en dernier
    const premier = new Map(), rang = new Map();
    expeditionsDe(t).forEach((x, i) => { if (!premier.has(x.chapitre)) premier.set(x.chapitre, i); });
    for (const c of chapitresDe(t)) expeditionsDuChapitre(t, c.nom).forEach((x, i) => rang.set(x.id, i));
    liste = liste.sort((a, b) => (premier.get(a.chapitre) || 0) - (premier.get(b.chapitre) || 0) || (rang.get(a.id) || 0) - (rang.get(b.id) || 0));
  }
  const derniere = suivi && suivi.derniereExpedition && suivi.derniereExpedition[t];
  const d = liste.find(x => x.id === derniere);
  // étape 287 : dans le chapitre choisi d'abord (sans le recalculer : chapitreCourant appelle cette fonction)
  const nom = suivi && suivi.chapitreCourant && suivi.chapitreCourant[t];
  const ici = nom ? liste.filter(x => x.chapitre === nom) : [];
  if (ici.length) return (d && ici.includes(d) ? d : null) || ici.find(x => expeditionCommencee(x)) || ici[0];
  if (d) return d;
  return liste.find(x => expeditionCommencee(x)) || liste[0] || null;
}

// ---- Lancer une étape ----
// Revoir 7 (étape 332) : pendant une partie lancée depuis une expédition, un bandeau rappelle où l'on est
// (lieu · expédition · étape) et ramène à l'écran de l'expédition.
function majFilExpedition(x, k) {
  let fil = document.getElementById("fil-expedition");
  const vue = document.getElementById("vue-rencontre");
  if (!vue) return;
  const bandeAvant = document.getElementById("bande-expedition");
  if (!x) { if (fil) fil.remove(); if (bandeAvant) bandeAvant.remove(); fermerIntermede(); arreterCri();   // R176 : aucun son ne survit
    if (typeof fermerEcranForme === "function") { fermerEcranForme(); arreterFormeAudio(); }   // étapes R169-R172
    return; }
  if (!fil) { fil = document.createElement("div"); fil.id = "fil-expedition"; vue.prepend(fil); }
  const couleur = (TERRITOIRES[x.territoire] || {}).couleur || "#1F3A2E";
  const etape = titreEtape(k);   // R284 (45.06) : le nom de la partie, sans numéro (R241 : le même que la page)
  fil.style.setProperty("--couleur-territoire", couleur);
  // Étape R91 (Revoir 9) : pendant le jeu, la bannière de l'expédition reste en haut, en réduit (même photo, même mise en page)
  const ph = typeof srcEcran === "function" ? srcEcran(photoExp(x)) : photoExp(x);   // R281 : sur téléphone, la version téléphone (déjà chargée), pas la grande photo d'origine
  fil.className = "fil-banniere";
  fil.dataset.exp = x.id;   // étape R188 : « Quitter » et le retour du téléphone savent à quel lieu revenir
  fil.innerHTML = `<img class="fil-fond" src="${ph}" alt=""><img class="fil-photo" src="${ph}" alt="">
    <div class="fil-corps"><button type="button" class="fil-retour">← La sortie</button>
      <div class="fil-texte"><small>${echapper(x.chapitre ? `${x.chapitre} · ${x.territoire}` : x.territoire)}</small>
        <b>${echapper(x.titre)}</b><span>${etape}</span></div></div>`;
  majBandeExpedition(x, fil, k);
  fil.querySelector(".fil-retour").onclick = () => { if (k === 1 && typeof mettreRencontreDeCote === "function") mettreRencontreDeCote(true); session = null; majFilExpedition(null); ouvrirExpedition(x); };   // R273 (13A)
}
// Étape R188 : l'expédition de la partie en cours (celle du bandeau), ou null hors expédition
function expeditionDuFil() {
  const fil = document.getElementById("fil-expedition");
  return fil && fil.dataset.exp ? expeditionParId(fil.dataset.exp) || null : null;
}
// Étape R94 (01/11, choix de l'utilisateur : photo nette, M1, E1) : sous la bannière, une bande discrète avec les espèces
//   de l'expédition : trouvées (✓ + nom au survol), celle en cours (cerclée d'ocre), celles qui restent (photo nette, JAMAIS le nom).
// Étape R102 (Revoir 10, choix B1) : aux étapes 2 et 3, la bande montre où en est chaque espèce de l'étape : un anneau
//   qui se remplit (0, 1, 2 sur 2), cerclé d'ocre pour l'espèce de la question en cours, ✓ quand l'espèce est faite.
function majBandeExpedition(x, fil, k) {
  fil = fil || document.getElementById("fil-expedition");
  if (!x || !fil) return;
  let b = document.getElementById("bande-expedition");
  if (!b) { b = document.createElement("div"); b.id = "bande-expedition"; }
  fil.after(b);
  k = k || Number(b.dataset.etape) || 1;
  b.dataset.etape = k;
  if (k !== 1) {
    const ici = defi && defi.expedition && enCours && !enCours.cacherEspece ? enCours.espece : null;   // étape QI3 : « Lequel de ces animaux… ? » ne montre pas la réponse
    const faites = x.liste.filter(e => especeFaite(e, k)).length;
    b.innerHTML = `<span class="be-lib">${k === 4 ? "Approfondir" : "Leur vie"}</span><span class="be-ronds">${x.liste.map(e => {
        const but = butEspece(e, k), part = but ? Math.min(100, Math.round(100 * trouvesEspece(e, k) / but)) : 100;
        const st = especeFaite(e, k) ? "trouve" : `prog${e === ici ? " ici" : ""}`;
        const titre = `${e.nom_courant}${st === "trouve" ? " : fait" : ` : ${Math.min(trouvesEspece(e, k), but)} sur ${but}`}`;
        return `<span class="be-rond ${st}${estRenseigne(e.photo) ? "" : " silh"}" style="--p:${part}" title="${echapper(titre)}"><img ${srcRond(e)} alt=""></span>`; }).join("")}</span>
      <span class="be-texte">${faites < x.liste.length ? `${faites} espèce${faites > 1 ? "s" : ""} sur ${x.liste.length} : c'est fait` : "Toutes les espèces : c'est fait"}</span><span class="be-partie"></span>`;   // étape M19 : sur téléphone, « 4 / 11 » au bout de la ligne
    // Étape R125 (choix B) : à l'étape 3, la fiche de l'espèce de la question en cours, qui se remplit (ocre = gagné dans cette partie)
    majPartieBande();
    if ((k === 4 || k === 2) && ici) {   // étape R126 : aussi à l'étape 2
      const av = defi.expedition.avantTrouves || {};
      b.innerHTML += `<div class="be-fiche">${ligneFiche(ici, av[ici.nom_courant], k)}</div>`;
    }
    return;
  }
  const enCours1 = session && session.focus ? session.focus : null;
  const trouvees = x.liste.filter(e => faiteDans(x, e, 1)).length, reste = x.liste.length - trouvees;
  b.innerHTML = `<span class="be-lib">La sortie</span><span class="be-ronds">${x.liste.map(e => {
      // Étape R295 (51.04, choix 3A d'Aubin du 22/11) : tant que l'espèce en cours n'est pas reconnue (ni présentée), son rond
      //   n'est pas mis en avant : il ressemble aux autres « à découvrir » (avant, le rond surligné désignait la silhouette
      //   à retrouver, par exemple pendant « Par les indices »). Il s'allume une fois la réponse donnée.
      const enAttente = e === enCours1 && RENCONTRE_COMPLETE && !estIdentifiee(e) && !(session && session.presentee);
      const st = faiteDans(x, e, 1) ? "trouve" : e === enCours1 && !enAttente ? "ici" : "reste";
      const titre = st === "trouve" ? e.nom_courant : st === "ici" ? "En cours" : "À découvrir";
      // Étape RF4 : l'espèce en cours, tant qu'elle n'est pas reconnue, garde sa silhouette (sa photo donnerait la réponse
      //   aux jumelles, au sosie et aux indices)
      // Étape R272 (choix 1A) : comme dans la bande de fin, une espèce pas encore rencontrée reste en silhouette
      const cachee = RENCONTRE_COMPLETE && ((st === "ici" && !estIdentifiee(e) && !(session && session.presentee)) || (st === "reste" && pasEncoreRencontree(x, e)));
      return `<span class="be-rond ${st}${estRenseigne(e.photo) && !cachee ? "" : " silh"}" title="${echapper(titre)}"><img ${cachee ? `src="${fichierSilhouette(e)}"` : srcRond(e)} alt=""></span>`; }).join("")}</span>
    <span class="be-texte"></span>`;   // R273 (11A) : plus de « 1 trouvée · encore 6 à découvrir » au-dessus de la question (les ronds le montrent)
}
// Étape M19 (07/11, choix B « Une seule ligne ») : sur téléphone, aux étapes 2 et 3, un seul repère au-dessus de la question :
//   les ronds des espèces (l'anneau se remplit, ocre pour l'espèce de la question) et la question de la partie au bout de la ligne.
//   La phrase « N espèces sur 7 : c'est fait », la ligne de l'espèce et les points de la partie sont cachés (style.css, étape M19).
function majPartieBande() {
  const z = document.querySelector("#bande-expedition .be-partie");
  if (z) z.textContent = defi && defi.total ? `${Math.min(defi.faites + 1, defi.total)} / ${defi.total}` : "";
}
// Étape R102 : avant chaque question d'une étape 2 ou 3, la bande se met à jour ; après la réponse, si l'espèce vient
//   d'être faite (choix B3), une bulle le dit (sauf si une fête — la médaille — l'annonce déjà).
function avantQuestionExpedition(espece) {
  if (!defi || !defi.expedition || defi.expedition.etape === 1) return;
  const x = expeditionParId(defi.expedition.id), k = defi.expedition.etape;
  defi.faiteAvant = espece ? especeFaite(espece, k) : true;
  defi.trouvesAvantQ = espece && (k === 4 || k === 2) ? trouvesEspece(espece, k) : null;   // étapes R125, R126
  majBandeExpedition(x, null, k);
}
function apresReponseExpedition(espece) {
  if (!defi || !defi.expedition || defi.expedition.etape === 1 || !espece) return;
  const x = expeditionParId(defi.expedition.id), k = defi.expedition.etape;
  majBandeExpedition(x, null, k);
  const gagne = (k === 4 || k === 2) && defi.trouvesAvantQ !== null && trouvesEspece(espece, k) > defi.trouvesAvantQ;   // étapes R125, R126 : « +1 pour … »
  if (gagne) { defi.trouvesAvantQ = trouvesEspece(espece, k);
    if (defi.faiteAvant || !especeFaite(espece, k)) setTimeout(() => { if (!feteOuverte && !fileFetes.length) afficherBulle(`+1 pour ${nomAvecArticle(espece)}`); }, 500); }
  if (!defi.faiteAvant && especeFaite(espece, k)) {
    defi.faiteAvant = true;
    const texte = `✓ ${espece.nom_courant} : ${k === 4 ? `vous ${pe(espece).la} connaissez par cœur` : `vous savez comment ${pe(espece).elle} vit`}`;
    setTimeout(() => { if (!feteOuverte && !fileFetes.length) afficherBulle(texte); }, 700);
  }
}
// ---- Étape R102 (Revoir 10, choix A4) : « Laquelle des deux ? » — deux espèces de l'expédition, une seule a ce trait ----
// Étape R178 (retour d'Aubin du 09/11 : rat des moissons et campagnol des champs « ont la même défense ») : la défense et la
// chasse ne servent plus à « Laquelle des deux ? » ni à la planche. Les fiches n'en gardent qu'une « principale », alors que
// beaucoup d'espèces se cachent, fuient ou se camouflent tour à tour : l'autre espèce pouvait avoir, en vrai, la même réponse.
// (Les questions à 4 réponses sur la défense et la chasse restent.)
// Étape R184 (10/11, retour d'Aubin : « pelotes de réjection » vraies pour la chevêche ET le petit-duc) : même chose pour
// l'indice de présence — la fiche n'en garde qu'un (le principal), alors qu'une espèce en laisse souvent plusieurs
// (le petit-duc : des cris la nuit, mais aussi des pelotes). La question « Quel indice trahit sa présence ? » reste.
const CHAMPS_SANS_DUO = ["defense_principale", "chasse_principale", "indice_presence"];
function piegesDuo(espece, q, bonne) {
  // seulement le mode de vie (une valeur par case) : pas les listes de proies ou de prédateurs, souvent incomplètes
  if (!defi || !defi.expedition || !q || q.format || q.type === "nombre" || !estRenseigne(bonne) || !CHAMPS_MODE_DE_VIE.includes(q.champ)) return [];
  if (CHAMPS_SANS_DUO.includes(q.champ)) return [];   // étape R178
  // Étape R151 : deux espèces de la même famille (deux oiseaux, deux insectes…), et une paire une seule fois par partie
  const deja = defi.duos || [];
  const ici = defi.especes.filter(e => e !== espece && e.onglet === espece.onglet && estIdentifiee(e) && estRenseigne(e.photo)
    && !deja.includes([espece.nom_courant, e.nom_courant].sort().join("|")));
  if (!ici.length || !estRenseigne(espece.photo)) return [];
  const surs = new Set(especesPieges(espece, q, bonne));
  return ici.filter(e => surs.has(e));
}
const QUESTIONS_DUO = {
  regime_alimentaire_type: v => regimeSimple(v) ? `Laquelle ${regimeSimple(v)} ?`   // R271 (n° 22) : en mots simples
    : `Laquelle est ${({ filtreur: "filtreuse", "suceur de sang": "suceuse de sang" })[minuscule(v)] || minuscule(v)} ?`,   // étape R145 : « filtreuse », pas « filtreur »
  activite: v => /^(surtout|à|de jour|au)/i.test(v) ? `Laquelle est active ${minuscule(v)} ?` : null,
  hibernation: v => `Laquelle ${minuscule(v)} ?`,
  hiver: v => `Laquelle ${minuscule(v)} en hiver ?`,   // R405
  deplacement_saisonnier: v => `Laquelle ${minuscule(v)} ?`,
  naissance: v => `Laquelle ${minuscule(v)} ?`,
  pelage_hiver: v => `Laquelle ${minuscule(v)} en hiver ?`,
  milieu_principal: v => `Laquelle vit surtout ici : ${minuscule(v)} ?`,
};
function questionDuo(q, v, e) {
  if (q.champ === "saison_reproduction") return `Laquelle ${accouplementSeul(e) ? "s'accouple" : "se reproduit"} ${saisonEnPhrase(v)} ?`;   // étape R184
  const f = QUESTIONS_DUO[q.champ], t = f ? f(v) : null;
  return t || `${q.libelle} : ${minuscule(v).replace(" : ", ", ")}. Laquelle des deux ?`;   // étape R149 : « sans chrysalide, la larve… »
}
function poserDuo(espece, q, bonne) {
  const autre = auHasard(piegesDuo(espece, q, bonne));
  if (defi) { defi.duos = defi.duos || []; defi.duos.push([espece.nom_courant, autre.nom_courant].sort().join("|")); }   // étape R151
  enTete(espece, false, false, "Laquelle des deux ?");
  document.getElementById("question").textContent = questionDuo(q, bonne, espece);
  const zone = document.getElementById("reponses");
  zone.className = "grille-photos duo-exp";
  for (const e of melanger([espece, autre])) {
    const bouton = document.createElement("button");
    bouton.className = "reponse choix-photo";
    bouton.innerHTML = `<div class="photo">${celluleImage(e, true)}</div><div class="legende">${e.nom_courant}</div>`;
    if (e === espece) bouton.dataset.juste = "oui";
    bouton.onclick = () => repondre(bouton, e === espece);
    zone.appendChild(bouton);
  }
  enCours.explication = `C'était : ${espece.nom_courant}. ` + enCours.explication;
}
// R402 : une expédition se joue toujours en sortie d'apprentissage (45) ; le nom est gardé pour ses nombreux appels
function lancerExpedition(x) { lancerSortie(x); }


// Étape R125 (Revoir 11, choix de l'utilisateur : maquette B « les fiches qui se remplissent ») : à l'étape 3, chaque espèce
// a une ligne de petites cases, une par chose à découvrir ; vert = déjà trouvé, ocre = trouvé pendant cette partie.
// avant = ce que l'espèce avait trouvé au début de la partie (undefined : pas de cases ocre).
// Étape R126 (04/11, « on essaie ») : la même ligne pour l'étape en cours 1 ou 2 (k = 1, 2 ou 4).
function casesFiche(e, avant, k = 4) {
  const but = butEspece(e, k), trouves = Math.min(but, trouvesEspece(e, k));
  const neuf = avant === undefined ? 0 : Math.max(0, trouves - Math.min(but, avant)), ok = trouves - neuf;
  let h = "";
  for (let i = 0; i < but; i++) h += `<span class="${i < ok ? "ok" : i < trouves ? "neuf" : ""}"></span>`;
  return { html: h, trouves, but, neuf };
}
function ligneFiche(e, avant, k = 4, x = null) {
  const c = casesFiche(e, avant, k), finie = x ? faiteDans(x, e, k) : c.trouves >= c.but;
  const nom = k === 1 && !estIdentifiee(e) ? "À découvrir" : e.nom_courant;   // étape 1 : jamais le nom d'une espèce pas encore trouvée
  return `<div class="fiche-ligne${finie ? " finie" : ""}" title="${echapper(nom)}">
      <span class="be-rond${finie ? " trouve" : ""}${estRenseigne(e.photo) ? "" : " silh"}"><img ${srcRond(e)} alt=""></span>
      <span class="fiche-nom${nom === e.nom_courant ? "" : " inconnue"}">${echapper(nom)}</span><span class="fiche-cases">${c.html}</span>
      <span class="fiche-compte">${k === 1 && x && !finie && c.but && c.trouves >= c.but ? "déjà au carnet" : k === 1 && x && !finie && estTentee(x, e) ? `${c.trouves}/${c.but} · à revoir` : `${c.trouves}/${c.but}`}</span></div>`;   // R126 : connue ailleurs, à revoir dans l'expédition
}
// ---- Étape 288 : l'étape 1, une Rencontre physique sur UNE espèce de l'expédition ----
// L'espèce : la première de la liste dont la fiche physique n'est pas encore faite (photo + traits d'allure + cri + empreinte).
// Étape R132 : une espèce déjà rencontrée ici, à qui il manque un trait, ne repasse pas en Rencontre : ses traits manqués
// reviennent seuls, à la fin de l'étape (lancerRattrapage).
// ---- Étape RF1 : sa vie dans la Rencontre (vrai ou faux), sujets qui tournent d'une espèce à l'autre ----
const sujetsVusExp = {};               // en mémoire : les sujets de vie de l'espèce précédente et des dernières Rencontres, par expédition (règle S1 ; R264)
// Étape R243 (notes 19, 30 et 35 du 16/11, tâches 36.19 et 36.30) : pas de carte « Sa vie » qui se devine sans rien connaître
//   de l'espèce, ni de phrase passe-partout (critère : « la réponse n'est pas évidente pour un adulte qui ne connaît pas
//   l'espèce, et la phrase apprend quelque chose qu'on ne voit pas sur la photo »). Ces faits restent dans les autres jeux.
// Étape VF3 (n° 12.3, suite de R243) : la liste continue, après relecture de toutes les phrases que « Sa vie » peut montrer
//   (2 626 phrases, 719 espèces, sur une copie du jeu). Même critère. Sont retirés de « Sa vie » :
//   - ce que tout adulte sait du groupe : un rapace, un loup, un dauphin ou une araignée « carnivore », une chauve-souris
//     « insectivore », la tique et la sangsue « suceuses de sang » ; le crabe et l'écrevisse « avec ses pinces », l'oursin
//     « par ses piquants », l'abeille, le bourdon, le frelon « avec son dard », la vipère « crochets venimeux », le scorpion,
//     les méduses ; le rapace « avec ses serres », le lucane « en mordant » (ses mâchoires se voient) ; le lézard qui
//     « abandonne sa queue » ; le loup qui « chasse en groupe » ; la loutre, le phoque, le dauphin qui « plongent pour pêcher » ;
//   - la saison par défaut : un oiseau qui se reproduit « au printemps (et en été) », un insecte, un reptile ou une araignée
//     qu'on croise « en été » (on répond « vrai » sans rien savoir) ;
//   - « vit surtout en mer » pour un mammifère marin, une tortue de mer, un coquillage ou un crabe (la photo le montre) ;
//   - toute phrase dont un mot est déjà dans le nom (« Le cincle plongeur plonge », « L'hirondelle de rochers niche sur une
//     falaise », « Le pinson des arbres niche dans un arbre », « Le tournepierre… pierres retournées », « L'effraie des
//     clochers niche dans un bâtiment »).
const VIE_TROP_EVIDENT = {
  defense_principale: (e) => [
    "Fuite", "Se cache dans sa coquille",   // R243 (le refuge est dit selon l'espèce depuis VF2)
    "Pinces", "Piquants ou poils urticants",
    ...(e.onglet === "Crustaces" || RAPACES.includes(e.ordre) || /^(Lucane|Petite biche)/.test(e.nom_courant) ? ["Morsure, cornes ou serres"] : []),
    ...(["Hyménoptères", "Scorpions", "Sémaeostomes", "Limnoméduses"].includes(e.ordre) && !/^Fourmi/.test(e.nom_courant) || /^Vipère/.test(e.nom_courant) ? ["Venin, poison ou acide"] : []),
    ...(/^Lézard/.test(e.nom_courant) ? ["Perte de la queue"] : []) ],
  regime_alimentaire_type: e => [
    ...(["Mammiferes", "Mollusques"].includes(e.onglet) ? ["herbivore"] : []),   // R243 : « Il est herbivore » (ragondin, escargots)
    ...(["Carnivores", "Cétacés", "Aranéides"].includes(e.ordre) || RAPACES.includes(e.ordre) ? ["carnivore"] : []),
    ...(["Chiroptères", "Aranéides"].includes(e.ordre) ? ["insectivore"] : []),
    "suceur de sang",
    ...(/pêcheur/i.test(e.nom_courant) ? ["piscivore"] : []) ],
  chasse_principale: e => [
    ...(/^Loup/.test(e.nom_courant) ? ["Chasse en meute"] : []),
    ...(e.ordre === "Cétacés" || /^(Phoque|Loutre)/.test(e.nom_courant) ? ["Pêche en plongée"] : []) ],
  saison_reproduction: e => e.onglet === "Oiseaux" ? ["Printemps", "Printemps et été"] : [],
  saison_observation: e => ["Insectes", "Reptiles", "Araignees_mille_pattes"].includes(e.onglet) ? ["En été"] : [],
  milieu_principal: e => ["Mammiferes", "Reptiles", "Mollusques", "Crustaces"].includes(e.onglet) ? ["Mer et océan"] : [],
  emplacement_nid: e => /clochers|fenêtre|domestique|maisons/.test(e.nom_courant) ? ["Bâtiment"] : [],   // l'effraie des clochers, l'hirondelle de fenêtre
  indice_presence: e => /^Taupe/.test(e.nom_courant) ? [e.indice_presence] : [],   // « La taupe… ses taupinières »
  // Étape R280 (44.02) : les sujets qui n'ont qu'une phrase à lire (A_LIRE, plus bas) suivent la même règle « pas trop évident »
  activite: e => [...(["Oiseaux", "Reptiles", "Insectes"].includes(e.onglet) ? ["Surtout le jour"] : []),          // la plupart des oiseaux, des lézards, des papillons
                  ...(["Chiroptères", "Strigiformes"].includes(e.ordre) || /\bnuit\b/i.test(e.nom_courant) ? ["Surtout la nuit"] : []),   // chauves-souris, chouettes et hiboux ; PQ1 : le grand paon de nuit
                  ...(/\bjour\b/i.test(e.nom_courant) ? ["Surtout le jour"] : [])],
  deplacement_saisonnier: e => e.onglet === "Oiseaux" ? [] : ["Reste sur place toute l'année"],                     // dit seulement pour un oiseau (qui pourrait migrer)
  // PQ1 : chez les lézards et serpents (Squamates) et les tritons et salamandres (Urodèles), certaines pondent, d'autres
  //   mettent au monde des petits : « pond des œufs » ne se devine pas (la couleuvre pond, la vipère non). Ailleurs, si.
  naissance: e => [...(["Squamates", "Urodèles"].includes(e.ordre) ? [] : ["Pond des œufs"]), ...(e.onglet === "Mammiferes" ? ["Donne naissance à des petits déjà formés"] : [])],
  hibernation: () => ["n'hiberne pas"],
  pelage_hiver: () => ["Garde la même couleur"],
  metamorphose: e => e.ordre === "Lépidoptères" ? [METAMORPHOSES[0]] : [],                                          // la chenille et sa chrysalide
};
// VF3 : un mot de la phrase est déjà dans le nom de l'espèce (même début de 5 lettres, ou mot du nom qui le contient)
const MOTS_SANS_SENS = /^(surtout|souvent|presence|danger|reproduit|croiser|peut|niche|dans|sur|avec|pour|chasser|repere)$/;
function motsSimples(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z]+/g) || []; }
function nomDonneLaPhrase(e, phrase) {
  const nom = motsSimples(e.nom_courant).filter(m => m.length >= 5);
  return motsSimples(phrase).filter(m => m.length >= 5 && !MOTS_SANS_SENS.test(m)).some(m => {
    const r = m.replace(/s$/, "");
    return nom.some(n => n.slice(0, 5) === m.slice(0, 5) || (r.length >= 6 && n.includes(r)));
  });
}
function vieTropEvidente(e, c, v) {
  const f = VIE_TROP_EVIDENT[c];
  if (f && f(e).includes(v)) return true;
  const q = QUESTIONS.find(x => x.champ === c);
  let phrase = ""; try { phrase = (q && q.affirmation && q.affirmation(v, e)) || (A_LIRE[c] ? A_LIRE[c](v, e, q) : ""); } catch (err) { phrase = ""; }   // PQ1 : la phrase à lire quand le vrai ou faux n'est pas sûr
  return nomDonneLaPhrase(e, phrase.replace(/^(Il|Elle)\s/, "").replace(/\([^)]*\)/g, ""));   // sans les précisions entre parenthèses
}
function vieEnVraiFaux(e, c) {
  const q = QUESTIONS.find(x => x.champ === c);
  if (!q || !q.affirmation || q.type === "nombre" || q.format || (q.formats && !q.formats.includes("vraifaux") && !q.vraiFauxSaVie)) return false;   // PQ1 : vraiFauxSaVie (01)
  const v = q.tirer ? q.tirer(e) : valeurDe(e, q);
  if (vieTropEvidente(e, c, v)) return false;   // R243
  return estRenseigne(v) && piegesVraiFaux(q, v, e).length >= 1;   // VF1 : une valeur fausse de son « monde »
}
// Étape R270 (test du 19/11, n° 25 : « Il mange surtout des insectes. » et « Il se nourrit d'insectes, de larves… » sur la même
//   carte « Sa vie ») : le régime et les proies disent la même chose ; un seul des deux par Rencontre.
const SUJETS_VIE_DOUBLES = [["regime_alimentaire_type", "proies", "type_proie_detaille"]];
// Étape PQ1 : un sujet qui en dit un autre (« La femelle peut pondre jusqu'à 20 œufs » dit qu'elle pond ; « On peut le croiser
//   au printemps et en été » dit presque qu'il migre). Jamais ensemble sur la carte ; les autres de la liste restent possibles entre eux.
const SUJETS_VIE_SOUFFLES = { naissance: ["nb_oeufs_ordre", "nb_petits_max", "incubation_jours", "gestation_jours"],
  deplacement_saisonnier: ["saison_observation"],
  hiver: ["hibernation", "deplacement_saisonnier", "qi_hivernage", "saison_observation"] };   // R405
function memeSujetVie(a, b) { return a !== b && (SUJETS_VIE_DOUBLES.some(g => g.includes(a) && g.includes(b))
  || (SUJETS_VIE_SOUFFLES[a] || []).includes(b) || (SUJETS_VIE_SOUFFLES[b] || []).includes(a)); }
function sansDoublesVie(liste) { const garde = []; for (const c of liste) if (!garde.some(d => memeSujetVie(c, d))) garde.push(c); return garde; }
function vieRencontre(x, e) {
  if (!RENCONTRE_COMPLETE || !x || especeFaite(e, 2)) return [];
  const deja = champsEtape(e, 2).filter(c => nbBonnes(e, c) >= 1).length;   // ce qu'on sait déjà de sa vie compte (RF2 : 3 cartes au plus)
  const n = Math.max(0, VIE_PAR_RENCONTRE - deja);
  if (!n) return [];
  // Étape R264 (40.15, choix 8B ; note 17b : « toujours régime puis nid pour chaque oiseau ») : avant, seuls les sujets de
  //   l'espèce précédente étaient évités. Maintenant on garde les sujets des dernières Rencontres de l'expédition (20 au plus) :
  //   jamais un sujet de l'espèce d'avant, au plus 2 fois le même sujet sur ces 20, et d'abord les sujets les moins vus.
  const memoire = sujetsVusExp[x.id] || { precedente: [], recents: [] };
  if (Array.isArray(memoire)) { memoire.precedente = memoire.slice(); memoire.recents = memoire.slice(); }
  const vus = c => memoire.recents.filter(z => z === c).length;
  const possibles = melanger(champsEtape(e, 2).filter(c => nbBonnes(e, c) === 0 && vieEnVraiFaux(e, c)
    && !(c === "milieu_principal" && x.milieu && e.milieu_principal === x.milieu)));   // « Au bord du lac » : « vit dans les lacs » se devine
  const rang = c => (memoire.precedente.includes(c) ? 100 : 0) + (vus(c) >= 2 ? 10 : 0) + vus(c);
  const choix = sansDoublesVie(possibles.map((c, i) => ({ c, r: rang(c), i })).sort((a, b) => a.r - b.r || a.i - b.i).map(o => o.c)).slice(0, n);   // R270 (n° 25)
  sujetsVusExp[x.id] = { precedente: choix, recents: [...memoire.recents, ...choix].slice(-20) };
  return choix;
}
// Étape R263 (Notion 40.09, note 9 du 18/11, choix 11A) : l'écran « Sa vie » montre toujours 3 faits. Les nouveaux d'abord
//   (ce sont eux qui sont demandés ensuite) ; puis, pour arriver à 3, ce qu'on sait déjà de sa vie (montré sans question,
//   marqué « déjà noté ») ; s'il en manque encore, d'autres faits nouveaux, seulement à lire. Avant : 3 faits au plus, moins
//   ceux déjà connus (une espèce qui en avait 2 de connus n'en montrait qu'un).
// Un fait seulement à lire : une phrase vraie, pas trop évidente (même règle que R243 / VF3), sans besoin d'une fausse valeur
// ---- Étape R280 (21/11/2026, 44.02, note 2 du 20/11 au soir : « Je croyais qu'on s'était fixé au moins 3 faits sur sa vie ») ----
//   Critère : « L'écran "Sa vie" montre toujours 3 faits, dont aucun ne se devine. »
//   Cause : un fait n'était montré que si son sujet avait une phrase de vrai ou faux (affirmation). L'activité, les déplacements,
//   le nombre de petits ou d'œufs, la couvaison, la gestation, la naissance, la métamorphose, l'hibernation… n'en avaient pas :
//   160 espèces tombaient à 2 faits ou moins dans une expédition de leur milieu. Ces sujets ont maintenant une PHRASE À LIRE
//   (A_LIRE). Elle ne sert qu'à la lecture : aucun vrai ou faux de plus (vieEnVraiFaux ne les prend pas).
//   Les phrases reprennent celles que le jeu dit déjà après la question du même sujet (explication), accordées (il / elle).
const explALire = (v, e, q) => q && q.explication ? q.explication(e, v) : "";
const A_LIRE = {
  activite: v => `Il est actif ${minuscule(sansPoint(v))}.`,
  deplacement_saisonnier: explALire,          // « Il migre selon la saison. »
  nb_petits_max: (v, e, q) => Number(v) === 1 ? (e.onglet === "Oiseaux" ? "Une couvée ne compte qu'un seul œuf." : "Une portée ne compte qu'un seul petit.")
                                              : explALire(v, e, q),   // « Une couvée compte jusqu'à 7 œufs. » / « Une portée compte jusqu'à 5 petits. »
  incubation_jours: v => `Ses œufs éclosent au bout d'environ ${nombre(Math.round(v))} jours.`,       // arrondi : « environ 14 jours », pas « 13,5 »
  gestation_jours: v => `La gestation dure environ ${nombre(Math.round(v))} jours.`,
  naissance: explALire,                       // « La femelle donne naissance à des petits déjà formés. »
  nb_oeufs_ordre: (v, e) => typeof e.nb_petits_max !== "number" ? "" : metAuMonde(e)
    ? `La femelle peut mettre au monde jusqu'à ${nombre(e.nb_petits_max)} petits à la fois.`
    : `La femelle peut pondre jusqu'à ${nombre(e.nb_petits_max)} œufs à chaque ponte.`,
  metamorphose: explALire,                    // « Il devient adulte sans chrysalide : la larve grandit peu à peu. »
  hibernation: explALire,                     // « En hiver, il hiberne. »
  hiver: explALire,                           // R405 : « En hiver, il part de la région. »
  pelage_hiver: explALire,                    // « En hiver, son pelage change de couleur. »
  vie_larve: explALire,                       // « Sa vie de têtard peut durer jusqu'à 3 mois. »
  toile: explALire, soin_des_petits: explALire, niveau_estran: explALire,
  // … et deux sujets de sa fiche pris plus loin (Approfondir), en dernier recours seulement (faitsSaVie)
  longevite_max_annees: (v, e, q) => {        // « Il peut vivre jusqu'à 12 ans. » ; moins d'un an : en mois
    if (typeof v !== "number") return "";
    if (v >= 1) return explALire(v, e, q);
    const mois = Math.round(v * 12);
    return mois >= 1 ? `Il peut vivre jusqu'à ${mois} mois.` : ""; },
  plantes_liees: explALire                    // « Il dépend de ces plantes : orpins, joubarbes. »
};
function phraseALire(e, c, v) {
  const q = QUESTIONS.find(x => x.champ === c);
  if (!q || !A_LIRE[c]) return "";
  let p = ""; try { p = A_LIRE[c](v, e, q) || ""; } catch (err) { return ""; }
  if (!p || /undefined|null|NaN/.test(p) || /^(Pour chasser|Ses œufs|Sa coquille) : /.test(p)) return "";   // une valeur que la phrase ne sait pas dire proprement
  return typeof accordGenre === "function" ? accordGenre(p, e) : p;
}
function vieALire(e, c) {
  const q = QUESTIONS.find(x => x.champ === c);
  if (!q) return false;
  let v; try { v = valeurDe(e, q); } catch (err) { return false; }
  if (!estRenseigne(v) || v === "NA" || String(v).startsWith("NA") || vieTropEvidente(e, c, v)) return false;
  if (A_LIRE[c] && (!q.affirmation || (q.vraiFauxSaVie && !affirmationVraieDe(q, v, e)))) return !!phraseALire(e, c, v);   // R280 : un sujet qui n'a qu'une phrase à lire ; PQ1 : ou pas de vrai ou faux sûr
  if (!q.affirmation || q.type === "nombre" || q.format) return false;
  let p = ""; try { p = q.affirmation(v, e); } catch (err) { return false; }
  return !!p && !/undefined|null/.test(p);
}
function faitsSaVie(x, e, nouveaux) {
  if (!nouveaux.length) return { faits: [], connus: [] };
  const reste = () => VIE_PAR_RENCONTRE - nouveaux.length - connus.length - plus.length;
  const connus = [], plus = [];
  // Le régime n'est pas ajouté quand les proies sont demandées (leur valeur est tirée au hasard : « Il se nourrit d'insectes »
  //   à côté de « Il mange surtout des poissons » pour le grèbe). Seulement à lire, les proies sont dites en entier (pas de contradiction).
  const ok = c => !nouveaux.includes(c) && !(c === "milieu_principal" && x && x.milieu && e.milieu_principal === x.milieu) && vieALire(e, c);
  const ajouter = (c, liste) => { if (reste() > 0 && !(c === "regime_alimentaire_type" && nouveaux.includes("proies"))
                                      && ![...nouveaux, ...connus, ...plus].some(d => memeSujetVie(c, d))) liste.push(c); };   // R270 (n° 25) : jamais le régime et les proies ensemble
  for (const c of melanger(champsEtape(e, 2).filter(c => nbBonnes(e, c) >= 1 && ok(c)))) ajouter(c, connus);
  for (const c of melanger(champsEtape(e, 2).filter(c => nbBonnes(e, c) === 0 && ok(c)))) ajouter(c, plus);
  // encore moins de 3 : un fait de sa fiche pris plus loin (ce qu'Approfondir demandera), seulement à lire
  if (reste() > 0) for (const c of melanger(champsEtape(e, 4).filter(c => !champsEtape(e, 2).includes(c) && ok(c)))) ajouter(c, nbBonnes(e, c) >= 1 ? connus : plus);
  return { faits: [...nouveaux, ...plus, ...connus], connus };
}
// ---- Étape E2-7 (note 12, choix d'Aubin « 1A · 2B · 3A · 4A · 5A », présentation A « liste à pictos ») ----
// L'écran « Sa vie » : avant les questions sur sa vie, les faits (3 au plus) sont montrés, chacun avec son picto ;
// puis 2 vrai ou faux sur ces faits. Après une erreur, la ligne du fait revient (« Sur sa carte »).
const PICTOS_VIE = {
  mange: '<path d="M8 3v6a2 2 0 0 0 4 0V3M10 9v12M16 3c-1.5 1.5-2 4-2 6.5 0 1.2.8 2 2 2V21"/>',   // VF4 : une fourchette et un couteau (avant : un insecte)
  nid: '<path d="M3 11h18M4 11c1 5 4 8 8 8s7-3 8-8"/><circle cx="10" cy="9.2" r="1.8"/><circle cx="14" cy="9.2" r="1.8"/>',
  saison: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  nuit: '<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>',
  hiver: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
  defense: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
  milieu: '<path d="M12 21V10M12 10c-4 0-6-3-6-6 4 0 6 2 6 6zM12 13c4 0 6-3 6-6-4 0-6 2-6 6z"/>',
  trace: '<ellipse cx="12" cy="15" rx="4" ry="5"/><circle cx="6.5" cy="8" r="1.6"/><circle cx="10" cy="5.5" r="1.6"/><circle cx="14" cy="5.5" r="1.6"/><circle cx="17.5" cy="8" r="1.6"/>',
  groupe: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c1-3 3-4.5 5-4.5s4 1.5 5 4.5M11 19c1-3 3-4.5 5-4.5s4 1.5 5 4.5"/>',
  jour: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',   // R280 : actif le jour
  oeuf: '<path d="M12 3.5c-3.3 0-6 5-6 9.2a6 6 0 0 0 12 0c0-4.2-2.7-9.2-6-9.2z"/>',                                                                    // R280 : œufs, petits, naissance
  autre: '<circle cx="12" cy="12" r="7"/><path d="M12 8v5M12 16v.5"/>'
};
function sortePictoVie(champ) {
  if (/petits|oeufs|incubation|gestation|naissance|larve|metamorphose/.test(champ)) return "oeuf";   // R280 (44.02)
  if (/estran/.test(champ)) return "milieu";
  if (/regime|proies|chasse|alimen/.test(champ)) return "mange";
  if (/nid|logis|abri|terrier/.test(champ)) return "nid";
  if (/hiver|hiberna/.test(champ)) return "hiver";
  if (/activite/.test(champ)) return "nuit";
  if (/saison|periode|frai|ponte|reproduction|croiser|observation/.test(champ)) return "saison";
  if (/defense|predateur/.test(champ)) return "defense";
  if (/milieu|habitat/.test(champ)) return "milieu";
  if (/indice|trace/.test(champ)) return "trace";
  if (/groupe|social/.test(champ)) return "groupe";
  return "autre";
}
function pictoVie(champ, valeur) {
  // R239 (36.30) : le régime alimentaire a son propre dessin (feuille pour « herbivore », insecte pour « insectivore »…)
  // VF4 : la façon de chasser aussi (avant : le dessin « mange », un insecte, pour « il guette ses proies à l'affût »)
  if (["regime_alimentaire_type", "chasse_principale"].includes(champ) && estRenseigne(valeur) && valeur !== "NA")
    return `<span class="sv-picto sv-img" aria-hidden="true"><img src="Pictos/${champ}__${nomDeFichier(valeur)}.svg" alt="" onerror="this.remove()"></span>`;
  const sorte = champ === "activite" && /jour/i.test(String(valeur)) && !/nuit/i.test(String(valeur)) ? "jour" : sortePictoVie(champ);   // R280 : un soleil pour « surtout le jour »
  return `<span class="sv-picto" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${PICTOS_VIE[sorte]}</svg></span>`;
}
function valeurFaitVie(espece, champ) {
  const q = QUESTIONS.find(x => x.champ === champ);
  if (!q) return null;
  return session && session.vieBonnes && champ in session.vieBonnes ? session.vieBonnes[champ] : (q.tirer ? q.tirer(espece) : valeurDe(espece, q));
}
function phraseFaitVie(espece, champ) {
  const q = QUESTIONS.find(x => x.champ === champ);
  if (!q) return "";
  if (!q.affirmation || (q.vraiFauxSaVie && !affirmationVraieDe(q, valeurFaitVie(espece, champ), espece))) return phraseALire(espece, champ, valeurFaitVie(espece, champ));   // R280 (44.02) : un fait seulement à lire ; PQ1
  // R280 : la ligne des prédateurs, quand elle est seulement à lire, cite 3 animaux au plus (le rougegorge en avait 7)
  if (champ === "predateurs" && typeof affPredateurs === "function" && session && !(session.vieNouveaux || []).includes(champ))
    return affPredateurs(valeurFaitVie(espece, champ), espece, 3);
  return q.affirmation(valeurFaitVie(espece, champ), espece);
}
function ligneSaVie(champ, phrase, valeur, connu) {
  if (valeur === undefined && session && session.focus) { try { valeur = valeurFaitVie(session.focus, champ); } catch (e) { valeur = null; } }
  return `<div class="sv-ligne${connu ? " sv-connu" : ""}">${pictoVie(champ, valeur)}<span class="sv-texte">${echapper(phrase)}${connu ? ` <small class="sv-deja">déjà noté</small>` : ""}</span></div>`;
}
// ---- Étape R282 (1B) : le temps qui tourne ----
//   Les temps possibles d'une espèce, dans l'ordre de préférence à égalité : sa vie, son cri, son empreinte, son autre forme,
//   son détail (le moins parlant : « le bec est évident et n'apporte rien », 11/11, en dernier).
//   • « Sa vie » : s'il reste un fait de sa vie à demander ;
//   • son cri : s'il a un cri pas encore reconnu, que le son n'est pas coupé et que la Rencontre ne s'ouvre pas déjà « par le cri » ;
//   • son empreinte, son détail : pas encore trouvés ;
//   • son autre forme : une forme nettement différente (R254).
//   Mémoire de la partie (comme les entrées) : tempsVus[expédition] = les temps des Rencontres déjà commencées.
const tempsVus = {};
function tempsPossibles(x, e, nouveauxVie, entree) {
  const p = [], c1 = champsEtape(e, 1), manque = c => c1.includes(c) && nbBonnes(e, c) === 0;
  if (nouveauxVie.length) p.push("vie");
  if (manque("cri_son") && entree !== "cri" && !(sonDemande && !sonActif)) p.push("cri");
  if (manque("empreinte_nom")) p.push("empreinte");
  if (typeof QUESTION_FORME_ACTIVE !== "undefined" && QUESTION_FORME_ACTIVE && typeof formeAPoser === "function" && formeAPoser(e, x)) p.push("forme");
  const d = traitsEtape1(e)[0];
  if (d && manque(d)) p.push("detail");
  return p;
}
function choisirTemps(x, possibles) {
  const vus = tempsVus[x.id] = tempsVus[x.id] || [];
  if (!possibles.length) { vus.push(""); return ""; }
  const derniere = vus[vus.length - 1];
  let ok = possibles.filter(t => t !== derniere);
  if (!ok.length) ok = possibles;                      // rien d'autre à offrir : le même temps plutôt qu'aucun
  const compte = t => vus.filter(v => v === t).length, min = Math.min(...ok.map(compte));
  let choix = ok.filter(t => compte(t) === min);
  if (choix.length > 1) choix = choix.filter(t => t !== "detail");   // le détail seulement s'il n'y a rien d'autre à égalité
  const t = auHasard(choix);
  vus.push(t);
  return t;
}
// Le champ demandé à l'étape 1 pour un temps (rien pour « Sa vie » et l'autre forme, qui ne sont pas des questions d'étape 1)
function champTemps(e, t) {
  return t === "cri" ? "cri_son" : t === "empreinte" ? "empreinte_nom" : t === "detail" ? (traitsEtape1(e)[0] || "")
    : t === "allure" ? (traitSecours(e) || "") : "";   // R347
}
// ---- Étape R347 (choix d'Aubin du 28/11 : « Un trait d'allure ») : sans « Sa vie », une espèce sans cri, sans empreinte,
//   sans autre forme, sans détail parlant et sans « Étonnant » n'aurait plus que sa photo (134 espèces sur 706, surtout insectes,
//   poissons, mollusques). Sa Rencontre demande alors UN TRAIT DE SON ALLURE (temps « allure »), le plus parlant qu'elle a :
//   • d'abord un détail que sa carte « Pour la reconnaître » dit avec les mots de la réponse (règle R272), même peu parlant ;
//   • sinon un trait de l'ensemble qu'on voit sur la photo (couleur, robe, forme du corps, bec, silhouette), le plus parlant ;
//   • sinon son détail le plus parlant (nageoires, ailes, antennes…), même si sa carte ne le dit pas (il vient d'être vu sur la photo).
//   Une espèce sans aucun trait d'allure posable (escargot, seiche…) garde une Rencontre courte : sa photo seule.
//   La photo est cachée pendant la question et se montre après : on la reconnaît de mémoire. Ce trait n'est pas exigé pour
//   l'étape 1 (champsRequis ne garde que les champs de champsEtape(e, 1)) : une erreur ne bloque rien, la case reste à trouver.
const memoTraitSecours = new Map();
function traitSecours(e) {
  if (!e) return null;
  if (memoTraitSecours.has(e.nom_courant)) return memoTraitSecours.get(e.nom_courant);
  let res = null;
  try {
    const portrait = new Set(QUESTIONS_PORTRAIT.map(q => q.champ)), posables = new Set(questionsPossibles(e).map(q => q.champ));
    const tous = champsPossibles(e).filter(c => portrait.has(c) && posables.has(c) && !TRAITS_PEU_PARLANTS.includes(c) && c !== "museau_forme"
      && !(c === "couleur_dominante" && coquillageCouleurVariable(e)));
    const ordre = [...traitsAllure(e, NB_TRAITS_ALLURE, 0.001)].filter(c => tous.includes(c));   // du plus parlant au moins parlant
    const r = typeof reperesDe === "function" ? reperesDe(e) : null;
    const l = r ? (typeof reperesPourForme === "function" ? reperesPourForme(r, formePourPhoto(r, "")) : r.reperes) : [];
    const ditParLaCarte = c => {
      const ps = PARTIES_DES_TRAITS[c], q = QUESTIONS.find(x => x.champ === c), v = q ? q.valeur(e) : null;
      if (!ps || !estRenseigne(v) || String(v).startsWith("NA")) return false;
      return l.filter(x => ps.includes(x.partie) || MOTS_DES_PARTIES.some(([re, p]) => ps.includes(p) && re.test(String(x.texte || ""))))
              .some(x => repereDitLaReponse(x.texte, v, c));
    };
    const ensemble = new Set(elementsEnsemble(e).map(x => x.champ));
    res = ordre.find(c => !TRAITS_ENSEMBLE.includes(c) && ditParLaCarte(c)) || ordre.find(c => TRAITS_ENSEMBLE.includes(c) && ensemble.has(c))
      || ordre.find(c => !TRAITS_ENSEMBLE.includes(c)) || null;   // en dernier : son détail le plus parlant, même si sa carte ne le dit pas
  } catch (err) { res = null; }
  if (typeof reperesDe === "function") memoTraitSecours.set(e.nom_courant, res);   // (repères pas encore chargés : rien en mémoire)
  return res;
}
function montrerSaVie(tirage) {
  const espece = session.focus;
  const connus = session.vieConnus || [];   // R263 : ce qu'on savait déjà, montré sans question
  const lignes = (session.vieFaits || []).map(c => { const p = phraseFaitVie(espece, c); return p ? ligneSaVie(c, p, undefined, connus.includes(c)) : ""; }).join("");
  // R239 (notes 30 et 36) : le titre dit que c'est un moment de lecture ; la phrase « 2 questions sur ces lignes, juste après. » est retirée
  carteAnnonce(espece, espece.nom_courant, "", `<div class="sa-vie">${lignes}</div>`, "Continuer", tirage, false);
  document.getElementById("revision").textContent = "Quelques informations sur sa vie";
}
function rappelSaVie(champ, phrase) {
  return `<div class="sv-rappel"><div class="sv-rappel-titre">Sur sa carte</div>${ligneSaVie(champ, phrase)}</div>`;
}
// Étape RF6 : quand la photo est reconnue, l'ensemble en pictogrammes (ce qu'on ne demande plus : couleur, robe, corps, bec)
// Étape R238 : les éléments de l'ensemble (dessin, libellé, texte), aussi pour les tuiles « Sa silhouette » de l'écran « Bravo ! »
function elementsEnsemble(e) {
  return TRAITS_ENSEMBLE.map(c => QUESTIONS.find(q => q.champ === c)).filter(q => q && (!q.pour || q.pour(e))).map(q => {
    let v; try { v = valeurDe(e, q); } catch (err) { return null; }
    if (!estRenseigne(v) || v === "NA" || String(v).startsWith("NA")) return null;
    const texte = q.affichageFiche ? q.affichageFiche(e, v) : majuscule(String(v));
    const dessin = q.sansImage || q.format !== "picto" ? "" : dessinReponse(q.colonnePicto, v);
    return { dessin, libelle: q.libelle || "", texte, champ: q.champ };   // R270 : + le champ (n° 17, ce qui a été montré)
  }).filter(Boolean).slice(0, 3);
}
function pictosEnsemble(e) {
  const lignes = elementsEnsemble(e).map(x => `<span class="pe-ensemble-item">${x.dessin ? `<span class="picto">${x.dessin}</span>` : ""}<span><small>${echapper(x.libelle)}</small>${x.texte}</span></span>`);
  return lignes.length ? `<span class="pe-ensemble">${lignes.join("")}</span>` : "";
}
// ---- Étape RF2 (choix d'Aubin : « apprendre à chaque question ») : « Bravo ! … Et aussi : … » ----
//   Après un trait d'allure trouvé, un détail physique de sa fiche (colonne adaptations_physiques) : de préférence
//   sur la même partie du corps, sinon un autre détail pas encore montré dans cette Rencontre.
const PARTIES_ADAPTATIONS = { bec_forme: /bec/, bec_couleur: /bec/, ornement_tete: /huppe|crête|crete|tête|tete|corne|bois/,
  queue_forme: /queue/, queue_vol: /queue/, queue_poisson: /queue|nageoire/, queue_adulte: /queue/, oreilles_forme: /oreille/, oreilles_taille: /oreille/,
  pattes_aspect: /patte|doigt|serre/, pattes_type: /patte|doigt|serre/, doigts_disposition: /doigt|patte/, corps_forme: /corps|forme/,
  nageoires_dos: /nageoire|épine|epine/, barbillons: /barbillon/, antennes_forme: /antenne/, ailes_repos: /aile/, ailes_visibles: /aile/,
  couleur_dominante: /plumage|pelage|robe|couleur|tache|bande|miroir|rayure/, robe: /plumage|pelage|robe|tache|bande|rayure|point/,
  coquille: /coquille/, peau_texture: /peau|pustule|glande/, pupille_forme: /pupille|œil|oeil|yeux/, yeux_couleur: /œil|oeil|yeux/ };
// Étape RF1 : « Qui rencontrer ensuite ? » — le joueur choisit ; chaque silhouette a un mot de terrain (jamais le nom)
const MOTS_TERRAIN = {
  "Falaises et rochers": "Sur les rochers", "Alpages et pelouses d'altitude": "Dans l'alpage", "Forêt": "Sous les arbres",
  "Campagne, haies et jardins": "Le long de la haie", "Rivières et torrents": "Au bord de la rivière", "Landes et coteaux secs": "Sur le coteau sec",
  "Mares et étangs": "Au bord de l'étang", "Lacs": "Dans le lac", "Marais": "Dans le marais", "Mer et océan": "Près de la mer",
  "Estuaires et lagunes": "Dans la lagune", "Dunes et plages": "Sur la dune", "Garrigue et maquis": "Dans la garrigue" };
function pasEncoreRencontree(x, e) { return !faiteDans(x, e, 1) && !estIdentifiee(e) && !estTentee(x, e); }
// Étape R184 : la photo ratée dans la révision revient une fois, à la fin (une question de plus)
function revueARepreendre(e) {
  const info = defi && defi.expedition;
  if (!info || !info.revue || info.toutEnReprise || defi.questionReprise) return false;
  defi.reprisesFin = defi.reprisesFin || [];
  if (defi.reprisesFin.includes(e.nom_courant)) return false;
  defi.reprisesFin.push(e.nom_courant);
  defi.total = defi.total + 1;
  return true;
}
// Étape R184 : ratée à la reprise → elle compte ici quand même ; elle reviendra dans les prochaines parties
function revuePassee(e) {
  const info = defi && defi.expedition;
  if (!info || !info.revue || !defi.questionReprise) return false;
  marquerRevue(info.id, e);
  defi.revuesPassees = (defi.revuesPassees || 0) + 1;
  if (defi.manquees) defi.manquees = defi.manquees.filter(m => m.espece !== e);   // déjà reposée : pas de « Essayer à nouveau » en plus
  return true;
}
function avecPhoto(e) { return estRenseigne(e.photo); }
let intermede = null;
function fermerIntermede() {
  const z = document.getElementById("intermede-exp");
  if (z) z.remove();
  if (intermede && intermede.son) intermede.son.pause();
  intermede = null;
}

// Une Rencontre ordinaire : la fin de Rencontre retrouve ses boutons
// Étape R187 (11/11, choix d'Aubin, n° 6 et 8) : après la Rencontre de l'espèce du jour, on s'arrête là (une seule espèce par jour) :
// la phrase « Rencontrée aujourd'hui… » et un seul bouton, « Retour à l'accueil » (plus d'« Autre rencontre aléatoire »).
const PHRASE_FIN_DU_JOUR = "Rencontrée aujourd'hui. Une autre espèce vous attend demain.";
function finRencontreOrdinaire(s) {
  const zone = document.getElementById("exp-fin-session");
  if (zone) { zone.classList.add("cache"); zone.innerHTML = ""; }
  const t = document.getElementById("titre-fin-session"); if (t) t.textContent = "Rencontre terminée";
  const principal = document.getElementById("bouton-rejouer"), accueil = document.getElementById("bouton-fin-accueil");
  document.querySelectorAll("#fin-session .fin-du-jour").forEach(p => p.remove());
  if (s && s.duJour) {
    // Étape R381 (note 10b du 04/12, maquette E3) : la suite est le lieu en cours (« Partir · Camargue ▶ »), « Retour à l'accueil »
    //   reste à côté ; plus de phrase « Rencontrée aujourd'hui… » qui fermait la porte. Sans lieu ouvert : comme avant.
    const suiteJ = typeof suiteApresDuJour === "function" ? suiteApresDuJour() : null;
    if (suiteJ) {
      principal.textContent = suiteJ.texte;
      principal.onclick = () => { session = null; suiteJ.action(); window.scrollTo(0, 0); };
      accueil.textContent = "Retour à l'accueil";
      accueil.classList.remove("cache");
      return;
    }
    principal.insertAdjacentHTML("afterend", `<p class="fin-du-jour">${PHRASE_FIN_DU_JOUR}</p>`);   // juste sous le bouton
    principal.textContent = "Retour à l'accueil";   // R351 ; R369 : l'espèce du jour est sur l'Accueil
    principal.onclick = () => accueil.click();
    accueil.classList.add("cache");
    return;
  }
  principal.textContent = "Autre rencontre aléatoire";
  principal.onclick = () => rencontreAleatoire();
  accueil.classList.remove("cache");
}



const PAS_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="15.5" rx="5" ry="6" fill="currentColor"/><circle cx="5.8" cy="7.5" r="2.3" fill="currentColor"/><circle cx="9.8" cy="4.6" r="2.3" fill="currentColor"/><circle cx="14.3" cy="4.6" r="2.3" fill="currentColor"/><circle cx="18.3" cy="7.5" r="2.3" fill="currentColor"/></svg>`;
function dessinPas(n, total = NB_ETAPES) { return `<span class="pas">${Array.from({ length: total }, (_, i) => `<span class="${i < n ? "pris" : ""}">${PAS_SVG}</span>`).join("")}</span>`; }

// ---- La page du territoire : « Vos expéditions » (6 cartes, ou toutes) ----
let toutesLesExpeditionsVisibles = false;
function choisirCartes(t) {
  const liste = expeditionsDe(t), ouvertes = expeditionsOuvertes(t);
  const etat = x => etatExpedition(x, ouvertes);
  const enCours = liste.filter(x => etat(x) === "encours"), nouvelles = liste.filter(x => etat(x) === "nouvelle");
  const finies = liste.filter(x => etat(x) === "finie").reverse(), fermees = liste.filter(x => etat(x) === "fermee");
  return [...enCours, ...nouvelles, ...finies, ...fermees].slice(0, 6);
}
function carteExpedition(x, etat) {
  const etiquettes = { finie: [libelleTerminee(x), expeditionComplete(x) ? "fin complete" : "fin"], encours: ["En cours", "cours"], nouvelle: ["Nouvelle !", "nouv"], fermee: ["À ouvrir", "ferm"] };   // R131
  const [lib, cl] = etiquettes[etat];
  return `<button class="exp-carte ${etat}" data-id="${x.id}">
      <span class="exp-ph"><img src="${photoExp(x)}" alt="" loading="lazy"></span>
      <span class="exp-corps"><b>${x.titre}</b>${dessinGain(x)}
        <span class="exp-tag ${cl}">${etat === "fermee" ? "🔒 " : ""}${lib}</span><small>${avantDepart(x, etat) ? htmlNouveautes(x) : `${x.liste.length} espèces`}</small></span></button>`;   // R350
}
function dessinerExpeditions(t) {
  const zone = document.getElementById("ac-expeditions");
  if (!zone) return;
  const liste = expeditionsDe(t);
  if (!liste.length) { zone.classList.add("cache"); return; }
  zone.classList.remove("cache");
  if (aDesLieux(t)) { dessinerAlbum(t, zone); return; }       // étape 290 : l'album des lieux (maquette A)
  if (aDesChapitres(t)) { dessinerChemin(t, zone); return; }   // étape 287 : maquette A « le carnet de chapitres »
  zone.classList.remove("chemin");
  const ouvertes = expeditionsOuvertes(t);
  const cartes = toutesLesExpeditionsVisibles ? liste : choisirCartes(t);
  const finies = liste.filter(x => empreintesExp(x) >= NB_ETAPES).length, enCours = liste.filter(x => etatExpedition(x, ouvertes) === "encours").length;
  zone.innerHTML = `<div class="exp-tete"><h2>Vos sorties</h2>
      <small>${finies} terminée${finies > 1 ? "s" : ""} · ${enCours} en cours · ${liste.length} au total ·
      <button class="duo-autres" id="exp-toutes">${toutesLesExpeditionsVisibles ? "Voir moins" : `Voir les ${liste.length}`}</button></small></div>
    <div class="exp-grille">${cartes.map(x => carteExpedition(x, etatExpedition(x, ouvertes))).join("")}</div>`;
  zone.querySelectorAll(".exp-carte").forEach(b => b.onclick = () => {
    const x = expeditionParId(b.dataset.id);
    if (b.classList.contains("fermee")) afficherBulle("S'ouvre en finissant une sortie en cours");
    else allerExpedition(x);   // étape R339
  });
  document.getElementById("exp-toutes").onclick = () => { toutesLesExpeditionsVisibles = !toutesLesExpeditionsVisibles; dessinerExpeditions(t); };
}

// ---- Étape 287 : la page du territoire en chapitres (maquette A « le carnet de chapitres », choisie le 25/10) ----
//   1. le chapitre en cours : ses expéditions en cartes (photo de l'espèce vedette) + la finale « Qui vit avec qui ? » ;
//   2. « Où partez-vous ensuite ? » : les deux chapitres du carrefour suivant ;
//   3. « Le chemin » : les autres chapitres (terminés, ouverts ou plus tard).
function photoMini(src) {
  if (!src) return "";
  return src.includes("Images/Paysages/") ? src.replace("Images/Paysages/", "Images/Paysages/mini/") : src.replace("Images/", "Images/mini/");
}
function imgMini(src, alt, classe) {
  return src ? `<img${classe ? ` class="${classe}"` : ""} src="${photoMini(src)}" alt="${echapper(alt || "")}" loading="lazy" onerror="if (this.src.includes('/mini/')) this.src='${src}';">` : "";
}
function vedetteDe(x) { return (x.vedette && x.liste.find(e => e.nom_courant === x.vedette)) || x.liste.find(e => estRenseigne(e.photo)) || x.liste[0]; }
// Étape 293 : la photo d'une espèce, ou sa silhouette quand la photo est « à venir » ; la photo d'une expédition
function photoEsp(e) { return estRenseigne(e.photo) ? e.photo : fichierSilhouette(e); }
// Étape R281 (44.07 suite) : les petits ronds (bande des espèces d'une expédition, d'une Rencontre, d'Approfondir) chargeaient
//   la GRANDE photo d'origine (960 px) pour un rond de 40 px : sur téléphone, un second gros fichier par espèce, en plus de la
//   photo de l'écran. Ils prennent maintenant la miniature (360 px), déjà chargée d'avance ; la grande photo reste en secours.
function srcRond(e) {
  if (!estRenseigne(e.photo)) return `src="${fichierSilhouette(e)}"`;
  return `src="${photoMini(e.photo)}" onerror="if (this.src.includes('/mini/')) this.src='${e.photo}';"`;
}
function photoExp(x) { return x.photo || photoEsp(vedetteDe(x)); }
function carteChapitre(x, etat) {
  const etiquettes = { finie: [libelleTerminee(x), expeditionComplete(x) ? "fin complete" : "fin"], encours: ["En cours", "cours"], nouvelle: ["Nouvelle", "nouv"], fermee: ["Bientôt", "ferm"] };   // R131
  const [lib, cl] = etiquettes[etat];
  const v = vedetteDe(x), connues = dejaConnues(x);
  const detail = avantDepart(x, etat) ? htmlNouveautes(x) : `${x.liste.length} espèces`;   // R350 (avant : « déjà 5 sur 7 connues »)
  return `<button class="exp-carte chap ${etat}" data-id="${x.id}">
      <span class="exp-ph">${imgMini(x.photo || photoEsp(v), v.nom_courant)}</span>
      <span class="exp-corps"><b>${x.titre}</b>${dessinGain(x)}
        <span class="exp-ligne"><span class="exp-tag ${cl}">${lib}</span><small>${detail}</small></span></span></button>`;
}
// Étape 294 : « du lac de Lourdes », « de la vallée d'Aspe », « de Saint-Jean-Pied-de-Port »
function deLieu(nom) {
  // Étape R149 : d'abord la table de « Vous êtes … » (R124), qui connaît les 121 lieux
  const prep = typeof VOUS_ETES_LIEU !== "undefined" && VOUS_ETES_LIEU[nom];
  if (prep) {
    const m = nom.match(/^(Le |La |Les |L')(.+)$/), reste = m ? m[2] : nom;
    const commun = !m && /^(Lacs?|Golfe|Marais|Forêt|Vallée|Baie|Gorges|Monts?|Plateau|Cirque|Col|Pic|Puy|Cap|Causse|Étangs?|Tourbières?|Réserve|Plaine|Côte|Dune|Estuaire|Barthes|Coteaux|Falaises|Bouches|Désert|Presqu'île|Chaîne|Reculée|Saut|Château|Ballon|Massif|Bocage|Île) /.test(nom);
    const n = commun ? nom.charAt(0).toLowerCase() + nom.slice(1) : reste;
    const de = { "dans le": "du ", "au": "du ", "sur le": "du ", "dans la": "de la ", "à la": "de la ", "sur la": "de la ",
                 "dans les": "des ", "aux": "des ", "sur les": "des ", "dans l'": "de l'", "à l'": "de l'", "sur l'": "de l'" }[prep];
    if (de) return de + n;
    if (m) return { "Le ": "du ", "La ": "de la ", "Les ": "des ", "L'": "de l'" }[m[1]] + reste;   // « en » : de la Brenne
    if (nom === "Suisse normande") return "de la Suisse normande";
    return (/^[AEIOUÉÈÎ]/i.test(nom) ? "d'" : "de ") + nom;   // « à », « en » : de Sologne, d'Ajaccio…
  }
  const art = nom.match(/^(Le |La |Les |L')(.+)$/);   // étape R149 : « du Hohneck… », « des étangs de la Dombes »
  if (art) return { "Le ": "du ", "La ": "de la ", "Les ": "des ", "L'": "de l'" }[art[1]] + art[2];
  const bas = nom.charAt(0).toLowerCase() + nom.slice(1);
  if (/^(Calanques|Cascades|Gorges|Étangs|Lacs|Monts) /.test(nom)) return "des " + bas;
  if (/^(Lac|Cirque|Col|Pic|Mont|Bois|Marais|Plateau|Val|Cap|Parc|Puy) /.test(nom)) return "du " + bas;
  if (/^(Vallée|Forêt|Tourbière|Réserve|Plaine|Baie|Côte|Montagne) /.test(nom)) return "de la " + bas;
  return (/^[AEIOUÉÈ]/i.test(nom) ? "d'" : "de ") + nom;
}
// Étape 333 (30/10) : la carte de la finale a un vrai visuel — une mosaïque des photos des espèces reliées dans le lieu
//   (4 photos au plus, les espèces des liens, dans l'ordre des liens). Sans lien : l'ancien picto reste.
// Étape R92 (Revoir 9, choix A2) : « la toile » — un rond au centre relié à cinq autres (un lieu et ses espèces)
// Étape R291 (choix 1B du 22/11) : le même dessin que « Leurs liens » (deux cercles qui se chevauchent), à la place de l'étoile
const PICTO_LIENS = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="12" r="5.6"/><circle cx="15" cy="12" r="5.6"/></svg>`;
function especesDesLiens(t, nom, n = 4) {
  const vues = [], liste = [];
  for (const k of liensDuLieu(t, nom)) for (const x of [k.a, k.nature_b === "element" ? null : k.b]) {
    const e = x && especeParNom(x);
    if (e && estRenseigne(e.photo) && !vues.includes(e.nom_courant)) { vues.push(e.nom_courant); liste.push(e); }
  }
  return liste.slice(0, n);
}
function mosaiqueFinale(t, c) {
  const esp = especesDesLiens(t, c.nom);
  const etiquette = `<small class="finale-etiq">${PICTO_LIENS}${estLieu(c) ? "Finale du lieu" : "Finale du chapitre"}</small>`;
  if (esp.length < 2) return `<span class="exp-ph finale-ph">${PICTO_LIENS}<small>${estLieu(c) ? "Finale du lieu" : "Finale du chapitre"}</small></span>`;
  return `<span class="exp-ph finale-mosaique n${esp.length}">${esp.map(e => imgMini(e.photo, e.nom_courant)).join("")}${etiquette}</span>`;
}
function carteFinale(t, c) {
  const fini = chapitreFini(t, c), dispo = finaleDisponible(t, c), ouverte = finaleOuverte(t, c), faite = finaleFaite(t, c.nom);   // étape 301
  const [lib, cl] = faite ? ["Terminée", "fin"] : ouverte ? ["Ouverte", "nouv"] : (fini && !dispo) ? ["Bientôt disponible", "ferm"] : [estLieu(c) ? "Fin du lieu" : "Fin du chapitre", "ferm"];
  return `<button class="exp-carte chap finale${ouverte || faite ? "" : " fermee"}" id="exp-finale" type="button">
      ${mosaiqueFinale(t, c)}
      <span class="exp-corps"><b>La finale du lieu</b>${dessinPas(faite ? EMPREINTES_FINALE : 0, EMPREINTES_FINALE)}
        <span class="exp-ligne"><span class="exp-tag ${cl}">${lib}</span><small>${faite ? "Revoir la planche du lieu" : `les liens entre les espèces ${estLieu(c) ? echapper(deLieu(c.nom)) : "du chapitre"}`}</small></span></span></button>`;
}
function carteMilieu(t, c, ouvert, reste) {
  const liste = expeditionsDuChapitre(t, c.nom), nb = new Set(liste.flatMap(x => x.liste.map(e => e.nom_courant))).size;
  const vedettes = liste.slice(0, 4).map(vedetteDe);
  return `<article class="chap-choix${ouvert ? "" : " ferme"}">
      ${imgMini(c.photo, "", "chap-paysage")}
      <div class="chap-choix-corps">
        <div class="chap-choix-tete"><h3>${c.nom}</h3><small>${liste.length} sorties · ${nb} espèces</small></div>
        <div class="chap-vedettes">${vedettes.map(e => imgMini(photoEsp(e), e.nom_courant)).join("")}</div>
        ${ouvert ? `<button class="couv-go petit" data-chap="${echapper(c.nom)}" type="button">Partir ici ▶</button>`
                 : `<small class="exp-verrou">🔒 ${reste}</small>`}
      </div></article>`;
}
function dessinerChemin(t, zone) {
  zone.classList.add("chemin");
  const ouvertes = expeditionsOuvertes(t), c = chapitreCourant(t);
  if (!c) return;
  const tous = chapitresDe(t), liste = expeditionsDuChapitre(t, c.nom);
  const finies = finiesChapitre(t, c.nom), num = c.carrefour + 1;
  const suivants = tous.filter(p => p.carrefour === c.carrefour + 1);
  const ouvertSuite = carrefourOuvert(t, c.carrefour + 1);
  const manque = Math.max(0, FINIES_POUR_CARREFOUR - finies);
  const reste = `encore ${manque} sortie${manque > 1 ? "s" : ""} à terminer ici`;
  const autres = tous.filter(p => p !== c && !suivants.includes(p));
  const etatChap = p => chapitreFini(t, p) ? "Terminé" : chapitreOuvert(t, p) ? (finiesChapitre(t, p.nom) ? `${finiesChapitre(t, p.nom)} terminée${finiesChapitre(t, p.nom) > 1 ? "s" : ""}` : "Ouvert") : `Chapitre ${p.carrefour + 1} · plus tard`;
  zone.innerHTML = `
    <div class="chap-tete">
      ${imgMini(c.photo, "", "chap-tete-ph")}
      <div class="chap-tete-texte"><div class="etiq-jeu">Chapitre ${num}</div><h2>${c.nom}</h2></div>
      <small><b>${finies}</b> sortie${finies > 1 ? "s" : ""} terminée${finies > 1 ? "s" : ""} sur ${liste.length}</small>
    </div>
    <div class="exp-grille chap-grille">${liste.map(x => carteChapitre(x, etatExpedition(x, ouvertes))).join("")}${carteFinale(t, c)}</div>
    ${suivants.length ? `<div class="chap-suite">
      <div class="etiq-jeu">Chapitre ${num + 1} · à vous de choisir</div>
      <h2>Où partez-vous ensuite ?</h2>
      <p class="jeu-sous">${ouvertSuite ? "Les deux milieux sont ouverts. Celui que vous ne choisissez pas vous attend pour plus tard."
        : `Ils s'ouvrent quand ${FINIES_POUR_CARREFOUR} sorties de ce lieu sont terminées : ${reste}.`}</p>
      <div class="chap-choix-grille">${suivants.map(p => carteMilieu(t, p, ouvertSuite, reste)).join("")}</div></div>` : ""}
    ${autres.length ? `<div class="chap-loin"><h3>Le chemin</h3><div class="chap-loin-grille">${autres.map(p => {
      const ouv = chapitreOuvert(t, p);
      return `<${ouv ? "button" : "div"} class="chap-loin-item${ouv ? " ouvert" : ""}"${ouv ? ` data-chap="${echapper(p.nom)}" type="button"` : ""}>
        ${imgMini(p.photo, "")}<span><b>${p.nom}</b><small>${etatChap(p)}</small></span></${ouv ? "button" : "div"}>`;
    }).join("")}</div></div>` : ""}`;
  zone.querySelectorAll(".exp-carte[data-id], .chemin-arret[data-id]").forEach(b => b.onclick = ev => {
    const x = expeditionParId(b.dataset.id);
    if (b.classList.contains("fermee")) afficherBulle("Elle s'ouvrira quand vous aurez commencé une des sorties proposées");
    else if (ev.target.closest("[data-memoire]") && typeof lancerMemoire === "function") lancerMemoire(x);   // étape R393 : « De mémoire »
    else clicArretSimple(ev, x);   // étape R338 : partir d'un toucher
  });
  document.getElementById("exp-finale").onclick = () => afficherBulle(chapitreFini(t, c)
    ? "La finale de ce lieu arrive bientôt dans le jeu"
    : "La finale s'ouvre quand toutes les sorties du lieu sont terminées");
  zone.querySelectorAll("[data-chap]").forEach(b => b.onclick = () => {
    choisirChapitre(t, b.dataset.chap);
    if (typeof dessinerCouverture === "function") dessinerCouverture(); else dessinerExpeditions(t);
    zone.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// ---- Étape 333 (30/10) : le bandeau qui reste en haut ----
// Quand la grande photo (page d'un lieu, écran d'une expédition) sort de l'écran, un bandeau réduit
// glisse en haut : petite photo, titre, et le bouton principal. On garde ainsi « sous le nez » où l'on est.
let observateurBandeau = null;
function bandeauCollant(zone, hero, o) {
  if (observateurBandeau) { observateurBandeau.disconnect(); observateurBandeau = null; }
  const vieux = zone.querySelector(".bandeau-collant"); if (vieux) vieux.remove();
  if (!hero) return;
  const b = document.createElement("div");
  b.className = "bandeau-collant" + (o.sombre ? " sombre" : "");
  b.setAttribute("aria-hidden", "true");
  b.innerHTML = `<button class="bc-retour" type="button" title="${echapper(o.retourTexte || "Retour")}">←</button>
    <span class="bc-ph">${o.photo ? `<img src="${photoMini(o.photo)}" alt="" onerror="this.src='${o.photo}'">` : ""}</span>
    <span class="bc-texte"><small>${o.sur || ""}</small><b>${echapper(o.titre)}</b></span>
    ${o.infos ? `<span class="bc-infos">${o.infos}</span>` : ""}
    ${o.bouton ? `<button class="couv-go petit bc-go" type="button">${o.bouton} <span aria-hidden="true">▶</span></button>` : ""}`;
  zone.appendChild(b);
  b.querySelector(".bc-retour").onclick = o.retour;
  const go = b.querySelector(".bc-go"); if (go && o.action) go.onclick = o.action;
  if (typeof IntersectionObserver !== "function") return;
  observateurBandeau = new IntersectionObserver(([en]) => {
    const voir = !en.isIntersecting && en.boundingClientRect.bottom < 0;
    b.classList.toggle("visible", voir); b.setAttribute("aria-hidden", voir ? "false" : "true");
  }, { threshold: 0 });
  observateurBandeau.observe(hero);
}

// ---- L'écran d'une expédition (vue-expedition) ----
let expeditionAffichee = null;
function ouvrirExpedition(x) { expeditionAffichee = x; montrer("expedition"); dessinerEcranExpedition(); window.scrollTo(0, 0);
  // R264 (Notion 39) : pendant qu'on lit la page, les photos des espèces de l'expédition se chargent (grandes et petites) :
  //   la Rencontre ou le défi les montre ensuite tout de suite. Un peu plus tard, pour ne pas ralentir la page elle-même.
  // R281 (44.07 suite) : dans l'ordre où le jeu en aura besoin — les silhouettes (la bande de la première Rencontre), les
  //   grandes photos, les petites, puis le reste de chaque Rencontre (pictos, empreintes, autres photos, sosies, fausses photos).
  //   Tout passe par une file (3 à la fois, priorité basse) : rien ne passe devant ce que l'écran demande.
  if (x && x.liste) setTimeout(() => {
    if (typeof fichierSilhouette === "function") prechargerFichiers(x.liste.map(e => fichierSilhouette(e)));
    prechargerEspeces(x.liste, false); prechargerEspeces(x.liste, true);
    if (typeof prechargerRencontre === "function") prechargerRencontre(x.liste, x);
  }, 300);
}
function dessinerEcranExpedition() {
  const zone = document.getElementById("vue-expedition"), x = expeditionAffichee;
  if (!zone || !x) return;
  const n = empreintesExp(x), cours = etapeEnCours(x);
  const couleur = (TERRITOIRES[x.territoire] || {}).couleur || "#1F3A2E";
  const ens = (typeof ETAPE2_ENSEMBLE !== "undefined" && ETAPE2_ENSEMBLE);   // étape E2-3 : l'étape 2 « Ensemble » (une expédition sans question n'a pas d'étape 2)
  const simple = true;   // R342 : une seule étape (les Rencontres ou le test), plus d'Approfondir ni de Leurs liens
  const etapes = porteSortie(x);   // R402 : un seul bouton, la sortie (37) ; avant : les deux portes, les étapes
  // Étape R127 (05/11, choix de l'utilisateur, artefact « Myriade · Cadre de l'étape en cours ») : le cadre « Les espèces »
  // montre l'avancée de l'étape en cours sous chaque photo — étapes 1 et 2 : petites cases + « 1/2 » ; étape 3 : petite barre
  // + « 9/14 » ; tout fini : les 3 médailles (bronze, argent, or) — R130 : « ✓ connue » à la place. Les lignes de cases ne sont plus dans les cartes des étapes.
  const kCadre = !etapeFinie(x, 1) ? 1 : simple ? 0 : !etapeFinie(x, 2) ? 2 : !approfondie(x) ? 4 : 0;
  if (typeof verifierPiste === "function") verifierPiste();   // étape R259 : la piste trouvée se termine ici aussi
  const cible = typeof pisteEnCours === "function" && suivi.piste && suivi.piste.exp === x.id ? pisteEnCours() : null;
  const especes = x.liste.map(e => {
    const id = estIdentifiee(e), deja = especeFaite(e, 1) && !estRevue(x, e);   // étape 317
    let marque, fait;
    if (kCadre === 2 && ens) {   // étape E2-3 : pas de cases par espèce à l'étape 2 « Ensemble »
      // Étape R245 (36.40, choix 40A du 17/11) : plus d'anneau ni de « ✓ comprise » ; toutes les espèces pareilles
      //   (le statut reste sur la fiche et dans l'Encyclopédie)
      fait = false;
      marque = "";
    } else if (kCadre === 1 && typeof TERRAIN_HABIT_R415 !== "undefined") {
      // R417 (bloc C) : la sortie d'aujourd'hui n'a plus d'étapes par case : plus de « 0/3 » sans légende sous les espèces ;
      //   une espèce rencontrée est marquée « au carnet », les autres restent « À découvrir »
      fait = faiteDans(x, e, 1);
      marque = id ? `<em class="exp-compte fait">✓ au carnet</em>` : "";
    } else if (kCadre) {
      const c = casesFiche(e, undefined, kCadre);
      fait = faiteDans(x, e, kCadre);
      const compte = kCadre === 1 && !fait && c.but && c.trouves >= c.but ? "déjà au carnet"
        : kCadre === 1 && !fait && estTentee(x, e) ? `${c.trouves}/${c.but} · à revoir` : `${fait ? "✓ " : ""}${c.trouves}/${c.but}`;   // étape R132
      marque = (kCadre === 4 ? `<span class="exp-mini-barre"><i style="width:${Math.round(100 * c.trouves / Math.max(1, c.but))}%"></i></span>`
                             : `<span class="fiche-cases">${c.html}</span>`) + `<em class="exp-compte${fait ? " fait" : ""}">${compte}</em>`;
    } else {
      fait = especeFaite(e, 4);
      marque = `<em class="exp-compte fait">✓ connue</em>`;   // étape R130 : plus de médailles dans l'expédition (pour l'instant)
    }
    return `<button class="exp-esp${id ? "" : " inconnue"}${fait ? " bien" : ""}${deja && kCadre === 1 ? " deja" : ""}${e === cible ? " piste-cible" : ""}" data-nom="${echapper(e.nom_courant)}" ${id ? "" : "disabled"}>
        <span class="exp-rond${estRenseigne(e.photo) ? "" : " silh"}"><img ${srcRond(e)} alt="" loading="lazy"></span><small>${id ? e.nom_courant : e === cible ? "Votre piste" : "À découvrir"}</small>${marque}</button>`;
  }).join("");
  const titreCadre = kCadre ? "La sortie" : expeditionComplete(x) ? `Sortie complète ${ETOILE_COMPLETE}` : "Sortie terminée";   // R267 (40.17)   // R239 (36.18a) : même numéro que la carte   // R131 : sans « Les espèces · » (demande de l'utilisateur)
  const aideCadre = kCadre === 1 ? `Leur nom se découvre pendant la sortie. Sélectionnez une espèce découverte pour ouvrir sa page.`
    : kCadre === 2 && ens ? "Comment ces espèces vivent ensemble ici : quelques questions qui en réunissent plusieurs. Sélectionnez une espèce pour ouvrir sa page."
    : kCadre === 2 ? "Deux choses à découvrir par espèce : où elle vit, ce qu'elle mange, quand la voir… Sélectionnez une espèce pour ouvrir sa page."
    : kCadre === 4 ? "Ce qui ne se voit pas : à découvrir de plus près, ou à tester. Sélectionnez une espèce pour ouvrir sa page."   // R250
    : simple ? "La sortie est terminée. Touchez une espèce pour ouvrir sa page : il reste peut-être des choses à y découvrir."   // étape R337
    : "Les trois étapes sont faites. Touchez une espèce pour ouvrir sa page : il reste peut-être des choses à y découvrir.";   // étape R130
  const lieuDeX = x.chapitre ? chapitreParNom(x.territoire, x.chapitre) : null;   // étape 290
  // Étape R381 (choix d'Aubin du 04/12, 22 h 07-22 h 09 ; maquette E2 ; note 2 « un peu triste ») : la photo de l'expédition
  //   plein écran (sa bannière, cachée sur téléphone depuis M8), le fil d'Ariane et la pastille « Expédition » sur la photo, une
  //   carte bleu nuit pleine posée en bas : le titre, « Expédition N sur M · N espèces · N reconnues », les ronds des espèces, puis
  //   les portes de toujours (37_simplifier.js) : un bouton principal, un lien. « Dernier test : 2 sur 7 » n'est plus en tête (une
  //   petite ligne neutre en bas, style.css). Expédition terminée : la suite (expédition suivante, finale, lieu suivant) et
  //   « Rejouer les Rencontres ». Dessous, comme avant : la piste, le test facultatif (Naturaliste) et la liste des espèces.
  //   Retirés de la page : « ← Retour à … » (le fil d'Ariane), la page de carnet du téléphone (M8), l'encadré « Et maintenant ? »
  //   (sa suite est le bouton de la carte).
  const suiteFin = etapeFinie(x, 1) ? suiteApresExpedition(x) : null;
  const actionsCarte = !etapeFinie(x, 1) ? etapes
    : `<div class="tr-jouer">${suiteFin ? `<button class="couv-go" id="exp-suite-carte" type="button"><b>${suiteFin.texte} <span aria-hidden="true">▶</span></b><small>${echapper(suiteFin.quoi)}</small></button>`
          : `<button class="couv-go" type="button" data-k="1"><b>Refaire la sortie <span aria-hidden="true">▶</span></b><small>${expeditionComplete(x) ? "Sortie complète" : "Sortie terminée"}</small></button>`}
        ${suiteFin ? `<button class="tr-lien" type="button" data-k="1">Refaire la sortie</button>` : ""}
        <small class="tr-gain">${dessinGain(x)} empreintes gagnées ici</small></div>`;
  const carteExp = `<div class="tr-titre"><h1>${echapper(x.titre)}</h1><span class="tr-sous">${ligneExpeditionTerrain(x)}</span></div>
      ${rondsExpeditionTerrain(x)}${actionsCarte}`;
  const arianeExp = [{ k: "territoire", texte: x.territoire }, ...(estLieu(lieuDeX) ? [{ k: "lieu", texte: lieuDeX.nom }] : []), { k: "expedition", texte: x.titre }];
  zone.innerHTML = `<div class="exp-ecran" style="--couleur-territoire:${couleur}">
    ${pageTerrain({ niveau: "expedition", photo: photoPageExpedition(x), alt: paysageExpedition(x) ? paysageExpedition(x).milieu : "",   /* R382 : le paysage du milieu */ ariane: arianeExp, carte: carteExp })}
    ${typeof bandeauPiste === "function" ? bandeauPiste(x) : ""}
    <div class="exp-corps-ecran">
      <div class="jeu-encart"><div class="etiq-jeu">${titreCadre}</div><p class="jeu-sous">${aideCadre}</p>
        <div class="exp-especes">${especes}</div></div></div></div>`;
  brancherAriane(zone, [versPageTerritoire, ...(estLieu(lieuDeX) ? [() => ouvrirLieu(x.territoire, lieuDeX.nom)] : [])]);   // R381
  if (typeof brancherBandeauPiste === "function") brancherBandeauPiste();   // étape R259
  const sc = document.getElementById("exp-suite-carte"); if (sc && suiteFin) sc.onclick = () => suiteFin.action();   // R381
  zone.querySelectorAll(".tr-carte button[data-k]").forEach(b => b.onclick = () => lancerExpedition(x, Number(b.dataset.k)));
  const suite = suiteExpedition(x) || suiteApresExpedition(x);   // R239 (8A) : le bouton du bandeau suit l'état (avant : « Étape 1 » lançait les Rencontres sans passer par les portes)
  //   R247 (6A) : expédition terminée → « Expédition suivante ▶ » / « La finale ▶ » / « Lieu suivant ▶ »
  bandeauCollant(zone, zone.querySelector(".terrain"), { photo: photoPageExpedition(x), sur: echapper(x.chapitre || x.territoire), titre: x.titre,
    infos: `${dessinPas(n)}<small>${n} / ${NB_ETAPES}</small>`, retourTexte: lieuDeX ? `Retour à ${lieuDeX.nom}` : "Retour au territoire",
    retour: () => estLieu(lieuDeX) ? ouvrirLieu(x.territoire, lieuDeX.nom) : montrer("accueil"),
    bouton: suite ? suite.texte : "", action: () => { if (suite) suite.action(); } });
  const em = zone.querySelector(".exp-maintenant");   // R247 (36.20)
  if (em) {
    em.querySelector(".em-suite").onclick = () => { const a = suiteApresExpedition(x); if (a) a.action(); };
  }
  brancherPorteSortie(zone, x);   // R402 : le bouton « Partir en sortie » (37)
  zone.querySelectorAll(".exp-esp:not(.inconnue)").forEach(b => b.onclick = () => ouvrirPageEspece(ESPECES.find(e => e.nom_courant === b.dataset.nom)));
}


// ==================================================================
// Étape 290 (25/10/2026) : l'album des lieux et la page d'un lieu
// Maquettes retenues par l'utilisateur : A « l'album des lieux » (cartes postales) + une page par lieu,
// D « entrer dans le lieu » (le territoire reste clair ; la page du lieu s'ouvre sur sa photo, puis passe en vert très sombre).
// ==================================================================
// Étape R91 (Revoir 9) : plus d'étiquette « Ouvert » quand le bouton « Partir ici » est là
function carteLieu(t, c) {
  const etat = etatLieu(t, c), liste = expeditionsDuChapitre(t, c.nom);
  const finies = liste.filter(x => empreintesExp(x) >= NB_ETAPES).length, v = vedetteLieu(t, c);
  const tags = { cours: [finaleAJouer(t, c) ? "Finale à jouer" : `En cours · ${finies} sur ${liste.length}`, "cours"], ouvert: ["Ouvert", "nouv"], fini: ["Terminé", "fin"],
                 ferme: [etat === "ferme" && prochainLieu(t) === c ? "Le prochain lieu" : "Plus tard", "ferm"] };   // étape R133 ; R160 : le chiffre passe en bas de la carte
  const [lib, cl] = tags[etat];
  const pro = etat === "ferme" && prochainLieu(t) === c && lieuPrecedent(t, c);   // étape R160
  const action = etat === "ferme" ? `<span class="exp-verrou">${PAS_SVG}<span>${pro ? texteManqueLieu(t, c, true) : "Plus tard"}</span></span>`
    : `<span class="lieu-aller">${finaleAJouer(t, c) ? "Jouer la finale" : etat === "cours" ? "Reprendre" : etat === "fini" ? "Revoir" : "Partir ici"}&nbsp;▶</span>`;   // étape R149
  return `<button class="lieu-carte ${etat}" data-lieu="${echapper(c.nom)}" type="button">
      <span class="lieu-ph">${imgMini(c.photo, "")}${v ? imgMini(photoEsp(v), v.nom_courant, "lieu-vedette") : ""}${etat === "ouvert" ? "" : `<span class="exp-tag ${cl}">${lib}</span>`}</span>
      <span class="lieu-corps"><small class="lieu-pays">${echapper(c.pays || "")}</small><b>${echapper(c.nom)}</b>
        <span class="lieu-milieux">${milieuxLieu(t, c).map(pastilleMilieu).join("")}</span>
        ${etat !== "ferme" && medailleLieu(t, c) >= 1 ? `<span class="lieu-med">${medailleSvg(medailleLieu(t, c))}<small>${MEDAILLES_LIEU[medailleLieu(t, c)].titre}</small></span>` : ""}
        <span class="lieu-pied">${pro ? `<small class="lieu-ouvre">S'ouvre à l'argent ${echapper(deLieu(lieuPrecedent(t, c).nom))}</small>` : `<small>${liste.length} sorties · ${especesLieu(t, c)} espèces</small>`}${action}</span></span></button>`;   // étape R160 : le lieu suivant dit ce qui l'ouvre   // étape R133 ; R137 : seulement la médaille acquise, plus de barre
}
function carteRemarquable(t, r) {
  const ouvert = chapitreOuvert(t, r);
  return `<button class="lieu-carte remarquable${ouvert ? "" : " ferme"}" id="lieu-remarquable" type="button">
      <span class="lieu-ph">${imgMini(r.photo, "")}${ouvert ? "" : `<span class="exp-tag ferm">À la fin du territoire</span>`}</span>
      <span class="lieu-corps"><small class="lieu-pays">Le site remarquable · ${echapper(r.pays || "")}</small><b>${echapper(r.nom)}</b>
        <span class="lieu-phrase">${echapper(r.phrase || "")}</span>
        <span class="lieu-pied"><small>${estGardien(t) ? `Gardien · ${bienSues(t)} espèces bien sues` : "Révision de tout le territoire"}</small>${ouvert ? `<span class="lieu-aller">${estGardien(t) ? "La sortie du jour" : tourDuSite(t, false) ? "Reprendre le tour" : "Réviser"} ▶</span>` : ""}</span></span></button>`;
}
function dessinerAlbum(t, zone) {
  zone.classList.remove("chemin"); zone.classList.add("album");
  const lieux = lieuxDe(t), ouverts = lieux.filter(c => chapitreOuvert(t, c)).length, r = siteRemarquable(t);
  zone.innerHTML = `
    <div class="exp-tete"><div><h2>Vos lieux</h2><p class="jeu-sous">Partez où vous voulez parmi les lieux ouverts. ${lienRegles()}</p></div>
      <small><b>${ouverts}</b> lieu${ouverts > 1 ? "x" : ""} ouvert${ouverts > 1 ? "s" : ""} sur ${lieux.length}</small></div>
    <div class="lieu-carrousel">
      <button class="lieu-fleche prec" type="button" aria-label="Lieux précédents">‹</button>
      <div class="lieu-piste">${lieux.map(c => carteLieu(t, c)).join("")}${r ? carteRemarquable(t, r) : ""}</div>
      <button class="lieu-fleche suiv" type="button" aria-label="Lieux suivants">›</button></div>`;
  activerCarrousel(zone.querySelector(".lieu-carrousel"), lieuDernierJoue(t));   // étape 300
  zone.querySelectorAll(".lieu-carte[data-lieu]").forEach(b => b.onclick = () => {
    const c = chapitreParNom(t, b.dataset.lieu);
    if (!chapitreOuvert(t, c)) { ouvrirVoletLieu(t, c, () => afficherAccueil()); return; }   // CL2 : l'encadré « Pour l'ouvrir »
    ouvrirLieu(t, c.nom);
  });
  const rb = document.getElementById("lieu-remarquable");
  if (rb) rb.onclick = () => chapitreOuvert(t, r) ? ouvrirSite(t)
    : afficherBulle("Le site remarquable s'ouvre quand tous les lieux du territoire sont terminés : vous y réviserez toutes leurs espèces");
}

// Étape 335 (30/10, Revoir 8 — choix D1) : la carte du territoire au-dessus du carrousel, avec ses lieux à leur vraie place
//   (LIEUX_CARTE, généré par gen_lieux_carte.py) et leur état : terminé, en cours, ouvert, plus tard, site remarquable.
//   Un clic sur un point ouvre le lieu. Le nom s'affiche pour les lieux en cours et au survol.
// Étape 336 (30/10, deuxième série, choix D3 « la carte dans la couverture ») : la carte quitte le bloc au-dessus du carrousel
//   et se loge dans la couverture du territoire, à gauche du titre (fond sombre), avec la petite France en coin.
//   Un point qui palpite montre le lieu en cours. Un clic sur un point ouvre le lieu (brancherCarteLieux).
function carteCouverture(t) {
  const c = carteDesLieux(t, { largeur: 236, hauteur: 132, sombre: true, point: 0.5 });
  return c ? `<div class="couv-carte">${c}${miniFrance(t)}</div>` : miniFrance(t);
}
function brancherCarteLieux(racine, t) {
  racine.querySelectorAll(".carte-lieux [data-lieu]").forEach(g => {
    const ouvrir = () => {
      const c = chapitresDe(t).find(k => k.nom === g.dataset.lieu);
      if (!c) return;
      if (c.type === "remarquable") { if (chapitreOuvert(t, c)) ouvrirSite(t); else afficherBulle("Le site remarquable s'ouvre quand tous les lieux du territoire sont terminés"); return; }
      if (!chapitreOuvert(t, c)) { ouvrirVoletLieu(t, c, () => afficherAccueil()); return; }   // CL2
      ouvrirLieu(t, c.nom);
    };
    g.addEventListener("click", ouvrir);
    g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ouvrir(); } });
  });
}
// Étape K2 : o.relief = l'ombrage du relief (espace Carte, 25_carte.js), posé entre le territoire et les points
function carteDesLieux(t, o = {}) {
  if (typeof LIEUX_CARTE === "undefined" || typeof CARTE_TERRITOIRES === "undefined") return "";
  const cadre = LIEUX_CARTE.cadres[t], forme = CARTE_TERRITOIRES.find(k => k.nom === t);
  if (!cadre || !forme) return "";
  const couleur = (TERRITOIRES[t] || {}).couleur || "#1F3A2E";
  const ppu = Math.min((o.largeur || 970) / cadre[2], (o.hauteur || 330) / cadre[3]);   // pixels par km, à peu près
  const echelle = (o.point || 0.9) / ppu;                             // des points et des noms de même taille à l'écran, quel que soit le territoire
  const voisins = o.sombre ? "" : CARTE_TERRITOIRES.filter(k => k.nom !== t).map(k => `<path d="${k.contour}" class="cl-voisin"/>`).join("");
  const enCours = o.apercu ? null : lieuDernierJoue(t);   // étape K3 : un territoire fermé, en aperçu
  // R446 : une pastille de 13 pixels, plus petite quand deux lieux se touchent presque
  const rPastille = (t, c) => { const [x, y] = LIEUX_CARTE.points[t + "|" + c.nom] || [0, 0];
    const m = chapitresDe(t).filter(k => k !== c).map(k => LIEUX_CARTE.points[t + "|" + k.nom]).filter(Boolean).reduce((a, [px, py]) => Math.min(a, Math.hypot(px - x, py - y)), Infinity);
    return Math.round(Math.max(8.5 * echelle, Math.min(13 * echelle, m * 0.49)) * 10) / 10; };
  const pts = chapitresDe(t).map(c => {
    const p = LIEUX_CARTE.points[t + "|" + c.nom];
    if (!p) return "";
    // Étape 339 : seul le lieu de la dernière expédition jouée est en orange (« vous êtes ici ») ; les autres lieux commencés sont « ouverts »
    const site = c.type === "remarquable", base = o.apercu ? "ferme" : site ? (chapitreOuvert(t, c) ? "ouvert" : "ferme") : etatLieu(t, c);   // étape K3 : en aperçu, tout est « plus tard »
    const etat = !site && enCours && enCours.nom === c.nom ? "cours" : base === "cours" ? "ouvert" : base;
    const r = (etat === "cours" ? 12 : 9) * echelle, [x, y] = p;   // étape 339 : le lieu de la dernière expédition, un peu plus gros
    const dessin = site
      ? `<path d="M${x} ${y - 13 * echelle} l${3.9 * echelle} ${8.6 * echelle} ${9.3 * echelle} ${0.8 * echelle} -${7 * echelle} ${6.1 * echelle} ${2.1 * echelle} ${9.2 * echelle} -${8.3 * echelle} -${4.9 * echelle} -${8.3 * echelle} ${4.9 * echelle} ${2.1 * echelle} -${9.2 * echelle} -${7 * echelle} -${6.1 * echelle} ${9.3 * echelle} -${0.8 * echelle}z" class="cl-site ${etat}"/>`
      : o.numeros   // étape R247 (36.25, 25B) : les lieux numérotés 1 à N dans l'ordre d'ouverture, comme la liste sous la carte (R248b : un peu plus petites)
        ? `<circle cx="${x}" cy="${y}" r="${o.france ? rPastille(t, c) : (etat === "cours" ? 11.5 : 9.5) * echelle}" class="cl-pt ${etat}"/><text x="${x}" y="${y}" class="cl-num ${etat}" text-anchor="middle" dominant-baseline="central" style="font-size:${o.france ? rPastille(t, c) * 1.05 : 11 * echelle}px">${lieuxDe(t).indexOf(c) + 1}</text>`
        : `<circle cx="${x}" cy="${y}" r="${r}" class="cl-pt ${etat}"/>${etat === "fini" ? `<path d="M${x - 4 * echelle} ${y} l${3 * echelle} ${3.2 * echelle} ${5.5 * echelle} -${6.5 * echelle}" class="cl-coche" style="stroke-width:${2.2 * echelle}"/>` : ""}`;
    const nomVisible = etat === "cours";
    // Étape R188 : le nom reste dans le cadre (avant, il sortait à droite, coupé). À droite du point s'il tient, sinon à gauche ;
    //   s'il ne tient d'aucun côté, centré sous le point (au-dessus en bas de carte), décalé pour rester dans le cadre,
    //   et raccourci par « … » s'il est plus large que la carte. Largeur estimée : 0,58 × la taille de la lettre par caractère.
    const fs = 14 * echelle, parCar = fs * 0.58, gauche = cadre[0], droite = cadre[0] + cadre[2];
    let texte = c.nom, largeurNom = texte.length * parCar;
    let tx, ty = y + 4.5 * echelle, ancre = "start";
    // Étape R239 (36.25a) : le nom ne recouvre plus la pastille d'un autre lieu (« Réserve des Aiguilles Rouges ») ;
    //   on essaie à droite, à gauche, dessous, dessus, et l'on garde la première place libre qui tient dans le cadre.
    const autresPts = chapitresDe(t).filter(k => k !== c).map(k => LIEUX_CARTE.points[t + "|" + k.nom]).filter(Boolean);
    const libre = (x1, x2, yb) => x1 >= gauche && x2 <= droite
      && !autresPts.some(([px, py]) => px > x1 - 10 * echelle && px < x2 + 10 * echelle && py > yb - fs - 10 * echelle && py < yb + 0.3 * fs + 10 * echelle);
    const places = [[x + 14 * echelle, ty, "start", x + 14 * echelle, x + 14 * echelle + largeurNom],
                    [x - 14 * echelle, ty, "end", x - 14 * echelle - largeurNom, x - 14 * echelle],
                    [x, y + 24 * echelle, "middle", x - largeurNom / 2, x + largeurNom / 2],
                    [x, y - 16 * echelle, "middle", x - largeurNom / 2, x + largeurNom / 2]];
    const place = autresPts.length ? places.find(([, yb, , x1, x2]) => libre(x1, x2, yb)) : null;
    if (place) { [tx, ty, ancre] = place; }
    else if (x + 14 * echelle + largeurNom <= droite) tx = x + 14 * echelle;
    else if (x - 14 * echelle - largeurNom >= gauche) { tx = x - 14 * echelle; ancre = "end"; }
    else {
      const maxCar = Math.max(4, Math.floor(cadre[2] / parCar));
      if (texte.length > maxCar) { texte = texte.slice(0, maxCar - 1).trim() + "…"; largeurNom = texte.length * parCar; }
      ancre = "middle";
      tx = Math.min(Math.max(x, gauche + largeurNom / 2), droite - largeurNom / 2);
      ty = y > cadre[1] + cadre[3] * 0.75 ? y - 16 * echelle : y + 24 * echelle;
    }
    const nom = `<text x="${tx}" y="${ty}"${ancre !== "start" ? ` text-anchor="${ancre}"` : ""} class="cl-nom${nomVisible ? "" : " survol"}" style="font-size:${fs}px;stroke-width:${4 * echelle}px">${echapper(texte)}</text>`;
    // Étape R365 (57.06, choix A ; test R360 : des points de 13 px sous le doigt) : une zone invisible autour du point, d'environ
    //   40 px sur téléphone (48 unités de point), jamais plus large que la moitié de l'écart avec le point voisin (deux zones ne
    //   se recouvrent jamais). Le dessin ne change pas.
    const ecartMin = autresPts.reduce((m, [px, py]) => Math.min(m, Math.hypot(px - x, py - y)), Infinity);
    const zone = `<circle cx="${x}" cy="${y}" r="${Math.round(Math.min(48 * echelle, ecartMin / 2) * 10) / 10}" class="cl-zone"/>`;
    return `<g class="cl-lieu" data-lieu="${echapper(c.nom)}" tabindex="0" role="button" aria-label="${echapper(c.nom)}"><title>${echapper(c.nom)}</title>${zone}${dessin}${o.france ? "" : nom}</g>`;   // R446 : sur la carte d'un territoire, les noms sont dans la liste
  }).sort((a, b) => (a.includes('class="cl-nom"') ? 1 : 0) - (b.includes('class="cl-nom"') ? 1 : 0)).join("");   // étape R188 : le lieu dont le nom est écrit passe par-dessus les autres points
  // Étape R188 (11/11, demande d'Aubin, n° 18b) : le cadre est élargi de la taille d'un point (grossi 1,6 fois quand il est
  //   sélectionné, + le trait) : plus aucun point coupé au bord, même le lieu en cours ou un lieu tout au bord du territoire.
  const pad = 12 * echelle * 1.6 + 3 * echelle;
  const vue = [cadre[0] - pad, cadre[1] - pad, cadre[2] + 2 * pad, cadre[3] + 2 * pad].map(v => Math.round(v * 10) / 10);
  if (o.france) {   // R446 (B2) : la France derrière, le territoire en couleur ; le cadre a la largeur de l'écran et laisse voir les voisins
    const marge = 26 * echelle, rap = 358 / 340;
    let l = cadre[2] + 2 * marge, h = cadre[3] + 2 * marge;
    if (l / h < rap) l = h * rap; else h = l / rap;
    const v = [cadre[0] + cadre[2] / 2 - l / 2, cadre[1] + cadre[3] / 2 - h / 2, l, h].map(z => Math.round(z * 10) / 10);
    return `<div class="carte-lieux france" style="--couleur-t:${couleur}">
      <svg viewBox="${v.join(" ")}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Les lieux du territoire sur la carte"><g class="cl-france">${voisins}${nomsVoisins(t, v, l / 358)}</g><path d="${forme.contour}" class="cl-terr-trait"/><path d="${forme.contour}" class="cl-terr"/>${o.relief || ""}${pts}</svg>
      <div class="cl-legende"><span><i class="fini"></i>terminé</span><span><i class="cours"></i>en cours</span><span><i class="ouvert"></i>ouvert</span><span><i class="ferme"></i>plus tard</span><span><b class="cl-leg-site">★</b>site remarquable</span></div></div>`;
  }
  return `<div class="carte-lieux${o.sombre ? " sombre" : ""}" style="--couleur-t:${couleur}">
      <svg viewBox="${vue.join(" ")}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Les lieux du territoire sur la carte">${voisins}<path d="${forme.contour}" class="cl-terr-trait"/><path d="${forme.contour}" class="cl-terr"/>${o.relief || ""}${pts}</svg>
      ${o.sombre ? "" : `<div class="cl-legende"><span><i class="fini"></i>terminé</span><span><i class="cours"></i>en cours</span><span><i class="ouvert"></i>ouvert</span><span><i class="ferme"></i>plus tard</span><span><i class="site"></i>site remarquable</span></div>`}</div>`;
}
// Étape 335 (choix D1) : la petite France de la couverture, le territoire en couleur
function miniFrance(t) {
  if (typeof CARTE_TERRITOIRES === "undefined") return "";
  const couleur = (TERRITOIRES[t] || {}).couleur || "#1F3A2E";
  // Étape 341 : la France d'un seul gris, sans les limites intérieures (elles mangeaient le territoire) ; le territoire par-dessus,
  // en couleur pleine, cerné d'un trait de la même couleur pour boucher les petits jours entre ses morceaux
  const autres = CARTE_TERRITOIRES.filter(k => k.nom !== t).map(k => `<path d="${k.contour}" class="mf-autre"/>`).join("");
  const lui = CARTE_TERRITOIRES.filter(k => k.nom === t).map(k => `<path d="${k.contour}" class="mf-terr" style="fill:${couleur};stroke:${couleur}"/>`).join("");
  return `<span class="mini-france" title="${echapper(t)} en France"><svg viewBox="${CARTE_CADRE}" aria-hidden="true">${autres}${lui}</svg></span>`;
}

// Étape 300 (26/10/2026) : les lieux en carrousel (une seule ligne, flèches), ouvert sur le dernier lieu joué
function lieuDernierJoue(t) {
  const lieux = lieuxDe(t);
  const derniere = suivi && suivi.derniereExpedition && expeditionParId(suivi.derniereExpedition[t]);
  const nom = (derniere && derniere.chapitre) || (suivi && suivi.chapitreCourant && suivi.chapitreCourant[t]);
  const dernier = lieux.find(c => c.nom === nom && chapitreOuvert(t, c));
  if (dernier && etatLieu(t, dernier) !== "fini") return dernier;
  // Étape R149 : le lieu joué en dernier est terminé (finale comprise) → le lieu en cours, sinon le premier lieu ouvert pas encore commencé
  return lieux.find(c => etatLieu(t, c) === "cours") || lieux.find(c => etatLieu(t, c) === "ouvert") || dernier || null;
}
function activerCarrousel(bloc, cible) {
  if (!bloc) return;
  const piste = bloc.querySelector(".lieu-piste"), prec = bloc.querySelector(".prec"), suiv = bloc.querySelector(".suiv");
  const majFleches = () => {
    const max = piste.scrollWidth - piste.clientWidth;
    prec.disabled = piste.scrollLeft <= 2; suiv.disabled = piste.scrollLeft >= max - 2;
    bloc.classList.toggle("sans-fleches", max <= 2);
  };
  prec.onclick = () => piste.scrollBy({ left: -piste.clientWidth, behavior: "smooth" });
  suiv.onclick = () => piste.scrollBy({ left: piste.clientWidth, behavior: "smooth" });
  piste.addEventListener("scroll", majFleches, { passive: true });
  // se placer sur le dernier lieu joué, dès que le carrousel a une largeur (il peut être dessiné caché)
  const carte = cible ? [...piste.querySelectorAll(".lieu-carte[data-lieu]")].find(b => b.dataset.lieu === cible.nom) : null;
  let place = false;
  const placer = () => {
    if (!piste.clientWidth) return false;
    if (!place && carte) { piste.scrollLeft = carte.offsetLeft - piste.firstElementChild.offsetLeft; }
    place = true; majFleches(); return true;
  };
  if (!placer() && typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(() => { if (placer()) ro.disconnect(); });
    ro.observe(piste);
  }
  window.addEventListener("resize", majFleches, { passive: true });
}

// Étape 335 (30/10, Revoir 8 — choix de l'utilisateur B1 « un chemin dans le lieu » et A3 « la finale au bout du chemin ») :
//   les expéditions du lieu deviennent les arrêts d'un sentier, dans l'ordre du classeur (ordre conseillé) ;
//   le milieu est écrit sous chaque arrêt ; la prochaine (celle de « Continuer ») est mise en avant ;
//   les autres restent cliquables (le joueur reste libre). La finale « Tout est lié » est le dernier arrêt, plus grand.
const ETATS_CHEMIN = { finie: "Terminée", encours: "En cours", nouvelle: "Ouverte", fermee: "Plus tard" };
function cheminDuLieu(t, c, liste, ouvertes, x0) {
  const finies = liste.filter(x => empreintesExp(x) >= NB_ETAPES).length;
  const arrets = liste.map((x, i) => {   // R402 : plus d'arrêt « Révision du lieu » (R329), chaque expédition a son arrêt
    const etat = etatExpedition(x, ouvertes), v = vedetteDe(x), prochaine = x0 && x.id === x0.id && etat !== "finie";
    const lib = etat === "encours" ? "En cours" : etat === "finie" ? libelleTerminee(x) : ETATS_CHEMIN[etat];   // R131
    const complete = etat === "finie" && expeditionComplete(x);   // R267 (40.17) : la petite étoile
    return `<button class="chemin-arret ${etat}${complete ? " complete" : ""}${prochaine ? " prochaine" : ""}${etat === "fermee" ? " fermee" : ""}" data-id="${x.id}" type="button">
        <span class="chemin-num">${complete ? ETOILE_COMPLETE : etat === "finie" ? "✓" : i + 1}</span>
        <span class="chemin-rond${estRenseigne(v.photo) ? "" : " silh"}">${imgMini(x.photo || photoEsp(v), v.nom_courant)}</span>
        <span class="chemin-info"><b>${echapper(x.titre)}</b>${x.presentation ? `<span class="chemin-presente">${echapper(x.presentation)}</span>` : ""}
          <small>${pastilleMilieu(x.milieu)}<span>${avantDepart(x, etat) ? htmlNouveautes(x) : `${x.liste.length} espèces`}</span></small>${typeof libelleForme === "function" && !(typeof estSortieFaits === "function" && estSortieFaits(x)) ? `<small class="chemin-formes">${libelleForme(x)}</small>` : ""}${etat !== "fermee" ? actionsArretSimple(x, prochaine) : ""}${etat === "finie" && typeof boutonMemoire === "function" ? boutonMemoire(x) : ""}</span>
        <span class="chemin-droite">${dessinGain(x)}<span class="exp-tag ${prochaine ? "cours" : ({ finie: "fin", encours: "cours", nouvelle: "nouv", fermee: "ferm" })[etat]}${complete ? " complete" : ""}">${prochaine && etat === "nouvelle" ? "À suivre" : lib}</span></span></button>`;   // étape R92 (choix C2) : le bouton reste seulement sur la photo
  }).join("");
  const fini = chapitreFini(t, c), dispo = finaleDisponible(t, c), ouverte = finaleOuverte(t, c), faite = finaleFaite(t, c.nom);
  const esp = especesDesLiens(t, c.nom, 6);
  // R354 : la finale est une collection — « 14 liens trouvés sur 35 » une fois jouée ; avant, le nombre de liens du lieu
  //   (R504 : plus les empreintes de la finale faite quand SUIVI_SIMPLE est allumé : plus d'empreintes à l'écran depuis R431)
  const n = dispo ? reserveLiensLieu(t, c.nom).length : 0, nt = dispo && (faite || ouverte) ? liensTrouvesDuLieu(t, c.nom).length : 0;
  const toutConnu = typeof lieuSansSortieGardee === "function" && lieuSansSortieGardee(t, c);   // R432
  const etatF = faite ? "Terminée · voir la planche ou rejouer" : toutConnu && ouverte ? TEXTE_TOUT_CONNU : ouverte ? "Toutes les sorties sont terminées" : (fini && !dispo) ? "Bientôt disponible" : `S'ouvre à la fin du lieu · ${finies} sortie${finies > 1 ? "s" : ""} sur ${liste.length}`;
  const finale = `<button class="chemin-finale${ouverte || faite ? "" : " fermee"}${faite ? " faite" : ""}" id="exp-finale" type="button">
      <span class="chemin-finale-ph">${esp.length >= 2 ? `<span class="finale-mosaique n${Math.min(esp.length, 6) >= 6 ? 6 : Math.min(esp.length, 4)}">${esp.slice(0, esp.length >= 6 ? 6 : 4).map(e => imgMini(e.photo, e.nom_courant)).join("")}</span>` : `<span class="finale-ph">${PICTO_LIENS}</span>`}</span>
      <span class="chemin-finale-corps"><small class="chemin-finale-etiq">${PICTO_LIENS}Au bout du chemin</small>
        <b>La finale du lieu</b>
        <span>${!dispo ? "Les liens de ce lieu arrivent bientôt" : nt ? `${nt} lien${nt > 1 ? "s" : ""} trouvé${nt > 1 ? "s" : ""} sur ${n} entre les espèces ${echapper(deLieu(c.nom))}` : `${n} liens à découvrir entre les espèces ${echapper(deLieu(c.nom))}`}${faite && !(typeof SUIVI_SIMPLE !== "undefined" && SUIVI_SIMPLE) ? ` · ${dessinPas(EMPREINTES_FINALE, EMPREINTES_FINALE)}` : ""}</span>
        <i class="jauge-jeu"><b style="width:${Math.round(100 * finies / Math.max(1, liste.length))}%"></b></i>
        <small>${etatF}</small></span>
      ${ouverte && !faite && !(typeof choixR466 === "function" && choixR466("finaleUnBouton")) ? `<span class="couv-go">Jouer la finale ▶</span>` : ""}</button>`;   // R466 (T6A) : deux boutons y mènent déjà, en haut de la page
  return `<div class="chemin-lieu"><div class="chemin-tete"><h3>Le chemin du lieu</h3>${!liste.length ? "" : `<small>${finies} sortie${finies > 1 ? "s" : ""} terminée${finies > 1 ? "s" : ""} sur ${liste.length} · ${liste.some(x => etatExpedition(x, ouvertes) === "fermee") ? "les sorties ouvertes se font dans l'ordre que vous voulez ; les autres s'ouvrent en avançant" : "vous pouvez les faire dans l'ordre que vous voulez"}</small>`}</div>
    ${typeof ligneSortiesCachees === "function" ? ligneSortiesCachees(t, c) : ""}<div class="chemin-arrets">${arrets}${finale}</div></div>`;   // R432
}

// Étape R92 (01/11, Revoir 9, choix de l'utilisateur B1 + B2) : chaque lieu plus unique.
//   B1 — la page du lieu prend une teinte tirée de sa photo (fond, cartes, traits, boutons) ; données LIEUX_IDENTITE
//        (lieux_identite.js, généré par Outils\gen_lieux_identite.py). Sans données : les couleurs habituelles.
//   B2 — « Ici plus qu'ailleurs » : jusqu'à 3 espèces du lieu observées ici plus qu'autour de tout autre lieu du territoire
//        (GBIF, 15 km). Une espèce pas encore découverte reste floue, avec sa famille : on ne dévoile pas la réponse.
function identiteLieu(t, c) { return (typeof LIEUX_IDENTITE !== "undefined" && LIEUX_IDENTITE[`${t}|${c.nom}`]) || {}; }
function teinterLieu(zone, t, c) {
  const k = identiteLieu(t, c).couleur;
  zone.classList.toggle("teinte", !!k);
  for (const v of ["fond", "carte", "trait", "clair", "doux"]) {
    if (k) zone.style.setProperty(`--lieu-${v}`, k[v]); else zone.style.removeProperty(`--lieu-${v}`);
  }
}
function iciPlusQuAilleurs(t, c) {
  const sig = (identiteLieu(t, c).signature || []).map(s => especeParNom(s.nom)).filter(Boolean);
  if (!sig.length) return "";
  const dans = typeof dansTerritoire === "function" ? dansTerritoire(t) : `dans ${t}`;
  return `<div class="ici-plus"><div class="ici-tete"><b>Ici plus qu'ailleurs</b>
      <small>${sig.length > 1 ? "les espèces" : "l'espèce"} de ce lieu qu'on observe ici plus que partout ailleurs ${echapper(dans)}</small></div>
    <div class="ici-liste">${sig.map(e => { const connue = estReconnue(e);
      return `<button class="ici-esp${connue ? "" : " floue"}" type="button" data-nom="${echapper(e.nom_courant)}">
        <span class="ici-ph">${estRenseigne(e.photo) ? imgMini(e.photo, connue ? e.nom_courant : "") : imgMini(photoEsp(e), "")}</span>
        <span class="ici-txt"><b>${connue ? echapper(e.nom_courant) : "À découvrir"}</b><small>${echapper(FAMILLE_SINGULIER[e.onglet] || "")}</small></span></button>`; }).join("")}</div></div>`;
}

// Étape R104 (03/11, chantier « Rendre chaque lieu unique », choix de l'utilisateur A1 + B1 + C2 + D2) :
//   sous la photo du lieu, 4 cases (Milieu · Protection · Taille · Le chiffre), puis « Pourquoi ici ? »,
//   « Ce qui menace ce lieu » (visible tout de suite) et « Ce qui marche ». Données : c.identite (onglet chapitres,
//   colonnes milieu_principal… ce_qui_marche ; 2 sources par texte dans sources_identite). Sans donnée : rien ne s'affiche.
//   Quand « Pourquoi ici ? » existe, l'ancienne phrase du lieu n'est plus affichée sur la photo (elle répétait les mêmes chiffres).
const PICTO_IDENTITE = {
  milieu: '<path d="M2 11c2-2 4-2 6 0s4 2 6 0"/><path d="M2 7c2-2 4-2 6 0s4 2 6 0"/>',
  protection: '<path d="M8 2 3 4v4c0 3 2 5 5 6 3-1 5-3 5-6V4z"/><path d="M6 8l1.5 1.5L10.5 6.5"/>',
  taille: '<path d="M2 8h12M2 5v6M14 5v6M5 7v2M8 7v2M11 7v2"/>',
  chiffre: '<path d="M4 3v10M4 13h9"/><path d="M6 10l2.5-3 2 2L13 5"/>'
};
function pictoIdentite(k) {
  return `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PICTO_IDENTITE[k]}</svg>`;
}
function blocIdentiteLieu(c) {
  const d = (c && c.identite) || {};
  const cases = [
    ["milieu", "Milieu", d.milieu_principal, d.milieu_detail || ""],   // R322 : la petite ligne du milieu (sites remarquables)
    ["protection", "Protection", d.protection, d.protection_detail],
    ["taille", "Taille", d.taille_valeur, d.taille_legende],
    ["chiffre", "Le chiffre", d.chiffre_valeur, d.chiffre_legende]
  ].filter(k => k[2]);
  const encart = (classe, titre, texte) => texte ? `<div class="lieu-encart ${classe}"><span class="lieu-encart-t">${titre}</span><p>${echapper(texte)}</p></div>` : "";
  const html = (cases.length ? `<div class="lieu-cases">${cases.map(([k, lab, v, p]) => `<div class="lieu-case">
        <span class="lieu-case-lab">${pictoIdentite(k)}${lab}</span><span class="lieu-case-val">${echapper(v)}${p ? `<small>${echapper(p)}</small>` : ""}</span></div>`).join("")}</div>` : "")
    + (d.pourquoi_ici ? `<div class="lieu-pourquoi"><h2>Pourquoi ici ?</h2><p>${echapper(d.pourquoi_ici)}</p></div>` : "")
    + encart("menace", "Ce qui menace ce lieu", d.menace) + encart("marche", "Ce qui marche", d.ce_qui_marche);
  return html ? `<div class="lieu-identite">${html}</div>` : "";
}

let lieuAffiche = null;
function ouvrirLieu(t, nom) {
  lieuAffiche = { t, nom };
  // R433 : sauf quand l'Accueil vient de proposer une sortie de ce lieu : le nouvel ordre pourrait la refermer ; il attendra qu'elle soit finie
  if (typeof recalculerOrdreLieu === "function" && !(typeof sortieVisee === "function" && sortieVisee(t, nom))) recalculerOrdreLieu(t, nom);   // R329 (1B) : l'ordre du joueur, recalculé à l'ouverture du lieu
  if (typeof recalculerSortiesGardees === "function") recalculerSortiesGardees(t, nom);   // R432 : les sorties sans animal nouveau, à l'ouverture
  choisirChapitre(t, nom);
  montrer("lieu"); dessinerPageLieu(); window.scrollTo(0, 0);
}
// Étape R124 (Revoir 11) : « Vous êtes au / à la / dans les / en… » selon le lieu, au lieu de « Vous êtes à » partout.
// Quand le nom commence par un article (Le Diois, Les Alpilles, L'étang de Lindre), l'article passe dans la petite ligne
// et le grand titre garde le reste du nom (« Vous êtes dans le » / « Diois »).
const VOUS_ETES_LIEU = {
  "Gorges du Verdon": "dans les",
  "La Vallouise": "dans la",
  "Lac d'Annecy": "au",
  "Lac de Serre-Ponçon": "au",
  "Le Diois": "dans le",
  "Massif de la Chartreuse": "dans le",
  "Mont Ventoux": "sur le",
  "Pralognan-la-Vanoise": "à",
  "Vallée de la Vésubie": "dans la",
  "Vercors": "dans le",
  "Barthes de l'Adour": "dans les",
  "Coteaux du Gers": "sur les",
  "Dune du Pilat": "sur la",
  "Estuaire de la Charente": "dans l'",
  "Lac de Cazaux-Sanguinet": "au",
  "Marais poitevin": "dans le",
  "Moissac, entre Tarn et Garonne": "à",
  "Rocamadour et le causse": "à",
  "Vallée de la Dordogne": "dans la",
  "Île d'Oléron": "sur l'",
  "Chambord et la Loire": "à",
  "Chinon et la Vienne": "à",
  "Estuaire de la Seine": "dans l'",
  "Falaises d'Étretat": "sur les",
  "Forêt de Compiègne": "dans la",
  "Forêt de Fontainebleau": "dans la",
  "La Brenne": "en",
  "Lac du Der": "au",
  "Paris, ses bois et ses parcs": "à",
  "Sologne": "en",
  "Ajaccio et les îles Sanguinaires": "à",
  "Bouches de Bonifacio": "aux",
  "Cap Corse": "au",
  "Corte et la vallée de la Restonica": "à",
  "Désert des Agriates": "dans le",
  "Forêt d'Aïtone": "dans la",
  "Monte Cinto et le Niolo": "au",
  "Plateau du Coscione": "sur le",
  "Réserve naturelle de Scandola": "dans la",
  "Étang de Biguglia": "à l'",
  "Forêt du Risoux et Les Rousses": "dans la",
  "Haute Chaîne du Jura": "sur la",
  "Lac de Nantua": "au",
  "Lacs de Remoray et de Saint-Point": "aux",
  "Le Mont d'Or": "sur le",
  "Pontarlier et le château de Joux": "à",
  "Reculée de Baume-les-Messieurs": "dans la",
  "Saut du Doubs et lac de Chaillexon": "au",
  "Tourbières de Frasne": "dans les",
  "Vallée de la Loue": "dans la",
  "Baie du Mont-Saint-Michel": "dans la",
  "Bocage vendéen": "dans le",
  "Forêt de Brocéliande": "dans la",
  "Golfe du Morbihan": "dans le",
  "Lac de Grand-Lieu": "au",
  "Les Sept-Îles": "aux",
  "Marais de Brière": "dans le",
  "Monts d'Arrée": "dans les",
  "Presqu'île de Crozon": "sur la",
  "Suisse normande": "en",
  "Aubrac": "sur l'",
  "Brioude et le val d'Allier": "à",
  "Causse Méjean": "sur le",
  "Chaîne des Puys": "dans la",
  "Gorges du Tarn et de la Jonte": "dans les",
  "Mont Aigoual": "sur le",
  "Plateau de Millevaches": "sur le",
  "Puy Mary": "au",
  "Salers": "à",
  "Étangs du Forez": "aux",
  "Camargue": "en",
  "Gorges de l'Hérault": "dans les",
  "Gorges du Gardon": "dans les",
  "La Crau": "dans la",
  "Lac du Salagou": "au",
  "Les Alpilles": "dans les",
  "Les Calanques": "dans les",
  "Massif des Maures": "dans le",
  "Pic Saint-Loup": "au",
  "Étang de Thau": "à l'",
  "Dijon et la Côte de Nuits": "à",
  "L'Isle Crémieu": "dans l'",
  "L'étang de Lindre": "à l'",
  "Langres et son plateau": "à",
  "Louhans et le bocage bressan": "à",
  "Metz et la vallée de la Moselle": "à",
  "Monthermé et la vallée de la Meuse": "à",
  "Rhinau et la forêt du Rhin": "à",
  "Strasbourg et le Rhin": "à",
  "Tournus et le val de Saône": "à",
  "Cerdagne": "en",
  "Cirque de Gavarnie": "dans le",
  "Forêt d'Iraty": "dans la",
  "Lac de Lourdes": "au",
  "Saint-Jean-Pied-de-Port": "à",
  "Tourbière de Bernadouze": "à la",
  "Vallée d'Aspe": "dans la",
  "Vallée d'Ossau": "dans la",
  "Vallée de Baïgorry": "dans la",
  "Villefranche-de-Conflent": "à",
  "Ballon d'Alsace": "au",
  "Château du Falkenstein et étang de Hanau": "au",
  "Gérardmer et son lac": "à",
  "Le Donon et la vallée de la Bruche": "au",
  "Le Grand Ballon": "au",
  "Mont Sainte-Odile": "au",
  "Plateau des Mille Étangs": "au",
  "Remiremont et la vallée de la Moselle": "à",
  "Riquewihr et le vignoble": "à",
  "Vallée de Munster": "dans la",
};
function vousEtesLieu(nom) {
  nom = String(nom || "");
  let prep = VOUS_ETES_LIEU[nom], titre = nom;
  const m = nom.match(/^(Le |La |Les |L')(.+)$/);
  if (m) titre = m[2].charAt(0).toUpperCase() + m[2].slice(1);
  if (!prep) {   // lieu absent de la table (nouveau lieu) : règle simple d'après l'article ou le premier mot
    const a = m ? m[1] : "";
    if (a === "Le ") prep = "au"; else if (a === "La ") prep = "à la"; else if (a === "Les ") prep = "aux"; else if (a === "L'") prep = "à l'";
    else if (/^(Lac|Mont|Plateau|Col|Puy|Pic|Cap|Ballon) /.test(nom)) prep = "au";
    else if (/^(Lacs|Étangs) /.test(nom)) prep = "aux";
    else if (/^(Forêt|Vallée|Baie|Réserve|Presqu'île|Dune|Côte) /.test(nom)) prep = "dans la";
    else if (/^(Gorges|Monts) /.test(nom)) prep = "dans les";
    else prep = "à";
  }
  return { ligne: "Vous êtes " + prep, titre };
}

function dessinerPageLieu() {
  const zone = document.getElementById("vue-lieu");
  if (!zone || !lieuAffiche) return;
  zone.classList.remove("teinte");                          // étape R92 : la teinte n'est mise que sur la page d'un lieu
  if (lieuAffiche.site) { dessinerPageSite(); return; }   // étape 292
  if (lieuAffiche.finale) { dessinerFinale(); return; }   // étape 301 : la finale « Tout est lié »
  const { t, nom } = lieuAffiche, c = chapitreParNom(t, nom);
  if (!c) return;
  const liste = expeditionsDuChapitre(t, c.nom), ouvertes = expeditionsOuvertes(t);
  // R421 (1A) : le bouton suit la même règle que la suite de l'Accueil (une sortie de saison d'abord, 49 sortieProposeeDuLieu)
  const finies = liste.filter(x => empreintesExp(x) >= NB_ETAPES).length, x0 = typeof sortieProposeeDuLieu === "function" ? sortieProposeeDuLieu(t, c) : expeditionDuLieu(t, c);
  const finaleIci = !x0 && finaleOuverte(t, c) && !finaleFaite(t, c.nom);   // étape R149 : le bouton de la photo lance la finale
  const allerSuite = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; if (x0) allerX0(); else lancerFinale(t, c.nom); };   // R433 : un double toucher sur l'Accueil ne lance pas la partie
  // R433 : toujours un départ direct (« Partir », « Reprendre »), comme l'Accueil le faisait, même quand tous les animaux de la sortie sont déjà au carnet (avant : « Voir la sortie »)
  const suiteX0 = x0 ? suiteExpedition(x0) || { texte: expLancee(x0) ? "Reprendre" : "Partir", action: () => lancerSortie(x0) } : null;   // R239 (36.15, 8A) : la même règle que le bandeau de l'expédition
  const texteGo = !x0 ? "" : !suiteX0 || suiteX0.choisir ? (expeditionCommencee(x0) ? "Voir la sortie" : "Prochaine sortie") : suiteX0.texte;
  const allerX0 = () => { if (!suiteX0 || suiteX0.choisir) ouvrirExpedition(x0); else suiteX0.action(); };
  const milieux = milieuxLieu(t, c);
  const art = typeof articleTerritoire === "function" ? articleTerritoire(t) : "";
  const vers = art === "en" ? `en ${t}` : `vers ${art ? art + " " : ""}${t}`;
  const groupes = cheminDuLieu(t, c, liste, ouvertes, x0) + blocLieuEnBref(t, c) + iciPlusQuAilleurs(t, c);   // R153 : le lieu en bref, replié, après le chemin   // étape 335 : le chemin du lieu ; R93 : « Ici plus qu'ailleurs » en bas, discret
  teinterLieu(zone, t, c);   // étape R92 (choix B1) : la couleur du lieu
  // Étape R381 (choix d'Aubin du 04/12, 22 h 07-22 h 09 ; maquette E1) : la photo du lieu plein écran, le fil d'Ariane et la
  //   pastille « Lieu » sur la photo, une carte verte pleine posée en bas : le nom, le département, les milieux, « N / M expéditions ·
  //   N / M empreintes ici », UN bouton (selon le mode du joueur). Avant : le texte posé sur la photo (note 6 : il ressortait mal),
  //   « ← Sortir vers… » et, sur téléphone, la pastille du territoire (M8). La petite phrase du lieu passe sous la carte.
  const nEmp = Math.min(empreintesDuLieu(t, c), empreintesMaxLieu(t, c)), maxEmp = empreintesMaxLieu(t, c);
  const sousBouton = x0 ? (expLancee(x0) ? "Votre sortie en cours" : typeof estSortieFaits === "function" && estSortieFaits(x0) ? texteARencontrer(x0) : `${x0.liste.length} espèces à rencontrer`) : "";   // R433 : « Votre sortie en cours »   // R427 : dans un lieu en sortie « faits étonnants », seulement les espèces pas encore au carnet   // R402 : plus de modes ; R417 : plus le mot de travail « Sortie d'apprentissage »
  const sOuvert = !x0 && !finaleIci ? lieuSuivant(t, c) : null, lieuApres = sOuvert && chapitreOuvert(t, sOuvert) ? sOuvert : null;   // R381 : lieu fini → le lieu suivant
  // R424 (choix 3B d'Aubin du 13/12) : un lieu où tout est fait propose ce que propose l'Accueil (49 : laSuite, sans les
  //   retrouvailles) : une sortie ailleurs, le site remarquable, un autre territoire, « De mémoire » ou le défi du lieu. Quand
  //   cette suite est dans le lieu suivant, le bouton reste « Lieu suivant · … » (on passe par sa page, qui propose la même sortie).
  //   Plus de « Revoir les sorties ↓ », qui ne lançait rien.
  const suiteLieu = !x0 && !finaleIci && typeof laSuite === "function" && typeof texteBoutonSuite === "function" ? laSuite({ sansRetour: true }) : null;
  // R479 (19/12/2026, Notion 70.07, choix d'Aubin du 18/12, 22 h 56 ; remplace R424 « 3B ») — LIEU_SUIVANT_TOUJOURS : un lieu fini
  //   propose toujours « Lieu suivant : <lieu> ▶ », qui ouvre sa page ; le dernier lieu d'un territoire fini propose le territoire
  //   suivant, de la même façon (« Territoire suivant : <territoire> ▶ », sa page : l'Accueil de ce territoire).
  if (lieuParContinuer479 && (lieuParContinuer479.t !== t || lieuParContinuer479.lieu !== c.nom)) lieuParContinuer479 = null;
  const suiteIci = !!suiteLieu && !!lieuParContinuer479 && suiteLieu.t === t && suiteLieu.lieu === c.nom;   // venu par « Continuer » pour une partie de ce lieu (De mémoire, défi)
  const versLieuApres = !!lieuApres && ((LIEU_SUIVANT_TOUJOURS && !suiteIci) || !suiteLieu || (suiteLieu.t === t && suiteLieu.lieu === lieuApres.nom));
  const terrApres = LIEU_SUIVANT_TOUJOURS && !suiteIci && !x0 && !finaleIci && !lieuApres && !lieuSuivant(t, c) ? territoireSuivant479(t) : null;
  const bouton = x0 ? `<button class="couv-go" id="lieu-go" type="button"><b>${texteGo}${suiteX0 && !suiteX0.choisir ? ` · ${echapper(x0.titre)}` : ""} <span aria-hidden="true">▶</span></b><small>${!suiteX0 || suiteX0.choisir ? `${echapper(x0.titre)} · ` : ""}${sousBouton}</small></button>`
    : finaleIci ? `<button class="couv-go" id="lieu-go" type="button"><b>Jouer la finale <span aria-hidden="true">▶</span></b><small>${typeof lieuSansSortieGardee === "function" && lieuSansSortieGardee(t, c) ? TEXTE_TOUT_CONNU : "Toutes les sorties sont faites"}</small></button>`
    : versLieuApres ? `<button class="couv-go" id="lieu-go-suivant" type="button"><b>Lieu suivant${LIEU_SUIVANT_TOUJOURS ? " :" : " ·"} ${echapper(lieuApres.nom)} <span aria-hidden="true">▶</span></b></button>`
    : terrApres ? `<button class="couv-go" id="lieu-go-terr" type="button"><b>Territoire suivant : ${echapper(terrApres)} <span aria-hidden="true">▶</span></b></button>`
    : suiteLieu ? `<button class="couv-go" id="lieu-go-suite" type="button" data-genre="${suiteLieu.genre}"><b>${echapper(texteBoutonSuite(suiteLieu))} <span aria-hidden="true">▶</span></b>${suiteLieu.sous ? `<small>${echapper(suiteLieu.sous)}</small>` : ""}</button>`
    : `<button class="couv-go" id="lieu-go-territoires" type="button"><b>Vos territoires <span aria-hidden="true">▶</span></b></button>`;
  const carteLieu = `<div class="tr-titre"><h1>${echapper(c.nom)}</h1><span class="tr-sous">${c.pays ? `${echapper(c.pays)} · ` : ""}lieu réel</span></div>
      <div class="lieu-milieux sombre tr-milieux">${milieux.map(pastilleMilieu).join("")}</div>
      <div class="tr-chiffres"><span>${liste.length ? `<b>${finies} / ${liste.length}</b> sortie${liste.length > 1 ? "s" : ""}` : "<b>Tous</b> au carnet"}</span><span><b>${nEmp} / ${maxEmp}</b> empreintes ici</span></div>
      <div class="tr-jouer">${bouton}${typeof encadrePisteLieu === "function" ? encadrePisteLieu(t, c) : ""}</div>`;   // R485 (6A) : la piste de l'espèce rare juste sous le bouton (70)
  const phraseLieu = c.phrase && !(c.identite && c.identite.pourquoi_ici) ? `<p class="lieu-phrase-sous">${echapper(c.phrase)}</p>` : "";
  zone.innerHTML = `<div class="lieu-page">
    ${pageTerrain({ niveau: "lieu", photo: c.photo, alt: c.nom, ariane: [{ k: "territoire", texte: t }, { k: "lieu", texte: c.nom }], carte: carteLieu })}
    <div class="lieu-sombre">${phraseLieu}${typeof blocRareteLieu === "function" ? blocRareteLieu(t, c) : ""}${blocMedailleLieu(t, c)}${typeof blocDefiLieu === "function" ? blocDefiLieu(t, c) : ""}${groupes}</div></div>`;   // R288 : « Des espèces rares vivent ici. », puis le trésor à la fin du lieu   // étape R153 (avant : la carte d'identité en tête)   // étape R133 : la médaille du lieu   // étape R104 : la carte d'identité du lieu en tête
  brancherAriane(zone, [versPageTerritoire]);   // R381 : remplace « ← Sortir vers… » et la pastille du territoire (M8)
  const go = document.getElementById("lieu-go"); if (go) go.onclick = allerSuite;
  const goSuivant = document.getElementById("lieu-go-suivant"); if (goSuivant) goSuivant.onclick = () => ouvrirLieu(t, lieuApres.nom);
  const goTerrA = document.getElementById("lieu-go-terr"); if (goTerrA) goTerrA.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; changerTerritoire(terrApres); montrer("accueil"); window.scrollTo(0, 0); };   // R479
  const goSuite = document.getElementById("lieu-go-suite"); if (goSuite) goSuite.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; suiteLieu.action(); };   // R424 (3B)
  const goTerr = document.getElementById("lieu-go-territoires"); if (goTerr) goTerr.onclick = () => allerAuxTerritoires();
  bandeauCollant(zone, zone.querySelector(".terrain"), { sombre: true, photo: c.photo, sur: echapper(c.pays || t), titre: c.nom,
    infos: liste.length ? `${finies} sur ${liste.length} sorties` : "tous ses animaux au carnet", retourTexte: `Sortir ${vers}`, retour: () => montrer("accueil"),
    bouton: x0 ? texteGo : finaleIci ? "La finale" : "", action: allerSuite });   // étape 333 ; R149
  if (typeof brancherDefiLieu === "function") brancherDefiLieu(t, c);   // étape R391 (45, 4B) : le défi du lieu, facultatif
  zone.querySelectorAll(".exp-carte[data-id], .chemin-arret[data-id]").forEach(b => b.onclick = ev => {
    const x = expeditionParId(b.dataset.id);
    if (b.classList.contains("fermee")) afficherBulle("Elle s'ouvrira quand vous aurez commencé une des sorties proposées");
    else if (ev.target.closest("[data-memoire]") && typeof lancerMemoire === "function") lancerMemoire(x);   // étape R393 : « De mémoire »
    else clicArretSimple(ev, x);   // étape R338 : partir d'un toucher
  });
  zone.querySelectorAll(".ici-esp").forEach(b => b.onclick = () => {   // étape R92 : une espèce connue ouvre sa fiche
    const e = especeParNom(b.dataset.nom);
    if (e && estReconnue(e)) ouvrirPageEspece(e);
    else afficherBulle("Vous la découvrirez dans une des sorties de ce lieu");
  });
  if (typeof brancherRareteLieu === "function") brancherRareteLieu(zone, t, c);   // R288 : « Suivre la piste », le trésor trouvé
  const fin = document.getElementById("exp-finale");
  if (fin) fin.onclick = () => {                           // étape 301
    if (finaleFaite(t, c.nom)) { ouvrirPlanche(t, c.nom); return; }
    if (finaleOuverte(t, c)) { lancerFinale(t, c.nom); return; }
    afficherBulle(chapitreFini(t, c) ? "Les liens de ce lieu arrivent bientôt dans le jeu"
      : "La finale s'ouvre quand toutes les sorties du lieu sont terminées");
  };
}


// ==================================================================
// Étape 292 (26/10/2026) : le site remarquable en révision — maquettes RevA, RevB, RevC retenues (A + D)
//   1. Le tour du lac : 5 haltes (de vrais lieux du site, colonne « haltes » du classeur), 8 espèces chacune,
//      en commençant par celles que le joueur connaît le moins bien, mêlées entre les lieux du territoire.
//   2. La fête « Gardien des <territoire> » à la fin du tour.
//   3. Ensuite, la sortie du jour : 10 espèces choisies chaque jour par un rappel espacé (2, 5, 12, 30 jours ;
//      une erreur fait revenir l'espèce le lendemain, sans rien retirer). Pas de série à tenir.
// Gardé dans la sauvegarde : suivi.tourSite[t], suivi.gardien[t], suivi.rappels[nom], suivi.sortieDuJour[t].
// ==================================================================
const ESPECES_PAR_HALTE = 8;
const QUESTIONS_HALTE = 10;
const QUESTIONS_PAR_ESPECE_MAX = 2;   // étape R326 (5A) : au plus 2 questions par espèce dans une halte ou la sortie du jour
function questionsDuSite(especes) {   // le vrai nombre de questions : 10 au plus, 2 au plus par espèce (selon ce qu'elle peut donner)
  const n = especes.reduce((s, e) => s + Math.min(QUESTIONS_PAR_ESPECE_MAX, casesDuDefi([e], "revision", true).length), 0);
  return Math.max(1, Math.min(QUESTIONS_HALTE, n));
}
const ESPECES_SORTIE = 10;
const INTERVALLES_RAPPEL = [1, 2, 5, 12, 30];     // jours avant de revoir une espèce, selon son palier (0 = après une erreur)

function jourPlus(n) {
  const d = new Date(); d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function joursDepuis(jour) {
  if (!jour) return null;
  const [a, m, j] = jour.split("-").map(Number), [a2, m2, j2] = aujourdhui().split("-").map(Number);
  return Math.round((Date.UTC(a2, m2 - 1, j2) - Date.UTC(a, m - 1, j)) / 86400000);
}
// Les espèces du territoire, et le lieu de chacune (celui de sa première expédition)
function lieuDesEspeces(t) {
  const m = new Map();
  for (const c of lieuxDe(t)) for (const x of expeditionsDuChapitreTout(t, c.nom)) for (const e of x.liste) if (!m.has(e.nom_courant)) m.set(e.nom_courant, c.nom);   // R432 : toutes
  return m;
}
function especesDuSite(t) {
  const noms = lieuDesEspeces(t);
  return ESPECES.filter(e => noms.has(e.nom_courant));
}
// Moins bien connue = plus de choses « à revoir », plus d'échecs, plus de caractéristiques jamais trouvées
function faiblesse(e) {
  const nom = e.nom_courant;
  const enAttente = aRevoir.filter(r => r.nom === nom).length;
  const echecs = Object.entries((suivi && suivi.echecs) || {}).reduce((s, [k, n]) => s + (k.startsWith(nom + "|") ? n : 0), 0);
  const jamais = champsPossibles(e).filter(c => c !== IDENTIFICATION && nbBonnes(e, c) === 0).length;
  return 3 * enAttente + echecs + 0.5 * jamais + Math.random() * 0.4;
}
function haltesDuSite(r) { return (r && r.haltes && r.haltes.length) ? r.haltes : ["Première halte", "Deuxième halte", "Troisième halte", "Quatrième halte", "Cinquième halte"]; }
function tourDuSite(t, creer = true) {
  suivi.tourSite = suivi.tourSite || {};
  if (!suivi.tourSite[t] && creer) creerTour(t);
  return nettoyerTour(suivi.tourSite[t] || null, t);
}
// Étape R333 (tâche 54.09, choix A d'Aubin du 27/11) : n'entrent au tour et à la sortie du jour que les espèces vraiment
//   rencontrées (au carnet : estReconnue, et plus estIdentifiee, qui comptait d'office les espèces sans photo jamais vues,
//   comme la musaraigne couronnée ou le lançon), et qui ont au moins une question possible (sinon elles resteraient
//   en tête de la sortie pour toujours). Les tours et sorties déjà enregistrés sont nettoyés à l'ouverture (nettoyerTour).
function aUneQuestionAuSite(e) {
  if (typeof questionsSitePossibles === "function" && questionsSitePossibles(e)) return true;   // R334 : silhouette, cri, empreinte
  return casesDuDefi([e], "revision", true).length > 0;
}
function entreAuSite(e) { return !!e && estReconnue(e) && estIdentifiee(e) && aUneQuestionAuSite(e); }   // (photo reconnue, comme avant, pour une espèce qui en a une)
function nettoyerTour(tour, t) {
  if (!tour || tour.nettoyeR333) return tour;
  const esp = n => ESPECES.find(e => e.nom_courant === n);
  const haltes = [], faites = [];
  tour.haltes.forEach((h, i) => { const g = h.filter(n => entreAuSite(esp(n))); if (g.length) { haltes.push(g); faites.push(!!tour.faites[i]); } });
  tour.haltes = haltes; tour.faites = faites; tour.nettoyeR333 = true;
  if (haltes.length && faites.every(Boolean) && !tour.fini) {          // rien ne recule : un tour dont il ne reste que des haltes faites est fini
    tour.fini = true; suivi.gardien = suivi.gardien || {}; suivi.gardien[t] = true;
  }
  sauvegarder();
  return tour;
}
function creerTour(t) {
  const r = siteRemarquable(t), n = haltesDuSite(r).length;
  const liste = especesDuSite(t).filter(entreAuSite).map(e => ({ e, f: faiblesse(e) })).sort((a, b) => b.f - a.f).map(o => o.e.nom_courant);
  const haltes = Array.from({ length: n }, (_, i) => liste.slice(i * ESPECES_PAR_HALTE, (i + 1) * ESPECES_PAR_HALTE)).filter(h => h.length);
  suivi.tourSite = suivi.tourSite || {};
  suivi.tourSite[t] = { haltes, faites: haltes.map(() => false), fini: false, nettoyeR333: true };
  sauvegarder();
}
function estGardien(t) { return !!(suivi && suivi.gardien && suivi.gardien[t]); }
function halteEnCours(tour) { const i = tour.faites.indexOf(false); return i < 0 ? null : i; }
// Une espèce « bien sue » : identifiée, rien en attente « à revoir », et pas d'erreur à sa dernière révision
function bienSue(e) {
  const rap = suivi.rappels && suivi.rappels[e.nom_courant];
  return estIdentifiee(e) && !aRevoir.some(r => r.nom === e.nom_courant) && (!rap || rap.palier >= 1);
}
function bienSues(t) { return especesDuSite(t).filter(bienSue).length; }

// Étape R388 (60.01, retours du 06/12, note 8) : tant que le tour n'est pas fini (le premier, ou un tour refait), la sortie
//   du jour ne prend jamais une espèce d'une halte pas encore faite : sinon, elle posait les mêmes questions que la halte
//   suivante (même ordre « faiblesse » des deux côtés). Une fois le tour fini, rien ne change.
function especesHaltesAVenir(t) {
  const tour = suivi.tourSite && suivi.tourSite[t], s = new Set();
  if (tour && !tour.fini) tour.haltes.forEach((h, i) => { if (!tour.faites[i]) h.forEach(n => s.add(n)); });
  return s;
}
// ---- La sortie du jour : les espèces dont le rappel est arrivé, puis les moins bien connues ----
function sortieDuJour(t) {
  suivi.sortieDuJour = suivi.sortieDuJour || {};
  const deja = suivi.sortieDuJour[t], aVenir = especesHaltesAVenir(t);
  const permise = e => entreAuSite(e) && !aVenir.has(e.nom_courant);   // R388
  if (deja && deja.jour === aujourdhui()) {                // R333 : une sortie enregistrée avant ne garde que les espèces permises
    const garde = deja.noms.filter(n => permise(ESPECES.find(e => e.nom_courant === n)));
    if (garde.length === deja.noms.length || deja.faite) { if (garde.length !== deja.noms.length) { deja.noms = garde; sauvegarder(); } return deja; }
  }
  const rap = suivi.rappels || {}, auj = aujourdhui();
  const toutes = especesDuSite(t).filter(permise);   // R388 : jamais une espèce d'une halte à venir
  const dues = toutes.filter(e => rap[e.nom_courant] && rap[e.nom_courant].jour <= auj).sort((a, b) => rap[a.nom_courant].jour.localeCompare(rap[b.nom_courant].jour));
  const jamais = toutes.filter(e => !rap[e.nom_courant]).map(e => ({ e, f: faiblesse(e) })).sort((a, b) => b.f - a.f).map(o => o.e);
  let choix = [...dues, ...jamais].slice(0, ESPECES_SORTIE);
  if (choix.length < ESPECES_SORTIE) {                // tout est à jour : les plus anciennes révisions
    const autres = toutes.filter(e => !choix.includes(e)).sort((a, b) => ((rap[a.nom_courant] || {}).jour || "").localeCompare((rap[b.nom_courant] || {}).jour || ""));
    choix = choix.concat(autres.slice(0, ESPECES_SORTIE - choix.length));
  }
  suivi.sortieDuJour[t] = { jour: auj, noms: choix.map(e => e.nom_courant), faite: false };
  sauvegarder();
  return suivi.sortieDuJour[t];
}
// Étape R333 (54.09 A) : l'étiquette dit quoi faire. « À retravailler » = une erreur la dernière fois ;
//   « Revue aujourd'hui ✓ » ; sinon « À revoir » (jamais revue, ou son rappel est arrivé). Plus de « ici » (c'est compté pour tout le jeu).
function etatSortie(e) {
  const rap = suivi.rappels && suivi.rappels[e.nom_courant];
  if (rap && rap.palier === 0) return "retravailler";
  if (rap && rap.vu && joursDepuis(rap.vu) <= 0) return "revue";
  if (aRevoir.some(r => r.nom === e.nom_courant)) return "retravailler";
  return "revoir";
}
const TEXTES_SORTIE = { revoir: "À revoir", retravailler: "À retravailler", revue: "Revue aujourd'hui ✓" };
function raisonSortie(e) { return TEXTES_SORTIE[etatSortie(e)]; }
// Après une partie : chaque espèce interrogée avance d'un palier, ou revient demain après une erreur
function noterRappels(d) {
  suivi.rappels = suivi.rappels || {};
  const posees = new Set((d.posees || []).map(p => p.split("|")[0]));
  const ratees = new Set((d.rates || []).map(r => r.nom));
  for (const nom of posees) {
    if (!ESPECES.some(e => e.nom_courant === nom)) continue;   // R334 : une question du site n'est pas une espèce
    const r = suivi.rappels[nom] || { palier: 0 };
    const palier = ratees.has(nom) ? 0 : Math.min(INTERVALLES_RAPPEL.length - 1, (suivi.rappels[nom] ? r.palier : 0) + 1);
    suivi.rappels[nom] = { palier, vu: aujourdhui(), jour: jourPlus(INTERVALLES_RAPPEL[palier]) };
  }
}

// ---- Lancer une halte, ou la sortie du jour ----
function lancerSite(t, quoi) {               // quoi : un numéro de halte, ou "sortie"
  if (typeof TERRAIN_HABIT_R415 !== "undefined" && TERRAIN_HABIT_R415) { lancerHalteSortie(t, quoi); return; }   // R415 (2A) : la halte dans le moteur de la sortie (51)
  const r = siteRemarquable(t);
  if (!r) return;
  let noms, titre;
  if (quoi === "sortie") { noms = sortieDuJour(t).noms; titre = `${r.nom} · la sortie du jour`; }
  else { const tour = tourDuSite(t); noms = tour.haltes[quoi]; titre = `${r.nom} · ${haltesDuSite(r)[quoi]}`; }
  const especes = noms.map(n => ESPECES.find(e => e.nom_courant === n)).filter(entreAuSite);   // R333
  if (!especes.length) { afficherBulle("Rien à revoir pour l'instant"); return; }
  depuisArcade = false; modeLibre = false;
  document.getElementById("bouton-territoire-defi").textContent = "Retour au territoire";
  territoiresDefi = [t]; territoiresChoisis = [t];
  // Étape R326 (retours du 26/11, note 5, choix d'Aubin 5A) : au plus 2 questions par espèce ; une halte qui a peu d'espèces
  //   est plus courte (3 espèces → 6 questions) au lieu de reposer les mêmes. Le compteur montre le vrai total.
  // Étape R334 (54.10 A) : la halte mêle des questions nouvelles (site, lien d'un lieu à l'autre, silhouette, cri ou
  //   empreinte, chiffres) aux révisions ; son vrai total en tient compte (36_site_halte.js)
  const plan = typeof preparerHalteSite === "function" ? preparerHalteSite(t, especes) : null;
  jeuChoisi = "revision"; revisionsSeules = true; photosSeules = false; questionsClassique = plan ? plan.total : questionsDuSite(especes);
  const d = { cle: "site|" + t + "|" + quoi, nom: titre, especes, ouvert: true };
  lancementDirect = true;
  montrer("jouer");
  lancementDirect = false;
  demarrerDefi(d, { site: { t, halte: quoi === "sortie" ? null : quoi, plan } });
}

// ---- La fin d'une halte ou de la sortie (appelé à la fin de terminerDefi) ----
function finSite(d) {
  const { t, halte } = d.site, r = siteRemarquable(t);
  if (!r) return;
  noterRappels(d);
  const zone = document.getElementById("passerelle-fin-defi"), rejouer = document.getElementById("bouton-rejouer-defi");
  const nbEsp = new Set((d.posees || []).map(p => p.split("|")[0])).size;
  let texte, fete = null;
  if (halte === null) {
    suivi.sortieDuJour = suivi.sortieDuJour || {};
    if (suivi.sortieDuJour[t]) suivi.sortieDuJour[t].faite = true;
    texte = `<b>Sortie du jour faite.</b> ${nbEsp} espèce${nbEsp > 1 ? "s" : ""} revue${nbEsp > 1 ? "s" : ""} · ${bienSues(t)} sur ${especesDuSite(t).length} bien sues. Revenez quand vous voulez.`;
    rejouer.textContent = "Retour au site";
    rejouer.onclick = () => ouvrirSite(t);
  } else {
    const tour = tourDuSite(t), noms = haltesDuSite(r);
    tour.faites[halte] = true;
    const suite = halteEnCours(tour);
    if (suite === null && !tour.fini) {
      tour.fini = true;
      const premier = !estGardien(t);
      suivi.gardien = suivi.gardien || {}; suivi.gardien[t] = true;
      if (premier) fete = t;
    }
    texte = suite === null ? `<b>Le tour est terminé !</b> Les ${tour.haltes.length} haltes sont faites.`
      : `<b>${noms[halte]} : halte faite.</b> ${nbEsp} espèce${nbEsp > 1 ? "s" : ""} revue${nbEsp > 1 ? "s" : ""}. Prochaine halte : ${noms[suite]}.`;
    rejouer.textContent = suite === null ? "Voir la sortie du jour ▶" : `Halte suivante : ${noms[suite]} ▶`;
    rejouer.onclick = () => suite === null ? ouvrirSite(t) : lancerSite(t, suite);
  }
  sauvegarder();
  zone.classList.remove("cache");
  zone.innerHTML = `<div class="exp-fin"><div class="exp-fin-texte">${texte}</div>
      <button class="ac-bouton" id="site-fin-ecran">Voir le site</button></div>`;
  document.getElementById("site-fin-ecran").onclick = () => ouvrirSite(t);
  document.getElementById("nom-fin-defi").textContent = d.nom;
  if (fete) {
    const n = especesDuSite(t).length, premierLieu = (lieuxDe(t)[0] || {}).nom || "";
    feter({ etiquette: "Le tour du site est terminé", titre: `Gardien ${typeof deTerritoire === "function" ? deTerritoire(t) : "des " + t}`,
            taille: "grande", photo: typeof photoFeteTerritoire === "function" ? photoFeteTerritoire(t) : "",   // R277 (37.02) : plein écran sur la photo du territoire
            detail: `${premierLieu ? `De ${premierLieu} à ${r.nom}, v` : "V"}ous avez rencontré les ${n} espèces du territoire et revu celles qui vous résistaient.`,
            son: "badge", visuel: `<div class="fete-visuel rang exp-fete">${PAS_SVG.repeat(3)}</div>` });
  }
}

// ---- La page du site (dans vue-lieu, en mode site) ----
function ouvrirSite(t) {
  const r = siteRemarquable(t);
  if (!r) return;
  lieuAffiche = { t, nom: r.nom, site: true };
  montrer("lieu"); dessinerPageLieu(); window.scrollTo(0, 0);
}
function medaillon(e) { return e ? `<span class="site-med${estRenseigne(e.photo) ? "" : " silh"}">${imgMini(photoEsp(e), e.nom_courant)}</span>` : ""; }
function dessinerPageSite() {
  if (typeof TERRAIN_HABIT_R415 !== "undefined" && TERRAIN_HABIT_R415) { dessinerPageSiteHabit(); return; }   // R415 (1A, 5A) : la page du site dans la forme d'un lieu (51)
  const zone = document.getElementById("vue-lieu"), { t } = lieuAffiche, r = siteRemarquable(t);
  if (!zone || !r) return;
  const tour = tourDuSite(t), noms = haltesDuSite(r), gardien = estGardien(t);
  const lieuDe = lieuDesEspeces(t), esp = n => ESPECES.find(e => e.nom_courant === n);
  const art = typeof articleTerritoire === "function" ? articleTerritoire(t) : "";
  const vers = art === "en" ? `en ${t}` : `vers ${art ? art + " " : ""}${t}`;
  const deT = typeof deTerritoire === "function" ? deTerritoire(t) : `des ${t}`;
  const cours = halteEnCours(tour), total = especesDuSite(t).length;
  // le sentier et les cartes des haltes
  const sentier = tour.haltes.map((h, i) => `<span class="site-pas ${tour.faites[i] ? "fait" : i === cours ? "cours" : ""}">${tour.faites[i] ? "✓" : i + 1}</span>`).join('<span class="site-trait"></span>');
  const cartes = tour.haltes.map((h, i) => {
    const etat = tour.faites[i] ? "fait" : i === cours ? "cours" : "ferme";
    const lieux = [...new Set(h.map(n => lieuDe.get(n)).filter(Boolean))];
    const court = lieux.slice(0, 3).join(", ") + (lieux.length > 3 ? "…" : "");
    const bouton = etat === "fait" ? `<button class="duo-autres" data-halte="${i}" type="button">Refaire</button>`
      : etat === "cours" ? `<button class="couv-go petit" data-halte="${i}" type="button">Partir ▶</button>`
      : `<small class="exp-verrou">après la halte précédente</small>`;
    return `<div class="site-halte ${etat}"><div class="site-halte-tete"><small>Halte ${i + 1}</small><b>${echapper(noms[i] || "")}</b></div>
      <div class="site-meds">${h.slice(0, 3).map(n => medaillon(esp(n))).join("")}</div>
      <small>${h.length} espèces ${etat === "fait" ? "revues" : "à revoir"} · de ${lieux.length} lieu${lieux.length > 1 ? "x" : ""}</small>
      <small class="site-lieux">${echapper(court)}</small>${bouton}</div>`;
  }).join("");
  // Étape R333 (54.09 A ; critère : « sans rien lire d'autre, on comprend en une phrase ce qu'on va faire, et pourquoi
  //   ces espèces ») : deux blocs nets, chacun avec sa phrase, en haut de la page (avant la fiche du lieu), le tour d'abord,
  //   la sortie du jour juste dessous, avant comme après Gardien.
  const nH = tour.haltes.length, pl = (n, m, p) => `${n} ${n > 1 ? p : m}`;
  const etatTour = tour.fini ? `Terminé · vous êtes Gardien ${echapper(deT)}`
    : `Halte ${Math.min(cours === null ? nH : cours + 1, nH)} sur ${nH} · on commence par ce que vous connaissez le moins bien`;
  const blocTour = `<div class="site-bloc site-tour"><div class="site-bloc-tete">
      <p class="site-phrase"><b>Le tour :</b> ${pl(nH, "halte", "haltes")} pour revoir ce que vous avez appris dans ce territoire. Au bout : Gardien du territoire.</p>
      <small>${etatTour}</small></div>
      <div class="site-sentier">${sentier}</div><div class="site-haltes">${cartes}</div>
      ${tour.fini ? `<button class="duo-autres" id="site-refaire" type="button">Refaire le tour</button>` : ""}</div>`;
  // la sortie du jour
  let blocSortie;
  const sortieVide = gardien && !tour.fini && !sortieDuJour(t).noms.length;   // R388 : tour refait, toutes ses espèces sont dans les haltes à venir
  if (gardien && !sortieVide) {
    const s = sortieDuJour(t), date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/(^|\s)1(?=\s)/, "$11er");   // R360
    const liste = s.noms.map(esp).filter(Boolean).map(e => `<span class="site-sortie-esp ${etatSortie(e)}">${medaillon(e)}<span><b>${echapper(e.nom_courant)}</b><small>${raisonSortie(e)}</small></span></span>`).join("");
    const nS = s.noms.length;
    blocSortie = `<div class="site-bloc sortie"><div class="site-date">${date.charAt(0).toUpperCase() + date.slice(1)}</div>
      <div class="site-bloc-tete"><p class="site-phrase"><b>La sortie du jour :</b> ${pl(nS, "espèce", "espèces")} à revoir aujourd'hui, avant de les oublier.</p>
        ${s.faite ? `<small>Faite aujourd'hui. Vous pouvez la refaire, ou revenir demain pour une nouvelle sortie.</small>` : ""}</div>
      <div class="site-sortie">${liste}</div>
      <button class="couv-go" id="site-sortie" type="button">${s.faite ? "Refaire la sortie" : "Partir"} <span aria-hidden="true">▶</span></button>
      <div class="site-infos"><div><b>Comment c'est choisi</b><small>Une espèce bien sue revient de moins en moins souvent : après 2 jours, puis 5, puis 12… Une erreur la fait revenir plus tôt, sans rien vous retirer.</small></div>
        <div><b>Pas de série à tenir</b><small>Sauter un jour ne fait rien perdre. La sortie attend simplement votre retour.</small></div></div></div>`;
  } else {
    blocSortie = `<div class="site-bloc sortie ferme"><div class="site-bloc-tete">
      <p class="site-phrase"><b>La sortie du jour :</b> ${ESPECES_SORTIE} espèces à revoir aujourd'hui, avant de les oublier.</p>
      <small>${sortieVide ? "Elle revient au bout du tour, avec d'autres espèces que celles des haltes." : "Elle s'ouvre au bout du tour, puis revient chaque jour."}</small></div></div>`;
  }
  const jouer = gardien && !sortieVide                                    // R333 : après Gardien, la sortie du jour se lance aussi d'ici
    ? `<small><b>${bienSues(t)}</b> sur ${total} espèces bien sues</small>
       <button class="couv-go" id="site-go-sortie" type="button">${(suivi.sortieDuJour && suivi.sortieDuJour[t] && suivi.sortieDuJour[t].faite) ? "Refaire la sortie du jour" : "La sortie du jour"} <span aria-hidden="true">▶</span></button>`
    : `<small>Halte ${Math.min((cours === null ? tour.haltes.length : cours + 1), tour.haltes.length)} sur ${tour.haltes.length}</small>
       ${cours !== null ? `<button class="couv-go" id="site-go" type="button">${tour.faites.some(Boolean) ? "Reprendre le tour" : "Commencer le tour"} <span aria-hidden="true">▶</span></button>` : ""}`;
  zone.innerHTML = `<div class="lieu-page site-page">
    <div class="lieu-hero"><img src="${r.photo}" alt="${echapper(r.nom)}">
      <button class="lieu-sortir" id="lieu-sortir" type="button">← Sortir ${echapper(vers)}</button>
      <div class="lieu-hero-texte"><div class="couv-vous">Le site remarquable ${echapper(deT)}${gardien ? ` · Gardien ${echapper(deT)}` : ""}</div><h1>${echapper(r.nom)}</h1>
        <p class="lieu-hero-pays">${echapper(r.pays || "")}</p>
        <p class="lieu-hero-phrase">${gardien && !tour.fini ? "Vous refaites le tour du site, halte après halte."   /* R388 : un tour refait n'est pas « fait » */
          : gardien ? "Le tour du site est fait. Revenez quand vous voulez pour entretenir ce que vous savez."
          : `Vous avez parcouru les ${lieuxDe(t).length} lieux du territoire. Le site remarquable vous attend pour revoir ce que vous avez appris.`}</p></div>
      <div class="lieu-hero-jouer">${jouer}</div>
    </div>
    <div class="lieu-sombre">${blocTour}${blocSortie}${blocIdentiteLieu(r)}</div></div>`;   // étape R104 ; R333 : le tour, la sortie, puis la fiche du lieu
  document.getElementById("lieu-sortir").onclick = () => montrer("accueil");
  const sortirM = document.getElementById("lieu-sortir-m"); if (sortirM) sortirM.onclick = () => { montrer("accueil"); window.scrollTo(0, 0); };   // étape M8
  const go = document.getElementById("site-go"); if (go) go.onclick = () => lancerSite(t, cours);
  const so = document.getElementById("site-sortie"); if (so) so.onclick = () => lancerSite(t, "sortie");
  const so2 = document.getElementById("site-go-sortie"); if (so2) so2.onclick = () => lancerSite(t, "sortie");   // R333
  { const cur = zone.querySelector(".site-halte.cours"), rang = cur && cur.parentNode;   // R333 : au téléphone, la rangée montre la halte en cours
    if (rang && rang.scrollWidth > rang.clientWidth) rang.scrollLeft = cur.offsetLeft - rang.offsetLeft; }
  const re = document.getElementById("site-refaire"); if (re) re.onclick = () => { creerTour(t); dessinerPageSite(); };
  zone.querySelectorAll("[data-halte]").forEach(b => b.onclick = () => lancerSite(t, Number(b.dataset.halte)));
}


// ==================================================================
// La finale d'un lieu.
// Étape 301 (26/10/2026) : la finale « Tout est lié » (cadre d'une page de revue nature : grande photo à gauche, question à droite ;
//   un lien entre deux espèces → « Quel est leur lien ? » et 3 phrases ; une espèce et un coin du lieu → 3 photos du lieu).
// Étape R354 (29/11, nouveau jeu ; choix d'Aubin « Finale · série 1 : Critère ✓ · 1A · 2A · 3A · 4A · 5A · 6A » = préférences
//   de Claude, page https://claude.ai/artifact/GSGw2RdKRr8bKdwc63M52C) : LA NOUVELLE FINALE.
//   Critère : « La finale d'un lieu fait découvrir comment ses espèces vivent ensemble : qui mange qui, qui loge chez qui, qui a
//   besoin de quel coin du lieu. Chaque partie pose 12 liens, d'abord ceux que vous n'avez pas encore trouvés, et l'on peut la
//   rejouer pour trouver les autres. On ne la rate jamais : une erreur montre le vrai lien et ne coûte rien. Chaque lien trouvé
//   reste écrit sur les pages des deux espèces et sur la planche du lieu, qui dit où vous en êtes. »
//   • La réserve du lieu (1A, reserveLiensLieu) : les liens du classeur des lieux (LIENS : deux espèces, ou une espèce et un coin
//     du lieu), ceux de liens_elements.js en plus, puis ceux que le fabricant de questions de 26 trouve entre TOUTES les espèces
//     du lieu (pages des espèces et liens_especes.js, mêmes règles de mauvaises réponses que l'ancienne étape « Leurs liens ») ;
//     un lien « par un groupe » a une phrase réécrite pour la finale (phraseGroupeFinale). De 7 à 54 liens par lieu.
//   • Une partie (tirerFinale) : 12 liens (tous, s'il y en a moins) ; d'abord ceux pas encore trouvés, puis des déjà trouvés ;
//     une espèce n'est montrée que dans un lien par partie quand le lieu le permet ; le tout mêlé.
//   • Trois formes de question : « duo » (deux photos, trois phrases), « element » (trois photos de coins du lieu),
//     « espece » (« De laquelle de ces espèces… ? », trois espèces du lieu en photo et nom).
//   • 2A : une erreur montre le vrai lien et l'on continue (plus d'écran « Reprendre les liens manqués ») ; le lien reste
//     à découvrir et revient en tête à la partie suivante. Les deux modes jouent la même finale.
//   • 3A : la planche du lieu montre toute la collection (« 14 / 35 liens trouvés », les nouveaux d'abord, puis le nombre
//     de liens à découvrir et « Rejouer la finale »).
//   • 4A : +5 empreintes à la première finale du lieu (comme avant) ; ensuite, la finale rapporte des liens.
//   • Un lien trouvé : suivi.liensConnus[cle] (badge « Liens entre espèces », 12) et une note de terrain chez ses espèces (39) ;
//     5A : il s'écrit en tête de « Ses liens » sur leur page (06, liensFinalesDe). Rien d'autre n'est gardé.
// Gardé dans la sauvegarde : suivi.finales["<territoire>|<lieu>"] = true (la première finale faite) ; suivi.liensConnus ;
//   suivi.finalesRatees["<territoire>|<lieu>"] = les liens manqués à la dernière partie (posés en premier à la suivante).
//   (suivi.finalesTrouves, des anciennes parties en cours, est repris dans liensConnus par migrerLiensB1, 12.)
// Pour essayer sans rien enregistrer : dans la console (F12), essayerFinale("Sologne").
// ==================================================================
const LIENS_MIN_FINALE = 6;               // étape 304 : une finale à partir de 6 liens du classeur des lieux
const LIENS_MAX_FINALE = 10;              // (les liens du classeur lus par 26 : candidatsLiensEnsemble)
const LIENS_PAR_FINALE = 12;              // R354 : 12 liens par partie
const EMPREINTES_FINALE = 5;   // étape PR1 (2 avant)
const FINALE_TOUJOURS_OUVERTE = false;   // réglage de test : true = la finale s'ouvre sans finir les expéditions du lieu

function tousLesLiens() { return typeof LIENS !== "undefined" ? LIENS : []; }
function liensDuLieu(t, nom) {   // les liens du classeur des lieux (10 au plus) : ouvrent la finale, lus par 26
  const l = tousLesLiens().filter(k => k.territoire === t && k.lieu === nom && especeParNom(k.a) && (k.nature_b === "element" || especeParNom(k.b)));
  return [...l.filter(k => k.nature_b !== "element"), ...l.filter(k => k.nature_b === "element")].slice(0, LIENS_MAX_FINALE);
}
function finaleDisponible(t, c) { return !!c && liensDuLieu(t, c.nom).length >= LIENS_MIN_FINALE; }
function finaleOuverte(t, c) { return finaleDisponible(t, c) && (FINALE_TOUJOURS_OUVERTE || toutDebloque() || chapitreFini(t, c)); }
function finaleFaite(t, nom) { return !!(suivi && suivi.finales && suivi.finales[t + "|" + nom]); }
function empreintesFinales(t) {
  if (!suivi || !suivi.finales) return 0;
  return Object.keys(suivi.finales).filter(k => suivi.finales[k] && k.startsWith(t + "|")).length * EMPREINTES_FINALE;
}
function photoElement(nom) { const el = (typeof ELEMENTS !== "undefined" && ELEMENTS[nom]) || {}; return el.photo || ""; }
function cleLien(k) { return k.a + "|" + k.b; }
// R358 (Notion 56.11, choix 1A d'Aubin du 30/11) : les rôles du classeur (« Garde-manger », « Locataire »…) sont des mots de
//   travail ; le joueur lit une petite phrase qui dit le lien, en casse normale. Un rôle absent de la liste garde son nom.
const MOTS_DES_ROLES = { "Sa maison": "Où il vit", "Garde-manger": "Ce qu'il mange", "Locataire": "Il loge chez l'autre",
  "Concurrents": "Ils se disputent la place", "Architecte": "Il construit pour d'autres", "Passager": "Il voyage avec l'autre",
  "Compagnons": "Ils vivent ensemble", "Voisins": "Voisins", "Cousins": "Cousins", "Nouveau venu": "Arrivé depuis peu",
  "Nettoyeur": "Il fait le ménage", "Pollinisateur": "Il pollinise" };
function motDuRole(role) { return MOTS_DES_ROLES[role] || role || ""; }

// ---- R354 · la réserve de liens d'un lieu ----
// Un lien : { cle, forme: "duo" | "element" | "espece", a, b, nature_b, role, question, phrase, bonne, pieges, montrees }
//   duo     : a et b deux espèces ; bonne = la phrase ; pieges = 2 phrases fausses (classeur).
//   element : a une espèce, b un coin du lieu ; bonne = b ; pieges = 2 coins (classeur).
//   espece  : a = le sujet, b = la bonne espèce ; pieges = les espèces du lieu qui ne peuvent pas être justes (2 tirées par partie).
//   montrees : les espèces montrées en photo (pour ne pas montrer deux fois la même espèce dans une partie).
const memoReserve = new Map();
function especesDuLieuFinale(t, nom) { return [...new Set(expeditionsDuChapitreTout(t, nom).flatMap(x => x.liste))]; }
// La phrase d'un lien trouvé « par un groupe » (26 : « La page du surmulot cite les campagnols et mulots… ») : réécrite sans « la page »
function phraseGroupeFinale(r, x) {
  const g = it => minuscule(String(it).replace(/^autres?\s+/i, "").replace(/\s*\(.*?\)/g, "").trim());
  // Étape R360 (phrases relues) : « a pour prédateurs les belettes, comme la belette », « mange des crevettes, comme la crevette
  //   grise » : quand le groupe ne compte qu'une espèce du lieu et porte son nom, la phrase se répète. On dit alors le lien tout simplement.
  const seRepete = (item, groupe) => { const s = t => sansAccent(String(t).toLowerCase()).replace(/[^a-z ]/g, " ").trim().split(/\s+/)[0].replace(/[sx]$/, "");
    return groupe.length === 1 && g(item).split(/\s+/).length === 1 && s(g(item)) === s(groupe[0].nom_courant); };
  const simple = (mangeur, mange) => `${LeNom(mangeur)} compte parmi les prédateurs ${typeof deNomAvecArticle === "function" ? deNomAvecArticle(mange) : deNom(mange)}.`;
  const p = typeof itemQuiCite === "function" ? itemQuiCite(r.sujet, "proies", r.reponse, x) : null;
  if (p && p.groupe && p.item && seRepete(p.item, p.groupe)) return simple(r.sujet, r.reponse);
  if (p && p.groupe && p.item) return `${LeNom(r.sujet)} mange des ${g(p.item)}, comme ${listeEt(p.groupe.map(leNom))}.`;
  const q = typeof itemQuiCite === "function" ? itemQuiCite(r.reponse, "predateurs", r.sujet, x) : null;
  if (q && q.groupe && q.item && seRepete(q.item, q.groupe)) return simple(r.sujet, r.reponse);
  if (q && q.groupe && q.item) return `${LeNom(r.reponse)} a pour prédateurs les ${g(q.item)}, comme ${listeEt(q.groupe.map(leNom))}.`;
  return String(r.explication || "").trim();
}
function finPhrase(t) { return String(t || "").trim().replace(/([^.!?])$/, "$1."); }
function reserveLiensLieu(t, nom) {
  const k0 = t + "|" + nom;
  if (memoReserve.has(k0)) return memoReserve.get(k0);
  const res = [], vus = new Set(), cles = new Set();
  const paire = (a, b) => [a, b].sort().join("|");
  const ajouter = l => { if (cles.has(l.cle)) return; cles.add(l.cle); res.push(l); };
  const elementsEnPlus = typeof liensElementsEnPlus === "function" ? liensElementsEnPlus() : [];
  const classeur = [...tousLesLiens(), ...elementsEnPlus].filter(k => k.territoire === t && k.lieu === nom && especeParNom(k.a)
    && (k.nature_b === "element" || especeParNom(k.b)) && (k.pieges || []).length >= 2 && k.phrase);
  for (const k of classeur) {
    const el = k.nature_b === "element", v = el ? "el|" + k.a + "|" + k.b : paire(k.a, k.b);
    if (vus.has(v)) continue;
    vus.add(v);
    ajouter({ cle: cleLien(k), forme: el ? "element" : "duo", a: k.a, b: k.b, nature_b: el ? "element" : "espece", role: k.role,
      question: el ? k.question : (k.question || "Quel est leur lien ?"), phrase: finPhrase(k.phrase), bonne: el ? k.b : k.phrase,
      pieges: k.pieges.slice(0, 2), montrees: el ? [k.a] : [k.a, k.b] });
  }
  // Le fabricant de 26, sur toutes les espèces du lieu réunies (une « expédition » faite du lieu entier)
  if (typeof candidatsLiensEnsemble === "function" && typeof questionLien === "function") {
    const x = { id: "L:" + k0, territoire: t, chapitre: nom, liste: especesDuLieuFinale(t, nom), titre: nom };
    let cands = [];
    try { cands = candidatsLiensEnsemble(x); } catch (e) { cands = []; }
    for (const r of cands) {
      const A = r.sujet.nom_courant, B = r.reponse.nom_courant, v = paire(A, B);
      if (vus.has(v)) continue;
      vus.add(v);
      let q;
      try { q = questionLien(r); } catch (e) { continue; }
      ajouter({ cle: r.role === "Garde-manger" ? `mange|${A}|${B}` : `lien|${r.role}|${A}|${B}`, forme: "espece", a: A, b: B, nature_b: "espece",
        role: r.role === "Nid" ? "Son nid" : r.role, question: q.question, phrase: finPhrase(r.groupe ? phraseGroupeFinale(r, x) : r.explication),
        bonne: B, pieges: r.pieges.map(o => o.nom_courant), montrees: [A] });
    }
  }
  memoReserve.set(k0, res);
  return res;
}
function lienTrouve(l) {
  if (!suivi) return false;
  if (typeof migrerLiensB1 === "function" && !suivi.liensB1) migrerLiensB1();
  return !!(suivi.liensConnus && suivi.liensConnus[l.cle]);
}
function liensTrouvesDuLieu(t, nom) { return reserveLiensLieu(t, nom).filter(lienTrouve); }

let finale = null;
function lancerFinale(t, nom, essai = false) {   // R402 : toujours la finale de la sortie (45, 5B) ; l'ancienne suite de questions est retirée
  if (!finaleDisponible(t, chapitreParNom(t, nom))) return;
  lancerFinaleSortie(t, nom, essai);
}
function ouvrirPlanche(t, nom, depuis) {   // étape 331 : depuis = "encyclopedie" quand on l'ouvre de l'encyclopédie
  finale = { t, nom, essai: false, liens: [], fin: true, gagne: false, revoir: true, nouveaux: [], trouvesIci: [], depuis: depuis || "" };
  lieuAffiche = { t, nom, finale: true };
  montrer("lieu"); dessinerPageLieu(); window.scrollTo(0, 0);
}
function essayerFinale(nom) {                // commande de test (console) : rien n'est enregistré
  const c = CHAPITRES.find(k => k.nom === nom || simplifier(k.nom) === simplifier(nom));
  if (!c) return `Lieu introuvable : « ${nom} ».`;
  if (!finaleDisponible(c.territoire, c)) return `La finale de « ${c.nom} » n'a pas encore ses ${LIENS_MIN_FINALE} liens complets.`;
  lancerFinale(c.territoire, c.nom, true);
  return `Finale de « ${c.nom} » en essai (rien n'est enregistré).`;
}
function terminerFinale() {
  finale.fin = true;
  const { t, nom } = finale;
  // 2A : les liens manqués dans cette partie reviendront en tête à la prochaine (suivi.finalesRatees["<territoire>|<lieu>"])
  if (!finale.essai && suivi) {
    const rates = finale.liens.filter(l => !lienTrouve(l)).map(l => l.cle);
    suivi.finalesRatees = suivi.finalesRatees || {};
    if (rates.length) suivi.finalesRatees[t + "|" + nom] = rates; else delete suivi.finalesRatees[t + "|" + nom];
    sauvegarder();
  }
  if (!finale.essai && suivi && typeof noterFinChemin === "function") noterFinChemin("terrain");   // R410 : le chemin (49)
  // R409 (2B) : une finale déjà faite, rejouée jusqu'au bout : +1 empreinte, une fois par jour
  // R424 (2A) : +1 par chose écrite pour la première fois sur une page pendant la finale (48) ; une finale rejouée qui en écrit
  //   montre cette ligne à la place de « finale rejouée, +1 » (pas les deux)
  finale.choses = !finale.essai && suivi && typeof gainChosesTerrain === "function" ? gainChosesTerrain(t, nom) : 0;
  if (finale.choses && finaleFaite(t, nom)) { marquerRejoueeProg("finale|" + t + "|" + nom); sauvegarder(); if (typeof afficherStats === "function") afficherStats(); }
  else if (!finale.essai && suivi && finaleFaite(t, nom) && typeof gainFinaleRejoueeProg === "function") { finale.rejouee = gainFinaleRejoueeProg(t, nom); if (typeof afficherStats === "function") afficherStats(); }
  if (!finale.essai && suivi && !finaleFaite(t, nom)) {
    suivi.finales = suivi.finales || {};
    suivi.finales[t + "|" + nom] = true;
    if (suivi.finalesTrouves) delete suivi.finalesTrouves[t + "|" + nom];   // étape R149
    finale.gagne = true;
    sauvegarder();
    if (typeof afficherStats === "function") afficherStats();               // étape R149 : le compteur du haut tout de suite
    if (typeof lieuSelTerr !== "undefined") lieuSelTerr = null;              // étape R149 : la page du territoire montre le lieu suivant
    setTimeout(() => { if (typeof verifierOuverture === "function") verifierOuverture(); }, 2500);   // étape PR4 : un lieu terminé peut ouvrir un territoire
    const nt = finale.trouvesIci.length, nl = finale.liens.length;
    feter({ etiquette: "La finale du lieu", titre: `+${EMPREINTES_FINALE} empreintes`, son: "badge",
            detail: `Vous avez trouvé ${nt >= nl ? `les ${nl}` : `${nt} sur ${nl}`} liens ${echapper(deLieu(nom))}. Leur planche reste sur la page du lieu ; rejouez la finale pour découvrir les autres.`,
            visuel: `<div class="fete-visuel rang exp-fete">${PAS_SVG}</div>` });
  }
  dessinerFinale(); window.scrollTo(0, 0);
}
function dessinerFinale() {
  const zone = document.getElementById("vue-lieu");
  if (!zone || !finale) return;
  dessinerPlancheFinale(zone);   // R402 : seule la planche reste ici ; les questions de la finale sont celles de la sortie (45)
}
// Une ligne de la planche : deux petites photos rondes, le type de lien, la phrase, les deux noms (R327)
function lignePlanche(k, nouveau) {
  const rond = (e, cote) => e ? `<button type="button" class="pl-rond ${cote}${estRenseigne(e.photo) ? "" : " silh"}" data-fiche="${echapper(e.nom_courant)}" aria-label="${echapper(e.nom_courant)}"><img src="${photoMini(photoEsp(e))}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${photoEsp(e)}'"></button>` : "";
  const rondElement = (n, cote) => { const p = photoElement(n); return `<span class="pl-rond ${cote}${p ? "" : " vide"}">${p ? `<img src="${p}" alt="" loading="lazy">` : ""}</span>`; };
  const a = especeParNom(k.a), b = k.nature_b === "element" ? null : especeParNom(k.b);
  // les photos et les noms dans l'ordre où la phrase les cite (« Le merle mange les vers de terre » : le merle d'abord)
  const ou = n => { const m = sansAccentMin(n).split(/[ ']/)[0].slice(0, 5), ph = sansAccentMin(k.phrase); return m.length < 3 ? -1 : ph.indexOf(m); };
  const ia = ou(k.a), ib = ou(k.b), inverse = !!b && ib >= 0 && (ia < 0 || ib < ia);
  const [p1, p2, n1, n2] = inverse ? [b, a, k.b, k.a] : [a, b, k.a, k.b];
  return `<li class="pl-lien${nouveau ? " nouveau" : ""}"><span class="pl-photos">${rond(p1, "g")}${p2 ? rond(p2, "d") : rondElement(k.b, "d")}</span>
    <span class="pl-texte"><small>${echapper(motDuRole(k.role))}${nouveau ? `<em> · nouveau</em>` : ""}</small><span class="pl-phrase">${echapper(k.phrase)}</span><span class="pl-noms">${echapper(n1)} · ${echapper(n2)}</span></span></li>`;
}
function dessinerPlancheFinale(zone) {
  // Étape R327 (choix 2A « liste compacte ») : le nom du lieu en titre, le bilan en deux cases, puis une colonne de liens.
  // Étape R354 (3A) : toute la collection du lieu — « 14 / 35 liens trouvés », les nouveaux de la partie d'abord,
  //   puis les autres liens trouvés, puis le nombre de liens à découvrir (sans les montrer) et « Rejouer la finale ».
  const { t, nom } = finale;
  const reserve = reserveLiensLieu(t, nom), total = reserve.length;
  const trouve = l => finale.essai ? finale.trouvesIci.includes(l.cle) || lienTrouve(l) : lienTrouve(l);
  const nouveaux = reserve.filter(l => finale.nouveaux.includes(l.cle));
  const autres = reserve.filter(l => trouve(l) && !finale.nouveaux.includes(l.cle));
  const nb = nouveaux.length + autres.length, reste = total - nb;
  const second = finale.revoir ? `<div class="pl-case pl-ocre"><b>${reste}</b><span>lien${reste > 1 ? "s" : ""} à découvrir</span></div>`
    : finale.essai ? `<div class="pl-case pl-ocre"><b>Essai</b><span>rien n'est enregistré</span></div>`
    : `<div class="pl-case pl-ocre"><b>${nouveaux.length ? "+" + nouveaux.length : "0"}</b><span>${nouveaux.length > 1 ? "nouveaux liens" : "nouveau lien"} aujourd'hui${finale.gagne ? ` · +${EMPREINTES_FINALE} empreintes` : finale.rejouee === 1 ? " · finale rejouée, +1 empreinte" : finale.rejouee === 0 ? " · rien de neuf à noter" : ""}</span></div>`;
  const lignes = nouveaux.map(k => lignePlanche(k, true)).join("") + autres.map(k => lignePlanche(k, false)).join("")
    + (reste > 0 ? `<li class="pl-lien pl-reste"><span class="pl-photos"><span class="pl-rond g vide"></span><span class="pl-rond d vide"></span></span>
        <span class="pl-texte"><small>${reste} lien${reste > 1 ? "s" : ""} à découvrir</small><span class="pl-phrase">Rejouez la finale : elle commence par ${reste > 1 ? "eux" : "lui"}.</span></span></li>`
      : `<li class="pl-lien pl-reste"><span class="pl-texte"><small>Collection complète</small><span class="pl-phrase">Vous avez trouvé tous les liens ${echapper(deLieu(nom))}.</span></span></li>`);
  const rejouer = reste > 0 ? `${Math.min(LIENS_PAR_FINALE, total)} liens, d'abord ceux à découvrir` : `${Math.min(LIENS_PAR_FINALE, total)} liens, pour les revoir`;
  const ouverte = finaleOuverte(t, chapitreParNom(t, nom)) || finale.essai;
  // R410 (62.06) : à la fin d'une finale jouée, le bouton plein est la suite (49) ; « Rejouer la finale » et « Retour au lieu » passent derrière
  if (!finale.essai && !finale.revoir && finale.suiteChemin === undefined && typeof laSuite === "function") finale.suiteChemin = laSuite();
  const suiteF = !finale.essai && !finale.revoir ? finale.suiteChemin || null : null;
  // R424 (choix 1C d'Aubin du 13/12) : une seule ligne discrète à la fin d'une finale jouée, jamais sur le bouton plein : une
  //   enquête sur les espèces du territoire (celle que le Carnet proposerait en premier). Le jeu ne la demande pas.
  let loin = null;
  if (!finale.essai && !finale.revoir && (typeof ENQUETES_AU_CARNET === "undefined" || ENQUETES_AU_CARNET) && typeof themeDuJour === "function" && typeof themeEnquete === "function") {
    try { const k = themeDuJour(t), th = k ? themeEnquete(k) : null; if (th) loin = { theme: k, titre: th.titre }; } catch (err) { loin = null; }
  }
  zone.innerHTML = `<div class="finale-page"><div class="finale-planche planche-fin planche-liste">
    <div class="pl-tete"><small class="finale-kicker">${finale.revoir ? "La planche du lieu" : "La finale du lieu · terminée"}</small><h1>${echapper(nom)}</h1>
      <div class="pl-bilan"><div class="pl-case pl-vert"><b>${nb} / ${total}</b><span>liens trouvés</span></div>${second}</div>
      ${!finale.essai && !finale.revoir && typeof htmlDansCarnet === "function" ? htmlDansCarnet() : ""}
      ${finale.choses && !finale.revoir ? `<p class="pg-rejouee pg-choses">${echapper(ligneChosesProg(finale.choses))} · <b>+${finale.choses} empreinte${finale.choses > 1 ? "s" : ""} ${typeof PAS_SVG !== "undefined" ? PAS_SVG : ""}</b></p>` : ""}
      ${!finale.essai && !finale.revoir && (finale.gagne || finale.rejouee === 1 || finale.choses) && typeof htmlSertProg === "function" ? htmlSertProg(t, nom, finale.avantProg) : ""}
      <i class="pl-jauge" aria-hidden="true"><b style="width:${Math.round(100 * nb / Math.max(1, total))}%"></b></i></div>
    <ul class="pl-liens">${lignes}</ul>${loin ? `<button type="button" class="pl-loin" id="pl-loin"><small>Pour aller plus loin</small><span>${echapper(loin.titre)}</span><i aria-hidden="true">›</i></button>` : ""}
    <div class="planche-boutons${suiteF ? " ch-planche" : ""}">${suiteF ? htmlPiedSuite(suiteF, { id: "planche-retour", texte: "Retour au lieu" }, ouverte ? `<button class="duo-autres" id="planche-rejouer" type="button">Rejouer la finale</button>` : "")
      : `${ouverte ? `<button class="couv-go" id="planche-rejouer" type="button">Rejouer la finale <span aria-hidden="true">▶</span><small>${rejouer}</small></button>` : ""}
      <button class="duo-autres" id="planche-retour" type="button">${finale.depuis === "encyclopedie" ? "Retour au carnet" : "Retour au lieu"}</button>`}</div>
  </div></div>`;
  if (suiteF && typeof brancherPiedSuite === "function") brancherPiedSuite(suiteF);
  const fermer = () => {
    const e = finale.essai, d = finale.depuis, acc = finale.depuisAccueil; finale = null;
    if (acc) { montrer("maison"); window.scrollTo(0, 0); return; }   // R421 (2B) : lancée depuis un Défi du moment de l'Accueil
    if (d === "encyclopedie") { montrer("encyclopedie"); afficherEncyclopedie(); window.scrollTo(0, 0); return; }   // étape 331
    if (e && !chapitreOuvert(t, chapitreParNom(t, nom))) montrer("accueil"); else ouvrirLieu(t, nom); };
  document.getElementById("planche-retour").onclick = fermer;
  const pl = document.getElementById("pl-loin"); if (pl && loin) pl.onclick = () => { finale = null; if (!lancerEnquete(loin.theme, t, { depuis: "carnet" })) ouvrirLieu(t, nom); };   // R424 (1C)
  const rj = document.getElementById("planche-rejouer"); if (rj) rj.onclick = () => lancerFinale(t, nom, finale.essai);
  // R354 : toucher une photo ouvre la page de l'espèce ; son « ← » ramène à la planche
  const depuis = finale.depuis;
  zone.querySelectorAll(".pl-rond[data-fiche]").forEach(bt => bt.onclick = () => {
    const e = especeParNom(bt.dataset.fiche);
    if (!e) return;
    if (typeof retourPageSuivant !== "undefined") retourPageSuivant = { texte: "← La planche du lieu", action: () => ouvrirPlanche(t, nom, depuis) };
    finale = null;
    ouvrirPageEspece(e); window.scrollTo(0, 0);
  });
}

// R354 (5A) : les liens d'une espèce dans les finales des lieux où elle vit (pour « Ses liens » de sa page, 06).
//   Seulement les lieux dont la finale est ouverte ou faite. { trouves: [{ lien, t, lieu }], reste: [{ t, lieu, n }] }
function liensFinalesDe(e) {
  const nomE = e && e.nom_courant, trouves = [], reste = [], vus = new Set();
  if (!nomE || typeof lieuxDeLEspece !== "function") return { trouves, reste };
  for (const l of lieuxDeLEspece(e)) {
    if (!l.c || !estLieu(l.c) || !(finaleFaite(l.t, l.c.nom) || finaleOuverte(l.t, l.c))) continue;
    let n = 0;
    for (const k of reserveLiensLieu(l.t, l.c.nom)) {
      if (k.a !== nomE && !(k.nature_b !== "element" && k.b === nomE)) continue;
      if (vus.has(k.cle)) continue;
      if (lienTrouve(k)) { vus.add(k.cle); trouves.push({ lien: k, t: l.t, lieu: l.c.nom }); } else n++;
    }
    if (n) reste.push({ t: l.t, lieu: l.c.nom, n });
  }
  return { trouves, reste };
}

// Étape M3 (06/11) : sur un écran tactile (pas de survol), toucher une espèce de la bande affiche ce que dit son survol
document.addEventListener("click", ev => {
  const rond = ev.target && ev.target.closest ? ev.target.closest("#bande-expedition .be-rond[title]") : null;
  if (rond && rond.title && window.matchMedia && window.matchMedia("(hover: none)").matches) afficherBulle(rond.title);
});


// Étape M8 (07/11/2026, maquette B « Trois visages ») : sur téléphone, l'en-tête de l'expédition est une page de carnet
// (pas de photo de paysage, réservée au lieu) : la pastille du lieu pour revenir, le symbole des jumelles, le titre
// et les ronds de ses espèces (photo seulement, comme dans le cadre des espèces : le nom reste caché tant qu'elle n'est pas découverte).
// Étape R263 (Notion 40.17, 19d) : la ligne sous les ronds suit l'avancée (avant : « 7 espèces à rencontrer », toujours)
// R427 (vu en jouant la 1.71.0) : dans un lieu en sortie « faits étonnants » (54), « N espèces à rencontrer » ne compte que les
//   espèces pas encore au carnet (le même compte que « N nouvelles » du chemin du lieu)
function texteARencontrer(x) {
  const n = x.liste.filter(e => !especeFaite(e, 1)).length, tout = x.liste.length;
  if (!n) return `${tout} espèces · toutes déjà au carnet`;
  return n === tout ? `${n} espèces à rencontrer` : `${n} espèce${n > 1 ? "s" : ""} à rencontrer · ${tout - n} déjà au carnet`;
}
function texteEspecesCarnet(x) {
  if (typeof estSortieFaits === "function" && estSortieFaits(x)) return texteARencontrer(x);   // R427
  const n = x.liste.length, faites = avanceeEtape(x, 1).faites;   // même compte que l'étape 1
  if (!faites) return `${n} espèces à rencontrer`;
  if (faites >= n) return `${n} espèces · toutes reconnues`;
  return `${n} espèces · ${faites} reconnue${faites > 1 ? "s" : ""}`;
}
function carnetExpedition(x, lieu) {
  const ic = k => typeof iconeNiveau === "function" ? iconeNiveau(k) : "";
  const retour = typeof pastilleNiveau === "function"
    ? (estLieu(lieu) ? pastilleNiveau("lieu", lieu.nom, "exp-retour-m") : pastilleNiveau("territoire", x.territoire, "exp-retour-m", (TERRITOIRES[x.territoire] || {}).couleur)) : "";
  const ronds = x.liste.map(e => `<span class="rep-rond${estRenseigne(e.photo) ? "" : " silh"}${especeFaite(e, 1) ? " fait" : ""}"><img src="${photoMini(photoEsp(e))}" alt="${estIdentifiee(e) ? echapper(e.nom_courant) : "À découvrir"}" loading="lazy" onerror="this.onerror=null;this.src='${photoEsp(e)}'"></span>`).join("");
  return `<div class="rep-carnet">${retour}
      <div class="rep-etiq">${ic("expedition")}Sortie</div>
      <h1>${echapper(x.titre)}</h1>
      <div class="rep-ronds">${ronds}</div>
      <div class="rep-carnet-bas"><small>${texteEspecesCarnet(x)}</small>${dessinGain(x)}</div></div>`;
}


// ==================================================================
// Étape M15 (07/11/2026, choix d'Aubin : maquette A « Le bilan d'abord », artefact
// « Myriade · Après la réponse et fin de partie sur téléphone ») — sur téléphone, la fin d'une étape
// d'expédition tient sur un écran : le résultat, les espèces, les empreintes, puis UN bouton pour la suite
// et « Revoir les N questions manquées ». Tout le reste (carnet, familles, défis, médaille du lieu) se replie
// dans « Voir le détail ». Sur ordinateur, rien ne change.
// Étape M16 (07/11/2026, demande d'Aubin) : le même résumé à la fin d'une Rencontre (dont chaque espèce de
// l'étape 1) et à la fin des petits jeux et du site remarquable (construireResume, commun aux trois).
// ==================================================================
let dernierResumeFin = null, dernierResumeSession = null, dernierResumeJeu = null;
function surPetitEcran() { return !!(window.matchMedia && window.matchMedia("(max-width: 760px)").matches); }
function retirerResumeFin(id = "fin-defi") {
  const fin = document.getElementById(id);
  if (!fin) return;
  fin.querySelectorAll(":scope > .resume-fin-tel, :scope > .tr-notes-detail").forEach(z => z.remove());   // R389 : + la ligne du carnet repliée (44)
  fin.classList.remove("fin-courte", "detail-ouvert", "fin-ordi");
  if (id === "fin-defi") { dernierResumeFin = null; dernierResumeJeu = null; } else dernierResumeSession = null;
}
function nbManqueesAffichees(carnetId) {   // les questions à revoir, d'après la liste « À revoir » du carnet
  const spans = [...document.querySelectorAll(`#${carnetId} .liste-a-revoir span`)];
  return spans.reduce((n, sp) => { const m = sp.textContent.match(/^… et (\d+)/); return n + (m ? Number(m[1]) : 1); }, 0);
}
// Le résumé commun. o = { fin, carnet, etiq, titre, tete (photo + nom, facultatif), score, corps, principal (id du bouton
// de la suite), aide, retour: { texte, action } }
function construireResume(o) {
  const fin = document.getElementById(o.fin);
  if (!fin) return;
  fin.querySelectorAll(":scope > .resume-fin-tel, :scope > .tr-notes-detail").forEach(z => z.remove());   // R389 : + la ligne du carnet repliée (44)
  // Étape R248h : o.ordinateur = le résumé aussi sur ordinateur (fin d'une Rencontre d'expédition, choix 38B)
  const ordi = !surPetitEcran();
  fin.classList.remove("fin-ordi");
  if (ordi && !o.ordinateur) { fin.classList.remove("fin-courte", "detail-ouvert"); return; }
  // Étape M18b : on mesure le bouton de la suite AVANT de replier l'écran. Sinon, à la 2e fin de suite (écran déjà replié
  // par le résumé précédent), le bouton paraissait caché et le résumé n'avait plus de bouton « Espèce suivante ».
  fin.classList.remove("fin-courte", "detail-ouvert");
  const principal = document.getElementById(o.principal);
  const avecPrincipal = principal && principal.getClientRects().length && !principal.closest(".cache");
  const nManquees = document.querySelector(`#${o.carnet} #reprendre-manquees`) ? nbManqueesAffichees(o.carnet) : 0;
  const z = document.createElement("div");
  z.className = "resume-fin-tel" + (ordi ? " rft-ordi" : "");
  if (o.fin === "fin-defi") z.id = "resume-fin-tel";
  z.innerHTML = `<div class="rft-carte">
      <div class="rft-etiq">${echapper(o.etiq || "")}</div>
      ${o.tete || ""}
      ${o.titre ? `<h2 class="rft-titre">${o.titre}</h2>` : ""}
      ${o.score ? `<div class="rft-score">${o.score}</div>` : ""}
      ${o.corps || ""}
    </div>
    <div class="rft-actions">
      ${avecPrincipal ? `<button type="button" class="rft-principal">${echapper(principal.textContent)}</button>` : ""}
      ${o.aide ? `<div class="rft-aide">${o.aide}</div>` : ""}
      ${nManquees && !(avecPrincipal && /^Revoir (la|les) questions? manquée/.test(principal.textContent)) ? `<button type="button" class="rft-second">${nManquees > 1 ? "Essayer à nouveau ces questions" : "Essayer à nouveau cette question"}</button>` : ""}
      <div class="rft-liens">${o.retour ? `<button type="button" class="rft-lien rft-retour">${echapper(o.retour.texte)}</button>` : "<span></span>"}
        <button type="button" class="rft-lien rft-detail" aria-expanded="false">Voir le détail ▾</button></div>
    </div>`;
  fin.prepend(z);
  fin.classList.add("fin-courte");
  if (ordi) fin.classList.add("fin-ordi");
  fin.classList.remove("detail-ouvert");
  const p = z.querySelector(".rft-principal");
  if (p) p.onclick = () => { const b = document.getElementById(o.principal); if (b) b.click(); };
  const m = z.querySelector(".rft-second");
  if (m) m.onclick = () => { const b = document.querySelector(`#${o.carnet} #reprendre-manquees`); if (b) b.click(); };
  const r = z.querySelector(".rft-retour");
  if (r) r.onclick = o.retour.action;
  z.querySelector(".rft-detail").onclick = ev => {
    const ouvert = fin.classList.toggle("detail-ouvert");
    ev.currentTarget.textContent = ouvert ? "Replier le détail ▴" : "Voir le détail ▾";
    ev.currentTarget.setAttribute("aria-expanded", ouvert ? "true" : "false");
    // Étape R188 (11/11, note n° 17 d'Aubin) : le détail s'ouvre plus bas, hors de l'écran ; la page y descend toute seule
    if (ouvert) requestAnimationFrame(() => {
      let cible = z.nextElementSibling;
      while (cible && !(cible.getClientRects().length && cible.offsetHeight > 0)) cible = cible.nextElementSibling;
      if (!cible) return;
      const haut = cible.getBoundingClientRect().top + window.scrollY - 12;
      const doux = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      window.scrollTo({ top: Math.max(0, haut), behavior: doux ? "smooth" : "auto" });
    });
  };
  window.scrollTo(0, 0);
}
// 2) La fin d'une Rencontre (M16) : l'espèce, ce qui est fait, son fait insolite, et la suite
function resumeSessionTelephone(s) {
  dernierResumeSession = s;
  if (!s) { retirerResumeFin("fin-session"); return; }
  const e = s.focus;   // R402 : plus de Rencontre d'expédition (les branches « dans une expédition » sont retirées)
  const connu = e && (estIdentifiee(e) || estReconnue(e));   // étape R149 : dans une expédition, la Rencontre a déjà montré son nom ; R287 (1B) : au carnet, son nom est dit

  let titre = connu ? echapper(e.nom_courant) : "Cette espèce", corps = "", retour, etat = "";
  const rare = typeof htmlRencontreRare === "function" ? htmlRencontreRare(s) : "";   // étape R277 (37.04) : « Une rencontre rare »
  let rarePosee = false;
  let carnet = typeof htmlRejointCarnet === "function" ? htmlRejointCarnet(s, "") : "";   // étape R278 (37.01) : l'espèce rejoint son carnet
  if (s.duJour) {
    // Étape R381 (note 10b, E3) : le bouton principal mène au lieu en cours ; « Retour à l'accueil » en lien
    if (typeof suiteApresDuJour === "function" && suiteApresDuJour()) retour = { texte: "Retour à l'accueil", action: () => document.getElementById("bouton-fin-accueil").click() };
    else corps = `<div class="rft-phrase">${PHRASE_FIN_DU_JOUR}</div>`;   // étape R187 : le bouton principal ramène déjà à l'accueil
  } else if (s.tresor && typeof retourTresor === "function") {
    retour = retourTresor(s);                          // étape R288 : la Rencontre d'un trésor ramène à son lieu
  } else {
    retour = { texte: "← Accueil", action: () => document.getElementById("bouton-fin-accueil").click() };
  }
  const fait = document.querySelector("#fiche-session .fait-insolite");
  if (fait) corps += `<div class="rft-fait">${fait.innerHTML}</div>`;
  // En tête, sur une ligne : la photo de l'espèce, son nom, ce qui est fait et le score
  const score = document.getElementById("score-session");
  let tete = `<div class="rft-espece">${e ? `<img src="${photoMini(photoEsp(e))}" alt="" onerror="this.onerror=null;this.src='${photoEsp(e)}'">` : ""}
      <div><h2 class="rft-titre">${titre}</h2>${etat ? `<b class="rft-etat">${etat}</b>` : ""}${score && score.textContent.trim() ? `<div class="rft-score">${score.innerHTML}</div>` : ""}</div></div>`;
  const carnetPose = false, notesPosees = false;   // (posés par l'ancienne fin d'une Rencontre d'expédition)
  if (!carnet && !notesPosees && typeof htmlNotesFin === "function") corps = htmlNotesFin(s, false) + corps;   // R347 : hors expédition (ou sans photo), les notes en tête du résumé
  if (carnet && !carnetPose) corps = carnet + corps;   // R278 : hors expédition (ou sans photo), l'encart du carnet en tête du résumé
  if (rare && !rarePosee && !carnet) corps = rare + corps;   // R277 : hors expédition (ou sans photo), l'encart vient en tête du résumé (R278 : l'encart du carnet le contient)
  construireResume({ fin: "fin-session", carnet: "carnet-fin-session",
    etiq: "Rencontre terminée", tete, titre: "", corps, principal: "bouton-rejouer", retour,
    ordinateur: false });
  if (typeof habillerFinRencontre === "function") habillerFinRencontre(s);   // étape R381 : la photo derrière, la carte brune (44_pages_terrain.js)
  if (typeof poserEncadrePourquoi === "function") poserEncadrePourquoi(s);   // étape R288 (6D) : « Pourquoi il est rare », sous le titre
  if (typeof finRencontreTresor === "function") finRencontreTresor(s);       // étape R288 : le trésor du lieu est trouvé (grande fête)
  if ((rare || (typeof RARETE_R288 !== "undefined" && RARETE_R288)) && typeof feterRencontreRare === "function") feterRencontreRare(s);   // étape R277 (37.04) ; R288 (5D)
  if (carnet && typeof lancerRejointCarnet === "function") { ajusterFinRencontre(); lancerRejointCarnet(s); }   // étape R278 (37.01)
  if (typeof brancherNotesFin === "function") brancherNotesFin(s);   // étape R347 : « Voir sa page »
}
// 3) La fin d'un petit jeu ou d'une halte du site remarquable (M16)
function resumeJeuTelephone(d) {
  if (!d || d.expedition || d.reprise) return;
  dernierResumeJeu = d;
  const texte = document.querySelector("#passerelle-fin-defi:not(.cache) .exp-fin-texte");
  const b = texte && texte.querySelector("b");
  const score = document.querySelector("#carnet-fin-defi .score-fin3");
  const reste = texte ? texte.innerHTML.replace(b ? b.outerHTML : "", "").trim() : "";
  const retourBouton = document.getElementById("bouton-territoire-defi");
  // Étape R346 : « Compléter sa page » — le chapitre et les empreintes (38_chapitres.js) passent dans le résumé, pas dans le détail
  const finPage = d.ficheEspece && surPetitEcran() ? document.querySelector("#fin-defi .fin-page") : null;   // (sur ordinateur : il reste en place)
  const htmlPage = finPage ? finPage.outerHTML : "";
  if (finPage) finPage.remove();
  construireResume({ fin: "fin-defi", carnet: "carnet-fin-defi", etiq: document.getElementById("nom-fin-defi").textContent,
    titre: b ? b.textContent.replace(/[.!]+$/, "") : d.ficheEspece ? "Page avancée" : "Partie terminée", score: score ? score.innerHTML : "",   // R363 (57.20) : « Page avancée »
    corps: htmlPage + (reste ? `<div class="rft-phrase">${reste}</div>` : ""), principal: "bouton-rejouer-defi",
    retour: { texte: `← ${retourBouton.textContent}`, action: () => retourBouton.click() } });
}
