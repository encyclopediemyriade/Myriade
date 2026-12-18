// ==================================================================
// 45. LA SORTIE D'APPRENTISSAGE (étape R391, 06/12/2026 ; choix d'Aubin du 06/12, prompt_sortie_salers.md,
//   maquettes « Myriade · Sortie d'apprentissage » et essai jouable « habit B »)
//   R402 (08/12, prompt_retrait_ancien_systeme.md) : les 110 lieux jouent la sortie ; l'ancien système (les deux modes, les
//   Rencontres du parcours, « Me tester », la Révision du lieu, l'ancienne finale) est retiré, avec estSortie / estLieuSortie.
//   Chaque espèce de chaque expédition a un indice clé dans son territoire (Données\indices_cles.xlsx) : test_carnet.py le vérifie.
//
//   LA SORTIE = toute l'expédition, d'un seul tenant :
//     • une espèce nouvelle : une courte rencontre (photo, nom, « À retenir » = l'indice clé, « Sur le terrain »,
//       « Écouter son cri » s'il y en a un, « Étonnant ») ;
//     • une espèce déjà dans le carnet : une question directe (« Déjà dans votre carnet ») ; ratée, la courte rencontre
//       arrive, puis l'espèce revient plus loin ;
//     • entre les rencontres, des questions mêlées, seulement sur les espèces déjà vues dans la sortie (ou au carnet) :
//       la trace, la photo, « Où est… ? » (trois photos entières), la silhouette, le cri, le repère ; jamais deux fois de
//       suite la même forme ; les mauvaises réponses viennent des espèces déjà vues, le sosie (compare_a) d'abord ;
//       environ une question par espèce, plus les retours ;
//     • une erreur : la bonne réponse marquée, la réponse choisie aussi, l'indice court (comparatif si possible), puis
//       « Il reviendra un peu plus loin » : l'espèce revient 3 écrans plus loin, avec une autre photo (ou une autre forme
//       quand elle n'a qu'une photo où l'indice se voit), et revient tant qu'elle est manquée ;
//     • la fin : les vignettes, « N reconnus du premier coup », « N retrouvés après une erreur », les lignes de « Votre
//       histoire », puis « Voir mon carnet » / « Retour au lieu ».
//   Une sortie finie compte comme une expédition finie (empreintes, médaille, carnet, Défis du moment) : les marques de
//   l'ancien test réussi (suivi.defisExp[id], gardées pour les sauvegardes), plus suivi.sorties[id] = { finie, premier, apres, quand, jouees }.
//
//   LA FINALE DU LIEU (5B) : un lien est d'abord montré (deux photos rondes, une ligne), puis demandé plus loin (R392, 1D :
//     4 écrans plus loin, et sous une autre forme : une espèce et un « ? », trois photos au choix) ; les liens
//     sont mêlés à des questions pour reconnaître les espèces du lieu ; même règle d'erreur et de retour. La fin rejoint la
//     planche de la finale (terminerFinale, 17).
//   LE DÉFI DU LIEU (4B), facultatif, sur la page du lieu une fois les 6 sorties faites : 15 questions d'affilée, sans aide
//     (ni rencontre ni retour) ; rien n'est perdu si on ne le fait pas ; le meilleur score est gardé (suivi.defisLieu).
//   Les écrans portent l'« habit B » (bloc .so- de style.css) : vert #2f5d2a, fond #eef1e6 (nuit #141a12), cartes blanches
//     arrondies, un seul bouton plein collé en bas, les photos des questions montrées entières.
// ==================================================================
const SORTIE_RETOUR_APRES = 3;      // une espèce manquée revient 3 écrans plus loin
const FINALE_SORTIE_RECO = 5;       // la finale : questions de reconnaissance mêlées aux liens
const FINALE_LIEN_APRES = 4;        // R392 (1D) : un lien montré est demandé 4 écrans plus loin
const DEFI_LIEU_QUESTIONS = 15;     // le défi du lieu (4B)
// R430 (chantier C, lot 2 ; voir 54) : la finale et le défi mêlent des faits et des photos ; plus de silhouette ni de cri
const FINALE_FAITS = 3;             // la finale : 3 faits + 2 photos (FINALE_SORTIE_RECO = 5 questions sur les espèces)
const DEFI_LIEU_FAITS = 7;          // le défi : 7 faits déjà rencontrés (une révision) + 8 photos
const FORMES_PHOTO_LIEU = new Set(["photo", "laquelle"]);   // « Qui est-ce ? » et « Où est… ? »
const FORMES_SORTIE = ["trace", "photo", "laquelle", "silhouette", "cri", "repere"];
// La lettre de la façon pour les notes de terrain (39)
const FACON_FORME_SORTIE = { photo: "p", laquelle: "t", silhouette: "h", cri: "c", repere: "r", trace: "x" };

// R394 : l'indice d'une espèce dépend du territoire (son sosie change d'un territoire à l'autre) : clé « territoire|espèce ».
//   Sans territoire donné : celui de la partie en cours (sortie, finale, défi, de mémoire), sinon le territoire où l'on est.
function territoireIndice(t) { return t || (sortie && sortie.t) || (typeof territoireActif === "function" ? territoireActif() : "") || ""; }
function indiceDe(e, t) { return (typeof INDICES_CLES !== "undefined" && e && INDICES_CLES[territoireIndice(t) + "|" + e.nom_courant]) || null; }
// Pour la page d'une espèce (06) : l'indice du territoire où l'on est, sinon celui d'un autre territoire
function indiceDeAuBesoin(e) {
  const i = indiceDe(e);
  if (i || typeof INDICES_CLES === "undefined" || !e) return i;
  const k = Object.keys(INDICES_CLES).find(z => z.slice(z.indexOf("|") + 1) === e.nom_courant);
  return k ? INDICES_CLES[k] : null;
}
function especesLieuSortie(t, nom) { return especesDuLieuFinale(t, nom).map(z => typeof z === "string" ? especeParNom(z) : z).filter(Boolean); }
function sortieFinie(x) { return !!(x && suivi && suivi.sorties && suivi.sorties[x.id] && suivi.sorties[x.id].finie); }
function tousSortiesFinies(t, nom) { const l = expeditionsDuChapitre(t, nom); return l.length > 0 && l.every(x => expeditionValidee(x)); }

let sortie = null;                  // la partie en cours (sortie, finale ou défi du lieu)

// ---- Les photos d'une espèce dans les questions : celles où l'indice se voit vraiment (classeur), sinon la principale ----
function photosQuestion(e) { const i = indiceDe(e); return i && i.photos && i.photos.length ? i.photos : (estRenseigne(e.photo) ? [e.photo] : []); }
function silhouetteConnue(e) {
  const f = fichierSilhouette(e);
  if (typeof CREDITS_SILHOUETTES === "undefined") return false;
  if (!silhouetteConnue.l) silhouetteConnue.l = new Set(CREDITS_SILHOUETTES.map(c => "Silhouettes/" + c.fichier));
  return silhouetteConnue.l.has(f);
}
const MOTS_TRACE_COMMUNS = new Set(["nid", "nids", "des", "les", "sous", "dans", "sur", "une", "par", "aux", "son", "ses", "petits", "petites"]);
function motsTrace(t) { return [...motsRepere(t)].filter(w => !MOTS_TRACE_COMMUNS.has(w)); }
function traceComplete(e) { const t = typeof traceDefi === "function" ? traceDefi(e) : ""; return t && !texteDitNom(t, e) ? t : ""; }
// R417 (bloc C, 62.21) : un indice passe-partout (pelotes, guano, mue, exuvie, empreintes, crottes, terriers, plumes…) ne se montre
//   pas : la question « Qui laisse cet indice ? » ne garde que ce qui est propre à l'espèce ; s'il ne reste rien, ou si ce texte
//   vaut pour plus de 4 espèces du jeu, elle ne se pose pas.
const TRACE_PASSE_PARTOUT = /^(guano( crottes)?|(petites )?pelotes de rejection( .*)?|mue( .*)?|exuvies?( .*)?|trace de reptation( .*)?|empreintes?|crottes|feces|laissees|poils|plumes|terriers?|coulees|fumees|gite|fientes|frayere|griffades|marquages|restes de proies)$/;
function tracePropre(e) {
  const l = elementsTrace(traceComplete(e)).filter(z => !TRACE_PASSE_PARTOUT.test(simplifier(z)));
  return l.length ? majuscule(l.join(", ")) : "";
}
function traceSortie(e) {
  const t = tracePropre(e);
  if (!t) return "";
  if (!traceSortie.n) { traceSortie.n = new Map(); for (const o of ESPECES) { const k = tracePropre(o); if (k) traceSortie.n.set(k, (traceSortie.n.get(k) || 0) + 1); } }
  return (traceSortie.n.get(t) || 0) > 4 ? "" : t;
}
// R417 : un cri se demande avec au moins trois pièges qui ont eux aussi un cri dans le jeu ; d'abord de la même famille ou du même milieu
const CRI_PIEGES = 3;
function milieuCri(o) { return lireCase(o, "milieu_principal") || ""; }

