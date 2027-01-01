// ==================================================================
// 39. LES NOTES DE TERRAIN (étape R344, 28/11/2026 ; plan_nouveau_jeu.md, étape 2 « Les fondations du carnet »)
//   À chaque partie sur le terrain, le jeu note ce qui s'est passé pour chaque espèce : le jour, le lieu, la sorte de partie,
//   les façons de la reconnaître (photo, cri, repère…), si son cri a été entendu, et si on la retrouvait ailleurs.
//   Ces notes nourrissent « Votre histoire », en haut de la page de l'espèce (affichage : R345). Rien ne change à l'écran ici.
//
//   Les parties qui écrivent (et la lettre de leur « sorte ») :
//     R  une Rencontre d'expédition (ou en trois temps depuis la page, avec son expédition comme cadre)       → 03, 07
//     T  le test « Me tester » d'une expédition, joué jusqu'au bout                                             → 27
//     V  des retrouvailles : révision de début d'expédition, Révision du lieu, rattrapage                       → 03, 35
//     S  une halte du site remarquable (ou la sortie du jour)                                                    → 03
//     F  la finale d'un lieu : un lien trouvé entre deux espèces                                                 → 17
//   Les jeux du carnet (Coup d'œil, arcade, défis…) n'écrivent pas : ce ne sont pas des parties sur le terrain.
//
//   LA FORME, simple et compacte (sauvegarde « myriade-carnet », champ notesTerrain) :
//     notesTerrain = { "Chamois": [ note, note… ], … }  ·  note = [jour, lieu, sorte, façons, drapeaux]
//       jour     : AAAAMMJJ (un nombre : 20261128)
//       lieu     : l'identifiant de l'expédition (« Alpes|1 »), ou « L:<territoire>|<lieu> » pour une finale ou un site
//       sorte    : R, T, V, S ou F (ci-dessus)
//       façons   : une lettre par façon de la reconnaître (FACONS_NOTE), sans doublon, dans l'ordre où elles sont venues
//       drapeaux : 1 = son cri entendu · 2 = reconnue (au moins une bonne réponse pour la reconnaître) ·
//                  4 = première rencontre (nouvelle pour le joueur) · 8 = déjà rencontrée ailleurs (un autre lieu)
//     Une seule note par jour, par lieu et par sorte de partie : une partie refaite le même jour au même endroit complète
//     la note du jour au lieu d'en ajouter une.
//   LE PLAFOND : NOTES_MAX_ESPECE notes par espèce (12) — on garde toujours la toute première (la première rencontre) et
//     les 11 plus récentes. Une note pèse environ 30 octets : au pire 723 espèces × 12 notes ≈ 260 Ko, bien en dessous de
//     ce que l'appareil accepte (≈ 5 Mo) ; en pratique, beaucoup moins.
// ==================================================================
const NOTES_MAX_ESPECE = 12;
const SORTES_NOTE = { R: "rencontre", T: "test", V: "retrouvailles", S: "site", F: "finale", A: "sortie", E: "enquête" };   // R404 : E = une enquête du Carnet (46) ;   // R391 : A = la sortie d'apprentissage (45)
// Les façons de la reconnaître : la lettre → le nom (pour R345) et la fin de phrase (« Reconnue à sa photo »)
const FACONS_NOTE = {
  p: { nom: "photo", texte: "à sa photo" },
  j: { nom: "jumelles", texte: "aux jumelles" },
  s: { nom: "sosie", texte: "face à son sosie" },
  c: { nom: "cri", texte: "à son cri" },
  i: { nom: "indices", texte: "par les indices" },
  e: { nom: "empreinte", texte: "à son empreinte" },
  f: { nom: "autre forme", texte: "sous une autre forme" },
  n: { nom: "nom", texte: "parmi quatre photos" },
  r: { nom: "repère", texte: "à un repère" },
  q: { nom: "qui est qui", texte: "dans « Qui est qui ? »" },
  d: { nom: "ce qui les sépare", texte: "à ce qui la sépare de son sosie" },
  h: { nom: "silhouette", texte: "à sa silhouette" },
  t: { nom: "trois photos", texte: "parmi trois photos" },              // R391 (45) : « Où est… ? » de la sortie
  x: { nom: "indice de présence", texte: "à un indice de présence" }    // R391 (45) : la trace de la sortie
};
const NOTE_CRI = 1, NOTE_RECONNUE = 2, NOTE_PREMIERE = 4, NOTE_AILLEURS = 8;
// Étape R391 (45, 6A) : la sortie d'apprentissage dit comment l'espèce a été reconnue : du premier coup (16), ou après une erreur
//   (32) ; dans ce cas la note porte un 6e élément, l'espèce avec laquelle elle a été confondue (« Milan royal »).
const NOTE_PREMIER_COUP = 16, NOTE_APRES_ERREUR = 32;

