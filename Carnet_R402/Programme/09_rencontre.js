// 09_rencontre.js — La Rencontre (une espèce en profondeur) et la rareté des espèces.
// Une partie du programme du jeu, chargée par jeu.html dans l'ordre des numéros.

// ==================================================================
// 11 octies. LA RENCONTRE À UNE ESPÈCE (étape 74)
//    Une Rencontre = une espèce, tirée au hasard, et jusqu'à QUESTIONS_FOCUS questions sur elle.
//      • Espèce inconnue : la 1re question est toujours sa photo. Ratée, le nom est donné et la
//        Rencontre continue ; la photo revient 2 questions plus tard, pour la reconnaître.
//      • Ensuite : ses caractéristiques des niveaux ouverts, d'abord celles jamais trouvées, puis
//        celles trouvées une fois. Un niveau terminé en cours de route ouvre le suivant tout de suite.
//      • Une question ratée revient 2 questions plus tard (une fois).
//    Quelle espèce ? Les espèces maîtrisées ne sortent plus tant qu'il en reste d'autres à découvrir
//    ou à compléter dans le choix ; quand tout est maîtrisé, la Rencontre devient une révision.
// ==================================================================
// (QUESTIONS_FOCUS, le nombre de questions au plus, est réglé avec les autres jeux, partie 11 bis)
let dernierFocus = null;                      // l'espèce de la Rencontre précédente, pour ne pas la reprendre aussitôt

// Étape 138 (retour du testeur, décision du 12/10) : UNIQUEMENT des espèces nouvelles tant qu'il en reste
// (pas encore reconnues sur photo) ; quand il n'y en a plus, une espèce au hasard.
function choisirEspeceFocus(enJeu) {
  // Pas deux fois de suite la même espèce… sauf si c'est la seule possible
  const sansLaDerniere = liste => { const autres = liste.filter(e => e !== dernierFocus); return autres.length ? autres : liste; };
  const possibles = enJeu.filter(e => estRenseigne(e.photo));
  const inconnues = possibles.filter(e => !estIdentifiee(e));
  if (inconnues.length) return especesADecouvrir(sansLaDerniere(inconnues), 1)[0];
  return auHasard(sansLaDerniere(possibles));
}

// Étape 176 : "imposee" = une espèce choisie depuis sa fiche de l'encyclopédie (bouton « Refaire une Rencontre »).
// Le périmètre de la Rencontre est alors son territoire et sa famille (les choix de l'écran Jouer ne changent pas).
// ---- Étape R282 (Notion 44.08, choix « 1B · 2B · 3A ») : la Rencontre en trois temps ----
//   L'entrée, la carte, un seul temps à elle (sa vie, son cri, son empreinte, son autre forme ou son détail, qui tourne d'une
//   espèce à l'autre : tempsPossibles, choisirTemps dans 17), puis « Étonnant ». « À ne pas confondre » n'est plus un écran à
//   part : il est dans la carte (blocReperes, option confusion). L'entrée est choisie ici, avant le temps (une Rencontre
//   qui s'ouvre par le cri ne le redemande pas) ; formeAvantOuverture (20) la reprend.
function preparerTroisTemps(espece, options) {
  const x = expeditionParId(options.expedition ? options.expedition.id : options.cadre);   // R287 (4B) : hors expédition, son cadre
  session.entree = !!options.expedition && !estIdentifiee(espece) && !options.expedition.revue && !options.expedition.rattrapage
    && typeof FORMES_EXPEDITION !== "undefined" && FORMES_EXPEDITION && x ? entreeEspece(x, espece) : null;
  const { c } = choisirEtAppliquerTemps(espece, x);
  session.etonnant = typeof insoliteEtonnant === "function" ? insoliteEtonnant(espece) : null;   // 3A : à chaque Rencontre
  session.sosieFait = true;                                // « À ne pas confondre » : dans la carte, plus un écran à part
  const aDemander = 1 + (c && nbBonnes(espece, c) === 0 ? 1 : 0) + session.vie.length + (session.autreFormeQ ? 1 : 0) + (session.lien ? 1 : 0);   // R316 : + un lien
  session.total = Math.max(1, Math.min(QUESTIONS_FOCUS, aDemander));
  session.prevues = session.total;
  if (session.etonnant) { session.bonusPrevu = true; session.total = session.total + 1; }
}
// ---- Étape R358 (essai R357, Notion 56.01, choix A d'Aubin du 30/11) : la photo n'est demandée qu'une fois ----
//   Quand l'entrée a déjà fait choisir la bonne photo (« Elle ou son sosie », « Indices relevés ») et que le joueur l'a
//   trouvée, la photo de la fin (« Laquelle est … ? », 4 photos) ne revient pas : l'espèce est reconnue dès l'entrée.
//   À sa place, une autre façon de la reconnaître si elle en a une que son temps ne demande pas déjà (son cri, son
//   empreinte, une autre forme) ; sinon la Rencontre est plus courte d'une question. Entrée ratée : la photo de la fin reste.
//   « Aux jumelles » n'est pas concerné : on n'y choisit pas parmi des photos (« Connaissez-vous cette espèce ? »).
const PHOTO_UNE_FOIS = true;
function photoTrouveeALEntree(espece) {
  if (!PHOTO_UNE_FOIS || !session || session.focus !== espece || estIdentifiee(espece)) return;
  marquerVue(espece);
  noterAuBilan(espece, IDENTIFICATION);
  noterReussite(espece, IDENTIFICATION);
  progression[espece.nom_courant].acquis[IDENTIFICATION] = nbBonnes(espece, IDENTIFICATION) + 1;
  noterRevue(espece, IDENTIFICATION);
  xp = xp + 10;
  session.photoOuverture = true;                       // une espèce reconnue ne repasse pas par sa photo (a')
  session.photoALEntree = true;
  const x = expeditionParId(session.expedition ? session.expedition.id : session.cadre);
  if (x) {
    const autres = tempsPossibles(x, espece, [], session.entree).filter(t => ["cri", "empreinte", "forme"].includes(t) && t !== session.temps);
    const t2 = autres[0];
    if (t2 === "forme" && !session.autreFormeQ) { const f = formeAPoser(espece, x); if (f) { f.remplace = null; session.autreFormeQ = f; } }
    else if (t2) { const c = champTemps(espece, t2); if (c && !(session.champs1 || []).includes(c)) session.champs1 = [...(session.champs1 || [IDENTIFICATION]), c]; }
    session.photoRemplacee = t2 || "";
  }
  if (session.postit) { const l = lignePostit(IDENTIFICATION); l.etat = "trouve"; l.valeur = espece.nom_courant; l.ecrit = true; }
  sauvegarder();
}
// Choisit le temps de la Rencontre (17 : tempsPossibles, choisirTemps) et prépare ce qu'il montre et demande.
//   sansCri : le joueur vient de dire qu'il n'a pas le son ; le temps « cri » déjà noté est retiré de la mémoire et un autre
//   le remplace (comme l'annonce l'écran « Le son est-il disponible ? »).
// ---- Étape R347 (28/11/2026 ; plan_nouveau_jeu.md, étape 4 « Le terrain allégé » ; choix 2A et Précisions du 28/11, 15 h 15) ----
//   La Rencontre ALLÉGÉE : sur le terrain, on reconnaît l'espèce ; ce qu'elle vit s'apprend au carnet.
//   • Plus de temps « Sa vie » (l'écran de 3 faits et son vrai ou faux) ni de 3e question de R316 (ce qu'elle mange, qui la
//     chasse, ou un 2e fait de sa vie) : ces cases sont toutes dans les chapitres de sa page (Sa vie, Ses chiffres, Son année),
//     que « Compléter sa page » pose (38_chapitres.js ; test_carnet.py le vérifie, case par case, sur les 723 espèces).
//   • Il reste : l'entrée (la reconnaître), la carte, UN temps pour la reconnaître (son cri, son empreinte, son autre forme ou
//     son détail), puis « Étonnant » (qui n'est pas une case de la page : il n'est pas reposé au carnet).
//   • La mémoire des sujets de vie de l'expédition (sujetsVusExp) n'est plus touchée par la Rencontre.
//   false = la Rencontre d'avant R347 (trois questions, avec sa vie).
const RENCONTRE_ALLEGEE = true;
function choisirEtAppliquerTemps(espece, x, sansCri) {
  if (sansCri) { const vus = tempsVus[x.id] || []; if (vus[vus.length - 1] === "cri") vus.pop(); }
  // les faits de sa vie, sans toucher à la mémoire des sujets si ce n'est pas son temps
  const memoireAvant = sujetsVusExp[x.id];
  const nouveauxVie = RENCONTRE_ALLEGEE ? [] : vieRencontre(x, espece);   // R347 : sa vie passe au carnet
  const memoireApres = sujetsVusExp[x.id];   // R316 : si un fait de sa vie vient compléter les 3 questions
  let possibles = tempsPossibles(x, espece, nouveauxVie, session.entree).filter(k => !(sansCri && k === "cri"));
  // R347 (choix d'Aubin « Un trait d'allure ») : rien d'autre que sa photo, et pas d'« Étonnant » → un trait de son allure (17, traitSecours)
  if (RENCONTRE_ALLEGEE && !possibles.length && !(typeof insoliteEtonnant === "function" && insoliteEtonnant(espece))) {
    const s = typeof traitSecours === "function" ? traitSecours(espece) : null;
    if (s && nbBonnes(espece, s) === 0) possibles = ["allure"];
  }
  const t = choisirTemps(x, possibles);
  session.temps = t;
  session.vie = []; session.vieFaits = []; session.vieConnus = []; session.vieNouveaux = []; session.vieBonnes = {}; session.vieMontree = false;
  if (t === "vie") {
    const sv = faitsSaVie(x, espece, nouveauxVie);
    session.vieFaits = sv.faits; session.vieConnus = sv.connus; session.vieNouveaux = nouveauxVie;
    session.vie = nouveauxVie.slice(0, VIE_QUESTIONS);
    for (const c of session.vieFaits) { const q = QUESTIONS.find(y => y.champ === c); session.vieBonnes[c] = q.tirer && nouveauxVie.includes(c) ? q.tirer(espece) : valeurDe(espece, q); }
  } else if (memoireAvant === undefined) delete sujetsVusExp[x.id]; else sujetsVusExp[x.id] = memoireAvant;
  session.autreFormeQ = null; session.autreFormeMontree = !!session.autreFormeMontree; session.autreFormeFaite = false;
  if (t === "forme") { const f = formeAPoser(espece, x); if (f) { f.remplace = null; session.autreFormeQ = f; } }
  const c = champTemps(espece, t);
  session.champs1 = [IDENTIFICATION, ...(c ? [c] : [])];   // ce que l'étape 1 demande dans cette Rencontre
  session.lien = null;
  if (RENCONTRE_TROIS_QUESTIONS && !RENCONTRE_ALLEGEE) completerTroisQuestions(espece, x, t, c, nouveauxVie, memoireApres);
  return { t, c };
}
// ---- Étape R316 (26/11, retours du 25/11 au soir, Notion 53.07, choix 7B ; Aubin : « Deux questions c'est un peu juste ») ----
//   Critère : une Rencontre laisse le temps de faire connaissance, sans devenir longue (moins de 2 minutes).
//   Toujours 3 questions quand sa fiche le permet : la photo, son temps, puis une 3e :
//   • son temps est « Sa vie » : un 2e fait de sa vie (déjà sur l'écran « Sa vie ») ; sinon un de ses liens ;
//   • un autre temps : un de ses liens — ce qu'elle mange, ou qui la chasse, en alternance dans l'expédition (question
//     « Lequel de ces aliments… ? » / « Lequel de ces animaux… ? », 4 réponses courtes) ; sinon un fait de sa vie, avec
//     l'écran « Sa vie » avant. (Décision à relire : le lien d'abord, pour ne pas ajouter un écran à lire à chaque Rencontre.)
//   « Étonnant » reste en plus s'il y en a un. Rien de tout cela de possible : 2 questions, comme avant.
const RENCONTRE_TROIS_QUESTIONS = true;
const liensVusExp = {};   // l'expédition → le dernier lien demandé (proies / predateurs), pour alterner
function lienPourRencontre(e, x) {
  const vieF = session.vieFaits || [];
  const ok = ["proies", "predateurs"].filter(k => nbBonnes(e, k) === 0 && !vieF.includes(k)
    && !(k === "proies" && vieF.some(v => memeSujetVie(v, "proies")))            // R270 : jamais le régime et les proies ensemble
    && modeItems(e, k) && questionsPossibles(e).some(q => q.champ === k));
  if (!ok.length) return null;
  const k = ok.find(z => z !== liensVusExp[x.id]) || ok[0];
  liensVusExp[x.id] = k;
  return k;
}
function completerTroisQuestions(espece, x, t, c, nouveauxVie, memoireApres) {
  const nb = () => 1 + (c && nbBonnes(espece, c) === 0 ? 1 : 0) + session.vie.length + (session.autreFormeQ ? 1 : 0) + (session.lien ? 1 : 0);
  const ajouterVie = () => {
    if (t === "vie") { const v = nouveauxVie.find(z => !session.vie.includes(z)); if (v) session.vie = [...session.vie, v]; return; }
    if (!nouveauxVie.length || session.vie.length) return;
    const sv = faitsSaVie(x, espece, nouveauxVie);
    session.vieFaits = sv.faits; session.vieConnus = sv.connus; session.vieNouveaux = nouveauxVie;
    session.vie = nouveauxVie.slice(0, 1);
    for (const k of session.vieFaits) { const q = QUESTIONS.find(y => y.champ === k); session.vieBonnes[k] = q.tirer && nouveauxVie.includes(k) ? q.tirer(espece) : valeurDe(espece, q); }
    sujetsVusExp[x.id] = memoireApres;   // ce fait est montré : il compte dans la mémoire des sujets (R264)
  };
  const ajouterLien = () => { const l = lienPourRencontre(espece, x); if (l) { session.lien = l; session.champs1 = [...session.champs1, l]; } };
  for (const f of t === "vie" ? [ajouterVie, ajouterLien] : [ajouterLien, ajouterVie]) { if (nb() >= 3) break; f(); }
}
// Étape R282 : « Pas de son » pendant une Rencontre dont le temps est son cri → un autre temps, puis la suite de la Rencontre
function tempsSansSon() {
  if (!session || !session.physique || session.temps !== "cri" || !(session.expedition || session.cadre)) return false;
  const x = expeditionParId(session.expedition ? session.expedition.id : session.cadre);   // R287 (4B)
  if (!x) return false;
  choisirEtAppliquerTemps(session.focus, x, true);
  nouvelleRencontre();
  return true;
}
function demarrerFocus(imposee, options = {}) {
  const territoires = imposee ? territoiresJeu(imposee) : territoiresChoisis;
  const classes = imposee ? [imposee.onglet] : classesChoisies;
  const enJeu = ESPECES.filter(e => estDans(e, territoires) && classes.includes(e.onglet));
  const espece = imposee || choisirEspeceFocus(enJeu);
  dernierFocus = espece;
  // R264 (39), R280 (44.07), R281 : tout ce que sa Rencontre va montrer (photos, silhouette, empreinte, pictos) passe en tête
  //   de la file des chargements d'avance
  if (espece && typeof prechargerRencontre === "function") prechargerRencontre(espece, options.expedition ? expeditionParId(options.expedition.id) : options.cadre ? expeditionParId(options.cadre) : null, true);
  else if (espece) prechargerPhotos(photosDe(espece).map(p => p.src));
  noterPartie();                                       // étape 106 : le jour et l'heure de jeu (badges)
  session = { focus: espece, total: QUESTIONS_FOCUS, faites: 0, bonnes: 0, numerotees: 0, bonnesNumerotees: 0, reprisesPosees: 0, reprisesJustes: 0,   // étape R101 : le score par sorte de question
              dejaAuCarnet: !!espece && estReconnue(espece),       // étape R277 (37.04) : était-elle au carnet avant cette Rencontre ?
              revisite: !!imposee && !options.expedition,          // étape 176 : lancée depuis la fiche
              expedition: options.expedition || null,              // étape 288 : l'étape 1 d'une expédition
              physique: !!options.expedition || !!options.cadre,   // étape 288 : seulement les caractéristiques physiques ; R287 (4B) : aussi hors expédition
              cadre: options.cadre || null,                         // étape R287 (4B) : l'expédition qui sert de cadre (elle ne compte pas)
              photoAvant: photoFin(territoires, territoireDeLaPartie(options)),   // étape M20 : familles du territoire où l'on joue                   // étape 97 : pour l'écran de fin
              bilan: [],
              avant: photoProgression(territoires, classes),
              ficheAvant: champsDe(espece).filter(c => nbBonnes(espece, c) >= 1).length,   // pour l'écran de fin
              revision: statut(espece) === "maîtrisée",
              classes: classes.slice(), territoires: territoires.slice(),
              posees: [],                    // les caractéristiques déjà demandées dans cette Rencontre
              rejouer: [], dejaRejouees: [], // les questions ratées qui reviennent
              ouvertureFaite: false,         // « Connaissez-vous cette espèce ? » déjà posée (étape 76)
              // Étape 138 : la photo d'ouverture (étape 88) n'est que pour une espèce DÉJÀ connue. Une espèce nouvelle
              // a déjà sa photo à reconnaître : sans cela, la même photo était redemandée juste après.
              photoOuverture: !estIdentifiee(espece),
              presentee: false,              // vrai si le joueur a répondu "Pas encore" : l'espèce a été présentée
              presentes: [] };               // les traits montrés dans la présentation
  session.historique = [];                             // étape 247 : les questions déjà répondues, pour les revoir
  session.sosie = sosiePourRencontre(espece);          // étape 243 : la question « sosie », s'il en a un
  session.sosieFait = false;
  // Étape R150 (07/11, retour en jouant : la question revenait à chaque oiseau) : « Le son est-il disponible ? »
  // n'est plus posée qu'une fois par jour ; la réponse du jour vaut pour toutes les Rencontres.
  sonDemande = !!(suivi && suivi.sonDemandeLe === aujourdhui());
  if (session.physique && typeof RENCONTRE_TROIS_TEMPS !== "undefined" && RENCONTRE_TROIS_TEMPS && RENCONTRE_COMPLETE) { preparerTroisTemps(espece, options); }
  else {
    // Étape RF1 : la Rencontre complète d'une expédition — sa vie (vrai ou faux) et un fait étonnant
    session.vie = [];
    session.etonnant = null;
    if (session.physique && typeof RENCONTRE_COMPLETE !== "undefined" && RENCONTRE_COMPLETE) {
      // Étape E2-7 (note 12, choix d'Aubin « 1A · 2B · 3A · 4A · 5A ») : sa vie se DÉCOUVRE d'abord (l'écran « Sa vie », 3 faits),
      //   puis 2 vrai ou faux sur ces faits (VIE_QUESTIONS). La valeur de chaque fait est tirée une fois et resservie à la question.
      const xVie = expeditionParId(options.expedition.id), nouveauxVie = vieRencontre(xVie, espece);
      // Étape R263 (Notion 40.09) : toujours 3 faits à l'écran ; seuls les nouveaux sont ensuite demandés
      const sv = typeof faitsSaVie === "function" ? faitsSaVie(xVie, espece, nouveauxVie) : { faits: nouveauxVie, connus: [] };
      session.vieFaits = sv.faits; session.vieConnus = sv.connus; session.vieNouveaux = nouveauxVie;
      session.vie = nouveauxVie.slice(0, VIE_QUESTIONS);
      session.vieBonnes = {};
      // R263 : les faits seulement à lire (déjà connus, ou en plus) sont dits en entier, sans tirage
      for (const c of session.vieFaits) { const q = QUESTIONS.find(x => x.champ === c); session.vieBonnes[c] = q.tirer && nouveauxVie.includes(c) ? q.tirer(espece) : valeurDe(espece, q); }
      session.vieMontree = false;
      session.etonnant = typeof insoliteEtonnant === "function" ? insoliteEtonnant(espece) : null;
    }
    // Étape R254 (36.34) : la question sur une autre forme, qui prend la place de la 2e question de « Sa vie » (sinon du cri)
    session.autreFormeQ = null; session.autreFormeMontree = false; session.autreFormeFaite = false;
    if (session.physique && typeof RENCONTRE_COMPLETE !== "undefined" && RENCONTRE_COMPLETE && QUESTION_FORME_ACTIVE) {
      const f = formeAPoser(espece, expeditionParId(options.expedition.id));
      if (f && session.vie.length >= 2) { f.remplace = session.vie[session.vie.length - 1]; f.deVie = true; session.vie = session.vie.slice(0, -1); }
      else if (f && champsEtape(espece, 1).includes("cri_son") && nbBonnes(espece, "cri_son") === 0) f.remplace = "cri_son";
      if (f && f.remplace) session.autreFormeQ = f;
    }
    // Le nombre de questions : 8 au plus, moins s'il y a peu de choses à demander sur cette espèce
    const aDemander = session.physique ? champsEtape(espece, 1).filter(c => c !== IDENTIFICATION && nbBonnes(espece, c) === 0).length + 1 + session.vie.length   // étape 288 ; R132 : seulement ce qui manque, + la photo ; RF1 : + sa vie
        + (session.autreFormeQ && session.autreFormeQ.remplace !== "cri_son" ? 1 : 0)   // R254 : la question de forme remplace une question de « Sa vie » (déjà retirée)
      : (session.revisite ? [...new Set([...champsAInterroger(espece), ...champsReste(espece)])] : champsAInterroger(espece))   // étape R129
          .filter(c => !estApparence(c)).length + (estIdentifiee(espece) ? 0 : 1);   // (étape 138 : sans l'apparence)
    session.total = Math.max(1, Math.min(QUESTIONS_FOCUS, aDemander));
    session.prevues = session.total;                     // étape 156 : les questions prévues (sans les reprises de la fin)
    if (session.etonnant) { session.bonusPrevu = true; session.total = session.total + 1; }   // étape RF1 : le fait étonnant, à la fin
  }
  session.normalesFaites = 0;                          // et combien ont déjà été posées
  preparerPostit();                                    // étape 151 : la fiche post-it, vide
  document.getElementById("fin-session").classList.add("cache");
  document.getElementById("choix-longueur").classList.add("cache");
  document.getElementById("carte-rencontre").classList.remove("cache");
  nouvelleRencontre();
}

