// ==================================================================
// 88. L'ESPÈCE RARE, L'ATTENDRE PUIS ÉCRIRE SON NOM (étapes R545 à R547, 26/12/2026 ; choix d'Aubin du 26/12 ; fiche prompt_espece_rare_code.md)
//   Critères : « On sent que cet animal est plus difficile à trouver que les autres, et le trouver est le plus beau moment du lieu.
//   On repart en sachant ce qui le menace et ce qui l'aide. » · « Un nom nous vient à l'esprit, on l'écrit, et elle apparaît : c'est
//   notre découverte. Et on ne reste jamais bloqué. »
//   • Où : seulement les lieux de la rencontre (rctActif, 85), quand le contenu existe. Ailleurs, la piste (51) ne change pas.
//   • R555 (choix d'Aubin du 26/12, « 9C · 10A ») : plus de questions pendant l'attente. Cinq indices, un par écran, sur un paysage :
//     l'accroche, trois notes, puis un détail en photo. À chacun, « J'ai une idée » (on écrit le nom) ou « Un autre indice », jamais compté.
//     Critère : « Chaque indice nous rapproche d'un nom, et on n'a jamais à répondre au hasard. »
//   • Un nom faux avant le dernier indice ouvre l'indice suivant ; au dernier, ou « Je ne sais pas », quatre photos à comparer au détail,
//     jamais avec un nom déjà écrit · l'apparition (elle est notée trouvée ici) · pourquoi elle est rare, et ce qui l'aide.
//   • Avant la réponse, aucun écran ne dit son nom ni sa famille, même dans les textes cachés. Dans ce fichier non plus : Aubin joue.
//   • Le contenu : Données\rencontres.xlsx, onglet « rares » → rencontres.js (RENCONTRE_RARES). L'onglet « attente » (les questions d'avant R555) reste au classeur.
//   Sauvegarde : suivi.tresors, comme la piste (32). Quitter pendant les indices : on reprend au début ; après l'apparition, rien ne se perd.
//   • R562 (choix d'Aubin du 26/12, « 3 · sur le modèle d'un jeu d'indices » ; modèle : Claude\Reference\retouches_moments\indices) : chaque indice est
//     une carte, avec un petit titre (colonnes titre_1 à titre_5) et sa phrase ; cinq traits disent où l'on en est ; les pastilles des indices lus
//     les font relire ; « Je sais ! » et « Indice suivant » côte à côte. « Je sais ! » ouvre le champ sur le même écran (l'écran « Votre idée »
//     n'existe plus). Le cinquième indice est la photo du détail, dans la carte. La suite (quatre photos, pourquoi, ce qui l'aide) est en sombre aussi.
//     Rien d'autre n'est repris du modèle : ni vies, ni points. Les règles de R555 restent.
//   • R566 (26/12/2026 au soir, choix d'Aubin « 1A ») : chaque écran est une fiche (90). L'indice est l'information (son petit titre, sa phrase) ;
//     la question, « Qui suis-je ? » ; les pastilles et les deux boutons restent, dans la fiche. Les cinq traits sont l'avancée, en haut. La
//     photo du détail prend la place de la photo. « Pourquoi est-elle si rare ? » : la même fiche, puis « La réponse ».
//   RARE_NOMMEE = false : la piste actuelle revient.
// ==================================================================
let RARE_NOMMEE = true;
function rnContenu(T) {
  if (!RARE_NOMMEE || !T || typeof rctActif !== "function" || !rctActif(T.territoire, T.lieu) || typeof RENCONTRE_RARES === "undefined") return null;
  const e = especeDuTresor(T), R = e && RENCONTRE_RARES[e.nom_courant]; return R || null;
}
let rn = null;          // { T, e, R, t, nom, i (le dernier indice donné), vu (celui qu'on lit), faux (le nom qu'on vient d'essayer), ecrit (le champ est ouvert), ecrits (les noms faux), avant, trouve, passe (un fondu se prépare) }

function rnVue(v) { return `<div class="rn-vue"><img src="${srcEcran(v.img)}" alt="" style="object-position:${v.x}% ${v.y}%;transform:scale(${v.k});transform-origin:${v.x}% ${v.y}%"></div>`; }
function rnDetail(R, cl) { return `<div class="rct-cadre rn-detail${cl ? " " + cl : ""}"><img src="${R.detail.img}" alt="${echapper(R.detail.alt)}" style="${rctCadre(R.detail.cadre)}"></div>`; }

