// ==================================================================
// 80_carnet_complete.js — Étape R525 (22/12/2026, Notion 68.08) : LE CARNET QUI SE COMPLÈTE
// Choix d'Aubin du 22/12 (maquettes « Le carnet qui se complète ») : 1A · 2A · 3A · 4A · 5A · 6B · 7A.
//   Critère : « Chaque fois qu'on retrouve un animal, sa page gagne quelque chose qui se lit. » Jamais un compteur, jamais
//   « encore N choses », jamais une partie lancée pour remplir.
//
//   1. LE JOUR DE LA RENCONTRE, la page montre ce qu'elle montrait (photo, « À retenir », taille, poids, vie, « La reconnaître »,
//      « Le saviez-vous ? », ses liens, où la revoir) ; ses rubriques sont fermées. CHAQUE FOIS QU'ON REVOIT L'ANIMAL, UNE
//      RUBRIQUE ENTIÈRE S'OUVRE, dans l'ordre Sa vie · Son année · Ses chiffres · Son avenir (seulement celles où il a une case).
//      « Revoir » = une réponse donnée à son sujet, juste ou non : sortie, finale, défi du lieu, « De mémoire », site remarquable,
//      « Vos animaux du jour ». Pas l'entraînement, ni le duel, ni « Qui est qui ? », ni une partie d'essai.
//      UNE RUBRIQUE AU PLUS PAR ANIMAL ET PAR JOUR, AUCUNE LE JOUR DE LA RENCONTRE (réglage de Claude, à relire).
//      Si la réponse vient d'écrire une case (R436), c'est la rubrique de cette case qui s'ouvre, et cette case est en vedette.
//      Une question sur plusieurs animaux : une seule rubrique, pour l'animal dont la page est la moins avancée.
//   2. LA PHRASE EN VEDETTE : une phrase courte par rubrique (85 caractères au plus), sans aucun fait nouveau : d'abord le
//      « à retenir » d'un thème (46, infoEnquete), sinon la phrase d'une case (43, phraseReponseQQR). Le nom de l'abri passe en
//      premier ; ensuite ce qui est le moins courant chez les animaux de la même famille. Les petits : le nombre exact ;
//      Son avenir : la tendance quand elle est connue, sinon le statut dit simplement.
//   3. L'ENCART après la réponse : « ✎ Nouveau sur sa page · Son année », puis la phrase. Il remplace « ✎ Écrit sur sa page »
//      et, dans « Vos animaux du jour », la ligne de progression (sauf si l'animal devient connu à cet instant).
//   4. LA PAGE : « Ce que vous savez » = les rubriques l'une sous l'autre, sans onglets ni « ? ». Une rubrique fermée : son titre
//      pâle et « Vous le saurez en la retrouvant. » ; une case déjà trouvée y reste lisible. « Votre histoire » : « ✎ » + la
//      phrase apprise ce jour-là. « Page complète » à côté de « ✓ Connue » quand toutes les rubriques sont ouvertes.
//   5. « VOS ANIMAUX DU JOUR » : un animal connu dont la page n'est pas complète revient, après tous ceux qui ne sont pas encore
//      connus, au moins PC_RETOUR_JOURS jours après la dernière fois ; une erreur ne retire jamais « connu ».
//   6. LA SAUVEGARDE : suivi.pages = { nom: { o: [rubriques ouvertes], j: dernier jour, h: [[jour, rubrique, case, partie]],
//      a: 1 (page d'avant R525), r: dernier retour dans « Vos animaux du jour », n: nombre de retours } }. Rien ne passe par
//      « acquis » : ni les empreintes ni les badges ne bougent. Chez un joueur d'avant R525, tout ce qui se lisait se lit encore.
//   Retour en arrière : CARNET_COMPLETE = false (la page d'avant revient, rien n'est effacé).
// ==================================================================
let CARNET_COMPLETE = true;
function reglerCarnetComplete(oui) { CARNET_COMPLETE = !!oui; }
const PC_RUBRIQUES = ["sa_vie", "son_annee", "ses_chiffres", "son_avenir"];   // l'ordre d'ouverture, et celui de la page
const PC_GENRES = new Set(["sortie", "finale", "defi", "memoire", "site", "rdv"]);
const PC_PARTIES = { sortie: "Sortie", finale: "Finale du lieu", defi: "Défi du lieu", memoire: "De mémoire", site: "Site remarquable", rdv: "Vos animaux du jour" };
const PC_MAX = 85;            // la phrase en vedette : 85 caractères au plus
const PC_RETOUR_JOURS = 3;    // un animal connu revient dans « Vos animaux du jour » au plus tôt 3 jours après la dernière fois
const PC_MARQUE = "\u2063";   // (invisible) : repère d'une phrase apprise dans une note de « Votre histoire »

