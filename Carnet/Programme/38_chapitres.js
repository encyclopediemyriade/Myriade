// ==================================================================
// 38. LES CHAPITRES DES PAGES (étape R343, 28/11/2026 ; plan du nouveau jeu, étape 2 « Les fondations du carnet »)
//   Chaque case de la page d'une espèce (une caractéristique que le jeu sait demander) est rangée dans UN chapitre :
//     Sa vie · Ses chiffres · Son année · Son avenir (ce dernier toujours en fin de page).
//   Ce qui sert à la reconnaître sur le terrain (son allure, son cri, son empreinte) n'est dans aucun chapitre :
//     c'est la partie « allure », qui ira avec « Votre histoire » (notes de terrain, R344-R345).
//   Le rangement vient de Données\chapitres_pages.xlsx (Outils\gen_chapitres.py → ../chapitres.js : CHAPITRES_PAGE,
//     CHAPITRE_DES_CASES). Rien ne change encore à l'écran : les chapitres serviront aux notes de terrain (R344),
//     à la page de l'espèce (R345) et à « Compléter votre carnet » (R346).
//   Noms en « …Page » : « chapitre » sert déjà aux chapitres du chemin d'un territoire (17_expeditions.js, chapitresDe(t)).
//   Une case est « trouvée » quand le joueur y a répondu juste au moins une fois (comme partout dans le jeu).
// ==================================================================
const CHAPITRE_ALLURE = "allure";
// Le chapitre d'une case (clé : « sa_vie », « ses_chiffres », « son_annee », « son_avenir », ou « allure »).
//   Une case absente du classeur (nouvelle question pas encore rangée : test_carnet.py le signale) va d'office dans
//   « allure » si elle se pose en dessins, sinon dans « Sa vie » : elle n'est jamais perdue.
function chapitreDeCase(champ) {
  const c = typeof CHAPITRE_DES_CASES !== "undefined" ? CHAPITRE_DES_CASES[champ] : null;
  if (c) return c;
  const q = QUESTIONS.find(x => x.champ === champ);
  return q && q.format === "picto" ? CHAPITRE_ALLURE : "sa_vie";
}
// Les quatre chapitres, dans l'ordre de la page (Son avenir en dernier)
function listeChapitresPage() {
  return (typeof CHAPITRES_PAGE !== "undefined" ? CHAPITRES_PAGE : []).filter(c => c.cle !== CHAPITRE_ALLURE);
}
function nomChapitrePage(cle) { const c = (typeof CHAPITRES_PAGE !== "undefined" ? CHAPITRES_PAGE : []).find(x => x.cle === cle); return c ? c.nom : ""; }
// Les cases d'une espèce dans un chapitre (ou dans la partie « allure »), dans l'ordre des questions du jeu.
//   (Mêmes cases que la page : le cri n'y est que si le son est là ; il est dans « allure », hors chapitre.)
function casesDuChapitrePage(e, cle) {
  return listeQuestions(e).filter(q => !q.pageSeule).map(q => q.champ).filter(c => c !== "empreinte_choix" && chapitreDeCase(c) === cle);
}
// R408 : les cases en plus d'un chapitre (« Ses liens », remplie seulement par « Qui mange qui ? ») : montrées sur la page,
//   jamais comptées pour finir le chapitre (sinon une page ne pourrait être complète qu'avec cette enquête, qui est rare).
function casesEnPlusChapitrePage(e, cle) {
  return listeQuestions(e).filter(q => q.pageSeule && chapitreDeCase(q.champ) === cle).map(q => q.champ);
}
// L'avancée d'une espèce dans un chapitre : { cle, nom, cases, trouvees, total, complet }
function avanceeChapitrePage(e, cle) {
  const cases = casesDuChapitrePage(e, cle), trouvees = cases.filter(c => caseTrouvee(e, c));
  return { cle, nom: nomChapitrePage(cle), cases, trouvees, total: cases.length, complet: cases.length > 0 && trouvees.length === cases.length };
}
// L'avancée d'une espèce chapitre par chapitre : seulement les chapitres où elle a au moins une case, dans l'ordre de la page.
function avanceeChapitresPage(e) {
  return listeChapitresPage().map(c => avanceeChapitrePage(e, c.cle)).filter(a => a.total > 0);
}
// Les chapitres d'une espèce (clés), et combien sont complets
function chapitresPageDe(e) { return avanceeChapitresPage(e).map(a => a.cle); }
function nbChapitresCompletsPage(e) { return avanceeChapitresPage(e).filter(a => a.complet).length; }
// Le prochain chapitre à compléter (le premier pas complet, dans l'ordre de la page), ou null : servira à « Compléter sa page » (R346)
function chapitreSuivantPage(e) { const a = avanceeChapitresPage(e).find(x => !x.complet); return a ? a.cle : null; }

