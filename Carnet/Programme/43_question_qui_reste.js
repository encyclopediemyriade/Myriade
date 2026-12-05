// ==================================================================
// 43. LA QUESTION QUI RESTE (étape R355, 29/11/2026 ; plan_nouveau_jeu.md, étape 6 « Les liens et la suite » ;
//   choix d'Aubin « Question qui reste · série 1 : Critère ✓ · 1A · 2A · 3A · 4A » = préférences de Claude,
//   page https://claude.ai/artifact/2oqXV6ytZwLQC1udNu2NdC)
//   Critère : « À la fin d'une Rencontre, une question sur l'espèce reste ouverte : une vraie curiosité sur sa vie, qui ne se
//   devine pas. Sa réponse est dans sa page : on la trouve au carnet, quand on veut, sans pression. Une fois trouvée, elle
//   reste écrite sur la page, et une rencontre suivante en laisse une autre. »
//   • 1A : la question = la première case, dans un ordre de curiosité fixe (ORDRE_QQR : l'hiver et les voyages, le nid ou
//     l'abri, les petits, la défense, la chasse, les prédateurs, la longévité, ce qu'elle mange, puis le reste), qui reste à
//     apprendre sur sa page (aApprendrePage, 38), qui ne se devine pas dans son nom (seDevineDuNom, 02) et qui n'a pas été
//     écartée à la relecture (QQR_ECARTEES). La phrase est fabriquée à partir de la case (une par sorte de case, accordée
//     au nom : il / elle, le / la / l') ; la réponse est celle de la page, posée avec la question du carnet qui existe déjà.
//   • 2A : en fin de Rencontre (et de retrouvailles), sous les notes de terrain, « Une question reste : … » ; le lien
//     « Voir sa page › » devient « Trouver la réponse dans sa page › » (09, htmlNotesFin ; 35, finChoseDePlus).
//   • 3A : sur la page, en tête de « Ce que vous savez », le cadre « La question qui reste » et « Y répondre ▶ » (une seule
//     question, le moteur de la case vide d'une planche, R353, retour à la page) ; la case est entourée en pointillés.
//     « Compléter sa page », « Compléter votre carnet » et « Une chose de plus » la posent en premier (07, questionCarnet).
//     Trouvée, elle s'écrit dans « Votre histoire » : « ✓ Réponse trouvée : il niche sur l'eau. » (06, blocHistoire).
//   • 4A : une seule question en attente par espèce ; quand elle est trouvée, la prochaine fin de Rencontre ou de
//     retrouvailles de l'espèce en laisse une autre. Rien de plus à gagner : la case fait avancer la page comme une autre.
//   Sauvegarde (« myriade-carnet ») : questionsQuiRestent = { nom: [champ, jour] } · reponsesQuiRestaient = { nom: [[jour, champ]…] }
//   (12 réponses au plus par espèce, les plus récentes).
// ==================================================================
const QUESTION_QUI_RESTE = true;    // false = plus de question qui reste (comme avant R355)
const QQR_REPONSES_MAX = 12;
let questionsQuiRestent = {};       // { "Grèbe huppé": ["emplacement_nid", 20261129] }
let reponsesQuiRestaient = {};      // { "Grèbe huppé": [[20261129, "emplacement_nid"]] }