function pcJour() { return typeof c2Jour === "function" ? c2Jour() : typeof rdvJour === "function" ? rdvJour() : aujourdhui(); }
function pcPremierJour(nom) {
  const p1 = typeof premiereNoteIso === "function" ? premiereNoteIso(nom) : "";
  return !p1 || p1 === aujourdhui() ? pcJour() : p1;
}
// Les rubriques d'un animal (celles où il a une case), dans l'ordre de la page
function pcRubriques(e) {
  if (!e || typeof avanceeChapitresPage !== "function") return [];
  const l = avanceeChapitresPage(e).map(a => a.cle);
  return PC_RUBRIQUES.filter(r => l.includes(r));
}
function pcCases(e, rub) {
  return [...new Set([...casesDuChapitrePage(e, rub), ...(typeof casesEnPlusChapitrePage === "function" ? casesEnPlusChapitrePage(e, rub) : [])])];
}
// Une case se lit-elle dans une rubrique encore fermée ? Trouvée par une bonne réponse ; ou, sur une page d'avant R525, ce
//   qui se lisait déjà (38, caseALire)
function pcLisible(e, champ, p) { return caseTrouvee(e, champ) || (!!p && !!p.a && caseALire(e, champ)); }

// ---- La sauvegarde ----
function pcSuivi() {
  if (typeof suivi === "undefined" || !suivi) return {};
  if (!suivi.pages || typeof suivi.pages !== "object") {
    // Premier lancement : les animaux déjà au carnet gardent tout ce qui se lisait ; une rubrique où tout se lit déjà est ouverte
    suivi.pages = {};
    const auj = aujourdhui();
    for (const e of (typeof especesDuCarnet === "function" ? especesDuCarnet() : [])) {
      const nom = e.nom_courant, p = { a: 1, o: [], j: "", h: [] };
      if (typeof premiereNoteIso === "function" && premiereNoteIso(nom) === auj) p.j = pcJour();
      p.o = pcRubriques(e).filter(r => pcCases(e, r).every(c => pcLisible(e, c, p)));
      suivi.pages[nom] = p;
    }
  }
  return suivi.pages;
}
// Un animal entré au carnet depuis : sa ligne, datée du jour de la rencontre (aucune rubrique ce jour-là)
function pcRecenser() {
  const P = pcSuivi();
  if (typeof especesDuCarnet !== "function") return P;
  for (const e of especesDuCarnet()) if (!P[e.nom_courant]) P[e.nom_courant] = { o: [], j: pcPremierJour(e.nom_courant), h: [] };
  return P;
}
function pcPage(e) {
  if (!e || !estReconnue(e)) return null;
  const P = pcSuivi();
  return P[e.nom_courant] || pcRecenser()[e.nom_courant] || null;
}
function pcFermees(e) { const p = pcPage(e); return p ? pcRubriques(e).filter(r => !p.o.includes(r)) : []; }
function pcComplete(e) {
  if (!CARNET_COMPLETE || !e || !estReconnue(e)) return false;
  const l = pcRubriques(e), p = pcPage(e);
  return !!p && l.length > 0 && l.every(r => p.o.includes(r));
}

