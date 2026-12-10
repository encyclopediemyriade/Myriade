// ==================================================================
// 43. CE QUI RESTE DE « LA QUESTION QUI RESTE » (étape R355, 29/11/2026 ; RETIRÉE à l'étape R407, 09/12/2026, choix 8A d'Aubin du 08/12)
//   R407 (prompt_carnet_themes.md, partie 3) : la question qui reste n'est plus posée nulle part (ni en fin de Rencontre, ni par
//   « La rencontrer », ni sur la page, ni par les jeux du Carnet, qui sont retirés). Le fichier complet d'avant est dans
//   Code\Archives\Carnet_43_question_qui_reste_avant_etapeR407.js.
//   Ce qui reste ici : les réponses déjà trouvées (reponsesQuiRestaient), relues dans la sauvegarde et toujours écrites dans
//   « Votre histoire » de la page (06, blocHistoire) : rien de ce que le joueur a trouvé ne disparaît. Les questions encore en
//   attente dans une ancienne sauvegarde (questionsQuiRestent) sont oubliées sans bruit.
// ==================================================================
const QQR_REPONSES_MAX = 12;
let questionsQuiRestent = {};       // R407 : toujours vide (plus de question en attente)
let reponsesQuiRestaient = {};      // { "Grèbe huppé": [[20261129, "emplacement_nid"]] }

const ORDRE_QQR = [
  ["hibernation",            x => `${x.Le} hiberne-t-${x.il} ?`],
  ["qi_hivernage",           x => `Comment ${x.le} passe-t-${x.il} l'hiver ?`],
  ["hiver",                  x => `Que fait ${x.le} en hiver ?`],   // R405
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

// Le pronom suit l'article quand il le dit (« la pachyure étrusque » → elle, même si genre_nom dit masculin) ;
//   devant « l' », genre_nom décide.
//   Relu en R355 : trois noms où l'article et genre_nom ne s'accordent pas. « la pachyure étrusque » et « le rémiz penduline »
//   ont le bon article (genre_nom à corriger dans le classeur) ; « la patelline des fleuves » manque à NOMS_FEMININS (09) :
//   corrigée ici seulement, pour ne rien changer ailleurs avant la relecture d'Aubin.
const ARTICLE_QQR = { "Patelline des fleuves": "la patelline des fleuves" };
function leQQR(e) { return ARTICLE_QQR[e.nom_courant] || nomAvecArticle(e); }
function pronomQQR(e) { const le = leQQR(e); return /^la /.test(le) ? "elle" : /^le /.test(le) ? "il" : ilElle(e); }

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

// ---- La sauvegarde : seulement des réponses bien formées, d'espèces qui existent ----
// R407 : les questions en attente d'une ancienne sauvegarde sont oubliées (la question qui reste est retirée)
function relireQuestionsQuiRestent() { return {}; }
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