// ---- Le contenu : une phrase par sorte de case, dans l'ordre de curiosité (1A) ----
//   x = { le: « le grèbe huppé », Le: « Le grèbe huppé », de: « du grèbe huppé », il: « il » / « elle », e: « » / « e » }
//   La question ne doit jamais donner la réponse (règles des questions, etat_du_jeu_regles.md § 7).
const ORDRE_QQR = [
  ["hibernation",            x => `${x.Le} hiberne-t-${x.il} ?`],
  ["qi_hivernage",           x => `Comment ${x.le} passe-t-${x.il} l'hiver ?`],
  ["deplacement_saisonnier", x => `${x.Le} reste-t-${x.il} au même endroit toute l'année ?`],
  ["pelage_hiver",           x => `Que fait le pelage ${x.de} en hiver ?`],
  ["emplacement_nid",        x => `Où ${x.le} fait-${x.il} son nid ?`],
  ["nom_logis",              x => x.oiseau ? `Comment s'appelle le nid ${x.de} ?` : `Comment s'appelle l'abri ${x.de} ?`],   // R363 (57.09)
  ["nom_petit",              x => `Comment s'appelle le petit ${x.de} ?`],
  ["soin_des_petits",        x => `Que fait la femelle ${x.de} de ses œufs ?`],
  ["qi_soin_petits",         x => `Qui s'occupe des œufs ou des petits ${x.de} ?`],
  ["vie_larve",              x => `Combien de temps dure la vie de ${x.larve} ${x.de} ?`],
  ["metamorphose",           x => `Comment ${x.le} devient-${x.il} adulte ?`],
  ["defense_principale",     x => `Comment ${x.le} se défend-${x.il} ?`],
  ["regeneration",           x => `Que se passe-t-il quand ${x.le} perd une partie de son corps ?`],
  ["toile",                  x => `Comment ${x.le} attrape-t-${x.il} ses proies ?`],
  ["chasse_principale",      x => `Comment ${x.le} chasse-t-${x.il} ?`],
  ["predateurs",             x => `Qui chasse ${x.le} ?`],
  ["plantes_liees",          x => `De quelles plantes ${x.le} a-t-${x.il} besoin ?`],
  ["longevite_max_annees",   x => `Jusqu'à quel âge ${x.le} peut-${x.il} vivre ?`],
  ["proies",                 x => `Que mange ${x.le} ?`],
  // R363 (57.10, choix B) : « regime_alimentaire_type » retiré (« Que mange… ? » → « omnivore » décevait) ; seules les proies restent
  ["naissance",              x => `Comment naissent les petits ${x.de} ?`],   // relu en R355 : « pond des œufs », peu étonnant, après ce qu'il mange
  ["vitesse_max_kmh",        x => `À quelle vitesse ${x.le} peut-${x.il} ${x.filer} ?`],
  ["activite",               x => `À quel moment de la journée ${x.le} est-${x.il} ${x.il === "elle" ? "active" : "actif"} ?`],
  ["saison_reproduction",    x => `À quelle saison ${x.le} se reproduit-${x.il} ?`],
  ["saison_observation",     x => `À quelle période de l'année peut-on croiser ${x.le} ?`],
  ["milieu_principal",       x => `Où vit ${x.le} le plus souvent ?`],
  ["statut_conservation",    x => `${x.Le} est-${x.il} menacé${x.e} ?`]
];
const MODELE_QQR = Object.fromEntries(ORDRE_QQR);
// Cases retirées de l'ordre (plus jamais posées), mais dont les réponses déjà trouvées restent dans « Votre histoire » (R363)
const QQR_RETIREES = ["regime_alimentaire_type"];
// Écartées à la relecture (R355) : la question se devine dans le nom, ou sa réponse prête à confusion. { nom: [champs] }
const QQR_ECARTEES = {};