// ==================================================================
// Étape R346 (28/11/2026 ; plan_nouveau_jeu.md, étape 3 « Le carnet » ; choix 4A et 8A) — COMPLÉTER VOTRE CARNET, page par page.
//   « Compléter sa page » (lancerFicheEspece, 06) garde le moteur de « Compléter le carnet » (R167, questionCarnet dans 07),
//   mais il SUIT LE CHAPITRE : les questions viennent du premier chapitre pas complet de la page (celui que le bouton annonce),
//   2 ou 3 par passage (3 si le chapitre en a assez ; s'il ne reste qu'une chose au chapitre, la 2e vient du chapitre suivant).
//   Ce qui sert à la reconnaître (partie « allure » : traits, cri, empreinte) n'est pas demandé ici : il se gagne sur le terrain.
//   Gains : +1 empreinte par chapitre devenu complet (R361, Notion 57.01, choix B d'Aubin du 01/12 ; avant, 8A de R346 :
//   +1 quand la page avançait et +2 par chapitre complet, soit environ 14 par espèce face aux 7 du terrain pour une expédition),
//   comptés au territoire de sa rencontre (la première note de terrain, R344 ; sinon le territoire où l'on est).
//   Familière (étape 4) = tous les chapitres de sa page complets (choix d'Aubin du 28/11, en R346).
// ==================================================================
const QUESTIONS_PAGE_MIN = 2, QUESTIONS_PAGE_MAX = 3;
const GAIN_PAGE_CHAPITRE = 1;   // R361 : seul gain du carnet (avant : GAIN_PAGE_ESPECE = 1 quand la page avançait, et 2 par chapitre)
// Ce qui reste à apprendre dans les chapitres (cases jouables jamais trouvées, sans la partie « allure ») : [{ espece, champ }]
function aApprendrePage(e, dejaPosee) {
  return typeof aDecouvrirCarnet === "function" ? aDecouvrirCarnet([e], dejaPosee).filter(x => chapitreDeCase(x.champ) !== CHAPITRE_ALLURE) : [];
}
function resteCarnetPage(e) { return e ? aApprendrePage(e).length : 0; }
// Le chapitre que « Compléter sa page » va suivre : le premier, dans l'ordre de la page, où il reste une chose à apprendre
function chapitreACompleter(e) {
  const reste = new Set(aApprendrePage(e).map(x => chapitreDeCase(x.champ)));
  const a = avanceeChapitresPage(e).find(x => reste.has(x.cle));
  return a ? a.cle : null;
}
// Combien de questions pour ce passage : 3 si le chapitre en a assez, au moins 2 si la page en a assez
function questionsPourPage(e) {
  const cle = chapitreACompleter(e), page = resteCarnetPage(e);
  const ch = cle ? aApprendrePage(e).filter(x => chapitreDeCase(x.champ) === cle).length : 0;
  return Math.min(page, Math.max(QUESTIONS_PAGE_MIN, Math.min(QUESTIONS_PAGE_MAX, ch)));
}
// Le tri du moteur (questionCarnet, 07) : seulement les cases du premier chapitre qui en a encore à poser
function casesDuChapitreEnCours(cases) {
  const l = cases.filter(x => chapitreDeCase(x.champ) !== CHAPITRE_ALLURE);
  if (!l.length) return [];
  const ordre = listeChapitresPage().map(c => c.cle), rang = x => ordre.indexOf(chapitreDeCase(x.champ));
  const premier = Math.min(...l.map(rang));
  return l.filter(x => rang(x) === premier);
}
// Familière : toutes les cases de ses chapitres (17, champsRequis(e, 4))
function casesFamiliere(e) { return avanceeChapitresPage(e).flatMap(a => a.cases); }
// L'état de la page au début d'un passage (pour compter ce qui a avancé à la fin)
function photoPage(e) {
  const a = avanceeChapitresPage(e);
  return { trouvees: a.reduce((s, x) => s + x.trouvees.length, 0), complets: a.filter(x => x.complet).map(x => x.cle), chapitre: chapitreACompleter(e),
           comprises: typeof casesComprises === "function" ? casesComprises(e) : [] };   // R409 : ce qui était déjà compris (pour dire « familière » une seule fois)
}
// Le territoire de sa rencontre : celui de sa première note de terrain (R344), sinon le territoire où l'on est
function territoireDeRencontre(e) {
  const l = typeof notesTerrain !== "undefined" && notesTerrain ? notesTerrain[e.nom_courant] : null;
  const t = l && l.length && typeof lieuDeNote === "function" ? lieuDeNote(l[0][1]).territoire : "";
  if (t && typeof TERRITOIRES !== "undefined" && TERRITOIRES[t]) return t;
  return typeof territoireActif === "function" ? territoireActif() : "";
}
// Le bilan d'un passage : { appris, chapitres: [noms devenus complets], cle, avancee, gain, territoire }
function bilanPage(e, avant) {
  const apres = photoPage(e), a = avanceeChapitresPage(e);
  const nouveaux = a.filter(x => x.complet && !avant.complets.includes(x.cle));
  const appris = Math.max(0, apres.trouvees - avant.trouvees);
  const gain = nouveaux.length * GAIN_PAGE_CHAPITRE;   // R361
  return { appris, chapitres: nouveaux.map(x => x.nom), cle: avant.chapitre, avancee: avant.chapitre ? avanceeChapitrePage(e, avant.chapitre) : null,
           gain, territoire: gain ? territoireDeRencontre(e) : "" };
}
// La fin d'un passage, sur l'écran de fin (07, terminerDefi) : où en est le chapitre, et les empreintes gagnées.
//   Les empreintes passent par la réserve « à récupérer » (15_territoire.js) puis sont récupérées tout de suite, avec leur
//   envol vers le compteur et ce qu'elles font franchir (rang, territoire, clé) : si l'écran est quitté avant, elles attendent
//   sur l'Accueil (rien ne se perd).
function finPageEspece(d, zone) {
  const e = especeParNom(d.ficheEspece);
  if (!e || !zone) return null;
  const b = bilanPage(e, d.pageAvant), a = b.avancee;
  const ligneCh = !a ? "" : a.complet ? `<b>${a.nom}</b> · chapitre complet ✓` : `<b>${a.nom}</b> · ${a.trouvees.length} / ${a.total}`;
  const autres = b.chapitres.filter(n => !a || n !== a.nom);
  // R409 : familière = toutes ses cases de thèmes trouvées (estFamiliereR409, plus bas) ; avant : tous ses chapitres complets
  const familiere = b.appris > 0 && typeof estFamiliereR409 === "function" && estFamiliereR409(e) && casesComprendre(e).every(c => caseTrouvee(e, c)) && casesComprendre(e).some(c => !d.pageAvant || !(d.pageAvant.comprises || []).includes(c));
  const t = b.territoire;
  // (sur ordinateur, juste au-dessus des trois cadres Espèces · Familles · Badges ; sur téléphone, 17 le met dans le résumé)
  const ou = document.querySelector("#carnet-fin-defi .trois-fin");
  (ou || zone).insertAdjacentHTML(ou ? "beforebegin" : "afterbegin", `<div class="fin-page">
      ${ligneCh ? `<p class="fin-page-ch">${ligneCh}</p>` : ""}
      ${autres.length ? `<p class="fin-page-ch">${autres.map(n => `<b>${n}</b> · chapitre complet ✓`).join("<br>")}</p>` : ""}
      ${familiere ? `<p class="fin-page-fam">Tout ce qui se comprend en enquête est noté sur sa page : espèce familière.</p>` : ""}
      ${b.gain ? `<p class="fin-page-gain"><span class="dft-gain" id="fp-gain">+${b.gain} ${PAS_SVG}</span><small>${b.chapitres.length > 1 ? `pour ${b.chapitres.length} chapitres complets` : "pour le chapitre complet"}${t ? ` · ${typeof dansLeTerritoire === "function" ? dansLeTerritoire(t) : t}` : ""}</small></p>`
        : b.appris ? `<p class="fin-page-rien">Noté sur sa page. Chaque chapitre complet rapporte ${GAIN_PAGE_CHAPITRE} empreinte${GAIN_PAGE_CHAPITRE > 1 ? "s" : ""}.</p>`   // R361 : la page avance sans gain
        : `<p class="fin-page-rien">Rien de nouveau cette fois : ${a && !a.complet ? "ces questions reviendront au prochain passage." : "vous en saviez déjà assez."}</p>`}
    </div>`);
  if (b.gain && typeof ajouterRecompense === "function") {
    const id = ajouterRecompense(b.territoire, b.gain, `Page ${typeof deLEspece === "function" ? deLEspece(e) : e.nom_courant}`, `page|${e.nom_courant}|${Date.now()}`);
    setTimeout(() => {
      const el = document.getElementById("fp-gain");
      if (id && typeof recupererRecompenses === "function" && recompenseEnAttente(id)) recupererRecompenses([id], el && document.body.contains(el) ? el : null);
    }, 900);
  }
  return b;
}