// (notesTerrain est déclaré dans 02, avec la progression ; charger() la relit avec relireNotesTerrain, plus bas :
//  ce fichier est chargé avant 13_demarrage.js)

function jourNote(d) { const x = d || new Date(); return x.getFullYear() * 10000 + (x.getMonth() + 1) * 100 + x.getDate(); }
function cleLieuNote(t, nom) { return "L:" + t + "|" + nom; }
// Le lieu réel d'une note : { territoire, lieu, expedition } (lieu = le nom du lieu, celui du chemin)
function lieuDeNote(cle) {
  const s = String(cle || "");
  if (s.startsWith("L:")) { const k = s.indexOf("|"); return { territoire: s.slice(2, k), lieu: s.slice(k + 1), expedition: null }; }
  if (s.startsWith("Q:")) { const k = s.indexOf("|"); return { territoire: s.slice(k + 1), lieu: "", expedition: null, enquete: s.slice(2, k) }; }   // R404 : « Q:hiver|Massif central »
  if (s.startsWith("J:")) return { territoire: s.slice(2), lieu: "Espèce à l'honneur", expedition: null };   // R377
  if (s.startsWith("H:")) return { territoire: s.slice(2), lieu: "", expedition: null };                 // R377 : hors expédition
  const x = typeof expeditionParId === "function" ? expeditionParId(s) : null;
  return x ? { territoire: x.territoire, lieu: x.chapitre || "", expedition: x } : { territoire: s.split("|")[0], lieu: "", expedition: null };
}
function memeEndroit(a, b) { const x = lieuDeNote(a), y = lieuDeNote(b); return x.territoire === y.territoire && x.lieu === y.lieu; }

// ---- Écrire une note (le cœur du fichier) ----
//   e : l'espèce ; lieu, sorte : voir plus haut ; quoi = { facon, juste, cri, nouvelle }
//     facon    : une lettre de FACONS_NOTE (ou rien : la partie l'a seulement croisée, ou lui a posé une question sur sa vie)
//     juste    : true = bonne réponse pour la reconnaître (avec une façon) ; le drapeau « reconnue » ne retombe jamais
//     cri      : son cri a été entendu
//     nouvelle : true/false = première rencontre ou non, quand la partie le sait (sinon : pas encore reconnue au moment de la note)
function noterTerrain(e, lieu, sorte, quoi = {}) {
  if (!e || !e.nom_courant || !lieu || !SORTES_NOTE[sorte]) return null;
  try {
    const nom = e.nom_courant, liste = notesTerrain[nom] = notesTerrain[nom] || [], jour = jourNote();
    let n = liste.find(z => z[0] === jour && z[1] === lieu && z[2] === sorte);
    if (!n) {
      const nouvelle = typeof quoi.nouvelle === "boolean" ? quoi.nouvelle : !(typeof estReconnue === "function" && estReconnue(e));
      let d = 0;
      if (!liste.length && nouvelle) d |= NOTE_PREMIERE;
      if (liste.some(z => z[2] !== "E" && !memeEndroit(z[1], lieu))) d |= NOTE_AILLEURS;   // (R404 : une enquête n'est pas un lieu)
      n = [jour, lieu, sorte, "", d];
      liste.push(n);
      // le plafond : la première note et les plus récentes
      if (liste.length > NOTES_MAX_ESPECE) liste.splice(1, liste.length - NOTES_MAX_ESPECE);
    }
    const f = quoi.facon && FACONS_NOTE[quoi.facon] ? quoi.facon : "";
    // Étape R357 (essai complet) : seules les façons réussies s'écrivent (la note dit « Reconnu à sa photo » : avant, une photo
    //   ratée s'y ajoutait aussi, « Reconnu par les indices et à sa photo » alors que la photo avait échappé au joueur)
    if (f && quoi.juste && !n[3].includes(f)) n[3] += f;
    if (f && quoi.juste) n[4] |= NOTE_RECONNUE;
    if (quoi.cri || f === "c") n[4] |= NOTE_CRI;
    return n;
  } catch (err) { return null; }   // une note ne doit jamais gêner la partie
}