// ---- Les mauvaises réponses : le sosie d'abord, puis les espèces vues, puis le carnet ; jamais une réponse à moitié vraie ----
// R420 (63.09, notes 4 et 13 du 12/12 : « Où est la tortue de Floride ? » face à un frelon et une écrevisse) : parmi les mêmes
//   espèces permises qu'avant (vues pendant la partie, puis le carnet), celles qui RESSEMBLENT passent d'abord :
//   4 le sosie (indice clé ou groupe « À ne pas confondre »), 3 la même allure (même groupe d'affichage : « Petits mammifères des
//   jardins »…), 2 le même ordre (rongeurs, rapaces…), 1 la même grande famille (oiseaux, mammifères…), 0 le reste.
//   Aucune espèce nouvelle n'est proposée (pas de nom jamais rencontré : choix d'Aubin à faire).
function ressemblance(e, o) {
  if (!e || !o || e === o) return -1;
  const i = typeof indiceDe === "function" ? indiceDe(e) : null, j = typeof indiceDe === "function" ? indiceDe(o) : null;
  if ((i && i.sosie === o.nom_courant) || (j && j.sosie === e.nom_courant)) return 4;
  if (typeof sosiesDe === "function" && sosiesDe(e).includes(o)) return 4;
  const g = z => String(z.nom_affichage_groupe || "").trim();
  if (g(e) && g(e) !== "NA" && g(e) === g(o)) return 3;
  if (e.ordre && e.ordre !== "NA" && e.ordre === o.ordre) return 2;
  return e.onglet && e.onglet === o.onglet ? 1 : 0;
}
// Trier une liste par ressemblance (la plus proche d'abord), au hasard à égalité ; « avant » départage (les vues avant le carnet)
function parRessemblance(e, l, avant) {
  return melanger(l.slice()).map(o => ({ o, r: ressemblance(e, o), a: avant ? avant(o) : 0 })).sort((x, y) => (y.r - x.r) || (y.a - x.a)).map(z => z.o);
}
function poolSortie(S, e) {
  const noms = [...S.vues, ...S.carnet].filter((n, i, l) => n !== e.nom_courant && l.indexOf(n) === i);
  const l = noms.map(especeParNom).filter(Boolean);
  return parRessemblance(e, l, o => S.vues.includes(o.nom_courant) ? 1 : 0);
}
// Les leurres possibles pour une forme (ok = la règle propre à la forme)
function leurresForme(S, e, forme, extra) {
  const pool = poolSortie(S, e);
  let ok = o => jouableEnJeu(o);
  if (forme === "silhouette") ok = o => jouableEnJeu(o) && silhouetteConnue(o) && fichierSilhouette(o) !== fichierSilhouette(e) && o.onglet === e.onglet && o.ordre && e.ordre && o.ordre !== e.ordre;   // retour du 06/12 : jamais un papillon parmi des oiseaux
  if (forme === "repere") ok = o => jouableEnJeu(o) && reperesDe(o) && repereContredit(extra, o) && !repereCommun(extra, o) && !texteDitNom(extra.texte, o);
  if (forme === "trace") { const m = motsTrace(traceComplete(e) || extra); ok = o => { const t = traceComplete(o); return jouableEnJeu(o) && !!t && o.onglet === e.onglet && o.ordre !== e.ordre && !motsTrace(t).some(w => m.includes(w)); }; }   // un autre ordre : jamais un nid « presque pareil » ; R417 : comparé au texte entier des deux espèces
  if (forme === "cri") ok = o => jouableEnJeu(o) && fichierSon(o) !== "NA" && fichierSon(o) !== fichierSon(e);
  let l = pool.filter(ok);
  if (forme === "cri") {
    // R417 : pas assez d'espèces vues qui ont un cri : celles de l'expédition, puis celles du lieu
    if (l.length < CRI_PIEGES) {
      let lieu = []; try { lieu = S.t && S.nom ? melanger(especesLieuSortie(S.t, S.nom)) : []; } catch (err) { lieu = []; }
      const plus = [...(S.x && S.x.liste ? melanger(S.x.liste.slice()) : []), ...lieu];
      for (const o of plus) if (o && o !== e && ok(o) && !l.includes(o)) l.push(o);
    }
    const proche = o => o.onglet === e.onglet || (!!milieuCri(e) && milieuCri(o) === milieuCri(e));
    l = [...l.filter(proche), ...l.filter(o => !proche(o))];
    return l.length >= CRI_PIEGES ? l : [];
  }
  // R441 (retour 14a du 16/12 : « les mauvaises réponses n'ont rien à voir ») : « Où est… ? » et « Qui est-ce ? », quand aucune
  //   espèce déjà vue n'est de la même famille, sont complétées par les plus ressemblantes de la sortie, puis du lieu.
  //   « Qui est-ce ? » montre des noms : seulement des espèces déjà rencontrées ; « Où est… ? » montre des photos : le nom
  //   d'une espèce pas encore rencontrée n'est pas écrit après la réponse (nomRencontre).
  // R454 (D, notes 6 et 10a du 17/12) : la même règle pour le repère (des noms : seulement des espèces déjà rencontrées), et dans la
  //   finale aussi ; si le lieu n'a aucune autre espèce de la même famille, une espèce de la même famille déjà au carnet ailleurs
  const partieFamille = (S.genre === "sortie" && S.x) || S.genre === "finale";
  if (partieFamille && (forme === "laquelle" || forme === "photo" || forme === "repere")) {
    //   « Même famille » : d'abord le même ordre ou le même groupe (le frelon européen pour le frelon asiatique, pas une libellule),
    //   sinon le même grand groupe (comme R441)
    const fv = forme === "repere" ? "photo" : forme;
    for (const niveau of [2, 1]) {
      if (l.some(o => ressemblance(e, o) >= niveau)) break;
      const plus = famillePlusProche(S, e, fv, forme === "repere", niveau).filter(o => ok(o) && !l.includes(o));
      if (plus.length) { l = [...plus.slice(0, 2), ...l]; break; }
    }
  }
  if (S.genre === "sortie" && S.x && (forme === "laquelle" || forme === "photo")) {
    if (l.length < 2 && forme === "laquelle") l = l.concat(parRessemblance(e, [...S.x.liste, ...lieuDeLaPartie(S)].filter((o, i, t) => o && o !== e && t.indexOf(o) === i && ok(o) && !l.includes(o) && photosQuestion(o).length))).slice(0, 2);
    if (S.sf && forme === "photo") return l;   // jamais le nom d'une espèce pas encore rencontrée : la sortie pose alors une autre forme
  }
  // Trop peu d'espèces vues (début de sortie) : une espèce de l'expédition complète, pour avoir au moins deux leurres (nom seul)
  if (l.length < 2 && S.x && forme !== "repere" && forme !== "trace" && forme !== "silhouette")
    l = l.concat(parRessemblance(e, S.x.liste.filter(o => o !== e && ok(o) && !l.includes(o)))).slice(0, 2);   // R420 : la plus ressemblante d'abord
  return l;
}
// R441 : les espèces du lieu de la partie ; celles de la même famille qu'une espèce, la plus ressemblante d'abord (la sortie, puis le lieu)
function lieuDeLaPartie(S) { try { return S.t && S.nom ? especesLieuSortie(S.t, S.nom) : []; } catch (err) { return []; } }
//   R454 : S.x absent (la finale) : le lieu seul ; rien de la même famille ici ni dans le lieu : celles déjà au carnet ailleurs
//   (sansPhoto : le repère, qui montre des noms, n'a pas besoin de photo)
function famillePlusProche(S, e, forme, sansPhoto, niveau) {
  const bon = o => o && o !== e && o.onglet === e.onglet && (!niveau || ressemblance(e, o) >= niveau) && jouableEnJeu(o) && (sansPhoto || photosQuestion(o).length) && (forme !== "photo" || estIdentifiee(o) || S.vues.includes(o.nom_courant));
  const ici = S.x && S.x.liste ? S.x.liste.filter(bon) : [], lieu = lieuDeLaPartie(S).filter(o => bon(o) && !ici.includes(o));
  if (ici.length || lieu.length) return [...parRessemblance(e, ici), ...parRessemblance(e, lieu)];
  return parRessemblance(e, ESPECES.filter(o => o && o.onglet === e.onglet && estIdentifiee(o) && bon(o)));   // R454 (le frelon asiatique à Brioude)
}
function dejaRencontree(S, o) { return estIdentifiee(o) || S.vues.includes(o.nom_courant) || !S.x; }
// Les formes possibles pour une espèce, avec ce qu'il faut pour les poser
function formesPossibles(S, e, retour) {
  const r = [];
  const ph = photosQuestion(e);
  // R441 : « Qui est-ce ? » attend une mauvaise réponse de la même famille déjà rencontrée, si le lieu a cette famille (sinon « Où est… ? »)
  const seul = ph.length && S.sf && S.genre === "sortie" && S.x && !leurresForme(S, e, "photo").some(o => o.onglet === e.onglet) && famillePlusProche(S, e, "laquelle").length;
  if (ph.length && !seul) r.push({ forme: "photo" });
  if (ph.length && leurresForme(S, e, "laquelle").length) r.push({ forme: "laquelle" });
  if (silhouetteConnue(e) && leurresForme(S, e, "silhouette").length) r.push({ forme: "silhouette" });
  if (fichierSon(e) !== "NA" && typeof sonActif !== "undefined" && sonActif && leurresForme(S, e, "cri").length) r.push({ forme: "cri" });
  const rp = (typeof reperesInterrogeables === "function" ? reperesInterrogeables(e) : []).find(x => leurresForme(S, e, "repere", x).length);
  if (rp) r.push({ forme: "repere", repere: rp });
  const tr = traceSortie(e);
  if (tr && leurresForme(S, e, "trace", tr).length) r.push({ forme: "trace", trace: tr });
  // Un retour : une autre photo ; l'espèce n'en a qu'une où l'indice se voit → une autre forme (si possible)
  if (retour && ph.length < 2) { const sans = r.filter(f => f.forme !== "photo" && f.forme !== "laquelle"); if (sans.length) return sans; }
  return r;
}
// Composer une question sur une espèce (direct : « Déjà dans votre carnet », forme photo de préférence)
function composerQuestion(S, e, o = {}) {
  let formes = formesPossibles(S, e, o.retour);
  if (o.seules) formes = formes.filter(f => o.seules.has(f.forme));   // R430 : seulement ces formes (la finale, le défi : les photos)
  if (o.formes) { const l = formes.filter(f => o.formes.has(f.forme)); if (l.length) formes = l; }   // R413 : les retrouvailles, sous une forme déjà vue
  let autres = formes.filter(f => f.forme !== S.derniereForme);
  // Un retour sans autre photo ni autre forme que la dernière posée (les papillons) : la même photo plutôt que deux fois la même forme
  if (!autres.length && o.retour) autres = formesPossibles(S, e, false).filter(f => f.forme !== S.derniereForme && (!o.seules || o.seules.has(f.forme)));
  if (autres.length) formes = autres;
  let f;
  if (o.direct) f = formes.find(z => z.forme === "photo") || formes[0];
  else {
    const usage = z => S.usage[z.forme] || 0;
    const min = Math.min(...formes.map(usage));
    f = auHasard(formes.filter(z => usage(z) === min));
  }
  if (!f) f = { forme: "photo" };
  const essai = S.essais[e.nom_courant] || 0;
  const ph = photosQuestion(e);
  const q = { type: "question", e, forme: f.forme, direct: !!o.direct, retour: !!o.retour, defi: !!o.defi,
    photo: ph.length ? ph[essai % ph.length] : photoEsp(e), repere: f.repere || null, trace: f.trace || "" };
  let leurres = leurresForme(S, e, f.forme, f.forme === "repere" ? f.repere : f.forme === "trace" ? f.trace : undefined);
  const max = f.forme === "laquelle" ? 2 : 3;
  if (essai >= 3) leurres = leurres.slice(0, 1);   // manquée trois fois : deux réponses seulement
  q.options = melanger([e, ...leurres.slice(0, max)]);
  q.photos = f.forme === "laquelle" ? q.options.map(z => z === e ? q.photo : photosQuestion(z)[0] || photoEsp(z)) : null;
  S.essais[e.nom_courant] = essai + 1;
  return q;
}

