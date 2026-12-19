// ==================================================================
// 46. LES ENQUÊTES DU CARNET (étapes R404 du 08/12/2026 et R405 du 09/12/2026 ; chantier 62.01)
//   R404 : prompt_carnet_enquetes.md, choix d'Aubin du 08/12 (« Carnet · série 1 : 1A · 2B · 3A · 4A · 5A · 6A · 7A · 8A · 9A · 10A »).
//   R407 : prompt_carnet_themes.md : « Pour finir » dans l'ordre duel, Qui suis-je ?, tri ; trois thèmes de plus (Chez eux, Fragiles,
//          Les amours) ; les pictos revus (Débris).
//   R408 : « Qui mange qui ? » (thème « liens », 47_qui_mange_qui.js) : le même moteur ; ce qui change est branché ici par S.qmq
//          (les six espèces, la fiche, « Qui chasse… ? » / « Que chasse… ? », « Relier » à la place du tri, le réseau de fin).
//   R405 : prompt_carnet_enquetes_2.md, choix d'Aubin du 09/12 (rythme « une fiche, une question », essai jouable v3 ; les pages ;
//          des thèmes tirés des données, valables dans tous les territoires).
//   Critère : « Dans le Carnet, on retrouve ses espèces avec un autre but. En une partie de 3 à 4 minutes autour d'une question,
//   on découvre sur elles une chose étonnante, puis on s'en sert un peu plus loin, et on revoit au passage comment les reconnaître.
//   Rien n'est demandé qu'on n'ait pas vu ; chaque réussite s'écrit sur sa page ; deux questions de suite ne se ressemblent jamais.
//   Chaque sortie ouvre une enquête au carnet, et chaque enquête renvoie vers un vrai lieu. »
//
//   LE CONTENU vient de Données\enquetes.xlsx et des fiches (Outils\gen_enquetes.py → ../enquetes.js) :
//     ENQUETES_THEMES : trois thèmes (hiver, nuit, table). Un thème lit UNE colonne de la fiche (th.champ), qui est aussi une case
//       de la page ; chaque valeur de la colonne mène à une « façon » (partir · dormir · rester ; le jour · la nuit · entre les deux ;
//       insectes · animaux · plantes…). Une espèce entre dans un thème si sa fiche a une valeur nette et si sa page a la case.
//     ENQUETES_GROUPE : le « pourquoi » d'une espèce, écrit une fois par groupe d'espèces (règles de l'onglet Groupes) ; sans groupe,
//       pas de question « Pourquoi… ? » : on n'invente jamais une raison.
//     ENQUETES : les textes écrits espèce par espèce à l'étape R404 (hiver, Massif central), gardés en enrichissement.
//
//   UNE ENQUÊTE = 6 espèces du carnet (4 au moins), de deux façons au moins (trois au plus ; pour « À table », jamais deux façons
//     dont l'une serait à moitié vraie pour une espèce de l'autre) ; d'abord celles de la sortie qui a ouvert l'enquête, puis les moins revues.
//   LE RYTHME (R405, « une fiche, une question ») :
//     • l'écran d'entrée (la règle en deux phrases) ; trois fiches ; puis une question, une fiche, une question… : la question porte
//       sur l'espèce vue 3 écrans plus tôt ; puis les questions qui restent : chaque espèce a UNE question à elle ;
//     • les formes : « Pourquoi… ? » (si son groupe a une raison), « Que fait… ? » (les façons en pictos), « Qui… ? » (la question à
//       l'envers : trois photos), une seule question de reconnaissance (une autre photo), un duel de chiffres au milieu (c'est alors
//       la question de son gagnant) ; jamais deux formes de suite ;
//     • une erreur : la bonne réponse, l'explication, « Il reviendra avant la fin » ; les retours sont regroupés juste avant la fin,
//       sous une autre forme, une seule fois par espèce ;
//     • « Pour finir : trois questions » : un duel de chiffres, ranger les six, « Qui suis-je ? » ; une erreur ici ne revient pas ;
//     • en haut, un rond par espèce : vide (pointillé), la photo dès sa fiche, un anneau ocre pendant sa question, une coche verte
//       quand sa question est réussie, un anneau ocre après une erreur jusqu'à son retour réussi.
//   LES PAGES : une bonne réponse écrit la case du thème, un duel réussi les deux chiffres ; une reconnaissance va dans « Votre
//     histoire » (39 : la note de l'enquête, une par espèce). R406 (série 2 A, choix d'Aubin du 09/12) : rien sur la fiche ; après
//     la bonne réponse, la case pleine et cochée (« ✓ En hiver · Reste ») ; le mot « Écrit » a disparu des écrans.
//   LA PROGRESSION (R409, 62.02 ; 48_progression.js) : +1 empreinte par case écrite pour la première fois ; sans case neuve, une
//     enquête rejouée rapporte +1 (une fois par jour et par thème) ; elles vont au territoire (rang, clés). L'enquête garde, dans
//     suivi.enquetes[« thème|territoire »] : jouees, finies, quand, revues { espèce: nombre de fois }, cases (écrites en tout),
//     ouverte (l'expédition dont la sortie a ouvert l'enquête, tant qu'elle attend).
//   Les écrans s'écrivent dans #vue-sortie avec les classes de la sortie (.so-…) ; R406 (1A, choix d'Aubin du 09/12) : ils portent
//     l'habit du Carnet (le papier, Literata, l'encre et l'ocre), posé par style.css sur « .so.eq » seulement ; bloc .eq- de style.css.
//   R416 (12/12/2026, bloc E ; choix d'Aubin du 11/12, 22 h 13 : « Thèmes · série 1 : Critère ✓ · 1A · 2abc · 3B · 4A · 5A ») :
//     • LA FIN VARIE (1A) : « Pour finir » garde le duel et « Qui suis-je ? » ; la dernière question tourne entre le tri, « Rangez-les
//       dans l'ordre » (quatre espèces, d'un chiffre de leurs fiches, chacun au moins 1,5 fois le précédent) et « Touchez toutes celles
//       qui… » (une façon du thème, deux à quatre bonnes réponses parmi les six) ; jamais la même fin deux enquêtes de suite quand une
//       autre est possible (suivi.enqFins : la dernière, et combien de fois chacune). « Qui mange qui ? » garde « Relier » ;
//       « Petits et grands » finit toujours par l'ordre.
//     • TROIS THÈMES DE PLUS : « Les petits » (petits), « Vivre ensemble » (ensemble), « Petits et grands » (grandeurs, 52_grandeurs.js).
//       Une case par espèce quand le thème en a deux (th.case « a|b » : Les petits écrit « Petits ou œufs » ou « Œufs ou petits »).
//     • « Fragiles » dit pourquoi une espèce menacée recule (th.recul, une ligne sous « À retenir », jamais en question).
// ==================================================================
const ENQ_ESPECES = 6, ENQ_MINIMUM = 4;
const GRANDEURS_THEME = "grandeurs";   // R416 : « Petits et grands » (52_grandeurs.js)
const ENQ_ESPACE = 3;            // une question sur une espèce : 3 écrans au moins après sa fiche
const ENQ_FACONS_MAX = 3;        // trois façons au plus dans une enquête (les colonnes du tri)
const ENQ_DUEL_RAPPORT = 1.5;    // un duel : l'un des deux chiffres vaut au moins 1,5 fois l'autre
const ENQ_DUELS = [
  { champ: "vitesse_max_kmh", nom: "Vitesse", question: "Qui est le plus rapide ?" },
  { champ: "poids_max_kg", nom: "Poids", question: "Qui est le plus lourd ?" },
  { champ: "longevite_max_annees", nom: "Longévité", question: "Qui peut vivre le plus longtemps ?" },
  { champ: "envergure_max_cm", nom: "Envergure", question: "Qui a la plus grande envergure ?" },
  { champ: "taille_max_cm", nom: "Taille", question: "Qui est le plus grand ?" }
];
const enqSvg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ENQ_PICTOS = {
  part: enqSvg(`<path d="M3 17c3-7 8-10 16-10"/><path d="M14 4l5 3-3 5"/>`),
  dort: enqSvg(`<path d="M16 4a8 8 0 1 0 4 13.5A7 7 0 0 1 16 4z"/>`),
  reste: enqSvg(`<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>`),
  jour: enqSvg(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>`),
  nuit: enqSvg(`<path d="M17 5a8 8 0 1 0 3.5 13A7 7 0 0 1 17 5z"/><path d="M6 4v3M4.5 5.5h3"/>`),
  entre: enqSvg(`<path d="M2.5 17h19"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 6.5V9M5.5 10.5l1.8 1.8M18.5 10.5l-1.8 1.8M7 20.5h10"/>`),
  insectes: enqSvg(`<ellipse cx="12" cy="13.5" rx="3.5" ry="5"/><circle cx="12" cy="6.5" r="1.8"/><path d="M8.6 11.5L4.5 9.5M8.5 14.5H4M9 17.5l-3.5 2.5M15.4 11.5l4.1-2M15.5 14.5H20M15 17.5l3.5 2.5"/>`),
  animaux: enqSvg(`<circle cx="6.5" cy="10" r="1.7"/><circle cx="10" cy="6.3" r="1.7"/><circle cx="14" cy="6.3" r="1.7"/><circle cx="17.5" cy="10" r="1.7"/><path d="M12 11.5c-2.8 0-5 2.3-5 4.8 0 1.5 1.1 2.4 2.4 2.4 1 0 1.7-.5 2.6-.5s1.6.5 2.6.5c1.3 0 2.4-.9 2.4-2.4 0-2.5-2.2-4.8-5-4.8z"/>`),
  poissons: enqSvg(`<path d="M21 12c-2.5-3.5-5.5-5-9-5-2.5 0-4.8 1.6-6.5 5 1.7 3.4 4 5 6.5 5 3.5 0 6.5-1.5 9-5z"/><path d="M5.5 12L2.5 8.5v7z"/><path d="M16 11h.01"/>`),
  plantes: enqSvg(`<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19l9-9"/>`),
  graines: enqSvg(`<ellipse cx="8" cy="9" rx="2.5" ry="4" transform="rotate(-20 8 9)"/><ellipse cx="16" cy="9" rx="2.5" ry="4" transform="rotate(20 16 9)"/><ellipse cx="12" cy="17" rx="2.5" ry="4" transform="rotate(90 12 17)"/>`),
  tout: enqSvg(`<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17"/><path d="M5.5 14.5c0-3.2 1.6-4.8 4.5-4.8 0 3.2-1.6 4.8-4.5 4.8z"/><circle cx="16" cy="12" r="1.7"/>`),
  filtre: enqSvg(`<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M7 18h.01M12 18h.01M17 18h.01"/>`),
  // R407 : « Débris » se distingue enfin de « Plantes » (deux feuilles presque pareilles) : un petit tas de terre et de brindilles
  debris: enqSvg(`<path d="M2.5 19.5h19"/><path d="M5 19.5c.8-3.6 3.6-5.8 7-5.8s6.2 2.2 7 5.8"/><path d="M9 14.2L6.5 8.5M7.6 11.2l-2.4-.6M13 13.8l1.6-6.3M14.2 9.6l2.2-1.4M10.5 17h.01M14.5 16.5h.01"/>`),
  // R407 : Chez eux (les milieux)
  foret: enqSvg(`<path d="M12 2.5l-5.5 7.5h3l-4.5 6.5h14l-4.5-6.5h3z"/><path d="M12 16.5v5"/>`),
  eau: enqSvg(`<path d="M12 3c3.2 4.4 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.8-6.6 6-11z"/><path d="M9.2 14.5a2.8 2.8 0 0 0 2.3 2.8"/>`),
  mer: enqSvg(`<circle cx="16.5" cy="6.5" r="2.8"/><path d="M2 14c2.5-2 4.5-2 7 0s4.5 2 7 0 4-1.6 6-.4"/><path d="M2 18.5c2.5-2 4.5-2 7 0s4.5 2 7 0 4-1.6 6-.4"/>`),
  campagne: enqSvg(`<path d="M2.5 20.5h19"/><path d="M6 20.5V8.5l1.5-2 1.5 2v12M15 20.5V8.5l1.5-2 1.5 2v12"/><path d="M2.5 12h19M2.5 16.5h19"/>`),
  sec: enqSvg(`<path d="M2.5 20.5h19"/><path d="M12 20.5v-4M12 16.5l-3-2.5M12 16.5l3.5-3"/><path d="M8.6 14c-2.6.4-4.6-.8-4.6-3 1.3-1.4 3.3-1.5 4.6 0M15.5 13.5c2.3.6 4.5-.4 4.8-2.6-1.2-1.6-3.3-1.8-4.8-.4M12 13c-1.5-1.6-1.4-4.2.3-5.8 1.6 1.6 1.7 4.2-.3 5.8z"/>`),
  roc: enqSvg(`<path d="M2 20.5l6.5-12 3.5 6 2.5-3.5 7.5 9.5z"/><path d="M6.6 12l1.9 1.6 1.7-1.4"/>`),
  // R407 : Fragiles (la liste rouge de France)
  bien: enqSvg(`<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16.2 9"/>`),
  surveiller: enqSvg(`<path d="M2.5 12c2.6-4.4 5.8-6.5 9.5-6.5s6.9 2.1 9.5 6.5c-2.6 4.4-5.8 6.5-9.5 6.5S5.1 16.4 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>`),
  menacee: enqSvg(`<path d="M12 2.8c-3.6 0-6.5 5.3-6.5 10.2a6.5 6.5 0 0 0 13 0c0-4.9-2.9-10.2-6.5-10.2z"/><path d="M9 10.5l2.2 1.6-1.4 2.1 2.6 1.6"/>`),
  // R407 : Les amours (les saisons)
  printemps: enqSvg(`<path d="M12 21v-8.5"/><path d="M7.5 4.5l2.3 2.2L12 3.5l2.2 3.2 2.3-2.2V8a4.5 4.5 0 0 1-9 0z"/><path d="M12 18c-2.6 0-4.2-1.5-4.6-3.7 2.7 0 4.3 1.4 4.6 3.7z"/>`),
  ete: enqSvg(`<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/><circle cx="12" cy="12" r="1.2"/>`),
  printemps_ete: enqSvg(`<circle cx="17.5" cy="6" r="2.3"/><path d="M17.5 1.8v1M17.5 9.2v1M13.3 6h1M20.7 6h1M14.5 3l.7.7M19.8 8.3l.7.7M14.5 9l.7-.7M19.8 3.7l.7-.7"/><path d="M8.5 21v-7.5"/><path d="M4.8 6.8l1.9 1.8 1.8-2.6 1.8 2.6 1.9-1.8v2.9a3.7 3.7 0 0 1-7.4 0z"/><path d="M8.5 18.5c-2 0-3.3-1.2-3.6-3 2.1 0 3.4 1.1 3.6 3z"/>`),
  automne_hiver: enqSvg(`<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8"/><path d="M9.6 3.9L12 6.2l2.4-2.3M9.6 20.1L12 17.8l2.4 2.3M3.6 10.4l3.2-.9-.8-3.2M20.4 13.6l-3.2.9.8 3.2M3.6 13.6l3.2.9-.8 3.2M20.4 10.4l-3.2-.9.8-3.2"/>`),
  hiver_printemps: enqSvg(`<path d="M2.5 20.5h19"/><path d="M12 20.5v-7.5M12 15.5c-3 0-4.8-1.9-5-4.6 2.9 0 4.8 1.8 5 4.6zM12 13.8c.2-2.8 2-4.6 5-4.6-.2 2.7-2 4.6-5 4.6z"/><path d="M6 3v5M3.8 4.2l4.4 2.6M8.2 4.2L3.8 6.8"/>`),
  // R408 : « Qui mange qui ? » : le thème (deux ronds et une flèche : un chasseur vers sa proie), « chasse » et « craint » sur la fiche
  liens: enqSvg(`<circle cx="5.5" cy="12" r="3.2"/><circle cx="18.5" cy="12" r="3.2"/><path d="M9 12h6.2"/><path d="M13 9.6l2.6 2.4-2.6 2.4"/>`),
  chasse: enqSvg(`<path d="M3 12h15"/><path d="M14 7l5 5-5 5"/><path d="M3 8.5v7"/>`),
  craint: enqSvg(`<path d="M21 12H6"/><path d="M10 7l-5 5 5 5"/><path d="M12 4.5c2 1.2 2 3 0 4.2M15.5 3.5c2.8 1.8 2.8 4.4 0 6.2"/>`),
  // R416 : Les petits (un, quelques, des dizaines, des centaines) et Vivre ensemble (seul, à deux, en groupe)
  un: enqSvg(`<ellipse cx="12" cy="13" rx="5" ry="6.5"/>`),
  quelques: enqSvg(`<ellipse cx="7" cy="14" rx="3" ry="4"/><ellipse cx="17" cy="14" rx="3" ry="4"/><ellipse cx="12" cy="8" rx="3" ry="4"/>`),
  dizaines: enqSvg(`<circle cx="5" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><circle cx="19" cy="18" r="1.8"/>`),
  centaines: enqSvg(`<path d="M4 4h.01M8 4h.01M12 4h.01M16 4h.01M20 4h.01M6 8h.01M10 8h.01M14 8h.01M18 8h.01M4 12h.01M8 12h.01M12 12h.01M16 12h.01M20 12h.01M6 16h.01M10 16h.01M14 16h.01M18 16h.01M4 20h.01M8 20h.01M12 20h.01M16 20h.01M20 20h.01" stroke-width="2.6"/>`),
  seul: enqSvg(`<circle cx="12" cy="7" r="3.2"/><path d="M6 21c0-4 2.7-7 6-7s6 3 6 7"/>`),
  deux: enqSvg(`<circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="8" r="2.8"/><path d="M3 20c0-3.5 2.2-6 5-6s5 2.5 5 6M11 20c0-3.5 2.2-6 5-6s5 2.5 5 6"/>`),
  groupe: enqSvg(`<circle cx="12" cy="6" r="2.5"/><circle cx="5.5" cy="10" r="2.3"/><circle cx="18.5" cy="10" r="2.3"/><path d="M8 18c0-3 1.8-5.5 4-5.5s4 2.5 4 5.5M1.5 21c0-2.8 1.8-5 4-5s4 2.2 4 5M14.5 21c0-2.8 1.8-5 4-5s4 2.2 4 5"/>`),
  // R416 : Petits et grands (la durée de vie, la taille) et « Rangez-les dans l'ordre »
  longevite: enqSvg(`<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>`),
  taille: enqSvg(`<path d="M5 21V3M5 3l-2 3M5 3l2 3M5 21l-2-3M5 21l2-3"/><path d="M11 21h9M13 21v-5M16 21v-11M19 21v-16"/>`),
  ordre: enqSvg(`<path d="M4 20h4v-5H4zM10 20h4V10h-4zM16 20h4V4h-4z"/>`),
  pourquoi: enqSvg(`<path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.3-1.5 2.4"/><path d="M12 17.5v.5"/><circle cx="12" cy="12" r="9"/>`),
  chiffre: enqSvg(`<path d="M3 16l13-13 5 5L8 21z"/><path d="M7.5 11.5l2 2M10.5 8.5l2 2M13.5 5.5l2 2"/>`)
};
// R406 : la case pleine après une bonne réponse, « ✓ En hiver · Reste » : le nom court de la case, et la valeur courte (le verbe ou le nom de la façon)
const ENQ_CASES = { hiver: { nom: "En hiver", valeur: "verbe" }, nuit: { nom: "Jour ou nuit", valeur: "nom" }, table: { nom: "Son menu", valeur: "nom" },
  chez: { nom: "Son milieu", valeur: "nom" }, amours: { nom: "Ses amours", valeur: "nom" }, fragiles: { nom: "En France", valeur: "nom" },   // R407
  liens: { nom: "Ses liens", valeur: "nom" },   // R408
  petits: { nom: "Petits ou œufs", valeur: "nom" }, ensemble: { nom: "Seul ou à plusieurs", valeur: "nom" } };   // R416
// R407 : la case de la page que remplit un thème (th.case : « Fragiles » lit statut_conservation_france et remplit la case statut_conservation)
//   R416 : « a|b » : la première de ces cases qui est sur la page de l'espèce (Les petits : nb_petits_max pour les mammifères et les
//   oiseaux, nb_oeufs_ordre pour les autres) ; sans espèce, la première.
function caseChampEnq(th, e) {
  const c = (th && th.case) || (th && th.champ);
  if (!c || c.indexOf("|") < 0) return c;
  const l = c.split("|");
  if (!e) return l[0];
  return l.find(z => { const q = listeQuestions(e).find(x => x.champ === z); return !!q && estRenseigne(valeurDe(e, q)) && valeurDe(e, q) !== "NA"; }) || l[0];
}
function caseCourteEnq(S) { return (ENQ_CASES[S.theme] || {}).nom || S.th.case_nom; }
function valeurCourteEnq(S, e) { const f = S.info.get(e).f; return f[(ENQ_CASES[S.theme] || {}).valeur || "nom"] || f.nom; }
const ENQ_NOMBRES = { 2: "Deux", 3: "Trois", 4: "Quatre", 5: "Cinq", 6: "Six" };
const ENQ_GROUPES_MOTS = { Oiseaux: "Un oiseau", Mammiferes: "Un mammifère", Insectes: "Un insecte", Poissons: "Un poisson", Reptiles: "Un reptile",
  Amphibiens: "Un amphibien", Mollusques: "Un mollusque", Crustaces: "Un crustacé" };

let enquete = null;              // l'enquête en cours (écran d'entrée compris)

// ---- Le contenu ----
function themeEnquete(cle) { if (cle === "liens") return typeof themeQmq === "function" ? themeQmq() : null;   // R408
  if (cle === GRANDEURS_THEME) return typeof themeGrandeurs === "function" ? themeGrandeurs() : null;   // R416
  return (typeof ENQUETES_THEMES !== "undefined" && ENQUETES_THEMES[cle]) || null; }
function clesThemesEnquete() { return [...(typeof ENQUETES_THEMES !== "undefined" ? Object.keys(ENQUETES_THEMES) : []), ...(typeof themeQmq === "function" && themeQmq() ? ["liens"] : []),
  ...(typeof themeGrandeurs === "function" && themeGrandeurs() ? [GRANDEURS_THEME] : [])]; }   // R416 : dix thèmes
// Les textes écrits espèce par espèce (R404) : un enrichissement, là où ils existent
function ligneEnquete(theme, t, e) { return (typeof ENQUETES !== "undefined" && e && ENQUETES[theme + "|" + t + "|" + (e.nom_courant || e)]) || null; }
function faconEnquete(th, cle) { return th.facons.find(f => f.cle === cle) || { cle, nom: cle, verbe: cle, court: "", retenir: cle, indice: cle, qui: "" }; }
// La façon d'une espèce dans un thème (null : hors thème). Valeur nette et sûre (pas en rose), nom qui ne dit pas la réponse.
function valeurThemeEnq(th, e) {
  if (!th || !e) return null;
  const v = th.valeurs[e[th.champ]];
  if (!v || (th.hors || []).includes(e.nom_courant) || (e.a_confirmer || []).includes(th.champ)) return null;
  return v;
}
// … et la case du thème est sur sa page (toujours une vraie case à écrire)
function dansThemeEnq(th, e) {
  if (!valeurThemeEnq(th, e)) return false;
  const q = listeQuestions(e).find(z => z.champ === caseChampEnq(th, e));
  return !!q && estRenseigne(valeurDe(e, q)) && valeurDe(e, q) !== "NA";
}
function duNomEnq(e) { const n = leNom(e); return /^le /.test(n) ? "du " + n.slice(3) : /^les /.test(n) ? "des " + n.slice(4) : "de " + n; }
// {le} {Le} {du} : le nom avec son article ; {il} {Il} : il ou elle
//   R416 (Les petits) : {a} « pond » ou « a », {je_a} « Je ponds » ou « J'ai », {petits} « œufs » ou « petits », {de_petits} « d'œufs » ou « de petits »
function pondEnq(e) { return !!e && e.onglet !== "Mammiferes" && !(typeof metAuMonde === "function" && metAuMonde(e)); }
function gabaritEnq(texte, e) {
  return String(texte || "").replace(/\{(le|Le|du|il|Il|a|je_a|petits|de_petits)\}/g, (m, k) => k === "le" ? leNom(e) : k === "Le" ? LeNom(e) : k === "du" ? duNomEnq(e) : k === "il" ? ilElle(e) : k === "Il" ? IlElle(e)
    : k === "a" ? (pondEnq(e) ? "pond" : "a") : k === "je_a" ? (pondEnq(e) ? "Je ponds" : "J'ai") : k === "petits" ? (pondEnq(e) ? "œufs" : "petits") : (pondEnq(e) ? "d'œufs" : "de petits"));
}
// Tout ce que l'enquête dit d'une espèce : sa façon, ce qu'il faut retenir, son « pourquoi » (ou rien), son indice, son fait étonnant
function infoEnquete(theme, t, e) {
  const th = themeEnquete(theme), v = valeurThemeEnq(th, e);
  if (!v) return null;
  const f = faconEnquete(th, v.facon), L = ligneEnquete(theme, t, e);
  const rang = typeof ENQUETES_GROUPE !== "undefined" && ENQUETES_GROUPE[theme] ? ENQUETES_GROUPE[theme][e.nom_courant] : undefined;
  const g = rang === undefined ? null : th.groupes[rang];
  return { facon: f.cle, f, qui: gabaritEnq(v.qui || f.qui, e), retenir: gabaritEnq((L && L.retenir) || v.retenir || f.retenir, e), indices: [gabaritEnq(v.indice || f.indice, e), ...(L && L.indice ? [L.indice] : [])],
    etonnant: (L && L.etonnant) || "", mystere: (L && L.mystere) || "", complement: complementEnq(th, e),
    groupe: g ? { cle: g.cle, titre: g.titre, raison: gabaritEnq(g.raison, e), question: gabaritEnq(g.question, e), reponse: gabaritEnq(g.reponse, e), pieges: g.pieges.map(p => gabaritEnq(p, e)) } : null };
}
// R407 (Fragiles) : la tendance de sa population, quand la fiche la donne, s'ajoute à « À retenir » (jamais en question)
//   R416 (4A) : Fragiles : pour une espèce menacée, pourquoi elle recule (et ce qui l'aide), en une ligne relue (th.recul) ;
//   Les petits : ce qui est compté (« Une couvée : de 4 à 6 œufs. »).
function complementEnq(th, e) {
  if (!th || !e) return "";
  if (th.champ === "nb_petits_max") return comptePetitsEnq(e);
  if (th.champ !== "statut_conservation_france") return "";
  const tend = (e.a_confirmer || []).includes("tendance_france") ? "" : (typeof TENDANCES_PHRASES !== "undefined" && TENDANCES_PHRASES[String(e.tendance_france || "").trim().toLowerCase()]) || "";
  return [tend, (th.recul || {})[e.nom_courant] || ""].filter(Boolean).join(" ");
}
function comptePetitsEnq(e) {
  const mx = e.nb_petits_max, mn = (e.a_confirmer || []).includes("nb_petits_min") ? null : e.nb_petits_min;
  if (typeof mx !== "number" || !(mx > 0)) return "";
  const quoi = e.onglet === "Oiseaux" ? "Une couvée" : e.onglet === "Mammiferes" ? "Une portée" : pondEnq(e) ? "Une ponte" : "Une mise bas";
  const n = typeof nombre === "function" ? nombre : String;
  return `${quoi} : ${typeof mn === "number" && mn > 0 && mn < mx ? `de ${n(mn)} à ${n(mx)}` : mx === 1 ? "un seul" : `jusqu'à ${n(mx)}`} ${mx === 1 && !(mn < mx) ? (pondEnq(e) ? "œuf" : "petit") : pondEnq(e) ? "œufs" : "petits"}.`;
}
// Une façon est-elle à moitié vraie pour cette espèce ? R407 : « Chez eux » (un milieu secondaire de sa fiche) et « Les amours » (une
//   saison en commun) : calculé par gen_enquetes.py (th.moitie). « À table » : les règles des pièges du jeu (un insectivore mange aussi
//   « d'autres animaux »).
function moitieVraiEnq(th, e, facon) {
  if (th.moitie) return (th.moitie[e.nom_courant] || []).includes(facon);
  if (th.champ !== "regime_alimentaire_type") return false;
  const q = QUESTIONS.find(z => z.champ === th.champ), bonne = e[th.champ];
  return Object.keys(th.valeurs).some(v => th.valeurs[v].facon === facon && v !== bonne && (piegeInterdit(q, bonne, v, e) || aussiVraiPour(q, e, v)));
}
function suiviEnquete(theme, t) {
  suivi.enquetes = suivi.enquetes || {};
  const k = theme + "|" + t;
  return suivi.enquetes[k] = suivi.enquetes[k] || { jouees: 0, finies: 0, revues: {}, cases: 0 };
}
function photosEnquete(e, t) {
  const i = typeof indiceDe === "function" ? indiceDe(e, t) : null;
  return i && i.photos && i.photos.length ? i.photos : (estRenseigne(e.photo) ? [e.photo] : []);
}
// « au Puy Mary », « à Salers », « sur l'Aubrac » (la table de « Vous êtes … », 17)
function auLieuEnquete(nom) {
  const v = vousEtesLieu(nom), prep = v.ligne.replace(/^Vous êtes /, ""), reste = /^(Le |La |Les |L')/.test(nom) ? v.titre : nom;
  return /'$/.test(prep) ? prep + reste : prep + " " + reste;
}
function listeOuEnq(mots) { return mots.length < 2 ? mots.join("") : mots.slice(0, -1).join(", ") + " ou " + mots[mots.length - 1]; }
function caseEcriteEnq(e, champ) { return typeof caseTrouvee === "function" ? caseTrouvee(e, champ) : false; }

// ---- Composer une enquête ----
// Les espèces possibles : au carnet, avec une photo, de ce territoire, dans le thème
function candidatsEnquete(theme, t) {
  if (theme === "liens") return candidatsQmq(t);   // R408
  if (theme === GRANDEURS_THEME) return candidatsGrandeurs(t);   // R416
  const th = themeEnquete(theme);
  if (!th) return [];
  return especesDe(t).filter(e => estIdentifiee(e) && estReconnue(e) && jouableEnJeu(e) && dansThemeEnq(th, e));
}
// Six espèces (quatre au moins), deux façons au moins, trois au plus, deux par façon si possible (jamais une seule espèce à part) ; d'abord la vedette (10A) et les
//   espèces de la sortie qui a ouvert l'enquête, puis les moins revues ; l'ordre rendu alterne les façons (c'est l'ordre des fiches)
function choisirEspecesEnquete(theme, t, o = {}) {
  if (theme === "liens") return especesQmqPossibles(t, o);   // R408 (la composition trouvée est gardée pour le lancement)
  if (theme === GRANDEURS_THEME) return choisirGrandeurs(t, o);   // R416
  const th = themeEnquete(theme);
  if (!th) return null;
  const su = (suivi.enquetes || {})[theme + "|" + t] || {}, revues = su.revues || {};
  const x = o.x || (su.ouverte && typeof expeditionParId === "function" ? expeditionParId(su.ouverte) : null);
  const deSortie = new Set(x && x.liste ? x.liste.map(e => e.nom_courant) : []);
  const rang = e => (o.vedette === e.nom_courant ? -2000 : deSortie.has(e.nom_courant) ? -1000 : 0) + (revues[e.nom_courant] || 0);
  const fac = e => valeurThemeEnq(th, e).facon;
  // R422 : o.pool : les espèces d'un lieu ou d'un site (la finale, une halte ; 53), au lieu du carnet
  const cands = o.pool ? o.pool.filter(e => e && estRenseigne(e.photo) && jouableEnJeu(e) && dansThemeEnq(th, e)) : candidatsEnquete(theme, t);
  const tous = melanger(cands).map(e => ({ e, r: rang(e) })).sort((a, b) => a.r - b.r).map(z => z.e);
  if (tous.length < ENQ_MINIMUM) return null;
  // les façons présentes, celle de la vedette (ou de la sortie) d'abord
  const facons = th.facons.map(f => f.cle).filter(c => tous.some(e => fac(e) === c)).sort((a, b) => tous.findIndex(e => fac(e) === a) - tous.findIndex(e => fac(e) === b));
  if (facons.length < 2) return null;
  // les groupes de façons possibles, du plus riche au plus simple, les premières façons d'abord
  const combis = [];
  const creuser = (debut, pris) => { if (pris.length >= 2) combis.push(pris.slice()); if (pris.length >= ENQ_FACONS_MAX) return;
    for (let k = debut; k < facons.length; k++) { pris.push(k); creuser(k + 1, pris); pris.pop(); } };
  creuser(0, []);
  combis.sort((a, b) => (b.length - a.length) || (a.reduce((s, k) => s + k, 0) - b.reduce((s, k) => s + k, 0)));
  for (const c of combis) {
    const cles = c.map(k => facons[k]);
    // une espèce reste si aucune autre façon du groupe n'est à moitié vraie pour elle
    const listes = cles.map(f => tous.filter(e => fac(e) === f && cles.every(g => g === f || !moitieVraiEnq(th, e, g))));
    if (listes.some(l => !l.length) || listes.reduce((s, l) => s + l.length, 0) < ENQ_MINIMUM) continue;
    const n = Math.min(ENQ_ESPECES, listes.reduce((s, l) => s + l.length, 0)), pris = [];
    for (let k = 0; pris.length < n && listes.some(l => l.length > k); k++) for (const l of listes) if (l[k] && pris.length < n) pris.push(l[k]);
    if (o.vedette && !pris.some(e => e.nom_courant === o.vedette)) continue;
    // pas d'enquête où presque tout le monde fait la même chose : deux espèces au moins hors de la façon la plus fréquente
    if (Math.max(...cles.map(f => pris.filter(e => fac(e) === f).length)) > pris.length - 2) continue;
    return pris;
  }
  return null;
}
function enquetePossible(theme, t, o) { return !!choisirEspecesEnquete(theme, t, o); }
// Le chiffre d'une espèce pour un duel : une case de sa page (01), sûre (pas en rose), avec son texte (« 50 g »)
function chiffreEnquete(e, champ) {
  const q = listeQuestions(e).find(z => z.champ === champ);
  if (!q) return null;
  const v = valeurDe(e, q), debut = champ.replace(/_max.*$/, "");
  if (typeof v !== "number" || !(v > 0) || (e.a_confirmer || []).some(c => c.startsWith(debut))) return null;
  return { champ, v, texte: q.affichage ? q.affichage(v) : String(v), mesure: champ === "taille_max_cm" ? mesureTaille(e) : null };
}
function duelsPossiblesEnquete(especes) {
  const r = [];
  for (const d of ENQ_DUELS) for (let i = 0; i < especes.length; i++) for (let j = i + 1; j < especes.length; j++) {
    const a = chiffreEnquete(especes[i], d.champ), b = chiffreEnquete(especes[j], d.champ);
    if (!a || !b || a.mesure !== b.mesure) continue;       // deux tailles : seulement si la même chose est mesurée
    if (Math.max(a.v, b.v) / Math.min(a.v, b.v) < ENQ_DUEL_RAPPORT) continue;
    const g = a.v > b.v ? 0 : 1;
    r.push({ forme: "duel", champ: d.champ, nom: d.nom, question: d.question, deux: [especes[i], especes[j]], textes: [a.texte, b.texte], valeurs: [a.v, b.v], e: [especes[i], especes[j]][g], gagnant: g });
  }
  return r;
}
// Le plan des écrans : trois fiches, puis une question et une fiche tour à tour, puis les questions qui restent.
//   Rend les écrans (1 = le premier) : { type: "fiche", e } ou { type: "question", e } (l'espèce vue 3 écrans plus tôt si elle
//   n'a pas encore eu sa question ; sinon la plus ancienne qui attend).
function planEcransEnq(especes) {
  const N = especes.length, ecrans = [], vu = new Map(), demandees = new Set();
  let f = 0, q = 0;
  const fiche = () => { ecrans.push({ type: "fiche", e: especes[f] }); vu.set(especes[f], ecrans.length); f++; };
  const question = () => {
    const n = ecrans.length + 1, prets = especes.filter(e => vu.has(e) && !demandees.has(e) && n - vu.get(e) >= ENQ_ESPACE);
    const e = prets.find(z => n - vu.get(z) === ENQ_ESPACE) || prets.sort((a, b) => vu.get(a) - vu.get(b))[0];
    demandees.add(e); ecrans.push({ type: "question", e }); q++;
  };
  while (f < Math.min(3, N)) fiche();
  while (f < N) { question(); fiche(); }
  while (q < N) question();
  return ecrans;
}
// Les espèces déjà vues qu'on peut montrer à côté de e dans une question « Qui… ? » : d'une autre façon, et pour qui la façon de e n'est pas à moitié vraie
function autresPourQuiEnq(S, e, vues) {
  const f = S.info.get(e).facon;
  return vues.filter(o => o !== e && S.info.get(o).facon !== f && !moitieVraiEnq(S.th, o, f));
}
function composerEnquete(theme, t, o = {}) {
  if (theme === "liens") return composerQmq(t, o);   // R408
  if (theme === GRANDEURS_THEME) return composerGrandeurs(t, o);   // R416
  const th = themeEnquete(theme), especes = choisirEspecesEnquete(theme, t, o);
  if (!th || !especes) return null;
  const N = especes.length;
  const S = { theme, th, t, especes, x: o.x || null, depuis: o.depuis || "carnet", sansEcrire: !!o.sansEcrire,
    info: new Map(especes.map(e => [e, infoEnquete(theme, t, e)])),
    n: 0, i: 0, etape: null, faites: [], vuA: new Map(), etat: new Map(), derniereForme: "", demande: new Map(),
    retours: [], file: null, rates: new Set(), apres: new Set(), ecrites: [], annonceFaite: false, duelFinFait: false, triFait: false, qsjFait: false,
    choisi: null, fin: false, entree: true, relache: false };
  const presentes = new Set(especes.map(e => S.info.get(e).facon));
  S.facons = th.facons.filter(f => presentes.has(f.cle));
  S.faconsQ = th.facons.length <= ENQ_FACONS_MAX ? th.facons : S.facons;       // les réponses de « Que fait… ? » et les colonnes du tri
  for (const e of especes) if (!S.info.get(e).etonnant && typeof insoliteEtonnant === "function") { try { const f = insoliteEtonnant(e); if (f && f.fait) { S.info.get(e).etonnant = f.fait; S.info.get(e).etonnantId = f.id; } } catch (err) { /* rien */ } }
  // Le plan des écrans, et la question « à elle » de chaque espèce
  const ecrans = planEcransEnq(especes), vu = new Map(), cases = [];
  ecrans.forEach((s, k) => { if (s.type === "fiche") vu.set(s.e, k + 1); else cases.push({ e: s.e, n: k + 1, s }); });
  // Les duels : un au milieu si possible (c'est la question de son gagnant ; l'autre espèce est vue 3 écrans plus tôt), un pour finir (un autre chiffre)
  const duels = melanger(duelsPossiblesEnquete(especes));
  S.duelsPossibles = duels.length;
  let milieu = null, caseMilieu = -1, final = null;
  for (const d of duels) {
    const k = cases.findIndex(c => c.e === d.e);
    if (k < 0 || k === N - 1 || !d.deux.every(z => cases[k].n - vu.get(z) >= ENQ_ESPACE)) continue;
    const f = duels.find(z => z !== d && z.champ !== d.champ && !z.deux.every(y => d.deux.includes(y)));
    if (f) { milieu = d; caseMilieu = k; final = f; break; }
  }
  if (!final) final = duels[0] || null;
  // Les formes : une par question, jamais deux de suite ; le plus de variété possible (recherche complète : 6 questions, 5 formes)
  const recoPossible = e => photosEnquete(e, t).length >= 2;
  const formesDe = k => { const c = cases[k], vues = especes.filter(z => vu.get(z) < c.n), f = ["quefait"];
    if (S.info.get(c.e).groupe) f.push("pourquoi");
    if (S.info.get(c.e).f.qui && autresPourQuiEnq(S, c.e, vues).length) f.push("qui");
    if (recoPossible(c.e)) f.push("reco");
    if (k === caseMilieu) f.push("duel");
    return melanger(f); };
  const VALEUR = { pourquoi: [3, 3, 2, .5, .5, .5], duel: [3.5], reco: [2.5], qui: [1.6, 1.2, .4, .4, .4, .4], quefait: [1.4, 1, .4, .4, .4, .4] };
  const FORMES = cases.map((c, k) => formesDe(k));
  let meilleur = null;
  const chercher = (k, pris, score, compte, strict) => {
    if (k === N) { if (!meilleur || score > meilleur.score) meilleur = { score, pris: pris.slice() }; return; }
    for (const f of FORMES[k]) {
      if (strict && k > 0 && pris[k - 1] === f) continue;
      const deja = compte[f] || 0;
      if ((f === "reco" || f === "duel") && deja) continue;
      compte[f] = deja + 1; pris.push(f);
      chercher(k + 1, pris, score + VALEUR[f][deja] + Math.random() * .2 - (!strict && k > 0 && pris[k - 1] === f ? 5 : 0), compte, strict);
      pris.pop(); compte[f] = deja;
    }
  };
  chercher(0, [], 0, {}, true);
  if (!meilleur) { S.relache = true; chercher(0, [], 0, {}, false); }
  cases.forEach((c, k) => { c.s.forme = meilleur.pris[k]; });
  if (!meilleur.pris.includes("duel")) milieu = null;
  S.duelMilieu = milieu; S.duelFin = final;
  S.plan = ecrans.map(s => s.type === "fiche" ? s : s.forme === "duel" ? Object.assign({ type: "question" }, milieu) : { type: "question", forme: s.forme, e: s.e });
  // Les chiffres des duels se lisent sur les fiches
  S.chiffres = new Map(especes.map(e => [e, []]));
  for (const d of [milieu, final]) if (d) d.deux.forEach((e, k) => { if (!S.chiffres.get(e).some(c => c.champ === d.champ)) S.chiffres.get(e).push({ champ: d.champ, nom: d.nom, texte: d.textes[k] }); });
  // « Qui suis-je ? » : une espèce qui a deux indices au moins, plutôt pas celle de la question de reconnaissance
  const reco = (cases.find(c => c.s.forme === "reco") || {}).e;
  const riches = especes.filter(e => indicesQsjEnq(S, e).length >= 2);
  const avec = riches.length ? riches : especes;
  S.cible = auHasard(avec.filter(e => e !== reco).length ? avec.filter(e => e !== reco) : avec);
  preparerFinEnq(S);   // R416 (1A) : la dernière question de « Pour finir »
  return S;
}

// ---- R416 (1A) : la fin qui varie ----
const ENQ_ORDRE_SENS = { vitesse_max_kmh: "Du plus lent au plus rapide", poids_max_kg: "Du plus léger au plus lourd", longevite_max_annees: "De la vie la plus courte à la plus longue",
  envergure_max_cm: "De la plus petite envergure à la plus grande", taille_max_cm: "Du plus petit au plus grand" };
// Quatre espèces rangeables : un chiffre de leurs fiches (la même mesure pour la taille), chacun au moins 1,5 fois le précédent.
//   champs : les chiffres à essayer (dans l'ordre) ; rend { champ, nom, sens, especes (dans l'ordre d'affichage), bon (du plus petit au plus grand), textes }
function ordrePossibleEnq(especes, champs) {
  for (const champ of champs) {
    const d = ENQ_DUELS.find(z => z.champ === champ) || { champ, nom: champ };
    const l = especes.map(e => ({ e, c: chiffreEnquete(e, champ) })).filter(z => z.c);
    const groupes = new Map();
    for (const z of l) { const k = z.c.mesure || "-"; if (!groupes.has(k)) groupes.set(k, []); groupes.get(k).push(z); }
    const combis = [];
    for (const g of groupes.values()) {
      if (g.length < 4) continue;
      const tri = g.slice().sort((a, b) => a.c.v - b.c.v);
      const creuser = (k, pris) => { if (pris.length === 4) { combis.push(pris.slice()); return; }
        for (let i = k; i < tri.length; i++) if (!pris.length || tri[i].c.v >= ENQ_DUEL_RAPPORT * pris[pris.length - 1].c.v) { pris.push(tri[i]); creuser(i + 1, pris); pris.pop(); } };
      creuser(0, []);
    }
    if (!combis.length) continue;
    const c = auHasard(combis);
    return { champ, nom: d.nom, sens: ENQ_ORDRE_SENS[champ] || "", bon: c.map(z => z.e), especes: melanger(c.map(z => z.e)), textes: new Map(c.map(z => [z.e, z.c.texte])), valeurs: new Map(c.map(z => [z.e, z.c.v])) };
  }
  return null;
}
// « Touchez toutes celles qui… » : une façon présente chez deux à quatre des espèces (jamais toutes) ; la plus équilibrée, au hasard à égalité
function toutesPossibleEnq(S) {
  const N = S.especes.length, compte = f => S.especes.filter(e => S.info.get(e).facon === f.cle).length;
  const l = S.facons.filter(f => f.qui && compte(f) >= 2 && compte(f) <= 4 && compte(f) < N);
  if (!l.length) return null;
  const meilleur = Math.min(...l.map(f => Math.abs(compte(f) - N / 2)));
  const f = auHasard(l.filter(z => Math.abs(compte(z) - N / 2) === meilleur));
  return { facon: f.cle, f, bonnes: compte(f) };
}
// La fin retenue : parmi celles possibles, pas la dernière jouée (si une autre l'est), puis la moins jouée, au hasard à égalité
function finsJoueesEnq() { const m = (typeof suivi !== "undefined" && suivi && suivi.enqFins) || {}; return { derniere: m.derniere || "", n: m.n || {} }; }
function choisirFinEnq(possibles) {
  const m = finsJoueesEnq(), autres = possibles.filter(f => f !== m.derniere), l = autres.length ? autres : possibles;
  const min = Math.min(...l.map(f => m.n[f] || 0));
  return auHasard(l.filter(f => (m.n[f] || 0) === min));
}
function noterFinEnq(S) {
  if (S.sansEcrire || typeof suivi === "undefined" || !suivi) return;
  const f = S.qmq ? "relier" : S.finForme || "tri", m = suivi.enqFins = suivi.enqFins || {};
  m.n = m.n || {}; m.derniere = f; m.n[f] = (m.n[f] || 0) + 1;
}
function preparerFinEnq(S) {
  const possibles = ["tri"];
  const champs = melanger(ENQ_DUELS.map(d => d.champ)).sort((a, b) => ((S.duelFin && S.duelFin.champ === a) - (S.duelFin && S.duelFin.champ === b)));   // un autre chiffre que le duel final, si possible
  S.ordreFin = ordrePossibleEnq(S.especes, champs);
  if (S.ordreFin) possibles.push("ordre");
  S.toutesFin = toutesPossibleEnq(S);
  if (S.toutesFin) possibles.push("toutes");
  S.finForme = choisirFinEnq(possibles);
  // les chiffres de l'ordre se lisent sur les fiches (rien n'est demandé qu'on n'ait pas vu)
  if (S.finForme === "ordre") for (const e of S.ordreFin.bon) if (!S.chiffres.get(e).some(c => c.champ === S.ordreFin.champ)) S.chiffres.get(e).push({ champ: S.ordreFin.champ, nom: S.ordreFin.nom, texte: S.ordreFin.textes.get(e) });
}
function etapeFinEnq(S) {
  if (S.finForme === "ordre") return { type: "ordre", forme: "ordre", o: S.ordreFin, choix: [], verifie: false, pourFinir: true };
  if (S.finForme === "toutes") return { type: "toutes", forme: "toutes", o: S.toutesFin, choix: {}, verifie: false, pourFinir: true };
  return { type: "tri", forme: "tri", choix: {}, verifie: false, pourFinir: true };
}

// ---- Le déroulé (sans écran : le test de contenu le rejoue tel quel) ----
function especesEtapeEnq(it) { return it.deux || (it.e ? [it.e] : []); }
function optionsRecoEnq(S, e) {
  // R420 (63.09) : les plus ressemblantes des espèces de l'enquête d'abord (sosie, même allure, même ordre, même grande famille ; 45)
  const autres = typeof parRessemblance === "function" ? parRessemblance(e, S.especes.filter(o => o !== e)).slice(0, 2)
    : melanger(S.especes.filter(o => o !== e)).sort((a, b) => (b.onglet === e.onglet) - (a.onglet === e.onglet)).slice(0, 2);
  return melanger([e, ...autres]);
}
// Une question prête à poser
function questionEnq(S, it, plus = {}) {
  const I = S.info.get(it.e), s = Object.assign({ type: "question" }, it, plus);
  if (S.grandeurs && (it.forme === "chiffre" || (it.forme === "duel" && !it.deux))) { questionGrandeurs(S, it, s); return s; }   // R416
  if (it.forme === "chasse" || it.forme === "proie") questionQmq(S, it, s);   // R408
  else if (it.forme === "pourquoi") s.options = melanger([{ v: I.groupe.reponse, bon: true }, ...I.groupe.pieges.slice(0, 2).map(v => ({ v, bon: false }))]);
  else if (it.forme === "quefait") s.options = S.faconsQ.map(f => ({ v: f.cle, bon: f.cle === I.facon }));
  else if (it.forme === "qui") {
    const vues = S.especes.filter(z => S.vuA.has(z.nom_courant));
    s.noms = melanger([it.e, ...melanger(autresPourQuiEnq(S, it.e, vues)).slice(0, 2)]);
    s.options = s.noms.map(o => ({ v: o.nom_courant, bon: o === it.e }));
  } else if (it.forme === "reco") {
    const ph = photosEnquete(it.e, S.t);
    s.photo = ph[1] || ph[0] || photoEsp(it.e); s.noms = optionsRecoEnq(S, it.e); s.options = s.noms.map(o => ({ v: o.nom_courant, bon: o === it.e }));
  } else if (it.forme === "duel") s.options = it.deux.map((e, k) => ({ v: e.nom_courant, bon: k === it.gagnant }));
  return s;
}
// Les retours, regroupés juste avant la fin : une fois par espèce manquée, sous une autre forme que celle manquée, jamais deux
//   formes de suite (ni la même que la dernière question posée). « Que fait… ? », « Qui… ? » et la reconnaissance sont toujours
//   possibles : il reste toujours au moins deux formes par espèce, donc un ordre existe.
function formesRetourEnq(S, r) {
  if (S.qmq) return formesRetourQmq(S, r);   // R408
  if (S.grandeurs) return formesRetourGrandeurs(S, r);   // R416
  const I = S.info.get(r.e), vues = S.especes, f = ["quefait"];
  if (I.groupe) f.push("pourquoi");
  if (I.f.qui && autresPourQuiEnq(S, r.e, vues).length) f.push("qui");
  f.push("reco");
  const dem = S.demande.get(r.e.nom_courant) || new Set();
  return melanger(f.filter(z => z !== r.forme)).sort((a, b) => (dem.has(a) - dem.has(b)) || ((a === "reco") - (b === "reco")));
}
function ordonnerRetoursEnq(S) {
  const attente = melanger(S.retours.slice());
  S.retours = [];
  let trouve = null;
  const chercher = (reste, pris, strict) => {
    if (trouve) return;
    if (!reste.length) { trouve = pris.slice(); return; }
    for (const r of reste) for (const f of formesRetourEnq(S, r)) {
      const avant = pris.length ? pris[pris.length - 1].forme : S.derniereForme;
      // R408 : dans « Qui mange qui ? », deux « Qui chasse… ? » (ou « Que chasse… ? ») de suite sont permis, jamais trois
      const avant2 = pris.length > 1 ? pris[pris.length - 2].forme : pris.length ? S.derniereForme : S.avantDerniereForme;
      if (strict && f === avant && !(S.qmq && (f === "chasse" || f === "proie") && avant2 !== f)) continue;
      pris.push({ forme: f, e: r.e });
      chercher(reste.filter(z => z !== r), pris, strict);
      pris.pop();
      if (trouve) return;
    }
  };
  chercher(attente, [], true);
  if (!trouve && S.qmq) { S.retourMeme = true; chercher(attente, [], true); }   // R408 : la même forme en dernier recours, jamais deux de suite
  if (!trouve) { S.relache = true; chercher(attente, [], false); }
  return trouve || [];
}
// Les indices de « Qui suis-je ? » : tous vus pendant l'enquête (sa façon, son indice, son chiffre), puis comment la reconnaître
function indicesQsjEnq(S, e) {
  const I = S.info.get(e), r = I.indices.slice();
  for (const c of (S.chiffres ? S.chiffres.get(e) : null) || []) r.push(`${c.nom} : jusqu'à ${c.texte}`);
  const i = typeof indiceDe === "function" ? indiceDe(e, S.t) : null;
  if (i && i.court && !(typeof texteDitNom === "function" && texteDitNom(i.court, e))) r.push(`Pour me reconnaître : ${minusculeTexte(i.court)}`);
  return r;
}
function prochaineEnquete(S) {
  // 1. le plan : les fiches et la question de chaque espèce
  if (S.i < S.plan.length) { const p = S.plan[S.i++]; return p.type === "fiche" ? p : questionEnq(S, p); }
  // 2. les retours, regroupés juste avant la fin
  if (!S.file) S.file = ordonnerRetoursEnq(S);
  if (S.file.length) return questionEnq(S, S.file.shift(), { retour: true });
  // 3. « Pour finir » : l'annonce, puis le duel de chiffres, « Qui suis-je ? », et ranger les six en dernier
  //    (R407, choix d'Aubin du 09/12, 19 h 17, A : le tri des six juste avant l'écran de fin)
  if (!S.annonceFaite) { S.annonceFaite = true; return { type: "annonce", forme: "annonce" }; }
  if (S.duelFin && !S.duelFinFait) { S.duelFinFait = true; return questionEnq(S, S.duelFin, { pourFinir: true }); }
  if (!S.qsjFait) { S.qsjFait = true; return { type: "qsj", forme: "qsj", e: S.cible, indices: indicesQsjEnq(S, S.cible), montres: 1, barres: [], trouve: false, noms: melanger(S.especes.slice()), pourFinir: true }; }
  if (!S.triFait) { S.triFait = true; return S.qmq ? relierDebutQmq(S) : etapeFinEnq(S); }   // R408 : « Relier » ; R416 : le tri, l'ordre ou « Touchez toutes celles qui… »
  return null;
}
// Les questions de « Pour finir » : « 1 sur 3 »
function rangPourFinirEnq(S, s) { const l = [...(S.duelFin ? ["duel"] : []), "qsj", S.qmq ? "relier" : S.finForme || "tri"]; return { rang: l.indexOf(s.forme) + 1, sur: l.length }; }
// Passer à l'écran suivant (rend l'étape, ou null à la fin)
function enqueteEtapeSuivante(S) {
  const s = prochaineEnquete(S);
  if (!s) return null;
  S.etape = s; S.choisi = null; S.n++;
  if (s.type === "fiche") { S.vuA.set(s.e.nom_courant, S.n); if (!S.etat.get(s.e.nom_courant)) S.etat.set(s.e.nom_courant, "vu");
    // R409 (5A) : le fait « Étonnant » lu sur une fiche d'enquête compte pour le badge « Étonnant ! »
    const I = S.info.get(s.e); if (I && I.etonnant && !S.sansEcrire && typeof noterEtonnantVu === "function") noterEtonnantVu(I.etonnantId || `enquete|${S.theme}|${s.e.nom_courant}`); }
  else if (s.type !== "annonce") {
    S.avantDerniereForme = S.derniereForme; S.derniereForme = s.forme;
    if (s.type === "question" && s.forme !== "duel") { if (!S.demande.has(s.e.nom_courant)) S.demande.set(s.e.nom_courant, new Set()); S.demande.get(s.e.nom_courant).add(s.forme); }
  }
  S.faites.push(s);
  return s;
}
// Écrire sur la page ce que l'enquête a montré et que le joueur vient d'utiliser juste. Rend le nombre de cases écrites à l'instant.
function ecrireEnq(S, e, champ) {
  if (caseEcriteEnq(e, champ)) return 0;
  if (S.sansEcrire) { if (S.ecrites.some(z => z.nom === e.nom_courant && z.champ === champ)) return 0; S.ecrites.push({ nom: e.nom_courant, champ, chapitre: "" }); return 1; }
  const ch = typeof noterDepuisJeu === "function" ? noterDepuisJeu(e, champ) : "";
  if (ch) S.ecrites.push({ nom: e.nom_courant, champ, chapitre: ch });
  return ch ? 1 : 0;
}
// La case pleine d'une bonne réponse (« ✓ En hiver · Reste ») ; déjà remplie : la même case, sans autre phrase
function noterEcritEnq(S, s, especes, champ, nomCase, valeur) {
  const n = especes.reduce((t, e) => t + ecrireEnq(S, e, champ), 0);
  s.ecrit = { neuf: n > 0, plusieurs: especes.length > 1, nomCase, valeur };
}
// Une réponse. rep : le rang de l'option (question) ; rien pour le tri (ses choix sont dans s.choix) ; le nom (Qui suis-je ?)
// R478 (19/12/2026, Notion 70.06, décision d'Aubin du 18/12, 22 h 49 : les tableaux « Leur vie » ne bloquent jamais) —
//   VERIFIER_TOUJOURS : « Vérifier » est toujours actif (tri, ordre, « Touchez toutes celles qui… », ici et dans la sortie, 53) ;
//   une ligne laissée vide compte comme une erreur (dans l'ordre : chaque espèce pas encore rangée). Avant, le bouton restait
//   gris tant qu'une ligne était vide, et le joueur ne savait pas pourquoi. Retour en arrière : VERIFIER_TOUJOURS = false.
let VERIFIER_TOUJOURS = true;
document.documentElement.classList.toggle("vt478", VERIFIER_TOUJOURS);
function enqueteRepondre(S, s, rep) {
  const th = S.th, rate = e => { S.rates.add(e.nom_courant); S.apres.delete(e.nom_courant); S.etat.set(e.nom_courant, "err"); };
  if (s.type === "question") {
    if (S.choisi !== null) return;
    S.choisi = rep; s.juste = !!s.options[rep].bon;
    const e = s.e, n = e.nom_courant;
    if (s.juste) {
      if (!s.pourFinir) { S.etat.set(n, "ok"); if (S.rates.has(n)) S.apres.add(n); }
      if (s.forme === "duel") { noterEcritEnq(S, s, s.deux, s.champ, "Ses chiffres", s.nom); if (!S.sansEcrire && typeof compterProg === "function") compterProg("duels"); }   // R409 : « Champion du Duel »
      else if (s.forme === "reco") s.ecrit = { neuf: true, plusieurs: false, nomCase: "Votre histoire", valeur: estNomMasculin(e) ? "Reconnu" : "Reconnue", histoire: true };
      else if (s.forme === "chasse" || s.forme === "proie") {   // R408 : le lien trouvé s'écrit sur les deux pages ; « ✓ Ses liens · Chassé par la belette »
        const [a, b] = s.forme === "chasse" ? [s.autre, e] : [e, s.autre];
        noterLienQmq(S, a, b);
        s.ecrit = { neuf: true, plusieurs: false, nomCase: caseCourteEnq(S), valeur: s.forme === "chasse" ? `${chasseParQmq(e)} ${leNom(a)}` : `Chasse ${leNom(b)}` };
      }
      else if (s.forme === "chiffre") noterEcritEnq(S, s, [e], s.champ, "Ses chiffres", s.nom);   // R416 : Petits et grands
      else noterEcritEnq(S, s, [e], caseChampEnq(th, e), caseCourteEnq(S), valeurCourteEnq(S, e));
    } else {
      const dejaRate = S.rates.has(n);
      rate(e);
      if (!s.pourFinir && !s.retour && !dejaRate) { S.retours.push({ e, forme: s.forme }); s.reviendra = true; }
    }
  } else if (s.type === "tri") {
    if (s.verifie) return;
    s.verifie = true; S.choisi = 0; s.bons = 0;
    for (const e of S.especes) {
      const ok = s.choix[e.nom_courant] === S.info.get(e).facon;
      if (ok) { s.bons++; ecrireEnq(S, e, caseChampEnq(th, e)); } else rate(e);
    }
  } else if (s.type === "ordre") {   // R416 : « Rangez-les dans l'ordre » : une espèce à sa place écrit son chiffre
    if (s.verifie || (!VERIFIER_TOUJOURS && s.choix.length !== s.o.especes.length)) return;
    s.verifie = true; S.choisi = 0; s.bons = 0;
    s.choix.forEach((n, k) => { const e = s.o.especes.find(z => z.nom_courant === n);
      if (s.o.bon[k] === e) { s.bons++; ecrireEnq(S, e, s.o.champ); } else rate(e); });
    for (const e of s.o.especes) if (!s.choix.includes(e.nom_courant)) rate(e);   // R478 : pas rangée = une erreur
    if (s.bons === s.o.especes.length && !S.sansEcrire && typeof compterProg === "function") compterProg("duels");
  } else if (s.type === "toutes") {   // R416 : « Touchez toutes celles qui… » : touchée si et seulement si elle a cette façon
    if (s.verifie) return;
    s.verifie = true; S.choisi = 0; s.bons = 0;
    for (const e of S.especes) {
      const dedans = S.info.get(e).facon === s.o.facon, ok = !!s.choix[e.nom_courant] === dedans;
      // la case s'écrit quand la réponse dit sa façon : touchée à raison, ou laissée à raison quand il n'y a que deux façons
      if (ok) { s.bons++; if (dedans || th.facons.length === 2) { s.pages = (s.pages || 0) + 1; ecrireEnq(S, e, caseChampEnq(th, e)); } } else rate(e);
    }
  } else if (s.type === "qsj") {
    if (s.trouve || s.barres.includes(rep)) return;
    if (rep === s.e.nom_courant) { s.trouve = true; S.choisi = 0;
      if (!S.sansEcrire && typeof compterProg === "function") compterProg("qsj");   // R409 : « Détective »
      if (S.qmq) { const I = S.info.get(s.e), a = I.chasse[0] ? [s.e, I.chasse[0]] : [I.craint[0], s.e];   // R408 : son premier lien
        noterLienQmq(S, a[0], a[1]); s.ecrit = { neuf: true, plusieurs: false, nomCase: caseCourteEnq(S), valeur: a[0] === s.e ? `Chasse ${leNom(a[1])}` : `${chasseParQmq(s.e)} ${leNom(a[0])}` }; }
      else if (S.grandeurs) noterEcritEnq(S, s, [s.e], S.mesureChamp, "Ses chiffres", S.mesureNom);   // R416
      else noterEcritEnq(S, s, [s.e], caseChampEnq(th, s.e), caseCourteEnq(S), valeurCourteEnq(S, s.e)); }
    else { s.barres.push(rep); s.montres = Math.min(s.indices.length, s.montres + 1); if (s.barres.length === 1) rate(s.e); }
  }
}
// La fin : ce que l'enquête garde (pour 62.02), la note de « Votre histoire », le renvoi au terrain
function enqueteFinir(S) {
  S.fin = true; S.etape = null;
  S.premier = S.especes.filter(e => !S.rates.has(e.nom_courant));
  if (S.qmq) S.manque = manquantesQmq(S);   // R408 (3B) : les chasseurs et proies pas encore au carnet
  S.renvoi = renvoiTerrainEnquete(S);
  if (S.sansEcrire) return;
  const su = suiviEnquete(S.theme, S.t);
  su.jouees++; su.finies++; su.quand = Date.now(); su.cases = (su.cases || 0) + S.ecrites.length;
  if (S.qmq) su.liens = (su.liens || 0) + S.liensTrouves.size;   // R408
  su.revues = su.revues || {};
  for (const e of S.especes) su.revues[e.nom_courant] = (su.revues[e.nom_courant] || 0) + 1;
  delete su.ouverte; delete su.vedette;
  noterFinEnq(S);   // R416 (1A) : la dernière fin jouée
  if (S.grandeurs) suivi.enqGrandeur = S.mesure;   // R416 (3B) : la durée de vie et la taille à tour de rôle
  if (typeof noterFinChemin === "function") noterFinChemin("enquete", { t: S.t, theme: S.theme, renvoi: S.renvoi });   // R410 : le chemin (49) ; jamais deux enquêtes de suite
  if (typeof noterEnqueteHistoire === "function")
    for (const e of S.especes) noterEnqueteHistoire(e, S.theme, S.t, S.info.get(e).retenir, !S.rates.has(e.nom_courant), S.apres.has(e.nom_courant));
  // R409 : les espèces devenues familières avec cette enquête (toutes leurs cases de thèmes, 38) : une ligne à la fin
  //   R429 (2A) : « connue » (55) remplace « familière » : plus de ligne « … vous est maintenant familière »
  S.familieres = false && typeof estFamiliereR409 === "function" && typeof casesComprendre === "function"
    ? S.especes.filter(e => estFamiliereR409(e) && S.ecrites.some(z => z.nom === e.nom_courant && [...casesComprendre(e)].includes(z.champ))) : [];
  if (typeof gainsEnqueteProg === "function") gainsEnqueteProg(S);   // R409 : +1 par case écrite pour la première fois ; sinon rejouée
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
}
// Le renvoi au terrain (10A) : une espèce du thème pas encore au carnet, dans ce territoire, et un vrai lieu où elle attend :
//   de préférence un lieu ouvert, proche du lieu de la sortie (ou du lieu en cours), sinon un lieu à ouvrir.
//   Elle reste mystérieuse : le texte écrit à l'étape R404 s'il existe, sinon « Un oiseau qui quitte la région pour l'hiver ».
function mystereEnq(theme, t, e, S) {
  if (theme === GRANDEURS_THEME) return mystereGrandeurs(S, e);   // R416
  const I = infoEnquete(theme, t, e);
  if (!I) return "";
  return I.mystere || `${ENQ_GROUPES_MOTS[e.onglet] || "Un animal"} qui ${I.retenir}`;
}
function renvoiTerrainEnquete(S) {
  const t = S.t, lieux = chapitresDe(t), rg = nom => lieux.findIndex(c => c.nom === nom);
  const ici = S.x && S.x.chapitre ? S.x.chapitre : (typeof lieuAReprendre === "function" && lieuAReprendre(t) ? lieuAReprendre(t).nom : "");
  const l = [];
  for (const x of expeditionsDe(t)) {
    if (!x.chapitre || !x.liste) continue;
    const c = chapitreParNom(t, x.chapitre);
    if (!c) continue;
    for (const e of x.liste) {
      if (estIdentifiee(e) || !jouableEnJeu(e) || !(S.qmq ? S.manque.has(e.nom_courant) : S.grandeurs ? !!chiffreEnquete(e, S.mesureChamp) : valeurThemeEnq(S.th, e))) continue;   // R408 : une espèce en silhouette
      l.push({ e, x, lieu: x.chapitre, mystere: S.qmq ? S.manque.get(e.nom_courant).mystere : mystereEnq(S.theme, t, e, S), ecrit: !S.qmq && !!(ligneEnquete(S.theme, t, e) || {}).mystere, ouvert: chapitreOuvert(t, c),
        expOuverte: typeof estOuverte === "function" && estOuverte(x), saison: typeof sortieDeSaison !== "function" || sortieDeSaison(x), loin: rg(ici) < 0 ? rg(x.chapitre) : Math.abs(rg(x.chapitre) - rg(ici)), h: Math.random() });
    }
  }
  l.sort((a, b) => (b.ouvert - a.ouvert) || (b.expOuverte - a.expOuverte) || (b.saison - a.saison) || (b.ecrit - a.ecrit) || (a.loin - b.loin) || (a.h - b.h));
  return l[0] || null;
}

// ==================================================================
// LES ÉCRANS
// ==================================================================
function lancerEnquete(theme, t, o = {}) {
  const S = composerEnquete(theme, t, o);
  if (!S) { afficherBulle("Cette enquête s'ouvrira quand votre carnet aura assez d'espèces de ce territoire"); return false; }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof debutJournalCarnet === "function") debutJournalCarnet();   // R422 (53)
  enquete = S;
  suiviEnquete(theme, t).jouees += 0;      // (la ligne existe ; une enquête compte « jouée » quand elle est finie)
  if (!S.sansEcrire && typeof noterPartie === "function") {   // R424 : le jour et l'heure de jeu (12) ; pas pour une enquête reprise
    const ec = typeof cheminLu === "function" ? cheminLu().enCours : null;
    if (!(ec && ec.genre === "enquete" && ec.theme === theme && ec.t === t)) noterPartie();
  }
  if (!S.sansEcrire && typeof noterDepartChemin === "function") noterDepartChemin("enquete", { theme, t });   // R410 : une partie commencée (49)
  montrer("sortie");
  dessinerEnquete();
  window.scrollTo(0, 0);
  return true;
}
function enqueteSuivante() {
  const S = enquete;
  if (!S) return;
  S.entree = false;
  if (!enqueteEtapeSuivante(S)) enqueteFinir(S);
  dessinerEnquete();
  window.scrollTo(0, 0);
}
function quitterEnquete() {
  const S = enquete;
  enquete = null;
  if (S && S.depuis === "sortie" && S.x && !S.fin && S.entree) { ouvrirLieu(S.x.territoire, S.x.chapitre); return; }
  if (S && S.depuis === "accueil" && !S.fin) { montrer("maison"); window.scrollTo(0, 0); return; }   // R410 : lancée depuis la suite de l'Accueil
  montrer("carnet"); window.scrollTo(0, 0);
}
function sonEnq(juste) { if (typeof jouerSon === "function") { try { jouerSon(juste ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } } }

function rondEnq(e, classe) { return `<span class="so-rond ${classe || ""}">${imgMini(photoEsp(e), "")}</span>`; }
function pictoEnq(cle) { return `<span class="eq-picto" aria-hidden="true">${ENQ_PICTOS[cle] || ""}</span>`; }
// Les ronds du haut : un par espèce. « ici » (l'anneau ocre) seulement quand la question nomme l'espèce (jamais quand il faut la trouver).
function rondsHautEnq(S) {
  const s = S.etape, nomme = s && s.type === "question" && ["pourquoi", "quefait", "duel", "chasse", "proie", "chiffre"].includes(s.forme) && S.choisi === null;   // R408 : « Qui chasse le … ? » nomme l'espèce
  const ici = nomme ? especesEtapeEnq(s).map(e => e.nom_courant) : [];
  const dits = { "": "pas encore vue", vu: "découverte", ok: "réussie", err: "à revoir" };
  return `<div class="eq-hauts" role="img" aria-label="${S.especes.length} espèces : ${S.especes.filter(e => S.etat.get(e.nom_courant) === "ok").length} réussies">${S.especes.map(e => {
    const n = e.nom_courant, et = S.etat.get(n) || "";
    return `<span class="eq-haut${et ? " " + et : ""}${ici.includes(n) ? " ici" : ""}" data-etat="${et}" title="${dits[et]}">${et ? imgMini(photoEsp(e), "") : ""}${et === "ok" ? `<i aria-hidden="true">✓</i>` : ""}</span>`; }).join("")}</div>`;
}
function teteEnquete(S) {
  return `<header class="so-tete"><button type="button" class="so-quitter" id="so-quitter" aria-label="Quitter et revenir au carnet">←</button>
    <div class="so-titres"><b>${echapper(S.th.enquete)}</b><small>${echapper(S.t)} · ${S.especes.length} espèces de votre carnet</small></div></header>${S.fin ? "" : rondsHautEnq(S)}`;
}
function htmlEntreeEnquete(S) {
  const th = S.th, N = S.especes.length, nb = (ENQ_NOMBRES[N] || String(N));
  const presentes = new Set(S.facons.map(f => f.cle));
  return `<div class="so-carte eq-entree"><div class="so-corps">
      <small class="so-etiq">${S.depuis === "sortie" ? "Une enquête s'ouvre" : "Une enquête du Carnet"}</small>
      <h1 class="so-nom">${echapper(th.titre)}</h1>
      <p class="so-sous">${echapper(th.accroche || "")}</p>
      ${S.grandeurs ? htmlEntreeGrandeurs(S) : S.qmq ? `<div class="eq-facons n2"><span class="eq-facon">${pictoEnq("chasse")}<b>Qui chasse ?</b><small>ses proies</small></span><span class="eq-facon">${pictoEnq("craint")}<b>Qui craint ?</b><small>ses chasseurs</small></span></div>`   /* R408 */
        : `<div class="eq-facons n${S.faconsQ.length}">${S.faconsQ.map(f => `<span class="eq-facon${presentes.has(f.cle) ? "" : " absent"}">${pictoEnq(f.cle)}<b>${echapper(f.nom)}</b><small>${echapper(f.court)}</small></span>`).join("")}</div>`}
      <p class="eq-regle"><b>${nb} espèces de votre carnet.</b> Pour chacune, vous découvrez d'abord ${echapper(th.apprend)} ; une question vient un peu plus loin. Réussie, la réponse remplit une case de sa page.</p>
      <p class="eq-regle">En haut, les ${nb.toLowerCase()} ronds : la photo apparaît quand vous découvrez l'espèce, le rond se coche quand vous avez réussi sa question.</p>
      <p class="eq-six">3 à 4 minutes</p>
    </div></div>`;
}
function htmlFicheEnquete(S, s) {
  if (S.qmq) return htmlFicheQmq(S, s);   // R408
  const e = s.e, I = S.info.get(e), th = S.th, ph = photosEnquete(e, S.t)[0] || photoEsp(e);
  const chiffres = (S.chiffres.get(e) || []).filter(c => !S.grandeurs || c.champ !== S.mesureChamp);   // R416 : Petits et grands le dit déjà dans « À retenir »
  // R406 (choix d'Aubin du 09/12, 18 h 46) : plus rien sur la fiche de ce qui reste à écrire ; la case n'apparaît qu'une fois réussie
  return `<div class="so-carte"><div class="so-photo">${imgEntiere(ph, e.nom_courant)}</div><div class="so-corps">
      <small class="so-etiq">Dans votre carnet · à découvrir</small>
      <h1 class="so-nom">${echapper(e.nom_courant)}</h1><p class="so-latin">${echapper(e.nom_scientifique || "")}</p>
      <div class="so-cle eq-cle"><small>À retenir · ${echapper(th.court)}</small><p>${pictoEnq(I.facon)}<span>${echapper(majuscule(I.retenir))}${I.complement ? `<small class="eq-complement">${echapper(I.complement)}</small>` : ""}</span></p></div>
      <ul class="so-lignes">
        ${I.groupe ? `<li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.pourquoi}</span><span><b>${echapper(I.groupe.titre)}</b>${echapper(I.groupe.raison)}</span></li>` : ""}
        ${chiffres.map(c => `<li><span class="so-ico" aria-hidden="true">${ENQ_PICTOS.chiffre}</span><span><b>${echapper(c.nom)}</b>Jusqu'à ${echapper(c.texte)}</span></li>`).join("")}
        ${I.etonnant ? `<li><span class="so-ico" aria-hidden="true">${ICONE_SO.etonnant}</span><span><b>Étonnant</b>${echapper(I.etonnant)}</span></li>` : ""}
      </ul>
    </div></div>`;
}
// R406 : la case pleine et cochée, sous le retour d'une bonne réponse (la même, que la case soit neuve ou déjà remplie)
function caseEnq(nomCase, valeur) {
  return `<span class="eq-case"><i aria-hidden="true">✓</i><span>${echapper(nomCase)}${valeur ? ` · <b>${echapper(valeur)}</b>` : ""}</span></span>`;
}
function ligneEcritEnq(s) { return s.ecrit ? caseEnq(s.ecrit.nomCase, s.ecrit.valeur) : ""; }
function etiquetteEnq(S, s) {
  if (s.etiq) return s.etiq;   // R422 : une question de savoir sur le terrain (53)
  if (s.pourFinir) { const r = rangPourFinirEnq(S, s); return `Pour finir · ${r.rang} sur ${r.sur}`; }
  return s.retour ? `${IlElle(s.e)} revient` : "Question";   // R420 (63.16) : le même mot que dans la sortie (avant : « Retour · Martinet noir »)
}
function htmlQuestionEnquete(S, s) {
  const rep = S.choisi !== null, e = s.e, I = S.info.get(e);
  const etat = (o, k) => !rep ? "" : o.bon ? " ok" : k === S.choisi ? " non" : " eteint";
  const cache = s.retour && (s.forme === "reco" || s.forme === "qui");   // (« Retour · Campagnol des champs » pour « Qui chasse… ? » ne dit pas la réponse)        // « Retour · Martinet noir » dirait la réponse
  const etiq = cache ? `${IlElle(e)} revient` : etiquetteEnq(S, s);   // R420 (63.16) : comme dans la sortie
  let haut = "", titre = "", choix = "", fb = "";
  const duo = (liste, textes) => `<div class="eq-duel${liste.length === 3 ? " trois" : ""}">${s.options.map((o, k) => { const d = liste[k];
      return `<button type="button" class="eq-duelliste${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}><span class="eq-duel-photo">${imgMini(photoEsp(d), "")}</span><b>${echapper(d.nom_courant)}</b>${rep && textes ? `<small>${echapper(textes[k])}</small>` : ""}</button>`; }).join("")}</div>`;
  if (s.forme === "pourquoi") {
    haut = `<div class="eq-qui">${rondEnq(e, "moyen")}</div>`; titre = I.groupe.question;
    choix = `<div class="so-opts phrases">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.v)}</button>`).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "C'est cela." : "En fait :"}</b> ${echapper(I.groupe.raison)}</p>`;
  } else if (s.forme === "quefait") {
    haut = `<div class="eq-qui">${rondEnq(e, "moyen")}</div>`; titre = gabaritEnq(S.th.question_facon, e);
    choix = `<div class="eq-trois n${s.options.length}">${s.options.map((o, k) => { const f = faconEnquete(S.th, o.v);
      return `<button type="button" class="eq-choix${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${pictoEnq(f.cle)}<b>${echapper(f.verbe)}</b><small>${echapper(f.court)}</small></button>`; }).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "Oui." : "Non."}</b> ${echapper(IlElle(e))} ${echapper(I.retenir)}.</p>`;
  } else if (s.forme === "chasse" || s.forme === "proie") {   // R408 : « Qui chasse le … ? », « Que chasse le … ? » (trois photos déjà vues)
    haut = `<div class="eq-qui">${rondEnq(e, "moyen")}</div>`; titre = gabaritEnq(s.forme === "chasse" ? S.th.textes.question_chasse : S.th.textes.question_proie, e); choix = duo(s.noms);
    const [a, b] = s.forme === "chasse" ? [s.autre, e] : [e, s.autre];
    if (rep) fb = `<p><b>${s.juste ? "Oui." : `C'était ${echapper(leNom(s.autre))}.`}</b> ${echapper(LeNom(a))} chasse ${echapper(leNom(b))}.</p>`;
  } else if (s.forme === "qui") {
    titre = I.qui || I.f.qui; choix = duo(s.noms);   // R420 (63.16) : la question propre à la valeur de la fiche, si le classeur en donne une
    if (rep) fb = `<p><b>${s.juste ? "Oui, c'est" : "C'était"} ${echapper(leNom(e))}.</b> ${echapper(IlElle(e))} ${echapper(I.retenir)}.</p>`;
  } else if (s.forme === "reco") {
    haut = `<div class="so-photo">${imgEntiere(s.photo, "")}</div>`; titre = "Qui est-ce ?";
    choix = `<div class="so-opts">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.v)}</button>`).join("")}</div>`;
    const i = typeof indiceDe === "function" ? indiceDe(e, S.t) : null;
    if (rep) fb = `<p><b>${s.juste ? "C'est bien" : "C'était"} ${echapper(leNom(e))}</b>${i ? ` : ${echapper(finCourt(i.court))}` : "."}</p>`;
  } else if (s.forme === "chiffre") {   // R416 (Petits et grands) : « Jusqu'à quel âge … ? », trois chiffres des espèces de l'enquête
    haut = `<div class="eq-qui">${rondEnq(e, "moyen")}</div>`; titre = s.question;
    choix = `<div class="so-opts">${s.options.map((o, k) => `<button type="button" class="so-opt${etat(o, k)}" data-i="${k}"${rep ? " disabled" : ""}>${echapper(o.v)}</button>`).join("")}</div>`;
    if (rep) fb = `<p><b>${s.juste ? "Oui." : "Non."}</b> ${echapper(IlElle(e))} ${echapper(I.retenir)}.</p>`;
  } else if (s.forme === "duel") {
    titre = s.question; choix = duo(s.deux, s.textes);
    const p = s.deux[1 - s.gagnant], g = s.deux[s.gagnant];   // R416 : le gagnant (dans Petits et grands, la question d'une espèce peut être perdue par elle)
    if (rep) fb = `<p><b>${echapper(LeNom(g))}</b> : jusqu'à ${echapper(s.textes[s.gagnant])}, contre ${echapper(s.textes[1 - s.gagnant])} pour ${echapper(leNom(p))}.</p>`;
  }
  const revient = s.reviendra ? `<small class="so-revient">${IlElle(e)} reviendra avant la fin.</small>` : "";
  const retour = rep ? `<div class="so-fb ${s.juste ? "ok" : "non"}">${fb}${s.juste ? ligneEcritEnq(s) : revient}</div>` : "";
  return `<div class="so-carte so-q eq-q-${s.forme}">${s.forme === "reco" ? haut : ""}<div class="so-corps"><small class="so-etiq">${echapper(etiq)}</small>${s.forme === "reco" ? "" : haut}
      <h1 class="so-question">${echapper(titre)}</h1>${choix}${retour}</div></div>`;
}
// « Pour finir : trois questions » (l'annonce)
function htmlAnnonceEnquete(S) {
  const N = S.especes.length, nb = (ENQ_NOMBRES[N] || String(N)).toLowerCase();
  const fin = S.qmq ? S.th.textes.annonce_relier : S.finForme === "ordre" ? `Ranger quatre espèces dans l'ordre : ${minusculeTexte(S.ordreFin.sens)}`   // R416 (1A)
    : S.finForme === "toutes" ? `Trouver toutes celles qui conviennent` : `Ranger les ${nb} : ${listeOuEnq(S.faconsQ.map(f => minusculeTexte(f.verbe)))}`;
  const lignes = [...(S.duelFin ? ["Un duel de chiffres"] : []), "Qui suis-je ?", fin];   // R407 : le tri en dernier ; R408 : « Relier »
  return `<div class="so-carte eq-annonce"><div class="so-corps">
      <small class="so-etiq">Les ${nb} espèces sont vues</small>
      <h1 class="so-nom">Pour finir : ${(ENQ_NOMBRES[lignes.length] || "").toLowerCase()} questions</h1>
      <ol class="eq-liste">${lignes.map(l => `<li>${echapper(l)}</li>`).join("")}</ol>
      <p class="so-sous">Les ${nb} ronds en haut vous montrent les questions déjà réussies.</p>
    </div></div>`;
}
function htmlTriEnquete(S, s) {
  const lignes = S.especes.map(e => { const n = e.nom_courant, bonne = S.info.get(e).facon, c = s.choix[n];
    const boutons = S.faconsQ.map(f => { const etat = !s.verifie ? (c === f.cle ? " choisi" : "") : f.cle === bonne ? " ok" : c === f.cle ? " non" : " eteint";
      return `<button type="button" class="eq-tri-b${etat}" data-tri="${echapper(n)}" data-f="${f.cle}"${s.verifie ? " disabled" : ""} aria-label="${echapper(n)} : ${echapper(f.verbe)}"${c === f.cle ? ` aria-pressed="true"` : ""}>${pictoEnq(f.cle)}</button>`; }).join("");
    return `<li class="eq-tri-l${s.verifie ? (c === bonne ? " ok" : " non") : ""}">${rondEnq(e, "petit")}<b>${echapper(n)}</b><span class="eq-tri-bs n${S.faconsQ.length}">${boutons}</span></li>`; }).join("");
  const legende = `<div class="eq-tri-leg"><span></span><span class="eq-tri-bs n${S.faconsQ.length}">${S.faconsQ.map(f => `<small>${echapper(f.verbe)}</small>`).join("")}</span></div>`;
  const N = S.especes.length;
  const fb = s.verifie ? `<div class="so-fb ${s.bons === N ? "ok" : "non"}"><p><b>${s.bons} sur ${N} bien rangée${s.bons > 1 ? "s" : ""}.</b>${s.bons < N ? " Les bonnes cases sont en vert." : ""}</p>${s.bons ? caseEnq(caseCourteEnq(S), `${s.bons} page${s.bons > 1 ? "s" : ""}`) : ""}</div>` : "";
  return `<div class="so-carte so-q eq-q-tri"><div class="so-corps"><small class="so-etiq">${echapper(etiquetteEnq(S, s))}</small>
      <h1 class="so-question">${echapper(S.th.question_tri)}</h1>${legende}<ul class="eq-tri">${lignes}</ul>${fb}</div></div>`;
}
// R416 (1A) : « Rangez-les dans l'ordre » : quatre photos à toucher dans l'ordre (toucher une photo choisie la retire)
function htmlOrdreEnquete(S, s) {
  const o = s.o, N = o.especes.length;
  const cartes = o.especes.map(e => { const n = e.nom_courant, k = s.choix.indexOf(n), juste = s.verifie && o.bon[k] === e;
    const etat = !s.verifie ? (k >= 0 ? " choisi" : "") : juste ? " ok" : " non";
    return `<button type="button" class="eq-duelliste eq-ordre-b${etat}" data-ordre="${echapper(n)}"${s.verifie ? " disabled" : ""}${k >= 0 ? ` aria-pressed="true"` : ""} aria-label="${echapper(n)}${k >= 0 ? ` : ${k + 1}` : ""}">`
      + `<span class="eq-duel-photo">${imgMini(photoEsp(e), "")}${k >= 0 ? `<i class="eq-rang" aria-hidden="true">${k + 1}</i>` : ""}</span><b>${echapper(n)}</b>${s.verifie ? `<small>${echapper(o.textes.get(e))}</small>` : ""}</button>`; }).join("");
  const fb = s.verifie ? `<div class="so-fb ${s.bons === N ? "ok" : "non"}"><p><b>${s.bons === N ? "C'est le bon ordre." : `${s.bons} sur ${N} à leur place.`}</b> ${o.bon.map(e => `${e.nom_courant} (${o.textes.get(e)})`).map(echapper).join(", puis ")}.</p>${s.bons ? caseEnq("Ses chiffres", o.nom) : ""}</div>` : "";
  return `<div class="so-carte so-q eq-q-ordre"><div class="so-corps"><small class="so-etiq">${echapper(etiquetteEnq(S, s))}</small>
      <h1 class="so-question">Rangez-les dans l'ordre</h1><p class="eq-consigne">${pictoEnq(S.grandeurs ? S.mesure : "ordre")}<span>${echapper(o.sens)} : touchez-les l'une après l'autre.</span></p>
      <div class="eq-duel eq-ordre">${cartes}</div>${fb}</div></div>`;
}
// R416 (1A) : « Touchez toutes celles qui… » : la question à l'envers d'une façon, toutes les espèces de l'enquête
function htmlToutesEnquete(S, s) {
  const o = s.o, N = S.especes.length;
  const cartes = S.especes.map(e => { const n = e.nom_courant, pris = !!s.choix[n], dedans = S.info.get(e).facon === o.facon;
    const etat = !s.verifie ? (pris ? " choisi" : "") : pris === dedans ? (dedans ? " ok" : " eteint") : " non";
    return `<button type="button" class="eq-duelliste eq-toutes-b${etat}" data-toutes="${echapper(n)}"${s.verifie ? " disabled" : ""} aria-pressed="${pris}">`
      + `<span class="eq-duel-photo">${imgMini(photoEsp(e), "")}${pris ? `<i class="eq-rang" aria-hidden="true">✓</i>` : ""}</span><b>${echapper(n)}</b></button>`; }).join("");
  const bonnes = S.especes.filter(e => S.info.get(e).facon === o.facon).map(e => e.nom_courant), liste = bonnes.length > 1 ? bonnes.slice(0, -1).join(", ") + " et " + bonnes[bonnes.length - 1] : bonnes[0];
  const fb = s.verifie ? `<div class="so-fb ${s.bons === N ? "ok" : "non"}"><p><b>${s.bons === N ? "Toutes trouvées." : `${s.bons} sur ${N} bien jugées.`}</b> Les bonnes réponses : ${echapper(liste)}.</p>${s.pages ? caseEnq(caseCourteEnq(S), `${s.pages} page${s.pages > 1 ? "s" : ""}`) : ""}</div>` : "";
  return `<div class="so-carte so-q eq-q-toutes"><div class="so-corps"><small class="so-etiq">${echapper(etiquetteEnq(S, s))}</small>
      <h1 class="so-question">${echapper(o.f.qui)}</h1><p class="eq-consigne">${pictoEnq(o.facon)}<span>Touchez toutes celles qui conviennent : il y en a ${(ENQ_NOMBRES[o.bonnes] || String(o.bonnes)).toLowerCase()}.</span></p>
      <div class="eq-duel eq-toutes">${cartes}</div>${fb}</div></div>`;
}
function htmlQsjEnquete(S, s) {
  const indices = s.indices.slice(0, s.trouve ? s.indices.length : s.montres).map((t, k) => `<li${k === s.montres - 1 && !s.trouve && k > 0 ? ` class="neuf"` : ""}>${echapper(t)}</li>`).join("");
  const noms = s.noms.map(e => { const n = e.nom_courant, barre = s.barres.includes(n), ok = s.trouve && e === s.e;
    return `<button type="button" class="so-opt${ok ? " ok" : barre ? " eq-barre" : s.trouve ? " eteint" : ""}" data-qsj="${echapper(n)}"${barre || s.trouve ? " disabled" : ""}>${echapper(n)}</button>`; }).join("");
  const I = S.info.get(s.e);
  const fb = s.trouve ? `<div class="so-fb ok"><span class="so-fb-mini">${imgMini(photoEsp(s.e), "")}</span><p><b>C'est bien ${echapper(leNom(s.e))}.</b> ${echapper(majuscule(ilElle(s.e)))} ${echapper(I.retenir)}.</p>${ligneEcritEnq(s)}</div>`
    : s.barres.length ? `<p class="so-aide eq-aide-qsj">Ce n'est pas ${echapper(leNom(especeParNom(s.barres[s.barres.length - 1])))}. ${s.montres > s.barres.length ? "Un indice de plus." : "Relisez les indices."}</p>` : "";
  return `<div class="so-carte so-q eq-q-qsj"><div class="so-corps"><small class="so-etiq">${echapper(etiquetteEnq(S, s))}</small>
      <h1 class="so-question">Qui suis-je ?</h1><ol class="eq-indices">${indices}</ol><div class="so-opts eq-noms">${noms}</div>${fb}</div></div>`;
}
// R408 : le renvoi au terrain et les boutons de fin (communs à tous les thèmes)
function htmlRenvoiEnq(S) {
  const r = S.renvoi;
  if (!r) return "";
  const fem = /^Une\b/.test(r.mystere), ou = auLieuEnquete(r.lieu);
  if (r.ouvert) return `<div class="eq-renvoi"><small class="so-etiq">Sur le terrain</small>
        <p><b>Il en manque ${fem ? "une" : "un"} dans votre carnet.</b> ${echapper(finCourt(r.mystere))} ${fem ? "Elle" : "Il"} vous attend tout près, ${echapper(ou)}.</p></div>`;
  // R409 (3A) : un lieu fermé d'un territoire ouvert : « Ouvrir avec 1 clé », sinon comment il s'ouvre gratuitement
  const c = chapitreParNom(S.t, r.lieu), p = c ? lieuPrecedent(S.t, c) : null;
  const gratuit = p ? `${echapper(r.lieu)} s'ouvre avec la médaille d'argent ${echapper(deLieu(p.nom))}.` : "";
  return `<div class="eq-renvoi eq-renvoi-ferme"><small class="so-etiq">Sur le terrain</small>
        <p><b>Il en manque ${fem ? "une" : "un"}, ${echapper(ou)} · lieu fermé.</b> ${echapper(finCourt(r.mystere))}</p>
        ${cleRenvoiEnq(S) ? `<p class="eq-renvoi-cle">${PICTO_CLE}<span>Vous avez ${clesTexte(nbCles())} : une clé ouvre ce lieu${typeof CHEMIN_SANS_ENQUETE !== "undefined" && CHEMIN_SANS_ENQUETE ? ", depuis sa page" : " tout de suite"}.</span></p>` : gratuit ? `<p class="eq-renvoi-cle">${gratuit}</p>` : ""}</div>`;
}
// R409 (3A) : le renvoi vise un lieu fermé et le joueur a une clé (même geste que sur la page d'un lieu fermé, sans confirmation)
function cleRenvoiEnq(S) { const r = S.renvoi; return !!r && !r.ouvert && estLieu(chapitreParNom(S.t, r.lieu)) && typeof nbCles === "function" && nbCles() >= PRIX_LIEU && !toutDebloque(); }
// R409 : ce que l'enquête a rapporté, et à quoi cela sert (habit Carnet)
function gainsFinEnq(S) {
  if (S.sansEcrire || typeof htmlGainsPartie !== "function") return "";
  const fam = (S.familieres || []).map(e => `<p class="pg-familiere"><span aria-hidden="true">★</span> ${echapper(LeNom(e))} vous est maintenant <b>${e.genre_nom === "masculin" ? "familier" : "familière"}</b>.</p>`).join("");
  return htmlGainsPartie({ gains: S.gains, rejouee: S.rejouee, motRejouee: "Enquête rejouée", t: S.t, nom: "" }) + fam;
}
// R410 (62.06) : le bouton plein du bas est la suite (49) : le lieu de l'espèce manquante quand il est ouvert (ou qu'une clé
//   l'ouvre), sinon la sortie suivante ; « Retour au carnet » passe en lien. La carte « Sur le terrain » reste, sans bouton.
function suiteFinEnq(S) {
  if (typeof laSuite !== "function") return null;
  // Après une enquête, toujours le terrain (jamais deux enquêtes de suite), et d'abord le lieu de l'espèce qui manque (S.renvoi) :
  //   on le dit à laSuite sans attendre ce qui est noté dans la sauvegarde (une enquête d'essai n'y écrit rien).
  if (S.suiteChemin === undefined || S.suiteCheminPour !== S.renvoi) {
    const r = S.renvoi;
    S.suiteCheminPour = r;
    S.suiteChemin = laSuite({ dernier: "enquete", renvoi: r && r.e && r.lieu ? { t: S.t, lieu: r.lieu, espece: r.e.nom_courant, x: r.x ? r.x.id : "" } : null });
  }
  return S.suiteChemin;
}
function boutonsFinEnq(S) {
  if (typeof htmlPiedSuite === "function") return htmlPiedSuite(suiteFinEnq(S), { id: "eq-carnet", texte: "Retour au carnet" });
  const r = S.renvoi;
  if (!r) return `<button type="button" class="so-btn" id="eq-carnet">Retour au carnet <span aria-hidden="true">▶</span></button>`;
  const ou = auLieuEnquete(r.lieu);
  if (!r.ouvert) return cleRenvoiEnq(S)   // R409 (3A)
    ? `<button type="button" class="so-btn eq-btn-terrain" id="eq-cle">Ouvrir avec ${clesTexte(PRIX_LIEU)} <span aria-hidden="true">▶</span></button>
      <button type="button" class="so-second so-pied-2" id="eq-carnet">Retour au carnet</button>`
    : `<button type="button" class="so-btn" id="eq-carnet">Retour au carnet <span aria-hidden="true">▶</span></button>`;
  return `<button type="button" class="so-btn eq-btn-terrain" id="eq-terrain">Aller ${echapper(ou)} <span aria-hidden="true">▶</span></button>
      <button type="button" class="so-second so-pied-2" id="eq-carnet">Retour au carnet</button>`;
}
function htmlFinEnquete(S) {
  if (S.qmq) return htmlFinQmq(S);   // R408
  const th = S.th, N = S.especes.length, p = S.premier.length;
  const commun = th.commun[S.facons.map(f => f.cle).join("_")] || th.commun.general || "";
  const lignes = S.especes.map(e => { const I = S.info.get(e), n = e.nom_courant, masc = estNomMasculin(e);
    const comment = !S.rates.has(n) ? "du premier coup" : S.apres.has(n) ? `${masc ? "retrouvé" : "retrouvée"} après une erreur` : `${masc ? "revu" : "revue"} dans l'enquête`;
    return `<li>${rondEnq(e, "petit")}<span><b>${echapper(n)}</b><small>${pictoEnq(I.facon)}${echapper(majuscule(I.retenir))} · ${comment}</small></span></li>`; }).join("");
  const renvoi = htmlRenvoiEnq(S), bouton = boutonsFinEnq(S);
  const ecrites = S.ecrites.length;
  return `<main class="so-main"><div class="so-carte so-fin eq-fin"><div class="so-corps">
      <small class="so-etiq">Enquête terminée</small><h1 class="so-nom">${echapper(th.titre)}</h1>
      <div class="so-ronds">${S.especes.map(e => rondEnq(e, S.rates.has(e.nom_courant) ? "apres" : "")).join("")}</div>
      <div class="so-chiffres"><span><b>${p} sur ${N}</b> du premier coup</span></div>
      ${gainsFinEnq(S) || (ecrites ? `<p class="so-sous eq-plus">✓ ${ecrites} case${ecrites > 1 ? "s" : ""} de plus dans votre carnet.</p>` : "")}
      ${renvoi}
      ${commun ? `<h2 class="so-h">Ce qu'elles ont en commun</h2><p class="eq-commun">${echapper(commun)}</p>` : ""}
      <details class="so-detail" id="so-detail"><summary>Voir le détail</summary>
        <h2 class="so-h">Dans votre carnet · ${echapper(caseCourteEnq(S))}</h2><ul class="so-histoire eq-ecrit">${lignes}</ul></details>
    </div></div></main><footer class="so-pied">${bouton}</footer>`;
}
function dessinerEnquete() {
  const S = enquete, zone = document.getElementById("vue-sortie");
  if (!S || !zone) return;
  const s = S.etape;
  if (S.fin) {
    zone.innerHTML = `<div class="so eq">${teteEnquete(S)}${htmlFinEnquete(S)}</div>`;
    document.getElementById("so-quitter").onclick = quitterEnquete;
    document.getElementById("eq-carnet").onclick = quitterEnquete;
    if (typeof brancherPiedSuite === "function") brancherPiedSuite(S.suiteChemin);   // R410
    const tr = document.getElementById("eq-terrain");
    if (tr) { tr.onclick = () => { const r = S.renvoi; enquete = null; if (r.ouvert && r.expOuverte) ouvrirExpedition(r.x); else ouvrirLieu(S.t, r.lieu); }; tr.focus({ preventScroll: true }); }
    const cl = document.getElementById("eq-cle");   // R409 (3A) : la clé ouvre le lieu, puis on y va
    if (cl) cl.onclick = () => { const r = S.renvoi; if (ouvrirLieuAvecCle(S.t, r.lieu)) { enquete = null; ouvrirLieu(S.t, r.lieu); } else dessinerEnquete(); };
    return;
  }
  let corps = "", pied = "";
  const btn = (texte, id = "so-suite", off = false) => `<button type="button" class="so-btn" id="${id}"${off ? " disabled" : ""}>${texte} <span aria-hidden="true">▶</span></button>`;
  if (S.entree) { corps = htmlEntreeEnquete(S); pied = btn("Commencer"); }
  else if (s.type === "fiche") { corps = htmlFicheEnquete(S, s); pied = btn("J'ai retenu"); }
  else if (s.type === "annonce") { corps = htmlAnnonceEnquete(S); pied = btn("Continuer"); }
  else if (s.type === "question") { corps = htmlQuestionEnquete(S, s); pied = S.choisi !== null ? btn("Continuer") : `<p class="so-aide">Touchez votre réponse</p>`; }
  else if (s.type === "relier") { corps = htmlRelierQmq(S, s); pied = s.fini ? btn("Continuer") : `<button type="button" class="so-second eq-terminer" id="eq-terminer">Montrer les liens manquants</button>`; }   // R408
  else if (s.type === "tri") { corps = htmlTriEnquete(S, s); pied = s.verifie ? btn("Continuer") : btn("Vérifier", "eq-verifier", !VERIFIER_TOUJOURS && S.especes.some(e => !s.choix[e.nom_courant])); }
  else if (s.type === "ordre") { corps = htmlOrdreEnquete(S, s); pied = s.verifie ? btn("Continuer") : btn("Vérifier", "eq-verifier", !VERIFIER_TOUJOURS && s.choix.length < s.o.especes.length); }   // R416
  else if (s.type === "toutes") { corps = htmlToutesEnquete(S, s); pied = s.verifie ? btn("Continuer") : btn("Vérifier", "eq-verifier", !VERIFIER_TOUJOURS && !Object.values(s.choix).some(Boolean)); }   // R416
  else if (s.type === "qsj") { corps = htmlQsjEnquete(S, s); pied = s.trouve ? btn("Continuer") : `<p class="so-aide">Touchez un nom</p>`; }
  zone.innerHTML = `<div class="so eq">${teteEnquete(S)}<main class="so-main">${corps}</main><footer class="so-pied">${pied}</footer></div>`;
  document.getElementById("so-quitter").onclick = quitterEnquete;
  const suite = document.getElementById("so-suite");
  if (suite) { suite.onclick = ev => { if (typeof toucherTropRapproche !== "function" || !toucherTropRapproche(ev)) enqueteSuivante(); }; if (!S.entree && s.type !== "fiche") suite.focus({ preventScroll: true }); }
  zone.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { enqueteRepondre(S, s, Number(b.dataset.i)); sonEnq(s.juste); dessinerEnquete(); });
  zone.querySelectorAll("[data-tri]").forEach(b => b.onclick = () => { s.choix[b.dataset.tri] = b.dataset.f; const y = window.scrollY; dessinerEnquete(); window.scrollTo(0, y); });
  // R416 : l'ordre (toucher une photo choisie la retire) et « Touchez toutes celles qui… »
  zone.querySelectorAll("[data-ordre]").forEach(b => b.onclick = () => { const n = b.dataset.ordre, k = s.choix.indexOf(n); if (k >= 0) s.choix.splice(k, 1); else s.choix.push(n); const y = window.scrollY; dessinerEnquete(); window.scrollTo(0, y); });
  zone.querySelectorAll("[data-toutes]").forEach(b => b.onclick = () => { const n = b.dataset.toutes; s.choix[n] = !s.choix[n]; const y = window.scrollY; dessinerEnquete(); window.scrollTo(0, y); });
  const v = document.getElementById("eq-verifier");
  if (v) v.onclick = () => { enqueteRepondre(S, s); sonEnq(s.bons === (s.type === "ordre" ? s.o.especes.length : S.especes.length)); dessinerEnquete(); };
  zone.querySelectorAll("[data-qsj]").forEach(b => b.onclick = () => { enqueteRepondre(S, s, b.dataset.qsj); sonEnq(s.trouve); dessinerEnquete(); });
  // R408 : « Relier » : deux touchers (un chasseur, puis ce qu'il mange) ; « Montrer les liens manquants » arrête
  zone.querySelectorAll("[data-rel]").forEach(b => b.onclick = () => { const avant = s.trouves.length, err = s.erreurs; relierToucherQmq(S, s, b.dataset.rel);
    if (s.trouves.length > avant || s.erreurs > err) sonEnq(s.trouves.length > avant); const y = window.scrollY; dessinerEnquete(); window.scrollTo(0, y); });
  const tm = document.getElementById("eq-terminer");
  if (tm) tm.onclick = () => { relierFinirQmq(S, s); dessinerEnquete(); };
  // R417 (6A) : après une réponse, l'écran descend jusqu'à l'explication ou la case gagnée (45_sortie.js)
  if (!S.entree && s && ((s.type === "question" && S.choisi !== null) || (s.type === "qsj" && s.trouve) || s.verifie || (s.type === "relier" && s.fini)) && typeof voirExplication === "function") voirExplication(zone);
  else if (!S.entree && s && ((s.type === "question" && S.choisi === null) || (s.type === "qsj" && !s.trouve)) && typeof premierChoixAuClavier === "function") premierChoixAuClavier(zone);   // R417
}

// ==================================================================
// LES PORTES
// ==================================================================
// L'ordre des thèmes pour un territoire : celui qu'une sortie a ouvert d'abord ; puis celui de la saison réelle (R407 : hiver de
//   novembre à février, les amours de mars à mai, la nuit de juin à août, à table en septembre et octobre ; « Chez eux » et
//   « Fragiles » valent toute l'année : jamais « de saison ») ; puis les moins joués ; puis l'ordre du classeur.
//   Seulement ceux dont une enquête est possible ici.
function themeDeSaison(cle) { const th = themeEnquete(cle), m = (th && th.mois) || []; return m.length > 0 && m.length < 12 && m.includes(new Date().getMonth() + 1); }
// R413 (62.08, choix 1A d'Aubin du 11/12 : « Faire tourner les thèmes : la saison une fois sur deux, un autre thème possible sinon ») :
//   le thème de la dernière enquête finie passe en dernier (il ne revient de suite que s'il est le seul possible avec ce carnet).
//   La saison passant d'abord quand elle n'est pas le dernier thème, elle revient une fois sur deux ; l'autre fois, le moins joué
//   (en tout, tous territoires confondus). Le dernier thème : suivi.chemin.theme (49) ; une ancienne sauvegarde : la date des enquêtes.
function dernierThemeEnquete() {
  const c = (suivi && suivi.chemin) || {};
  if (c.theme && themeEnquete(c.theme)) return c.theme;
  let cle = "", quand = 0;
  for (const [k, su] of Object.entries((suivi && suivi.enquetes) || {})) if (su && su.finies && (su.quand || 0) > quand) { quand = su.quand; cle = k.split("|")[0]; }
  return cle;
}
function partiesThemeEnquete(cle) {
  return Object.entries((suivi && suivi.enquetes) || {}).reduce((n, [k, su]) => n + (k.split("|")[0] === cle && su ? su.finies || 0 : 0), 0);
}
// L'ordre tournant : pas le dernier joué ; « avant » (une règle de plus, facultative) ; la saison ; le moins joué ; l'ordre du classeur
function themesTournants(avant) {
  const cles = clesThemesEnquete(), dernier = dernierThemeEnquete(), n = new Map(cles.map(c => [c, partiesThemeEnquete(c)]));
  return cles.slice().sort((a, b) => ((a === dernier) - (b === dernier)) || (avant ? avant(a, b) : 0) || (themeDeSaison(b) - themeDeSaison(a))
    || (n.get(a) - n.get(b)) || (cles.indexOf(a) - cles.indexOf(b)));
}
function ordreThemesEnquete(t) {
  const su = c => (suivi.enquetes || {})[c + "|" + t] || {};
  return themesTournants((a, b) => !!su(b).ouverte - !!su(a).ouverte);   // l'enquête ouverte par une sortie passe devant
}
function themesPossiblesEnquete(t) { return ordreThemesEnquete(t).filter(c => enquetePossible(c, t)); }
function themeDuJour(t = territoireActif()) { return themesPossiblesEnquete(t)[0] || ""; }
// L'enquête du jour, depuis le Carnet (7A)
function lancerEnqueteDuJour() { const t = territoireActif(); return lancerEnquete(themeDuJour(t), t, { depuis: "carnet" }); }

// 10A, terrain → carnet : sous la fin d'une sortie. Le thème : le premier (dans l'ordre : la saison d'abord à égalité) où une
//   espèce de la sortie a quelque chose à dire et où une enquête est possible. La vedette : la façon la plus parlante du thème
//   (th.vedette : partir avant dormir avant rester ; la nuit avant le jour), puis une espèce qui a son « pourquoi ».
function porteEnqueteSortie(S) {
  if (S.porteEnq !== undefined) return S.porteEnq;
  S.porteEnq = null;
  const x = S.x;
  if (!x) return null;
  const t = x.territoire, cles = clesThemesEnquete();
  const ordre = themesTournants(), dernier = dernierThemeEnquete();   // R413 : la saison une fois sur deux, jamais le thème d'avant
  for (const theme of ordre) {
    const th = themeEnquete(theme);
    if (theme === dernier && ordre.some(c => c !== theme && enquetePossible(c, t))) continue;   // R413 : il n'est repris que s'il est le seul possible ici
    if (theme === "liens") {   // R408 : « Qui mange qui ? » : une espèce de la sortie reliée à une autre du carnet
      const q = porteQmq(x);
      if (!q) continue;
      for (const c of cles) { const su = (suivi.enquetes || {})[c + "|" + t]; if (su) delete su.ouverte; }
      suiviEnquete(theme, t).ouverte = x.id; suiviEnquete(theme, t).vedette = q.vedette.nom_courant;   // R410 : la vedette, pour la suite (49)
      sauvegarder();
      return S.porteEnq = { theme, th, vedette: q.vedette, autre: q.autre };
    }
    if (theme === GRANDEURS_THEME) {   // R416 : « Petits et grands » : une espèce de la sortie qui a le chiffre de la mesure à son tour
      const q = typeof porteGrandeurs === "function" ? porteGrandeurs(x) : null;
      if (!q) continue;
      for (const c of cles) { const su = (suivi.enquetes || {})[c + "|" + t]; if (su) delete su.ouverte; }
      suiviEnquete(theme, t).ouverte = x.id; suiviEnquete(theme, t).vedette = q.vedette.nom_courant;
      sauvegarder();
      return S.porteEnq = { theme, th, vedette: q.vedette, mesure: q.mesure, fait: q.fait };
    }
    const avec = x.liste.filter(e => jouableEnJeu(e) && estReconnue(e) && dansThemeEnq(th, e));
    if (!avec.length) continue;
    const I = e => infoEnquete(theme, t, e), rg = e => { const k = (th.vedette || []).indexOf(I(e).facon); return k < 0 ? 99 : k; };
    const vedette = melanger(avec).sort((a, b) => (rg(a) - rg(b)) || (!!I(b).groupe - !!I(a).groupe))[0];
    if (!enquetePossible(theme, t, { x, vedette: vedette.nom_courant })) continue;
    // « Plus tard » ne fait rien perdre : dès que la carte s'affiche, l'enquête attend au Carnet avec les espèces de cette sortie
    for (const c of cles) { const su = (suivi.enquetes || {})[c + "|" + t]; if (su) delete su.ouverte; }
    suiviEnquete(theme, t).ouverte = x.id; suiviEnquete(theme, t).vedette = vedette.nom_courant;   // R410
    sauvegarder();
    return S.porteEnq = { theme, th, vedette };
  }
  return null;
}
// R410 (62.06) : « seule » = la suite du bas est cette enquête : la carte l'annonce, sans bouton (une seule porte)
function carteEnqueteFinSortie(S, seule) {
  if (!S || S.genre !== "sortie" || !S.x || !S.x.chapitre) return "";      // seulement la sortie d'apprentissage d'un lieu
  const p = porteEnqueteSortie(S);
  if (!p) return "";
  const x = S.x, e = p.vedette, I = p.theme === "liens" ? { facon: "liens", f: {} } : p.theme === GRANDEURS_THEME ? { facon: p.mesure, f: {} } : infoEnquete(p.theme, x.territoire, e), ou = auLieuEnquete(x.chapitre);
  const fait = p.theme === "liens" ? faitPorteQmq(p) : p.theme === GRANDEURS_THEME ? p.fait : (I.f.porte || "{Le} {retenir}.").replace("{ou}", ou).replace("{retenir}", I.retenir);   // R408 ; R416
  if (S.enqPlusTard) return `<div class="so-carte eq-porte eq-porte-tard"><div class="so-corps"><p class="so-sous">${echapper(p.th.enquete)} vous attend dans le Carnet.</p></div></div>`;
  return `<div class="so-carte eq-porte"><div class="so-corps">
      <small class="so-etiq">Une enquête s'ouvre</small>
      <p class="eq-porte-fait">${pictoEnq(I.facon)}<span>${echapper(gabaritEnq(fait, e))}</span></p>
      <p class="eq-porte-q">Et vos autres espèces ${echapper(deLieu(x.chapitre))}, ${echapper(p.th.porte_fin)}</p>
      ${seule ? "" : `<button type="button" class="so-second eq-porte-ouvrir" id="eq-ouvrir">${echapper(p.th.enquete)} <span aria-hidden="true">▶</span></button>`}
    </div></div>`;
}
function brancherCarteEnquete(S) {
  const o = document.getElementById("eq-ouvrir"), p = document.getElementById("eq-plus-tard");
  if (o) o.onclick = () => { const z = S.porteEnq; lancerEnquete(z.theme, S.x.territoire, { x: S.x, vedette: z.vedette.nom_courant, depuis: "sortie" }); };
  if (p) p.onclick = () => { S.enqPlusTard = true; dessinerSortie(); };   // (R410 : plus de « Plus tard » : « Retour au lieu » en lien, l'enquête attend à l'Accueil et au Carnet)
}
// 7A, le Carnet : « L'enquête du jour ▶ » en haut, et dessous « Choisir une autre enquête » (une ligne par autre thème possible) ;
//   rien si aucune enquête n'est possible ici
function blocEnqueteDuJour() {
  const t = territoireActif(), possibles = themesPossiblesEnquete(t);
  if (!possibles.length) return "";
  const theme = possibles[0], th = themeEnquete(theme);
  const su = (suivi.enquetes || {})[theme + "|" + t] || {};
  const x = su.ouverte && typeof expeditionParId === "function" ? expeditionParId(su.ouverte) : null;
  const especes = choisirEspecesEnquete(theme, t) || [], n = especes.length;
  const presentes = th.qmq ? [{ cle: "chasse", nom: "Qui chasse" }, { cle: "craint", nom: "Qui craint" }]   // R408
    : th.grandeurs ? [{ cle: "longevite", nom: "Longévité" }, { cle: "taille", nom: "Taille" }]   // R416
    : th.facons.length <= ENQ_FACONS_MAX ? th.facons : th.facons.filter(f => especes.some(e => valeurThemeEnq(th, e).facon === f.cle));
  const autres = possibles.slice(1).map(c => { const a = themeEnquete(c);
    return `<button type="button" class="eq-autre" data-eq-theme="${c}"><b>${echapper(a.titre)}</b><span aria-hidden="true">▶</span></button>`; }).join("");
  return `<section class="eq-jour" aria-label="L'enquête du jour">
      <span class="eq-jour-eti">${x ? `Ouverte par votre sortie ${echapper(auLieuEnquete(x.chapitre))}` : "L'enquête du jour"}</span>
      <b class="eq-jour-titre">${echapper(th.titre)}</b>
      <span class="eq-jour-facons">${presentes.map(f => `<span>${pictoEnq(f.cle)}${echapper(f.nom)}</span>`).join("")}</span>
      <button type="button" class="eq-jour-go" id="eq-jour-go">L'enquête du jour ▶ <small>${ENQ_NOMBRES[n] || n} espèces de votre carnet · 3 à 4 minutes</small></button>
      ${autres ? `<details class="eq-autres"><summary>Choisir une autre enquête</summary><div class="eq-autres-liste">${autres}</div></details>` : ""}
    </section>`;
}
function brancherEnqueteDuJour() {
  const b = document.getElementById("eq-jour-go");
  if (b) b.onclick = () => lancerEnqueteDuJour();
  document.querySelectorAll("[data-eq-theme]").forEach(z => z.onclick = () => lancerEnquete(z.dataset.eqTheme, territoireActif(), { depuis: "carnet" }));
}

// Commandes de test (console, F12) : après allerASalers(6), enqueteHiver(), enqueteNuit(), enqueteTable(), enqueteChezEux(),
//   enqueteFragiles() ou enqueteAmours() (R407) lance l'enquête du
//   thème dans le territoire où l'on est. Si le carnet ne le permet pas encore, la commande y ajoute quelques espèces du territoire.
// Pour l'essai seulement : si le carnet ne permet pas encore ce thème, des espèces du territoire y entrent (les façons qui manquent
//   d'abord) jusqu'à ce qu'une enquête soit possible. Rend le nombre d'espèces ajoutées.
function carnetPourEnqueteDeTest(theme, t) {
  if (theme === "liens") return carnetPourQmqDeTest(t);   // R408
  if (theme === GRANDEURS_THEME) return carnetPourGrandeursDeTest(t);   // R416
  const th = themeEnquete(theme);
  if (!th || enquetePossible(theme, t)) return 0;
  const fac = e => valeurThemeEnq(th, e).facon, compte = {};
  for (const e of candidatsEnquete(theme, t)) compte[fac(e)] = (compte[fac(e)] || 0) + 1;
  const reste = melanger(especesDe(t).filter(e => jouableEnJeu(e) && !estReconnue(e) && dansThemeEnq(th, e))).sort((a, b) => (compte[fac(a)] || 0) - (compte[fac(b)] || 0));
  let n = 0;
  for (const e of reste) {
    if (!estIdentifiee(e)) acquerir(e, IDENTIFICATION);
    n++;
    if ((n >= 2 && enquetePossible(theme, t)) || n >= 60) break;
  }
  sauvegarder();
  return n;
}
function enqueteDeTest(theme) {
  const th = themeEnquete(theme), t = territoireActif();
  if (!th) return "Thème inconnu.";
  const n = carnetPourEnqueteDeTest(theme, t);
  return lancerEnquete(theme, t, { depuis: "carnet" }) ? `${th.enquete} est lancée.${n ? ` Pour l'essai, ${n} espèces de ce territoire ont été ajoutées à votre carnet.` : ""}`
    : `Pas d'enquête « ${th ? th.court : theme} » possible ici : il faut au moins ${ENQ_MINIMUM} espèces de ce territoire au carnet, de deux façons différentes (essayez allerASalers(6)).`;
}
function enqueteHiver() { return enqueteDeTest("hiver"); }
function enqueteNuit() { return enqueteDeTest("nuit"); }
function enqueteTable() { return enqueteDeTest("table"); }
function enqueteChezEux() { return enqueteDeTest("chez"); }        // R407
function enqueteFragiles() { return enqueteDeTest("fragiles"); }   // R407
function enqueteAmours() { return enqueteDeTest("amours"); }       // R407
// R408 : enqueteQuiMangeQui() est dans 47_qui_mange_qui.js ; R416 : enquetePetits(), enqueteEnsemble(), enquetePetitsGrands() et finEnquete() dans 52_grandeurs.js

