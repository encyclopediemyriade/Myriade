// ==================================================================
// 88. L'ESPÈCE RARE, L'ATTENDRE PUIS ÉCRIRE SON NOM (étapes R545 à R547, 26/12/2026 ; choix d'Aubin du 26/12 ; fiche prompt_espece_rare_code.md)
//   Critères : « On sent que cet animal est plus difficile à trouver que les autres, et le trouver est le plus beau moment du lieu.
//   On repart en sachant ce qui le menace et ce qui l'aide. » · « Un nom nous vient à l'esprit, on l'écrit, et elle apparaît : c'est
//   notre découverte. Et on ne reste jamais bloqué. »
//   • Où : seulement les lieux de la rencontre (rctActif, 85), quand le contenu existe. Ailleurs, la piste (51) ne change pas.
//   • L'accroche, à la fin du quizz (87) et sur la page du lieu · l'attente, trois questions, une note de plus à chaque fois · un détail
//     net, les quatre notes, et le nom à écrire · après une erreur ou « Je ne sais pas », quatre photos à comparer au détail ·
//     l'apparition (elle est notée trouvée ici) · pourquoi elle est rare, et ce qui l'aide.
//   • Avant la réponse, aucun écran ne dit son nom ni sa famille, même dans les textes cachés. Dans ce fichier non plus : Aubin joue.
//   • Le contenu : Données\rencontres.xlsx, onglets « rares » et « attente » → rencontres.js (RENCONTRE_RARES, RENCONTRE_ATTENTE).
//   Sauvegarde : suivi.tresors, comme la piste (32). Quitter pendant l'attente : on reprend au début ; après l'apparition, rien ne se perd.
//   RARE_NOMMEE = false : la piste actuelle revient.
// ==================================================================
let RARE_NOMMEE = true;
function rnContenu(T) {
  if (!RARE_NOMMEE || !T || typeof rctActif !== "function" || !rctActif(T.territoire, T.lieu) || typeof RENCONTRE_RARES === "undefined") return null;
  const e = especeDuTresor(T), R = e && RENCONTRE_RARES[e.nom_courant]; return R && RENCONTRE_ATTENTE[R.groupe] ? R : null;
}
let rn = null;          // { T, e, R, t, nom, questions: [trois], i, trouve }
let rnDernieres = [];   // les questions de la dernière attente : si l'on quitte et revient, on en voit d'autres

function rnVue(v, cl) { return `<div class="rn-vue${cl ? " " + cl : ""}"><img src="${srcEcran(v.img)}" alt="" style="object-position:${v.x}% ${v.y}%;transform:scale(${v.k});transform-origin:${v.x}% ${v.y}%"></div>`; }
function rnDetail(R, cl) { return `<div class="rct-cadre rn-detail${cl ? " " + cl : ""}"><img src="${R.detail.img}" alt="${echapper(R.detail.alt)}" style="${rctCadre(R.detail.cadre)}"></div>`; }
function rnNotes(R, n, neuve) { return `<div class="rn-notes"><h2>Vos notes</h2><ul>${R.notes.slice(0, n).map((t, i) => `<li${neuve && i === n - 1 ? ` class="neuve"` : ""}>${echapper(t)}</li>`).join("")}</ul></div>`; }