// Le pronom suit l'article quand il le dit (« la pachyure étrusque » → elle, même si genre_nom dit masculin) ;
//   devant « l' », genre_nom décide.
//   Relu en R355 : trois noms où l'article et genre_nom ne s'accordent pas. « la pachyure étrusque » et « le rémiz penduline »
//   ont le bon article (genre_nom à corriger dans le classeur) ; « la patelline des fleuves » manque à NOMS_FEMININS (09) :
//   corrigée ici seulement, pour ne rien changer ailleurs avant la relecture d'Aubin.
const ARTICLE_QQR = { "Patelline des fleuves": "la patelline des fleuves" };
function leQQR(e) { return ARTICLE_QQR[e.nom_courant] || nomAvecArticle(e); }
function pronomQQR(e) { const le = leQQR(e); return /^la /.test(le) ? "elle" : /^le /.test(le) ? "il" : ilElle(e); }
function contexteQQR(e) {
  const le = leQQR(e), il = pronomQQR(e);
  const de = /^le /.test(le) ? "du " + le.slice(3) : "de " + le;
  return { le, Le: majuscule(le), de, il, e: il === "elle" ? "e" : "", oiseau: e.onglet === "Oiseaux",
           filer: typeof faconDeFiler === "function" ? faconDeFiler(e).verbe : (e.onglet === "Oiseaux" ? "voler" : "courir"),   // R360
           larve: typeof motLarve === "function" ? motLarve(e) : "têtard ou de larve" };
}
// La phrase de la question qui reste, pour une case (null si cette case n'a pas de phrase)
function texteQuestionQuiReste(e, champ) {
  const m = MODELE_QQR[champ];
  return e && m ? m(contexteQQR(e)) : null;
}
// Le texte de la réponse de la page (pour la règle « ne se devine pas dans le nom »)
function reponseTexteQQR(e, champ) {
  const q = typeof questionPage === "function" ? questionPage(e, champ) : null;
  if (!q) return "";
  const v = valeurDe(e, q);
  return String(Array.isArray(v) ? v.join(" ") : v == null ? "" : v);
}
// Cette case peut-elle être la question qui reste ? (sans regarder si elle est déjà trouvée)
function caseQQRAdmise(e, champ) {
  if (!MODELE_QQR[champ] || (QQR_ECARTEES[e.nom_courant] || []).includes(champ)) return false;
  if (!listeQuestions(e).some(q => q.champ === champ)) return false;           // une vraie case de sa page
  if (typeof chapitreDeCase === "function" && chapitreDeCase(champ) === CHAPITRE_ALLURE) return false;
  const r = reponseTexteQQR(e, champ);
  // « Comment s'appelle l'abri… ? » : seulement un vrai nom (« bauge », « reposée »), pas une description entre parenthèses
  //   R363 (57.09) : un seul mot (« crevasse rocheuse » n'est pas un nom)
  if (champ === "nom_logis" && (/[()]/.test(r) || r.trim().split(/\s+/).length > 1)) return false;
  return !!r && !seDevineDuNom(e, r) && !partageUnMot(e.nom_courant, r);
}
// Règle plus stricte que seDevineDuNom (R355) : la réponse ne partage aucun début de mot (4 lettres) avec le nom
//   (« aiglon » et l'aigle royal, « sang » et la sangsue). Quelques cases sont écartées pour rien (« chouette » et le
//   choucas) : une autre case de la page prend la place, rien n'est perdu.
function motsQQR(t) { return String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z]+/).filter(m => m.length >= 4).map(m => m.slice(0, 4)); }
function partageUnMot(nom, reponse) { const n = motsQQR(nom); return motsQQR(reponse).some(m => n.includes(m)); }
// Les cases admises d'une espèce, dans l'ordre de curiosité (pour le choix et pour la relecture)
function casesQQR(e) { return ORDRE_QQR.map(([c]) => c).filter(c => caseQQRAdmise(e, c)); }
// La prochaine question qui reste (1A) : la première case admise qui reste à apprendre et que le carnet sait poser
// Étape R358 (essai R357, Notion 56.10 : « Que fait-il au fil des saisons ? » trois pages de suite dans « Compléter votre carnet ») :
//   dans une même expédition, deux espèces ne gardent pas la même sorte de question. Les sortes voisines comptent ensemble
//   (l'hiver et les saisons ; ce qu'il mange ; les œufs et les petits). La première case de sa sorte encore libre est prise,
//   dans l'ordre de curiosité ; si toutes ses sortes sont déjà prises, l'ordre habituel.
const SORTES_QQR = { hibernation: "saisons", qi_hivernage: "saisons", deplacement_saisonnier: "saisons", pelage_hiver: "saisons",
  saison_reproduction: "saisons", saison_observation: "saisons", proies: "mange", regime_alimentaire_type: "mange",
  soin_des_petits: "petits", qi_soin_petits: "petits", nom_petit: "petits", naissance: "petits",
  chasse_principale: "chasse", toile: "chasse", emplacement_nid: "abri", nom_logis: "abri" };