function lancerRare(T) {
  const R = rnContenu(T), e = especeDuTresor(T); if (!R) return;
  if (typeof choisirChapitre === "function") choisirChapitre(T.territoire, T.lieu);
  montrer("rct");
  rn = { T, e, R, t: T.territoire, nom: T.lieu, i: 0, vu: 0, faux: "", ecrit: false, ecrits: [], avant: empreintesTotal() };
  rctCharger([R.detail.gros, rvFlou(chapitreParNom(T.territoire, T.lieu).photo), ...rnDecors().map(v => v.img), R.detail.img, photoEsp(e), ...R.proches.map(p => photoEsp(especeParNom(p.e)))].map(srcEcran));
  rnIndice();
}
// Trois réponses : une erreur s'efface et dit pourquoi, on réessaie ; la bonne passe en vert, le reste s'éteint
function rnChoix(q) { const l = melanger(q.r.map((r, i) => ({ r, x: q.x[i], bon: !i }))); return { l, html: `<div class="rct-choix">${l.map((y, i) => `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(y.r)}</b></button>`).join("")}</div>` }; }
function rnJouer(l, bien) {   // l : { x (la raison), bon } dans l'ordre des boutons
  const B = rctBoutons();
  if (rdOui()) rdReserverRaisons(l.filter(y => !y.bon).map(y => y.x));   // R690 : la raison s'écrit sous les réponses, qui ne bougent pas
  B.forEach((b, i) => b.onclick = ev => {
    if (rctTrop(ev) || b.disabled) return;
    b.disabled = true;
    if (!l[i].bon) { b.classList.add("parti"); if (rdOui()) rdRaison(l[i].x); else rctPetit(b, l[i].x); rctSon("mauvaise"); return; }   // R564 : une erreur s'entend, comme ailleurs
    b.classList.add("ok"); B.forEach(y => { if (!y.disabled) { y.disabled = true; y.classList.add("eteint"); } });
    rctSon("bonne"); bien(b);
  });
}

// 1. Les indices (R562), dans l'habit de la rencontre vivante (90) : une carte par indice, sur un paysage
const RN_INDICES = 5;   // l'accroche, trois notes, le détail en photo
function rnDecors() { const { R, t, nom } = rn, lieu = { img: chapitreParNom(t, nom).photo, x: 50, y: 60, k: 1 }; return [lieu, R.vues[0], R.annonce, R.vues[1], lieu]; }
const rnFond = n => { const v = rnDecors()[n], R = rn.R; return n === RN_INDICES - 1 ? { src: R.detail.img, gros: R.detail.gros, genre: "cadre", cadres: [R.detail.cadre], dessous: v.img } : { src: srcEcran(v.img), genre: "decor", vue: v }; };   // au dernier indice, la photo du détail prend la place de la photo
const rnTraits = () => rdOui() ? rvBarre(16 * (rn.i + 1), "Les indices", `Indice ${rn.vu + 1} sur ${RN_INDICES}`) : `<div class="rn-traits" role="img" aria-label="Indice ${rn.vu + 1} sur ${RN_INDICES}, ${rn.i + 1} lu${rn.i ? "s" : ""}">${[...Array(RN_INDICES)].map((_, n) => `<i${n <= rn.i ? ' class="lu"' : ""}></i>`).join("")}</div>`;
function rnCarte(petite) {   // l'information : le petit titre de l'indice, sa phrase ; un nom faux se dit ici, en tête
  const { R, vu, faux } = rn, fin = vu === RN_INDICES - 1, phrase = fin ? fiCouper(R.detail.q)[0] || R.detail.q : R.notes[vu];
  return `<div class="fi-info rn-carte${fin ? " rn-photo" : ""}${petite ? " petite" : ""}">${faux ? `<p class="rn-non fi-avant" role="status">Non, je ne suis pas « ${echapper(faux)} ».</p>` : ""}
    <div class="rn-mots"><p class="fi-k">${echapper(R.titres[vu])}</p><p class="rn-phrase">${echapper(phrase)}</p></div>${fin && petite ? `<span class="rn-rondin rv-jumelles" aria-hidden="true"><img src="${R.detail.gros || R.detail.img}" alt="" style="${rctCadre(R.detail.cadre)}"></span>` : ""}</div>`;   // R577 : pendant qu'on écrit, le détail reste sous les yeux, au-dessus de la case
}
const rnPastilles = () => `<div class="rn-pastilles" role="group" aria-label="Les indices lus">${rn.R.titres.slice(0, rn.i + 1).map((t, n) => `<button type="button" data-n="${n}" aria-pressed="${n === rn.vu}">${echapper(t)}</button>`).join("")}</div>`;   // R651 : sous l'indice ; les deux boutons sont tout en bas
const rnFiche = fin => `<div class="rn-bas">${rnCarte()}<h1 class="rct-qg">Qui suis‑je ?</h1>${rdOui() && rn.i ? rnPastilles() : ""}
       <div class="rn-deux"><button type="button" class="rct-go rn-sais">Je sais !</button><button type="button" class="rn-suite">${fin ? "Je ne sais pas" : "Indice suivant"}</button></div>
       ${rdOui() ? "" : rnPastilles()}</div>`;