function lancerRare(T) {
  const R = rnContenu(T), e = especeDuTresor(T); if (!R) return;
  const questions = RENCONTRE_ATTENTE[R.groupe].map(l => { const m = melanger(l.slice()); return m.find(q => !rnDernieres.includes(q)) || m[0]; });
  rnDernieres = questions;
  if (typeof choisirChapitre === "function") choisirChapitre(T.territoire, T.lieu);
  montrer("rct");
  rn = { T, e, R, t: T.territoire, nom: T.lieu, questions, i: 0, avant: empreintesTotal() };
  rctCharger([chapitreParNom(rn.t, rn.nom).photo, ...R.vues.map(v => v.img), R.detail.img, photoEsp(e), ...R.proches.map(p => photoEsp(especeParNom(p.e)))].map(srcEcran));
  rnAttente();
}
function rnEcran(titre, rang, corps, cl) {
  const z = rctZone(); arreterCri(); z.classList.remove("noir");
  z.innerHTML = `<div class="rct-tete rn-tete"><button type="button" id="rct-quitter" aria-label="Quitter">←</button><b>${echapper(titre)}</b>${rang ? `<span>${rang}</span>` : ""}</div><div class="rct-corps rn-corps${cl ? " " + cl : ""}">${corps}</div><div class="rct-pied"></div>`;
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) rnQuitter(); };
  rctEnsemble(rctQ(".rct-corps")); window.scrollTo(0, 0);
}
function rnBas() { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: rctCalme() ? "auto" : "smooth" }); }
// Trois réponses : une erreur s'efface et dit pourquoi, on réessaie ; la bonne passe en vert, le reste s'éteint
function rnChoix(q) { const l = melanger(q.r.map((r, i) => ({ r, x: q.x[i], bon: !i }))); return { l, html: `<div class="rct-choix">${l.map((y, i) => `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(y.r)}</b></button>`).join("")}</div>` }; }
function rnJouer(l, bien) {   // l : { x (la raison), bon } dans l'ordre des boutons
  const B = rctBoutons();
  B.forEach((b, i) => b.onclick = ev => {
    if (rctTrop(ev) || b.disabled) return;
    b.disabled = true;
    if (!l[i].bon) { b.classList.add("parti"); rctPetit(b, l[i].x); return; }
    b.classList.add("ok"); B.forEach(y => { if (!y.disabled) { y.disabled = true; y.classList.add("eteint"); } });
    rctSon("bonne"); bien(b);
  });
}

// 1. L'attente : trois écrans, on ne va jamais vers elle
function rnAttente() {
  const { R, i, t, nom } = rn, q = rn.questions[i], c = rnChoix(q);
  const vue = i ? R.vues[i - 1] : { img: chapitreParNom(t, nom).photo, x: 50, y: 60, k: 1 };
  rnEcran(i ? R.moments[i - 1] : rctOu(t, nom), `${i + 1} sur 3`, `${rnVue(vue)}${rctQuestionHaut(q.q)}${c.html}<div class="rct-ex" role="status"></div>`);
  rnJouer(c.l, () => {
    rctQ(".rct-ex").innerHTML = `<p class="rct-dit">${echapper(q.e)}</p>${rnNotes(R, i + 2, true)}`;
    rctSuite(i < 2 ? "Continuer" : "Regarder aux jumelles", () => { if (++rn.i < 3) rnAttente(); else rnNommer(); });
    rnBas();
  });
}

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
function rnNommer() {
  const { R, e } = rn;
  rnEcran("Aux jumelles", "", `${rnDetail(R)}${rnNotes(R, 4)}${rctQuestionHaut(R.detail.q)}
    <div class="rn-saisie"><input id="rn-champ" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Le nom de l'animal" aria-label="Le nom de l'animal"><button type="button" class="rn-repondre" disabled>Répondre</button></div>
    <p class="rn-dit" role="status"></p><div class="rn-sugg"></div><button type="button" class="rct-lien rn-sait-pas">Je ne sais pas</button>`, "rn-nommer");
  const champ = rctQ("#rn-champ"), go = rctQ(".rn-repondre"), dit = rctQ(".rn-dit"), zone = rctQ(".rn-sugg");
  const montrerNoms = l => {
    zone.innerHTML = l.map(n => `<button type="button" data-nom="${echapper(n)}">${echapper(n)}</button>`).join("");
    zone.querySelectorAll("button").forEach(b => { b.onpointerdown = ev => ev.preventDefault();   // le clavier reste ouvert, rien ne bouge sous le doigt
      b.onclick = () => { champ.value = b.dataset.nom; zone.innerHTML = ""; dit.textContent = ""; go.disabled = false; go.focus({ preventScroll: true }); rnVoirChamp(); }; });
  };
  const valider = () => {
    if (go.disabled) return;
    const x = rnLequel(champ.value);
    if (!x) { montrerNoms([]); dit.textContent = "Ce nom n'est pas dans le jeu. Écrivez les premières lettres, puis touchez un nom."; return; }
    if (Array.isArray(x)) { montrerNoms(x); dit.textContent = x.length > 1 ? "Il y en a plusieurs. Touchez celui que vous pensez." : "Est‑ce ce nom ? Touchez‑le."; return; }
    champ.blur();
    if (x === e.nom_courant) { rctSon("bonne"); rnApparition(true); } else rnPhotos(x);
  };
  champ.oninput = () => { go.disabled = rnNet(champ.value).length < MEMOIRE_LETTRES; dit.textContent = ""; montrerNoms(rnProposer(champ.value)); };
  champ.onkeydown = ev => { if (ev.key === "Enter") { ev.preventDefault(); valider(); } };
  champ.onfocus = () => { rctQ(".rn-nommer").classList.add("tape"); setTimeout(rnVoirChamp, 350); };   // le clavier s'est ouvert
  go.onclick = ev => { if (!rctTrop(ev)) valider(); };
  rctQ(".rn-sait-pas").onclick = ev => { if (!rctTrop(ev)) { champ.blur(); rnPhotos(""); } };
}
// Clavier ouvert : la question en haut de l'écran, le champ et « Répondre » juste dessous, les noms ensuite
function rnVoirChamp() { const q = rn && rctZone().querySelector(".rn-nommer.tape .rct-qg"); if (q) window.scrollTo({ top: Math.max(0, q.getBoundingClientRect().top + window.scrollY - 10), behavior: rctCalme() ? "auto" : "smooth" }); }