// R377 (note 10a du 04/12 : « 4 déc. · Pic Saint-Loup » pour une espèce du jour rencontrée depuis l'Accueil) : le cadre d'une
//   Rencontre hors expédition est une expédition où vit l'espèce, parfois jamais ouverte ; ce n'est pas un lieu où l'on est allé.
//   La note dit « Espèce du jour » (clé « J:territoire »), sinon le lieu du cadre s'il est ouvert, sinon le territoire seul (« H: »).
function lieuNoteSession(s) {
  if (!s) return "";
  if (s.expedition) return s.expedition.id;
  const t = typeof territoireActif === "function" ? territoireActif() || "" : "";
  if (s.duJour || (typeof rencontreDuJour !== "undefined" && rencontreDuJour && s.focus && rencontreDuJour === s.focus.nom_courant)) return "J:" + t;
  const x = s.cadre && typeof expeditionParId === "function" ? expeditionParId(s.cadre) : null;
  if (x && typeof expeditionsOuvertes === "function" && expeditionsOuvertes(x.territoire).has(x.id)) return s.cadre;
  return s.cadre ? "H:" + (x ? x.territoire : t) : "";
}
// ---- Le contexte de la partie en cours (Rencontre, révision, site) : où, et quelle sorte ----
function contexteNoteTerrain() {
  if (typeof session !== "undefined" && session && session.focus && (session.expedition || session.cadre)) {
    const x = session.expedition;
    return { lieu: lieuNoteSession(session), sorte: x && (x.revue || x.rattrapage) ? "V" : "R" };
  }
  if (typeof defi !== "undefined" && defi) {
    if (defi.site && defi.site.t) { const r = typeof siteRemarquable === "function" ? siteRemarquable(defi.site.t) : null; return r ? { lieu: cleLieuNote(defi.site.t, r.nom), sorte: "S" } : null; }
    if (defi.expedition && defi.expedition.id) return { lieu: defi.expedition.id, sorte: defi.expedition.revue || defi.expedition.rattrapage ? "V" : "R" };
  }
  return null;
}
// La façon de reconnaître que dit une question du jeu (sa case, l'entrée de la Rencontre, la question du site)
const FACON_ENTREE = { classique: "p", jumelles: "j", sosie: "s", cri: "c", indices: "i" };
function faconDeQuestion(c) {
  if (!c) return "";
  if (typeof SITE_Q !== "undefined" && c.champ === SITE_Q) return c.site && c.site.type === "angle" && c.site.angle === "silhouette" ? "h" : "";
  if (typeof FORME_Q !== "undefined" && c.champ === FORME_Q) return "f";
  if (c.champ === IDENTIFICATION) {
    // l'entrée de la Rencontre (aux jumelles, après son cri…) compte pour la première question sur sa photo ; ensuite, « photo »
    const s = typeof session !== "undefined" && session && session.focus === c.espece ? session : null;
    if (s && s.entree && !s.entreeNotee) { s.entreeNotee = true; return FACON_ENTREE[s.entree] || "p"; }
    return "p";
  }
  if (c.champ === "cri_son") return "c";
  if (c.champ === "empreinte_nom") return "e";
  return "";
}
// Appelé au tout début de repondre (03), avant que la réponse ne compte : chaque question d'une partie sur le terrain
function noterReponseTerrain(estJuste) {
  const ctx = contexteNoteTerrain(), c = typeof enCours !== "undefined" ? enCours : null;
  if (!ctx || !c || !c.espece) return;
  // le site : seules ses questions de reconnaissance (la silhouette) parlent de l'espèce ; « le site », un lien ou des chiffres, non
  if (typeof SITE_Q !== "undefined" && c.champ === SITE_Q && !(c.site && c.site.type === "angle")) return;
  const s = typeof session !== "undefined" ? session : null;
  noterTerrain(c.espece, ctx.lieu, ctx.sorte, { facon: faconDeQuestion(c), juste: !!estJuste,
    nouvelle: s && s.focus === c.espece ? !s.dejaAuCarnet : undefined });
}
// Les entrées de Rencontre qui ont leur propre réponse (20 : « Par les indices », « Elle ou son sosie »)
function noterEntreeTerrain(e, juste) {
  const ctx = contexteNoteTerrain(), s = typeof session !== "undefined" ? session : null;
  if (!ctx || !s || s.focus !== e) return;
  s.entreeNotee = true;
  noterTerrain(e, ctx.lieu, ctx.sorte, { facon: FACON_ENTREE[s.entree] || "p", juste: !!juste, nouvelle: !s.dejaAuCarnet });
}
// Le joueur écoute un cri (bouton « Écouter », 03) pendant une partie sur le terrain
function noterCriEntenduTerrain() {
  const ctx = contexteNoteTerrain();
  if (!ctx) return;
  const e = typeof enCours !== "undefined" && enCours && enCours.champ === "cri_son" ? enCours.espece : (session && session.focus) || null;
  if (e) noterTerrain(e, ctx.lieu, ctx.sorte, { cri: true, nouvelle: session && session.focus === e ? !session.dejaAuCarnet : undefined });
}
// La fin d'une Rencontre (terminerSession, 07) : la note de l'espèce est sûre d'exister, même si la Rencontre n'a rien demandé
//   pour la reconnaître ; une Rencontre dont le temps était son cri l'a fait entendre.
function noterFinRencontre(s) {
  if (!s || !s.focus || !(s.expedition || s.cadre)) return;
  const x = s.expedition;
  noterTerrain(s.focus, lieuNoteSession(s), x && (x.revue || x.rattrapage) ? "V" : "R", { cri: s.temps === "cri" && !(sonDemande && !sonActif), nouvelle: !s.dejaAuCarnet });
}
// La fin d'une sortie d'apprentissage (45) : premier coup, ou après une erreur (et avec qui elle a été confondue)
function noterSortieTerrain(e, lieu, premier, confondue) {
  const n = noterTerrain(e, lieu, "A", {});
  if (!n) return;
  if (premier) n[4] |= NOTE_PREMIER_COUP;
  else if (confondue) { n[4] |= NOTE_APRES_ERREUR; n[5] = confondue; }
}
// La finale d'un lieu (repondreFinale, 17) : un lien trouvé s'écrit chez les deux espèces (ou chez la seule, si b est un élément)
function noterLienFinale(t, nom, k) {
  if (!k) return;
  for (const n of [k.a, k.nature_b === "element" ? null : k.b]) {
    const e = n && typeof especeParNom === "function" ? especeParNom(n) : null;
    if (e) noterTerrain(e, cleLieuNote(t, nom), "F", { nouvelle: false });
  }
}