// ==================================================================
// Étape R348 (28/11/2026 ; plan_nouveau_jeu.md, étape 4 « Le terrain allégé » ; choix 3A de « Carnet · série 1 » ;
//   choix d'Aubin « Fin · série 1 : Critère ✓ · 1A · 2A · 3A · 4A · 5A », https://claude.ai/artifact/P2Lo1gJewzHScJULBxy9pE)
//   — LA FIN D'EXPÉDITION ET « COMPLÉTER VOTRE CARNET », PLUSIEURS PAGES À LA SUITE.
//   Critère : « À la fin d'une expédition, on revoit en un instant les espèces qu'on vient de rencontrer, puis on passe au
//   carnet d'un geste, si on en a envie. On voit ses pages avancer une à une. On peut s'arrêter à tout moment sans rien perdre,
//   et rien ne reproche de remettre à plus tard. Le carnet se complète de la même façon, qu'on vienne du terrain ou de la
//   page Jeux. »
//   • 2A : l'encart « Votre carnet » (vignettes, « 7 pages à compléter », « Compléter votre carnet ▶ · 3 pages · environ
//     3 min », « Plus tard », « Vos pages vous attendent dans le carnet. ») en bas de l'écran de fin (petit bilan de la
//     Découverte, 27 ; test réussi en Naturaliste, 5A).
//   • 3A : trois pages à la fois (PAGES_PAR_TOURNEE) ; chaque page = un passage de « Compléter sa page » (R346, même moteur,
//     mêmes gains) ; entre deux pages, l'écran de fin du passage avec « Page suivante : … ▶ » et « S'arrêter là » ; après la
//     3e, « 3 pages complétées » (une ligne par page) et « Encore N pages ▶ » / « Plus tard ».
//   • 4A : « Compléter le carnet » (lancerCarnet, 16 ; défi du jour « Découvrir N choses nouvelles ») prend la même forme,
//     sur les pages des espèces rencontrées le plus récemment (notes de terrain, R344), sans l'allure.
//   Rien n'est exigé : le carnet ne valide jamais une expédition ; « Plus tard » ne fait rien perdre et ne revient pas en rappel.
// ==================================================================
const PAGES_PAR_TOURNEE = 3;
let tourneeCarnet = null;   // { toutes: [noms], pages: [noms du passage], i, faites: [{ nom, b }], retour: fn, retourTexte }
function pageACompleter(e) { return !!e && resteCarnetPage(e) > 0; }
// Le jour de sa dernière note de terrain (AAAAMMJJ), 0 sans note
function derniereNoteEspece(e) {
  const l = typeof notesTerrain !== "undefined" && notesTerrain ? notesTerrain[e.nom_courant] : null;
  return l && l.length ? Math.max(...l.map(n => +n[0] || 0)) : 0;
}
// 4A : les pages des espèces rencontrées le plus récemment d'abord (même jour : la page la moins remplie d'abord)
function pagesRecentes(especes) {
  const l = especes.filter(pageACompleter);
  const rang = new Map(l.map(e => [e, derniereNoteEspece(e)]));
  const avance = new Map(l.map(e => [e, avanceeChapitresPage(e).reduce((s, a) => s + a.trouvees.length, 0)]));
  return l.sort((a, b) => rang.get(b) - rang.get(a) || avance.get(a) - avance.get(b) || a.nom_courant.localeCompare(b.nom_courant, "fr"));
}
function textePages(n) { return `${n} page${n > 1 ? "s" : ""}`; }
// 2A : l'encart « Votre carnet » de l'écran de fin (vide si aucune page n'est à compléter)
function vignettePage(e) { return `<span class="fc-v"><img src="${photoMini(photoEsp(e))}" alt="" onerror="this.onerror=null;this.src='${photoEsp(e)}'"></span>`; }
// Lancer « Compléter votre carnet » : les 3 premières pages de la liste, puis « Encore N pages »
// R385 : finir = true (« Finir sa page », Carnet) : une seule page, et « Continuer sa page ▶ » tant qu'elle n'est pas complète
function lancerTourneeCarnet(pages, retour, retourTexte, finir) {
  const l = pages.filter(pageACompleter);
  if (!l.length) { afficherBulle("Vos pages sont à jour : le reste se découvre sur le terrain."); return false; }
  tourneeCarnet = { toutes: l.map(e => e.nom_courant), pages: l.slice(0, PAGES_PAR_TOURNEE).map(e => e.nom_courant), i: 0, faites: [],
                    retour: retour || (() => { montrer("carnet"); window.scrollTo(0, 0); }), retourTexte: retourTexte || "Retour au carnet", finir: !!finir };   // R351 ; R369 : la page du Carnet
  lancerPageTournee();
  return true;
}
function lancerPageTournee() {
  const t = tourneeCarnet;
  if (!t) return;
  while (t.i < t.pages.length && !pageACompleter(especeParNom(t.pages[t.i]))) t.i++;   // une page complétée entre-temps : la suivante
  if (t.i >= t.pages.length) { arreterTournee(); return; }
  const e = especeParNom(t.pages[t.i]);
  lancerFicheEspece(e);
  if (defi && defi.ficheEspece === e.nom_courant) defi.tournee = true;
}
function arreterTournee() { const t = tourneeCarnet; tourneeCarnet = null; if (t) t.retour(); }
// La fin d'un passage pendant « Compléter votre carnet » (07, terminerDefi, après finPageEspece) : le titre, la suite
function finPageTournee(d, b) {
  const t = tourneeCarnet;
  if (!t || !d.tournee) return;
  const nom = d.ficheEspece;
  if (!t.faites.some(f => f.nom === nom)) t.faites.push({ nom, b });
  document.getElementById("nom-fin-defi").textContent = `Votre carnet · page ${t.i + 1} sur ${t.pages.length} · ${nom}`;
  const rejouer = document.getElementById("bouton-rejouer-defi"), retour = document.getElementById("bouton-territoire-defi");
  let k = t.i + 1;
  while (k < t.pages.length && !pageACompleter(especeParNom(t.pages[k]))) k++;
  rejouer.classList.remove("cache");
  retour.onclick = arreterTournee;
  if (t.finir) {                                    // R385 : « Finir sa page » — la même page tant qu'il y reste des réponses
    if (pageACompleter(especeParNom(nom))) { rejouer.textContent = "Continuer sa page ▶"; rejouer.onclick = () => { t.i = 0; lancerPageTournee(); }; retour.textContent = "S'arrêter là"; }
    else { rejouer.classList.add("cache"); retour.textContent = t.retourTexte; }
    return;
  }
  if (k < t.pages.length) {                         // la page suivante du passage
    rejouer.textContent = `Page suivante : ${t.pages[k]} ▶`;
    rejouer.onclick = () => { t.i = k; lancerPageTournee(); };
    retour.textContent = "S'arrêter là";
    return;
  }
  // Fin du passage : « 3 pages complétées », puis « Encore N pages » / « Plus tard »
  const vues = new Set(t.pages);
  const encore = t.toutes.filter(n => !vues.has(n) && pageACompleter(especeParNom(n)));
  const lignes = t.faites.map(f => {
    const e = especeParNom(f.nom), a = f.b && f.b.avancee;
    const ch = a ? (a.complet ? `${a.nom} ✓` : `${a.nom} ${a.trouvees.length} / ${a.total}`) : "";
    return `<li>${e ? vignettePage(e) : "<span></span>"}<span><b>${echapper(f.nom)}</b>${ch ? `<small>${ch}</small>` : ""}</span><i>${f.b && f.b.gain ? `+${f.b.gain}` : ""}</i></li>`;
  }).join("");
  const n = t.faites.length;
  const ou = [...document.querySelectorAll("#fin-defi .fin-page")].find(z => !z.closest(".resume-fin-tel"));   // (pas celle du résumé de la page d'avant, téléphone)
  if (ou && n > 1) ou.insertAdjacentHTML("beforeend", `<div class="fin-tournee"><p class="ft-titre">${n} pages complétées</p><ul>${lignes}</ul></div>`);
  if (encore.length) {
    const m = Math.min(PAGES_PAR_TOURNEE, encore.length);
    rejouer.textContent = `Encore ${textePages(encore.length)} ▶`;
    rejouer.onclick = () => { t.pages = encore.slice(0, m); t.i = 0; t.faites = []; lancerPageTournee(); };
    retour.textContent = "Plus tard";
  } else {
    rejouer.classList.add("cache");
    retour.textContent = t.retourTexte;
  }
}