// ==================================================================
// LA SORTIE
// ==================================================================
function lancerSortie(x) {
  if (!x || !x.liste || !x.liste.length) return;
  if (typeof estOuverte === "function" && !estOuverte(x) && !(typeof toutDebloque === "function" && toutDebloque())) { afficherBulle("Cette sortie s'ouvrira en avançant sur le chemin"); return; }
  if (typeof noterDepartExp === "function") noterDepartExp(x);
  suivi.derniereExpedition = suivi.derniereExpedition || {};
  suivi.derniereExpedition[x.territoire] = x.id;
  const gainAvantDepart = gainExp(x);   // R427 : avant de noter la sortie « lancée » (une espèce sans photo déjà au carnet compte dès le départ : son empreinte était ajoutée sans être annoncée)
  suivi.expLancees = suivi.expLancees || {};
  suivi.expLancees[x.id] = true;
  if (x.chapitre) { suivi.chapitreCourant = suivi.chapitreCourant || {}; suivi.chapitreCourant[x.territoire] = x.chapitre; }
  sauvegarder();
  const ec424 = typeof cheminLu === "function" ? cheminLu().enCours : null, reprise = !!(ec424 && ec424.genre === "sortie" && ec424.id === x.id);   // R424 : une sortie quittée puis reprise ne compte pas deux fois
  if (typeof noterDepartChemin === "function") noterDepartChemin("sortie", { id: x.id, t: x.territoire });   // R410 : une partie commencée (49)
  const carnet = especesLieuSortie(x.territoire, x.chapitre).filter(e => e && estIdentifiee(e)).map(e => e.nom_courant);
  sortie = nouvellePartie("sortie", { x, t: x.territoire, nom: x.chapitre, titre: x.titre, carnet, reprise,
    // R397 (bilan Paris, n° 1) : la première sortie suit l'ordre de l'expédition ; rejouée, l'ordre des rencontres est mêlé
    aPresenter: sortieFinie(x) ? melanger(x.liste.slice()) : x.liste.slice(), connues: new Set(x.liste.filter(estIdentifiee).map(e => e.nom_courant)),
    avantGain: gainAvantDepart, avantEtapes: empreintesExp(x),
    dejaFinie: sortieFinie(x) || expeditionValidee(x), avantProg: etatLieuProg(x.territoire, x.chapitre) });   // R409
  sortie.viePour = typeof choisirVieSortie === "function" ? choisirVieSortie(sortie) : null;   // R424 (2B) : les espèces qui auront une question sur leur vie (53)
  if (typeof estSortieFaits === "function" && estSortieFaits(x)) preparerSortieFaits(sortie);   // R425 : dans ce lieu, la sortie « faits étonnants » (54)
  montrer("sortie");
  sortieSuivante();
}
function nouvellePartie(genre, o) {
  // R424 : le jour et l'heure de jeu (12 : noterPartie ; « Fidèle », « Quatre saisons », « Lève-tôt », « Oiseau de nuit », le
  //   Profil) pour toutes les parties d'aujourd'hui : sortie, finale, défi du lieu, De mémoire, halte, rencontre, retrouvailles.
  //   Jamais en essai, ni pour une sortie reprise.
  if (!(o && (o.essai || o.reprise)) && typeof noterPartie === "function" && typeof suivi !== "undefined" && suivi) noterPartie();
  return Object.assign({ genre, vues: [], carnet: [], poses: new Set(), retours: [], derniereForme: "", dernierType: "", dernierVu: "",
    usage: {}, essais: {}, n: 0, etape: null, faites: [], premier: new Set(), apres: new Map(), rates: new Map(), facon: new Map(),
    choisi: null, fin: false, _journal: typeof debutJournalCarnet === "function" ? debutJournalCarnet() : null,   // R422 : ce qui entre au carnet pendant la partie (53)
    depuisAccueil: typeof prendreDepuisAccueil === "function" && prendreDepuisAccueil() }, o);   // R421 (2B) : lancée depuis un Défi du moment de l'Accueil (49)
}
// L'écran suivant de la sortie (voir le principe en tête du fichier)
// R397 : une espèce qui n'a qu'une forme possible (la Musaraigne couronnée, sans photo : la silhouette seule) ne vient pas
//   juste après une question de cette forme : elle attend un écran, ou une espèce déjà vue est redemandée sous une autre forme.
function peutVarier(S, e, retour) {
  if (!S.derniereForme) return true;
  return formesPossibles(S, e, retour).some(f => f.forme !== S.derniereForme) || (retour && formesPossibles(S, e, false).some(f => f.forme !== S.derniereForme));
}
// Il ne reste qu'une espèce à une seule forme, la même que la dernière question : une espèce déjà vue, sous une autre forme
function relanceSortie(S, attend) {
  const l = S.vues.map(especeParNom).filter(e => e && !attend.includes(e) && peutVarier(S, e, false));
  return l.length ? composerQuestion(S, auHasard(l)) : null;
}
function prochaineSortie(S) {
  const due = S.retours.findIndex(r => r.du <= S.n && peutVarier(S, r.e, true));
  if (due >= 0) { const r = S.retours.splice(due, 1)[0]; return composerQuestion(S, r.e, { retour: true }); }
  if (S.inserer && S.inserer.length) return S.inserer.shift();
  const aPoser = S.vues.filter(n => !S.poses.has(n)).map(especeParNom);
  const aPoserVarie = aPoser.filter(e => peutVarier(S, e, false));
  if (S.dernierType === "rencontre" && S.vues.length >= 2 && aPoser.length) {
    const l = aPoserVarie.filter(e => e.nom_courant !== S.dernierVu);
    if (l.length) return composerQuestion(S, l[0]);
  }
  if (S.aPresenter.length) {
    // R397 : une espèce déjà au carnet (question directe) qui ne peut pas changer de forme passe après la suivante
    let k = 0;
    const bloque = o => S.connues.has(o.nom_courant) && !peutVarier(S, o, false);
    if (bloque(S.aPresenter[0])) {
      const j = S.aPresenter.findIndex(o => !bloque(o));
      if (j > 0) k = j;
      else if (aPoserVarie.length) return composerQuestion(S, aPoserVarie[0]);
      else { const r = relanceSortie(S, [...aPoser, ...S.aPresenter]); if (r) return r; }
    }
    const e = S.aPresenter.splice(k, 1)[0];
    if (S.connues.has(e.nom_courant)) { S.vues.push(e.nom_courant);
      const v = typeof vieSortie === "function" ? vieSortie(S, e) : null;   // R422 (6A) : une question sur sa vie à la place de la reconnaissance (53)
      if (v) { S.poses.add(e.nom_courant); return v; }
      return composerQuestion(S, e, { direct: true }); }
    return { type: "rencontre", e };
  }
  if (aPoserVarie.length) return composerQuestion(S, aPoserVarie[0]);
  const ret = S.retours.findIndex(r => peutVarier(S, r.e, true));
  if (ret >= 0) { const r = S.retours.splice(ret, 1)[0]; return composerQuestion(S, r.e, { retour: true }); }
  if (aPoser.length || S.retours.length) { const r = relanceSortie(S, [...aPoser, ...S.retours.map(z => z.e)]); if (r) return r; }
  if (aPoser.length) return composerQuestion(S, aPoser[0]);
  if (S.retours.length) { const r = S.retours.shift(); return composerQuestion(S, r.e, { retour: true }); }
  return null;
}
function sortieSuivante() {
  const S = sortie;
  if (!S) return;
  arreterCri();
  const s = S.genre === "finale" ? prochaineFinaleSortie(S) : S.genre === "defi" ? prochaineDefiLieu(S) : S.genre === "memoire" ? prochaineMemoire(S) : S.genre === "retour" ? prochaineRetour(S) : S.genre === "site" ? prochaineSiteSortie(S) : S.genre === "rencontre" ? prochaineRencontreCourte(S) : S.genre === "rdv" ? prochaineRdv(S) : S.sf ? prochaineSortieFaits(S) : prochaineSortie(S);   // R413 : « retour » (50) ; R415 : « site », « rencontre » (51)
  if (!s) { terminerPartieSortie(); return; }
  S.etape = s; S.choisi = null; S.n++;
  if (s.type === "rencontre") {
    const e = s.e;
    if (!S.vues.includes(e.nom_courant)) S.vues.push(e.nom_courant);
    S.dernierVu = e.nom_courant;
    if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); s.nouvellePage = true; if (typeof noterNouvellePage === "function") noterNouvellePage(e); }   // elle entre au carnet dès sa rencontre (R422 : « Nouvelle page dans votre carnet », 53)
    if (typeof noterTerrain === "function") { if (S.genre === "sortie") noterTerrain(e, S.x.id, "A", { nouvelle: !S.connues.has(e.nom_courant) }); else if (S.noteLieu) noterTerrain(e, S.noteLieu, S.noteSorte, { nouvelle: !S.connues.has(e.nom_courant) }); }   // R415 : la rencontre courte (51)
    s.etonnant = typeof insoliteEtonnant === "function" ? insoliteEtonnant(e) : null;
    if (s.etonnant && typeof noterEtonnantVu === "function") noterEtonnantVu(s.etonnant.id);
    sauvegarder();
  }
  if (s.type === "fait" || s.type === "fiche") entrerSortieFaits(S, s);   // R425 (54)
  if (s.type === "savoir" && S.sf && typeof entrerVieSortie === "function") entrerVieSortie(S, s);   // R436 (59)
  if (s.type === "question") { S.usage[s.forme] = (S.usage[s.forme] || 0) + 1; S.derniereForme = s.forme; if (!s.retour) S.poses.add(s.e.nom_courant); }
  if (s.type === "qlien" && !s.retour) s.choix = choixLien(s.l, s.m);
  S.dernierType = s.type === "question" || s.type === "qlien" ? "question" : s.type;
  S.faites.push(s);
  dessinerSortie();
  window.scrollTo(0, 0);
}
// Une réponse
function repondreSortie(i) {
  const S = sortie, s = S && S.etape;
  if (!s || S.choisi !== null) return;
  S.choisi = i;
  if (s.type === "qlien") { repondreLienSortie(S, s, i); return; }
  if (s.type === "memoire") { repondreMemoire(S, s, i); return; }   // R393
  if (s.type === "qsite") { repondreQSite(S, s, i); return; }   // R415 : une question propre au site (51)
  if (s.type === "rdv") { repondreRdv(S, s, i); return; }   // R429 : « Vos animaux du jour » (55)
  if (s.savoir) { repondreSavoir(S, s, i); return; }   // R422 : une question sur la vie d'une espèce (53)
  if (s.type === "fait") { repondreFait(S, s, i); return; }   // R425 : une question de la sortie « faits étonnants » (54)
  const choisie = s.options[i], juste = choisie === s.e, nom = s.e.nom_courant;
  s.choisie = choisie; s.juste = juste;
  if (typeof noterReponseProg === "function") noterReponseProg(S, s, juste);   // R409 : ce que les badges comptent (cris, traces, ténacité)
  if (S.sf && typeof noterRecoFaits === "function") noterRecoFaits(S, s, juste);   // R425 : le point d'une question pour reconnaître (54)
  if (S.genre === "defi") { S.bons = (S.bons || 0) + (juste ? 1 : 0); }
  else if (juste) {
    if (!S.rates.has(nom) && !S.apres.has(nom) && !S.premier.has(nom)) { S.premier.add(nom); S.facon.set(nom, s.forme); }
    else if (S.rates.has(nom)) { S.apres.set(nom, S.rates.get(nom)); S.rates.delete(nom); S.facon.set(nom, s.forme); }
  } else {
    if (!S.rates.has(nom)) S.rates.set(nom, choisie.nom_courant);
    S.premier.delete(nom);
    if (S.genre !== "rencontre" && !S.sf) S.retours.push({ e: s.e, du: S.n + SORTIE_RETOUR_APRES });   // R415 : « La rencontrer » montre la réponse, sans la reposer
    // Une espèce du carnet manquée d'emblée : la courte rencontre arrive tout de suite
    if (s.direct && S.genre === "sortie" && !S.sf) { S.inserer = S.inserer || []; S.inserer.push({ type: "rencontre", e: s.e, apresErreur: true }); }
  }
  if (S.genre === "sortie" && typeof noterTerrain === "function")
    noterTerrain(s.e, S.x.id, "A", { facon: FACON_FORME_SORTIE[s.forme], juste, cri: s.forme === "cri", nouvelle: !S.connues.has(nom) });
  if ((S.genre === "site" || S.genre === "rencontre") && S.noteLieu && typeof noterTerrain === "function")   // R415 (51)
    noterTerrain(s.e, S.noteLieu, S.noteSorte, { facon: FACON_FORME_SORTIE[s.forme], juste, cri: s.forme === "cri", nouvelle: false });
  if (S.genre === "finale" && !S.essai && typeof noterTerrain === "function")
    noterTerrain(s.e, cleLieuNote(S.t, S.nom), "F", { facon: FACON_FORME_SORTIE[s.forme], juste, nouvelle: false });
  if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
  dessinerSortie();
}
function quitterSortie() {
  const S = sortie;
  arreterCri();
  sortie = null;
  // R427 : après une sortie « faits étonnants » finie, la « Nouvelle famille » vient tout de suite (elle appartient à cette
  //   sortie) ; avec 0,9 s d'attente, un joueur rapide était déjà dans la sortie suivante
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, S && S.sf && S.fin ? 0 : 900);
  if (!S) { montrer("accueil"); return; }
  if (S.depuisAccueil) { montrer("maison"); window.scrollTo(0, 0); return; }   // R421 (2B) : lancée depuis un Défi du moment : retour à l'Accueil
  if (S.genre === "retour" || S.genre === "rdv") { montrer("maison"); window.scrollTo(0, 0); return; }   // R413 ; R429 : « Vos animaux du jour » (55)
  if (typeof quitterTerrainHabit === "function" && quitterTerrainHabit(S)) return;   // R415 : le site, « La rencontrer » (51)
  if (S.essai && !chapitreOuvert(S.t, chapitreParNom(S.t, S.nom))) { montrer("accueil"); return; }
  ouvrirLieu(S.t, S.nom);
}