// ---- La phrase en vedette ----
function pcFamille(e) { return e.sous_groupe || e.nom_groupe || e.onglet || ""; }
function pcPhraseSaine(t) { return !!t && t.length <= PC_MAX && !/undefined|NaN|\bNA\b|[{}]/.test(t); }
// Les phrases possibles d'une rubrique : { champ, phrase, cle (pour comparer dans la famille), theme, cache }
//   cache : la phrase dit la case entière, qui n'est donc pas redite dans la liste (la tendance, elle, ne dit pas le statut)
function pcCandidats(e, rub) {
  const l = [], cs = pcCases(e, rub), t = (typeof territoireDeRencontre === "function" && territoireDeRencontre(e)) || territoireActif();
  for (const k of (typeof clesThemesEnquete === "function" ? clesThemesEnquete() : [])) {
    if (k === "liens" || (typeof GRANDEURS_THEME !== "undefined" && k === GRANDEURS_THEME)) continue;
    const th = themeEnquete(k);
    if (!th) continue;
    const c = caseChampEnq(th, e);
    if (!cs.includes(c) || l.some(x => x.champ === c)) continue;
    let i = null;
    try { i = infoEnquete(k, t, e); } catch (err) { i = null; }
    if (!i) continue;
    let phrase = "", cache = true;
    if (th.champ === "nb_petits_max") phrase = comptePetitsEnq(e);
    else if (th.champ === "statut_conservation_france") {
      const tend = (e.a_confirmer || []).includes("tendance_france") ? "" : (typeof TENDANCES_PHRASES !== "undefined" && TENDANCES_PHRASES[String(e.tendance_france || "").trim().toLowerCase()]) || "";
      if (tend) { phrase = tend; cache = false; }
      else phrase = ({ bien: `${IlElle(e)} n'est pas menacé${ilElle(e) === "elle" ? "e" : ""} en France.`, surveiller: `${IlElle(e)} est à surveiller en France.`,
        menacee: `${IlElle(e)} fait partie des espèces menacées en France.` })[i.facon] || "";
    } else if (i.retenir) { const r = String(i.retenir).trim(); phrase = `${IlElle(e)} ${r}${/[.!?]$/.test(r) ? "" : "."}`; }
    if (pcPhraseSaine(phrase)) l.push({ champ: c, phrase, cle: k + ":" + i.facon, theme: true, cache });
  }
  for (const c of cs) {
    if (l.some(x => x.champ === c)) continue;
    let phrase = "";
    try { phrase = phraseReponseQQR(e, c); } catch (err) { phrase = ""; }
    if (pcPhraseSaine(phrase)) l.push({ champ: c, phrase, cle: c + ":" + String(e[c]), theme: false, cache: true });
  }
  return l;
}
// Combien d'animaux de la même famille partagent chaque phrase (le moins courant passe d'abord)
const pcMemoFamilles = new Map();
function pcFrequences(e, rub) {
  const f = pcFamille(e), k = f + "|" + rub;
  let m = pcMemoFamilles.get(k);
  if (!m) {
    m = new Map();
    for (const x of ESPECES) if (pcFamille(x) === f) for (const c of pcCandidats(x, rub)) m.set(c.cle, (m.get(c.cle) || 0) + 1);
    pcMemoFamilles.set(k, m);
  }
  return m;
}
const pcMemoVedettes = new Map();
function pcClassees(e, rub) {
  const k = e.nom_courant + "|" + rub;
  let l = pcMemoVedettes.get(k);
  if (!l) {
    const fr = pcFrequences(e, rub);
    // le nom de l'abri d'abord, quand c'est un vrai nom (« catiche », « aire ») ; une description (« coquille vide ») passe en dernier
    const logis = c => c.champ !== "nom_logis" ? 0 : /^\S+$/.test(String(e.nom_logis || "").trim()) ? 1 : -1;
    l = pcCandidats(e, rub).sort((x, y) => (logis(y) - logis(x)) || (y.theme - x.theme) || ((fr.get(x.cle) || 0) - (fr.get(y.cle) || 0)));
    pcMemoVedettes.set(k, l);
  }
  return l;
}
// La vedette d'une rubrique ; champ : la case voulue (celle que la réponse vient d'écrire, ou celle notée à l'ouverture)
function pcVedette(e, rub, champ) {
  const l = pcClassees(e, rub);
  return (champ && l.find(c => c.champ === champ)) || l[0] || null;
}
function pcVedetteOuverte(e, rub, p) {
  const h = ((p && p.h) || []).find(x => x[1] === rub);
  return pcVedette(e, rub, h ? h[2] : "");
}