// Étape R129 (05/11, choix de l'utilisateur) : ce qui reste à découvrir d'une espèce — tout ce que la Rencontre peut
// demander et que le joueur n'a jamais trouvé, quel que soit le niveau (les questions que l'expédition n'a pas tirées).
// La Rencontre lancée depuis la fiche de l'espèce (ou le défi du jour) pose d'abord ces questions, tirées au hasard.
function champsReste(espece) {
  const base = typeof champsAvecCri === "function" ? champsAvecCri(espece) : questionsPossibles(espece).map(q => q.champ);
  return base.filter(c => c !== IDENTIFICATION && !estApparence(c) && nbBonnes(espece, c) === 0);
}
// Étape 138 : pas de questions d'apparence (le portrait physique) dans la Rencontre : la photo est là.
// Elles restent dans le Carnet de terrain et les autres jeux.
// (plus quatre questions qui se voient aussi sur la photo, même sans pictogramme de portrait)
const APPARENCE_AUSSI = ["cornes_ou_bois", "nombre_pattes", "pinces", "coquille"];
function estApparence(champ) { return APPARENCE_AUSSI.includes(champ) || (QUESTIONS.find(q => q.champ === champ) || {}).format === "picto"; }
// Étape 138 : l'ordre des questions d'une Rencontre, du plus simple au plus précis (retour du testeur) :
// la famille, le milieu, ce qu'il mange, ses prédateurs, sa durée de vie, sa reproduction, puis le reste.
const ORDRE_RENCONTRE = ["famille_animale", "milieu_principal", "regime_alimentaire_type", "proies", "predateurs",
  "longevite_max_annees",
  "saison_reproduction", "naissance", "nb_petits_max", "nb_oeufs_ordre", "gestation_jours", "incubation_jours",
  "nom_petit", "metamorphose", "vie_larve", "saison_frai", "emplacement_nid", "soin_des_petits", "sexes", "nom_femelle"];
function rangRencontre(champ) {
  if (session && session.physique) {                     // étape 288 : du trait le plus parlant au cri et à l'empreinte
    const j = champsEtape(session.focus, 1).indexOf(champ);
    const v = (session.vie || []).indexOf(champ);        // étape RF1 : sa vie après son allure
    if (champ === FORME_Q) return 50;                    // étape R254 : la forme après l'allure, le cri et l'empreinte, avant sa vie
    return j >= 0 ? j : v >= 0 ? 100 + v : 999;
  }
  const i = ORDRE_RENCONTRE.indexOf(champ);
  const q = QUESTIONS.find(x => x.champ === champ) || {};
  return i >= 0 ? i : 100 + (q.niveau || 1);          // le reste : après, niveau par niveau
}
// Les caractéristiques encore jamais demandées dans cette Rencontre (sans le cri si le son est coupé : voir champsAInterroger)
function champsFocusRestants() {
  const espece = session.focus;
  if (session.physique) {                                // étape 288 : la Rencontre physique de l'étape 1 d'une expédition
    // étape R132 : une espèce déjà en partie connue (ailleurs) ne repasse que ce qui lui manque
    return [...(session.champs1 || champsEtape(espece, 1)), ...(session.vie || []), ...(session.autreFormeQ ? [FORME_Q] : [])]   // R254 : + la question de forme ; R282 : seulement le champ de son temps
      .filter(c => !(session.autreFormeQ && c === session.autreFormeQ.remplace))                                   // (à la place du cri, s'il le faut)
      .filter(c => c !== IDENTIFICATION && !session.posees.includes(c) && nbBonnes(espece, c) === 0);   // RF1 : + sa vie
  }
  const base = session.revisite ? [...new Set([...champsAInterroger(espece), ...champsReste(espece)])] : champsAInterroger(espece);   // étape R129
  return base.filter(c => c !== IDENTIFICATION && !session.posees.includes(c) && !estApparence(c)
    && !alimentApresRegime(espece, c, x => session.posees.includes(x)));   // étape 262
}
// Étape R150 : les traits possibles pour la question bonus — montrés dans la présentation, jamais déjà posés dans cette Rencontre
function bonusCandidats() {
  return (session.presentes || []).filter(c => QUESTIONS.some(q => q.champ === c) && !session.posees.includes(c));
}
// Plus aucun trait possible : pas de bonus, la place prévue est rendue (une seule fois)
function bonusSansCandidat() {
  if (!session.bonusPrevu || session.bonusFait || bonusCandidats().length) return false;
  if (session.etonnant) return false;                                                     // étape RF1 : le fait étonnant attend
  if (typeof insoliteBonus === "function" && insoliteBonus(session.focus)) return false;   // étape QI4 : un fait physique insolite peut servir de bonus
  session.bonusFait = true; session.total -= 1; if (session.postit) dessinerPostit();
  return true;
}
function resteAQuestionner() {
  bonusSansCandidat();
  // Étape 243 : une photo déjà ratée deux fois (question + reprise) ne revient plus dans cette Rencontre (sinon elle revenait sans fin)
  return session.rejouer.length > 0 || (!estIdentifiee(session.focus) && !session.dejaRejouees.includes(IDENTIFICATION))
      || champsFocusRestants().length > 0
      || (session.bonusPrevu && !session.bonusFait);                 // étape 161 : la question bonus attend
}

function choisirQuestionFocus() {
  const espece = session.focus;
  // a) Espèce inconnue, tout début : « Connaissez-vous cette espèce ? » (étape 76)
  if (!estIdentifiee(espece) && !session.ouvertureFaite) return { espece, champ: OUVERTURE, estRevision: false };
  // a') Étape 88 : une espèce déjà connue s'ouvre aussi sur sa photo (« Quelle est cette espèce ? », les 4 noms).
  //     C'est une révision : elle compte dans les 8 questions, et la Rencontre continue ensuite comme avant.
  if (estIdentifiee(espece) && !session.photoOuverture && estRenseigne(espece.photo)) {
    session.photoOuverture = true;
    return { espece, champ: IDENTIFICATION, estRevision: true };
  }
  // Étape 156 : d'abord toutes les questions prévues ; les questions ratées ne reviennent qu'ensuite (b).
  const phaseNormale = session.normalesFaites < session.prevues;
  // a bis) Présentée ("Pas encore") : la photo est demandée à la DERNIÈRE question prévue, ou quand il n'y a plus rien d'autre
  if (!estIdentifiee(espece) && session.presentee && phaseNormale
      && (session.normalesFaites >= session.prevues - 1 || champsFocusRestants().length === 0)) {
    return { espece, champ: IDENTIFICATION, estRevision: false };
  }
  // a ter) Photo ratée après "Oui" : elle revient (voir b) ; sinon, une espèce inconnue commence par sa photo
  const photoEnAttente = session.rejouer.some(r => r.champ === IDENTIFICATION);
  if (!estIdentifiee(espece) && !photoEnAttente && !session.presentee && !session.dejaRejouees.includes(IDENTIFICATION)) return { espece, champ: IDENTIFICATION, estRevision: false };
  // b) Les questions ratées, à la fin : quand les questions prévues sont toutes posées
  //    (ou qu'il n'y a plus rien de nouveau à demander), dans l'ordre où elles ont été ratées
  let restants = champsFocusRestants();
  // Étape R254 : la question de forme attend que la forme ait été montrée ; s'il ne reste qu'elle et qu'elle n'a pas été
  //   montrée, elle n'est pas posée (jamais avant ; la Rencontre ne s'allonge pas)
  if (session.autreFormeQ && !session.autreFormeFaite && !session.autreFormeMontree && restants.includes(FORME_Q)) {
    restants = restants.filter(c => c !== FORME_Q);
    if (!restants.length) {
      // Étape R279 (test du 20/11, n° 13 : « 2 / 4 » puis « 3 / 3 · Étonnant ») : la forme n'a pas été montrée (photo ratée),
      //   la question qu'elle remplaçait revient à sa place : le compte annoncé ne change pas en cours de Rencontre
      const f = session.autreFormeQ;
      session.autreFormeQ = null;
      if (f.deVie && f.remplace && !session.vie.includes(f.remplace)) session.vie = [...session.vie, f.remplace];
      restants = champsFocusRestants();
    }
  }
  // b0) Étapes 243 et 245 : l'encart « À ne pas confondre », une fois par Rencontre, juste après la photo reconnue
  if (phaseNormale && sosieAttend() && session.normalesFaites >= 1) {
    session.sosieFait = true;
    return { espece, champ: SOSIE, estRevision: false };
  }
  // Plus rien de nouveau à demander avant le nombre prévu : les questions prévues s'arrêtent là
  // (le compteur et le carnet le montrent : « Question 6 / 6 », pas de ligne vide en trop)
  if (phaseNormale && restants.length === 0) {
    const ecart = session.prevues - session.normalesFaites;
    session.prevues -= ecart; session.total -= ecart;
    if (session.postit) dessinerPostit();
  }
  if ((!phaseNormale || restants.length === 0) && session.rejouer.length) {
    const r = session.rejouer.shift();
    return { espece, champ: r.champ, estRevision: true, rejeu: true };
  }
  // b') Étape 161 : la question bonus, tout à la fin — un des traits montrés dans la présentation,
  //     de préférence un qui n'est pas encore dans la fiche
  if ((!phaseNormale || restants.length === 0) && session.bonusPrevu && !session.bonusFait && !bonusSansCandidat()) {
    session.bonusFait = true;
    // Étape QI4 (choix d'Aubin du 09/11) : si l'espèce a un fait physique insolite pas encore trouvé, il remplace le bonus (« Vrai ou faux ? »)
    if (session.etonnant) {                              // étape RF1 : « Étonnant » — deux affirmations, une vraie
      session.insoliteEnCours = { espece, type: "deux", item: session.etonnant, bonus: true, etonnant: true };
      return { espece, champ: INSOLITE, estRevision: false, rejeu: true, bonus: true };
    }
    const fait = typeof insoliteBonus === "function" ? insoliteBonus(espece) : null;
    if (fait) { session.insoliteEnCours = { espece, type: "vrai_faux", item: fait, bonus: true }; return { espece, champ: INSOLITE, estRevision: false, rejeu: true, bonus: true }; }
    // Étape R150 : jamais un trait déjà posé dans cette Rencontre (avant : la même question revenait une minute après) ;
    // s'il n'en reste aucun, pas de bonus (la place prévue est rendue)
    const presentes = bonusCandidats();
    const neufs = presentes.filter(c => nbBonnes(espece, c) === 0);
    const champ = auHasard(neufs.length ? neufs : presentes);
    if (champ) return { espece, champ, estRevision: false, rejeu: true, bonus: true };
  }
  // c) Une caractéristique pas encore demandée : jamais trouvée → trouvée une fois → le reste.
  //    Étape 138 : dans chaque groupe, dans l'ordre du plus simple au plus précis (ORDRE_RENCONTRE).
  const jamais = restants.filter(c => nbBonnes(espece, c) === 0);
  const uneFois = restants.filter(c => aConsolider(espece, c));        // étape 101 : pas encore confirmée
  const groupe = jamais.length ? jamais : uneFois.length ? uneFois : restants;
  let champ = groupe.slice().sort((a, b) => rangRencontre(a) - rangRencontre(b))[0];
  // Étape 176 : Rencontre refaite depuis la fiche (tout est déjà trouvé) — l'ordre fixe ramènerait toujours les mêmes
  // questions. On tire au hasard parmi les caractéristiques les moins souvent trouvées.
  if (session.revisite && jamais.length) champ = auHasard(jamais);   // étape R129 : ce qui reste, tiré au hasard (le jeu varie)
  if (session.revisite && !jamais.length) {
    const moins = Math.min(...groupe.map(c => nbBonnes(espece, c)));
    champ = auHasard(groupe.filter(c => nbBonnes(espece, c) === moins));
  }
  session.posees.push(champ);
  return { espece, champ, estRevision: false };
}