// ---- Le dessin (habit B) ----
function teteSortie(S) {
  const sous = `${echapper(S.nom)} · ${echapper(S.t)}`;
  let titre = S.genre === "finale" ? "La finale du lieu" : S.genre === "defi" ? "Défi du lieu" : echapper(S.titre);
  let points = "", sousM = "";
  if ((S.genre === "site" || S.genre === "rencontre") && typeof teteTerrainHabit === "function") {   // R415 (51)
    const h = teteTerrainHabit(S); titre = h.titre; sousM = h.sous; points = h.points;
  } else if (S.genre === "memoire") {   // R393 : « de mémoire · photo 3 sur 7 »
    const k = S.total - S.aPoser.length;
    sousM = S.fin ? "de mémoire · terminé" : S.etape && S.etape.retour ? "de mémoire · elle revient" : `de mémoire · photo ${k} sur ${S.total}`;
    points = S.fin ? "" : `<div class="so-jauge"><b style="width:${Math.round(100 * (k - (S.etape && S.etape.retour ? 0 : 1)) / Math.max(1, S.total))}%"></b></div>`;
  } else if (S.genre === "sortie" && S.sf) {   // R425 : la jauge des dix questions (54)
    points = jaugeSortieFaits(S);
  } else if (S.genre === "sortie") {
    const ici = !S.fin && S.etape && S.etape.e ? S.etape.e.nom_courant : "";
    points = `<div class="so-points" aria-hidden="true">${S.x.liste.map(e => { const n = e.nom_courant;
      const c = n === ici ? "ici" : S.premier.has(n) || S.apres.has(n) ? "fait" : S.vues.includes(n) ? "vu" : "";
      return `<i class="${c}"></i>`; }).join("")}</div>`;
  } else if (S.genre === "rdv") {   // R429 (55)
    const h = teteRdv(S); sousM = h.sous; points = h.points;
  } else if (S.genre === "retour") {   // R413
    sousM = `${S.total === 3 ? "trois" : "deux"} espèces de votre carnet`;
    points = S.fin ? "" : `<div class="so-jauge"><b style="width:${Math.round(100 * (S.n - (S.choisi === null ? 1 : 0)) / S.total)}%"></b></div>`;
  } else if (S.genre === "defi") {
    points = `<div class="so-jauge"><b style="width:${Math.round(100 * (S.n - (S.choisi === null ? 1 : 0)) / DEFI_LIEU_QUESTIONS)}%"></b></div>`;
  } else {
    points = `<div class="so-jauge"><b style="width:${Math.round(100 * S.faitsFinale() / Math.max(1, S.totalFinale))}%"></b></div>`;
  }
  // R406 (2A, choix d'Aubin du 09/12) : dehors, une petite photo ronde du lieu à gauche du nom (rien si le lieu n'a pas de photo)
  const lieu = S.t && S.nom && typeof chapitreParNom === "function" ? chapitreParNom(S.t, S.nom) : null;
  const phLieu = lieu && estRenseigne(lieu.photo) ? `<span class="so-lieu-ph" aria-hidden="true">${imgMini(lieu.photo, "")}</span>` : "";
  return `<header class="so-tete"><button type="button" class="so-quitter" id="so-quitter" aria-label="Quitter et revenir ${S.genre === "retour" || S.genre === "rdv" || (S.genre === "rencontre" && !S.tresor) ? "à l'accueil" : S.genre === "site" ? "au site" : "au lieu"}">←</button>
    ${phLieu}<div class="so-titres"><b>${titre}</b><small>${sousM || sous}${S.essai ? " · essai" : ""}${S.genre === "defi" ? ` · ${Math.min(S.n, DEFI_LIEU_QUESTIONS)} / ${DEFI_LIEU_QUESTIONS}` : ""}</small></div></header>${points}`;
}
function imgEntiere(src, alt) { return `<img src="${srcEcran(src)}" alt="${echapper(alt || "")}" onload="formatPhotoSortie(this)" onerror="this.onerror=null;this.src='${src}'">`; }
// R420 (63.14) : dans « Où est… ? », le cadre est en 8:5 et la photo le remplit (calée sur la tête, 18_cadrage) quand elle est
//   presque de cette forme (3:2 à 7:4 : 9 % coupés au plus) ; une photo d'une autre forme (4:3, verticale…) reste entière, sur le fond
//   de la carte, pour ne jamais couper l'animal.
const FORMAT_PHOTO_PLEIN = [1.45, 1.75];
function formatPhotoSortie(img) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  const r = img.naturalWidth / img.naturalHeight;
  img.classList.toggle("entiere", r < FORMAT_PHOTO_PLEIN[0] || r > FORMAT_PHOTO_PLEIN[1]);
}
function htmlRencontreSortie(S, s) {
  const e = s.e, i = indiceDe(e) || (typeof indiceRencontre === "function" ? indiceRencontre(e) : { cle: "", terrain: "" }), ph = photosQuestion(e)[0] || photoEsp(e);   // R415 : sans indice clé ici, celui d'un autre territoire, sinon la fiche (51)
  const son = fichierSon(e) !== "NA";
  const et = s.etonnant && s.etonnant.fait ? s.etonnant.fait : "";
  const sosie = i.sosie && S.vues.includes(i.sosie) ? especeParNom(i.sosie) : null;
  return `<div class="so-carte">
      <div class="so-photo so-photo-ajustee">${imgEntiere(ph, e.nom_courant)}</div>
      <div class="so-corps">
        <small class="so-etiq">${s.apresErreur ? "Revoyons-la" : S.connues.has(e.nom_courant) ? "Déjà dans votre carnet" : "Nouvelle rencontre"}</small>
        <h1 class="so-nom">${echapper(e.nom_courant)}</h1>
        <p class="so-latin">${echapper(e.nom_scientifique || "")}</p>${s.nouvellePage && typeof lignePageNouvelle === "function" ? lignePageNouvelle(e) : ""}
        ${i.cle ? `<div class="so-cle"><small>À retenir</small><p>${echapper(i.cle)}</p>${sosie ? `<span class="so-cle-sosie">À ne pas confondre avec ${echapper(leNom(sosie))}</span>` : ""}</div>` : ""}
        <ul class="so-lignes">
          ${i.terrain ? `<li><span class="so-ico" aria-hidden="true">${ICONE_SO.terrain}</span><span><b>Sur le terrain</b>${echapper(i.terrain)}</span></li>` : ""}
          ${son ? `<li class="so-ligne-ecoute">${boutonEcoute(fichierSon(e), { id: "so-ecouter", texte: "Écouter son cri" })}</li>` : ""}
          ${et ? `<li><span class="so-ico" aria-hidden="true">${ICONE_SO.etonnant}</span><span><b>Étonnant</b>${echapper(et)}</span></li>` : ""}
        </ul>
      </div></div>`;
}
const ICONE_SO = {
  terrain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>`,
  son: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4 4 0 010 6M19 6.5a7.5 7.5 0 010 11"/></svg>`,
  etonnant: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>`
};
function questionTexte(s) {
  if (s.deja) return "Le reconnaissez-vous ici ?";   // R436 (59) : déjà rencontré dans un autre territoire
  return s.forme === "laquelle" ? `Où est ${leNom(s.e)} ?` : s.forme === "silhouette" ? "À qui est cette silhouette ?"
    : s.forme === "cri" ? "Qui fait ce cri ?" : s.forme === "repere" ? "À qui est ce repère ?" : s.forme === "trace" ? "Qui laisse cet indice ?" : "Qui est-ce ?";
}
function htmlQuestionSortie(S, s) {
  const rep = S.choisi !== null;
  const etat = o => !rep ? "" : o === s.e ? " ok" : o === s.choisie ? " non" : " eteint";
  let haut = "";
  if (s.forme === "photo") haut = `<div class="so-photo">${imgEntiere(s.photo, "")}</div>`;
  else if (s.forme === "silhouette") haut = `<div class="so-photo so-silh"><img src="${fichierSilhouette(s.e)}" alt=""></div>`;
  else if (s.forme === "cri") haut = `<div class="so-photo so-son">${boutonEcoute(fichierSon(s.e), { id: "so-ecouter", taille: "grand", texte: "Écouter le cri" })}</div>`;   // R420 (63.13)
  else if (s.forme === "repere") haut = `<div class="so-texte-q"><small>${echapper(nomPartieRepere(s.repere.partie))}</small><p>« ${echapper(s.repere.texte)} »</p></div>`;
  else if (s.forme === "trace") haut = `<div class="so-texte-q"><small>Indice de présence</small><p>« ${echapper(s.trace)} »</p></div>`;
  const etiq = s.sf ? "Reconnaître" : s.direct ? "Déjà dans votre carnet" : s.retour ? `${IlElle(s.e)} revient` : S.genre === "defi" ? `Question ${Math.min(S.n, DEFI_LIEU_QUESTIONS)}` : S.genre === "retour" ? `Question ${S.n} sur ${S.total}` : "Question";
  const choix = s.forme === "laquelle"
    ? `${rep ? "" : `<p class="so-aide so-aide-haut">Touchez votre réponse</p>`}<div class="so-popts${s.options.length === 3 ? " trois" : ""}">${s.options.map((o, k) => `<button type="button" class="so-popt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""} aria-label="Photo ${k + 1}">${imgEntiere(s.photos[k], "")}${rep ? `<small>${dejaRencontree(S, o) ? echapper(o.nom_courant) : "Pas encore rencontré"}</small>` : ""}</button>`).join("")}</div>`
    : `<div class="so-opts">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.nom_courant)}</button>`).join("")}</div>`;
  let retour = "";
  if (rep) {
    let i = indiceDe(s.e), j = indiceDe(s.choisie);
    // R420 (63.13) : après une question au cri, l'explication parle du cri (la description de la fiche), pas de l'allure
    if (s.forme === "cri") { const ci = criCourt(s.e), cj = criCourt(s.choisie); if (ci) i = { court: ci }; if (cj) j = { court: cj }; else if (ci) j = null; }
    const vignette = s.forme === "photo" || s.forme === "laquelle" ? "" : `<span class="so-fb-mini">${imgMini(photosQuestion(s.e)[0] || photoEsp(s.e), s.e.nom_courant)}</span>`;
    const deux = s.deja ? ligneDeuxTerritoires(S, s) : "";   // R436 (59) : il vit ici comme là-bas
    retour = s.juste
      ? `<div class="so-fb ok">${vignette}<p><b>C'est bien ${echapper(leNom(s.e))}</b>${i && S.genre !== "defi" ? ` : ${echapper(finCourt(i.court))}` : "."}${deux}</p></div>`
      : `<div class="so-fb non">${vignette}<p><b>C'était ${echapper(leNom(s.e))}</b>${i ? ` : ${echapper(finCourt(i.court))}` : "."}${s.choisie && !dejaRencontree(S, s.choisie) ? `<span class="so-fb-autre">L'animal que vous avez montré n'est pas encore dans votre carnet.</span>` : j && j !== i ? `<span class="so-fb-autre">${echapper(LeNom(s.choisie))} : ${echapper(finCourt(minusculeTexte(j.court)))}</span>` : ""}${deux}</p>
          ${S.genre === "defi" || S.genre === "retour" || S.genre === "rencontre" || S.sf ? "" : `<small class="so-revient">${IlElle(s.e)} reviendra un peu plus loin.</small>`}</div>`;
  }
  return `<div class="so-carte so-q">${haut}<div class="so-corps"><small class="so-etiq">${etiq}</small>${s.deja ? ligneDejaRencontre(s) : ""}<h1 class="so-question">${questionTexte(s)}</h1>${choix}${retour}</div></div>`;
}
function finCourt(t) { return String(t || "").trim().replace(/([^.!?])$/, "$1."); }
// R420 : « son cri, « Tic » métallique répété » (la description du cri sur la fiche, sinon celle du chant) ; "" sans description
function criCourt(e) {
  if (!e) return "";
  const net = v => { const t = String(v || "").trim(); return t && t !== "NA" && t !== "null" ? t : ""; };
  const cri = net(e.cri_son), chant = cri ? "" : net(e.type_chant), d = cri || chant;
  return d ? `${cri ? "son cri" : "son chant"}, ${d.charAt(0) === "«" ? d : minusculeTexte(d)}` : "";
}
function minusculeTexte(t) { const s = String(t || ""); return s.charAt(0).toLowerCase() + s.slice(1); }
// Étape R411 (test complet) : le nom d'une partie du corps, pour l'étiquette d'un repère (avant : « Tete », « Oeil », « NA »)
const NOMS_PARTIE_REPERE = { dos: "Le dos", tete: "La tête", ailes: "Les ailes", ventre: "Le ventre", queue: "La queue", pattes: "Les pattes", bec: "Le bec",
  ailes_avant: "Les ailes avant", ailes_arriere: "Les ailes arrière", abdomen: "L'abdomen", oeil: "L'œil", poitrine: "La poitrine", corps: "Le corps", coquille: "La coquille",
  calotte: "Le dessus de la tête", gorge: "La gorge", oreilles: "Les oreilles", carapace: "La carapace", bouche: "La bouche", cou: "Le cou", thorax: "Le thorax",
  nageoire_dos: "La nageoire du dos", museau: "Le museau", cephalothorax: "L'avant du corps", nageoire_queue: "La nageoire de la queue", antennes: "Les antennes",
  nageoires_dessous: "Les nageoires du dessous", pinces: "Les pinces", cornes: "Les cornes", ouverture: "L'ouverture de la coquille", nageoire_cote: "La nageoire du côté",
  crete: "La crête", sac: "Le sac", manteau: "Le manteau", charniere: "La charnière", tentacules: "Les tentacules", pied: "Le pied" };
