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

// ---- R591 : le cadre ----
// La photo d'avant reste dessous le temps du fondu de la nouvelle (au même endroit, même taille) ; puis elle s'en va. Elle n'est plus « .rv-fond » :
//   tout ce qui cherche la photo en cours trouve la nouvelle.
let RD_FONDU = 450;   // le fondu d'une photo (rct-aube, style.css)
function rdGarder(vu) {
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
  const b = f.querySelector(":scope > .rd-nom"); if (b && b.textContent === (nom || "")) return;
  if (b) b.remove();
  if (nom) f.insertAdjacentHTML("beforeend", `<b class="rd-nom">${echapper(nom)}</b>`);
  rdPlacerNoms();
}
// R651 : l'étiquette est toujours DANS la photo. Une photo entière d'un autre format laisse une bande unie de chaque côté : l'étiquette suit le bord de l'image.
function rdPlacerNoms() {
  const v = rctZone(); if (!v || !v.classList.contains("rd")) return;
  for (const c of v.querySelectorAll(":scope > .rv-fond.animal, :scope > .rv-fond.indice, .rd-cadre")) {
    const i = c.querySelector("img"); if (!i) continue;
    const poser = () => { const W = c.clientWidth, H = c.clientHeight, r = i.naturalWidth / i.naturalHeight; if (!r || !W) return; c.style.setProperty("--rd-bx", Math.max(0, (W - H * r) / 2).toFixed(1) + "px"); c.style.setProperty("--rd-by", Math.max(0, (H - W / r) / 2).toFixed(1) + "px"); };
    if (i.complete && i.naturalWidth) poser(); else i.addEventListener("load", poser, { once: true });
  }
}
// R598 : les photos à toucher où la main, dans son coin habituel, tomberait sur l'animal : un autre coin (« hd », « hg », « bd », « bg »). Les cinq photos de l'essai ont été regardées le 27/12/2026.
const RD_MAINS = { "Hermine": "hd" };
// La photo à toucher : entière dans le cadre, jamais agrandie au-delà de sa place, jamais coupée
function rdCadrerToucher() {
  const v = rctZone(), fo = v && v.querySelector(":scope > .rv-fond.toucher"), zo = fo && fo.querySelector(".rct-zoom"), f = fo && fo.rvF; if (!zo || !f) return;
  const W = fo.clientWidth, H = fo.clientHeight, w = Math.min(W, H * f.ratio), h = w / f.ratio, x = (W - w) / 2, y = (H - h) / 2;
  zo.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;
  const d = fo.querySelector(".rct-doigt");   // le doigt montre le geste, jamais au bon endroit
  //   R598 (4A) : dans un coin de la photo, celui d'en haut le plus loin du détail (RD_MAINS le règle pour une photo où il tomberait sur l'animal) ; à droite, il reste au-dessus de l'onglet « Essai »
  if (d) { const zx = x + w * (f.zone[0] + f.zone[2]) / 200, zy = y + h * (f.zone[1] + f.zone[3]) / 200, c = (rct && RD_MAINS[rct.e.nom_courant]) || ((zy < H * .3 ? "b" : "h") + (zx < W / 2 ? "d" : "g"));
    d.style.left = (c[1] === "d" ? x + w - 62 : x + 46) + "px"; d.style.top = (c[0] === "h" ? y + 44 : y + h - 44) + "px"; }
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
// R598 (27/12/2026, choix d'Aubin « 1A ») : l'encadré a la taille de son texte ; la question et les réponses sont en bas (style.css), et ne
//   bougent pas quand la réponse arrive : l'encadré grandit vers le bas, dans le vide. Cette fonction ne garde donc plus de place à l'écran ;
//   elle vérifie seulement, dès la question, que la réponse la plus longue tiendra, et resserre le texte AVANT s'il le faut (jamais au moment
//   de la réponse). textes : [[ce que c'était, l'explication], …]
const RD_HAUT = 700;   // en dessous de cette hauteur d'écran, la place manque : chaque écran garde seulement la place de sa propre réponse
//   R651 (choix d'Aubin « 1A » du 28/12) : la place de « Continuer » compte dans cette mesure, puis elle est rendue (rdLiberer) : la dernière réponse
//   touche le bas de l'écran, comme partout ; « Continuer » prendra cette place, et les réponses monteront d'un cran (rctApres).
const rdLiberer = () => { const p = rctQ(".rct-pied"); if (p && p.querySelector(".rct-place")) p.innerHTML = ""; };
function rdReserverInfo(textes) { if (!rdOui()) return; rdMesurerInfo(textes); rdLiberer(); }
function rdMesurerInfo(textes) {
  const corps = rctQ(".rct-corps"), info = corps && corps.querySelector(".fi-info:not(.rct-avant), .rct-fait-k"); if (!info) return;
  const v = rctZone(); rct.infos = rct.infos || {};
  const mesurer = tout => {
    const cle = `${v.dataset.serre || 0}|${v.clientWidth}`; if (tout && rct.infos[cle]) return rct.infos[cle];
    const sonde = document.createElement("div"); sonde.style.cssText = "position:absolute;visibility:hidden;left:0;right:0;top:0;pointer-events:none";
    corps.appendChild(sonde); let h = 0;
    const voir = html => { sonde.innerHTML = html; h = Math.max(h, sonde.firstChild.offsetHeight); };
    //   sur un écran assez haut : la même place sur tous les écrans à question de cette rencontre (la question ne change pas de hauteur de l'un à l'autre)
    for (const [t, x] of tout ? [...textes, ...rdReponses()] : textes) voir(fiInfo("La réponse", `<p class="rct-case">${t ? `<b>${echapper(t)}</b> ` : ""}${x ? `<span>${echapper(x)}</span>` : ""}</p>`, "rct-reponse"));
    if (tout) for (const [k, t] of rdInfos()) voir(fiInfo(k, `<p>${echapper(t)}</p>`));
    sonde.remove(); if (tout) rct.infos[cle] = h; return h;
  };
  const poser = tout => { info.style.minHeight = ""; info.style.minHeight = Math.max(mesurer(tout), info.offsetHeight) + "px"; };   // le temps de la mesure seulement
  //   R596 : si la place commune ne tient pas sur cet écran (les deux empreintes, une longue explication), l'écran garde seulement la sienne ;
  //   le texte ne se resserre qu'en dernier
  let tout = innerHeight >= RD_HAUT; poser(tout);
  if (tout && corps.scrollHeight > corps.clientHeight + 1) { tout = false; poser(false); }
  for (let i = 0; i < RV_CRANS + 1; i++) {   // le texte se resserre s'il le faut, et la place se mesure de nouveau
    const n = v.dataset.serre; delete corps.dataset.cale; rvTenir(); if (v.dataset.serre === n) break;
    poser(tout);
  }
  info.style.minHeight = "";
}
// La piste : la raison d'un animal écarté se lit dans l'information, sous l'indice (avant : dans sa case, qui grandissait et poussait les autres).
//   Sa place est gardée dès le début : la plus longue des raisons de cet écran.
function rdRaison(texte) {
  const info = rctQ(".rct-corps > .fi-info:not(.rct-avant)"); if (!info) return;
  let z = info.querySelector(".rd-raison"); if (!z) { z = document.createElement("p"); z.className = "rd-raison"; z.setAttribute("role", "status"); info.appendChild(z); }
  z.textContent = texte;
}
function rdReserverRaisons(raisons) {
  const info = rctQ(".rct-corps > .fi-info:not(.rct-avant)"), corps = rctQ(".rct-corps"), v = rctZone(); if (!info || !raisons.length) return;
  for (let i = 0; i < RV_CRANS + 1; i++) {
    info.style.minHeight = ""; let h = 0;
    for (const t of raisons) { rdRaison(t); h = Math.max(h, info.offsetHeight); }
    info.querySelector(".rd-raison").remove(); info.style.minHeight = h + "px";
    const n = v.dataset.serre; delete corps.dataset.cale; rvTenir(); if (v.dataset.serre === n) break;
  }
  info.style.minHeight = "";   // R598 : la mesure est faite, l'encadré reprend la taille de son texte
}
function rdReserverAides(aides) {   // l'écran du détail à toucher : deux aides peuvent s'écrire sous la consigne
  const info = rctQ(".rct-corps > .fi-info:not(.rct-avant)"), ex = info && info.querySelector(".rct-ex"), corps = rctQ(".rct-corps"), v = rctZone(); if (!ex || !aides || !aides.length) return;
  for (let i = 0; i < RV_CRANS + 1; i++) {
    info.style.minHeight = ""; let h = 0;
    for (const t of aides) { ex.innerHTML = `<p class="rct-dit">${echapper(t)}</p>`; h = Math.max(h, info.offsetHeight); }
    ex.innerHTML = ""; info.style.minHeight = h + "px";
    const n = v.dataset.serre; delete corps.dataset.cale; rvTenir(); if (v.dataset.serre === n) break;
  }
  //   R598 (4A) : l'encadré reprend la taille de son texte ; sa place la plus haute est gardée autour de lui (.rd-place, sans fond) : la question,
  //   au milieu de l'espace libre, ne bouge pas quand une aide s'affiche
  const haut = info.offsetHeight, place = document.createElement("div"); place.className = "rd-place"; place.style.minHeight = haut + "px";
  info.style.minHeight = ""; info.replaceWith(place); place.appendChild(info);
}
// Tout ce que les questions de cet animal peuvent afficher : les réponses (ce que c'était, l'explication) et les informations d'avant la question
function rdReponses() {
  const z = rct.z, a = z.autre, l = [];
  for (const c of a.cartes) { const n = a.noms[c.q]; l.push([`C'était ${n.charAt(0).toLowerCase() + n.slice(1)}.`, c.e]); }
  for (const p of [...z.paris, ...(z.questions || [])]) l.push([`La bonne réponse : ${rctPoint(p.v)}`, p.e]);
  return l;
}
function rdInfos() {
  const z = rct.z, l = z.autre.cartes.map(c => ["L'indice", c.t]);
  for (const p of [...z.paris, ...(z.questions || [])]) { const [info] = fiCouper(p.q); if (info) l.push(["Un fait étonnant", info]); }
  return l;
}
// « Comparons-les », la seule exception au cadre : la photo du jour ne bouge pas ; la seconde s'ouvre dessous, entière, avec son nom.
//   Sur un écran court, les deux photos réduisent ensemble (--rd-duo-bas : la place du titre, de la phrase et du bouton), aucune n'est coupée.
//   R593 : « Et si c'était une belette ? » relançait un doute déjà levé ; la phrase dit maintenant ce qu'on va faire.
function rdComparer(p, a, o, bis) {
  const e = rct.e, elles = pe(e).elle === "elle" && pe(o).elle === "elle", src = rct.z.photo || photoEsp(e);
  const phrase = `${p.entree ? rctPoint(bis ? a.bis : a.phrase) : `${elles ? "Elles" : "Ils"} se ressemblent.`} Qu'est-ce qui les sépare encore ?`;
  //   sans les deux photos (une carte se lirait dessus) : le paysage reste, les deux noms et la phrase
  if (!rct.duo) { rctEcran(rct.pc, `<p class="fi-k rd-noms">${echapper(rctMaj(a.noms[0]))} · ${echapper(a.noms[1])}</p><h1 class="rct-qg">Comparons-les</h1><p class="rd-dit">${echapper(phrase)}</p>`, "Comparer", rctProchain, null); return; }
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
    rctEcran(25, `${fiInfo(titre, `<p class="rct-dit">${echapper(raison)}</p>${son ? `<div class="rd-son">${boutonEcoute(fichierSon(e), { taille: "petit", texte: "Écouter" })}</div>` : ""}`)}<div class="rd-milieu"><h1 class="rct-qg rd-cest">${echapper(rdCest(e))}</h1></div>`,
      "Faire connaissance", () => rctFondu(rdPresenter), fond);
    const ec = rctQ(".rd-son .ecoute"); if (ec) ec.onclick = ev => toucherEcoute(ev.currentTarget);
  };
  if (fond.genre === "toucher") dessiner(); else rdPretes([srcEcran(fond.src)]).then(dessiner);
}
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
function rdPresenter() {
  const { z, e } = rct, m = rct.moment, R = rdReperes();
  rctEcran(28, `<div class="rd-pres"><h1 class="rct-qg rd-qui">${echapper(rctMaj(z.autre.noms[0]))}</h1>
    ${R.length ? `<dl class="rd-liste">${R.map(([k, v, c]) => `<div><dt${v ? "" : ` class="rd-vu"`}>${k}</dt><dd>${v ? `<b>${echapper(v)}</b>` : ""}${c ? `<small>${echapper(c)}</small>` : ""}</dd></div>`).join("")}</dl>` : ""}
    ${m && !m.vide ? `<p class="rd-fait"><span class="fi-k">Le saviez-vous ?</span> ${echapper(m.a || rctPhraseMois(m))}</p>` : ""}</div>`, "Continuer", rctProchain, { ...rdLui(), nom: "" });   // R651 : le nom n'est écrit qu'une fois, en titre
}
// ---- R653 (28/12/2026, choix d'Aubin « 3A ») : « l'un ou l'autre », les deux photos ----
// Critère : « On voit les deux animaux avant de choisir. » À gauche, la première réponse ; à droite, la seconde ; « ou » entre les deux.
//   Jamais quand la phrase parle du corps (ph) ou quand la réponse se lit sur les photos (p) : le paysage et les noms seuls (règle des photos d'Aubin).
const rdDeuxOk = c => rdOui() && rvOui() && !c.ph && !c.p;
// Le point de la photo à garder dans une moitié de cadre (« x% y% ») : la tête. Regardé en planche le 28/12/2026 ; les autres : le cadrage des vignettes (18), sinon le centre.
const RD_DEMI = { "chabot.jpg": [100, 50], "cistude_d_europe.jpg": [100, 50], "ecrevisse_de_louisiane.jpg": [40, 50], "ecrevisse_signal.jpg": [30, 50], "gammare.jpg": [85, 50], "gremille.jpg": [75, 50], "iule_a_pattes_blanches.jpg": [100, 50], "limace_cendree.jpg": [10, 50], "vieille_commune.jpg": [0, 50], "carpe_commune.jpg": [100, 50], "abeille_charpentiere.jpg": [42, 50], "philoscie_des_mousses.jpg": [55, 50], "breme_commune.jpg": [0, 50], "omble_de_fontaine.jpg": [0, 50] };
function rdDemi(src) { const n = src.split("/").pop(), c = RD_DEMI[n] || (typeof CADRAGE !== "undefined" && CADRAGE[n]) || [50, 50]; return `${c[0]}% ${c[1]}%`; }
function rdDeux(l) { return { genre: "deux", src: l.join(), html: `${l.map(s => rctImg(s, "", "rd-demi").replace("<img ", `<img style="object-position:${rdDemi(s)}" `)).join("")}<span class="rd-ou">ou</span>` }; }

