// ==================================================================
// 91. LA RENCONTRE REDESSINÉE (étapes R591 à R596, 27/12/2026 ; retours d'Aubin du 27/12 au soir, notes 11 à 19 ; ses choix « 1A · 2A » ;
//   fiche prompt_rencontre_redessinee_code.md ; modèle : Claude\Reference\maquettes\rencontre_redessinee)
//   Ses mots : « c'est vraiment ça qui me pose problème, c'est le design en fait. Parce que sinon tout est sympa, ça a du sens d'enchaîner comme ça,
//   on apprend et c'est chouette. » · « il y a des à-coups en fait entre chaque page » · « il faut arrêter avec les images zoomées ».
//   Critères : 1. D'un écran à l'autre, rien ne saute. 2. Au premier coup d'œil, sans lire, on voit à quoi répondre. 3. On sait toujours pourquoi
//   l'écran suivant arrive.
//   • R591, LE CADRE FIXE : en haut, une bande (la flèche, l'avancée), AU-DESSUS de la photo ; la photo, entière, au format 3:2, à la même place
//     et à la même hauteur sur tous les écrans ; la fiche prend tout le reste, son bouton toujours tout en bas. Plus de calage de la photo sur la
//     fiche (rvCaler), plus d'avance lente (RV_AVANCE), plus de photo agrandie pour le détail à toucher (RV_AGRANDI). Une autre photo vient en
//     fondu, au même endroit (rdGarder) ; la même reste immobile.
//   • R592, L'HABIT « FORÊT » (1A) : la question en jaune paille, couleur réservée à elle (et au nom de l'animal qui se dévoile ou se présente).
//   • R593, LE DÉNOUEMENT : plus de page plein écran ; le nom se pose sur l'écran du dernier indice (rdDenouement), puis la présentation (rdPresenter).
//   Ce fichier porte ce mode ; il se branche dans rvPoser (90) et dans le déroulé (85) par rdOui().
//   Éteint (RENCONTRE_REDESSINEE = false) : tout redevient comme en 1.114.0.
// ==================================================================
let RENCONTRE_REDESSINEE = true;
function reglerRencontreRedessinee(oui) { RENCONTRE_REDESSINEE = !!oui; }
const rdOui = () => RENCONTRE_REDESSINEE && typeof RENCONTRE_VIVANTE !== "undefined" && RENCONTRE_VIVANTE;


// ---- R804 (01/01/2027, choix d'Aubin : l'habit « Mousse », fiche prompt_habit_mousse_code.md, modèle maquettes\habit_mousse) ----
// R806 (nuit du 1er au 2/01/2027, choix d'Aubin « Très simple », palette « Sous-bois ») : l'habit est refait, le mécanisme reste. Beige le jour, sombre quand le
//   téléphone est en mode sombre (style.css, --sb-…, une seule liste de couleurs). Une police, trois tailles, ni cadre ni relief ; le nom sous la photo,
//   en tête de la fiche ; « C'est une hermine » et la présentation ne font qu'un écran (rdReunir).
//   La classe « mousse » est posée sur #vue-rct par rvPoser (90), AVANT les mesures.
//   Éteint (RENCONTRE_MOUSSE = false) : tout redevient comme en 1.130.0.
let RENCONTRE_MOUSSE = true;
function reglerRencontreMousse(oui) { RENCONTRE_MOUSSE = !!oui; }
const rdMousseOui = () => RENCONTRE_MOUSSE;
const rdMousse = () => RENCONTRE_MOUSSE && rdOui() && !!rct;
// R809 : le même habit pour le quizz, l'espèce rare et le site : seulement les couleurs, la police et les tailles (la classe « mousse ») ; leurs écrans et leurs mesures ne changent pas.
//   Éteint (PAGES_SOUS_BOIS = false) : l'habit « Forêt » de 1.130.0 y revient, la rencontre garde le sien.
let PAGES_SOUS_BOIS = true;
function reglerPagesSousBois(oui) { PAGES_SOUS_BOIS = !!oui; }
const rdHabit = () => rdMousse() || (PAGES_SOUS_BOIS && RENCONTRE_MOUSSE && rdOui() && !rct && !!rdPartie());
const RD_NUIT = window.matchMedia("(prefers-color-scheme: dark)");   // la lumière de la photo ne se crée que la nuit
RD_NUIT.addEventListener("change", () => { const v = rctZone(), f = v && v.classList.contains("mousse") && v.querySelector(":scope > .rv-fond"); if (f && f.rvF) { rdLueur(f.rvF); rdPlacerNoms(); } });
// La lumière de la photo, derrière tout l'écran. Pas de flou calculé en direct (il saccade sur un téléphone) : la petite image (Images\mini) est réduite à
//   quelques points, puis étirée ; les mêmes valeurs que la maquette (image à moitié assombrie, à 85 %, sur le fond de la nuit, #1b1d18).
const RD_LUEUR = [10, 18];
function rdPeindreLueur(img) {
  const [w, h] = RD_LUEUR, toile = (a, b) => { const c = document.createElement("canvas"); c.width = a; c.height = b; const x = c.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; return [c, x]; };
  const [a, xa] = toile(w * 6, h * 6), [b, xb] = toile(w, h), [c, xc] = toile(w * 6, h * 6), W = img.naturalWidth, H = img.naturalHeight, r = Math.min(W / w, H / h);
  xa.fillStyle = "rgb(0 0 0)"; xa.fillRect(0, 0, a.width, a.height); xa.globalAlpha = .5; xa.drawImage(img, (W - w * r) / 2, (H - h * r) / 2, w * r, h * r, 0, 0, a.width, a.height);
  xb.fillStyle = "rgb(27 29 24)"; xb.fillRect(0, 0, w, h); xb.globalAlpha = .9; xb.drawImage(a, 0, 0, w, h);
  xc.drawImage(b, 0, 0, c.width, c.height); return c;
}
function rdLueur(f) {
  const v = rctZone(); let l = v.querySelector(":scope > .rd-lueur");
  if (!rdMousse() || !RD_NUIT.matches) { if (l) l.remove(); return; }
  if (!l) { v.insertAdjacentHTML("afterbegin", `<div class="rd-lueur" aria-hidden="true"></div>`); l = v.firstElementChild; }
  const src = f.genre === "cadre" ? f.dessous : f.src; if (!src || l.dataset.src === src) return;   // les deux photos à toucher, la page du carnet : la lumière d'avant reste
  l.dataset.src = src;
  const poser = i => {
    if (l.dataset.src !== src || !l.isConnected) return;
    const c = rdPeindreLueur(i), avant = [...l.children]; if (!avant.length || rctCalme()) c.style.animation = "none";
    l.appendChild(c); setTimeout(() => avant.forEach(n => n.remove()), rctCalme() ? 0 : RD_FONDU + 60);
  };
  const lire = (s, sinon) => { rctCharger([s]); const i = rctImages.get(s); if (i.complete && i.naturalWidth) poser(i); else if (i.complete && i.src) { if (sinon) lire(sinon); } else { i.addEventListener("load", () => poser(i), { once: true }); if (sinon) i.addEventListener("error", () => lire(sinon), { once: true }); } };
  lire(rctPetite(src), src);
}
// Le nom en grand sur la photo : il réduit jusqu'à tenir sur deux lignes, sans couper un mot ni couvrir plus du tiers de la photo
const RD_NOM_MIN = 17;
function rdTaillerNoms() {
  const v = rctZone(); if (!v.classList.contains("mousse")) return;
  for (const b of v.querySelectorAll(".rd-nom")) {
    b.style.fontSize = ""; if (!b.offsetWidth) continue;
    const s = getComputedStyle(b); let t = parseFloat(s.fontSize); const cote = parseFloat(s.paddingTop) + parseFloat(s.paddingBottom), H = b.parentNode.clientHeight;
    while (t > RD_NOM_MIN && (b.scrollWidth > b.clientWidth + 1 || b.offsetHeight - cote > t * 1.15 * 2 + 2 || b.offsetHeight - cote > H / 3)) b.style.fontSize = --t + "px";
  }
}