// ---- Une rubrique s'ouvre ----
function pcAnimauxDe(S, s) {
  if (s.type === "qlien") { const k = s.l || {}; return [k.a, k.nature_b === "element" ? "" : k.b].map(n => n && especeParNom(n)).filter(Boolean); }
  if (s.type === "savoir" || s.savoir) return ((s.E && s.E.especes) || []).slice();
  return s.e ? [s.e] : [];
}
function pcRepondu(S, s) {
  if (s.type === "qlien") return S.choisi !== null;
  if (s.juste === undefined || s.juste === null) return false;
  return S.choisi !== null || s.phase === "ecrit" || ((s.type === "savoir" || s.savoir) && typeof savoirRepondu === "function" && savoirRepondu(s));
}
function pcCompte(S, s) { return PC_GENRES.has(S.genre) && !S.essai && !s.decouverte && s.type !== "qeq" && !(typeof jeuArcade !== "undefined" && jeuArcade); }
// La case que la réponse vient d'écrire sur la page de cet animal (R436), sinon « »
function pcCaseEcrite(s, e) {
  if (!s.juste) return "";
  if (typeof s.caseEcrite === "string" && s.caseEcrite && s.e === e) return s.caseEcrite;
  if (s.type === "rdv" && s.neuf && s.theme && s.forme !== "lien") { const th = themeEnquete(s.theme); return th ? caseChampEnq(th, e) || "" : ""; }
  if ((s.type === "savoir" || s.savoir) && s.E && Array.isArray(s.E.ecrites)) { const z = s.E.ecrites.filter(x => x.nom === e.nom_courant).pop(); return z ? z.champ : ""; }
  return "";
}
function pcOuvrir(S, s) {
  const jour = pcJour(), P = pcRecenser();
  const l = pcAnimauxDe(S, s).filter(e => estReconnue(e) && P[e.nom_courant] && P[e.nom_courant].j !== jour && pcFermees(e).length);
  if (!l.length) return null;
  l.sort((x, y) => P[x.nom_courant].o.length - P[y.nom_courant].o.length);   // la page la moins avancée
  const e = l[0], nom = e.nom_courant, p = P[nom], fermees = pcFermees(e);
  const c = pcCaseEcrite(s, e), rc = c ? chapitreDeCase(c) : "";
  const rub = fermees.includes(rc) ? rc : fermees[0];
  const v = pcVedette(e, rub, rub === rc ? c : "");
  p.o.push(rub); p.j = jour;
  p.h = Array.isArray(p.h) ? p.h : [];
  p.h.push([jour, rub, v ? v.champ : "", S.genre]);
  suivi.nouveaux = Array.isArray(suivi.nouveaux) ? suivi.nouveaux : [];   // la marque « Nouveau » du Carnet (06)
  if (!suivi.nouveaux.includes(nom)) suivi.nouveaux.push(nom);
  sauvegarder();
  return { e, rub, phrase: v ? v.phrase : "", seul: pcAnimauxDe(S, s).length === 1 };
}
function pcEncart(g) {
  const ou = g.seul ? "sa page" : `la page ${typeof deNom === "function" ? deNom(g.e) : "de " + leNom(g.e)}`;
  return `<div class="pc-gagne"><b><span aria-hidden="true">✎</span> Nouveau sur ${echapper(ou)} · ${echapper(nomChapitrePage(g.rub))}</b>${g.phrase ? `<span>${echapper(g.phrase)}</span>` : ""}</div>`;
}
function pcPoserEncart(S, s) {
  const zone = document.getElementById("vue-sortie");
  if (!zone || zone.querySelector(".pc-gagne")) return;
  const fb = zone.querySelector(".so-fb") || zone.querySelector(".so-corps");
  if (!fb) return;
  zone.querySelectorAll(".sv-ecrit").forEach(x => x.remove());   // jamais « Écrit sur sa page » et l'encart
  const prog = zone.querySelector(".rdv-fb .rdv-prog");
  if (prog && !s.c2Devenu) prog.remove();                         // sauf l'animal qui devient connu à l'instant
  fb.insertAdjacentHTML("beforeend", pcEncart(s.pcGain));
}