// ---- R654 (choix d'Aubin « 4B ») : la dernière page, une page du carnet, sur papier ----
// Critère : « En un écran, sans défiler, on voit que l'animal est dans le carnet, et ce qu'on a appris. »
//   Le bilan ne reprend que ce que la rencontre a montré, et seulement sur l'animal du jour : le repère de la piste, le fait étonnant, ce que le lieu change
//   (z.protection). Jamais une carte : elle peut parler de l'autre animal.
function rdFin(src, lignes, chemin, bouton, action) {
  const { z, e, neuf, milieu } = rct, voix = fichierSon(e) !== "NA" && (z.maniere === "voix" || (/g/.test(milieu || "") && z.geste && z.geste.g === "voix"));
  rctEcran(100, `<div class="rd-papier">${rctImg(src, e.nom_courant, "rd-tirage")}<p class="fi-k">${neuf ? "Nouvelle page de votre carnet" : "Déjà dans votre carnet"}</p>
    <div class="rd-tete-page"><h1 class="rct-titre">${echapper(rctNom(e))}</h1>${voix ? boutonEcoute(fichierSon(e), { taille: "petit", texte: "Écouter" }) : ""}</div>
    <dl class="rd-bilan">${lignes.map(([k, t]) => `<div><dt>${echapper(k)}</dt><dd>${echapper(t)}</dd></div>`).join("")}</dl>${chemin}</div>`, bouton, action, { src: "", genre: "nu", cle: "papier" });
  const b = rctQ(".rd-papier .ecoute"); if (b) b.onclick = ev => toucherEcoute(ev.currentTarget);
}
window.addEventListener("resize", () => { rdMesurer(); rdPlacerNoms(); });
// R597 : la photo qui reste d'un écran à l'autre ne rejoue pas son fondu d'arrivée (elle s'assombrissait un instant à chaque passage).
//   Une fois arrivée, elle est « posée » (style.css : plus d'animation) ; une autre photo est un autre élément, qui arrive en fondu comme avant.
document.addEventListener("animationend", e => { const c = e.target && e.target.classList; if (e.animationName === "rct-aube" && c && c.contains("rv-fond") && rdOui()) c.add("pose"); }, true);
