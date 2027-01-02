// ==================================================================
// 90. LA RENCONTRE, PLUS VIVANTE (étape R552, 26/12/2026 ; choix d'Aubin « 1A · 2A · 3A · 4A » ; fiche prompt_rencontre_vivante_code.md)
//   Critère : « Dès le premier écran, on sent qu'on est dehors, au bord du ruisseau ou dans la nuit. L'écran est rempli, il répond quand
//   on le touche, et deux rencontres n'ont pas la même allure. Pas un mot de plus à lire qu'aujourd'hui. »
//   • Le décor : la photo du milieu (colonnes « decor » et « teinte » de rencontres.xlsx) sur les trois quarts hauts, l'indice en grand
//     dessus, la question et les réponses en bas. Le fait étonnant et la fin ont l'animal en haut. Même aspect le jour et la nuit.
//   • Photos ou noms, la règle d'Aubin : « quand il y a des questions qui doivent amener à la réflexion avec des indices sur le physique de
//     l'animal, les photos, faut les éviter ». La colonne « physique » (ph dans rencontres.js) le dit : des noms, puis les photos après la réponse.
//   • Le mouvement : la photo avance très lentement, les réponses se posent une à une, une onde part du doigt quand c'est juste.
//   R560 : une carte ne montre plus de photo, ni avant ni après la réponse (la question d'après peut parler du corps des deux mêmes animaux).
//   Ce fichier porte l'habit ; le déroulé reste dans 85_rencontre.js, qui l'appelle quand rvOui() est vrai.
//   Éteint (RENCONTRE_VIVANTE = false), ou sans décor dans le classeur : la rencontre d'avant.
//   R566 (26/12/2026 au soir, choix d'Aubin « 1A » ; fiche prompt_retours_26-12-soir_2_code.md) : LA FICHE. Sa règle : « Il faut vraiment qu'il y
//     ait une place pour l'information, une place pour la question, une place pour les réponses, que ce soit plus clair. »
//     La photo en haut, claire, sans texte dessus (seulement la flèche et l'avancée) ; dessous, une fiche vert forêt, aussi haute que son
//     contenu : l'information dans son encadré (fiInfo), la question en grand, les réponses, un bouton par ligne. Un seul composant (rvPoser)
//     pour la rencontre, la halte, le quizz, l'espèce rare et le cap Fréhel. Une image d'indice prend la place de la photo, jamais celle de
//     l'information. La photo descend jusqu'à la fiche (rvCaler) : plus de bande sombre ni de vide.
// ==================================================================
let RENCONTRE_VIVANTE = true;
const RV_AVANCE = true;   // la photo avance ; false : elle reste fixe (Aubin a refusé un zoom « plein d'à-coups » le 04/12)
let RV_JUSTE = 900;       // le temps de voir la réponse marquée avant l'écran suivant ; le même partout (R574) ; 0 dans les contrôles : tout de suite
const RV_TARDE = 500;     // la photo d'après n'est pas encore décodée : on l'attend une demi-seconde au plus, puis le paysage reste
function reglerRencontreVivante(oui) { RENCONTRE_VIVANTE = !!oui; }
const rvPour = z => RENCONTRE_VIVANTE && !!(z && z.decor);
const rvOui = () => !!rct && rvPour(rct.z);
// R566, la fiche : l'encadré de l'information (un petit titre, puis le texte, le son, l'explication de la réponse d'avant)
const fiInfo = (k, html, cl) => `<div class="fi-info${cl ? " " + cl : ""}">${k ? `<p class="fi-k">${echapper(k)}</p>` : ""}${html || ""}</div>`;
// Une phrase qui mélange l'indice et la question : [l'information, la question]. « Il gèle depuis des jours. Que fait la loutre ? »
function fiCouper(t) { const m = /^(.*[.!…»])\s+([^.!?…»]*\?)$/s.exec(String(t || "").trim()); return m ? [m[1], m[2]] : ["", String(t || "").trim()]; }
// Le bouton du son, dans l'information : écouter, et « Pas de son ? » qui l'écrit
const fiSon = (son, dit, lien) => `<div class="rct-ecoute fi-son">${boutonEcoute(son, { taille: "moyen", texte: "Écouter" })}<span><b>${echapper(dit)}</b>${lien || ""}</span></div>`;
const rvDeux = (haut, bas) => haut + bas;   // d'avant R566 : la fiche range elle-même l'information, la question et les réponses
const rvPause = ms => rvOui() ? RV_JUSTE : ms;
function rvPhotosDe(z) { return rvPour(z) ? [z.decor, rctPetite(z.decor)] : []; }

