// ==================================================================
// 89. LE SITE REMARQUABLE, « POURQUOI ICI ? » (étapes R548 à R550, 26/12/2026 ; choix d'Aubin du 26/12 ; fiche prompt_site_remarquable_code.md)
//   Critère : « On ne refait pas ce qu'on a déjà fait dans les dix lieux : on voit d'un coup tout ce qu'on connaît du territoire, et on est
//   fier d'en devenir le gardien. »
//   • Où : seulement dans l'essai de la rencontre (85), et pour les sites écrits dans le classeur (R799 à R801 : tous les sites, sauf ceux qui attendent). Ailleurs, le tour en
//     cinq haltes (51) ne change pas.
//   • R556 (choix d'Aubin du 26/12, « 11B · 12A ») : l'arrivée (c'est la page du site), sans question · trois animaux, une question chacun,
//     la réponse sur le papier du carnet, sous la même photo · « Et si… ? » : on change une chose, ceux qui ne pourraient plus vivre là
//     s'envolent · « Alors, pourquoi ici ? », maintenant qu'on a de quoi répondre · la page du carnet, dont la première phrase est
//     l'explication, et le titre de Gardien. Douze touches, sans erreur.
//   • Ensuite, la page du site : la sortie du jour (17, 51 ; ses questions ne changent pas), relire la page, rejouer.
//   • Le contenu : Données\rencontres.xlsx, onglets « sites », « sites_animaux », « sites_et_si » → rencontres.js (SITES_POURQUOI).
//   Sauvegarde : suivi.sitePourquoi[territoire] = { fini }, notée en arrivant sur la page du carnet, comme suivi.gardien. Quitter
//     avant : on reprend au début. (« idee », d'avant R556, reste où elle est et ne sert plus.) suivi.tourSite n'est ni effacé ni réécrit.
//   • R566 (26/12/2026 au soir, choix d'Aubin « 1A ») : tous les écrans sont des fiches (90), en vert forêt : la photo en haut ; l'information
//     (ce que fait l'animal), la question, les réponses. Après la réponse, l'encadré devient « La réponse ». Seule la page du carnet, à la fin,
//     reste sur papier.
//   • R570 (26/12/2026 au soir, choix d'Aubin « 6A · 7B ») : la sortie du jour quitte le site. Elle est sur la page du territoire, une fois
//     Gardien : « Revoir dix animaux du Massif armoricain », avec la raison (spSurTerritoire). Au site : « Retour au territoire », puis
//     « Relire la page du site » et « Rejouer ». Rien ne change dans la sauvegarde. « Et si… ? » : l'effacement. Le paysage s'assombrit, ceux
//     qui partent pâlissent sur place, leur place reste en creux ; celui qui reste ne bouge pas. Plus de glissade vers le haut.
//   SITE_POURQUOI = false : le tour revient.
// ==================================================================
let SITE_POURQUOI = true;
function spContenu(t) {
  if (!SITE_POURQUOI || !RENCONTRE || typeof SITES_POURQUOI === "undefined") return null;
  const S = SITES_POURQUOI[t], r = S && siteRemarquable(t); return r && r.nom === S.site ? S : null;
}
function spNote(t) { return (typeof suivi === "object" && suivi && suivi.sitePourquoi && suivi.sitePourquoi[t]) || null; }
function spFini(t) { return !!(spNote(t) && spNote(t).fini); }
function spPleine(t, e) { return spContenu(t) && typeof pcComplete === "function" && pcComplete(e) ? 1 : 0; }   // 17, sortieDuJour : à rappel égal, les pages à compléter d'abord
const spAu = nom => nom.replace(/^le /, "au ").replace(/^les /, "aux ").replace(/^(la |l['’])/, "à $1");
// R564 : la bonne réponse se marque comme ailleurs (case verte, coche, onde du doigt), puis la suite vient en fondu ; un toucher passe plus vite
//   R574 : c'est devenu la validation commune (rvValider, 90) ; le temps est RV_JUSTE, le même partout
function spJuste(b, suite) {
  const partie = sp; rctBoutons().forEach(y => { y.disabled = true; y.classList.add(y === b ? "ok" : "eteint"); });
  rctSon("bonne");
  rvValider(() => sp === partie && b.isConnected, suite);
}
const SP_RETOUR = 450, SP_PALIR = 300, SP_ECART = 160;   // R570 : le retour de tous (un fondu de 0,8 s) est en route depuis 0,45 s quand le paysage s'assombrit ; 0,3 s plus tard le premier pâlit (0,9 s), les suivants à 0,16 s d'écart : jamais plus de deux secondes

let sp = null;   // { t, S, photo, vus: [les « et si » essayés], tm: [minuteries] }
const spMinuteries = () => { if (sp) { sp.tm.forEach(clearTimeout); sp.tm = []; } };
const spRond = (a, alt) => `<span class="sp-rond"><img src="${srcEcran(a.img)}" alt="${echapper(alt || "")}" style="${rctCadre(a.rond)}"></span>`;
const spBoutons = l => l.map((x, i) => `<button type="button" class="rct-rep" data-i="${i}">${echapper(x)}</button>`).join("");

// Un écran : la photo du site en haut, la fiche dessous (R566). milieu : ce qui se pose sur la photo (les animaux des « Et si… ? »)
function spPlein(img, pos, bas, milieu, tete) {
  spMinuteries(); arreterCri();
  rvPoser(milieu ? { src: img, genre: "libre", cle: "scene", html: `<img class="sp-ph fixe" src="${srcEcran(img)}" alt="" style="--pos:${pos[0]}% ${pos[1]}%">${milieu}` } : { src: srcEcran(img), genre: "decor", vue: { img, x: pos[0], y: pos[1], k: 1 } },
    tete || "", `<div class="sp-plein sp-bas">${bas}</div>`, spQuitter, "le site");
  rctEnsemble(rctQ(".rct-corps")); window.scrollTo(0, 0);
}
const spToucher = (sel, f) => rctZone().querySelectorAll(sel).forEach(b => b.onclick = ev => { if (!rctTrop(ev)) f(b); });

// ---- La page du site : l'arrivée, puis, une fois la page écrite, la sortie du jour ----
function spOuvrir(t) {
  const S = spContenu(t), r = siteRemarquable(t);
  montrer("rct");
  lieuAffiche = { t, nom: r.nom, site: true };
  sp = { t, S, photo: r.photo, vus: [], tm: [], page: true };
  rctCharger([r.photo, ...S.animaux.map(a => a.img)].map(srcEcran));
  if (spFini(t) || sortieDuJourVisible(t, suivi.tourSite && suivi.tourSite[t])) spApres(); else spArrivee();
}
function spArrivee() {
  const { S, t } = sp, n = lieuxDe(t).length; sp.page = !spFini(t); sp.vus = [];
  spPlein(sp.photo, S.pos, `${fiInfo(`Vos ${enLettres(n)} lieux sont faits`, `<h1 class="fi-nom">${echapper(rctMaj(S.nom))}</h1><p>${echapper(S.arrivee)}</p>`)}<button type="button" class="rct-go">Voir qui vit ici</button>`);
  spToucher(".rct-go", () => { sp.page = false; if (typeof noterPartie === "function") noterPartie(); spAnimal(0); });
}
function spApres() {
  const { S, t } = sp, fini = spFini(t), r = spRevoir(t); sp.page = true;
  const phrase = r ? "Vos animaux à revoir vous attendent sur la page du territoire." : "";
  const retour = `<button type="button" class="rct-go" id="sp-territoire">Retour au territoire</button>`, relire = `<button type="button" class="rct-rep sp-centre" id="sp-relire">Relire la page du site</button>`;
  if (rdOui() && fini) spPlein(sp.photo, S.pos, `${fiInfo(`Gardien ${deTerritoire(t)}`, `<h1 class="fi-nom">${echapper(rctMaj(S.nom))}</h1>${phrase ? `<p>${phrase}</p>` : ""}`)}<button type="button" class="rct-lien" id="sp-rejouer">Rejouer</button>${relire}${retour}`);   // R651 : le bouton principal tout en bas, comme partout
  else spPlein(sp.photo, S.pos, `${fiInfo(`Gardien ${deTerritoire(t)}`, `<h1 class="fi-nom">${echapper(rctMaj(S.nom))}</h1>${phrase ? `<p>${phrase}</p>` : ""}`)}
    ${fini ? `<button type="button" class="rct-go" id="sp-territoire">Retour au territoire</button>` : ""}
    <button type="button" class="${fini ? "rct-rep sp-centre" : "rct-go"}" id="sp-relire">${fini ? "Relire la page du site" : `Pourquoi ${echapper(S.nom)} ?`}</button>${fini ? `<button type="button" class="rct-lien" id="sp-rejouer">Rejouer</button>` : `<button type="button" class="rct-rep sp-centre" id="sp-territoire">Retour au territoire</button>`}`);
  spToucher("#sp-territoire", () => spVersTerritoire(t));
  spToucher("#sp-relire", () => fini ? spPage(true) : spArrivee());
  spToucher("#sp-rejouer", spArrivee);
}
function spVersTerritoire(t) { spMinuteries(); sp = null; if (t !== territoireActif()) changerTerritoire(t); if (typeof ouvrirAtlas === "function") ouvrirAtlas(t); else versPageTerritoire(); window.scrollTo(0, 0); }   // la page du territoire : l'onglet « Territoires » (25)
// R570 : sur la page du territoire (25, dessinerAtlasTerritoire), une fois le site compris : la sortie du jour, sous un nom qui dit ce qu'on y fait
function spRevoir(t) {
  if (!spContenu(t) || !(spFini(t) || estGardien(t))) return null;   // Gardien par l'ancien tour : sa sortie du jour reste
  const s = sortieDuJour(t), n = s.noms.length; if (!n) return null;
  const un = n === 1, vides = s.noms.some(x => !spPleine(t, especeParNom(x)));
  return { titre: `${s.faite ? "Revoir encore" : "Revoir"} ${un ? "un animal" : `${enLettres(n)} animaux`} ${deTerritoire(t)}`,
    phrase: s.faite ? "C'est fait pour aujourd'hui. Demain, d'autres animaux vous attendent." : vides ? un ? "Sa page a encore des rubriques vides." : "Leurs pages ont encore des rubriques vides." : "Pour ne pas les oublier." };
}
function spSurTerritoire(zone, t) {
  const r = spRevoir(t), ou = r && zone.querySelector("h2.at-titre"); if (!ou) return;
  ou.insertAdjacentHTML("beforebegin", `<button type="button" class="sp-revoir"><span><b>${echapper(r.titre)}</b><small>${echapper(r.phrase)}</small></span><i aria-hidden="true">›</i></button>`);
  zone.querySelector(".sp-revoir").onclick = () => lancerHalteSortie(t, "sortie");
}

// ---- Trois animaux, un par un ----
//   Un animal jamais rencontré entre au carnet ; les autres comptent comme revus, une rubrique de leur page peut s'ouvrir (80).
function spAuCarnet(e, revu) {
  if (!e) return "";
  const nouvelle = !estReconnue(e); let dit = "";
  if (!nouvelle && revu && typeof CARNET_COMPLETE !== "undefined" && CARNET_COMPLETE) {
    try { const g = pcOuvrir({ genre: "site" }, { type: "pourquoi", e, juste: true }); if (g) dit = `la rubrique « ${nomChapitrePage(g.rub)} »`; } catch (err) { /* rien */ }
  }
  if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); }
  if (nouvelle || revu) noterTerrain(e, cleLieuNote(sp.t, sp.S.site), "S", { nouvelle });
  if (nouvelle) dit = "une nouvelle page";
  sauvegarder(); return dit;
}
//   La photo est en haut, à la même place pour la question et pour la réponse : seul le bas change. champ : ce qu'on en montre, de x à x.
const spTraits = n => rdOui() ? rvBarre(8 + 20 * n, "Avancée", `Animal ${n + 1} sur 3`) : `<div class="sp-traits" role="img" aria-label="Animal ${n + 1} sur 3">${[0, 1, 2].map(i => `<i class="${i <= n ? "fait" : ""}"></i>`).join("")}</div>`;
function spCadrer() {   // la photo couvre sa place sans jamais montrer moins large que prévu, sauf si la place est plus large que haute
  const c = sp && rctZone().querySelector(".sp-vue"), im = c && c.querySelector("img"); if (!im || !im.naturalWidth) return;
  const [g, d] = sp.S.animaux[sp.n].champ, y = sp.S.animaux[sp.n].pos[1], W = c.clientWidth, H = c.clientHeight, w = Math.max(W / (d - g) * 100, H * im.naturalWidth / im.naturalHeight), h = w * im.naturalHeight / im.naturalWidth;
  const x = Math.max(W - w, Math.min(0, W / 2 - w * (g + d) / 200));
  im.style.cssText = `width:${w}px;height:${h}px;left:${x}px;top:${(H - h) * y / 100}px`;
}
const spDit = (a, neuf) => `${rdBoite(a.x, a.r[0]).replace("La réponse</p>", `La réponse<span class="sp-carnet">✓ ${neuf ? "Ajouté à" : "Déjà dans"} votre carnet</span></p>`)}<p class="rd-raison"><b>Ce que ${echapper(sp.S.lieu || "le site")} lui offre.</b> ${echapper(a.offre)}</p>`;
function spAnimal(n) {
  const a = sp.S.animaux[n]; if (!a.q) { spEtSi(); return; }
  const e = especeParNom(a.e), l = melanger(a.r.slice()); sp.n = n;
  spMinuteries(); arreterCri();
  // R566 : la fiche. L'information : ce que fait l'animal ; la question ; les réponses. La photo reste à la même place pour la réponse.
  rvPoser({ src: a.img, genre: "libre", cle: "bete", html: `<div class="sp-vue"><img src="${srcEcran(a.img)}" alt=""></div>` }, spTraits(n),
    `<div class="sp-bete"><div class="sp-texte">${fiInfo(rctNom(e), `<p>${echapper(a.s)}</p>`)}<h1 class="rct-qg">${echapper(a.q)}</h1><div class="rct-choix">${spBoutons(l)}</div></div></div>`, spQuitter, "le site");
  const im = rctQ(".sp-vue img"); spCadrer(); im.addEventListener("load", spCadrer);
  if (rdOui()) sp.kmin = .5;
  if (rdOui()) rdReserver([spDit(a, false)], "Continuer");
  rctEnsemble(rctQ(".rct-corps")); window.scrollTo(0, 0);
  spToucher("[data-i]", b => {
    if (b.disabled) return;
    if (l[b.dataset.i] !== a.r[0]) { b.disabled = true; b.classList.add("sp-non"); b.insertAdjacentHTML("beforeend", `<span class="sp-lu"> : ce n'est pas ça, essayez encore</span>`); rctSon("mauvaise"); return; }
    const neuf = !estReconnue(e); spAuCarnet(e, true);
    if (rdOui()) {   // R690 : la question et les réponses restent ; l'explication et ce que le lieu lui offre arrivent dessous
      rctBoutons().forEach(y => { y.disabled = true; y.classList.add(y === b ? "ok" : "eteint"); }); rctSon("bonne");
      rdExpl().innerHTML = spDit(a, neuf); rctSuite("Continuer", () => { if (!sp.passe) { sp.passe = true; rctFondu(() => { if (sp) { sp.passe = false; spAnimal(n + 1); } }); } }); return;
    }
    spJuste(b, () => {
    const fi = rctQ(".rv-fiche"); fi.style.minHeight = fi.offsetHeight + "px";   // la fiche ne redescend pas : la photo reste à la même place pour la réponse (R556)
    rctQ(".sp-bete").classList.add("dit");
    rctQ(".sp-texte").innerHTML = `${fiInfo("La réponse", `<div role="status"><h1 class="fi-nom long">${echapper(a.r[0])}</h1><p>${echapper(a.x)}</p></div>`, "bien")}${fiInfo(`Ce que ${sp.S.lieu || "le site"} lui offre`, `<p>${echapper(a.offre)}</p>`)}<p class="sp-carnet">✓ ${neuf ? "Ajouté à" : "Déjà dans"} votre carnet</p>`;   // R658 (28/12/2026, choix 5A) : ce que le lieu change pour l'animal ; le carnet, hors de l'encadré
    rctSuite("Continuer", () => spAnimal(n + 1)); rvTenir();
    });
  });
}

// ---- « Et si… ? » : les quatre animaux là où ils vivent, sur la photo du site ----
//   Un essai : ceux qui partent s'envolent. En toucher un autre ramène d'abord tout le monde, puis montre le nouveau départ.
function spPlacer() {   // la place est donnée sur la photo ; elle suit son recadrage à l'écran
  if (!sp || !rctZone()) return; const z = rctZone().querySelector(".sp-scene"), im = z && rctQ(".sp-ph"); if (!im) return;
  const W = im.clientWidth, H = im.clientHeight, r = im.naturalWidth / im.naturalHeight || 1.5, w = Math.max(W, H * r), h = w / r, { S } = sp;
  const B = [...z.querySelectorAll("[data-o]")], P = B.map(b => { const [x, y] = S.animaux[b.dataset.o].place; return { b, X: Math.max(42, Math.min(W - 42, (W - w) * S.pos[0] / 100 + w * x / 100)), Y: (H - h) * S.pos[1] / 100 + h * y / 100 }; });
  // R599 (27/12/2026) : dans la rencontre redessinée, la photo est une bande ; les médaillons, placés pour une photo plein écran, se chevauchaient et
  //   leurs noms étaient illisibles. Ils gardent leur ordre de gauche à droite et leur hauteur (qui vit en haut reste plus haut), mais s'écartent :
  //   un pas d'au moins la largeur d'un médaillon, le tout centré sur leur place d'origine et entier dans la photo.
  if (typeof rdOui === "function" && rdOui() && P.length > 1) {
    const n = P.length, pas = Math.min(94, (W - 92) / (n - 1)), demi = pas * (n - 1) / 2, c = Math.max(46 + demi, Math.min(W - 46 - demi, P.reduce((t, p) => t + p.X, 0) / n));
    [...P].sort((p, q) => p.X - q.X).forEach((p, i) => { p.X = c - demi + i * pas; p.Y = Math.max(36, Math.min(H - 70, p.Y)); });
  }
  for (const p of P) { p.b.style.left = p.X + "px"; p.b.style.top = p.Y + "px"; p.b.style.setProperty("--dx", (p.X < W / 2 ? -90 : 90) + "px"); }
}
function spEtSi() {
  const { S } = sp, q = S.animaux[3]; sp.vus = []; spAuCarnet(especeParNom(q.e), false);
  const reste = () => S.etsi.map((x, i) => sp.vus.includes(i) ? "" : `<button type="button" class="rct-rep" data-s="${i}">Et si ${echapper(x.t)}</button>`).join("");
  let texte = `Touchez un animal, il vous rappelle sa vie. ${q.phrase.replace(/^Il |^Elle /, x => `${rctNom(especeParNom(q.e))} `)}`, dit = -1;
  const boutons = () => sp.vus.length < S.etsi.length ? `<div class="rct-choix">${reste()}</div>` : `<button type="button" class="rct-go">Alors, pourquoi ici ?</button>`;
  spPlein(sp.photo, S.pos, `${fiInfo("Changez une chose", `<p class="sp-info" role="status">${echapper(texte)}</p>`, "sp-dit")}${boutons()}`, `<div class="sp-scene"><i class="sp-voile"></i>${S.animaux.map((a, i) => `<button type="button" class="sp-oi" data-o="${i}">${spRond(a)}<span${/\S{12}/.test(a.e) ? ` class="serre"` : ""}>${echapper(a.e)}</span></button>`).join("")}</div>`, rdOui() ? rvBarre(68) : "");
  const bas = rctQ(".sp-bas"), im = rctQ(".sp-ph"); bas.classList.add("court");
  spPlacer(); im.addEventListener("load", spPlacer);
  const lier = () => { spToucher("[data-s]", b => essayer(+b.dataset.s)); spToucher(".rct-go", spQuestion); };
  spToucher("[data-o]", b => {   // retoucher le même animal : l'explication revient
    const p = rctQ(".sp-info"), i = +b.dataset.o; dit = dit === i ? -1 : i; p.textContent = dit < 0 ? texte : S.animaux[i].phrase;
  });
  const partir = (b, oui) => { b.classList.toggle("va", oui); b.disabled = oui; if (oui) b.setAttribute("aria-hidden", "true"); else b.removeAttribute("aria-hidden"); };
  const scene = rctQ(".sp-scene"), assombrir = oui => scene.classList.toggle("sombre", oui);
  const essayer = i => {
    const x = S.etsi[i], deja = sp.vus.length, O = [...rctZone().querySelectorAll("[data-o]")]; spMinuteries();
    sp.vus.push(i); O.forEach(b => partir(b, false)); texte = x.x; dit = -1;
    // R570 : tout le monde revient en fondu et le paysage s'éclaire ; puis il s'assombrit, et ceux qui partent pâlissent l'un après l'autre
    const debut = rctCalme() ? 0 : deja ? SP_RETOUR : 0; assombrir(false);
    sp.tm = [setTimeout(() => assombrir(true), debut), ...x.part.map((k, j) => setTimeout(() => partir(O[k], true), debut + (rctCalme() ? 0 : SP_PALIR + j * SP_ECART)))];
    const noms = l => new Intl.ListFormat("fr").format(l.map(a => leNom(especeParNom(a.e))));
    bas.innerHTML = `<div class="fi-info sp-dit" role="status"><p class="fi-k sp-petit">Et si ${echapper(x.t)}</p><h1 class="fi-nom long">${echapper(x.titre)}</h1><span class="sp-lu">${rctMaj(noms(x.part.map(k => S.animaux[k])))} ${x.part.length > 1 ? "disparaissent" : "disparaît"}.</span><p class="sp-info">${echapper(x.x)}</p></div>${boutons()}`;
    lier(); rvTenir();
  };
  lier();
}
window.addEventListener("resize", () => { spPlacer(); spCadrer(); });

// ---- « Alors, pourquoi ici ? » : la dernière question (R556). Une erreur s'efface et dit pourquoi ; la bonne réponse ouvre la page. ----
function spQuestion() {
  const { S } = sp, l = melanger(S.r.map((t, i) => ({ t, x: S.raisons[i], bon: !i })));
  spPlein(sp.photo, S.pos, `${fiInfo(rctMaj(S.nom), `<p>${echapper(S.arrivee)}</p>`)}<h1 class="rct-qg">${echapper(S.q)}</h1><div class="rct-choix">${spBoutons(l.map(x => x.t))}</div>`, null, rdOui() ? rvBarre(86) : "");
  if (rdOui()) rdReserverRaisons(l.filter(x => !x.bon).map(x => x.x));
  spToucher("[data-i]", b => {
    const x = l[b.dataset.i]; if (b.disabled) return;
    if (!x.bon) { b.disabled = true; b.classList.add("sp-non"); rctSon("mauvaise"); if (rdOui()) rdRaison(x.x); else { rctPetit(b, x.x); rvTenir(); } return; }
    spJuste(b, () => spPage(false));   // R564 : le son « bonne », la marque, puis la page et le son du titre
  });
}

// ---- La page du carnet ----
function spPage(relire) {
  const { t, S } = sp, z = rctZone(); spMinuteries();
  if (!relire) {   // Gardien se note en arrivant ici : quitter ne perd rien
    suivi.sitePourquoi = suivi.sitePourquoi || {}; suivi.sitePourquoi[t] = { ...suivi.sitePourquoi[t], fini: Date.now() };
    suivi.gardien = suivi.gardien || {}; suivi.gardien[t] = true;
    if (typeof noterFinChemin === "function") noterFinChemin("terrain");
    sauvegarder(); rctSon("badge");
    if (typeof afficherStats === "function") afficherStats();
    if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
  }
  z.classList.remove("noir"); rvEteindre(); z.style.removeProperty("--rv-h"); if (rdHabit()) z.classList.add("mousse", "habit");
  z.innerHTML = `<div class="sp-page"><button type="button" id="rct-quitter" aria-label="Quitter">←</button><img class="sp-couv" src="${srcEcran(sp.photo)}" alt="${echapper(rctMaj(S.nom))}" style="--pos:${S.pos[0]}% 35%"><h1>Pourquoi ${echapper(S.nom)} ?</h1>
    <p class="sp-reponse">${echapper(S.reponse)}</p><h2>Ce qu'ils trouvent ici</h2>
    <div class="sp-quatre">${S.animaux.map(a => `<div>${spRond(a)}<p><b>${echapper(a.e)}</b>${echapper(rctMaj(a.trouve))}</p></div>`).join("")}</div>
    <p class="sp-ligne"><b>Ce qui le protège.</b> ${echapper(S.protege)}</p>${relire ? "" : `<p class="sp-ligne"><b>Vous êtes Gardien ${echapper(deTerritoire(t))}.</b></p>`}</div>
    <div class="rct-pied"><button type="button" class="rct-go">${relire ? "Fermer" : "Ranger la page dans le carnet"}</button></div>`;
  rctEnsemble(rctQ(".sp-page")); window.scrollTo(0, 0);
  spToucher("#rct-quitter, .rct-go", () => ouvrirSite(t));
}

// Quitter : d'une partie, vers la page du site ; de la page du site, vers le territoire (dans l'essai, vers son lieu)
function spQuitter() {
  const { t, page } = sp || {}; if (!t) { montrer("maison"); return; }
  if (!page) { ouvrirSite(t); return; }
  if (typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE) { const k = rctLieuEssai(), i = k.indexOf("|"); ouvrirLieu(k.slice(0, i), k.slice(i + 1)); } else versPageTerritoire();   // R572 : le lieu de l'essai en cours
  window.scrollTo(0, 0);
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 700);
}