// ==================================================================
// Étape R409 (10/12/2026, chantier 62.02 « la progression » ; choix 6A d'Aubin du 09/12, 20 h 25) — CE QUI SE COMPREND, ET « FAMILIÈRE ».
//   Pour une espèce, « ce qui se comprend » = les cases que les enquêtes peuvent écrire : la case de chaque thème où elle entre
//   (46 : hiver, jour ou nuit, à table, chez eux, les amours, fragiles ; 47 : « Ses liens » si elle a au moins un lien gardé).
//   Les chiffres des duels ne comptent pas (ils s'écrivent en plus).
//   • Le compteur du Carnet : « N choses comprises sur N » (chosesComprises, pour les espèces du carnet).
//   • Familière = toutes ses cases de thèmes trouvées (et au moins une). Une espèce qui n'entre dans aucun thème ne peut pas
//     le devenir. Rien ne recule : les espèces déjà familières avec la règle d'avant (tous ses chapitres, R346) sont relevées
//     une fois pour toutes dans la sauvegarde (suivi.familieresR409) ; une espèce devenue familière ensuite y est ajoutée.
//   • Le reste de la page se lit d'emblée, comme un livre (caseALire) : dès que l'espèce est au carnet, toute case qu'aucun
//     thème ne peut écrire s'affiche avec sa valeur de fiche ; une case de thème garde son « ? » tant qu'elle n'est pas trouvée.
//   niveauTermine (02), casesFamiliere et especeFaite(e, 4) (17) ne changent pas : ils servent encore aux empreintes déjà
//   gagnées (gel R361) ; seul l'affichage et les comptes passent à la nouvelle règle (niveauAffiche).
// ==================================================================
const memoComprendre = new Map();
// Les thèmes où l'espèce entre (clés : « hiver », « nuit », « table », « chez », « amours », « fragiles », « liens »)
function themesDeLEspece(e) {
  if (!e || typeof clesThemesEnquete !== "function") return [];
  return clesThemesEnquete().filter(cle => {
    const th = themeEnquete(cle);
    if (!th) return false;
    if (cle === "liens") return typeof aDesLiensQmq === "function" && aDesLiensQmq(e) && listeQuestions(e).some(q => q.champ === "liens");
    return dansThemeEnq(th, e);
  });
}
// Les cases de sa page que les enquêtes peuvent écrire (champs, sans doublon), dans l'ordre des thèmes
function casesComprendre(e) {
  if (!e) return [];
  let l = memoComprendre.get(e.nom_courant);
  if (!l) {
    l = [...new Set(themesDeLEspece(e).map(cle => cle === "liens" ? "liens" : caseChampEnq(themeEnquete(cle), e)))];   // R416 : la case de l'espèce (Les petits)
    if (typeof ENQUETES_THEMES !== "undefined" && typeof themeQmq === "function") memoComprendre.set(e.nom_courant, l);   // (tout le programme est chargé)
  }
  return l;
}
function casesComprises(e) { return casesComprendre(e).filter(c => caseTrouvee(e, c)); }
// Pour une espèce : { n, total } ; pour une liste (par défaut, le carnet) : { n, total, pages, familieres }
function compteComprendre(e) { return { n: casesComprises(e).length, total: casesComprendre(e).length }; }
function chosesComprises(liste) {
  const l = liste || (typeof especesDuCarnet === "function" ? especesDuCarnet() : []);
  const c = { n: 0, total: 0, pages: l.length, familieres: 0 };
  for (const e of l) { const p = compteComprendre(e); c.n += p.n; c.total += p.total; if (estFamiliereR409(e)) c.familieres++; }
  return c;
}
function peutEtreFamiliere(e) { return casesComprendre(e).length > 0; }
// Rien ne recule : le relevé des espèces familières avec la règle d'avant (une fois, dans la sauvegarde)
function figerFamilieresR409() {
  if (typeof suivi === "undefined" || !suivi || suivi.familieresR409) return;
  let l = [];
  try { l = ESPECES.filter(e => progression[e.nom_courant] && estReconnue(e) && niveauTermine(e) === NB_NIVEAUX).map(e => e.nom_courant); } catch (err) { l = []; }
  suivi.familieresR409 = l;
  try { sauvegarder(); } catch (err) { /* rien */ }
}
// Le relevé se fait dès que le programme est chargé (comme figerFamilieresR361, 17), sinon au premier besoin (partie importée ou recommencée)
document.addEventListener("DOMContentLoaded", () => { try { figerFamilieresR409(); } catch (err) { /* rien */ } });
// R416 (12/12/2026, bloc E ; choix 5A d'Aubin du 11/12 : « une espèce déjà Familière le reste ; la nouvelle case s'ajoute, à remplir
//   quand on veut ; le total monte, jamais le nombre trouvé ne baisse ; aucun badge retiré ») : une fois, à la première lecture d'une
//   sauvegarde d'avant R416 :
//   • les espèces familières avec les sept thèmes d'avant (toutes leurs cases trouvées) sont relevées dans suivi.familieresR409 ;
//   • la case « Petits ou œufs » / « Œufs ou petits » se lisait déjà sur la page de toute espèce du carnet (aucun thème ne l'écrivait) :
//     elle reste écrite (comptée trouvée) pour ces espèces, plutôt que de repasser en « ? ». « Seul ou à plusieurs » est une case
//     nouvelle : elle s'ajoute, à remplir. Les chiffres de « Petits et grands » ne comptent pas (comme les duels).
const THEMES_NOUVEAUX_R416 = ["petits", "ensemble"];
function figerAvantR416() {
  if (typeof suivi === "undefined" || !suivi || suivi.avantR416 || typeof progression === "undefined") return;
  suivi.avantR416 = 1;
  if (!suivi.familieresR409) figerFamilieresR409();
  const garde = suivi.familieresR409 = suivi.familieresR409 || [];
  let change = false;
  try {
    for (const e of ESPECES) {
      const p = progression[e.nom_courant];
      if (!p || !estReconnue(e)) continue;
      const neuves = THEMES_NOUVEAUX_R416.filter(c => themeEnquete(c) && dansThemeEnq(themeEnquete(c), e)).map(c => caseChampEnq(themeEnquete(c), e));
      const anciennes = casesComprendre(e).filter(c => !neuves.includes(c));
      if (!garde.includes(e.nom_courant) && anciennes.length && anciennes.every(c => caseTrouvee(e, c))) { garde.push(e.nom_courant); change = true; }
      const petits = themeEnquete("petits");
      if (petits && dansThemeEnq(petits, e)) { const c = caseChampEnq(petits, e); if (!caseTrouvee(e, c)) { p.acquis = p.acquis || {}; p.acquis[c] = 1; change = true; } }
    }
  } catch (err) { /* rien */ }
  // n'écrire que s'il y a quelque chose à garder (une partie neuve ne s'écrit pas au chargement : un autre onglet ouvert ne se recharge pas)
  if (change) { try { sauvegarder(); } catch (err) { /* rien */ } }
}
document.addEventListener("DOMContentLoaded", () => { try { figerAvantR416(); } catch (err) { /* rien */ } });
function estFamiliereR409(e) {
  if (!e || typeof suivi === "undefined" || !suivi || !estReconnue(e)) return false;
  if (!suivi.familieresR409) figerFamilieresR409();
  if (!suivi.avantR416) figerAvantR416();   // R416
  const garde = suivi.familieresR409 || [];
  if (garde.includes(e.nom_courant)) return true;
  const c = compteComprendre(e);
  if (!c.total || c.n < c.total) return false;
  garde.push(e.nom_courant);          // gardée : elle le reste même si un thème s'ajoute plus tard (écrit à la prochaine sauvegarde)
  return true;
}
function especesFamilieresR409() { return ESPECES.filter(estFamiliereR409); }
// Le palier affiché d'une espèce : 0 pas reconnue, 1 reconnue, 3 familière (« Comprise » ne s'affiche plus depuis R363)
// R429 (2A) : « connue » (retrouvée trois fois dans « Vos animaux du jour », 55) remplace « familière » partout où le palier
//   s'affiche ; estFamiliereR409 reste pour le badge « Espèces familières » (hors vitrine) et les anecdotes
function niveauAffiche(e) {
  if (typeof estConnue === "function" ? estConnue(e) : estFamiliereR409(e)) return 3;
  return Math.min(niveauTermine(e), 2);
}
// La case se lit-elle sur sa page ? Trouvée, ou (espèce au carnet) case qu'aucune enquête ne peut écrire
function caseALire(e, champ) {
  if (caseTrouvee(e, champ)) return true;
  return estReconnue(e) && !casesComprendre(e).includes(champ);
}
// L'avancée d'un chapitre dans « ce qui se comprend » : { cases, trouvees, total } (total 0 : le chapitre se lit d'emblée)
function comprendreChapitre(e, cle) {
  const cases = casesComprendre(e).filter(c => chapitreDeCase(c) === cle), trouvees = cases.filter(c => caseTrouvee(e, c));
  return { cases, trouvees, total: cases.length, complet: cases.length > 0 && trouvees.length === cases.length };
}
function texteChosesComprises(n, total) { return `${nombre(n)} chose${n > 1 ? "s" : ""} comprise${n > 1 ? "s" : ""} sur ${nombre(total)}`; }