function rnIndice() {
  const { R, i, vu } = rn, fin = i === RN_INDICES - 1;
  if (rn.ecrit) { rnEcrire(); return; }
  rvPoser(rnFond(vu), rnTraits(),
    rnFiche(fin), rnQuitter, "l'espèce rare");
  if (rdOui() && !rn.k) { rn.k = 1; rdPrevoir(R.notes.map((_, n) => { const g = [rn.i, rn.vu]; rn.i = RN_INDICES - 1; rn.vu = n; const html = rnFiche(false); [rn.i, rn.vu] = g; return { html }; })); }
  rctEnsemble(rctQ(".rct-corps"));
  rctZone().querySelectorAll(".rn-pastilles button").forEach(b => b.onclick = ev => { if (rctTrop(ev) || rn.passe || +b.dataset.n === rn.vu) return; const n = +b.dataset.n; rnAller(() => { rn.vu = n; rn.faux = ""; }, n); });
  rctQ(".rn-sais").onclick = ev => { if (rctTrop(ev) || rn.passe) return; rn.faux = ""; rn.ecrit = true; rnEcrire(true); };   // sans fondu : le clavier s'ouvre sous le doigt
  rctQ(".rn-suite").onclick = ev => { if (rctTrop(ev) || rn.passe) return; rn.faux = ""; if (fin) qzFondu([], () => rnPhotos(""), () => rn); else rnSuivant(); };
}
function rnAller(changer, n) { qzFondu([srcEcran(rnDecors()[n].img), ...(n === RN_INDICES - 1 ? [rn.R.detail.gros || rn.R.detail.img] : [])], () => { changer(); rnIndice(); }, () => rn); }
function rnSuivant(faux) { const i = rn.i + 1; rnAller(() => { rn.i = rn.vu = i; rn.faux = faux || ""; rn.ecrit = false; }, i); }