// ---- Étape 243 (22/10), revue à l'étape 245 : l'encart « À ne pas confondre » de la Rencontre ----
// Quand l'espèce a un sosie (groupes « À ne pas confondre », CONFUSIONS dans 01_questions.js), la Rencontre montre
// une fois les deux espèces CÔTE À CÔTE : leurs photos, leurs noms et le repère pour les distinguer.
// Étape 245 (retour du 22/10) : ce n'est plus une question. Le jeu n'a qu'une photo par espèce : le joueur venait
// de voir la même photo, « Laquelle est la martre ? » ne testait rien. C'est un temps d'observation : il ne prend
// pas de place parmi les questions, ne compte ni pour les médailles ni dans « À revoir », et n'écrit rien dans la fiche.
// Il arrive juste après la photo reconnue (2e écran de la Rencontre), jamais après une présentation (« Pas encore »).
// ---- Étape R254 (17/11, Notion 36.34, choix 34C d'Aubin) : une question sur une AUTRE FORME, dans la même Rencontre ----
//   « Voici une femelle. De quelle espèce est-elle ? » : la photo de la forme et 4 noms (l'espèce rencontrée + 3 espèces de
//   l'expédition ou de la même famille, jamais une espèce de son groupe « À ne pas confondre »). Règles :
//   • elle REMPLACE une question prévue (la 2e de « Sa vie », vrai ou faux ; sinon le cri) : la Rencontre ne s'allonge pas ;
//   • elle ne vient jamais avant que la forme ait été montrée (écran « Bravo ! » ou présentation : session.autreFormeMontree) ;
//     si la forme n'a pas pu être montrée, elle n'est pas posée ;
//   • seulement une forme nettement différente (photo_n_differente = oui), jamais une chenille ni une larve (ni le têtard
//     « jeune » d'un amphibien) ; les questions d'allure restent sur la photo principale ;
//   • une seule par Rencontre. Elle n'écrit rien dans la fiche (comme « Sa vie ») ; ratée, elle ne revient pas.
const FORME_Q = "autre_forme";
let formeQuestionOuverte = false;   // R270 (n° 5) : vrai entre la question « De quelle espèce est-elle ? » et sa réponse
const QUESTION_FORME_ACTIVE = true;   // false = plus de question sur les autres formes (la rangée « Ses autres formes » reste)
// Étape R364 (57.17, choix A ; test R360 : « De quelle espèce est-il ? » juste après l'avoir vu en grand, la réponse était évidente) :
//   dans la Rencontre, l'autre forme est MONTRÉE, sans question : « Voici un jeune. », sa photo, la phrase de ce qui change,
//   un toucher pour continuer. Elle compte comme avant pour la suite (note de terrain « sous une autre forme », avancée de la
//   Rencontre) mais pas comme une question (ni dans « Question x / N », ni dans les bonnes réponses). La question reste dans le
//   petit bilan, les retrouvailles et le test (27, 35 : leurs propres questions). false = la question d'avant.
const FORME_SANS_QUESTION = true;
function formeMontreeSansQuestion() { return FORME_SANS_QUESTION && !!(session && session.focus && session.autreFormeQ); }
const QUESTION_FORME = {
  "femelle": ["Voici une femelle.", "De quelle espèce est-elle ?"], "mâle": ["Voici un mâle.", "De quelle espèce est-il ?"],
  "jeune": ["Voici un jeune.", "De quelle espèce est-il ?"],
  "plumage d'hiver": ["Voici un oiseau en plumage d'hiver.", "De quelle espèce est-il ?"],
  "plumage d'été": ["Voici un oiseau en plumage d'été.", "De quelle espèce est-il ?"],
  "pelage d'hiver": ["Voici un animal en pelage d'hiver.", "De quelle espèce est-il ?"],
  "forme de printemps": ["Voici un papillon de printemps.", "De quelle espèce est-il ?"] };