// ---- Relire : l'histoire d'une espèce (pour « Votre histoire », R345) ----
//   Une liste de notes datées, de la plus ancienne à la plus récente :
//   { date: "2026-11-28", jour: "28 novembre 2026", territoire, lieu, expedition (titre ou ""), sorte ("rencontre"…),
//     facons: ["photo", "cri"], criEntendu, reconnue, premiere, ailleurs, texte }
//   texte : une proposition de phrase, au vouvoiement, sobre (à relire avec Aubin en R345).
const MOIS_NOTE = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function dateDeJour(j) { const a = Math.floor(j / 10000), m = Math.floor(j / 100) % 100, d = j % 100; return { iso: `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, texte: `${d === 1 ? "1er" : d} ${MOIS_NOTE[m - 1] || ""} ${a}` }; }
function histoireEspece(e) {
  const nom = e && (e.nom_courant || e);
  const liste = (nom && notesTerrain[nom]) || [];
  const fem = !(e && typeof estNomMasculin === "function" && estNomMasculin(e));
  const acc = mot => fem ? mot + "e" : mot;   // « reconnue » / « reconnu »
  return liste.slice().sort((a, b) => a[0] - b[0]).map(n => {
    const [j, cle, so, fa, dr] = n, d = dateDeJour(j), l = lieuDeNote(cle);
    const facons = [...String(fa || "")].filter(c => FACONS_NOTE[c]);
    const lieuTexte = so === "E" ? titreEnqueteNote(l.enquete) : l.lieu || (l.expedition ? l.expedition.titre : "") || l.territoire;
    const note = { date: d.iso, jour: d.texte, territoire: l.territoire, lieu: l.lieu, expedition: l.expedition ? l.expedition.titre : "",
      sorte: SORTES_NOTE[so] || so, facons: facons.map(c => FACONS_NOTE[c].nom),
      criEntendu: !!(dr & NOTE_CRI), reconnue: !!(dr & NOTE_RECONNUE), premiere: !!(dr & NOTE_PREMIERE), ailleurs: !!(dr & NOTE_AILLEURS) };
    // Étape R345 (choix « Page · série 1 : 1A », 28/11) : une note de carnet de terrain, courte et datée —
    //   « Lac d'Annecy · première rencontre » (lieu, sorte), puis « Reconnu à sa photo · cri entendu » (le détail).
    note.lieuTexte = lieuTexte;
    note.quoi = so === "E" ? (n[5] || "enquête")   // R404 : « Enquête de l'hiver · part pour l'Afrique »
      : so === "A" ? (note.premiere ? "première rencontre" : rencontreOuverte() ? "rencontre" : "sortie")   // R391 (45)
      : so === "R" ? (note.premiere ? "première rencontre" : "rencontre")
      : so === "T" ? "ancien test" : so === "V" ? "retrouvailles" : so === "S" ? "site remarquable" : "finale du lieu";
    const morceaux = [];
    if (so === "E") { if (dr & NOTE_PREMIER_COUP) morceaux.push("du premier coup"); else if (dr & NOTE_APRES_ERREUR) morceaux.push(`${acc("retrouvé")} après une erreur`); }
    else if (so === "F" && !facons.length) morceaux.push("Un de ses liens trouvé");
    else if (so === "A" && (dr & NOTE_PREMIER_COUP)) morceaux.push(`${acc("Reconnu")} du premier coup${facons.length ? " " + FACONS_NOTE[facons[0]].texte : ""}`);   // R391 (6A)
    else if (so === "A" && (dr & NOTE_APRES_ERREUR)) {
      const c = n[5] && typeof especeParNom === "function" ? especeParNom(n[5]) : null;
      morceaux.push(`${acc("Reconnu")} après une erreur${facons.length ? " " + FACONS_NOTE[facons[facons.length - 1]].texte : ""}`);
      if (c) morceaux.push(`${acc("confondu")} avec ${typeof leNom === "function" ? leNom(c) : c.nom_courant}`);
    }
    else if (note.reconnue && facons.length) morceaux.push(`${acc("Reconnu")} ${listeDeNoms(facons.map(c => FACONS_NOTE[c].texte))}`);
    else if (so === "R" && !note.reconnue && String(cle).startsWith("L:")) morceaux.push(`${acc("Trouvé")} en suivant sa piste`);   // R533 : l'espèce rare du lieu (32)
    else if (so === "R" && !note.reconnue) morceaux.push(`${acc("Présenté")} par le jeu`);
    if (note.criEntendu && !facons.includes("c")) morceaux.push("cri entendu");
    if (note.ailleurs && so === "R") morceaux.push(`déjà ${acc("rencontré")} ailleurs`);
    note.detail = majuscule(morceaux.join(" · "));
    note.texte = `${lieuTexte} · ${note.quoi}.${note.detail ? " " + note.detail + "." : ""}`;
    return note;
  });
}
// R404 : la note d'une enquête du Carnet (46), une par espèce, par enquête et par jour :
//   [jour, « Q:thème|territoire », « E », « », premier coup / après une erreur, ce qu'il faut retenir]
function titreEnqueteNote(theme) {
  const th = typeof themeEnquete === "function" ? themeEnquete(theme) : null;
  return th && th.enquete ? majuscule(th.enquete.replace(/^L'/, "")) : "Enquête";
}
function noterEnqueteHistoire(e, theme, t, retenir, premierCoup, apresErreur) {
  try {
    const nom = e.nom_courant, liste = notesTerrain[nom] = notesTerrain[nom] || [], jour = jourNote(), cle = "Q:" + theme + "|" + t;
    let n = liste.find(z => z[0] === jour && z[1] === cle && z[2] === "E");
    if (!n) { n = [jour, cle, "E", "", 0, ""]; liste.push(n); if (liste.length > NOTES_MAX_ESPECE) liste.splice(1, liste.length - NOTES_MAX_ESPECE); }
    n[4] = premierCoup ? NOTE_PREMIER_COUP : apresErreur ? NOTE_APRES_ERREUR : 0;
    n[5] = String(retenir || "");
    return n;
  } catch (err) { return null; }   // une note ne doit jamais gêner la partie
}
// Combien de notes en tout (pour le test et, plus tard, le carnet)
function nbNotesTerrain() { return Object.values(notesTerrain).reduce((s, l) => s + l.length, 0); }
// Relire la sauvegarde (charger, 02) : seulement des notes bien formées, d'espèces qui existent, plafond compris
function relireNotesTerrain(brut) {
  const r = {};
  if (!brut || typeof brut !== "object") return r;
  for (const [nom0, l] of Object.entries(brut)) {
    const nom = (typeof NOMS_CHANGES !== "undefined" && NOMS_CHANGES[nom0]) || nom0;
    if (!Array.isArray(l) || !ESPECES.some(e => e.nom_courant === nom)) continue;
    const ok = l.filter(n => Array.isArray(n) && (n.length === 5 || (n.length === 6 && typeof n[5] === "string")) && Number.isInteger(n[0]) && typeof n[1] === "string" && SORTES_NOTE[n[2]] && typeof n[3] === "string" && Number.isInteger(n[4]));
    if (ok.length > NOTES_MAX_ESPECE) ok.splice(1, ok.length - NOTES_MAX_ESPECE);
    if (ok.length) r[nom] = (r[nom] || []).concat(ok);
  }
  return r;
}