// 3. Quatre photos, le détail en haut ; jamais l'animal qu'on vient d'écrire
function rnPhotos(ecrit) {
  const { R, e } = rn, proches = R.proches.filter(p => p.e !== ecrit).slice(0, 3);
  const l = melanger([{ e, x: "", bon: true }, ...proches.map(p => ({ e: especeParNom(p.e), x: p.x, bon: false }))]);
  rnEcran("Aux jumelles", "", `${rnDetail(R, "bas")}${rctQuestionHaut(`${ecrit ? `Non, pas « ${ecrit} ». ` : ""}Elle est parmi ces quatre animaux.`)}<p class="rn-comparez">Comparez avec le détail.</p>
    <div class="rct-deux rn-quatre">${l.map((y, i) => `<button type="button" data-i="${i}">${rctImg(photoEsp(y.e), "", "rn-ph")}<b>${echapper(y.e.nom_courant)}</b></button>`).join("")}</div>`);
  rnJouer(l, b => setTimeout(() => { if (rn && b.isConnected) rnApparition(false); }, rctCalme() ? 0 : 500));
}

// 4. L'apparition : la photo part du détail et s'élargit. Elle est notée trouvée ici, avec les mêmes clés que la piste (32).
function rnApparition(seul) {
  const { T, R, e } = rn, z = rctZone(), [g, h, l] = R.detail.cadre, r = R.detail.ratio, f = e.genre_nom === "féminin";
  suivi.tresors = suivi.tresors || {};
  if (!suivi.tresors[cleTresor(T)]) { suivi.tresors[cleTresor(T)] = Date.now(); sauvegarder(); }
  entrerTresorAuCarnet(T, e); rn.trouve = true;
  arreterCri();
  z.innerHTML = `<div class="rct-vient rn-vient${rctCalme() ? " tout" : ""}"><button type="button" id="rct-quitter" aria-label="Quitter">←</button><div class="rct-grande"><img class="rn-venue" src="${R.detail.img}" alt="${echapper(e.nom_courant)}"></div>
    <div class="rct-nomme"><h1>${echapper(rctNom(e))}</h1>${seul ? `<p class="rn-seul">Vous l'avez nommé${f ? "e" : ""} sans aide.</p>` : ""}<p>${echapper(R.vient)}</p><button type="button" class="rct-go">Continuer</button></div></div>`;
  z.classList.add("noir"); window.scrollTo(0, 0); rctSon("badge");
  const a = rctQ(".rn-vient"), img = rctQ(".rn-venue"), cadre = rctQ(".rct-grande");
  if (!rctCalme() && img.animate) {   // du milieu du détail à la photo calée sur la tête (18), en une seconde
    const cw = cadre.clientWidth, ch = cadre.clientHeight, W = Math.max(cw, ch * r), H = W / r, k = 2.2, c = (typeof CADRAGE !== "undefined" && CADRAGE[R.detail.img.split("/").pop()]) || [50, 50];
    const dx = (cw - W) * c[0] / 100, dy = (ch - H) * c[1] / 100, borne = (v, min) => Math.max(min, Math.min(0, v));
    const x = borne(cw / 2 - k * W * (g + l / 2) / 100, cw - k * W), y = borne(ch / 2 - k * H * (h + l * r / 4) / 100, ch - k * H);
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
function rnPourquoi() {
  const { R, e, nom } = rn, p = R.pourquoi, c = rnChoix(p);
  rnEcran(rctNom(e), "", `${rctImg(photoEsp(e), e.nom_courant, "rct-ph basse rn-elle")}${rctQuestionHaut(p.q)}${c.html}<div class="rct-ex" role="status"></div>`);
  rnJouer(c.l, () => {
    rctQ(".rct-ex").innerHTML = `<p class="rct-dit">${echapper(p.e)}</p><div class="rn-notes rn-aide"><h2>Et ce qui l'aide</h2><ul>${R.aide.map(t => `<li>${echapper(t)}</li>`).join("")}</ul></div>`;
    rctSuite(texteRetourLieu(nom), rnQuitter);
    rctQ(".rct-pied").insertAdjacentHTML("beforeend", `<button type="button" class="rct-lien rn-page">Voir sa page</button>`);
    rctQ(".rn-page").onclick = ev => { if (!rctTrop(ev)) rnPage(); };
    rnBas();
  });
}
// Les gains, en bulle à la prochaine page du lieu (qzDire, 87), réunis avec ceux du quizz s'ils attendent encore
function rnGains() {
  const N = /\+ (\d+) empreintes?/, b = qzBulle && qzBulle.t === rn.t && qzBulle.nom === rn.nom ? qzBulle.texte : "", n = empreintesTotal() - rn.avant + Number((N.exec(b) || [0, 0])[1]);
  if (rn.trouve || b) qzBulle = { t: rn.t, nom: rn.nom, texte: [b.replace(N, "").replace(/ · $/, ""), n > 0 ? `+ ${n} empreinte${n > 1 ? "s" : ""}` : ""].filter(Boolean).join(" · ") };
}
function rnQuitter() { const r = rn; arreterCri(); if (!r) { montrer("maison"); return; } rnGains(); rn = null; ouvrirLieu(r.t, r.nom); window.scrollTo(0, 0); }
function rnPage() {
  const { e, t, nom } = rn, action = () => { ouvrirLieu(t, nom); window.scrollTo(0, 0); }; rnGains(); rn = null;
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
    z.outerHTML = `<div class="qz-rare rn-annonce">${rnVue(R.annonce)}<p><b>${echapper(R.notes[0])}</b><span>Saurez‑vous dire son nom ?</span></p></div>`;
    rctQ(".rct-pied .rct-go").textContent = "L'attendre";
    return r;
  });
  // La page du lieu : la même accroche ; l'ancien encadré (70), qui dit la famille et montre la silhouette, n'y est plus
  env("encadrePisteLieu", (a, t, c, ...y) => c && rnContenu(tresorDuLieu(t, c.nom)) ? "" : a(t, c, ...y));
  env("rctHtmlSignes", (a, t, nom, ...y) => {
    const h = a(t, nom, ...y), R = rnContenu(rctRare(t, nom));
    return R ? h.replace("<b>L'espèce rare du lieu</b>", `<span class="rn-ligne"><small>L'espèce rare du lieu</small><b>${echapper(R.notes[0])}</b></span>`) : h;
  });
})();