function sorteQQR(c) { return SORTES_QQR[c] || c; }
// Étape R360 (partie jouée : le grèbe huppé puis la foulque gardaient la même question « reste-t-il au même endroit… ? ») :
//   en fin de Rencontre, la partie en cours (« session ») est déjà close ; la règle de R358 ne voyait donc aucune expédition
//   et ne s'appliquait jamais. La fin de Rencontre passe maintenant sa partie (s).
function sortesPrisesQQR(e, s) {
  const pris = new Set();
  try {
    const p = s || (typeof session !== "undefined" ? session : null);
    const x = p && (p.expedition || p.cadre) ? expeditionParId(p.expedition ? p.expedition.id : p.cadre) : null;
    for (const o of x ? x.liste : []) if (o !== e && questionsQuiRestent[o.nom_courant]) pris.add(sorteQQR(questionsQuiRestent[o.nom_courant][0]));
  } catch (err) { /* hors expédition : rien de pris */ }
  return pris;
}
function choisirQuestionQuiReste(e, s) {
  if (!QUESTION_QUI_RESTE || !e || typeof aApprendrePage !== "function") return null;
  const reste = new Set(aApprendrePage(e).map(x => x.champ));
  const possibles = casesQQR(e).filter(c => reste.has(c)), pris = sortesPrisesQQR(e, s);   // R358, R360
  return possibles.find(c => !pris.has(sorteQQR(c))) || possibles[0] || null;
}
// La question en attente d'une espèce (champ), ou null. Une question déjà trouvée par un autre chemin est notée trouvée.
function questionQuiReste(e) {
  if (!QUESTION_QUI_RESTE || !e) return null;
  const q = questionsQuiRestent[e.nom_courant];
  if (!q) return null;
  if (typeof caseTrouvee === "function" && caseTrouvee(e, q[0])) { noterReponseQuiReste(e, q[0]); return null; }
  // R363 : une question gardée qui n'est plus admise (abri de deux mots, case retirée) est oubliée sans bruit
  if (!caseQQRAdmise(e, q[0])) { delete questionsQuiRestent[e.nom_courant]; return null; }
  return q[0];
}
// En fin de Rencontre ou de retrouvailles (2A, 4A) : la question en attente, sinon une nouvelle. { champ, texte } ou null.
function laisserQuestionQuiReste(e, s) {
  if (!QUESTION_QUI_RESTE || !e) return null;
  let champ = questionQuiReste(e);
  if (!champ) {
    champ = choisirQuestionQuiReste(e, s);
    if (!champ) return null;
    questionsQuiRestent[e.nom_courant] = [champ, typeof jourNote === "function" ? jourNote() : 0];
    if (typeof sauvegarder === "function") sauvegarder();
  }
  return { champ, texte: texteQuestionQuiReste(e, champ) };
}
// Une case vient d'être trouvée (02, noterRevue, après le +1) : si c'était la question qui reste, la réponse s'écrit
function noterReponseQuiReste(e, champ) {
  if (!e) return;
  const q = questionsQuiRestent[e.nom_courant];
  if (!q || q[0] !== champ || !(typeof caseTrouvee === "function" && caseTrouvee(e, champ))) return;
  delete questionsQuiRestent[e.nom_courant];
  if (typeof suivi !== "undefined" && suivi) suivi.reponsesQQR = (suivi.reponsesQQR || 0) + 1;   // R356 : le Défi du moment « Trouvez la réponse… »
  const l = reponsesQuiRestaient[e.nom_courant] = reponsesQuiRestaient[e.nom_courant] || [];
  l.push([typeof jourNote === "function" ? jourNote() : 0, champ]);
  if (l.length > QQR_REPONSES_MAX) l.splice(0, l.length - QQR_REPONSES_MAX);
}
// La phrase de la réponse, pour « Votre histoire » : « Il niche sur l'eau. »
function phraseReponseQQR(e, champ) {
  const q = typeof questionPage === "function" ? questionPage(e, champ) : null;
  if (!q) return "";
  const v = valeurDe(e, q);
  let t = "";
  try { t = q.affirmation ? q.affirmation(v, e) : q.explication ? q.explication(e, v) : ""; } catch (err) { t = ""; }
  if (!t || /undefined|NaN/.test(t)) t = `${q.libelle} : ${minuscule(String(afficherValeur(q, v)).replace(/<[^>]+>/g, ""))}.`;
  t = String(t).replace(/<[^>]+>/g, "").replace(/ \([^)]*\)/g, "").trim();   // sans les précisions entre parenthèses (statut)
  // R363 (57.08) : « En France : pas menacée. » → « Espèce pas menacée en France. » (explicationStatut, 01, reste telle quelle)
  if (champ === "nom_logis" && e.onglet === "Oiseaux") t = t.replace(/\bson abri\b/, "son nid");   // R363 (57.09) : « le nid » des oiseaux
  if (champ === "statut_conservation")
    t = t.replace(/^En France : ([^.]+)(\.|$)/, "Espèce $1 en France.").replace(/(^|\. )Dans le monde : ([^.]+)(\.|$)/, "$1Espèce $2 dans le monde.");
  // Relu en R355 : les cases sans phrase propre donnaient « Déplacements : reste sur place toute l'année. » ; une vraie phrase
  const m = /^(Déplacements|Période de la journée|Naissance|L'hiver|Défense) : (.+?)\.?$/.exec(t);
  if (m) {
    const Il = majuscule(pronomQQR(e)), val = m[2];
    t = m[1] === "Période de la journée" ? `${Il} est ${Il === "Elle" ? "active" : "actif"} ${val}.`
      : m[1] === "L'hiver" ? (/^(en|à) /i.test(val) ? `${Il} passe l'hiver ${val}.` : `${majuscule(val)}.`)
      : m[1] === "Défense" ? (val === "refuge" ? `Face à un danger, ${pronomQQR(e)} se réfugie à l'abri.` : `Pour se défendre : ${val}.`)
      : `${Il} ${val}.`;
  }
  // Les phrases d'explication du jeu disent souvent « il » : accordées au nom (« Elle peut vivre jusqu'à 14 ans. »)
  if (pronomQQR(e) === "elle") t = t.replace(/\bIl\b/g, "Elle").replace(/\bil\b/g, "elle");
  else if (ilElle(e) === "elle") t = t.replace(/\bElle\b/g, "Il").replace(/\belle\b/g, "il");   // « le … » mais genre_nom féminin
  return t;
}
// Les réponses trouvées d'une espèce, comme des lignes de « Votre histoire » (06, blocHistoire)
function reponsesHistoire(e) {
  return (reponsesQuiRestaient[e.nom_courant] || []).map(([j, champ]) => {
    const d = dateDeJour(j);
    return { date: d.iso, jour: d.texte, reponse: true, champ, texte: phraseReponseQQR(e, champ) };
  }).filter(n => n.texte);
}