// ---- La page de l'animal ----
function pcLigne(e, q) {
  return `<div class="pe-ligne"><span class="lib">${q.libelle}</span><span class="val">${pictoPage(e, q)}<span class="val-txt">${valeurPage(e, q)}</span></span>${pointsDonnee(e, q.champ)}</div>`;
}
function pcBlocChapitres(e, chapitres) {
  const noms = new Map(chapitres.map(x => [x.cle, x.nom]));
  const rubs = PC_RUBRIQUES.filter(r => noms.has(r));
  if (!rubs.length) return "";
  const rec = estReconnue(e), p = rec ? pcPage(e) : null, la = pe(e).la;
  const html = rubs.map(r => {
    // « Ses liens » se trouvent dans la finale d'un lieu (R408) : la ligne ne vient qu'avec un lien trouvé, comme avant
    const qs = pcCases(e, r).filter(ch => ch !== "liens" || (rec && caseTrouvee(e, ch))).map(ch => questionPage(e, ch)).filter(Boolean);
    if (p && p.o.includes(r)) {
      const v = pcVedetteOuverte(e, r, p), autres = qs.filter(q => !(v && v.cache && q.champ === v.champ));
      return `<div class="pc-rub" data-rubrique="${r}"><h3 class="pc-titre">${noms.get(r)}</h3>${v ? `<p class="pc-vedette">${echapper(v.phrase)}</p>` : ""}`
        + `${autres.length ? `<div class="pe-page" data-chapitre="${r}">${autres.map(q => pcLigne(e, q)).join("")}</div>` : ""}</div>`;
    }
    const lues = rec ? qs.filter(q => pcLisible(e, q.champ, p)) : [];
    const quand = rec ? `en ${la} retrouvant` : `en ${la} rencontrant`;
    return `<div class="pc-rub pc-fermee" data-rubrique="${r}"><h3 class="pc-titre">${noms.get(r)}</h3>`
      + `${lues.length ? `<div class="pe-page" data-chapitre="${r}">${lues.map(q => pcLigne(e, q)).join("")}</div>` : ""}`
      + `<p class="pc-attente">${lues.length ? "La suite, vous la saurez" : "Vous le saurez"} ${quand}.</p></div>`;
  }).join("");
  return `<section class="pe-partie pe-p-savoir pc-savoir"><h2 class="pe-h">Ce que vous savez</h2>${html}${typeof blocAnecdotes === "function" ? blocAnecdotes(e) : ""}</section>`;
}
// « Votre histoire » : « ✎ » + la phrase apprise ce jour-là, sous la note du jour ; sans note ce jour-là (« Vos animaux du
//   jour » n'en écrit pas), une ligne de plus
let pcDansHistoire = false;
function pcNotesHistoire(e, notes) {
  const p = e && estReconnue(e) ? pcPage(e) : null;
  for (const h of ((p && p.h) || [])) {
    const [jour, rub, champ, genre] = h, v = pcVedette(e, rub, champ);
    const appris = `${PC_MARQUE}✎ ${v ? v.phrase : nomChapitrePage(rub)}`;
    const duJour = notes.filter(n => n.date === jour && !String(n.detail || "").includes(PC_MARQUE));
    const n = genre === "rdv" ? null : duJour[duJour.length - 1];
    if (n) n.detail = (n.detail || "") + appris;
    else notes.push({ date: jour, lieuTexte: PC_PARTIES[genre] || PC_PARTIES.rdv, territoire: "", quoi: typeof retrouveMot === "function" ? retrouveMot(e) : "retrouvée", detail: appris });
  }
  return notes;
}
function pcHtmlHistoire(html) {
  const m = PC_MARQUE;
  return html.replace(new RegExp(`<small>${m}(✎[^<]*)</small>`, "g"), `<small class="pc-appris">$1</small>`)
    .replace(new RegExp(`${m}(✎[^<]*)</small>`, "g"), `</small><small class="pc-appris">$1</small>`);
}

// ---- « Vos animaux du jour » : un animal connu dont la page n'est pas complète revient ----
function pcRevenant(e, jour) {
  if (!e || typeof c2Connu !== "function" || !c2Connu(e) || pcComplete(e)) return false;
  const p = pcPage(e);
  if (!p) return false;
  const k = typeof c2Suivi === "function" ? c2Suivi().k[e.nom_courant] || "" : "";
  const dernier = [p.r || "", k].sort().pop();
  return !dernier || rdvPlus(dernier, PC_RETOUR_JOURS) <= jour;
}
// Sa question : les trois formes tour à tour (« Ce qu'il fait », « À l'œil », « De mémoire »)
function pcComposerRdv(S, e) {
  const p = pcPage(e) || {}, sorte = ["fait", "oeil", "memoire"][(p.n || 0) % 3];
  let q = sorte === "fait" ? (typeof rdvQuestionTheme === "function" && S.seance.theme && rdvQuestionTheme(S, e)) || rdvQuestionFait(S, e)
    : sorte === "oeil" ? rdvQuestionOeil(S, e) : rdvQuestionMemoire(S, e);
  if (!q) q = rdvQuestionOeil(S, e, sorte === "fait");
  q.niveau = niveauRdv(e);
  q.pcRevient = true;
  return q;
}