// ---- R591 : le cadre ----
// La photo d'avant reste dessous le temps du fondu de la nouvelle (au même endroit, même taille) ; puis elle s'en va. Elle n'est plus « .rv-fond » :
//   tout ce qui cherche la photo en cours trouve la nouvelle.
let RD_FONDU = 450;   // le fondu d'une photo (rct-aube, style.css)
function rdGarder(vu) {
  if (!rctCalme() && rdMousse() && vu.classList.contains("toucher")) { const i = vu.querySelector("img"); vu.className = "rv-fond animal"; vu.innerHTML = i ? `<img src="${i.getAttribute("src")}" alt="">` : ""; }   // R804 : la photo à toucher reste dessous, elle aussi
  if (rctCalme() || !/(^| )(decor|animal|indice|deux)( |$)/.test(vu.className)) return null;
  rctZone().querySelectorAll(":scope > .rd-ancien").forEach(n => n.remove());
  vu.className = vu.className.replace("rv-fond", "rd-ancien").replace(" avance", ""); vu.removeAttribute("data-cle");
  vu.querySelectorAll("img").forEach(i => { i.className = "rd-ph"; }); vu.querySelectorAll(".rd-nom").forEach(n => n.remove());
  setTimeout(() => vu.remove(), RD_FONDU + 60);
  return vu;
}
// Le nom de l'animal, en étiquette, en bas à gauche de sa photo
function rdEtiquette(nom) {
  const f = rctZone().querySelector(":scope > .rv-fond"); if (!f) return;
  const b = f.querySelector(":scope > .rd-nom"); if (b && b.textContent === (nom || "")) { rdTaillerNoms(); return; }
  if (b) b.remove();
  if (nom) f.insertAdjacentHTML("beforeend", `<b class="rd-nom">${echapper(nom)}</b>`);
  rdPlacerNoms();
}
// R651 : l'étiquette est toujours DANS la photo. Une photo entière d'un autre format laisse une bande unie de chaque côté : l'étiquette suit le bord de l'image.
function rdPlacerNoms() {
  const v = rctZone(); if (!v || !v.classList.contains("rd")) return;
  for (const c of v.querySelectorAll(":scope > .rv-fond.animal, :scope > .rv-fond.indice, :scope > .rv-fond.toucher, .rd-cadre")) {   // R696 : la photo à toucher aussi
    const i = c.querySelector("img"); if (!i) continue;
    const poser = () => { const W = c.clientWidth, H = c.clientHeight, r = i.naturalWidth / i.naturalHeight; if (!r || !W) return; c.style.setProperty("--rd-bx", Math.max(0, (W - H * r) / 2).toFixed(1) + "px"); c.style.setProperty("--rd-by", Math.max(0, (H - W / r) / 2).toFixed(1) + "px"); rdTaillerNoms(); };
    if (i.complete && i.naturalWidth) poser(); else i.addEventListener("load", poser, { once: true });
  }
  rdTaillerNoms();
}
// R598 : les photos à toucher où la main, dans son coin habituel, tomberait sur l'animal : un autre coin (« hd », « hg », « bd », « bg »). Les cinq photos de l'essai ont été regardées le 27/12/2026.
const RD_MAINS = { "Hermine": "hg" };   // R804 : jamais à côté du détail (pour l'hermine : le coin opposé)
// La photo à toucher : entière dans le cadre, jamais agrandie au-delà de sa place, jamais coupée
function rdCadrerToucher() {
  const v = rctZone(), fo = v && v.querySelector(":scope > .rv-fond.toucher"), zo = fo && fo.querySelector(".rct-zoom"), f = fo && fo.rvF; if (!zo || !f) return;
  const W = fo.clientWidth, H = fo.clientHeight, w = Math.min(W, H * f.ratio), h = w / f.ratio, x = (W - w) / 2, y = (H - h) / 2;
  zo.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;
  const d = fo.querySelector(".rct-doigt");   // le doigt montre le geste, jamais au bon endroit
  //   R598 (4A) : dans un coin de la photo, celui d'en haut le plus loin du détail (RD_MAINS le règle pour une photo où il tomberait sur l'animal) ; à droite, il reste au-dessus de l'onglet « Essai »
  //   R804 : jamais à moins de 30 points du détail ; sinon, le coin le plus loin de lui
  if (d) { const g = x + w * f.zone[0] / 100, ht = y + h * f.zone[1] / 100, dr = x + w * f.zone[2] / 100, bs = y + h * f.zone[3] / 100, ou = c => [c[1] === "d" ? x + w - 62 : x + 46, c[0] === "h" ? y + 44 : y + h - 44];
    const loin = c => { const [a, b] = ou(c); return Math.hypot(Math.max(g - a - 22, a - 22 - dr, 0), Math.max(ht - b - 26, b - 26 - bs, 0)); };
    let c = (rct && RD_MAINS[rct.e.nom_courant]) || (((ht + bs) / 2 < H * .3 ? "b" : "h") + ((g + dr) / 2 < W / 2 ? "d" : "g")); if (loin(c) < 30) c = ["hg", "hd", "bg", "bd"].reduce((m, y) => loin(y) > loin(m) ? y : m, c);
    const [a, b] = ou(c); d.style.left = a + "px"; d.style.top = b + "px"; d.style.visibility = rdMousse() && loin(c) < 24 ? "hidden" : ""; }   // R806 : un détail si grand qu'aucun coin n'en est loin : pas de main, la consigne suffit
}
// La zone à toucher fait au moins 44 points de côté, même si le détail est plus petit (zone : [gauche, haut, droite, bas], en % de la photo)
const RD_TOUCHE = 44;
function rdZone(zone, photo) {
  if (!rdOui() || !photo) return zone;
  const r = photo.getBoundingClientRect(); if (!r.width || !r.height) return zone;
  let [g, h, d, b] = zone; const mx = 100 * RD_TOUCHE / r.width, my = 100 * RD_TOUCHE / r.height;
  if (d - g < mx) { const c = (g + d) / 2; g = c - mx / 2; d = c + mx / 2; }
  if (b - h < my) { const c = (h + b) / 2; h = c - my / 2; b = c + my / 2; }
  return [g, h, d, b];
}
// Un gros plan d'indice (« jumelles », R578) n'est gardé que si le morceau de photo d'origine est assez grand pour le rond : jamais agrandi.
//   Sinon, l'indice se lit en texte, sur le paysage. n : { img, gros, cadre : [x, y, part en %] }
function rdDiametre() { const v = rctZone(), h = v ? parseFloat(getComputedStyle(v).getPropertyValue("--rd-ph-px")) || 0 : 0; return Math.min((h || 260) - 24, 300); }
function rdNet(n) {
  const i = rctImages.get(n.gros || n.img) || rctImages.get(srcEcran(n.gros || n.img));
  return !i || !i.naturalWidth ? true : i.naturalWidth * n.cadre[2] / 100 >= rdDiametre() - 1;
}
// Toutes les photos de la rencontre sont demandées dès son début (rctPhotosDe, 85) ; ici, on attend qu'elles soient décodées, un instant au plus.
const RD_ATTENTE = 1500;
function rdPretes(srcs, ms) {
  const l = [...new Set((srcs || []).filter(Boolean))]; rctCharger(l);
  const tout = Promise.all(l.map(s => { const i = rctImages.get(s); return i && i.decode ? i.decode().catch(() => {}) : null; }));
  return Promise.race([tout, new Promise(r => setTimeout(r, ms == null ? RD_ATTENTE : ms))]);
}
// La hauteur de la photo, en points, pour ce qui se calcule (le rond des jumelles)
function rdMesurer() {
  const v = rctZone(), a = v && v.querySelector(".rv-air"); if (a && a.offsetHeight) v.style.setProperty("--rd-ph-px", a.offsetHeight);
}
// R690 (29/12/2026, choix d'Aubin « 1A » du 29/12) : UNE SEULE RÈGLE pour la rencontre, le quizz, l'espèce rare et le site. De haut en bas : la photo, la mise en
//   situation, la question, les réponses, l'explication, le bouton. Critère : « La question est toujours à la même place, et rien ne bouge quand
//   l'explication arrive. » L'explication a sa zone (.rd-expl), sous les réponses, dont la place est gardée dès la question, bouton compris.
//   Si tout ne tient pas, la PHOTO réduit d'abord (--rd-k), le texte ensuite. rdPrevoir le fait dès le premier écran, pour que la photo garde la même
//   taille jusqu'au bout. (Elle remplace R598 1A et R651 : question et réponses poussées en bas, l'explication à la place de l'information.)
const RD_K_MIN = .5, RD_K_PAS = .05, rdKMin = () => (rdPartie() || {}).kmin || RD_K_MIN;   // kmin : le quizz garde de plus grandes photos (le texte s'y resserre), le site peut descendre plus bas
const rdPartie = () => rct || (typeof qz !== "undefined" && qz) || (typeof rn !== "undefined" && rn) || (typeof sp !== "undefined" && sp) || null;
function rdPhotoK(k) { const v = rctZone(), P = rdPartie(); if (P) P.k = k; v.style.setProperty("--rd-k", k.toFixed(3)); rdMesurer(); rdPlacerNoms(); rdCadrerToucher(); if (typeof spCadrer === "function") { spCadrer(); spPlacer(); } }
const rdBoite = (x, t) => fiInfo("La réponse", `<p class="rct-case">${t ? `<span class="sp-lu">${echapper(t)} </span>` : ""}<span>${echapper(x || t)}</span></p>`, "rct-reponse");
function rdExpl() {   // la zone de l'explication : la dernière place de la boîte où sont les réponses
  const c = rctQ(".rct-corps"); if (!c) return null;
  let z = c.querySelector(".rd-expl"); if (z) return z;
  z = document.createElement("div"); z.className = "rd-expl"; z.setAttribute("role", "status");
  const q = c.querySelector(".rct-qg"); (q ? q.closest(".qz-corps, .rn-bas, .sp-texte, .sp-bas, .rct-corps") : c).appendChild(z); return z;
}
// La place de la plus haute des explications (L : leurs html) et celle du bouton (son texte, ou rien), gardées dès la question
function rdReserver(L, bouton) {
  const z = rdExpl(), v = rctZone(), c = rctQ(".rct-corps"), p = rctQ(".rct-pied"); if (!z) return;
  v.classList.add("rv-mesure");
  if (bouton) { p.innerHTML = rctHtmlSuite(bouton); p.firstChild.style.visibility = "hidden"; }
  for (let i = 0; i < RV_CRANS + 1; i++) {
    let h = 0; z.style.minHeight = ""; for (const x of L) { z.innerHTML = x; h = Math.max(h, z.offsetHeight); }
    z.innerHTML = ""; z.style.minHeight = h + "px";
    const n = v.dataset.serre; delete c.dataset.cale; rvTenir(); if (v.dataset.serre === n) break;
  }
  if (bouton) { const h = p.firstChild.getBoundingClientRect().height; p.innerHTML = `<span class="rct-place" aria-hidden="true" style="height:${h}px"></span>`; }
  v.classList.remove("rv-mesure");
}
function rdReserverInfo(textes, bouton) { if (rdOui()) rdReserver(textes.map(([t, x]) => rdBoite(x, t)), bouton || "Continuer"); }
// Dès le premier écran d'une partie : la hauteur de photo qui laissera tenir tous ses écrans à question. E : [{ html (la fiche), expl (la plus longue) }]
function rdPrevoir(E) {
  const v = rctZone(), P = rdPartie(), sc = v.querySelector(":scope > .rv-scene"), air = sc && sc.querySelector(".rv-air"); if (!rdOui() || !P || !air || !air.offsetHeight) return;
  const s = document.createElement("div"); s.className = "rv-scene"; s.setAttribute("aria-hidden", "true"); s.style.cssText = "visibility:hidden;position:absolute;left:0;right:0;top:0;height:" + sc.offsetHeight + "px;pointer-events:none;z-index:-1";
  s.innerHTML = `<div class="rct-tete"></div><div class="rv-air"></div><div class="rv-fiche"><div class="rct-corps"></div><div class="rct-pied">${rctHtmlSuite("Continuer")}</div></div>`;
  const mousse = rdHabit(), serre = v.dataset.serre; v.dataset.serre = 0; v.classList.add("rv-mesure"); v.appendChild(s); const c = s.querySelector(".rct-corps"), h0 = s.querySelector(".rv-air").offsetHeight / (P.k || 1); let trop = 0;
  const mesurer = () => { trop = 0; for (const x of E) { c.innerHTML = x.html; const b = c.querySelector(".rct-qg"), z = document.createElement("div"); z.className = "rd-expl"; z.innerHTML = x.expl || ""; (b ? b.closest(".qz-corps, .rn-bas, .sp-texte, .sp-bas, .rct-corps") : c).appendChild(z); trop = Math.max(trop, c.scrollHeight - c.clientHeight); } }; mesurer();
  //   R804 : les textes de la Mousse sont plus grands. La photo descend jusqu'à 70 % ; ensuite les textes réduisent ; la photo ne passe dessous qu'après
  let cran = 0; if (mousse) for (const [n, min] of RD_PALIERS) { if (n !== cran) { v.dataset.serre = cran = n; mesurer(); } if (trop <= 1 || 1 - (trop + 2) / h0 >= Math.max(min, P.kmin || 0)) break; }
  s.remove(); v.classList.remove("rv-mesure"); v.dataset.serre = mousse ? cran : serre || 0; if (mousse) P.serre = Math.max(P.serre || 0, cran);
  if (trop > 1) { rdPhotoK(Math.max(rdKMin(), (P.k || 1) - (trop + 2) / h0)); const cc = rctQ(".rct-corps"); if (cc) { delete cc.dataset.vu; delete cc.dataset.cale; rvTenir(); } }
}
const RD_PALIERS = [[0, .7], [1, .7], [2, .7], [3, .7], [4, .7], [6, .7], [6, .5]];   // R804, R806 (les textes reculent avant la photo ; au-delà de 3, seules les marges cèdent) : [la taille du texte (style.css, data-serre), la photo au plus petit]
const rdLong = L => L.reduce((a, b) => (b || "").length > (a || "").length ? b : a, "");
// Ce que la rencontre va montrer : la piste, le second indice, le fait étonnant, les questions sur l'animal
function rdPrevoirRencontre() {
  const z = rct.z, rep = l => `<div class="rct-choix">${l.map(r => `<button type="button" class="rct-rep">${echapper(r)}</button>`).join("")}</div>`, h = (k, t, q, r) => `${t ? fiInfo(k, `<p>${echapper(t)}</p>`) : `<p class="fi-k rct-fait-k">${k}</p>`}${rctQuestionHaut(q)}${r}`;
  const E = z.maniere === "detail" ? [] : [{ html: h("L'indice", z.indices[1].t, RCT_LEQUEL, rep(z.pistes.filter(p => p.k !== 1).map(p => p.n))), expl: rdBoite(rdLong(z.pistes.filter(p => p.k === 2).map(p => p.x))) }];
  if (z.maniere === "voix") {   // l'écran le plus rempli : « Possible… », les deux indices, puis les deux voix et la raison
    const oui = z.pistes.filter(p => p.oui).map(p => p.oui), deux = z.pistes.filter(p => p.k === 2).map(p => p.n), a = oui.length ? fiInfo("Votre réponse", `<p>${echapper(rdLong(oui))} Mais un autre animal l'est aussi.</p>`, "rct-avant") : "";
    if (rdMousse()) { const L = z.pistes.filter(p => p.k !== 1).map(p => especeParNom(p.e)).filter(Boolean); E.length = 0;   // R804 : l'écran tel qu'il sera, pour que la photo ne change pas de taille en route
      E.push({ html: `${a || fiInfo("Votre réponse", `<p class="rct-possible">Possible, mais un autre animal l'est aussi.</p>`, "rct-avant")}${fiInfo("L'indice", `${z.avecVoix ? `<p>${echapper(z.avecVoix)}</p>` : ""}<p class="rct-indice-t">${echapper(z.indices[1].t)}</p>`)}${rctQuestionHaut(RCT_LEQUEL)}<div class="rct-deux fi-noms rv-sans">${L.map(e => `<button type="button"><span>${echapper(rctNom(e))}</span></button>`).join("")}</div><div class="rct-ex"></div>`, expl: rdDeuxVoix(L) + rdBoite(rdLong(z.pistes.filter(p => p.k).map(p => p.x))) }); }
    else { E.length = 0; E.push({ html: a + h("L'indice", z.indices.map(x => x.t).join(" "), "Et maintenant, lequel est-ce ?", rep(deux.length > 1 ? deux.slice(0, 2) : ["Le premier", "Le second"])), expl: `<div class="rd-voix"><button type="button" class="ecoute ecoute-petit">Un nom</button></div>${rdBoite(rdLong(z.pistes.filter(p => p.k === 2).map(p => p.x)))}` }); }
  }
  else if (rdMousse() && E.length) E[0].html = fiInfo("Votre réponse", `<p class="rct-possible">${echapper(((z.pistes.find(p => p.k === 2) || {}).oui || "Possible, mais") + " un autre animal l'est aussi.")}</p>`, "rct-avant") + E[0].html;
  for (const p of [...z.paris, ...(z.questions || [])]) { const [i, q] = fiCouper(p.q); E.push({ html: h("Un fait étonnant", i, q, rep([p.v, p.f])), expl: rdBoite(p.e) }); }
  if (rdMousse()) { const P = z.pres || {}; E.push({ html: rdFiche(z.maniere === "detail" ? z.trouve : z.indices[1].t, z.maniere === "voix", RD_REPERES.filter(([k]) => P[k] && P[k].v).map(([k, t]) => [t, P[k].v, P[k].c || ""]), null) }); }   // R804 : l'écran réuni, avec toutes ses lignes
  rdPrevoir(E);
}
// Après une erreur sur une voix : les deux cris, chacun sous son nom
const rdDeuxVoix = l => `<div class="rd-voix">${l.filter(e => fichierSon(e) !== "NA").map(e => boutonEcoute(fichierSon(e), { taille: "petit", texte: echapper(rctNom(e)) })).join("")}</div>`;
function rdBrancherVoix() { const E = [...rctZone().querySelectorAll(".rd-voix .ecoute")]; E.forEach(b => { b.onclick = () => { for (const y of E) if (y !== b && y.lecteurEcoute && !y.lecteurEcoute.paused) y.lecteurEcoute.pause(); toucherEcoute(b); }; }); }
// La piste : la raison d'un animal écarté se lit sous les réponses, dans la zone de l'explication
const rdMot = t => `<p class="rd-raison">${echapper(t)}</p>`;
function rdRaison(texte) { const z = rdExpl(); if (z) z.innerHTML = rdMot(texte); }
function rdReserverRaisons(raisons) { if (raisons.length) rdReserver(raisons.map(rdMot)); }
function rdReserverAides(aides) { if (aides && aides.length) rdReserver(aides.map(rdMot)); }   // le détail à toucher : les aides s'écrivent sous la question
// « Comparons-les », la seule exception au cadre : la photo du jour ne bouge pas ; la seconde s'ouvre dessous, entière, avec son nom.
//   Sur un écran court, les deux photos réduisent ensemble (--rd-duo-bas : la place du titre, de la phrase et du bouton), aucune n'est coupée.
//   R593 : « Et si c'était une belette ? » relançait un doute déjà levé ; la phrase dit maintenant ce qu'on va faire.
function rdComparer(p, a, o, bis) {
  const e = rct.e, elles = pe(e).elle === "elle" && pe(o).elle === "elle", src = rct.z.photo || photoEsp(e);
  const phrase = `${p.entree ? rctPoint(bis ? a.bis : a.phrase) : `${elles ? "Elles" : "Ils"} se ressemblent.`} Qu'est-ce qui les sépare encore ?`;
  const dessiner = () => {
    if (!rct || rct.e !== e) return;
    rctEcran(rct.pc, `<div class="rd-second"><div><div class="rd-cadre">${rctImg(photoEsp(o), "", "rd-ph")}<b class="rd-nom">${echapper(rctMaj(a.noms[1]))}</b></div></div></div><h1 class="rct-qg">Comparons-les</h1><p class="rd-dit">${echapper(phrase)}</p>`,
      "Comparer", rctProchain, { src, genre: "animal", nom: rctMaj(a.noms[0]) });
    const v = rctZone(), c = rctQ(".rct-corps"), s = rctQ(".rd-second"), pied = rctQ(".rct-pied");
    v.style.setProperty("--rd-duo-bas", Math.ceil(c.lastElementChild.getBoundingClientRect().bottom - s.getBoundingClientRect().bottom + pied.offsetHeight + 2) + "px"); v.classList.add("rd-duo");
    rdPlacerNoms(); requestAnimationFrame(() => s.classList.add("ouvert"));
  };
  rdPretes([srcEcran(src), srcEcran(photoEsp(o))]).then(dessiner);   // les deux photos arrivent ensemble
}

// ---- R592 : l'habit « Forêt » (les couleurs sont dans style.css) ; le retour à l'animal ----
// La photo de l'animal, avec son nom en étiquette : sur le geste comme sur les questions qui parlent de lui (plus de bandeau « Revenons à… »)
function rdLui(src) { return { src: src || rct.z.photo || photoEsp(rct.e), genre: "animal", nom: rctMaj(rct.z.autre.noms[0]) }; }
// Une autre photo prend la place de celle de l'écran, en fondu, sans toucher à la fiche (la photo qui aurait donné la réponse)
function rdChanger(f) {
  const v = rctZone(), vu = v.querySelector(":scope > .rv-fond"); if (!vu) return;
  rdLueur(f);
  if (vu.dataset.cle !== rvCleFond(f)) { const a = rdGarder(vu); (a || vu).insertAdjacentHTML("afterend", rvHtmlFond(f)); if (!a) vu.remove(); v.querySelector(":scope > .rv-fond").rvF = f; }
  rdEtiquette(f.nom);
}

// ---- R593 : le dénouement, puis la présentation (notes 13 et 18, choix 13B) ----
// « C'est une hermine. » : le nom courant entier, avec « un » ou « une »
function rdCest(e) { const n = e.nom_courant; return `C'est ${pe(e).elle === "il" ? "un" : "une"} ${n.charAt(0).toLowerCase() + n.slice(1)}.`; }
// Le nom arrive sur l'écran du dernier indice, sur la même photo : son étiquette, « C'est une hermine. » en grand, et la raison tirée du dernier
//   indice. La phrase reste juste si on s'est trompé. Les quatre manières de finir une piste : le détail touché (sa photo ne bouge pas, le rond
//   reste) · la voix · les deux indices · trouvé dès le premier (l'indice qui n'a pas servi se lit ici). Si l'écran montrait autre chose que
//   l'animal, sa photo vient en fondu dans le cadre.
function rdDenouement() {
  const { z, e } = rct, vue = z.indices[1], detail = z.maniere === "detail", son = z.maniere === "voix" && fichierSon(e) !== "NA";
  rct.neuf = !estReconnue(e);
  rctAuCarnet(e); rctComposer(); rctDit(rctIci(z.cle), rct.moment ? rct.moment.s : []); arreterCri();
  const titre = detail ? "La réponse" : rct.premier ? "L'autre indice" : "Le dernier indice", raison = detail ? z.trouve : vue.t;
  const fond = detail && rct.fondDetail && rctZone().querySelector(":scope > .rv-fond.toucher") ? { ...rct.fondDetail, nom: rctMaj(z.autre.noms[0]) } : rdLui();
  const dessiner = () => {
    if (!rct || rct.e !== e) return;
    if (rdMousse()) { rdReunir(raison, son, fond); return; }   // R804 : un écran de moins
    //   R693 (choix d'Aubin « 4B ») : « C'est une… » juste sous la photo, puis l'explication ; la photo de l'autre animal dessous, quand elle aide
    rctEcran(25, `<h1 class="rct-qg rd-cest">${echapper(rdCest(e))}</h1>${fiInfo(titre, `<p class="rct-dit">${echapper(raison)}</p>${son ? `<div class="rd-son">${boutonEcoute(fichierSon(e), { taille: "petit", texte: "Écouter" })}</div>` : ""}`)}`,
      "Faire connaissance", () => rctFondu(rdPresenter), fond);
    if (detail) rdMontrerAutre(raison);
    const ec = rctQ(".rd-son .ecoute"); if (ec) ec.onclick = ev => toucherEcoute(ev.currentTarget);
  };
  if (fond.genre === "toucher") dessiner(); else rdPretes([srcEcran(fond.src)]).then(dessiner);
}
// R693 : quand l'explication compare avec un autre animal et que sa photo montre bien le même détail, elle vient dessous, avec son nom. La liste a été
//   faite en regardant les 138 paires une à une (29/12/2026) ; dans le doute, la paire n'y est pas. « Espèce|l'autre », et parfois le début de l'explication
//   quand une autre phrase parle d'un détail que la photo ne montre pas. S'il reste trop peu de place, pas de seconde photo.
const RD_PAIRES = ["Aeschne bleue|Libellule déprimée", "Alouette des champs|Pipit farlouse", "Anguille européenne|Saumon atlantique", "Argiope frelon|Pisaure admirable", "Argiope frelon|Épeire diadème", "Bourdon terrestre|Abeille mellifère", "Bruant zizi|Bruant fou", "Caloptéryx vierge|Caloptéryx éclatant", "Chamois|Bouquetin des Alpes", "Chevesne|Vandoise", "Choucas des tours|Corbeau freux", "Choucas des tours|Pie bavarde", "Cloporte rugueux|Philoscie des mousses", "Corbeau freux|Fauvette grisette", "Coronelle lisse|Orvet fragile", "Coronelle lisse|Vipère péliade", "Couleuvre vipérine|Couleuvre helvétique", "Crapaud épineux|Crapaud calamite", "Criquet des pâtures|Decticelle cendrée|Vert ou brun", "Decticelle cendrée|Conocéphale gracieux", "Dolomède des marais|Argyronète", "Faucheux|Épeire diadème", "Fourmilion|Ascalaphe soufré", "Gazé|Fadet commun", "Gloméris|Cloporte des murs", "Gloméris|Iule à pattes blanches|Un fin liseré", "Grand capricorne|Lucane cerf-volant", "Grande sauterelle verte|Decticelle cendrée", "Hanneton commun|Hanneton foulon", "Hibou moyen-duc|Chouette hulotte", "Hippocampe moucheté|Saint-Pierre", "Hélice des bois|Escargot des haies", "Limace léopard|Limace cendrée", "Limnée tronquée|Grande limnée", "Lucane cerf-volant|Carabe à reflets dorés", "Martre des pins|Fouine", "Mésange huppée|Mésange noire", "Oreillard roux|Murin de Bechstein", "Paon-du-jour|Petite tortue", "Pennipatte bleuâtre|Agrion de Mercure", "Petit paon de nuit|Damier de la succise", "Petit-duc scops|Chevêche d'Athéna", "Petite biche|Géotrupe des bois", "Pic épeichette|Pic épeiche", "Pisaure admirable|Argiope frelon", "Pélodyte ponctué|Grenouille agile", "Robert-le-diable|Belle-Dame", "Rousserolle effarvatte|Cisticole des joncs", "Salamandre tachetée|Salamandre noire", "Scutigère véloce|Lithobie à pinces", "Soucoupe commune|Bouton commun", "Souris grise|Campagnol souterrain", "Souris grise|Surmulot", "Spatule blanche|Aigrette garzette", "Spirlin|Ablette", "Spirlin|Goujon commun", "Tircis|Bacchante", "Vautour percnoptère|Gypaète barbu", "Vulcain|Belle-Dame", "Zoropsis à pattes épineuses|Pisaure admirable", "Zoropsis à pattes épineuses|Épeire des fissures", "Écrevisse de Louisiane|Écrevisse signal", "Épeire des fissures|Mangore petite-bouteille", "Éphippigère des vignes|Œdipode turquoise"];
const RD_AUTRE_MIN = 116;
function rdMontrerAutre(raison) {
  const p = RD_PAIRES.map(x => x.split("|")).find(([a, b, d]) => a === rct.e.nom_courant && rdParleDe(raison, b) && (!d || raison.startsWith(d))), o = p && especeParNom(p[1]), c = rctQ(".rct-corps"), der = c.lastElementChild;
  if (!o || !der) return;
  const libre = c.getBoundingClientRect().bottom - der.getBoundingClientRect().bottom - 14; if (libre < RD_AUTRE_MIN) return;
  c.insertAdjacentHTML("beforeend", `<div class="rd-autre rd-cadre" style="height:${Math.min(libre, 230).toFixed(0)}px">${rctImg(photoEsp(o), "", "rd-ph")}<b class="rd-nom">${echapper(rctNom(o))}</b></div>`);
  rdPlacerNoms();
}
function rdParleDe(texte, nom) { const n = t => sansAccentMin(String(t)).replace(/[’‑]/g, m => m === "’" ? "'" : "-"), t = n(texte); return t.includes(n(nom)) || t.includes(n(nom).split(/[ -]/)[0]); }
// Le petit fait de la présentation (« Le saviez-vous ? ») : une phrase de l'onglet « moments », dans sa forme sans mois (« appris »). Jamais une
//   information de la piste ni du fait étonnant de la partie ; les cartes tirées ensuite ne la redisent pas (rctComposer). Aux retours : celle
//   qu'on a le moins vue, celles du mois d'abord. R657 : une phrase vraie pour tout un groupe (m.g, colonne « commun ») ne sort que s'il n'y a rien d'autre.
function rdMoments(z, mois, non, v) {   // les petits faits possibles : le moins vu d'abord, puis celui du mois
  const vus = v.petits || {};
  return z.moments.filter(m => !rctCroise(m.s, non)).sort((a, b) => (a.g || 0) - (b.g || 0) || (vus[a.s[0]] || 0) - (vus[b.s[0]] || 0) || (rctDans(b, mois) && !!b.m) - (rctDans(a, mois) && !!a.m));
}
// Les repères de la présentation : taille, poids, régime, où et quand le voir, dans cet ordre. Une donnée absente : la ligne disparaît.
//   R594 : ils viennent de l'onglet « presentation » de rencontres.xlsx (z.pres : { taille, poids, regime, ou } → { v, c, s, sc }) ; un repère qui
//   donnerait la réponse d'une question de la partie (même « sujet ») ne se montre pas (rdDonne). Sans cet onglet : la taille et le poids de la fiche.
const RD_REPERES = [["taille", "Taille"], ["poids", "Poids"], ["regime", "Régime"], ["ou", "Où, quand"]];
function rdDonne(sujets, file) {   // la partie demandera-t-elle cela ? (les cartes, le geste, les questions sur l'animal, le fait étonnant) ; file : une partie qu'on essaie (R657)
  if (!sujets || !sujets.length) return false;
  const dits = [...(file || rct.file).flatMap(p => p.t === "carte" ? rctDitCarte(p.c) : p.t === "pari" ? (p.p.d || p.p.s) : p.t === "geste" ? RCT_GESTE_SUJETS[rct.z.geste.g] : []), ...(rct.fait.d || rct.fait.s)];
  return rctCroise(sujets, dits);
}
// R657 (28/12/2026) : TROIS LIGNES AU MOINS. rctComposer essaie plusieurs tirages de cartes et garde celui qui cache le moins de repères ; s'il en
//   manque encore, une ligne « À reconnaître » (z.vu : [{ t, s }], onglet « reconnaitre »), si elle ne répond à rien dans la partie.
const RD_LIGNES = 3;
function rdReperes(file) {
  const { z, e } = rct, P = z.pres || {}, l = [];
  for (const [k, titre] of RD_REPERES) {
    let r = P[k];
    if (!r && !z.pres && (k === "taille" || k === "poids")) { const t = k === "taille" ? (typeof tailleRencontre === "function" && tailleRencontre(e)) : (typeof poidsRencontre === "function" && poidsRencontre(e)); if (t) r = { v: t.texte }; }
    if (!r || !r.v || rdDonne(r.s, file)) continue;
    l.push([titre, r.v, r.c && !rdDonne(r.sc, file) ? r.c : ""]);
  }
  for (const x of z.vu || []) if (l.length < RD_LIGNES && !rdDonne(x.s, file)) l.push([l.some(y => y[0] === "À reconnaître") ? "Voir aussi" : "À reconnaître", "", x.t]);
  return l;
}
// R692 (29/12/2026, choix d'Aubin « 3A ») : la fiche de présentation, une page claire à lignes. Critère : « On a envie de lire, et chaque information se
//   repère à son dessin. » Une ligne : le dessin à gauche, le texte à droite, le complément en petit. Un dessin de Code\Pictos seulement quand il dit la même
//   chose que TOUT le texte de la ligne (chaque morceau, entre les virgules et les « et », doit aller avec lui) et que la fiche de l'animal le confirme pour le
//   milieu ; sinon la ligne garde son petit titre. Le texte reste toujours ; avec un dessin, le titre est lu par les lecteurs d'écran.
const RD_PICTOS = {
  regime: [["coprophage", /bouse|crottin/], ["detritivore", /feuilles (mortes|pourries)|bois (mort|pourri)/], ["omnivore", /^de tout/], ["piscivore", /poisson|hareng|maquereau|sardine/],
    ["insectivore", /insect|mouch|moustique|fourmi|coleopt|carabe|hanneton|criquet|sauterelle|papillon|chenille|libellule|puceron|scarabee|blatte|guepe|abeille|araignee/],
    ["granivore", /graine|cereale|^grains/], ["herbivore", /herbe|feuille|^plante|algue|bourgeon|ecorce|graminee|jonc|roseau|ronce|bruyere|pousses/],
    ["carnivore", /betes mortes|animaux morts|campagnol|mulot|musaraigne|rongeur|souris|oiseau|lezard|orvet|charogne/]],
  ou: [["foret", /foret|\bbois\b(?! mort)|sous-bois|arbres|bosquet|clairiere|sapin/], ["rivieres_et_torrents", /riviere|ruisseau|torrent|fleuve|canaux/], ["mares_et_etangs", /mare\b|mares|etang/], ["lacs", /\blacs?\b/],
    ["marais", /marais|roselier|roseau/], ["mer_et_ocean", /\bmer\b|cotes|fonds de sable|\bvase\b|herbier|algue/], ["falaises_et_rochers", /falaise|rocher|gorge|paroi|corniche/], ["alpages_et_pelouses_d_altitude", /alpage|montagne|jusqu'a/],
    ["dunes_et_plages", /plage|dune/], ["estuaires_et_lagunes", /estuaire|lagune|vasiere|pres sales|\bbaies\b/], ["landes_et_coteaux_secs", /lande|coteau/], ["campagne_haies_et_jardins", /haie|jardin|champ|prairie|\bpres\b|village|maison|ferme|verger|campagne/]],
};
const RD_MILIEUX_FICHE = { "Jardins et campagne": "campagne_haies_et_jardins" };
function rdPicto(genre, texte, e) {
  const L = RD_PICTOS[genre]; if (!L) return "";
  const t = sansAccentMin(String(texte)).replace(/’/g, "'"), parts = t.split(/\s*[,;:]\s*|\s+et\s+|\s+ou\s+/).filter(Boolean), x = L.find(([, r]) => genre === "regime" && /^\^de tout/.test(r.source) ? r.test(t) : parts.every(p => r.test(p)));
  if (!x) return "";
  if (genre === "ou") { const m = e.milieu_principal; if (!m || (RD_MILIEUX_FICHE[m] || nomDeFichier(m)) !== x[0]) return ""; }
  return `Pictos/${genre === "ou" ? "milieu_principal" : "regime_alimentaire_type"}__${x[0]}.svg`;
}
// R804 : la fiche, en lignes ; en tête, la raison (et le cri, s'il y en a un). R806 : le nom est le titre de la fiche, sous la photo ; « C'est une hermine. » est lu par
//   les lecteurs d'écran. « Le saviez-vous ? » n'y est plus, sauf pour un animal dont la halte n'aurait rien d'autre de déjà lu (rctComposer, 85).
function rdFiche(raison, son, R, m) {
  return `<div class="rd-encart"><h1 class="rd-qui"><span class="sp-lu">${echapper(rdCest(rct.e))}</span><span aria-hidden="true">${echapper(rctMaj(rct.z.autre.noms[0]))}</span></h1><div class="rd-pourquoi"><p>${echapper(raison)}</p>${son ? `<div class="rd-son">${boutonEcoute(fichierSon(rct.e), { taille: "petit", texte: "Écouter" })}</div>` : ""}</div>
    ${R.length ? `<dl class="rd-liste">${R.map(rdLigne).join("")}</dl>` : ""}${m && !m.vide ? `<p class="rd-fait"><span class="fi-k">Le saviez-vous ?</span> ${echapper(m.a || rctPhraseMois(m))}</p>` : ""}</div>`;
}
function rdReunir(raison, son, fond) {
  rctEcran(28, rdFiche(raison, son, rdReperes(), rct.moment), "Continuer", rctProchain, fond);
  const ec = rctQ(".rd-son .ecoute"); if (ec) ec.onclick = ev => toucherEcoute(ev.currentTarget);
}
const RD_GENRES = { "Régime": "regime", "Où, quand": "ou" }, RD_COURTS = { "À reconnaître": "Repère", "Voir aussi": "Et aussi" };
const rdLigne = ([k, v, c]) => { const p = v && rdPicto(RD_GENRES[k], v, rct.e), titre = RD_COURTS[k] || k; return `<div><dt${p ? "" : ` class="rd-mot"`}>${p ? `<img src="${p}" alt=""><span class="sp-lu">${titre}</span>` : titre}</dt><dd>${v ? `<b>${echapper(v)}</b>` : ""}${c ? `<small${v ? "" : ` class="rd-vu"`}>${echapper(c)}</small>` : ""}</dd></div>`; };
function rdPresenter() {
  const { z } = rct, m = rct.moment, R = rdReperes();
  rctEcran(28, `<div class="rd-encart"><h1 class="rd-qui">${echapper(rctMaj(z.autre.noms[0]))}</h1>${R.length ? `<dl class="rd-liste">${R.map(rdLigne).join("")}</dl>` : ""}
    ${m && !m.vide ? `<p class="rd-fait"><span class="fi-k">Le saviez-vous ?</span> ${echapper(m.a || rctPhraseMois(m))}</p>` : ""}</div>`, "Continuer", rctProchain, { ...rdLui(), nom: "" });   // R651 : le nom n'est écrit qu'une fois, en titre
}
// ---- R691 (29/12/2026, choix d'Aubin « 2B ») : « l'un ou l'autre », on touche la bonne photo ----
// Critère : « On voit les deux animaux, et on comprend tout de suite où appuyer. » L'indice, la question, puis les deux photos l'une au-dessus de
//   l'autre, en largeur, le nom complet sur chacune : ce sont les deux boutons. Toujours les deux photos, dans tous les lieux. (Remplace R653 : deux
//   moitiés, un rond « ou », les noms en boutons ; et la règle qui les cachait quand la phrase parle du corps.) Une carte dont la réponse se lirait
//   d'elle-même sur les photos (c.p) n'est plus tirée (rctComposer).
// Le point de la photo à garder en largeur. Les 442 photos regardées en planche le 29/12/2026, au plus large (2,15 pour 1) : le milieu convient, sauf pour
//   celles de RD_TETE (la tête serait coupée : le point des vignettes, 18) et les quelques-unes de RD_LARGE.
const RD_TETE = new Set(`alouette_des_champs anax_empereur autour_des_palombes becassine_des_marais bouscarle_de_cetti bruant_des_roseaux bruant_jaune bruant_ortolan bruant_zizi buse_variable caille_des_bles campagnol_des_champs cheveche_d_athena chevreuil choucas_des_tours chouette_hulotte cigogne_noire cistude_d_europe conocephale_gracieux corbeau_freux_3 cordulegastre_annele couleuvre_verte_et_jaune courlis_cendre crave_a_bec_rouge echasse_blanche ecrevisse_americaine epervier_d_europe epervier_d_europe_3 faucon_pelerin fourmilion gardon goeland_argente goeland_brun goeland_marin grand_dauphin grand_duc_d_europe grand_rhinolophe gremille grive_musicienne grue_cendree gypaete_barbu martin_pecheur_d_europe martinet_a_ventre_blanc martinet_noir mesange_bleue mesange_charbonniere milan_noir molosse_de_cestoni mouflon_mediterraneen murin_a_oreilles_echancrees perdrix_rouge petit_duc_scops petit_gravelot pic_epeiche pic_mar pie_grieche_ecorcheur pigeon_biset pigeon_ramier pipistrelle_commune pipit_spioncelle rainette_meridionale rhinolophe_euryale roitelet_a_triple_bandeau rosalie_des_alpes rossignol_philomele rousserolle_turdoide sanglier seps_strie serotine_bicolore serotine_de_nilsson sterne_naine tanche tarier_patre tortue_de_floride vandoise vautour_percnoptere`.split(" "));
const RD_LARGE = { cerf_elaphe: 12, belle_dame: 20, serotine_commune: 95, limace_cendree: 90, cuivre_commun: 80, hibou_moyen_duc: 5, pieride_du_chou: 25, grand_capricorne: 10, lycose_radiee: 25, faucon_crecerelle: 6, grand_sylvain: 70, hippocampe_mouchete: 25, bondree_apivore: 50 };
function rdLargeur(src) { const f = String(src).split("/").pop(), n = f.replace(/\.jpg$/, ""), c = typeof CADRAGE !== "undefined" && CADRAGE[f]; return n in RD_LARGE ? `50% ${RD_LARGE[n]}%` : RD_TETE.has(n) && c ? `${c[0]}% ${c[1]}%` : "50% 50%"; }
const rdCarte = (e, src, i) => `<button type="button" data-i="${i}">${rctImg(src, "", "rd-demi").replace("<img ", `<img style="object-position:${rdLargeur(src)}" `)}<b class="rd-nom">${echapper(rctNom(e))}</b></button>`;
const rdCartes = l => `<div class="rct-deux rd-cartes">${l.map(([e, src, i]) => rdCarte(e, src, i)).join("")}</div>`;

// ---- R654 (choix d'Aubin « 4B ») : la dernière page, une page du carnet, sur papier ----
// Critère : « En un écran, sans défiler, on voit que l'animal est dans le carnet, et ce qu'on a appris. »
//   Le bilan ne reprend que ce que la rencontre a montré, et seulement sur l'animal du jour : le repère de la piste, le fait étonnant, ce que le lieu change
//   (z.protection). Jamais une carte : elle peut parler de l'autre animal.
function rdFin(src, lignes, chemin, bouton, action) {
  const { z, e, neuf, milieu } = rct, voix = fichierSon(e) !== "NA" && (z.maniere === "voix" || (/g/.test(milieu || "") && z.geste && z.geste.g === "voix"));
  rctEcran(100, `<div class="rd-papier">${rctImg(src, e.nom_courant, "rd-tirage")}<p class="fi-k">${neuf ? "Nouvelle page de votre carnet" : "Déjà dans votre carnet"}</p>
    <div class="rd-tete-page"><h1 class="rct-titre">${echapper(rctNom(e))}</h1>${voix ? boutonEcoute(fichierSon(e), { taille: "petit", texte: "Écouter" }) : ""}</div>
    <dl class="rd-bilan">${lignes.map(([k, t]) => `<div><dt>${echapper(k)}</dt><dd>${echapper(t)}</dd></div>`).join("")}</dl>${chemin}</div>`, bouton, action, { src: "", genre: "nu", cle: "papier" });
  const pa = rctQ(".rd-papier"), tenir = () => { if (!pa || !pa.isConnected) return;
    const h = pa.querySelector(".rct-titre"); if (rdMousse()) { h.style.fontSize = ""; let t = parseFloat(getComputedStyle(h).fontSize); while (t > 22 && h.offsetHeight > t * 1.12 * 2 + 3) h.style.fontSize = --t + "px"; }   // R804 : deux lignes au plus
    rvTenir(); };   // R785 : mesurée avant que ses photos soient en place, la page débordait de 14 points à 360 × 640 : remesurée une fois posée
  if (pa) { requestAnimationFrame(tenir); pa.querySelectorAll("img").forEach(i => { if (!i.complete) i.addEventListener("load", tenir, { once: true }); }); }
  const b = rctQ(".rd-papier .ecoute"); if (b) b.onclick = ev => toucherEcoute(ev.currentTarget);
}
window.addEventListener("resize", () => { rdMesurer(); rdPlacerNoms(); });
// R597 : la photo qui reste d'un écran à l'autre ne rejoue pas son fondu d'arrivée (elle s'assombrissait un instant à chaque passage).
//   Une fois arrivée, elle est « posée » (style.css : plus d'animation) ; une autre photo est un autre élément, qui arrive en fondu comme avant.
document.addEventListener("animationend", e => { const c = e.target && e.target.classList; if (e.animationName === "rct-aube" && c && c.contains("rv-fond") && rdOui()) c.add("pose"); }, true);