// ==================================================================
// R421 (13/12/2026, chantier 63.03 ; choix 3A d'Aubin du 13/12, 16 h 16) : « Pour aller plus loin », tout en bas du Carnet.
//   Le jeu ne propose plus d'enquête : on y vient quand on veut. Le compteur « choses comprises », puis les thèmes en clair, un
//   par ligne : le nom, « N à trouver » (les cases du thème pas encore écrites sur les pages de vos espèces de ce territoire) ou
//   « tout est trouvé » ; un thème pas encore possible est gris, « quand votre carnet aura d'autres espèces ». Une enquête quittée
//   au milieu se reprend ici (« Reprendre », elle repart du début). Le bouton d'une ligne garde data-eq-theme (tests, console).
// ==================================================================
function resteThemeEnq(theme, t) {
  if (theme === GRANDEURS_THEME) return null;   // « Petits et grands » compare des chiffres : rien n'y reste « à trouver »
  const th = themeEnquete(theme);
  if (!th) return null;
  const l = candidatsEnquete(theme, t);
  return l.filter(e => !caseEcriteEnq(e, theme === "liens" ? "liens" : caseChampEnq(th, e))).length;
}
function blocPourAllerPlusLoin(compteur) {
  const t = territoireActif(), enCours = ((typeof suivi !== "undefined" && suivi && suivi.chemin) || {}).enCours;
  const lignes = clesThemesEnquete().map(cle => {
    const th = themeEnquete(cle);
    if (!th) return "";
    const possible = enquetePossible(cle, t), reprendre = possible && enCours && enCours.genre === "enquete" && enCours.theme === cle && enCours.t === t;
    if (!possible) return `<div class="cn5-theme off"><span class="cn5-th-nom">${echapper(th.titre)}</span><small>quand votre carnet aura d'autres espèces</small></div>`;
    const r = resteThemeEnq(cle, t);
    const etat = reprendre ? "commencée, à reprendre" : r === null ? "à comparer" : r ? `${nombre(r)} à trouver` : "tout est trouvé";
    return `<button type="button" class="cn5-theme${r === 0 && !reprendre ? " fini" : ""}" data-eq-theme="${cle}"><span class="cn5-th-nom">${echapper(th.titre)}</span><small>${etat}</small><i aria-hidden="true">${reprendre ? "Reprendre ▶" : "▶"}</i></button>`;
  }).join("");
  return `<section class="cn5-loin" id="cn5-loin" aria-label="Pour aller plus loin"><h2 class="cn4-titre">Pour aller plus loin</h2>
      <p class="cn4-texte">Des enquêtes sur vos espèces ${echapper(typeof dansTerritoire === "function" ? dansTerritoire(t) : "de ce territoire")}, pour comprendre comment elles vivent. Quand vous voulez.</p>
      ${compteur || ""}
      <div class="cn5-themes">${lignes}</div></section>`;
}
function brancherPourAllerPlusLoin(zone) {
  (zone || document).querySelectorAll(".cn5-theme[data-eq-theme]").forEach(b => b.onclick = () => lancerEnquete(b.dataset.eqTheme, territoireActif(), { depuis: "carnet" }));
}