function nomPartieRepere(partie) {
  const k = String(partie || "").trim();
  if (!k || k === "NA") return "Un repère";
  return NOMS_PARTIE_REPERE[k] || majuscule(k.replace(/_/g, " "));
}
// Étape R411 : deux touchers à moins de 0,35 s sur « Continuer » (ou sur le bouton de la suite) ne comptent que pour un.
//   Avant, le deuxième sautait la rencontre suivante, ou quittait la partie à peine lancée.
let dernierToucherSuite = 0;
function toucherTropRapproche(ev) {
  if (ev && ev.isTrusted === false) return false;   // un clic déclenché par le programme (tests) n'est pas un doigt
  const t = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
  if (t - dernierToucherSuite < 350) return true;
  dernierToucherSuite = t; return false;
}
// R417 (bloc C, 62.12, choix 6A) : après une réponse, l'écran descend jusqu'à l'explication (ou la case gagnée), sans la laisser
//   sous le bouton « Continuer » collé en bas ; rien si tout se voit déjà ; le haut de l'explication reste à l'écran ; sans
//   glissement quand les animations sont réduites
function voirExplication(zone) {
  if (!zone || typeof window === "undefined") return;
  const l = [...zone.querySelectorAll(".so-main .so-fb, .so-main .eq-case")];
  if (!l.length) return;
  const pied = zone.querySelector(".so-pied");
  requestAnimationFrame(() => {
    const h = window.innerHeight || document.documentElement.clientHeight;
    const haut = Math.min(...l.map(el => el.getBoundingClientRect().top)), bas = Math.max(...l.map(el => el.getBoundingClientRect().bottom));
    const p = pied ? pied.getBoundingClientRect() : null;
    const limite = (p && p.top < h && p.bottom >= h - 2 ? p.top : h) - 10;   // le bouton collé en bas cache ce qui est dessous
    if (bas <= limite) return;
    const d = Math.min(bas - limite, Math.max(0, haut - 64));
    if (d <= 2) return;
    const doux = !(typeof animationsReduites === "function" && animationsReduites());
    window.scrollBy({ top: d, behavior: doux ? "smooth" : "auto" });
  });
}
// R417 (bloc C) : au clavier, le premier choix d'une question prend le focus (avant : 10 tabulations) ; rien sur un écran tactile
function premierChoixAuClavier(zone) {
  if (!zone || ("ontouchstart" in window)) return;
  const b = zone.querySelector(".so-main [data-i]:not([disabled]), .so-main [data-qsj]:not([disabled])");
  if (b) b.focus({ preventScroll: true });
}
// R441 (retours 5, 7, 17b du 16/12) : une photo [data-ajuste] prend la place qui reste, pour que tout l'écran se voie au-dessus du
//   bouton du bas, sans défiler (la fiche courte, « L'intrus ») ; jamais plus basse que son minimum, jamais plus haute que son maximum.
function ajusterPhotoEcran(zone) {
  const boite = zone && zone.querySelector("[data-ajuste]"), img = boite && boite.querySelector("img"), so = zone && zone.querySelector(".so");
  if (!boite || !img || !so) return;
  const [min0, max] = boite.dataset.ajuste.split("|").map(Number), min = zone.querySelector(".so-presente") ? Math.round(min0 * 0.7) : min0, s = sortie && sortie.etape;
  const poser = () => {
    if (!boite.isConnected) return;
    boite.style.height = "0px"; so.style.minHeight = "0";
    const b = so.getBoundingClientRect(), reste = window.innerHeight - (b.top + window.scrollY) - b.height;   // ce que le reste de l'écran laisse à la photo
    so.style.minHeight = "";
    const l = boite.clientWidth || 360, r = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1.5;
    const h = s && s.hPhoto ? s.hPhoto : Math.round(Math.max(min, Math.min(max, reste, l / Math.min(r, 1.9))));
    if (s && sortie && sortie.choisi === null && s.type === "fait") s.hPhoto = h;   // la même hauteur une fois la réponse donnée : rien ne saute
    boite.style.height = h + "px";
  };
  poser();
  if (!(img.complete && img.naturalWidth)) img.addEventListener("load", () => { if (s) delete s.hPhoto; poser(); }, { once: true });
}
// R448 (17/12/2026, bloc H, choix d'Aubin « 8A ») : la ligne qui présente la sortie (colonne « presentation » d'expeditions.xlsx), la
//   même que sous son titre dans « Le chemin du lieu », en haut de son premier écran. Sans texte : rien.
function lignePresentation(S) {
  return S.genre === "sortie" && S.n === 1 && S.x && S.x.presentation ? `<p class="so-presente">${echapper(S.x.presentation)}</p>` : "";
}
function dessinerSortie() {
  const S = sortie, zone = document.getElementById("vue-sortie");
  if (!S || !zone) return;
  const s = S.etape;
  let corps = "", bouton = "";
  if (S.fin) { zone.innerHTML = `<div class="so">${teteSortie(S)}${htmlFinSortie(S)}</div>`; brancherFinSortie(S); return; }
  if (typeof rangerFamilleMontree === "function") rangerFamilleMontree();   // R427 : une « Nouvelle famille » ne reste jamais par-dessus une question (04)
  if (s.type === "rencontre") { corps = htmlRencontreSortie(S, s); bouton = "J'ai retenu"; }
  else if (s.type === "savoir" || s.savoir) corps = htmlSavoir(S, s);   // R422 (53)
  else if (s.type === "question") { corps = htmlQuestionSortie(S, s); bouton = S.choisi !== null ? "Continuer" : ""; }
  else if (s.type === "lien") { corps = htmlLienMontre(S, s); bouton = "J'ai retenu"; }
  else if (s.type === "qlien") { corps = htmlLienQuestion(S, s); bouton = S.choisi !== null ? "Continuer" : ""; }
  else if (s.type === "qsite") { corps = htmlQSite(S, s); bouton = S.choisi !== null ? "Continuer" : ""; }   // R415 (51)
  else if (s.type === "fait") corps = htmlFait(S, s);   // R425 (54)
  else if (s.type === "fiche") { corps = htmlFicheFaits(S, s); bouton = "Suivant"; }   // R425 : la fiche courte d'une espèce nouvelle (54)
  else if (s.type === "rdv") corps = htmlRdv(S, s);   // R429 : « Vos animaux du jour » (55)
  // R457 (G, note 10 du 17/12) : « Où est… ? » : « Touchez votre réponse » au-dessus des photos (htmlQuestionSortie), le pied reste vide
  const ouEst = s.type === "question" && s.forme === "laquelle" && S.choisi === null;
  const pied = s.type === "memoire" ? piedMemoire(S, s) : s.type === "savoir" || s.savoir ? piedSavoir(S, s) : s.type === "fait" ? piedFait(S, s) : s.type === "rdv" ? piedRdv(S, s) : ouEst ? `<span class="so-pied-vide"></span>` : "";   // R393 : « Je veux des propositions », puis « Continuer » ; R422 : « Vérifier » (53)
  if (s.type === "memoire") corps = htmlMemoire(S, s);
  zone.innerHTML = `<div class="so">${teteSortie(S)}${lignePresentation(S)}<main class="so-main">${corps}</main>
    <footer class="so-pied">${pied ? pied : bouton ? `<button type="button" class="so-btn" id="so-suite">${bouton} <span aria-hidden="true">▶</span></button>` : `<p class="so-aide">Touchez votre réponse</p>`}</footer></div>`;
  document.getElementById("so-quitter").onclick = quitterSortie;
  zone.querySelectorAll("[data-i]").forEach(b => b.onclick = () => repondreSortie(Number(b.dataset.i)));
  const suite = document.getElementById("so-suite"); if (suite) { const montreA = performance.now(), pause = s.type === "fiche" ? 650 : 0;   // R441 (17a) : un second toucher involontaire ne saute pas la fiche qui vient d'apparaître
    suite.onclick = ev => { if (ev && ev.isTrusted && performance.now() - montreA < pause) return; if (!toucherTropRapproche(ev)) sortieSuivante(); }; if (S.choisi !== null) suite.focus({ preventScroll: true }); }
  if (s.type === "memoire") brancherMemoire();
  if (s.type === "rdv") brancherRdv(S, s);   // R429 (55)
  if (s.type === "fait") brancherFait();   // R425 : « Un indice de plus » (54)
  if (s.type === "savoir" || s.savoir) brancherSavoir(S, s);   // R422 (53)
  ajusterPhotoEcran(zone);   // R441
  if (S.sf && typeof prechargerSuiteFaits === "function") prechargerSuiteFaits(S);   // R441 (54)
  if (S.choisi !== null) voirExplication(zone);   // R417 (6A)
  else premierChoixAuClavier(zone);
  const ec = document.getElementById("so-ecouter");
  if (ec && s.e) ec.onclick = () => ecouterCriSortie(s.e, ec);
}
// Le lecteur du cri (retour d'Aubin du 06/12 : « pas le lecteur de cri ») : une barre qui avance pendant l'écoute,
//   « Arrêter » à la place de « Écouter » ; toucher à nouveau arrête ; à la fin, la barre se vide.
//   R420 (63.12, 63.13) : le bouton rond commun (03 : toucherEcoute) ; le cri part de la mémoire, préparé dès l'affichage de l'écran.
function ecouterCriSortie(e, bouton) {
  const f = fichierSon(e);
  if (f === "NA") return;
  if (!bouton.dataset.son) bouton.dataset.son = f;
  if (!toucherEcoute(bouton)) return;
  cri = bouton.lecteurEcoute;
  const S = sortie;
  if (S && S.genre === "sortie" && typeof noterTerrain === "function") noterTerrain(e, S.x.id, "A", { cri: true, nouvelle: !S.connues.has(e.nom_courant) });
  else if (S && S.noteLieu && typeof noterTerrain === "function") noterTerrain(e, S.noteLieu, S.noteSorte, { cri: true, nouvelle: !S.connues.has(e.nom_courant) });   // R415
}

// ---- La fin d'une partie ----
function terminerPartieSortie() {
  const S = sortie;
  if (!S) return;
  if (S.genre === "finale") { terminerFinaleSortie(S); return; }
  S.fin = true;
  if (S.genre === "memoire") { terminerMemoire(S); dessinerSortie(); return; }   // R393
  if (S.genre === "retour") { terminerRetour(S); dessinerSortie(); return; }   // R413
  if (S.genre === "rdv") { terminerRdv(S); dessinerSortie(); return; }   // R429 (55)
  if (S.genre === "site") { terminerSiteSortie(S); dessinerSortie(); return; }   // R415 (51)
  if (S.genre === "rencontre") { terminerRencontreCourte(S); dessinerSortie(); return; }   // R415 (51)
  // R426 : dans la sortie « faits étonnants », la « Nouvelle famille » attend qu'on quitte l'écran de fin (quitterSortie, la
  //   suite, « Voir votre carnet ») : rien ne recouvre « Ce que vous venez d'apprendre »
  if (!S.sf && typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 900);   // la « Nouvelle famille » attendait la fin
  if (S.genre === "defi") {
    if (!S.essai) {
      const k = S.t + "|" + S.nom;
      suivi.defisLieu = suivi.defisLieu || {};
      const d = suivi.defisLieu[k] = suivi.defisLieu[k] || { joues: 0, meilleur: 0 };
      d.joues++; d.meilleur = Math.max(d.meilleur, S.bons || 0); d.dernier = S.bons || 0; d.quand = Date.now();
      gainsDefiLieuProg(S);   // R409 : +3 la première fois qu'on le finit ; ensuite +1 par jour
      if (typeof noterFinChemin === "function") noterFinChemin("terrain");   // R410
      sauvegarder();
      if (typeof afficherStats === "function") afficherStats();
      if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
    }
    dessinerSortie();
    return;
  }
  // La sortie : les marques d'une expédition finie (suivi.defisExp[id], les mêmes que l'ancien test réussi : les sauvegardes les lisent)
  const x = S.x;
  if (typeof reconnaitreParDefi === "function") reconnaitreParDefi(x, x.liste);
  suivi.sorties = suivi.sorties || {};
  const so = suivi.sorties[x.id] = suivi.sorties[x.id] || { jouees: 0 };
  so.jouees++; so.finie = true; so.premier = S.premier.size; so.apres = S.apres.size; so.quand = Date.now();
  suivi.defisExp = suivi.defisExp || {};
  const st = suivi.defisExp[x.id] = suivi.defisExp[x.id] || { joues: 0, reussi: false, meilleur: 0 };
  const total = x.liste.length;
  st.joues++; st.reussi = true; st.meilleur = Math.max(st.meilleur || 0, S.premier.size); st.dernier = { bons: S.premier.size, total };
  st.finis = (st.finis || 0) + 1; st.quand = Date.now();
  // Les notes de terrain : comment chaque espèce a été reconnue (premier coup, après une erreur et avec quoi elle a été confondue)
  if (typeof noterSortieTerrain === "function") for (const e of x.liste) noterSortieTerrain(e, x.id, S.premier.has(e.nom_courant), S.apres.get(e.nom_courant) || "");
  sauvegarder();
  S.empreintes = Math.max(0, gainExp(x) - S.avantGain);
  gainsSortieProg(S);   // R409 : les lignes de gain ; une sortie rejouée : +1 par jour
  if (typeof noterFinChemin === "function") noterFinChemin("terrain", { id: x.id });   // R410 : le chemin (49)
  const etapeGagnee = empreintesExp(x) > S.avantEtapes;
  if (typeof majBandeExpedition === "function") try { majBandeExpedition(x); } catch (e) { /* la bande n'est pas affichée */ }
  // R426 : dans la sortie « faits étonnants », pas de carte de fête par-dessus l'écran de fin (elle recouvrait « Ce que vous
  //   venez d'apprendre ») : « Sortie terminée ! » est la première ligne de cet écran (54), avec le même son
  if (S.sf) { if ((etapeGagnee || S.empreintes) && typeof jouerSon === "function") { try { jouerSon("badge"); } catch (e) { /* rien */ } } }
  else if (etapeGagnee || S.empreintes) feter({ exp: x, etiquette: `Sortie · ${x.titre}`, titre: "Sortie terminée !",
    detail: `${S.sf ? `${S.sf.score} sur ${S.sf.max}` : `${S.premier.size} reconnue${S.premier.size > 1 ? "s" : ""} du premier coup`}${S.empreintes ? ` · +${S.empreintes} empreintes` : ""}.`,
    son: "badge", visuel: `<div class="fete-visuel rang exp-fete">${PAS_SVG}</div>` });
  setTimeout(() => { if (typeof verifierOuverture === "function") verifierOuverture(); }, 2500);
  if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
  if (typeof afficherStats === "function") afficherStats();
  dessinerSortie();
}
// Une ligne de « Votre histoire » pour l'écran de fin
function ligneHistoireSortie(S, e) {
  const n = e.nom_courant, f = S.facon.get(n), masc = typeof estNomMasculin === "function" && estNomMasculin(e);
  const acc = m => masc ? m : m + "e";
  const facon = f && FACONS_NOTE[FACON_FORME_SORTIE[f]] ? " " + FACONS_NOTE[FACON_FORME_SORTIE[f]].texte : "";
  if (S.premier.has(n)) return `${acc("Reconnu")} du premier coup${facon}`;
  if (S.apres.has(n)) { const c = especeParNom(S.apres.get(n)); return `${acc("Retrouvé")} après une erreur${c ? ` · ${acc("confondu")} avec ${leNom(c)}` : ""}`; }
  return `${acc("Rencontré")}`;
}
function htmlFinSortie(S) {
  if (S.genre === "memoire") return htmlFinMemoire(S);   // R393
  if (S.genre === "retour") return htmlFinRetour(S);   // R413
  if (S.genre === "rdv") return htmlFinRdv(S);   // R429 (55)
  if (S.genre === "site") return htmlFinSite(S);   // R415 (51)
  if (S.genre === "rencontre") return htmlFinRencontreCourte(S);   // R415 (51)
  if (S.genre === "defi") {
    const k = S.t + "|" + S.nom, d = (suivi.defisLieu || {})[k];
    return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps">
        <small class="so-etiq">Défi du lieu · facultatif</small><h1 class="so-nom">${S.bons || 0} / ${DEFI_LIEU_QUESTIONS}</h1>
        <p class="so-sous">bonnes réponses d'affilée, sans aide${d && d.meilleur && !S.essai ? ` · votre meilleur : ${d.meilleur}` : ""}</p>
        <p class="so-sous">Rien n'est perdu : vous pouvez le refaire quand vous voulez.</p>
        ${S.essai ? "" : htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Défi refait", t: S.t, nom: S.nom, avant: S.avantProg })}</div></div></main>
      <footer class="so-pied">${htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: "Retour au lieu" })}</footer>`;
  }
  if (S.sf) return htmlFinSortieFaits(S);   // R425 : la fin de la sortie « faits étonnants » (54)
  const x = S.x, p = S.premier.size, a = S.apres.size;
  // R410 (62.06) : le bouton plein du bas est la suite (49) ; « Retour au lieu » passe en lien. La carte « Une enquête s'ouvre »
  //   reste, sans bouton quand la suite est cette enquête : une seule porte.
  //   R421 (Base) : le jeu ne propose plus d'enquête : plus de carte « Une enquête s'ouvre » (porteEnqueteSortie n'est plus appelée).
  const porte = typeof porteEnqueteSortie === "function" && S.x && S.x.chapitre && !(typeof CHEMIN_SANS_ENQUETE !== "undefined" && CHEMIN_SANS_ENQUETE) ? porteEnqueteSortie(S) : null;
  const suite = suiteFinSortie(S), memePorte = !!(porte && suite && suite.genre === "enquete" && suite.theme === porte.theme);
  const ronds = x.liste.map(e => `<span class="so-rond${S.apres.has(e.nom_courant) ? " apres" : ""}">${imgMini(photoEsp(e), e.nom_courant)}</span>`).join("");
  const lignes = x.liste.map(e => `<li><span class="so-rond petit">${imgMini(photoEsp(e), "")}</span><span><b>${echapper(e.nom_courant)}</b><small>${echapper(ligneHistoireSortie(S, e))}</small></span></li>`).join("");
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps">
      <small class="so-etiq">Sortie terminée</small><h1 class="so-nom">${echapper(x.titre)}</h1>
      <div class="so-ronds">${ronds}</div>
      ${htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Sortie rejouée", t: x.territoire, nom: x.chapitre, avant: S.avantProg })}
      <details class="so-detail" id="so-detail"><summary>Voir le détail</summary>
        <div class="so-chiffres"><span><b>${p}</b> reconnu${p > 1 ? "s" : ""} du premier coup</span><span><b>${a}</b> retrouvé${a > 1 ? "s" : ""} après une erreur</span></div>
        <h2 class="so-h">Votre histoire</h2><ul class="so-histoire">${lignes}</ul>
        <button type="button" class="so-second" id="so-carnet">Voir votre carnet</button></details>
      ${boutonMemoireFin(x)}
    </div></div>${porte && typeof carteEnqueteFinSortie === "function" ? carteEnqueteFinSortie(S, memePorte) : ""}</main>
    <footer class="so-pied">${htmlPiedSuite(suite, { id: "so-lieu", texte: "Retour au lieu" })}</footer>`;
}
// R410 : la suite d'un écran de fin (calculée une fois, quand la partie est notée finie ; rien en essai)
function suiteFinSortie(S) {
  if (S.essai || typeof laSuite !== "function") return null;
  if (S.suiteChemin === undefined) S.suiteChemin = laSuite();
  return S.suiteChemin;
}
// R443 (17/12/2026, choix d'Aubin « 3A ») : à la fin d'une sortie, « De mémoire » en bouton secondaire (facultatif)
function boutonMemoireFin(x) {
  if (!x || !memoireOuverte(x)) return "";
  const n = x.liste.length;
  return `<button type="button" class="so-second" id="so-memoire">De mémoire · ${n} photo${n > 1 ? "s" : ""} <span aria-hidden="true">▶</span></button>`;
}
function brancherFinSortie(S) {
  const me = document.getElementById("so-memoire"); if (me) me.onclick = ev => { if (!toucherTropRapproche(ev)) { arreterCri(); lancerMemoire(S.x); } };   // R443
  const q = document.getElementById("so-quitter"); if (q) q.onclick = quitterSortie;
  const l = document.getElementById("so-lieu"); if (l) { l.onclick = quitterSortie; l.focus({ preventScroll: true }); }
  if (typeof brancherPiedSuite === "function") brancherPiedSuite(S.suiteChemin, () => { arreterCri(); if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 900); });   // R410
  const r = document.getElementById("so-refaire"); if (r) r.onclick = () => lancerMemoire(S.x);   // R393 : « Recommencer »
  if (typeof brancherCarteEnquete === "function") brancherCarteEnquete(S);   // R404 (10A) : « L'enquête de l'hiver ▶ » / « Plus tard » (46)
  const c = document.getElementById("so-carnet"); if (c) c.onclick = () => { sortie = null; montrer("carnet"); window.scrollTo(0, 0); if (S.sf && typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 900); };
  if (typeof brancherFinTerrainHabit === "function") brancherFinTerrainHabit(S);   // R415 (51)
}