// ---- À l'écran ----
// Fin de Rencontre (2A, dans l'encart sous les notes) et fin de retrouvailles : la ligne « Une question reste »
function htmlQuestionQuiResteFin(e, s) {
  const q = laisserQuestionQuiReste(e, s);
  if (!q || !q.texte) return "";
  return `<p class="qqr-fin"><small>Une question reste</small><span>${echapper(q.texte)}</span></p>`;
}
// La page (3A) : le cadre en tête de « Ce que vous savez »
function blocQuestionQuiReste(e) {
  const champ = questionQuiReste(e);
  if (!champ) return "";
  // Étape R386 (retours du 05/12, critère « on lit et on feuillette ») : plus de « Y répondre ▶ » sur la page ;
  //   les jeux du Carnet posent la question qui reste en premier (07, questionCarnet)
  return `<div class="qqr-page"><small>La question qui reste</small><p>${echapper(texteQuestionQuiReste(e, champ))}</p>`
    + `<span class="qqr-ou">Vous y répondrez en jouant au Carnet.</span></div>`;
}
// Étape R357 (essai complet) : « Trouver la réponse dans sa page › » (fin de Rencontre, 09 ; retrouvailles, 35) ouvre la page
//   sur le cadre de la question (avant : la page s'ouvrait en haut, le cadre était deux écrans plus bas, sans indice)
function allerQuestionQuiReste() {
  const cadre = document.querySelector("#vue-espece .qqr-page");
  if (!cadre || !cadre.offsetParent) return false;
  const y = cadre.getBoundingClientRect().top + window.scrollY - Math.max(80, (window.innerHeight - cadre.offsetHeight) / 3);
  window.scrollTo(0, Math.max(0, y));
  return true;
}
function brancherQuestionQuiReste(zone, e) {
  const b = zone && zone.querySelector("#qqr-repondre");
  if (b) b.onclick = () => lancerQuestionQuiReste(e);
}
// « Y répondre ▶ » : la seule question (le moteur de la case vide d'une planche, 42), puis retour à la page
function lancerQuestionQuiReste(e) {
  const champ = questionQuiReste(e);
  if (!champ || typeof lancerQuestionPlanche !== "function") return;
  lancerQuestionPlanche(e, champ, { page: true });
}
// questionCarnet (07) : la question qui reste passe en premier quand elle est parmi les cases possibles
function casesQuestionQuiReste(cases) {
  if (!QUESTION_QUI_RESTE) return [];
  return cases.filter(x => { const q = questionsQuiRestent[x.espece.nom_courant]; return q && q[0] === x.champ && caseQQRAdmise(x.espece, x.champ); });   // R363
}

// ---- La sauvegarde : seulement des cases et des jours bien formés, d'espèces qui existent ----
function relireQuestionsQuiRestent(brut) {
  const o = {};
  if (!brut || typeof brut !== "object") return o;
  for (const [nom, v] of Object.entries(brut))
    if (Array.isArray(v) && MODELE_QQR[v[0]] && ESPECES.some(e => e.nom_courant === nom)) o[nom] = [v[0], Number(v[1]) || 0];
  return o;
}
function relireReponsesQuiRestaient(brut) {
  const o = {};
  if (!brut || typeof brut !== "object") return o;
  for (const [nom, l] of Object.entries(brut)) {
    if (!Array.isArray(l) || !ESPECES.some(e => e.nom_courant === nom)) continue;
    const ok = l.filter(r => Array.isArray(r) && Number(r[0]) > 20000000 && (MODELE_QQR[r[1]] || QQR_RETIREES.includes(r[1]))).map(r => [Number(r[0]), r[1]]).slice(-QQR_REPONSES_MAX);
    if (ok.length) o[nom] = ok;
  }
  return o;
}