// ---- La fin de la sortie du jour : combien d'animaux revus, puis ceux dont la page a gagné une rubrique ----
function spFinJour(S) {
  const C = spContenu(S.t), n = S.especesH.length, g = S.faites.map(z => z.pcGain).filter(Boolean), k = g.length;
  const gain = typeof htmlGainEmpreintes === "function" ? htmlGainEmpreintes(S.chosesGain) || "" : "";
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps sp-fin"><h1 class="so-nom">${n === 1 ? "Un animal revu" : `${rctMaj(enLettres(n))} animaux revus`}</h1>
      ${k ? `<p class="sp-reponse">${k === 1 ? "Une page a gagné une rubrique." : `${rctMaj(enLettres(k))} pages ont gagné une rubrique.`}</p><ul>${g.map(x => `<li>${imgMini(photoEsp(x.e), "")}<p><b>${echapper(rctNom(x.e))}</b><span>✎ Sur sa page : ${echapper(nomChapitrePage(x.rub))}</span></p></li>`).join("")}</ul>` : ""}${gain}</div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: "Retour au territoire" })}</footer>`;   // R570 : cette sortie se lance depuis la page du territoire
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return f.call(this, a, ...x); }; };
  env("ouvrirSite", (a, t, ...y) => spContenu(t) ? spOuvrir(t) : a(t, ...y));
  env("dessinerPageSite", (a, ...y) => lieuAffiche && spContenu(lieuAffiche.t) ? spOuvrir(lieuAffiche.t) : a(...y));
  env("sortieDuJourVisible", (a, t, tour) => a(t, tour) || !!(spContenu(t) && spFini(t) && estGardien(t)));
  env("especesHaltesAVenir", (a, t) => spContenu(t) ? new Set() : a(t));   // plus de haltes ici : un ancien tour commencé ne retient personne
  env("quitterTerrainHabit", (a, S, ...y) => S && S.genre === "site" && S.halte === null && spContenu(S.t) ? (spVersTerritoire(S.t), true) : a(S, ...y));   // R570
  env("htmlFinSite", (a, S) => S.halte === null && spContenu(S.t) ? spFinJour(S) : a(S));
  env("montrer", function (a, vue, ...y) { if (vue !== "rct") { spMinuteries(); sp = null; } return a.call(this, vue, ...y); });
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!sp);   // les fêtes attendent qu'on ait quitté le site
  env("presenterFamillesEnAttente", (a, ...y) => { if (!sp) return a(...y); });
})();