// ==================================================================
// LA FINALE DU LIEU (5B) : montrer un lien, puis le demander, mêlé à la reconnaissance des espèces du lieu
// ==================================================================
function liensFinaleSortie(t, nom) {
  const reserve = reserveLiensLieu(t, nom);
  const montres = typeof LIENS_MONTRES !== "undefined" ? LIENS_MONTRES : [];
  return montres.filter(m => (!m.territoire || m.territoire === t) && (!m.lieu || m.lieu === nom))   // R394 : les liens de ce lieu
    .map(m => ({ m, l: reserve.find(r => r.a === m.a && r.b === m.b) })).filter(z => z.l);
}
function lancerFinaleSortie(t, nom, essai = false) {
  let liens = melanger(liensFinaleSortie(t, nom));
  if (typeof ordonnerLiensFinale === "function") liens = ordonnerLiensFinale(liens);   // R415 (60.05, 4C) : au plus 3 liens « Ce qu'il mange », jamais deux de la même sorte à la suite (51)
  if (!liens.length) return false;
  const especes = especesLieuSortie(t, nom).filter(e => e && jouableEnJeu(e) && estIdentifiee(e));
  // R422 (6A) : un ou deux liens (deux écrans chacun) deviennent une question sur la vie des espèces du lieu (un écran ; 53)
  let savoirs = [];
  if (typeof savoirsFinale === "function") { const r = savoirsFinale(t, nom, liens, especes, essai); liens = r.liens; savoirs = r.etapes; }
  // R430 : 3 questions de faits et 2 photos à reconnaître (des espèces qui n'ont pas eu de fait d'abord), mêlées (54)
  const faits = typeof faitsDuLieu === "function" ? faitsDuLieu(especes, FINALE_FAITS, false) : [], sujets = new Set(faits.map(z => z.e)), m = melanger(especes.slice());
  const photos = [...m.filter(e => !sujets.has(e)), ...m.filter(e => sujets.has(e))].slice(0, Math.max(0, FINALE_SORTIE_RECO - faits.length));
  const reco = typeof melangerFaitsEtPhotos === "function" ? melangerFaitsEtPhotos([...faits, ...photos]) : photos;
  const S = nouvellePartie("finale", { t, nom, titre: nom, essai, aMontrer: liens, attente: [], reco, savoirs,
    carnet: especes.map(e => e.nom_courant), trouves: [], nouveaux: [], ratesLiens: new Set(), totalFinale: liens.length * 2 + reco.length + savoirs.length });
  S.vues = S.carnet.slice();
  S.avantProg = etatLieuProg(t, nom);   // R409
  S.faitsFinale = () => S.faites.filter(z => !z.retour).length - (S.choisi === null && S.etape && S.etape.type !== "lien" ? 1 : 0);
  sortie = S;
  montrer("sortie");
  sortieSuivante();
  return true;
}
// R392 (choix 1D d'Aubin du 07/12) : un lien montré est demandé FINALE_LIEN_APRES écrans plus loin (4), mêlé aux autres
//   liens et aux questions de reconnaissance ; jamais deux liens montrés de suite tant qu'il reste une question de reconnaissance.
function retourFinale(S, r) { return r.l ? { type: "qlien", l: r.l, m: r.m, retour: true, choix: choixLien(r.l, r.m) } : composerQuestion(S, r.e, { retour: true, seules: FORMES_PHOTO_LIEU }); }
function prochaineFinaleSortie(S) {
  const due = S.retours.findIndex(r => r.du <= S.n);
  if (due >= 0) return retourFinale(S, S.retours.splice(due, 1)[0]);
  const pret = S.attente.findIndex(a => a.du <= S.n);
  if (pret >= 0) { const a = S.attente.splice(pret, 1)[0]; return { type: "qlien", l: a.l, m: a.m }; }
  const sv = typeof savoirFinaleMaintenant === "function" ? savoirFinaleMaintenant(S, false) : null;   // R422 (53)
  if (sv) return sv;
  const apresMontre = S.etape && S.etape.type === "lien";
  // R466 (T5A) : une finale sur deux commence par une question sur une espèce du lieu (avant : toujours un lien montré d'abord)
  if (S.debutR466 === undefined) S.debutR466 = typeof choixR466 === "function" && choixR466("variete") && Math.random() < 0.5;
  if (S.debutR466 && !S.faites.length && S.reco.length) { S.debutR466 = false; const z = S.reco.shift(); S.recoDebut = z; /* (gardée pour le test : la liste complète des questions sur les espèces) */return z.type === "fait" ? z : composerQuestion(S, z, { seules: FORMES_PHOTO_LIEU }); }
  if (S.aMontrer.length && !(apresMontre && S.reco.length)) {
    const z = S.aMontrer.shift();
    S.attente.push({ l: z.l, m: z.m, du: S.n + FINALE_LIEN_APRES });
    return { type: "lien", l: z.l, m: z.m };
  }
  if (S.reco.length) { const z = S.reco.shift(); return z.type === "fait" ? z : composerQuestion(S, z, { seules: FORMES_PHOTO_LIEU }); }   // R430 : un fait (54) ou une photo
  // R397 : plus rien à mettre entre un lien montré et sa question : une question de
  //   reconnaissance de plus (une espèce du lieu prise au hasard), pour que le lien soit bien demandé 4 écrans plus loin
  if (S.attente.length && S.attente[0].du > S.n) {
    const recents = S.faites.slice(-3).map(z => z.e && z.e.nom_courant);
    const l = S.carnet.map(especeParNom).filter(e => e && !recents.includes(e.nom_courant));
    if (l.length) { S.totalFinale++; return composerQuestion(S, auHasard(l), { seules: FORMES_PHOTO_LIEU }); }
  }
  if (S.attente.length) { const a = S.attente.shift(); return { type: "qlien", l: a.l, m: a.m }; }
  if (S.retours.length) return retourFinale(S, S.retours.shift());
  if (S.savoirs && S.savoirs.length) return savoirFinaleMaintenant(S, true);   // R422 : celles qui restent, à la fin
  return null;
}
// La question d'un lien, sous une autre forme que la phrase montrée (1D) : une seule espèce montrée et un « ? » ;
//   on choisit parmi trois photos (espèces ou coins du lieu). Lien entre deux espèces : la question et les deux mauvaises
//   réponses viennent du classeur (indices_cles.xlsx, q_montre / q_question / q_pieges) ; lien vers un coin du lieu : la
//   question et les mauvaises réponses de liens_elements.xlsx. Sans question écrite : l'ancienne forme (les phrases).
function formeLien(k, m) {
  if (m && m.montre) return { montre: m.montre, question: m.question, bonne: m.bonne, pieges: m.pieges, element: false };
  if (k.forme === "element") return { montre: k.a, question: k.question, bonne: k.bonne, pieges: k.pieges, element: true };
  if (k.forme === "espece") return { montre: k.a, question: k.question, bonne: k.bonne, pieges: melanger(k.pieges.slice()).slice(0, 2), element: false };
  return null;
}
function choixLien(k, m) {
  const f = formeLien(k, m);
  if (!f) return melanger([k.bonne, ...k.pieges]).map(v => ({ v, bon: v === k.bonne }));
  return melanger([f.bonne, ...f.pieges.slice(0, 2)]).map(v => ({ v, bon: v === f.bonne, element: f.element }));
}
function photoChoixLien(c) {
  if (c.element) return photoElement(c.v);
  const e = especeParNom(c.v);
  return e ? (photosQuestion(e)[0] || photoEsp(e)) : "";
}
function rondLien(n, element) {
  if (element) { const p = photoElement(n); return `<span class="so-rond moyen">${p ? `<img src="${p}" alt="">` : ""}</span>`; }
  const e = especeParNom(n);
  return `<span class="so-rond moyen">${e ? imgMini(photoEsp(e), e.nom_courant) : ""}</span>`;
}
function deuxRonds(l) {
  return `<div class="so-deux">${rondLien(l.a)}<span class="so-lien-trait" aria-hidden="true"></span>${rondLien(l.b, l.nature_b === "element")}</div>
    <div class="so-deux-noms"><span>${echapper(l.a)}</span><span>${echapper(l.b)}</span></div>`;
}
function htmlLienMontre(S, s) {
  return `<div class="so-carte so-lien"><div class="so-corps"><small class="so-etiq">Un lien de ce lieu · ${echapper(motDuRole(s.l.role))}</small>
    ${deuxRonds(s.l)}<p class="so-ligne-lien">${echapper(s.m.ligne)}</p><small class="so-aide">Il vous sera demandé un peu plus loin.</small></div></div>`;
}
function htmlLienQuestion(S, s) {
  const rep = S.choisi !== null, k = s.l, f = formeLien(k, s.m);
  const etat = (c, i) => !rep ? "" : c.bon ? " ok" : i === S.choisi ? " non" : " eteint";
  if (f) {
    // 1D : avant la réponse, l'espèce montrée seule et un « ? » ; après, les deux ronds du lien et sa phrase
    const haut = rep ? deuxRonds(k)
      : `<div class="so-deux">${rondLien(f.montre)}<span class="so-lien-trait" aria-hidden="true"></span><span class="so-rond moyen so-rond-q" aria-hidden="true">?</span></div>
        <div class="so-deux-noms"><span>${echapper(f.montre)}</span><span></span></div>`;
    const opts = `<div class="so-lopts">${s.choix.map((c, i) => `<button type="button" class="so-lopt${etat(c, i)}" data-i="${i}"${rep ? " disabled" : ""}>
      <span class="so-rond">${photoChoixLien(c) ? `<img src="${photoChoixLien(c)}" alt="">` : ""}</span><span>${echapper(c.v)}</span></button>`).join("")}</div>`;
    const bon = rep && s.choix[S.choisi].bon;
    const fb = rep ? `<div class="so-fb ${bon ? "ok" : "non"}"><p><b>${bon ? "C'est bien leur lien." : "Voici leur lien."}</b> ${echapper(s.m ? s.m.ligne : k.phrase)}</p>${bon ? "" : `<small class="so-revient">Il reviendra un peu plus loin.</small>`}</div>` : "";
    return `<div class="so-carte so-q"><div class="so-corps"><small class="so-etiq">${s.retour ? "Il revient" : "Le lien"} · ${echapper(motDuRole(k.role))}</small>
      ${haut}<h1 class="so-question">${echapper(f.question)}</h1>${opts}${fb}</div></div>`;
  }
  const opts = k.forme === "duo"
    ? `<div class="so-opts phrases">${s.choix.map((c, i) => `<button type="button" class="so-opt${etat(c, i)}" data-i="${i}"${rep ? " disabled" : ""}>${echapper(c.v)}</button>`).join("")}</div>`
    : `<div class="so-opts">${s.choix.map((c, i) => `<button type="button" class="so-opt${etat(c, i)}" data-i="${i}"${rep ? " disabled" : ""}>${echapper(c.v)}</button>`).join("")}</div>`;
  const bon = rep && s.choix[S.choisi].bon;
  const fb = rep ? `<div class="so-fb ${bon ? "ok" : "non"}"><p><b>${bon ? "C'est bien leur lien." : "Voici leur lien."}</b> ${echapper(k.phrase)}</p>${bon ? "" : `<small class="so-revient">Il reviendra un peu plus loin.</small>`}</div>` : "";
  return `<div class="so-carte so-q"><div class="so-corps"><small class="so-etiq">${s.retour ? "Il revient" : "Le lien"} · ${echapper(motDuRole(k.role))}</small>
    ${deuxRonds(k)}<h1 class="so-question">${echapper(k.question)}</h1>${opts}${fb}</div></div>`;
}
function repondreLienSortie(S, s, i) {
  const bon = s.choix[i].bon, k = s.l;
  if (bon) {
    if (!S.trouves.includes(k.cle)) {
      S.trouves.push(k.cle);
      if (!lienTrouve(k)) S.nouveaux.push(k.cle);
      if (!S.essai) {
        if (typeof noterLienFinale === "function") noterLienFinale(S.t, S.nom, k);
        if (typeof noterLienConnu === "function") noterLienConnu(k.cle);
      }
    }
  } else S.retours.push({ l: k, m: s.m, du: S.n + SORTIE_RETOUR_APRES });
  if (typeof jouerSon === "function") { try { jouerSon(bon ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
  dessinerSortie();
}
// La fin : la planche de la finale, comme avant (17, terminerFinale : finale jouée, fête, lieu suivant)
function terminerFinaleSortie(S) {
  sortie = null;
  const liens = liensFinaleSortie(S.t, S.nom).map(z => z.l);
  finale = { t: S.t, nom: S.nom, essai: S.essai, liens, pos: liens.length, choisi: null, choix: null, fin: false, gagne: false,
    nouveaux: S.nouveaux, trouvesIci: S.trouves, depuis: "", avantProg: S.avantProg, depuisAccueil: !!S.depuisAccueil };   // R421 (2B)
  lieuAffiche = { t: S.t, nom: S.nom, finale: true };
  montrer("lieu");
  terminerFinale();
}

// ==================================================================
// LE DÉFI DU LIEU (4B) : facultatif, 15 questions d'affilée sans aide, sur les espèces du lieu
// ==================================================================
function defiLieuOuvert(t, c) { return !!c && tousSortiesFinies(t, c.nom); }   // seulement les 6 sorties faites
function lancerDefiLieu(t, nom, essai = false) {
  const especes = especesLieuSortie(t, nom).filter(e => e && jouableEnJeu(e) && estIdentifiee(e));
  if (especes.length < 4) { afficherBulle("Le défi s'ouvre quand les espèces du lieu sont dans votre carnet"); return; }
  // R430 : une révision des faits du lieu (54 : « Lequel… ? », vrai ou faux) et des photos pour le reste, mêlées
  const faits = typeof faitsDuLieu === "function" ? faitsDuLieu(especes, DEFI_LIEU_FAITS, true) : [], sujets = new Set(faits.map(z => z.e)), m = melanger(especes.slice());
  const photos = [...m.filter(e => !sujets.has(e)), ...m.filter(e => sujets.has(e))].slice(0, DEFI_LIEU_QUESTIONS - faits.length);
  while (photos.length < DEFI_LIEU_QUESTIONS - faits.length) photos.push(auHasard(especes));
  const tirage = typeof melangerFaitsEtPhotos === "function" ? melangerFaitsEtPhotos([...faits, ...photos]) : photos;
  sortie = nouvellePartie("defi", { t, nom, titre: nom, essai, aPoser: tirage, carnet: especes.map(e => e.nom_courant), bons: 0, avantProg: etatLieuProg(t, nom) });
  sortie.vues = sortie.carnet.slice();
  montrer("sortie");
  sortieSuivante();
}
function prochaineDefiLieu(S) {
  if (!S.aPoser.length) return null;
  const z = S.aPoser.shift();
  return z.type === "fait" ? z : composerQuestion(S, z, { defi: true, seules: FORMES_PHOTO_LIEU });   // R430
}
// Le bloc sur la page du lieu (17, dessinerPageLieu)
function blocDefiLieu(t, c) {
  if (!defiLieuOuvert(t, c)) return "";
  const d = suivi && suivi.defisLieu && suivi.defisLieu[t + "|" + c.nom];
  return `<section class="so-defi-lieu"><button type="button" class="so-defi-btn" id="so-defi-lieu">
      <span><b>Défi du lieu</b><small>facultatif · ${DEFI_LIEU_QUESTIONS} questions d'affilée, sans aide${d && d.meilleur ? ` · meilleur : ${d.meilleur} / ${DEFI_LIEU_QUESTIONS}` : ""}</small></span>
      <span aria-hidden="true">▶</span></button></section>`;
}
function brancherDefiLieu(t, c) { const b = document.getElementById("so-defi-lieu"); if (b) b.onclick = () => lancerDefiLieu(t, c.nom); }

// ==================================================================
// « DE MÉMOIRE » (étape R393, 07/12/2026 ; idée d'Aubin du 06/12, choix 2A · 3C · 4A, maquettes M1A · M2A · M3A · M4A)
//   Critère : en une minute environ, on rejoue les photos d'une expédition déjà faite ; pour chaque photo, on choisit de
//   répondre de mémoire ou avec 4 noms ; rien ne se perd, tout se joue au pouce.
//   • le bouton « ↻ De mémoire · N photos » sous chaque sortie terminée, sur la page du lieu (4A) ;
//   • les photos dans le désordre, avec une autre photo que celle de la rencontre quand il y en a une (M4A) ;
//   • R393b (retour d'Aubin du 07/12, remplace 2A) : on écrit le nom ; dès 3 lettres, des noms sont proposés ; toucher un nom
//     répond ; ensuite le nom et « À retenir » (M3A) ;
//   • « Je veux des propositions » : 4 noms (le sosie d'abord, puis les espèces de l'expédition) ;
//   • une photo ratée revient une fois à la fin, directement avec les propositions ; elle ne compte plus « de mémoire » (M2A) ;
//   • la fin : un bilan (« N de mémoire », « N avec propositions ») ; tout de mémoire → la marque « ✓ Tout de mémoire »
//     sur la carte de l'expédition (3C). R409 : +2 empreintes au premier « Tout de mémoire », sinon +1 par jour (48).
//   Gardé dans suivi.memoire[id] = { jouees, meilleur, tout, quand }.
// ==================================================================
const MEMOIRE_PROPOSITIONS = 4;
function memoireOuverte(x) { return !!x && (sortieFinie(x) || expeditionValidee(x)); }
function memoireDe(x) { return (suivi && suivi.memoire && suivi.memoire[x.id]) || null; }
// M4A : une autre photo que celle de la rencontre (la première des photos de l'indice) quand il y en a une
// R430 : la sortie « faits étonnants » montre la photo de l'espèce (photoEsp : tuiles, vrai ou faux, fiche courte) : une autre
//   photo que celle-là quand il y en a une
function photoMemoire(e) {
  const vue = photoEsp(e), l = photosQuestion(e).filter(p => p !== vue);
  return l.length ? auHasard(l) : (photosQuestion(e)[0] || vue);
}
// R430 : « À retenir » en une ligne (comme la fiche courte de la sortie, 54) et le fait appris sur l'espèce
function retenirMemoire(e, i) {
  const cle = typeof sfRetenir === "function" ? sfRetenir(e) : (i ? i.cle : ""), fait = typeof faitAppris === "function" ? faitAppris(e) : "";
  return `${cle ? `<div class="so-cle"><small>À retenir</small><p>${echapper(cle)}</p></div>` : ""}${fait ? `<div class="so-cle mem-fait"><small>Vous l'avez appris</small><p>${echapper(finCourt(fait))}</p></div>` : ""}`;
}
function boutonMemoire(x) {
  if (!memoireOuverte(x)) return "";
  const m = memoireDe(x), n = x.liste.length;
  return `<span class="chemin-mem-ligne">${m && m.tout ? `<span class="chemin-marque">✓ Tout de mémoire</span>` : ""}<span class="chemin-memoire" data-memoire="1">↻ De mémoire · ${n} photo${n > 1 ? "s" : ""}</span></span>`;
}
function lancerMemoire(x) {
  if (!memoireOuverte(x)) { afficherBulle("Elle se refait de mémoire une fois terminée"); return; }
  const ordre = melanger(x.liste.slice());
  const carnet = especesLieuSortie(x.territoire, x.chapitre).filter(e => e && estIdentifiee(e)).map(e => e.nom_courant);
  sortie = nouvellePartie("memoire", { x, t: x.territoire, nom: x.chapitre, titre: x.titre, aPoser: ordre, total: ordre.length,
    avantProg: etatLieuProg(x.territoire, x.chapitre),
    vues: x.liste.map(e => e.nom_courant), carnet, memoire: new Set(), props: new Set(), aRevoir: [], photos: new Map(ordre.map(e => [e.nom_courant, photoMemoire(e)])) });
  montrer("sortie");
  sortieSuivante();
}
function prochaineMemoire(S) {
  if (S.aPoser.length) return { type: "memoire", e: S.aPoser.shift(), phase: "photo" };
  if (S.aRevoir.length) { const e = S.aRevoir.shift(); return { type: "memoire", e, phase: "props", retour: true, options: propositionsMemoire(S, e) }; }
  return null;
}
function propositionsMemoire(S, e) {
  const leurres = leurresForme(S, e, "photo").slice(0, MEMOIRE_PROPOSITIONS - 1);
  return melanger([e, ...leurres]);
}
// R393b (retour d'Aubin du 07/12 : « Il faut qu'il le saisisse s'il le sait. Après 3 lettres écrites, ça propose les noms
//   possibles. Pas de "je le savais" ou autre. ») : l'écran de la photo porte un champ ; dès 3 lettres, jusqu'à 6 noms parmi
//   TOUTES les espèces du jeu (pour ne rien souffler) ; toucher un nom (ou Entrée sur un nom exact) = répondre.
const MEMOIRE_SUGGESTIONS = 6, MEMOIRE_LETTRES = 3;
function nomsMemoire() {
  if (!nomsMemoire.l) nomsMemoire.l = [...new Set(ESPECES.map(e => e.nom_courant).filter(Boolean))].map(n => ({ n, k: sansAccentMin(n) }));
  return nomsMemoire.l;
}
function suggestionsMemoire(texte) {
  const q = sansAccentMin(String(texte || "").trim()).replace(/\s+/g, " ");
  if (q.length < MEMOIRE_LETTRES) return [];
  const re = new RegExp("(^|[\\s'’-])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return nomsMemoire().filter(z => re.test(z.k))
    .sort((x, y) => ((y.k === q) - (x.k === q)) || (y.k.startsWith(q) - x.k.startsWith(q)) || x.n.localeCompare(y.n, "fr"))
    .slice(0, MEMOIRE_SUGGESTIONS).map(z => z.n);
}
function majSuggestionsMemoire() {
  const champ = document.getElementById("so-saisie"), zone = document.getElementById("so-sugg");
  if (!champ || !zone) return;
  const l = suggestionsMemoire(champ.value);
  zone.innerHTML = l.map(n => `<button type="button" class="so-sugg-nom" data-nom="${echapper(n)}">${echapper(n)}</button>`).join("")
    + (champ.value.trim().length >= MEMOIRE_LETTRES && !l.length ? `<small class="so-aide">Aucun nom ne commence ainsi</small>` : "");
  zone.querySelectorAll("[data-nom]").forEach(b => b.onclick = () => repondreSaisie(b.dataset.nom));
}
// La réponse écrite : juste → « de mémoire » ; fausse → la bonne réponse, puis la photo revient à la fin (propositions)
function repondreSaisie(nom) {
  const S = sortie, s = S && S.etape;
  if (!s || s.type !== "memoire" || s.phase !== "photo") return;
  s.phase = "ecrit"; s.ecrit = nom; s.juste = nom === s.e.nom_courant;
  if (s.juste) S.memoire.add(s.e.nom_courant); else S.aRevoir.push(s.e);
  if (typeof jouerSon === "function") { try { jouerSon(s.juste ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
  dessinerSortie();
}
function propositionsDemandees() {
  const S = sortie, s = S && S.etape;
  if (!s || s.type !== "memoire" || s.phase !== "photo") return;
  s.phase = "props"; s.options = propositionsMemoire(S, s.e);
  dessinerSortie();
}
function repondreMemoire(S, s, i) {
  const choisie = s.options[i], juste = choisie === s.e, n = s.e.nom_courant;
  s.choisie = choisie; s.juste = juste;
  S.props.add(n);
  if (!juste && !s.retour) S.aRevoir.push(s.e);
  if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
  dessinerSortie();
}
function htmlMemoire(S, s) {
  const e = s.e, ph = S.photos.get(e.nom_courant) || photoEsp(e), i = indiceDe(e);
  if (s.phase === "photo") return `<div class="so-carte so-q"><div class="so-photo so-photo-ajustee">${imgEntiere(ph, "")}</div><div class="so-corps">
      <h1 class="so-question">Qui est-ce ?</h1>
      <label class="so-saisie-lab" for="so-saisie">Écrivez son nom : des noms vous sont proposés dès ${MEMOIRE_LETTRES} lettres.</label>
      <input class="so-saisie" id="so-saisie" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Le nom de l'espèce">
      <div class="so-sugg" id="so-sugg" aria-live="polite"></div></div></div>`;
  if (s.phase === "ecrit") {
    const autre = !s.juste ? especeParNom(s.ecrit) : null, j = indiceDe(autre);
    return `<div class="so-carte"><div class="so-photo so-photo-ajustee">${imgEntiere(ph, e.nom_courant)}</div><div class="so-corps">
      <div class="so-fb ${s.juste ? "ok" : "non"} so-fb-haut"><p><b>${s.juste ? "C'est bien ça, de mémoire" : `Vous avez écrit : ${echapper(s.ecrit)}`}</b>${!s.juste && j ? `<span class="so-fb-autre">${echapper(LeNom(autre))} : ${echapper(finCourt(minusculeTexte(j.court)))}</span>` : ""}</p>
        ${s.juste ? "" : `<small class="so-revient">${IlElle(e)} reviendra à la fin.</small>`}</div>
      ${s.juste ? "" : `<small class="so-etiq">C'était</small>`}<h1 class="so-nom">${echapper(e.nom_courant)}</h1><p class="so-latin">${echapper(e.nom_scientifique || "")}</p>
      ${retenirMemoire(e, i)}</div></div>`;
  }
  // Les propositions
  const rep = S.choisi !== null;
  const etat = o => !rep ? "" : o === e ? " ok" : o === s.choisie ? " non" : " eteint";
  let retour = "";
  if (rep) {
    const j = indiceDe(s.choisie);
    retour = s.juste
      ? `<div class="so-fb ok"><p><b>C'est bien ${echapper(leNom(e))}</b>${i ? ` : ${echapper(finCourt(i.court))}` : "."}</p></div>`
      : `<div class="so-fb non"><p><b>C'était ${echapper(leNom(e))}</b>${i ? ` : ${echapper(finCourt(i.court))}` : "."}${j && j !== i ? `<span class="so-fb-autre">${echapper(LeNom(s.choisie))} : ${echapper(finCourt(minusculeTexte(j.court)))}</span>` : ""}</p>
          ${s.retour ? "" : `<small class="so-revient">${IlElle(e)} reviendra à la fin.</small>`}</div>`;
  }
  return `<div class="so-carte so-q"><div class="so-photo so-photo-ajustee">${imgEntiere(ph, "")}</div><div class="so-corps">
      ${s.retour ? `<small class="so-etiq">Elle revient</small>` : ""}<h1 class="so-question">Qui est-ce ?</h1>
      <div class="so-opts">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.nom_courant)}</button>`).join("")}</div>${retour}${rep && typeof faitAppris === "function" && faitAppris(e) ? `<div class="so-cle mem-fait"><small>Vous l'avez appris</small><p>${echapper(finCourt(faitAppris(e)))}</p></div>` : ""}</div></div>`;
}
function piedMemoire(S, s) {
  if (s.phase === "photo") return `<button type="button" class="so-second so-pied-seul" id="so-props">Je veux des propositions</button>`;
  if (s.phase === "ecrit") return `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>`;
  return S.choisi !== null ? `<button type="button" class="so-btn" id="so-suite">Continuer <span aria-hidden="true">▶</span></button>` : `<p class="so-aide">Touchez votre réponse</p>`;
}
function brancherMemoire() {
  const p = document.getElementById("so-props"); if (p) p.onclick = propositionsDemandees;
  const champ = document.getElementById("so-saisie");
  if (!champ) return;
  champ.oninput = majSuggestionsMemoire;
  champ.onfocus = () => setTimeout(() => champ.scrollIntoView({ block: "center", behavior: "smooth" }), 350);   // au-dessus du clavier du téléphone
  champ.onkeydown = ev => {
    if (ev.key !== "Enter") return;
    ev.preventDefault();
    const l = suggestionsMemoire(champ.value), exact = l.find(n => sansAccentMin(n) === sansAccentMin(champ.value.trim()));
    if (exact) repondreSaisie(exact); else if (l.length === 1) repondreSaisie(l[0]);
  };
}
// Le compte : « de mémoire » = le nom écrit juste au premier passage ; tout le reste = « avec propositions »
function terminerMemoire(S) {
  const x = S.x, m = S.memoire.size, tout = m === S.total;
  suivi.memoire = suivi.memoire || {};
  const d = suivi.memoire[x.id] = suivi.memoire[x.id] || { jouees: 0, meilleur: 0, tout: false };
  S.avantTout = !!d.tout;
  d.jouees++; d.meilleur = Math.max(d.meilleur || 0, m); d.tout = d.tout || tout; d.dernier = m; d.quand = Date.now();
  gainsMemoireProg(S, tout);   // R409 : +2 au premier « Tout de mémoire » de cette sortie ; sinon +1 par jour
  if (typeof noterFinChemin === "function") noterFinChemin("terrain");   // R410
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
  if (tout && !S.avantTout && typeof jouerSon === "function") { try { jouerSon("badge"); } catch (e) { /* rien */ } }
}
function htmlFinMemoire(S) {
  const x = S.x, m = S.memoire.size, p = S.total - m, tout = m === S.total;
  const ronds = x.liste.map(e => `<span class="so-rond${S.memoire.has(e.nom_courant) ? " mem" : " apres"}">${imgMini(photoEsp(e), e.nom_courant)}</span>`).join("");
  const corps = tout
    ? `<small class="so-etiq">${echapper(x.titre)}</small><h1 class="so-nom">Tout de mémoire</h1>
       <p class="so-sous">Les ${S.total} photos reconnues sans propositions.</p><div class="so-ronds">${ronds}</div><span class="so-marque">✓ Tout de mémoire</span>`
    : `<small class="so-etiq">Bilan</small>
       <div class="so-chiffres"><span><b>${m}</b>de mémoire</span><span><b>${p}</b>avec propositions</span></div>
       <div class="so-ronds">${ronds}</div>
       <div class="so-legende"><span><i></i>de mémoire</span><span><i class="o"></i>avec propositions</span></div>
       <p class="so-sous">${p === 1 ? "Encore une photo, et ce sera « Tout de mémoire »." : `Encore ${p} photos, et ce sera « Tout de mémoire ».`}</p>`;
  const gains = htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Refaite de mémoire", t: x.territoire, nom: x.chapitre, avant: S.avantProg });   // R409
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps">${corps}${gains}</div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: "Retour au lieu" }, `<button type="button" class="so-second so-pied-2" id="so-refaire">Recommencer</button>`)}</footer>`;
}

// ==================================================================
// Commandes de test (console, F12) — R394 : allerAuLieu("Puy Mary") met la vraie partie de côté (restaurerPartie() la remet),
//   ouvre seulement le territoire et le lieu, comme en vrai, sans rejouer Paris ; allerAuLieu("Puy Mary", 6) : les 6 premières
//   sorties déjà faites (finale et défi du lieu ouverts quand toutes le sont). allerASalers() = allerAuLieu("Salers").
// ==================================================================
function allerAuLieu(nom, faites = 0) {
  const x0 = (typeof EXPEDITIONS !== "undefined" ? EXPEDITIONS : []).find(x => x.chapitre === nom);
  if (!x0) return `Lieu inconnu : ${nom}`;
  const t = x0.territoire;
  if (typeof mettreDeCote === "function" && !mettreDeCote()) return;
  delete suivi.toutDebloque;   // retour d'Aubin du 06/12 : les expéditions, la finale et le défi s'ouvrent comme en vrai
  if (typeof territoiresOuvertsListe !== "undefined" && Array.isArray(territoiresOuvertsListe) && !territoiresOuvertsListe.includes(t)) territoiresOuvertsListe.push(t);
  // le lieu s'ouvre comme avec une clé (suivi.lieuxOuverts, CL2), sans rien gagner d'autre
  suivi.lieuxOuverts = suivi.lieuxOuverts || {}; suivi.lieuxOuverts[t] = suivi.lieuxOuverts[t] || [];
  if (!suivi.lieuxOuverts[t].includes(nom)) suivi.lieuxOuverts[t].push(nom);
  changerTerritoire(t);
  const toutes = expeditionsDuChapitre(t, nom);
  const xs = toutes.slice(0, Math.max(0, Math.min(toutes.length, faites)));
  for (const x of xs) {
    reconnaitreParDefi(x, x.liste);
    suivi.sorties = suivi.sorties || {}; suivi.sorties[x.id] = { jouees: 1, finie: true, premier: x.liste.length, apres: 0, quand: Date.now() };
    suivi.defisExp = suivi.defisExp || {}; suivi.defisExp[x.id] = { joues: 1, reussi: true, meilleur: x.liste.length, finis: 1, quand: Date.now() };
    suivi.expLancees = suivi.expLancees || {}; suivi.expLancees[x.id] = true;
  }
  sauvegarder();
  ouvrirLieu(t, nom);
  return `${nom} est ouvert${xs.length ? ` (${xs.length} sortie${xs.length > 1 ? "s" : ""} déjà faite${xs.length > 1 ? "s" : ""})` : ""}. Pour revenir à la vraie partie : restaurerPartie()`;
}
function allerASalers(faites = 0) { return allerAuLieu("Salers", faites); }