// La scène (R554 : partagée avec le quizz, 87, et l'espèce rare, 88) : une photo derrière, l'en-tête et le texte devant.
//   f : { src, genre : « decor » (un paysage), « animal » (en haut), « indice » (une image d'indice), « cadre » (un morceau de photo, net, sur un
//   paysage), « plein » (R561 : la photo du lieu sur tout l'écran, voilée ; la main et la fin du quizz, l'espèce rare) ou « nu » (pas de photo derrière), dessous (le paysage sous un cadre), cadres [avant, après], teinte, vue { x, y, k } }.
//   Le même fond reste en place d'un écran à l'autre : la photo continue d'avancer, sans repartir.
//   R566 : « toucher » (la photo qu'on touche, f.ratio, f.zone, f.doigt : rvCadrerToucher) et « libre » (f.html : le site, 89) ; f.objet : un dessin posé sur la photo (une empreinte).
const rvCleFond = f => [f.genre, f.src, f.vue ? [f.vue.x, f.vue.y, f.vue.k].join() : "", f.cle || ""].join("|");
// R651 : l'avancée a la même forme partout (la rencontre, le quizz, l'espèce rare, le site) : une barre verte continue
const rvBarre = (pc, quoi, dit) => `<div class="rct-barre" role="progressbar" aria-label="${quoi || "Avancée"}" aria-valuenow="${Math.round(pc)}" aria-valuemin="0" aria-valuemax="100"${dit ? ` aria-valuetext="${dit}"` : ""}><i style="width:${pc}%"></i></div>`;
function rvHtmlFond(f) {
  if (f.genre === "toucher") return `<div class="rv-fond toucher" data-cle="${rvCleFond(f)}"${rdOui() ? "" : ` style="background-image:url('${rctPetite(f.src)}')"`}><button type="button" class="rct-photo" aria-label="La photo : touchez le détail"><span class="rct-zoom"><img class="rct-ph" src="${f.gros || f.src}" alt=""></span></button>${f.doigt ? `<span class="rct-doigt" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M16 21V8a3 3 0 0 1 6 0v9l8 2.500a4 4 0 0 1 2.800 4.500l-1.300 7a5 5 0 0 1-5 4h-6.500a6 6 0 0 1-4.600-2.200L9 25.500a2.700 2.700 0 0 1 4-3.600z"/></svg></span>` : ""}</div>`;
  if (f.genre === "libre") return `<div class="rv-fond libre" data-cle="${rvCleFond(f)}">${f.html}</div>`;
  const paysage = f.genre === "cadre" ? rvFlou(f.dessous) : f.genre === "decor" || f.genre === "plein" ? rctPetite(f.src) : "", v = f.vue;   // la miniature, en attendant ; derrière un gros plan, le paysage flou
  // R578 (choix d'Aubin « 1A ») : le gros plan est dans un rond, comme dans des jumelles ; la grande version de la photo (f.gros) quand elle existe
  const place = f.genre === "plein" && typeof flPosPhoto === "function" ? flPosPhoto(f.src) : "";
  const image = f.genre === "nu" ? "" : f.genre === "cadre" ? `<span class="rv-jumelles"><img src="${f.gros || f.src}" alt="" style="${rctCadre(f.cadres[0])}"></span>`
    : v ? `<div class="rv-vue" style="transform:scale(${v.k});transform-origin:${v.x}% ${v.y}%">${rctImg(f.src, "", "rv-ph").replace("<img ", `<img style="object-position:${v.x}% ${v.y}%" `)}</div>` : rctImg(f.src, "", "rv-ph").replace("<img ", place ? `<img style="object-position:${place}" ` : "<img ");
  return `<div class="rv-fond ${f.genre}${RV_AVANCE && !rdOui() && f.genre !== "nu" ? " avance" : ""}" data-cle="${rvCleFond(f)}" aria-hidden="true"${paysage && !v ? ` style="background-image:url('${paysage}')"` : ""}>${image}</div>`;
}
// Le paysage flou, préparé d'avance (Images/Paysages/flou, gen_gros_plans.py) : jamais calculé par le téléphone
const rvFlou = src => String(src || "").replace(/^(Images\/Paysages\/)(?:mini\/)?([^/]+)$/, "$1flou/$2");
// R588 : pied, le bouton du bas, posé AVANT le premier calage (avant : ajouté après, la fiche montait et recouvrait le bas de la photo, environ 86 points)
function rvPoser(f, tete, html, quitter, nom, pied) {
  const v = rctZone(), vu = v.querySelector(":scope > .rv-fond");
  if (!v.classList.contains("vivant") || !vu || vu.dataset.cle !== rvCleFond(f)) {
    const ancien = rdOui() && vu && v.classList.contains("vivant") && v.querySelector(":scope > .rv-scene") ? rdGarder(vu) : null;   // R591 : l'autre photo vient en fondu, au même endroit
    if (ancien) ancien.insertAdjacentHTML("afterend", rvHtmlFond(f));
    else { [...v.childNodes].forEach(n => { if (!(rdMousse() && n.className === "rd-lueur")) n.remove(); }); v.insertAdjacentHTML("beforeend", `${rvHtmlFond(f)}<div class="rv-scene"></div>`); }   // R804 : la lumière du fond reste, pour se fondre dans la suivante
    if (f.genre === "cadre" && f.cadres[1]) requestAnimationFrame(() => requestAnimationFrame(() => { const i = v.querySelector(".rv-fond.cadre img"); if (i) i.style.cssText = rctCadre(f.cadres[1]); }));   // la vue se déplace sur l'autre détail
  }
  v.classList.remove("noir"); v.classList.add("vivant"); v.classList.toggle("rd", rdOui()); v.classList.toggle("mousse", rdHabit()); v.classList.toggle("habit", rdHabit() && !rdMousse()); v.classList.remove("rd-duo"); v.dataset.teinte = f.teinte || "";
  const fo = v.querySelector(":scope > .rv-fond"); fo.rvF = f; rdLueur(f);
  // R566 : la photo, puis la fiche (le texte et le bouton du bas). « plein » (la main et la fin du quizz) : pas de fiche, le texte sur la photo voilée
  rctQ(".rv-scene").innerHTML = `<div class="rct-tete"><button type="button" id="rct-quitter" aria-label="Quitter ${nom}">←</button>${tete}</div>
    <div class="rv-air${f.objet ? " voile" : ""}">${f.objet || ""}</div><div class="rv-fiche${f.genre === "plein" ? " nue" : ""}"><div class="rct-corps" aria-live="polite">${html}</div><div class="rct-pied">${pied || ""}</div></div>`;
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) quitter(); };
  if (rdOui()) { const P = rdPartie(); v.style.setProperty("--rd-k", ((P && P.k) || 1).toFixed(3)); }   // R690 : la hauteur de la photo, la même pendant toute la partie
  if (rvGuet) { rvGuet.disconnect(); rvGuet.observe(rctQ(".rv-fiche")); }
  if (rdOui()) rdEtiquette(f.nom);
  rvTenir();
}
// La photo descend jusqu'à la fiche (un peu dessous : ses coins sont ronds). Sur un même écran, elle ne rétrécit jamais (la fiche qui grandit
//   la recouvre, rien ne se recadre) ; elle ne s'agrandit que si la fiche rapetisse. Un nouvel écran repart de la hauteur de sa fiche.
const RV_SOUS = 24;
function rvCaler(neuf) {
  const v = rctZone(), fi = v && v.querySelector(".rv-fiche"); if (!fi) return;
  if (fi.classList.contains("nue")) { v.style.removeProperty("--rv-h"); return; }
  if (rdOui()) { v.style.removeProperty("--rv-h"); if (neuf) { rdCadrerToucher(); if (typeof spCadrer === "function") { spCadrer(); spPlacer(); } } return; }   // R591 : le cadre est fixe, la photo ne suit plus la fiche
  const h = Math.round(fi.getBoundingClientRect().top - v.getBoundingClientRect().top) + RV_SOUS, a = parseFloat(v.style.getPropertyValue("--rv-h")) || 0;
  if (neuf || h > a) { v.style.setProperty("--rv-h", h + "px"); rvCadrerToucher(); if (typeof spCadrer === "function") { spCadrer(); spPlacer(); } }
}
const rvGuet = typeof ResizeObserver === "function" ? new ResizeObserver(() => rvCaler(false)) : null;
// La photo qu'on touche (R568 : « Du bout du doigt », et le détail de la rencontre) : elle remplit la place de la photo, et l'endroit à toucher
//   est toujours entier dans le cadre, jamais sous la flèche, l'onglet de l'essai ni la fiche. La zone suit le recadrage : on mesure le toucher
//   sur l'image entière (.rct-zoom), pas sur le cadre.
const RV_AGRANDI = 2;   // R575 : une photo n'est jamais agrandie plus de deux fois (gen_rencontres.py contrôle les gros plans avec la même valeur)
function rvPlaceToucher(W, H, r, zone, interdits, bas, large) {   // la place de l'image (x, y, w, h) dans un cadre W × H ; interdits : des rectangles [g, h, d, b] ; large : la largeur à ne pas dépasser
  const [zg, zh, zd, zb] = zone; let w = Math.max(W, Math.min(H * r, large || Infinity)), h = w / r;
  const k = Math.min(1, (W - 12) / (w * (zd - zg) / 100), (bas - 12) / (h * (zb - zh) / 100)); w *= k; h *= k;   // une zone plus grande que la place : la photo réduit
  const xs = w <= W ? [(W - w) / 2] : [], ys = [];
  for (let x = W - w; w > W && x <= 0; x += 3) xs.push(x);
  for (let y = Math.min(0, bas - h); y <= Math.max(0, bas - h) + 90; y += 3) ys.push(y);
  let mieux = null;
  for (const x of xs) for (const y of ys) {
    const g = x + w * zg / 100, d = x + w * zd / 100, t = y + h * zh / 100, b = y + h * zb / 100;
    const hors = Math.max(0, 6 - g) + Math.max(0, d - (W - 6)) + Math.max(0, 6 - t) + Math.max(0, b - (bas - 6));
    const sous = interdits.some(([ig, ih, id, ib]) => g < id + 6 && d > ig - 6 && t < ib + 6 && b > ih - 6) ? 1 : 0;
    const vide = Math.max(0, y) + Math.max(0, bas - (y + h));   // une bande sans photo, en haut ou en bas
    const cout = 1e7 * (hors > 0) + 1e4 * hors + 1e6 * sous + 40 * vide + Math.abs((g + d) / 2 - W / 2) + Math.abs((t + b) / 2 - (bas + 50) / 2) + (h < bas ? 20 * Math.abs(y - (bas - h) / 2) : 0);   // R575 : une photo plus petite que sa place se pose au milieu
    if (!mieux || cout < mieux.cout) mieux = { cout, x, y, w, h, sous, hors };
  }
  return mieux;
}
function rvCadrerToucher() {
  if (rdOui()) { rdCadrerToucher(); return; }
  const v = rctZone(), fo = v && v.querySelector(":scope > .rv-fond.toucher"), zo = fo && fo.querySelector(".rct-zoom"), f = fo && fo.rvF; if (!zo || !f) return;
  const c = fo.getBoundingClientRect(), W = c.width, H = c.height, bas = H - RV_SOUS;
  const interdits = [document.getElementById("rct-quitter"), document.getElementById("essai-bandeau")].filter(n => n && n.offsetParent).map(n => { const r = n.getBoundingClientRect(); return [r.left - c.left, r.top - c.top, r.right - c.left, r.bottom - c.top]; });
  const p = rvPlaceToucher(W, H, f.ratio, f.zone, interdits, bas, f.px ? RV_AGRANDI * f.px / (window.devicePixelRatio || 1) : 0); if (!p) return;
  zo.style.cssText = `left:${p.x.toFixed(1)}px;top:${p.y.toFixed(1)}px;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px`;
  fo.classList.toggle("bande", p.h < bas - 1);   // R575 : pas de copie floue autour d'une photo qu'on n'agrandit pas plus (style.css)
  const d = fo.querySelector(".rct-doigt");   // le doigt montre le geste, jamais au bon endroit
  if (d) { const zx = p.x + p.w * (f.zone[0] + f.zone[2]) / 200, zy = p.y + p.h * (f.zone[1] + f.zone[3]) / 200; d.style.left = (zx < W / 2 ? W * .74 : W * .26) + "px"; d.style.top = (zy < (bas + 60) / 2 ? bas * .7 : 60 + bas * .22) + "px"; }
}
// La photo de l'animal prend doucement la place du décor, sans toucher au texte (R554 : après une réponse)
//   R564, l'à-coup : le paysage, plus haut que la photo (74 % de l'écran contre 56 %), était retiré d'un coup au bout d'une demi-seconde :
//   sa bande du bas disparaissait net. Maintenant la photo vient en fondu par-dessus, le paysage reste dessous jusqu'au bout, puis s'efface
//   lui aussi en fondu. Seulement « opacity ».
const RV_PHOTO = 450;   // le fondu de la photo (rct-aube, style.css)
function rvChanger(src) {
  const f = rctZone().querySelector(":scope > .rv-fond"); if (!f) return;
  f.dataset.cle = ""; f.insertAdjacentHTML("afterend", rvHtmlFond({ src, genre: "animal" }));
  if (rctCalme() || !f.animate) { f.remove(); return; }
  setTimeout(() => { if (f.isConnected) f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => f.remove(), () => f.remove()); }, RV_PHOTO);
}
// R574 (26/12/2026 dans la nuit, retours d'Aubin, notes 19 et 24) : LA VALIDATION, une seule pour tous les écrans à réponses de l'essai
//   (la rencontre, le quizz, l'espèce rare, le site). Le modèle est celui du site (R564) : la réponse se marque (case verte qui se soulève, coche,
//   onde du doigt, son), elle se voit 0,9 s, puis l'écran suivant vient dans UN SEUL fondu ; un toucher passe plus vite. Une erreur suit le même
//   rythme, sans vert ni onde. « Moins d'animations » : le même temps, rien ne bouge, pas de fondu.
//   L'écran qui appelle marque sa réponse et joue le son ; ici : le temps, le toucher, le fondu.
//   vivante() : la partie et l'écran sont-ils encore là ? · suite(prete) : dessiner l'écran suivant · images : celles que la suite montre, décodées
//   pendant l'attente ; pas prêtes au bout de RV_TARDE, la suite se dessine sans elles (prete = false) et tard() est appelé quand elles arrivent.
let rvValidations = 0, rvFondus = 0;   // pour les contrôles : combien de validations, combien de fondus
function rvValider(vivante, suite, images, tard) {
  const l = (images || []).filter(Boolean); let prete = !l.length, dessine = false;
  rvValidations++;
  const p = prete ? Promise.resolve() : (rctCharger(l), Promise.all(l.map(s => { const i = rctImages.get(s); return i && i.decode ? i.decode() : Promise.reject(); })).then(() => { prete = true; if (dessine && tard && vivante()) tard(); }, () => {}));
  const dessiner = () => { dessine = true; suite(prete); };
  if (!RV_JUSTE) { dessiner(); return; }
  rctInstant(RV_JUSTE, vivante, () => {
    const aller = () => { if (vivante()) { rvFondus++; rctFondu(() => { if (vivante()) dessiner(); }); } };
    if (prete) aller(); else Promise.race([p, new Promise(r => setTimeout(r, RV_TARDE))]).then(aller);
  });
}
// La photo d'après prend la place du fond, d'un coup : à appeler dans le dessin de la suite, pour que la photo et la fiche changent dans le même fondu
function rvRemplacer(src) { const f = rctZone().querySelector(":scope > .rv-fond"); if (!f) return; f.insertAdjacentHTML("afterend", rvHtmlFond({ src, genre: "animal" })); f.remove(); }
// Un écran de la rencontre. fond : rien (le décor), ou { src, genre, cadres }
function rvEcran(pc, html, bouton, action, fond) {
  arreterCri();
  rct.pcVu = pc;
  const z = rct.z;
  rvPoser(fond ? { ...fond, dessous: z.decor } : { src: z.decor, genre: "decor", teinte: z.teinte }, rvBarre(pc), html, rctQuitter, "la rencontre", bouton ? rctHtmlSuite(bouton) : "");
  if (bouton) rctSuite(bouton, action, true);
  rctEnsemble(rctQ(".rct-corps"));
}
function rvEteindre() { const v = rctZone(); if (v) { v.classList.remove("vivant", "rd", "rd-duo", "mousse", "habit"); const l = v.querySelector(":scope > .rd-lueur"); if (l) l.remove(); delete v.dataset.teinte; } }
// Tout tient sans défiler, même sur un petit téléphone : l'indice réduit d'abord, puis les photos, puis les réponses
const RV_CRANS = 6;
function rvTenir() {
  const v = rctZone(), c = v && v.classList.contains("vivant") && v.querySelector(".rct-corps"); if (!c) return;
  const rd = rdOui();
  let n = +v.dataset.serre || 0; if (!c.dataset.vu) { const Q = rct || (rdHabit() && rdPartie()); n = rd && Q && Q.serre && !c.querySelector(".rd-papier") ? Q.serre : 0;   // R654 : la feuille de fin a sa propre taille
    c.dataset.vu = "1"; }   // un nouvel écran repart de la grande taille ; ensuite, on ne regrandit pas
  v.dataset.serre = n;
  const neuf = c.dataset.cale !== "1"; c.dataset.cale = "1";
  const fi = v.querySelector(".rv-fiche"), haute = !!c.querySelector(".rn-ecrit"), nue = !fi || fi.classList.contains("nue"), b = c.querySelector(".rv-bas");   // haute : le nom à écrire, en haut de l'écran pour rester au-dessus du clavier
  //   R566 : la photo garde au moins 30 % de la hauteur ; sinon le texte réduit d'abord (style.css, data-serre). R565 : la réserve du bas reste entière.
  const trop = () => nue ? b && b.offsetTop + b.offsetHeight + (parseFloat(getComputedStyle(c).paddingBottom) || 8) - 2 > c.clientHeight
    : rd ? c.scrollHeight > c.clientHeight + 1 : (!haute && fi.getBoundingClientRect().top - v.getBoundingClientRect().top < Math.max(RV_PHOTO_MIN * v.clientHeight, 96)) || c.scrollHeight > c.clientHeight + 1;
  //   R690 : la photo réduit d'abord, le texte ensuite ; pas d'image au-dessus de la fiche (les deux photos à toucher, la feuille de fin) : le texte
  const P = rd && !nue && rdPartie(), air = P && !c.querySelector(".rd-papier, .rd-cartes, .rd-second, .rn-ecrit");
  const photo = min => { if (air) while ((P.k || 1) > min + .001 && trop()) rdPhotoK(Math.max(min, (P.k || 1) - RD_K_PAS)); };
  if (rdHabit() && air) for (const [cran, min] of RD_PALIERS) { while (n < cran && trop()) v.dataset.serre = ++n; photo(Math.max(min, P.kmin || 0)); }   // R804 : la photo jusqu'à 70 %, puis le texte, puis la photo
  if (air) while ((P.k || 1) > rdKMin() && trop()) rdPhotoK(Math.max(rdKMin(), (P.k || 1) - RD_K_PAS));
  while (n < RV_CRANS && trop()) v.dataset.serre = ++n;
  if (air) while ((P.k || 1) > .4 && trop()) rdPhotoK(Math.max(.4, (P.k || 1) - RD_K_PAS));   // R690 : le texte est au plus petit et déborde encore (petit téléphone) : la photo cède, rien ne défile
  if (rd && !rct && !nue && air && rdHabit()) P.serre = Math.max(P.serre || 0, n);   // R809
  if (rd && rct && !nue) rct.serre = Math.max(rct.serre || 0, n);   // R591 : la taille du texte ne change pas d'un écran à l'autre d'une rencontre
  rvCaler(neuf);
}
const RV_PHOTO_MIN = .3;
// L'onde part du doigt ; au clavier, du milieu de la case
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("#vue-rct :is(.rct-rep, .rct-deux button)"); if (!b || !ev.detail) return;
  const r = b.getBoundingClientRect(); b.style.setProperty("--x", `${ev.clientX - r.left}px`); b.style.setProperty("--y", `${ev.clientY - r.top}px`);
}, true);
window.addEventListener("resize", () => { const c = rctZone() && rctZone().querySelector(".rct-corps"); if (c) { delete c.dataset.vu; delete c.dataset.cale; rvTenir(); } });