// 2. Le nom à écrire. Toucher un nom proposé remplit le champ ; on valide avec « Répondre » ou Entrée.
const rnNet = t => sansAccentMin(String(t || "").replace(/[’‘`]/g, "'")).replace(/-/g, " ").replace(/\s+/g, " ").trim().replace(/^(l'|le |la |les |un |une )/, "").trim();
//   Rend un nom du jeu, une liste (plusieurs possibles) ou rien. Le premier mot suffit s'il ne désigne qu'un animal.
function rnLequel(texte) {
  const p = rnNet(texte), tous = nomsMemoire().map(z => z.n); if (p.length < MEMOIRE_LETTRES) return null;
  const pile = tous.find(n => rnNet(n) === p); if (pile) return pile;
  const debut = tous.filter(n => rnNet(n).startsWith(p + " ")); if (debut.length) return debut.length === 1 ? debut[0] : debut;
  const mot = tous.filter(n => ` ${rnNet(n).replace(/'/g, " ")} `.includes(` ${p.replace(/'/g, " ")} `)); if (mot.length) return mot.length === 1 ? mot[0] : mot;
  const l = rnProposer(texte); return l.length ? l : null;
}
function rnProposer(texte) {   // la saisie de l'énigme du jour (45), sans l'article ni l'apostrophe du téléphone
  const t = String(texte || "").replace(/[’‘`]/g, "'").trim().replace(/^(l'|(le|la|les|un|une)\s+)/i, ""), l = suggestionsMemoire(t);
  if (l.length || rnNet(t).length < MEMOIRE_LETTRES) return l;
  return nomsMemoire().map(z => z.n).filter(n => ` ${rnNet(n)}`.includes(` ${rnNet(t)}`)).slice(0, MEMOIRE_SUGGESTIONS);
}
//   R562 : sur le même écran que l'indice. La carte en petit, le champ, « Répondre », les noms proposés ; les pastilles sont cachées.
function rnEcrire(doigt) {
  const { e, i, vu } = rn, fin = i === RN_INDICES - 1, revenir = () => { rn.ecrit = false; rnIndice(); };
  rvPoser(rnFond(vu), rnTraits(),
    `<div class="rn-bas rn-ecrit">${rnCarte(true)}
       <div class="rn-saisie"><input id="rn-champ" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Son nom" aria-label="Le nom de l'animal"><button type="button" class="rn-repondre" disabled>Répondre</button></div>
       <p class="rn-dit" role="status"></p><div class="rn-sugg"></div><button type="button" class="rct-lien rn-revenir">Revenir aux indices</button></div>`, revenir, "le champ et revenir aux indices :");
  rctQ("#rct-quitter").setAttribute("aria-label", "Revenir aux indices");
  rctEnsemble(rctQ(".rct-corps"));
  const champ = rctQ("#rn-champ"), go = rctQ(".rn-repondre"), dit = rctQ(".rn-dit"), zone = rctQ(".rn-sugg");
  const montrerNoms = l => {
    zone.innerHTML = l.map(n => `<button type="button" data-nom="${echapper(n)}">${echapper(n)}</button>`).join("");
    zone.querySelectorAll("button").forEach(b => { b.onpointerdown = ev => ev.preventDefault();   // le clavier reste ouvert, rien ne bouge sous le doigt
      b.onclick = () => { champ.value = b.dataset.nom; zone.innerHTML = ""; dit.textContent = ""; go.disabled = false; go.focus({ preventScroll: true }); }; });
  };
  const valider = () => {
    if (go.disabled) return;
    const x = rnLequel(champ.value);
    if (!x) { montrerNoms([]); dit.textContent = "Ce nom n'est pas dans le jeu. Écrivez les premières lettres, puis touchez un nom."; return; }
    if (Array.isArray(x)) { montrerNoms(x); dit.textContent = x.length > 1 ? "Il y en a plusieurs. Touchez celui que vous pensez." : "Est‑ce ce nom ? Touchez‑le."; return; }
    if (rn.ecrits.includes(x)) { montrerNoms([]); dit.textContent = "Vous avez déjà essayé ce nom."; return; }   // pas recompté
    champ.blur();
    if (x === e.nom_courant) {   // R574 : la case passe au vert avec la coche, le même temps qu'ailleurs, puis l'apparition
      const partie = rn; champ.readOnly = true; go.disabled = true; zone.innerHTML = ""; dit.textContent = ""; rctQ(".rn-saisie").classList.add("trouve"); rn.passe = true;
      rctSon("bonne"); rvValider(() => rn === partie && champ.isConnected, () => { rn.passe = false; rnApparition(true); }); return;
    }
    rn.ecrits.push(x); rn.ecrit = false;
    if (fin) qzFondu([], () => rnPhotos(x), () => rn); else rnSuivant(x);   // un nom faux ouvre l'indice suivant, et la carte le dit
  };
  champ.oninput = () => { go.disabled = rnNet(champ.value).length < MEMOIRE_LETTRES; dit.textContent = ""; montrerNoms(rnProposer(champ.value).slice(0, RN_NOMS)); };
  champ.onkeydown = ev => { if (ev.key === "Enter") { ev.preventDefault(); valider(); } };
  go.onclick = ev => { if (!rctTrop(ev)) valider(); };
  rctQ(".rn-revenir").onclick = ev => { if (!rctTrop(ev) && !rn.passe) { champ.blur(); revenir(); } };
  if (doigt) champ.focus({ preventScroll: true });
}
const RN_NOMS = 4;   // les noms proposés sous le champ

// R565 : avant son nom, l'espèce rare parle à la première personne (les textes du classeur, « Je suis parmi ces quatre animaux. », « Non, je ne suis
//   pas « … ». », « Saurez-vous dire mon nom ? ») : ni « il » ni « elle », aucun accord qui dise son genre.
// 3. Quatre photos, le détail en haut ; jamais un nom déjà écrit (moins de photos si l'on a déjà écarté plusieurs de ses proches)
const RN_COMBIEN = ["", "", "deux", "trois", "quatre"];
function rnPhotos(ecrit) {
  const { R, e } = rn, proches = R.proches.filter(p => !rn.ecrits.includes(p.e)).slice(0, 3);
  if (!proches.length) { rnApparition(false); return; }   // tous ses proches sont écartés : il ne reste qu'elle
  const l = melanger([{ e, x: "", bon: true }, ...proches.map(p => ({ e: especeParNom(p.e), x: p.x, bon: false }))]);
  rn.ecrit = false;
  rn.vu = RN_INDICES - 1;
  rvPoser(rnFond(RN_INDICES - 1), rnTraits(),
    `<div class="rn-bas rn-compare"><div class="fi-info rn-carte rn-photo seule">${ecrit ? `<p class="rn-non fi-avant" role="status">Non, je ne suis pas « ${echapper(ecrit)} ».</p>` : ""}<p class="fi-k">Comparez avec le détail</p><p>Je suis parmi ces ${RN_COMBIEN[l.length]} animaux.</p></div>
       <h1 class="rct-qg">Qui suis‑je ?</h1>
       <div class="rct-deux rn-quatre">${l.map((y, i) => `<button type="button" data-i="${i}">${rctImg(photoEsp(y.e), "", "rn-ph")}<b>${echapper(y.e.nom_courant)}</b></button>`).join("")}</div></div>`, rnQuitter, "l'espèce rare");
  rctEnsemble(rctQ(".rct-corps"));
  rnJouer(l, b => { const partie = rn; rvValider(() => rn === partie && b.isConnected, () => rnApparition(false)); });   // R574 : la validation commune
}

// 4. L'apparition : la photo part du détail et s'élargit. Elle est notée trouvée ici, avec les mêmes clés que la piste (32).
function rnApparition(seul) {
  const { T, R, e } = rn, z = rctZone(), [g, h, l] = R.detail.cadre, r = R.detail.ratio, f = e.genre_nom === "féminin";
  suivi.tresors = suivi.tresors || {};
  if (!suivi.tresors[cleTresor(T)]) { suivi.tresors[cleTresor(T)] = Date.now(); sauvegarder(); }
  entrerTresorAuCarnet(T, e); rn.trouve = true;
  arreterCri(); rvEteindre();
  z.innerHTML = `<div class="rct-vient rn-vient${rctCalme() ? " tout" : ""}${rdHabit() ? " habit" : ""}"><button type="button" id="rct-quitter" aria-label="Quitter">←</button><div class="rct-grande"><img class="rn-venue" src="${R.detail.img}" alt="${echapper(e.nom_courant)}"></div>
    <div class="rct-nomme"><h1>${echapper(rctNom(e))}</h1>${seul ? `<p class="rn-seul">Vous l'avez nommé${f ? "e" : ""} sans aide.</p>` : ""}<p>${echapper(R.vient)}</p><button type="button" class="rct-go">Continuer</button></div></div>`;
  z.classList.add("noir"); window.scrollTo(0, 0); rctSon("badge");
  const a = rctQ(".rn-vient"), img = rctQ(".rn-venue"), cadre = rctQ(".rct-grande");
  if (!rctCalme() && img.animate) {   // du milieu du détail à la photo calée sur la tête (18), en une seconde
    const cw = cadre.clientWidth, ch = cadre.clientHeight, W = Math.max(cw, ch * r), H = W / r, k = 2.2, c = (typeof CADRAGE !== "undefined" && CADRAGE[R.detail.img.split("/").pop()]) || [50, 50];
    const dx = (cw - W) * c[0] / 100, dy = (ch - H) * c[1] / 100, borne = (v, min) => Math.max(min, Math.min(0, v));
    const x = borne(cw / 2 - k * W * (g + l / 2) / 100, cw - k * W), y = borne(ch / 2 - k * H * (h + l * r / 2) / 100, ch - k * H);   // le milieu du carré (R578)
    img.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;max-width:none;transform-origin:0 0;`;
    const fin = () => { img.style.cssText = `object-position:${c[0]}% ${c[1]}%`; a.classList.add("tout"); };
    const m = img.animate([{ transform: `translate(${x}px,${y}px) scale(${k})` }, { transform: `translate(${dx}px,${dy}px) scale(1)` }], { duration: 1000, easing: "cubic-bezier(.3,0,.2,1)", fill: "both" });
    const finir = () => { m.cancel(); fin(); };
    m.onfinish = finir;
    a.addEventListener("click", ev => { if (!a.classList.contains("tout")) { ev.stopPropagation(); ev.preventDefault(); finir(); } }, true);   // une touche affiche tout
  } else a.classList.add("tout");
  rctQ("#rct-quitter").onclick = rnQuitter;
  rctQ(".rct-go").onclick = ev => { if (!rctTrop(ev)) rnPourquoi(); };
  if (typeof afficherStats === "function") afficherStats();
}

// 5. Pourquoi elle est rare, puis, sur le même écran, ce qui l'aide : on finit toujours là-dessus
// R579 (27/12/2026, choix d'Aubin « 2A ») : le dernier écran dit trois choses, dans cet ordre : la photo, avec le nom en bas à gauche ;
//   « Pourquoi elle est rare » (la bonne réponse en titre, son explication) ; « Ce qui l'aide » (une ligne par aide, avec un petit dessin
//   décoratif) ; puis le conseil de prudence, à part, en sable. Le titre « La réponse » a disparu. « elle » ou « il » : selon l'animal.
const RN_PICTOS = {   // 24 px, au trait ; cachés au lecteur d'écran
  lande: '<path d="M12 21V9M7 21v-8M17 21v-7M3 21h18"/><path d="M12 9l-2-2m2 4l2-2m-2 5l-2-2M7 13l-1.500-1.500M7 16l1.500-1.500M17 14l1.500-1.500M17 17l-1.500-1.500"/><circle cx="12" cy="5.500" r="1.300"/><circle cx="7" cy="10" r="1.100"/><circle cx="17" cy="11" r="1.100"/>',
  haie: '<path d="M3 20h18M6 20v-3m6 3v-3m6 3v-3"/><path d="M4 17a3 3 0 0 1 .500-5.500A4 4 0 0 1 12 8.500a4 4 0 0 1 7.500 3A3 3 0 0 1 20 17z"/>',
  eau: '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  foret: '<path d="M8 21v-4m8 4v-3M3 21h18"/><path d="M8 3l4.500 8h-2.500l3 6H3l3-6H3.500z"/><path d="M16 9l3.500 5h-1.500l2.500 4h-6"/>',
  feuille: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19l8-8"/>',
};
function rnPourquoi() {
  const { R, e, nom } = rn, p = R.pourquoi, c = rnChoix(p), f = e.genre_nom === "féminin";
  rvPoser({ src: photoEsp(e), genre: "animal" }, rdOui() ? rvBarre(94) : "",
    `<div class="rn-bas rn-pourquoi">${fiInfo(rctNom(e), `<p>${echapper(R.vient)}</p>`)}<h1 class="rct-qg">${echapper(p.q)}</h1>${c.html}</div>`, rnQuitter, "l'espèce rare");
  rctEnsemble(rctQ(".rct-corps"));
  rnJouer(c.l, b => {
    const partie = rn, bonne = c.l.find(y => y.bon).r;
    // R574 : la bonne réponse se voit un instant (la validation commune), puis le dernier écran, en un fondu
    rvValider(() => rn === partie && b.isConnected, () => {
      const z = rctQ(".rn-pourquoi"), fiche = z.closest(".rv-fiche"); z.classList.add("dit");
      if (rdOui()) rdEtiquette(rctNom(e));   // R651 : la même étiquette que partout
      else if (fiche) fiche.insertAdjacentHTML("afterbegin", `<p class="rn-surnom">${echapper(rctNom(e))}</p>`);   // le nom, sur la photo : juste au-dessus de la fiche, où qu'elle monte
      z.innerHTML = fiInfo(`Pourquoi ${f ? "elle" : "il"} est rare`, `<h1 class="fi-nom long">${echapper(bonne)}</h1><div class="rct-ex" role="status"><p class="rct-dit">${echapper(p.e)}</p></div>`, "bien")
        + `<div class="fi-info rn-aide"><p class="fi-k">Ce qui l'aide</p><ul>${R.aide.map((t, i) => `<li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${RN_PICTOS[(R.pictos || [])[i]] || RN_PICTOS.feuille}</svg><span>${echapper(t)}</span></li>`).join("")}</ul></div>`
        + `<p class="rn-prudence">Si vous en croisez un${f ? "e" : ""}, regardez de loin, sans vous approcher.</p>`;
      rctSuite(flAFeter(rn.t, nom) ? "Continuer" : texteRetourLieu(nom), rnQuitter);   // R695 : la fête du lieu d'abord (92)
      rctQ(".rct-pied").insertAdjacentHTML(rdOui() ? "afterbegin" : "beforeend", `<button type="button" class="rct-lien rn-page">Voir sa page</button>`);
      rctQ(".rn-page").onclick = ev => { if (!rctTrop(ev)) rnPage(); };
      rvTenir();
    });
  });
}
// Les gains, en bulle à la prochaine page du lieu (qzDire, 87), réunis avec ceux du quizz s'ils attendent encore
function rnGains() {
  const N = /\+ (\d+) empreintes?/, b = qzBulle && qzBulle.t === rn.t && qzBulle.nom === rn.nom ? qzBulle.texte : "", n = empreintesTotal() - rn.avant + Number((N.exec(b) || [0, 0])[1]);
  if (rn.trouve || b) qzBulle = { t: rn.t, nom: rn.nom, texte: [b.replace(N, "").replace(/ · $/, ""), n > 0 ? `+ ${n} empreinte${n > 1 ? "s" : ""}` : ""].filter(Boolean).join(" · ") };
}
function rnQuitter() { const r = rn; arreterCri(); if (!r) { montrer("maison"); return; } rnGains(); rn = null; ouvrirLieu(r.t, r.nom); window.scrollTo(0, 0); }
function rnPage() {
  const { e, t, nom } = rn, action = () => flRetour(t, nom); rnGains(); rn = null;
  if (typeof retourPageSuivant !== "undefined") retourPageSuivant = { texte: `← ${texteRetourLieu(nom)}`, bouton: texteRetourLieu(nom), action };
  ouvrirPageEspece(e); window.scrollTo(0, 0);
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return f.call(this, a, ...x); }; };
  env("ouvrirPisteTresor", (a, T, ...y) => rnContenu(T) ? lancerRare(T) : a(T, ...y));
  env("montrer", function (a, vue, ...y) { if (vue !== "rct") rn = null; return a.call(this, vue, ...y); });
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!rn);
  env("presenterFamillesEnAttente", (a, ...y) => { if (!rn) return a(...y); });
  env("qzDire", (a, ...y) => { if (!rn) return a(...y); });   // les gains du quizz attendent le retour sur le lieu
  // L'annonce, à la fin du quizz : une photo de son milieu, l'accroche, et la question
  env("qzFin", (a, ...y) => {
    const r = a(...y), T = qz && !qz.essai && rctRare(qz.t, qz.nom), R = rnContenu(T), z = rctZone().querySelector(".qz-rare"); if (!R || !z) return r;
    z.outerHTML = `<div class="qz-rare rn-annonce">${rnVue(R.annonce)}<p><b>${echapper(R.notes[0])}</b><span>Saurez‑vous dire mon nom ?</span></p></div>`;
    rctQ(".rct-pied .rct-go").textContent = "Découvrir qui c'est";
    return r;
  });
  // La page du lieu : les mêmes mots que le bouton du quizz (R555) ; l'ancien encadré (70), qui dit la famille et montre la silhouette, n'y est plus
  env("encadrePisteLieu", (a, t, c, ...y) => c && rnContenu(tresorDuLieu(t, c.nom)) ? "" : a(t, c, ...y));
  env("rctHtmlSignes", (a, t, nom, ...y) => {
    const h = a(t, nom, ...y), R = rnContenu(rctRare(t, nom));
    return R ? h.replace("<b>L'espèce rare du lieu</b>", `<span class="rn-ligne"><small>L'espèce rare du lieu</small><b>Découvrir qui c'est</b></span>`) : h;
  });
})();