// Les formes qu'on peut demander : nettement différentes, reconnaissables (pas chenille, larve ni têtard)
function formesDemandables(e) {
  if (typeof formesNettes !== "function") return [];
  return formesNettes(e).filter(p => QUESTION_FORME[p.sujet] && photoReconnaissable(e, p));
}
// Les 3 noms pièges : l'expédition d'abord (même famille de groupe, puis le reste du même groupe), puis la même famille
//   (nom_affichage_groupe, ordre) dans un territoire commun ; jamais l'espèce elle-même ni un sosie.
function piegesForme(e, x) {
  const interdits = new Set([e.nom_courant, ...sosiesDe(e).map(o => o.nom_courant)]);
  const terr = o => String(o.territoire || "").split(" ; ");
  const t = terr(e), voisin = o => terr(o).some(v => t.includes(v));
  const ok = o => o && !interdits.has(o.nom_courant) && estRenseigne(o.nom_courant);
  const exp = x ? (x.liste || (x.especes || []).map(n => ESPECES.find(o => o.nom_courant === n))).filter(ok) : [];
  const meme = (o, k) => estRenseigne(e[k]) && o[k] === e[k];
  const res = [];
  const ajouter = l => { for (const o of melanger(l)) if (res.length < 3 && !res.includes(o)) res.push(o); };
  ajouter(exp.filter(o => meme(o, "nom_affichage_groupe")));
  ajouter(exp.filter(o => o.onglet === e.onglet));
  ajouter(ESPECES.filter(o => ok(o) && voisin(o) && meme(o, "nom_affichage_groupe")));
  ajouter(ESPECES.filter(o => ok(o) && voisin(o) && meme(o, "ordre")));
  ajouter(ESPECES.filter(o => ok(o) && voisin(o) && o.onglet === e.onglet));
  return res.length === 3 ? res : null;
}
// La forme demandée dans cette Rencontre (tirée une fois), avec ses pièges ; null s'il n'y en a pas
function formeAPoser(e, x) {
  const formes = formesDemandables(e);
  if (!formes.length) return null;
  const p = auHasard(formes), pieges = piegesForme(e, x);
  return pieges ? { ...p, pieges: pieges.map(o => o.nom_courant) } : null;
}
// Appelé quand la rangée « Ses autres formes » est affichée pour l'espèce de la Rencontre
function noterFormeMontree(espece) { if (session && session.focus === espece) session.autreFormeMontree = true; }
function poserQuestionForme(espece) {
  const f = session && session.autreFormeQ;
  enTete(espece, true, false, f ? QUESTION_FORME[f.sujet][0] : "");
  if (!f) { document.getElementById("question").textContent = ""; return; }
  session.autreFormeFaite = true;
  const photo = document.getElementById("photo-rencontre");
  photo.innerHTML = imagePhoto(f.src, f.etiquette, false);
  document.getElementById("question").textContent = QUESTION_FORME[f.sujet][1];
  document.getElementById("revision").textContent = "Une autre forme";
  const noms = melanger([espece.nom_courant, ...f.pieges]);
  for (const n of noms) ajouterBouton(n, n === espece.nom_courant);
  const de = typeof deLEspece === "function" ? deLEspece(espece) : "de " + nomAvecArticle(espece);
  // « C'est la femelle du canard colvert : … », « C'est l'hermine en pelage d'hiver : … », « C'est la carte géographique, forme de printemps : … »
  const lab = f.etiquette;
  const debut = /^(Le |La |L')/.test(lab) ? `C'est ${minuscule(lab)} ${de}` : /^En /.test(lab) ? `C'est ${nomAvecArticle(espece)} ${minuscule(lab)}`
    : `C'est ${nomAvecArticle(espece)}, ${minuscule(lab)}`;
  enCours = { espece, champ: FORME_Q, q: null, bonne: espece.nom_courant, forme: f, cacherEspece: true,
              explication: `${debut}${f.change ? " : " + minuscule(f.change) : ""}.` };
  if (formeMontreeSansQuestion()) {   // R364 (57.17) : montrée, pas demandée
    enCours.montree = true;
    document.getElementById("reponses").innerHTML = "";
    if (typeof avantQuestionExpedition === "function") avantQuestionExpedition(espece);
    repondre(null, true);              // le même chemin qu'une réponse (note de terrain, avancée), sans question ni « Bravo »
    return;
  }
  formeQuestionOuverte = true; if (session.postit) dessinerPostit();   // R270 (n° 5) : le nom du carnet est flouté le temps de la question
  if (typeof avantQuestionExpedition === "function") avantQuestionExpedition(espece);
}
function repondreQuestionForme(boutonClique, estJuste) {
  const { espece, explication, forme } = enCours;
  if (formeQuestionOuverte) { formeQuestionOuverte = false; if (session && session.postit) dessinerPostit(); }   // R270 (n° 5) : le nom redevient net
  for (const b of document.querySelectorAll(".reponse")) { b.disabled = true; if (b.dataset.juste === "oui") b.classList.add("juste"); }
  document.getElementById("nom").textContent = espece.nom_courant + " · " + forme.etiquette;
  document.getElementById("famille").classList.remove("cache");
  const retour = document.getElementById("retour");
  const montree = !!enCours.montree;   // R364 (57.17) : la forme montrée sans question
  if (montree) {
    document.getElementById("question").textContent = QUESTION_FORME[forme.sujet][0];
    document.getElementById("compteur-rencontre").textContent = "";
    retour.textContent = explication;
  }
  else if (estJuste) { retour.textContent = "Bravo ! " + explication; jouerSon(); }
  else { if (boutonClique) { boutonClique.classList.add("fausse"); jouerSon("mauvaise"); } retour.textContent = explication; }
  if (!montree && typeof verdictHtml === "function") retour.innerHTML = verdictHtml({ juste: !!estJuste, deux: nbChoixAffiches() === 2, phrase: explication });   // R265 (40.12)
  marquerVue(espece);
  const boutonSuivant = document.getElementById("suivant");
  if (session) {
    session.faites += 1;
    if (session.focus && !session.enRejeu) session.normalesFaites += 1;
    if (estJuste) session.bonnes += 1;
    if (session.focus && !session.enBonus && !session.enRejeu && !montree) {   // R364 : montrée, elle n'est pas une réponse
      session.numerotees = (session.numerotees || 0) + 1;
      if (estJuste) session.bonnesNumerotees = (session.bonnesNumerotees || 0) + 1;
    }
    session.autreFormeJuste = !!estJuste;
    if (session.focus && session.faites < session.total && !resteAQuestionner()) session.total = session.faites;
    boutonSuivant.textContent = (session.faites >= session.total) ? "Voir le résultat →" : "Question suivante →";
    session.dernierJuste = !!estJuste;
  }
  afficherStats();
  sauvegarder();
  boutonSuivant.classList.remove("cache");
  noterDansHistorique();
}

const SOSIE = "sosie";
function sosiePourRencontre(espece) {
  const tJeu = territoireEnJeu();                                   // R358 (56.03) : un sosie du territoire où l'on joue
  const candidats = sosiesDe(espece).filter(e => estRenseigne(e.photo) && dansSonMonde(e, tJeu));
  if (!candidats.length) return null;
  const connus = candidats.filter(estIdentifiee);         // de préférence un sosie que le joueur connaît déjà
  return auHasard(connus.length ? connus : candidats);
}
function sosieAttend() {
  return !!(session && session.focus && session.sosie && !session.sosieFait && !session.presentee && estIdentifiee(session.focus));
}
function critereSosie(espece, autre) {
  const groupe = CONFUSIONS.find(g => g.especes.includes(espece.nom_courant) && g.especes.includes(autre.nom_courant));
  return groupe ? groupe.critere : "";
}
function poserSosie(espece) {
  const autre = session.sosie;
  derniereEspece = espece;
  const critere = critereSosie(espece, autre);
  enCours = { espece, champ: SOSIE, q: null, bonne: null, sosie: autre, explication: "" };
  enTete(espece, false, true);
  document.getElementById("nom").textContent = "À ne pas confondre";
  document.getElementById("compteur-rencontre").textContent = "Pour bien les distinguer";
  document.getElementById("revision").textContent = "";
  document.getElementById("question").textContent = `${majuscule(nomAvecArticle(espece))} ressemble beaucoup ${aNomAvecArticle(autre)}.`;
  const zone = document.getElementById("reponses");
  zone.className = "grille-photos deux-photos parallele";
  zone.innerHTML = [espece, autre].map(e => `<div class="choix-photo${e === espece ? " vedette" : ""}">`
    + `<div class="photo">${celluleImage(e)}</div><div class="legende">${e.nom_courant}</div></div>`).join("");
  document.getElementById("retour").textContent = critere ? `Le repère : ${critere}.` : "";
  const suivant = document.getElementById("suivant");
  suivant.textContent = "Question suivante →";
  suivant.classList.remove("cache");
}

// ---- Étape 247 (22/10) : revenir en arrière dans la Rencontre ; étape 248 : aussi dans « Jouer » ----
// Le bouton « ← Question précédente » (en bas de la carte, à côté de « Quitter ») ouvre une fenêtre qui montre
// les questions déjà répondues de la partie, telles qu'elles étaient : la question, les réponses (bonne en vert,
// choisie en ocre), l'explication. On peut aller de l'une à l'autre (‹ ›). On ne peut PAS changer sa réponse
// (décision du 12/10) : c'est une copie figée. La question en cours n'est pas touchée ; « Revenir » referme la fenêtre.
// La liste est rangée dans la partie en cours (session de la Rencontre, ou defi de « Jouer ») : elle repart à zéro
// à chaque nouvelle partie. Pas dans les petits jeux (Duel, Espèce mystère, Portrait-robot).
function historiquePartie() {
  if (defi && defi.jouer) return (defi.historique = defi.historique || []);
  if (!defi && session && session.focus) return (session.historique = session.historique || []);
  return null;
}
function noterDansHistorique() {
  const historique = historiquePartie();
  if (!historique) return;
  const photo = document.getElementById("photo-rencontre");
  const reponses = document.getElementById("reponses").cloneNode(true);
  reponses.removeAttribute("id");
  reponses.classList.add("hist-reponses");
  reponses.querySelectorAll("button").forEach(b => { b.disabled = true; b.removeAttribute("id"); });
  reponses.querySelectorAll(".legende").forEach(l => l.classList.remove("cache", "au-survol"));
  const affirmation = document.getElementById("affirmation");
  historique.push({
    compteur: document.getElementById("compteur-rencontre").textContent,
    titre: document.getElementById("nom").textContent,
    question: document.getElementById("question").textContent,
    affirmation: affirmation.classList.contains("cache") ? "" : affirmation.textContent,
    photo: photo.classList.contains("cache") ? "" : (photo.querySelector("img") ? photo.querySelector("img").outerHTML : ""),
    reponses: reponses.outerHTML,
    retour: document.getElementById("retour").textContent,
  });
  majBoutonPrecedente();
}
function majBoutonPrecedente() {
  const b = document.getElementById("revoir-precedente");
  if (!b) return;
  const h = historiquePartie();
  const n = h ? h.length : 0;
  b.classList.toggle("cache", n === 0 || true);   // étape R245 (36.37, choix 37A du 17/11) : « ← Question précédente » retiré partout
}
let indexHistorique = 0;
function ouvrirHistorique(i) {
  const h = historiquePartie();
  if (!h || !h.length) return;
  indexHistorique = Math.max(0, Math.min(h.length - 1, i));
  const x = h[indexHistorique];
  let fond = document.getElementById("fond-historique");
  if (!fond) {
    fond = document.createElement("div");
    fond.id = "fond-historique";
    fond.onclick = ev => { if (ev.target === fond) fermerHistorique(); };
    document.body.appendChild(fond);
  }
  fond.innerHTML = `<div class="fenetre-historique" role="dialog" aria-label="Questions précédentes">
      <div class="hist-haut"><span>Question déjà répondue · ${indexHistorique + 1} / ${h.length}</span>
        <span class="hist-nav"><button id="hist-prec" ${indexHistorique === 0 ? "disabled" : ""}>‹</button><button id="hist-suiv" ${indexHistorique === h.length - 1 ? "disabled" : ""}>›</button></span></div>
      ${x.photo ? `<div class="hist-photo">${x.photo}</div>` : ""}
      <div class="hist-compteur">${x.compteur}</div>
      <h2>${x.titre}</h2>
      ${x.question ? `<p class="question">${x.question}</p>` : ""}
      ${x.affirmation ? `<p class="affirmation">${x.affirmation}</p>` : ""}
      ${x.reponses}
      <p class="retour">${x.retour}</p>
      <button class="bouton-accueil principal" id="hist-fermer">Revenir à la question en cours</button>
    </div>`;
  fond.classList.add("visible");
  document.getElementById("hist-prec").onclick = () => ouvrirHistorique(indexHistorique - 1);
  document.getElementById("hist-suiv").onclick = () => ouvrirHistorique(indexHistorique + 1);
  document.getElementById("hist-fermer").onclick = fermerHistorique;
}
function fermerHistorique() {
  const fond = document.getElementById("fond-historique");
  if (fond) { fond.classList.remove("visible"); fond.innerHTML = ""; }
}
function historiqueOuvert() {
  const fond = document.getElementById("fond-historique");
  return !!(fond && fond.classList.contains("visible"));
}

// ---- Étape 151 (retour du testeur, variante A) : la fiche « post-it » de la Rencontre ----
//   session.postit = la liste des lignes : { champ, libelle, valeur, etat }
//   etat : "encours" (la question est posée), "trouve", "rate", "presque", ou "" (en attente)
//   Une question ratée qui revient reprend SA ligne : si elle est trouvée cette fois, la ligne passe au vert.
const TITRE_CARNET_INCONNUE = "Espèce à découvrir";   // R158 : avant « Fiche de terrain »   // le titre du carnet tant que l'espèce n'est pas connue (à choisir)
// ---- Étape R158 : la bande du bas (téléphone) et le 2e écran de la fiche ----
const PICTO_CARNET = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
  + '<path d="M2 6c3-1.5 6-1.5 10 0v13c-4-1.5-7-1.5-10 0z"/><path d="M22 6c-3-1.5-6-1.5-10 0v13c4-1.5 7-1.5 10 0z"/></svg>';
function majVersFiche(trouvees, prevues, espece) {   // R236 : espece = l'espèce dont le nom est connu (sinon null)
  const b = document.getElementById("vers-fiche");
  if (!b) return;
  const points = prevues <= 10 ? `<span class="vf-points">${"<i class=\"t\"></i>".repeat(trouvees)}${"<i></i>".repeat(Math.max(0, prevues - trouvees))}</span>`
                               : `<span class="vf-nombre">${trouvees} / ${prevues}</span>`;
  // Étape R194 (n° 14, choix d'Aubin : C « un tiroir qui monte du bas ») : la flèche monte, la fiche s'ouvre en tiroir
  b.innerHTML = `<span class="vf-ic">${PICTO_CARNET}</span><span class="vf-txt"><b>Ce que vous savez ${pe(espece).dElle}</b>${points}</span>`
    + `<span class="vf-voir">Voir<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span>`;
  b.setAttribute("aria-label", `Ce que vous savez ${pe(espece).dElle} : ${trouvees} sur ${prevues}. Ouvrir la page`);
  if (!b.onclick) {
    b.onclick = () => { if (tiroirPossible()) ouvrirTiroir(); else document.getElementById("postit-rencontre").scrollIntoView({ behavior: "smooth", block: "start" }); };
    brancherGlisserTiroir(b);
    // la bande se retire quand la fiche est à l'écran
    if (typeof IntersectionObserver === "function") {
      new IntersectionObserver(([en]) => document.getElementById("carte-rencontre").classList.toggle("fiche-vue", en.isIntersecting),
                               { threshold: 0, rootMargin: "0px 0px -45% 0px" }).observe(document.getElementById("postit-rencontre"));
    }
  }
  setTimeout(placerFicheEcran2, 60); setTimeout(placerFicheEcran2, 260);
}
// La fiche commence sous le premier écran (téléphone) : on la pousse juste sous le bas de l'écran de la question
function placerFicheEcran2() {
  const carte = document.getElementById("carte-rencontre"), fiche = document.getElementById("postit-rencontre");
  if (!fiche) return;
  if (!(typeof surTelephone === "function" && surTelephone()) || !carte.classList.contains("avec-postit") || carte.classList.contains("cache")) { fiche.style.marginTop = ""; return; }
  // Étape R177 (retour d'Aubin du 09/11 : « il reste souvent un grand espace vide entre la question et la fiche ») :
  // la fiche suit directement la question, avec un simple écart ; elle n'est plus poussée sous le bas de l'écran.
  // La bande « Ce que vous savez d'elle · Voir ↓ » reste tant que la fiche n'est pas à l'écran.
  fiche.style.marginTop = "";
}
function revenirQuestion() {
  if (tiroirOuvert()) { fermerTiroir(); return; }   // étape R194
  const c = document.getElementById("carte-rencontre");
  window.scrollTo({ top: Math.max(0, c.getBoundingClientRect().top + window.scrollY - 8), behavior: "smooth" });
}
function preparerPostit() {
  const actif = !!(session && session.focus && !defi);           // seulement la Rencontre sans chronomètre
  document.getElementById("carte-rencontre").classList.toggle("avec-postit", actif);
  if (actif) { session.postit = []; dessinerPostit(); }
  placerSuiteRencontre();
}
// ---- Étape R138 (06/11, choix de l'utilisateur, maquette 1 « La fiche raconte », option A) ----
//   Sur ordinateur, dans une Rencontre avec fiche, l'explication (#retour, avec la taille) et le bouton « Question suivante »
//   passent en bas de la colonne « Votre fiche » : tout se lit sans faire défiler. L'explication s'efface à la question
//   suivante ; ce qui est trouvé reste écrit dans la fiche. Sur téléphone (760 px et moins) et hors Rencontre, rien ne change.
function placerSuiteRencontre() {
  const carte = document.getElementById("carte-rencontre"), suite = document.getElementById("postit-suite");
  const retour = document.getElementById("retour"), suivant = document.getElementById("suivant");
  if (!carte || !suite || !retour || !suivant) return;
  const aDroite = carte.classList.contains("avec-postit") && !ECRAN_TELEPHONE.matches;   // R275 (43.07) : sans recalcul de la mise en page
  if (aDroite && retour.parentNode !== suite) suite.append(retour, suivant);
  else if (!aDroite && retour.parentNode === suite) {
    const bas = carte.querySelector(".contenu .bas-rencontre");
    bas.before(retour, suivant);
  }
  placerQuitterTelephone();
}
// Étape R188 (11/11, note n° 16 d'Aubin) : sur téléphone, dans la Rencontre avec fiche, « Quitter » passe tout en bas
//   de la page, sous la fiche (avant : juste sous « Me la présenter », entre la question et la fiche, on le touchait sans le vouloir).
//   Sur ordinateur et hors Rencontre, il reste à sa place, à côté de « ← Question précédente ».
function placerQuitterTelephone() {
  const carte = document.getElementById("carte-rencontre");
  const quitter = carte && carte.querySelector("[data-quitter]");
  if (!quitter) return;
  const enBas = carte.classList.contains("avec-postit") && ECRAN_TELEPHONE.matches;
  let pied = document.getElementById("pied-rencontre");
  if (enBas) {
    if (!pied) { pied = document.createElement("div"); pied.id = "pied-rencontre"; pied.className = "pied-rencontre"; carte.append(pied); }
    if (quitter.parentNode !== pied) pied.append(quitter);
  } else if (pied && quitter.parentNode === pied) {
    carte.querySelector(".contenu .bas-rencontre").append(quitter);
    pied.remove();
  }
}
window.addEventListener("resize", placerSuiteRencontre, { passive: true });
document.addEventListener("DOMContentLoaded", () => {
  const carte = document.getElementById("carte-rencontre");
  if (carte) new MutationObserver(placerSuiteRencontre).observe(carte, { attributes: true, attributeFilter: ["class"] });
});
function lignePostit(champ) {
  let ligne = session.postit.find(l => l.champ === champ);
  if (!ligne) {
    const q = QUESTIONS.find(x => x.champ === champ);
    ligne = { champ, libelle: champ === IDENTIFICATION ? "Nom" : (q ? q.libelle : champ), valeur: "?", etat: "" };
    session.postit.push(ligne);
  }
  return ligne;
}
// Une question est posée : sa ligne apparaît (ou se rallume), avec « ? »
// Étape R271 (test du 19/11, n° 4 : la question ratée était reposée avec sa réponse écrite dans le panneau, « Pattes : Grises ») :
//   quand une question revient, sa ligne repasse à « ? » le temps de la question (avant : seul le dessin était retiré). Ce
//   qui était écrit est gardé de côté : si la question est quittée sans réponse, la ligne retrouve son texte.
function postitQuitterLigne(l) {
  if (l.etat !== "encours") return;
  l.etat = "";
  if (l.avant) { l.valeur = l.avant.valeur; l.brute = l.avant.brute; l.etat = l.avant.etat; }
  delete l.avant;
}
function postitQuestion(champ) {
  if (!session || !session.focus || defi || !session.postit) return;
  for (const l of session.postit) postitQuitterLigne(l);
  const ligne = lignePostit(champ);
  if (champ !== IDENTIFICATION && ligne.valeur !== "?" && ligne.etat !== "encours") {   // le nom, lui, est flouté (étape 163)
    ligne.avant = { valeur: ligne.valeur, brute: ligne.brute, etat: ligne.etat };
    ligne.valeur = "?"; ligne.brute = undefined;
  }
  ligne.etat = "encours";
  ligne.ecrit = false;
  dessinerPostit();
}
// Le joueur a répondu : la ligne s'écrit (la bonne réponse, dans les deux cas)
function postitReponse(champ, etat) {
  if (!session || !session.focus || defi || !session.postit) return;
  const ligne = lignePostit(champ);
  delete ligne.avant;                                          // R271 : la question a sa réponse, plus rien à remettre
  ligne.etat = etat;
  ligne.ecrit = true;
  ligne.valeur = valeurPostit(enCours.espece, champ, enCours.q, enCours.bonne, etat);
  ligne.brute = enCours.bonne;                                 // étape 206 : pour le picto
  session.postitDerniere = etat === "trouve" ? champ : null;   // la dernière trouvée est surlignée
  dessinerPostit();
}
// La valeur écrite sur le post-it : comme dans la fiche de l'encyclopédie
function valeurPostit(espece, champ, q, bonne, etat) {
  if (champ === IDENTIFICATION) return espece.nom_courant;
  if (champ === "cri_son") return etat === "trouve" ? "Reconnu" : "À réécouter";
  if (!q || bonne === null || bonne === undefined) return "";
  if (champ === "empreinte_choix") return etat === "trouve" ? "Retrouvée" : "À revoir";
  return q.affichageFiche ? q.affichageFiche(espece, bonne) : afficherValeur(q, bonne);
}
// Étape R270 (test du 19/11, n° 12 : « environ 6 cm"> » écrit avant le dessin de l'empreinte) : le texte d'une valeur sans ses
//   balises, pour l'infobulle. L'ancienne façon coupait au premier « > » : celui du petit programme du dessin d'empreinte
//   (« x => … ») fermait l'infobulle trop tôt et le reste s'affichait. Ici le navigateur lit lui-même le texte.
function texteSeul(html) {
  const d = document.createElement("div"); d.innerHTML = String(html === undefined || html === null ? "" : html);
  return d.textContent.replace(/\s+/g, " ").trim().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function dessinerPostit() {
  const zone = document.getElementById("postit-fiche");          // étape R138 : la fiche a son propre cadre dans la colonne
  const espece = session.focus;
  // Le nom ne s'écrit en titre qu'une fois connu (sinon il soufflerait la réponse à la photo)
  // Étape R279 (test du 20/11, N5) : après une erreur sur la photo, le nom a été donné : le titre le dit aussi (plus « Espèce à découvrir »)
  const nomDonne = session.postit.some(l => l.champ === IDENTIFICATION && l.etat && l.etat !== "encours");
  const titre = (estIdentifiee(espece) || session.presentee || nomDonne) ? espece.nom_courant : TITRE_CARNET_INCONNUE;
  // Étape 163 : pendant la question photo (« La reconnaîtriez-vous maintenant ? »), le nom déjà écrit dans le carnet
  // (titre et ligne Nom) est flouté : il soufflerait la réponse. Il redevient net après la réponse.
  // Étape R270 (test du 19/11, n° 5) : pareil pendant la question sur une autre forme (« Voici une femelle. De quelle espèce est-elle ? »)
  const nomCache = session.postit.some(l => l.champ === IDENTIFICATION && l.etat === "encours") || (formeQuestionOuverte && !!enCours && enCours.champ === FORME_Q);
  // Étape 206 (maquette C2-A) : seules les lignes déjà posées s'écrivent, avec leur picto ; plus de lignes vides.
  const picto = l => {
    const q = QUESTIONS.find(x => x.champ === l.champ);
    if (!q || q.format !== "picto" || q.sansImage || l.brute === undefined || l.brute === null || l.etat === "encours") return "";
    return dessinReponse(q.colonnePicto, l.brute);
  };
  const lignes = session.postit.map(l => `<li class="${l.etat}${l.ecrit ? " ecrit" : ""}${l.champ === session.postitDerniere && l.etat === "trouve" ? " neuve" : ""}${nomCache && l.champ === IDENTIFICATION ? " floute" : ""}">`
    + `<span class="ic">${picto(l)}</span><span class="txt"><span class="lib">${l.libelle}</span>`
    + `<span class="val" title="${texteSeul(l.valeur)}">${l.valeur}</span></span></li>`);
  const prevues = Math.max(session.prevues || session.total, session.postit.length);
  const trouvees = session.postit.filter(l => l.etat === "trouve").length;
  const aRevoirIci = session.postit.filter(l => l.etat === "rate" || l.etat === "presque").length;
  // Étape R189 (note n° 2 d'Aubin, martinet noir : « 0 / 5 trouvée · encore 4 à découvrir ») : une espèce seulement présentée
  //   (« Me la présenter ») a son nom écrit, mais sa photo reste à reconnaître : elle compte encore dans « à découvrir »
  const reste = Math.max(0, prevues - session.postit.filter(l => l.etat && l.etat !== "encours" && l.etat !== "presentee").length);
  const points = session.postit.map(l => `<i class="${l.etat}"></i>`).join("") + "<i></i>".repeat(Math.max(0, prevues - session.postit.length));
  const connu = titre !== TITRE_CARNET_INCONNUE;
  // Étape R158 (08/11, choix d'Aubin) : « Votre fiche » devient « Ce que vous savez d'elle » ; sur téléphone, la fiche
  // est un 2e écran sous la question, ouvert par la bande du bas, avec « ↑ Revenir à la question » à la fin
  majVersFiche(trouvees, prevues, connu ? espece : null);   // R236 : « de lui » / « d'elle » une fois le nom connu
  // Étape R358 (essai R357, Notion 56.09) : tant que l'espèce n'est pas reconnue et que rien n'est écrit, le volet tient en une
  //   ligne (« Espèce à découvrir ») ; avant, sur ordinateur, un grand cadre vide restait à droite pendant toute la question.
  const vide = !connu && !session.postit.some(l => l.etat && l.etat !== "encours");
  zone.innerHTML = `<div class="postit${vide ? " vide" : ""}"><div class="tt-postit">Ce que vous savez ${pe(connu ? espece : null).dElle}</div><h2${nomCache ? ' class="floute"' : ""}>${titre}</h2>`
    + `<p class="sci-postit${nomCache ? " floute" : ""}">${connu ? espece.nom_scientifique || "" : ""}</p><ul>${lignes.join("")}</ul>`
    + `<div class="legende-postit"><div class="points-postit">${points}</div></div>`   // R273 (11A) : plus de « 2 / 3 trouvées · 1 à revoir » (un seul compte par écran : « Question n / N »)
    + `<button type="button" class="retour-question" onclick="revenirQuestion()">↓ Revenir à la question</button></div>`;
  for (const l of session.postit) l.ecrit = false;              // l'animation d'écriture ne joue qu'une fois
}

// ---- L'ouverture d'une Rencontre sur une espèce inconnue (étape 76) ----
//   (Étape R155 : plus de question à part ; « Je ne la connais pas encore » sous les 4 noms remplace « Pas encore ».)
//   Avant : « Connaissez-vous cette espèce ? »  → "Oui"         : les 4 noms (la question photo habituelle)
//                                        → "Pas encore"  : l'espèce est présentée, sans pénalité ;
//                                          la photo sera demandée à la fin (« La reconnaîtriez-vous maintenant ? »)
const OUVERTURE = "ouverture";
const TRAITS_PRESENTES = 6;                   // combien de traits visibles sont montrés dans la présentation, au plus (étape 161 : 6 au lieu de 3)

function poserOuverture(espece) {
  // Étapes R169-R170 (formes d'expédition, 20_formes.js) : « Par le cri » ou « Par les indices » passent d'abord
  if (typeof formeAvantOuverture === "function" && formeAvantOuverture(espece)) return;
  // Étape R155 (08/11, choix d'Aubin) : plus d'écran « Connaissez-vous cette espèce ? » (Oui / Pas encore).
  // On pose tout de suite « Quelle est cette espèce ? » (les 4 noms), avec, sous les réponses,
  // « Je ne la connais pas encore » : l'espèce est alors présentée, sans pénalité, et la photo revient à la fin.
  session.ouvertureFaite = true;
  poserQuestion({ espece, champ: IDENTIFICATION, estRevision: false });
  const b = document.getElementById("je-ne-sais-pas");
  // Étape R157 (08/11, choix d'Aubin : maquette B sans « Pas encore croisée ? ») : un carnet ouvert + « Me la présenter », sous un filet
  b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M2 6c3-1.5 6-1.5 10 0v13c-4-1.5-7-1.5-10 0z"/><path d="M22 6c-3-1.5-6-1.5-10 0v13c4-1.5 7-1.5 10 0z"/></svg><span>Me la présenter</span>';
  b.classList.add("presenter");
  b.dataset.ouverture = "oui";
  b.classList.remove("cache");
}
// Étape R155 : « Je ne la connais pas encore » (R157 : « Me la présenter ») → la présentation (comme l'ancien « Pas encore »)
function pasEncoreConnue() {
  const espece = enCours && enCours.espece;
  if (!espece) return;
  const b = document.getElementById("je-ne-sais-pas");
  b.classList.add("cache");
  enCours = { espece, champ: OUVERTURE, explication: "", q: null, bonne: null };
  document.getElementById("compteur-rencontre").textContent = "";
  document.getElementById("revision").textContent = "";
  document.getElementById("retour").textContent = "";
  document.getElementById("question").textContent = "";
  presenterEspece(espece);
}

// Étape 160 : « le », « la » ou « l' » devant le nom d'une espèce (« C'est la marmotte des Alpes. »).
// On regarde le premier mot du nom : la liste des noms féminins, puis voyelle (ou h muet) → « l' ».
const NOMS_FEMININS = ["Marmotte","Hermine","Martre","Loutre","Fouine","Belette","Chouette","Perdrix","Gélinotte","Niverolle",
  "Chevêchette","Buse","Salamandre","Grenouille","Vipère","Couleuvre","Coronelle","Truite","Perche","Lote","Loche","Miramelle",
  "Fourmi","Coccinelle","Aeschne","Rosalie","Cétoine","Petite","Isabelle","Grande","Abeille","Épeire","Argiope","Thomise",
  "Pisaure","Tégénaire","Tique","Scutigère","Lithobie","Écrevisse","Limace","Moule","Sangsue","Méduse","Œdipode",
  // étape 205 : les noms féminins des autres territoires
  "Barbastelle","Baudroie","Bernache","Bondrée","Bouvière","Bécasse","Caille","Carpe","Castagnole","Chevêche","Cicindèle","Cigale",
  "Cigogne","Cistude","Crossope","Daurade","Diane","Dolomède","Fauvette","Foulque","Genette","Girelle","Gorgebleue","Guifette",
  "Huppe","Lamproie","Limnée","Linotte","Lycose","Magicienne","Malmignatte","Mante","Mouette","Murène","Musaraigne","Mésange",
  "Noctule","Pachyure","Pie","Pipistrelle","Proserpine","Pélagie","Raie","Rainette","Rascasse","Saupe","Scolopendre","Seiche",
  "Sittelle","Sole","Spatule","Sterne","Tanche","Tarente","Taupe","Tortue","Tourterelle","Truxale","Vieille","Zygène",
  // étape M14 (07/11/2026) : les noms féminins ajoutés depuis l'étape 205 (« +1 pour le patelle commune » → « la patelle »)
  "Bacchante","Barge","Belle","Bergeronnette","Blennie","Bouscarle","Brème","Bécassine","Carte","Cisticole","Clausilie","Coque",
  "Corbicule","Cordulie","Corneille","Courtilière","Crevette","Crocidure","Decticelle","Gallinule","Gambusie","Gorgone","Grive","Grue",
  "Grémille","Langouste","Leucorrhine","Libellule","Mangore","Micrommate","Mourgette","Mulette","Mygale","Mégère","Méta","Nette",
  "Pastenague","Patelle","Philoscie","Physalie","Piéride","Processionnaire","Punaise","Pyrale","Rhagie","Rousserolle","Sauterelle",
  "Soucoupe","Souris","Sérotine","Vandoise","Vélelle"];
const H_ASPIRES = ["Hérisson", "Héron", "Hanneton", "Huppe", "Harle", "Hibou", "Hotu"];   // CQ7 : « le harle », « le hibou », « le hotu »   // « le héron », « la huppe » (étape 205)                              // « le hérisson », pas « l'hérisson »
function articleDe(espece) {
  const mot = espece.nom_courant.split(/[ -]/)[0];
  if (/^[AEIOUYÉÈÊÂÎÔŒH]/i.test(mot) && !H_ASPIRES.includes(mot)) return "l'";
  return NOMS_FEMININS.includes(mot) ? "la " : "le ";
}
// « la marmotte des Alpes » : l'article, puis le nom avec sa première lettre en minuscule
function nomAvecArticle(espece) {
  const n = espece.nom_courant;
  return articleDe(espece) + n.charAt(0).toLowerCase() + n.slice(1);
}
// Étape R176 : « à » + le nom (« au pigeon biset », « à la fouine », « à l'hermine » ; avant : « à le pigeon biset »)
function aNomAvecArticle(espece) { const t = nomAvecArticle(espece); return /^le /.test(t) ? "au " + t.slice(3) : /^les /.test(t) ? "aux " + t.slice(4) : "à " + t; }

// ==================================================================
// Étape 310 (27/10/2026, retour de l'utilisateur) : la TAILLE, toujours dite dans la Rencontre — dans la présentation,
// quand la photo est reconnue (ou le nom donné) et sur la fiche de fin —, avec un picto chiffré (la toise et les chiffres).
// Elle précise toujours ce qui est mesuré (« du bec à la queue », « sans la queue »… : MESURES_TAILLE, 01_questions.js).
// ==================================================================
function tailleRencontre(e) {
  const q = QUESTIONS.find(x => x.champ === "taille_max_cm");
  if (!q) return null;
  const v = q.valeur(e);
  if (typeof v !== "number") return null;
  const f = q.fourchette ? q.fourchette(e) : null, mesure = mesureTaille(e).fiche;
  // Étape R284 (45.01, note 6 du 21/11 au soir : « 11,4 à 26 cm ») : à partir de 10 cm, la taille est dite au centimètre près
  const r = n => n >= 10 ? Math.round(n) : n;
  if (f && f[0] < f[1] && r(f[0]) < r(f[1])) return { chiffres: `${nombre(r(f[0]))}–${nombre(r(f[1]))}`, texte: `${nombre(r(f[0]))} à ${nombre(r(f[1]))} cm ${mesure}`, mesure };
  return { chiffres: nombre(r(v)), texte: `jusqu'à ${nombre(r(v))} cm ${mesure}`, mesure: `au plus, ${mesure}` };
}
// Le picto chiffré : les chiffres au-dessus d'une toise (flèche double avec ses deux butées)
function pictoTaille(t) {
  return `<svg class="toise" viewBox="0 0 120 48" aria-hidden="true">
    <text x="60" y="21" text-anchor="middle" font-size="19" font-weight="700" fill="#1F3A2E" font-family="Work Sans, sans-serif">${t.chiffres}<tspan font-size="13" font-weight="600" dx="3">cm</tspan></text>
    <path d="M8 36H112M8 29V43M112 29V43M8 36L15 32M8 36L15 40M112 36L105 32M112 36L105 40" fill="none" stroke="#2b2a26" stroke-width="2" stroke-linecap="round"/></svg>`;
}
// ---- Étape R168 (08/11, choix d'Aubin : « montrer le poids et la taille », sans les demander à l'étape 1) ----
// Le POIDS rejoint la taille partout où elle est montrée (présentation, photo reconnue, fiche de fin), avec son picto chiffré
// (les chiffres au-dessus d'un poids de balance). Sous 1 kg, en grammes. La question sur le poids reste dans Approfondir.
function poidsRencontre(e) {
  const q = QUESTIONS.find(x => x.champ === "poids_max_kg");
  if (!q) return null;
  const v = q.valeur(e);
  if (typeof v !== "number") return null;
  const f = q.fourchette ? q.fourchette(e) : null;
  const enG = (f && f[0] < f[1] ? f[1] : v) < 1;
  const dire = x => enG ? nombre(Math.round(x * 10000) / 10) : nombre(x), unite = enG ? "g" : "kg";
  if (f && f[0] < f[1]) return { chiffres: `${dire(f[0])}–${dire(f[1])}`, unite, texte: `${dire(f[0])} à ${dire(f[1])} ${unite}`, mesure: "" };
  return { chiffres: dire(v), unite, texte: `jusqu'à ${dire(v)} ${unite}`, mesure: "au plus" };
}
function pictoPoids(p) {
  return `<svg class="toise" viewBox="0 0 120 48" aria-hidden="true">
    <text x="60" y="21" text-anchor="middle" font-size="19" font-weight="700" fill="#1F3A2E" font-family="Work Sans, sans-serif">${p.chiffres}<tspan font-size="13" font-weight="600" dx="3">${p.unite}</tspan></text>
    <path d="M51 44H69L66 33H54Z M57 33V30.5A3 3 0 0 1 63 30.5V33" fill="none" stroke="#2b2a26" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
// La ligne « Taille » d'une liste de traits (présentation, fiche de fin) — étape R168 : suivie de la ligne « Poids »
// Étape R177 (retour d'Aubin du 09/11 : « la valeur est écrite deux fois ») : le chiffre n'est plus écrit qu'avec le dessin ;
// le texte à côté dit seulement ce qui est mesuré (« de long, sans la queue », « du bec au bout de la queue »…).
function ligneTaille(e, attributs = "") {
  const t = tailleRencontre(e), p = poidsRencontre(e);
  const lib = (nom, m) => m ? `<span><small>${nom}</small>${majuscule(m)}</span>` : `<span class="seul"><small>${nom}</small></span>`;
  return (t ? `<li class="trait-taille"${attributs} aria-label="Taille : ${echapper(t.texte)}"><span class="picto picto-taille">${pictoTaille(t)}</span>${lib("Taille", t.mesure)}</li>` : "")
       + (p ? `<li class="trait-taille trait-poids"${attributs} aria-label="Poids : ${echapper(p.texte)}"><span class="picto picto-taille">${pictoPoids(p)}</span>${lib("Poids", p.mesure)}</li>` : "");
}
// La photo reconnue (03) : taille et poids côte à côte
// Étape R182 (10/11, demande d'Aubin : « juste les pictos avec la mesure, l'un à côté de l'autre, on gagne de la place ») :
// plus de libellé « Taille » / « Poids » ; sous la toise, en petit, ce qui est mesuré (règle « la taille précise toujours
// ce qui est mesuré ») ; le poids n'a pas de sous-titre.
function retourMesures(e) {
  const t = tailleRencontre(e), p = poidsRencontre(e);
  const bloc = (picto, lib, m, texte) => `<span class="retour-taille compact" role="img" aria-label="${lib} : ${echapper(texte)}" title="${lib} : ${echapper(texte)}"><span class="picto-taille">${picto}</span>${m ? `<small class="rt-mesure">${echapper(m)}</small>` : ""}</span>`;
  const l = (t ? bloc(pictoTaille(t), "Taille", t.mesure, t.texte) : "") + (p ? bloc(pictoPoids(p), "Poids", "", p.texte) : "");
  return l ? `<span class="retour-mesures">${l}</span>` : "";
}

// ---- Étape R238 (note 7 du 15/11, choix d'Aubin « 1A · 2B · 3A · 4A ») : l'écran « Bravo ! » après la photo reconnue ----
//   1A : la photo reste fixée en haut pendant qu'on lit (téléphone, CSS « bravo-photo ») ;
//   3A : sous la photo, une vignette par forme (adulte, jeune, femelle…) : un toucher change la grande photo et la carte suit
//        (remplace les onglets de la carte et la vignette « Le jeune » du bas) ;
//   2B + 4A : une seule carte « Pour le reconnaître » : « Sa silhouette » (taille, poids et l'ensemble en tuiles), puis « Ses repères ».
function vignettesBravo(e) {
  // Étape R253 (36.34) : une espèce qui a une autre forme nettement différente la montre dans la carte (« Ses autres formes »,
  //   avec la ligne « ce qui change ») : pas de seconde rangée de vignettes sur la photo (rien de dit deux fois).
  if (typeof formesNettes === "function" && formesNettes(e).length) return "";
  const r = typeof reperesDe === "function" ? reperesDe(e) : null;
  const photos = photosDe(e).filter((p, i) => i === 0 || etiquetteForme(p.sujet));
  if (photos.length < 2) return "";
  const nom = p => {
    if (!p.sujet) return r && r.forme_photo && NOMS_FORME[r.forme_photo] ? NOMS_FORME[r.forme_photo] : "Photo";
    const f = FORME_DE_SUJET[p.sujet];
    return (f && NOMS_FORME[f]) || majuscule(etiquetteForme(p.sujet).replace(/^(Le |La |L'|Les )/, ""));
  };
  return `<div class="bravo-vignettes" role="group" aria-label="Ses photos">${photos.map((p, i) => `<button type="button" class="bravo-vign${i === 0 ? " actif" : ""}" aria-pressed="${i === 0}"`
    + ` data-src="${p.src}" data-sujet="${echapper(p.sujet)}" onclick="event.stopPropagation(); bravoMontrerPhoto(this)">${imagePhoto(p.src, "", true)}<span>${echapper(nom(p))}</span></button>`).join("")}</div>`;
}
function bravoMontrerPhoto(b) {
  const e = enCours && enCours.espece;
  if (!e || !b) return;
  const photo = document.getElementById("photo-rencontre");
  if (photo) { const img = photo.querySelector("img"); if (img) { img.src = srcEcran(b.dataset.src); img.removeAttribute("srcset"); } }   // R264 : version téléphone
  b.parentNode.querySelectorAll(".bravo-vign").forEach(o => { const on = o === b; o.classList.toggle("actif", on); o.setAttribute("aria-pressed", on); });
  const r = typeof reperesDe === "function" ? reperesDe(e) : null;
  const carte = document.querySelector("#carte-rencontre .carte-bravo .reperes");
  if (r && carte) choisirFormeReperes(carte, formePourPhoto(r, b.dataset.sujet || ""));
}
// Étape R270 (test du 19/11, n° 17 : la fiche marquait « ? » la taille, le poids, l'aspect, le bec… alors que la Rencontre venait
//   de les montrer). Ce que la Rencontre montre d'une espèce (carte « Pour la reconnaître », présentation, verdict de la photo)
//   est noté dans la sauvegarde (suivi.montrees[nom] = liste de cases) ; la fiche écrit alors la valeur au lieu de « ? ».
//   Ces cases ne comptent pas comme « trouvées » : les compteurs, les médailles et « Compléter sa fiche » ne changent pas.
//   Parties d'avant R270 : pour les espèces déjà reconnues, la taille, le poids et l'ensemble sont comptés comme montrés (une fois).
function champsSilhouette(e) {
  return [tailleRencontre(e) ? "taille_max_cm" : "", poidsRencontre(e) ? "poids_max_kg" : "",
          ...(typeof elementsEnsemble === "function" ? elementsEnsemble(e) : []).map(x => x.champ)].filter(Boolean);
}
function noterMontrees(e, champs) {
  if (!suivi || !e) return;
  suivi.montrees = suivi.montrees || {};
  const l = suivi.montrees[e.nom_courant] = suivi.montrees[e.nom_courant] || [];
  let neuf = false;
  for (const c of champs || champsSilhouette(e)) if (c && !l.includes(c)) { l.push(c); neuf = true; }
  if (neuf) sauvegarder();
}
function estMontree(e, champ) {
  if (!suivi || !e) return false;
  if (suivi.montreesV !== 270) {
    suivi.montreesV = 270; suivi.montrees = suivi.montrees || {};
    for (const o of ESPECES) if (estIdentifiee(o) && !suivi.montrees[o.nom_courant]) { try { suivi.montrees[o.nom_courant] = champsSilhouette(o); } catch (err) { /* rien */ } }
    sauvegarder();
  }
  return (suivi.montrees[e.nom_courant] || []).includes(champ);
}
function carteBravo(e) {
  const t = tailleRencontre(e), p = poidsRencontre(e);
  const tuile = (dessin, texte, lib) => `<span class="cb-tuile">${dessin ? `<span class="cb-dessin">${dessin}</span>` : ""}${texte ? `<b>${texte}</b>` : ""}<small>${lib}</small></span>`;
  const tuiles = [
    t ? tuile(pictoTaille(t), "", echapper(t.mesure || "taille")) : "",
    p ? tuile(pictoPoids(p), "", "poids") : "",
    ...(typeof elementsEnsemble === "function" ? elementsEnsemble(e) : []).map(x => tuile(x.dessin, x.texte, echapper(minuscule(x.libelle))))
  ].filter(Boolean);
  // R282 : dans la Rencontre en trois temps, « À ne pas confondre » est sur la carte (plus un écran à part)
  const avecConfusion = !!(session && session.physique && session.focus === e && typeof RENCONTRE_TROIS_TEMPS !== "undefined" && RENCONTRE_TROIS_TEMPS);
  const rp = typeof blocReperes === "function" ? blocReperes(e, { sansOnglets: true, sansTitre: true, confusion: avecConfusion }) : "";
  const formes = typeof blocFormesNettes === "function" ? blocFormesNettes(e) : "";   // étape R253 (36.34) : « Ses autres formes »
  return `<div class="carte-bravo${formes ? " avec-formes" : ""}"><p class="cb-titre">Pour ${pe(e).la} reconnaître</p>`
    + (tuiles.length ? `<p class="cb-sous">Sa silhouette</p><div class="cb-tuiles">${tuiles.join("")}</div>` : "")
    + (rp ? `<p class="cb-sous">Ses repères</p>${rp}` : "") + formes + `</div>`;
}

function presenterEspece(espece) {
  session.presentee = true;
  marquerVue(espece);
  // Étape 151 : le nom est montré, mais pas encore trouvé ; la ligne « Nom » attend la photo de la fin
  if (session.postit && !session.photoALEntree) {   // R358 : trouvée à l'entrée, la ligne reste « trouvée »
    const ligne = lignePostit(IDENTIFICATION);
    ligne.etat = "presentee"; ligne.valeur = espece.nom_courant; ligne.ecrit = true;   // étape 160 : écrit, mais pas encore trouvé
    dessinerPostit();
  }
  sauvegarder();
  enTete(espece, true, true);                                   // la photo et, cette fois, le nom
  // Étape 160 : une vraie transition. Le nom se révèle en douceur (« C'est la marmotte des Alpes. »),
  // puis les traits arrivent un à un, puis le bouton. Le carnet écrit le nom à l'encre grise (présentée, pas trouvée).
  const titre = document.getElementById("nom");
  titre.textContent = `C'est ${nomAvecArticle(espece)}.`;
  titre.classList.remove("revele"); void titre.offsetWidth; titre.classList.add("revele");
  document.getElementById("famille").classList.remove("cache");
  // Les traits visibles de niveau 1 (le portrait physique), pris au hasard
  // Étape 161 : jusqu'à 6 traits. D'abord ceux de niveau 1, puis de niveau 2 s'il en faut, et seulement
  // ceux qui se VOIENT sur la photo (pas la pupille ni les dents : « avecPhoto » = ne se voit pas)
  const visibles = questionsPossibles(espece).filter(q => q.format === "picto" && !q.avecPhoto && q.niveau <= 2);
  let traits = [...melanger(visibles.filter(q => q.niveau === 1)), ...melanger(visibles.filter(q => q.niveau === 2))].slice(0, TRAITS_PRESENTES);
  // Étape R190 (carte d'identité, choix E d'Aubin) : quand l'espèce a ses repères de terrain, la carte garde la taille, le poids
  //   et l'ensemble (couleur, aspect…), puis les repères ; les autres traits laissent la place (pas de lourdeur à lire).
  const blocRp = typeof blocReperes === "function" ? blocReperes(espece, { arrivee: 1.3, titre: "Ses repères" }) : "";
  if (blocRp && typeof TRAITS_ENSEMBLE !== "undefined") traits = traits.filter(q => TRAITS_ENSEMBLE.includes(q.champ)).slice(0, 2);
  session.presentes = traits.map(q => q.champ);
  noterMontrees(espece, [tailleRencontre(espece) ? "taille_max_cm" : "", poidsRencontre(espece) ? "poids_max_kg" : "", ...session.presentes]);   // R270 (n° 17)
  const lignes = traits.map(q => {
    const v = valeurDe(espece, q);
    const texte = q.affichageFiche ? q.affichageFiche(espece, v) : majuscule(v);
    const dessin = q.sansImage ? "" : dessinReponse(q.colonnePicto, v);
    return `<li><span class="picto">${dessin}</span><span><small>${q.libelle}</small>${texte}</span></li>`;
  }).map((li, i) => li.replace("<li>", `<li class="trait-arrive" style="animation-delay:${0.88 + 0.18 * i}s">`)).join("");   // étape 160 : un à un
  const taille = ligneTaille(espece, ` style="animation-delay:.7s"`).replaceAll('class="trait-taille', 'class="trait-arrive trait-taille');   // étape 310 : la taille d'abord ; R168 : et le poids
  const zone = document.getElementById("reponses");
  zone.className = "";
  // Étape R253 (36.34) : ses autres formes nettement différentes, après les repères (la question sur l'une d'elles viendra ensuite)
  const formesP = typeof blocFormesNettes === "function" ? blocFormesNettes(espece, { classe: "trait-arrive", style: `animation-delay:${blocRp ? 2.3 : 1.2}s` }) : "";
  if (formesP && typeof noterFormeMontree === "function") noterFormeMontree(espece);
  zone.innerHTML = `<div class="presentation"><p class="trait-arrive" style="animation-delay:.5s">Pour ${pe(espece).la} reconnaître :</p><ul class="traits-presentation">${taille}${lignes}</ul>${blocRp}${formesP}</div>`;
  const suivant = document.getElementById("suivant");
  suivant.textContent = "Observer de plus près →";
  // le bouton n'arrive qu'une fois les traits posés (on ne saute pas la présentation par mégarde)
  suivant.classList.add("cache");
  setTimeout(() => { if (session && session.presentee && enCours && enCours.champ === OUVERTURE) suivant.classList.remove("cache"); },
             Math.min(900, (blocRp ? 1.3 + 0.18 * 5 : 0.88 + 0.18 * traits.length) * 1000 + 300));   // R270 (test du 19/11, n° 26) : 0,9 s au plus (avant : 2 à 3 s sans rien à toucher) ; assez pour ne pas sauter l'écran par mégarde
  // Étape 161 : une question bonus, à la fin de la Rencontre, sur l'un de ces traits (de mémoire, sans la photo)
  if (traits.length && !session.bonusPrevu) { session.bonusPrevu = true; session.total = session.total + 1; }
}

// L'écran de fin : l'espèce, son statut, et sa fiche qui se remplit (ce qui était trouvé + le gain)
function afficherFicheSession(s) {
  const zone = document.getElementById("fiche-session");
  zone.innerHTML = "";
  if (!s.focus) return;
  const espece = s.focus;
  const champs = champsDe(espece);
  const trouvees = champs.filter(c => nbBonnes(espece, c) >= 1).length;
  const gain = trouvees - s.ficheAvant;
  const niveau = niveauTermine(espece);
  const medaille = niveau && !s.expedition ? dessinMedaille(MEDAILLES[palierCarnet(niveau)], palierCarnet(niveau)) : "";   // R363 (palier affiché)   // étape R130 : pas de médaille dans une expédition
  // Étape R287 (1B, 3A) : le même mot que la fiche ; une photo pas encore reconnue est dite à part
  const etat = estReconnue(espece) ? `${typeof motCarnet === "function" ? motCarnet(espece, niveau) : "Dans votre carnet"}${estIdentifiee(espece) ? "" : " · sa photo reviendra"}`
             : `Pas encore dans votre carnet : ${pe(espece).elle} reviendra`;
  zone.style.setProperty("--couleur-classe", classeDe(espece).couleur);
  zone.innerHTML = `
    <div class="fiche-session-haut">
      <div class="photo">${celluleImage(espece, true)}</div>
      <div class="fiche-session-texte">
        <strong>${espece.nom_courant}</strong>
        <small>${etat}${s.revision ? " · révision" : ""}</small>
        <small class="compte-fiche">Sa page : ${trouvees} / ${champs.length}${gain > 0 ? ` · <b>${gain} de plus</b>` : ""}</small>
      </div>
      <div class="fiche-session-medaille">${medaille}</div>
    </div>
    ${dessinJaugeGain(s.ficheAvant, gain, champs.length)}
    ${blocFaitInsolite(espece)}${ficheRecap(espece)}`;
  // Étape R246 (36.31) : sans question « Étonnant » dans cette Rencontre, l'anecdote gagnée (une seule fois) dans « Le saviez-vous ? »
  if (!s.saviezMontre && typeof anecdoteAMontrer === "function") {
    const a = anecdoteAMontrer(espece);
    // Étape R265 (40.12, 6A) : plus de fenêtre ; l'anecdote s'écrit sur l'écran de fin, dans l'encadré « Le saviez-vous ? »
    if (a && typeof SAVIEZ_VOUS_FENETRE !== "undefined" && !SAVIEZ_VOUS_FENETRE) { s.saviezMontre = true; noterAnecdoteVue(a.cle);
      document.getElementById("fiche-session").insertAdjacentHTML("beforeend", `<div class="fait-insolite"><span class="fi-ico" aria-hidden="true">!</span>
        <div><small>Le saviez-vous ?</small><p>${a.texte}</p></div></div>`); }
    else if (a) { s.saviezMontre = true; noterAnecdoteVue(a.cle); setTimeout(() => ouvrirSaviezVous({ espece, fait: a.texte }), 700); }
  }   // étape R101 (Revoir 10) : le fait insolite avant « Pour reconnaître… » ; étape 159 : le compte passe sous le nom, la barre suit la photo ; étape 310 : la fiche récap
}
// Étape 310 (retour de l'utilisateur, 27/10) : à la fin de la Rencontre, une petite fiche « Pour la reconnaître »,
// avec les pictos : la taille, puis ses traits d'allure les plus parlants (ceux de l'étape 1 des expéditions, traitsAllure),
// ou, à défaut, les traits visibles de la présentation.
const TRAITS_RECAP = 4;
// Étape 335 (Revoir 8, choix E1) : le fait insolite, juste après la rencontre d'une espèce.
//   Il reprend les anecdotes vérifiées (Données\anecdotes.xlsx → ANECDOTES, 2 sources + vérification à l'aveugle) :
//   la plus récente débloquée par la médaille. Il se retrouve ensuite sur la page de l'espèce (« Le saviez-vous ? »).
function blocFaitInsolite(espece) {
  return "";   // étape R246 (36.31) : plus d'encadré « Fait insolite » à la fin ; le fait passe dans la fenêtre « Le saviez-vous ? »
  if (!estIdentifiee(espece) || typeof anecdotesGagnees !== "function") return "";
  const a = anecdotesGagnees(espece)[0];
  if (!a) return "";
  return `<div class="fait-insolite"><span class="fi-ico" aria-hidden="true">!</span>
    <div><small>Fait insolite</small><p>${a.texte}</p></div></div>`;
}
function ficheRecap(espece) {
  let champs = typeof traitsAllure === "function" ? traitsAllure(espece) : [];
  if (!champs.length) champs = questionsPossibles(espece).filter(q => q.format === "picto" && !q.avecPhoto && q.niveau <= 2).map(q => q.champ);
  const traits = champs.map(c => QUESTIONS.find(q => q.champ === c)).filter(Boolean).slice(0, TRAITS_RECAP);
  const lignes = traits.map(q => {
    const v = valeurDe(espece, q);
    if (!estRenseigne(v) || v === "NA") return "";
    const texte = q.affichageFiche ? q.affichageFiche(espece, v) : majuscule(v);
    const dessin = q.sansImage || q.format !== "picto" ? "" : dessinReponse(q.colonnePicto, v);
    return `<li><span class="picto">${dessin}</span><span><small>${q.libelle}</small>${texte}</span></li>`;
  }).join("");
  const taille = ligneTaille(espece);
  // Étape R190 : la même carte qu'au début (taille, poids, repères), plus la ligne « À ne pas confondre » (seulement à la fin)
  const blocRp = typeof blocReperes === "function" ? blocReperes(espece, { fin: true }) : "";
  if (blocRp) return `<div class="fiche-recap"><p class="fiche-recap-titre">Pour reconnaître ${nomAvecArticle(espece)}</p>
    <ul class="traits-presentation recap">${taille}</ul>${blocRp}</div>`;
  if (!taille && !lignes) return "";
  return `<div class="fiche-recap"><p class="fiche-recap-titre">Pour reconnaître ${nomAvecArticle(espece)}</p>
    <ul class="traits-presentation recap">${taille}${lignes}</ul></div>`;
}

// ==================================================================
// 11 quinquies. LA RARETÉ DES ESPÈCES (gardée de l'ancienne Apparition, étape 44)
// ==================================================================
// La rareté (colonne rarete_observation du tableur) : son rang (1 à 3), et son
// "poids" dans le tirage. Une espèce commune a 3 fois plus de chances d'apparaître qu'une rare.
const RARETES = { "Commun": { points: 1, poids: 3 }, "Peu commun": { points: 2, poids: 2 }, "Rare": { points: 3, poids: 1 } };

// Tirer "combien" espèces dans une liste, les plus communes ayant plus de chances de sortir
function tirerSelonRarete(liste, combien) {
  const reste = liste.slice(), tirees = [];
  while (tirees.length < combien && reste.length) {
    const poids = reste.map(e => (RARETES[e.rarete_observation] || RARETES["Peu commun"]).poids);
    let alea = Math.random() * poids.reduce((a, b) => a + b, 0);       // un point au hasard sur la "roue"
    let rang = 0;
    while (alea >= poids[rang]) { alea = alea - poids[rang]; rang = rang + 1; }
    tirees.push(reste.splice(rang, 1)[0]);
  }
  return tirees;
}

// La pastille de rareté : le mot seul, "Commun", "Peu commun" ou "Rare" (doré pour une espèce rare).
// Rien si la case du tableur est vide.
// Étape 206 (maquette C3-A, 18/10) : un ruban en haut à gauche de la photo — doré « ★ Rare », gris « Peu commun » ;
//   rien pour une espèce commune (moins de bruit).
function dessinRarete(espece) {
  if (typeof RARETE_R288 !== "undefined" && RARETE_R288) return "";   // étape R288 (1A) : plus de ruban sur la photo, un petit mot sous le nom (32_rarete.js)
  const r = RARETES[espece.rarete_observation];
  if (!r || r.points === 1) return "";
  return `<span class="rarete ruban${r.points === 3 ? " rare" : ""}">${r.points === 3 ? "★ Rare" : "Peu commun"}</span>`;
}

function estRare(espece) { return espece.rarete_observation === "Rare"; }

// ---- Étape R277 (20/11, Notion 37.04 ; choix 5B d'Aubin) : « Une rencontre rare » ----
//   Le seuil : la colonne rarete_observation n'a que trois valeurs (Commun, Peu commun, Rare) ; « rare » = la valeur « Rare »
//   (142 espèces sur 723). À la fin de la Rencontre où une espèce rare entre au carnet, l'écran de fin le dit dans un encart
//   (à la place de « Vous la reconnaissez désormais. »), avec le son d'un badge et quelques étoiles. Une seule fois par espèce,
//   sans hasard et sans gain en plus. RENCONTRE_RARE = false : la fin de Rencontre d'avant.
const RENCONTRE_RARE = true;
const PHRASE_RENCONTRE_RARE = "Une espèce rare à observer dans la nature. Elle est maintenant dans votre carnet.";
function rencontreRare(s) {
  return !!(RENCONTRE_RARE && s && s.focus && s.dejaAuCarnet === false && estRare(s.focus) && estReconnue(s.focus));
}
function htmlRencontreRare(s) {
  if (!rencontreRare(s) || (typeof RARETE_R288 !== "undefined" && RARETE_R288)) return "";   // R288 (5D, 6D) : la carte « article » et l'encadré « Pourquoi » le remplacent
  const n = ESPECES.filter(e => estRare(e) && estReconnue(e)).length;
  return `<div class="rft-rare"><div class="rr-tete"><span class="rr-etiq">Une rencontre rare</span>`
    + `<span class="rr-compte" title="Espèces rares dans votre carnet"><b>${nombre(n)}</b> rare${n > 1 ? "s" : ""} au carnet</span></div>`
    + `<p class="rr-phrase">${PHRASE_RENCONTRE_RARE}</p></div>`;
}
// Le petit moment de fête (une fois) : le son d'un badge et quelques étoiles autour de l'encart
function feterRencontreRare(s) {
  if (typeof RARETE_R288 !== "undefined" && RARETE_R288) {   // étape R288 (5D) : une carte « article » au centre, une fois par espèce
    if (rencontreRare(s) && !s.rareFetee && !s.tresor && typeof feterArticleRare === "function") { s.rareFetee = true; feterArticleRare(s.focus); }
    return;
  }
  if (!rencontreRare(s) || s.rareFetee) return;
  const z = document.querySelector("#fin-session .rft-rare");
  if (!z) return;
  s.rareFetee = true;
  jouerSon("badge");
  if (typeof animationsReduites === "function" && animationsReduites()) return;
  setTimeout(() => { const c = z.getBoundingClientRect(); if (c.width) envolEtoiles(c.left + c.width / 2, c.top + 10, 8); }, 350);
}

// ---- Étape R278 (20/11, Notion 37.01 ; choix 2A d'Aubin, maquette écran 1) : « l'espèce rejoint son carnet » ----
//   À la fin de la Rencontre où une espèce entre au carnet (la première fois seulement), un encart montre la rangée de sa
//   famille : ses dernières espèces rencontrées, une place vide au bout, et le compte (« Oiseaux · 12 »). Un instant après,
//   la photo de l'espèce se réduit en vignette et va se poser dans la place vide ; le compte monte (« 13 », « +1 »),
//   avec un petit son de bois. Un seul mouvement d'environ 1 s, pas d'étoiles. Si l'appareil demande moins d'animations,
//   rien ne bouge : l'encart s'affiche directement rempli, sans son. CARNET_FIN_RENCONTRE = false : la fin d'avant.
//   L'écran de fin doit tenir sans défiler : sur téléphone, si la place manque, la photo du haut raccourcit un peu,
//   puis l'encart passe sur une seule ligne (ajusterFinRencontre).
const CARNET_FIN_RENCONTRE = true;
const VIGNETTES_CARNET = 4;
const PHRASE_RARE_COURTE = "Une espèce rare à observer dans la nature.";   // la suite de la phrase (« Elle est maintenant dans votre carnet ») : la rangée la montre                 // les espèces de la famille montrées avant la nouvelle, au plus
function entreeAuCarnet(s) {
  return !!(CARNET_FIN_RENCONTRE && s && s.focus && s.dejaAuCarnet === false && estReconnue(s.focus));
}
// Étape R280 (44.04, choix 4A du 21/11) : la toute première espèce reconnue d'une famille est annoncée (« Votre premier oiseau ») :
//   les espèces offertes au départ ne comptent pas, la rangée est donc vide ce jour-là, et le « 1 » se comprend sans explication.
const PREMIER_DE_FAMILLE = { Mammiferes: "Votre premier mammifère", Oiseaux: "Votre premier oiseau", Amphibiens: "Votre premier amphibien",
  Reptiles: "Votre premier reptile", Poissons: "Votre premier poisson", Insectes: "Votre premier insecte", Crustaces: "Votre premier crustacé",
  Mollusques: "Votre premier mollusque" };
function premierDeFamille(cle) { return PREMIER_DE_FAMILLE[cle] || "La première de sa famille"; }
function htmlRejointCarnet(s, phrase) {   // phrase : « Vous la reconnaissez désormais. », posée en tête de l'encart (elle n'est pas dite deux fois)
  if (!entreeAuCarnet(s)) return "";
  const e = s.focus, cl = classeDe(e), cle = e.onglet;
  // Étape R287 (1B) : la Rencontre est faite, la photo pas encore reconnue : elle entre quand même au carnet, et on dit pourquoi
  if (!estIdentifiee(e)) phrase = `${pe(e).Elle} entre dans votre carnet. Sa photo reviendra : vous ${pe(e).la} reconnaîtrez une prochaine fois.`;
  const fam = ESPECES.filter(x => x.onglet === cle && estReconnue(x));
  const n = fam.length, quand = x => (progression[x.nom_courant] && progression[x.nom_courant].decouverteLe) || 0;
  const avant = fam.filter(x => x !== e && estRenseigne(x.photo)).sort((a, b) => quand(b) - quand(a)).slice(0, VIGNETTES_CARNET).reverse();
  const fixe = (typeof animationsReduites === "function" && animationsReduites()) || !!s.carnetAnime;   // rien ne bouge (ou déjà fait : écran refait)
  const vig = x => `<span class="rc-vig">${imgMini(photoEsp(x), x.nom_courant)}</span>`;
  // Une espèce rare (R277, 37.04) : l'encart « Une rencontre rare » et celui du carnet n'en font qu'un (sinon l'écran défilerait)
  const rare = rencontreRare(s) && !(typeof RARETE_R288 !== "undefined" && RARETE_R288), nr = rare ? ESPECES.filter(x => estRare(x) && estReconnue(x)).length : 0;   // R288 : plus d'étiquette « Une rencontre rare » ici
  if (rare) phrase = PHRASE_RARE_COURTE;
  return `<div class="rft-carnet${rare ? " rft-rare" : ""}${fixe ? " rc-fini" : ""}" style="--couleur-classe:${cl.couleur}" data-n="${n}">`
    + (rare ? `<div class="rr-tete"><span class="rr-etiq">Une rencontre rare</span>`
            + `<span class="rr-compte" title="Espèces rares dans votre carnet"><b>${nombre(nr)}</b> rare${nr > 1 ? "s" : ""} au carnet</span></div>` : "")
    + (phrase ? `<p class="rc-phrase">${phrase}</p>` : "")
    + `<div class="rc-bas"><div class="rc-rangee">${avant.map(vig).join("")}<span class="rc-vig rc-place">${imgMini(photoEsp(e), e.nom_courant)}</span></div>`
    + `<div class="rc-compte"><span class="rc-etiq${n === 1 ? " rc-premier" : ""}">${n === 1 ? premierDeFamille(cle) + " !" : "Dans votre carnet"}</span>`   // R280 (44.04, 4A)
    + `<span class="rc-fam">${echapper(cl.nom)} · <b class="rc-n">${nombre(fixe ? n : n - 1)}</b> <span class="rc-plus" aria-hidden="true">+1</span></span></div></div>`
    + htmlNotesFin(s, true) + `</div>`;   // R347 : les notes de terrain s'écrivent dans l'encart, sous la rangée
}
// ---- Étape R347 (choix 2A de « Carnet · série 1 », forme choisie par Aubin le 28/11 : « A · Dans l'encart ») ----
//   En fin de Rencontre, les notes de terrain de cette partie s'écrivent sur la page, sous les yeux du joueur : dans l'encart
//   du carnet (sous la rangée des vignettes, une fois la photo posée), ou seules au même endroit quand l'espèce était déjà
//   au carnet. Une ou deux lignes, comme sur la page (« ✎ 28 nov. · Lac d'Annecy · première rencontre », puis « Reconnu par
//   les indices ») ; elles s'écrivent de gauche à droite en environ 1,5 s (rien à attendre : le bouton de la suite est déjà là).
//   Dessous, « Voir sa page › » ouvre la page de l'espèce ; son « ← » ramène à l'expédition (Continuer les Rencontres) ;
//   « Compléter sa page » est sur la page. Animations réduites (ou écran refait) : les lignes sont là d'emblée.
const NOTES_FIN_RENCONTRE = true;
let retourPageSuivant = null;   // { texte, action } : le « ← » de la prochaine page ouverte (06, afficherPageEspece)
function noteDeLaRencontre(s) {
  if (!s || !s.focus || typeof histoireEspece !== "function") return null;
  // R377 : le même lieu que la note écrite (lieuNoteSession, 39)
  const lieu = typeof lieuNoteSession === "function" ? lieuNoteSession(s) : s.expedition ? s.expedition.id : s.cadre, jour = typeof jourNote === "function" ? jourNote() : 0;
  const l = notesTerrain[s.focus.nom_courant] || [];
  const brute = l.find(n => n[0] === jour && n[1] === lieu && (n[2] === "R" || n[2] === "V"));
  if (!brute) return null;
  const k = l.slice().sort((a, b) => a[0] - b[0]).indexOf(brute);   // (histoireEspece garde le même ordre)
  return histoireEspece(s.focus)[k] || null;
}
function htmlNotesFin(s, dansEncart) {
  if (!NOTES_FIN_RENCONTRE || !s || !s.focus || !(s.expedition || s.cadre)) return "";
  const n = noteDeLaRencontre(s);
  if (!n) return "";
  const fixe = (typeof animationsReduites === "function" && animationsReduites()) || !!s.notesEcrites;
  const attente = dansEncart && !(typeof animationsReduites === "function" && animationsReduites()) && !s.carnetAnime ? 1.5 : 0.3;   // après la photo posée
  const ligne = (t, k) => `<span class="nf-ligne" style="--nf-delai:${(attente + k * 0.8).toFixed(1)}s">${t}</span>`;
  // Étape R355 (2A) : sous les notes, la question qui reste (43) ; elle s'écrit après elles
  const qqr = typeof htmlQuestionQuiResteFin === "function"
    ? htmlQuestionQuiResteFin(s.focus, s).replace('<p class="qqr-fin">', `<p class="qqr-fin nf-ligne" style="--nf-delai:${(attente + (n.detail ? 2 : 1) * 0.8).toFixed(1)}s">`) : "";
  return `<div class="nf-notes${dansEncart ? "" : " nf-seules"}${fixe ? " nf-fini" : ""}">`
    + `<p class="nf-texte"><span class="nf-crayon" aria-hidden="true">✎</span>`
    + ligne(`${dateCourteNote(n)} · <b>${echapper(n.lieuTexte || n.territoire)}</b> · ${echapper(n.quoi)}`, 0)
    + (n.detail ? ligne(echapper(n.detail), 1) : "") + `</p>`
    + qqr
    + `<button type="button" class="nf-page" data-nf-page${qqr ? " data-nf-qqr" : ""}>Voir sa page <span aria-hidden="true">›</span></button></div>`;   // R386 : plus « Trouver la réponse dans sa page » (on y répond au Carnet)
}
// Après la construction de l'écran de fin : les lignes sont notées « écrites » (un écran refait ne les réécrit pas),
//   et « Voir sa page » est branché
function brancherNotesFin(s) {
  if (!s || !s.focus) return;
  const x = s.expedition ? expeditionParId(s.expedition.id) : null;
  for (const b of document.querySelectorAll("#fin-session [data-nf-page]")) b.onclick = () => {
    if (typeof arreterCri === "function") arreterCri();
    if (x) {
      const aller = () => { session = null; ouvrirExpedition(x); window.scrollTo(0, 0); };
      retourPageSuivant = { texte: `← ${x.titre}`, action: aller };
      if (typeof pileRetour !== "undefined") pileRetour.push({ vue: "expedition", cle: "exp|" + x.id, y: 0, aller });   // le retour du téléphone aussi
    }
    session = null;
    ouvrirPageEspece(s.focus);
    window.scrollTo(0, 0);
    if (b.hasAttribute("data-nf-qqr") && typeof allerQuestionQuiReste === "function") allerQuestionQuiReste();   // R357 : la page s'ouvre sur la question qui reste
  };
  const notes = [...document.querySelectorAll("#fin-session .nf-notes:not(.nf-fini)")];
  if (!notes.length) return;
  s.notesEcrites = true;
  // une fête au centre (« Une rencontre rare »…) cache l'écran : l'écriture attend qu'elle soit fermée, pour être vue
  //   (une fête s'ouvre un quart de seconde après l'écran : on regarde après 450 ms ; d'ici là, l'écriture n'a pas commencé)
  const fete = () => !!document.querySelector("#carte-fete.on") || (typeof feteOuverte !== "undefined" && feteOuverte)
    || (typeof fileFetes !== "undefined" && fileFetes.length > 0);
  const attendre = () => {
    if (!notes[0].isConnected) return;
    const f = fete();
    for (const n of notes) n.classList.toggle("nf-attente", f);
    if (f) setTimeout(attendre, 300);
  };
  for (const n of notes) n.classList.add("nf-attente");
  setTimeout(attendre, 450);
}
// Le mouvement : une copie de la photo part de sa place et se pose dans la case vide de la rangée
function lancerRejointCarnet(s) {
  const fin = document.getElementById("fin-session");
  const z = fin && [...fin.querySelectorAll(":scope > .resume-fin-tel")].find(r => r.getClientRects().length);
  const carte = z && z.querySelector(".rft-carnet");
  if (!carte || carte.classList.contains("rc-fini") || carte.dataset.lance) return;
  carte.dataset.lance = "oui";
  s.carnetAnime = true;                              // un écran refait (téléphone tourné…) ne rejoue pas le mouvement
  const place = carte.querySelector(".rc-place"), source = z.querySelector(".rft-grande img, .rft-espece img, .tr-photo img");   // R381 : la photo de fond (44_pages_terrain.js)
  const finir = () => {
    carte.classList.add("rc-fini");
    const b = carte.querySelector(".rc-n"); if (b) b.textContent = nombre(Number(carte.dataset.n));
    try { jouerSon("carnet"); } catch (err) { /* pas de son : tant pis */ }
  };
  if (!place || !source || typeof Element.prototype.animate !== "function") { finir(); return; }
  const partir = () => {
    if (!carte.isConnected) return;
    // une fête au centre (« Expédition terminée »…) cache l'écran : le mouvement attend qu'elle soit fermée, pour être vu
    if (document.querySelector("#carte-fete.on") || (typeof feteOuverte !== "undefined" && feteOuverte)) { setTimeout(partir, 300); return; }
    if (!carte.getClientRects().length) { finir(); return; }
    const a = source.getBoundingClientRect(), b = place.getBoundingClientRect();
    if (!a.width || !b.width) { finir(); return; }
    const vol = document.createElement("img");
    vol.className = "rc-vol"; vol.alt = ""; vol.src = source.currentSrc || source.src;
    z.appendChild(vol);                              // dans le résumé : il part avec lui si l'on quitte l'écran
    const o = vol.getBoundingClientRect();           // le point d'origine réel (au cas où un parent décale l'élément)
    const pos = (r, rayon) => ({ left: `${r.left - o.left}px`, top: `${r.top - o.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: rayon });
    const anim = vol.animate([pos(a, "12px"), pos(b, "8px")], { duration: 950, easing: "cubic-bezier(.45,.05,.3,1)", fill: "forwards" });
    anim.onfinish = () => { finir(); setTimeout(() => vol.remove(), 60); };
  };
  setTimeout(partir, rencontreRare(s) ? 1100 : 500);   // une rencontre rare : après son petit moment (son, étoiles)
}
// Sur téléphone, la photo raccourcit pour que l'écran de fin tienne si possible sans défiler (R280 : l'encart ne se resserre plus)
// Les vignettes qui ne tiennent pas en entier sont retirées (les plus anciennes, à gauche) : jamais une photo coupée
function rangerVignettesCarnet() {
  for (const r of document.querySelectorAll("#fin-session .rft-carnet .rc-rangee")) {
    if (!r.getClientRects().length) continue;
    const ecart = parseFloat(getComputedStyle(r).columnGap) || 0;
    const large = () => [...r.children].reduce((t, c) => t + c.getBoundingClientRect().width + ecart, -ecart);
    let v = r.querySelector(".rc-vig:not(.rc-place)");
    while (v && large() > r.clientWidth + 0.5) { const suite = v.nextElementSibling; v.remove(); v = suite && !suite.classList.contains("rc-place") ? suite : null; }
  }
}
function ajusterFinRencontre() {
  rangerVignettesCarnet();
  const fin = document.getElementById("fin-session");
  const z = fin && fin.querySelector(":scope > .resume-fin-tel:not(.rft-ordi)");
  const carte = z && z.querySelector(".rft-carnet"), bouton = z && z.querySelector(".rft-principal.rft-fixe");
  if (!carte || !bouton || !z.getClientRects().length) return;
  const depasse = () => document.documentElement.scrollHeight - window.innerHeight;   // > 0 : la page défilerait
  let d = depasse();
  if (d <= 0) return;
  const photo = z.querySelector(".rft-grande");
  if (photo) {
    const h = photo.getBoundingClientRect().height, mini = 104;
    if (h > mini) { photo.style.height = `${Math.max(mini, h - d)}px`; d = depasse(); }
  }
  // Étape R280 (44.04, choix 3B du 21/11) : plus de mode « compact » qui cachait les espèces d'avant (sur un téléphone de 360 px,
  //   il ne restait qu'une image). Les vignettes gardent leur taille ; s'il manque encore un peu de place, la page défile.
}

// Étape 206 (maquette C3-C) : gagner une espèce RARE est un grand moment (carte au centre) ; sinon, la vignette du coin
function annoncerNouvelleEspece(espece, detail) {
  const pop = { couleur: classeDe(espece).couleur, image: celluleImage(espece, true),
                etiquette: estRare(espece) ? "★ Nouvelle espèce rare" : "Nouvelle espèce", titre: espece.nom_courant, detail, rare: estRare(espece) };
  // Étape R277 (37.04) : dans une Rencontre, une espèce rare est marquée à la FIN de la Rencontre (plus de carte en plein milieu)
  if (estRare(espece) && RENCONTRE_RARE && typeof session !== "undefined" && session && session.focus === espece && session.dejaAuCarnet === false) return;
  // Étape R278 (37.01) : de même pour toute espèce, l'entrée au carnet se voit à la fin de la Rencontre (l'encart de la famille)
  if (CARNET_FIN_RENCONTRE && typeof session !== "undefined" && session && session.focus === espece && session.dejaAuCarnet === false) return;
  // Étape R314 (Notion 53.08, note 8 du 25/11 au soir) : une espèce déjà au carnet par sa Rencontre (R287, 1B : photo pas
  //   encore reconnue) dont on reconnaît ensuite la photo (« Essayer à nouveau cette question », Me tester, Coup d'œil) n'est
  //   pas une nouvelle espèce : pas de seconde fête d'entrée au carnet, une simple bulle.
  const dejaAuCarnet = typeof rencontreesSansPhoto === "function" && rencontreesSansPhoto() && rencontreesSansPhoto().has(espece.nom_courant);
  if (dejaAuCarnet) { afficherBulle(`✦ ${espece.nom_courant} : photo reconnue`); return; }
  if (!estRare(espece)) {                              // étape 212 (Revoir 2) : la même fenêtre au centre que les badges
    feter({ etiquette: "Nouvelle espèce", titre: espece.nom_courant, detail: majuscule(detail), son: null, pop,
            visuel: visuelEspece(espece, classeDe(espece).couleur) });
    return;
  }
  if (typeof RARETE_R288 !== "undefined" && RARETE_R288 && typeof feterArticleRare === "function") { feterArticleRare(espece); return; }   // R288 (5D)
  feter({ etiquette: "Une rencontre rare", titre: espece.nom_courant,   // R277 (37.04) : les mêmes mots qu'en fin de Rencontre
          detail: PHRASE_RENCONTRE_RARE, son: "badge", pop,
          visuel: visuelEspece(espece, "or") });
}

// La même information, en une ligne de texte, pour la fiche détaillée de l'encyclopédie
function ligneRarete(espece) {
  if (!RARETES[espece.rarete_observation]) return "";
  return `<p class="carac"><span>Rareté :</span> ${espece.rarete_observation}</p>`;
}

// Étape M3 (06/11) : sur téléphone, après une réponse, la page remonte juste assez pour montrer
// l'explication et le bouton « Question suivante » (sur ordinateur, rien ne change : R138 les range à droite).
(function suiteVisibleSurTelephone() {
  const suivant = document.getElementById("suivant");
  if (!suivant || !window.matchMedia || typeof MutationObserver === "undefined") return;
  const telephone = window.matchMedia("(max-width: 760px)");
  // Étape R234 (note 16 du 15/11) : plus de défilement par à-coups. Le bouton fixé en bas est toujours visible : la page
  //   ne bouge que si une explication écrite est cachée, une seule fois, en douceur, jusqu'au bas de cette explication
  //   (sans jamais faire sortir son haut de l'écran). Avant : deux défilements, et un défilement inutile quand il n'y avait
  //   rien à lire (la page descendait pour montrer « Quitter » et le vide dessous).
  let attente = null;
  const montrerSuite = () => {
    if (!telephone.matches || suivant.classList.contains("cache") || !suivant.getClientRects().length) return;   // (offsetParent vaut null pour un bouton fixé)
    const fixe = getComputedStyle(suivant).position === "fixed";
    const retour = document.getElementById("retour");
    const aLire = retour && retour.offsetParent && retour.textContent.trim();
    const cible = fixe ? (aLire ? retour : null) : suivant;
    if (!cible) return;
    // Étape R280 (44.01) : bouton fixé en bas → un seul mouvement doux, qui amène le verdict sous la photo (31_sous_le_pouce.js)
    if (fixe && typeof descendreVersVerdict === "function") { descendreVersVerdict(retour, suivant.getBoundingClientRect().top - 12); return; }
    const limite = fixe ? suivant.getBoundingClientRect().top - 12 : window.innerHeight;
    const r = cible.getBoundingClientRect();
    const dy = Math.min(r.bottom + 12 - limite, r.top - 12);          // jusqu'au bas de l'explication, son haut reste visible
    if (dy > 4) window.scrollBy({ top: dy, behavior: "smooth" });
  };
  new MutationObserver(() => { clearTimeout(attente); attente = setTimeout(montrerSuite, 350); })   // une seule fois, quand l'explication est écrite
    .observe(suivant, { attributes: true, attributeFilter: ["class"] });
})();

// Étape M15 (07/11/2026, choix d'Aubin : « B avec Continuer plutôt que Question suivante ») : sur téléphone, le bouton
// qui mène à la question suivante s'appelle « Continuer » (« Voir le résultat » et les autres annonces gardent leur texte).
(function continuerSurTelephone() {
  const suivant = document.getElementById("suivant");
  if (!suivant || !window.matchMedia || typeof MutationObserver === "undefined") return;
  const telephone = window.matchMedia("(max-width: 760px)");
  const renommer = () => {
    if (telephone.matches && /^(Question|Rencontre|Espèce|Duel) suivante?\s*→?$/.test(suivant.textContent.trim())) suivant.textContent = "Continuer";
  };
  new MutationObserver(renommer).observe(suivant, { childList: true, characterData: true, subtree: true });
  renommer();
})();

// Étape M3 (06/11) : sur téléphone, à chaque nouvelle question, la page se place pour montrer la question et
// toutes ses réponses : en haut de la page si tout tient, sinon décalée juste ce qu'il faut (la question reste visible).
(function questionVisibleSurTelephone() {
  const reponses = document.getElementById("reponses"), suivant = document.getElementById("suivant");
  if (!reponses || !window.matchMedia || typeof MutationObserver === "undefined") return;
  const telephone = window.matchMedia("(max-width: 760px)");
  let attente = null;
  new MutationObserver(() => {
    if (!telephone.matches) return;
    clearTimeout(attente);
    attente = setTimeout(() => {
      if (!reponses.offsetParent || !reponses.children.length) return;
      if (suivant && !suivant.classList.contains("cache")) return;          // la réponse est déjà donnée
      const titre = [document.getElementById("nom"), document.getElementById("question")].find(el => el && el.offsetParent && el.textContent.trim());
      const bande = document.getElementById("vers-fiche");                 // étape R158 : la bande du bas ne doit pas cacher les réponses
      const hBande = bande && getComputedStyle(bande).display !== "none" ? bande.offsetHeight : 0;
      const y = window.scrollY, bas = reponses.getBoundingClientRect().bottom + y + 12 + hBande;
      const plafond = titre ? titre.getBoundingClientRect().top + y - 12 : bas;
      const cible = Math.max(0, Math.min(bas - window.innerHeight, plafond));
      if (Math.abs(cible - y) > 4) window.scrollTo(0, cible);
    }, 80);
  }).observe(reponses, { childList: true });
})();

// Étape R270 (19/11/2026, test du 19/11, n° 2) : sur ordinateur aussi, ce qu'il faut pour continuer reste à l'écran.
// Avant la réponse : la question et toutes ses réponses. Après : le verdict et le bouton de suite (« Question suivante → »,
// « La découvrir → »…). La page descend juste ce qu'il faut, une seule fois par question (on peut ensuite remonter librement) ;
// elle ne remonte jamais toute seule. En plus, le bouton de suite reste collé au bas de la fenêtre (style.css, bloc R270).
(function suiteVisibleSurOrdinateur() {
  const carte = document.getElementById("carte-rencontre"), reponses = document.getElementById("reponses"), suivant = document.getElementById("suivant");
  if (!carte || !reponses || !window.matchMedia || typeof MutationObserver === "undefined") return;
  const ordinateur = window.matchMedia("(min-width: 761px)");
  const visible = el => !!(el && el.offsetParent && !el.classList.contains("cache"));
  let attente = null, derniere = "";
  // Étape R358 (essai R357, Notion 56.02, choix A du 30/11) : la page ne bouge plus sous le doigt. Elle descend une seule fois,
  //   tout de suite, en réponse à un geste du joueur (le toucher ou la touche qui vient d'afficher la question ou la réponse) ;
  //   jamais plus tard (une photo qui finit de charger, un bouton qui apparaît après une pause : avant, la page descendait
  //   parfois une seconde après, et le toucher suivant tombait sur la réponse voisine). Le mouvement est immédiat, sans glissé.
  let geste = 0, gesteUtilise = -1;
  const noterGeste = () => { geste = performance.now(); };
  document.addEventListener("pointerdown", noterGeste, true);
  document.addEventListener("keydown", noterGeste, true);
  const placer = () => {
    if (!ordinateur.matches || !visible(carte)) { derniere = ""; return; }
    if (!geste || gesteUtilise === geste || performance.now() - geste > 700) return;   // R358 : une fois par geste, tout de suite
    const action = [suivant, ...carte.querySelectorAll("#reponses .fe-go, #reponses .bouton-annonce")].find(visible);
    if (!action && !reponses.children.length) return;
    const titre = [document.getElementById("nom"), document.getElementById("question")].find(el => visible(el) && el.textContent.trim());
    const signature = (action ? "suite" : "question") + "|" + (titre ? titre.textContent : "") + "|" + reponses.children.length;
    if (signature === derniere) return;
    derniere = signature;
    gesteUtilise = geste;
    const y = window.scrollY, bord = el => el.getBoundingClientRect();
    let bas = bord(action || reponses).bottom;
    // Étape R279 (test du 20/11, n° 2a) : un bouton collé en bas de l'écran (« Continuer » de l'écran « Sa vie ») est toujours
    //   « à l'écran » : c'est le bas du contenu qu'il faut amener au-dessus de lui (sinon la page ne descendait pas)
    if (action && /sticky|fixed/.test(getComputedStyle(action).position))
      bas = bord(reponses).bottom + (reponses.contains(action) ? 0 : bord(action).height + 8);
    const jns = document.getElementById("je-ne-sais-pas");
    if (!action && visible(jns)) bas = Math.max(bas, bord(jns).bottom);
    // Ce qui doit rester visible en haut : après la réponse, le verdict ; avant, la question
    const garde = action ? [...carte.querySelectorAll("#postit-suite .verdict, #retour")].find(el => visible(el) && el.textContent.trim()) : titre;
    const voulu = Math.min(bas + y + 16 - window.innerHeight, garde ? bord(garde).top + y - 12 : Infinity);
    if (voulu > y + 4) window.scrollTo({ top: voulu, behavior: "auto" });   // R358 : immédiat (avant : glissé)
  };
  new MutationObserver(() => { clearTimeout(attente); attente = setTimeout(placer, 120); })
    .observe(carte, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "data-repondu"] });
})();

// ==================================================================
// Étape R162 (08/11/2026, choix d'Aubin : maquette B « deux colonnes ») — sur ordinateur, la fin d'une Rencontre
// ordinaire tient dans un écran de 1366 × 768 : à gauche l'espèce et « Pour la reconnaître », à droite « À revoir »
// et les boutons ; familles, défis du jour et souvenirs repliés dans « Votre progression ». Le cadre « Espèces »
// (qui répétait l'espèce) est retiré. Le téléphone garde sa fin courte (M16), une expédition sa propre fin.
// ==================================================================
function finRencontreOrdinateur(s) {
  const fin = document.getElementById("fin-session"), carnet = document.getElementById("carnet-fin-session");
  if (!fin || !carnet) return;
  const actif = !!s && !s.expedition && !!s.focus && !(typeof surTelephone === "function" && surTelephone());
  fin.classList.toggle("fin-b", actif);
  if (!actif) return;
  const e = s.focus;
  // Étape R347 : les notes de terrain de cette Rencontre (hors expédition : Rencontre lancée depuis la page), sous la jauge
  const jg = document.querySelector("#fiche-session .jauge-gain");
  if (jg && typeof htmlNotesFin === "function") jg.insertAdjacentHTML("afterend", htmlNotesFin(s, false));
  const h1 = document.getElementById("titre-fin-session");
  if (h1) h1.innerHTML = `<small>Rencontre terminée</small>${echapper(e.nom_courant)}`;
  const trois = carnet.querySelector(".trois-fin"), obj = carnet.querySelector(".objectifs-fin");
  if (trois) {
    const blocs = trois.querySelectorAll(".bloc-fin");
    if (blocs[0]) blocs[0].remove();                                   // « Espèces » : l'espèce est déjà à gauche
    const hb = blocs[2] && blocs[2].querySelector("h4"); if (hb) hb.textContent = "Badges";
  }
  // Le résumé d'une ligne de « Votre progression »
  const t = territoireActif(), bouts = [];
  const fam = (typeof especesDe === "function" && t ? especesDe(t) : []).filter(x => x.onglet === e.onglet);
  if (fam.length && CLASSES[e.onglet]) bouts.push(`${CLASSES[e.onglet].nom} ${fam.filter(estReconnue).length} / ${fam.length}`);   // comme le carnet
  const defis = suivi && suivi.defis && t && suivi.defis[t] ? suivi.defis[t].liste : [];
  if (defis.length) bouts.push(`Défis du ${typeof DEFIS_DU_MOMENT !== "undefined" && DEFIS_DU_MOMENT ? "moment" : "jour"} ${defis.filter(d => d.reussi).length} / ${defis.length}`);
  const nb = trois ? trois.querySelectorAll(".badge-fin").length : 0;
  bouts.push(nb ? `${nb} nouveau${nb > 1 ? "x" : ""} badge${nb > 1 ? "s" : ""}` : "Badges");   // étape R166 : « badges », plus « souvenirs »
  const pli = document.createElement("details");
  pli.className = "finb-pli";
  pli.innerHTML = `<summary><b>Votre progression</b>${bouts.map(b => `<span>${b}</span>`).join('<span class="sep" aria-hidden="true">·</span>')}</summary><div class="finb-corps"></div>`;
  const corps = pli.querySelector(".finb-corps");
  if (trois) corps.appendChild(trois);
  if (obj) corps.appendChild(obj);
  carnet.appendChild(pli);
}

// =====================================================================================================
// Étape R194 (14/11/2026, n° 14, choix d'Aubin dans l'artefact « Fiche pendant les questions » : C, « un tiroir qui monte
//   du bas »). Critère : pendant une question, l'écran ne montre que la question ; la fiche s'ouvre d'un geste, en entier,
//   et se referme d'un geste sans perdre sa place. Sur téléphone (760 px et moins), la fiche n'est plus sous la question :
//   la bande du bas l'ouvre (toucher, ou glisser vers le haut) ; elle monte presque jusqu'en haut, la question reste rappelée
//   au-dessus ; on la referme en touchant ce rappel, en la faisant glisser vers le bas, par « Revenir à la question » ou par
//   le retour du téléphone. Sur ordinateur, rien ne change (la fiche reste dans la colonne de droite).
// =====================================================================================================
function tiroirPossible() {
  const c = document.getElementById("carte-rencontre");
  return !!(c && c.classList.contains("avec-postit") && typeof surTelephone === "function" && surTelephone());
}
function tiroirOuvert() { const c = document.getElementById("carte-rencontre"); return !!(c && c.classList.contains("tiroir-ouvert")); }
function rappelTiroir() {
  let r = document.getElementById("tiroir-rappel");
  if (!r) {
    r = document.createElement("button"); r.type = "button"; r.id = "tiroir-rappel"; r.className = "tiroir-rappel";
    r.onclick = fermerTiroir;
    document.getElementById("carte-rencontre").append(r);
  }
  // le rappel de la question : le compteur, puis le titre et la phrase de la question (ce qui est écrit à l'écran)
  const txt = id => { const el = document.getElementById(id); return el && !el.classList.contains("cache") ? el.textContent.replace(/\s+/g, " ").trim() : ""; };
  const compteur = txt("compteur-rencontre"), q = [txt("nom"), txt("question")].filter(Boolean).join(" · ");
  r.innerHTML = `${compteur ? `<small>${echapper(compteur)}</small>` : ""}<b>${echapper(q || "La question")}</b><span class="tr-fermer">Revenir à la question ↓</span>`;
  return r;
}
function ouvrirTiroir() {
  const c = document.getElementById("carte-rencontre"), f = document.getElementById("postit-rencontre");
  if (!tiroirPossible() || !f) return;
  rappelTiroir();
  f.style.transform = "";
  f.scrollTop = 0;
  c.classList.add("tiroir-ouvert");
  document.documentElement.classList.add("tiroir-page");          // la page derrière ne défile plus
}
function fermerTiroir() {
  const c = document.getElementById("carte-rencontre"), f = document.getElementById("postit-rencontre");
  if (!c) return;
  c.classList.remove("tiroir-ouvert");
  if (f) f.style.transform = "";
  document.documentElement.classList.remove("tiroir-page");
}
// Glisser du doigt : vers le haut sur la bande pour ouvrir ; vers le bas sur le tiroir (quand il est en haut de sa liste) pour fermer
function brancherGlisserTiroir(bande) {
  let y0 = null;
  bande.addEventListener("touchstart", ev => { y0 = ev.touches[0].clientY; }, { passive: true });
  bande.addEventListener("touchmove", ev => { if (y0 !== null && y0 - ev.touches[0].clientY > 24) { y0 = null; ouvrirTiroir(); } }, { passive: true });
  const f = document.getElementById("postit-rencontre");
  if (!f || f.dataset.glisser) return;
  f.dataset.glisser = "oui";
  let depart = null, dy = 0;
  f.addEventListener("touchstart", ev => { depart = (tiroirOuvert() && f.scrollTop <= 0) ? ev.touches[0].clientY : null; dy = 0; }, { passive: true });
  f.addEventListener("touchmove", ev => {
    if (depart === null) return;
    dy = ev.touches[0].clientY - depart;
    if (dy > 0) { f.style.transition = "none"; f.style.transform = `translateY(${dy}px)`; }
  }, { passive: true });
  f.addEventListener("touchend", () => {
    if (depart === null) return;
    f.style.transition = "";
    if (dy > 90) fermerTiroir(); else f.style.transform = "";
    depart = null; dy = 0;
  });
}