(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return CARNET_COMPLETE ? f.call(this, a, ...x) : a.apply(this, x); }; };
  // la réponse est notée au dessin qui la suit (comme « connu », 65) ; l'encart se pose après le dessin
  env("dessinerSortie", function (a, ...x) {
    const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
    try { pcRecenser(); } catch (err) { /* rien */ }
    if (S && s && !S.fin && !s.pcFait && pcRepondu(S, s)) {
      s.pcFait = true;
      if (pcCompte(S, s)) { try { s.pcGain = pcOuvrir(S, s); } catch (err) { s.pcGain = null; } }
    }
    const r = a.apply(this, x);
    if (S && s && s.pcGain && !S.fin && S.etape === s) { try { pcPoserEncart(S, s); } catch (err) { /* rien */ } }
    return r;
  });
  // la page
  env("blocChapitres", (a, e, chapitres) => pcBlocChapitres(e, chapitres));
  env("histoireEspece", (a, e) => { const l = a(e); return pcDansHistoire && e && typeof e === "object" ? pcNotesHistoire(e, l) : l; });
  env("blocHistoire", (a, e) => { pcDansHistoire = true; let h; try { h = a(e); } finally { pcDansHistoire = false; } return pcHtmlHistoire(h); });
  env("etiquettesFiche", (a, e, ...x) => {
    const h = a(e, ...x);
    return pcComplete(e) ? h.replace("</span>", `</span><span class="pc-complete"><span aria-hidden="true">●</span> Page complète</span>`) : h;
  });
  // « Vos animaux du jour »
  env("rdvDuJour", (a, jour = rdvJour()) => {
    const l = a(jour);
    if (l.length >= RDV_PAR_JOUR) return l;
    const plus = rdvAnimaux().filter(e => !l.includes(e) && pcRevenant(e, jour))
      .sort((x, y) => ((pcPage(x).r || "") < (pcPage(y).r || "") ? -1 : (pcPage(x).r || "") > (pcPage(y).r || "") ? 1 : 0) || (rdvHasard(x.nom_courant) - rdvHasard(y.nom_courant)));
    return [...l, ...plus].slice(0, RDV_PAR_JOUR);
  });
  env("prochaineRdv", (a, S) => {
    const s = S.seance;
    while (s.i < s.noms.length) {
      const e = especeParNom(s.noms[s.i]);
      if (e && jouableEnJeu(e)) {
        if (c2Connu(e)) { if (!pcComplete(e)) return pcComposerRdv(S, e); }
        else if (niveauRdv(e) < RDV_CONNU) return composerRdv(S, e);
      }
      s.i++;
    }
    return null;
  });
  // un animal connu qui revient : sa réponse ne change ni son niveau ni « connu »
  env("noterRdv", (a, S, s, juste) => {
    if (!s.pcRevient) return a(S, s, juste);
    const r = rdvSuivi(), nom = s.e.nom_courant, ligne = r.a[nom] ? r.a[nom].slice() : null, niv = niveauRdv(s.e), p = pcPage(s.e);
    if (p) { p.r = pcJour(); p.n = (p.n || 0) + 1; }
    const res = a(S, s, juste);
    if (ligne) r.a[nom] = ligne; else delete r.a[nom];
    s.avant = s.apres = niv;
    const d = S.seance && S.seance.res && S.seance.res[S.seance.res.length - 1];
    if (d && d[0] === nom) { d[2] = niv; d[3] = niv; }
    sauvegarder();
    return res;
  });
  env("ligneProgressionRdv", (a, s) => {
    if (!s.pcRevient) return a(s);
    return s.juste ? `${echapper(LeNom(s.e))} vous est toujours ${connuMot(s.e)}.` : `Une erreur n'y change rien : ${echapper(leNom(s.e))} vous reste ${connuMot(s.e)}.`;
  });
})();
document.addEventListener("DOMContentLoaded", () => { try { if (CARNET_COMPLETE) pcSuivi(); } catch (err) { /* rien */ } });
