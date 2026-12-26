// ==================================================================
// 89. LE SITE REMARQUABLE, « POURQUOI ICI ? » (étapes R548 à R550, 26/12/2026 ; choix d'Aubin du 26/12 ; fiche prompt_site_remarquable_code.md)
//   Critère : « On ne refait pas ce qu'on a déjà fait dans les dix lieux : on voit d'un coup tout ce qu'on connaît du territoire, et on est
//   fier d'en devenir le gardien. »
//   • Où : seulement dans l'essai de la rencontre (85), et pour les sites écrits dans le classeur (le cap Fréhel). Ailleurs, le tour en
//     cinq haltes (51) ne change pas.
//   • L'arrivée (c'est la page du site) : trois idées, aucune n'est jugée · trois animaux, une question chacun · « Et si… ? » : on change
//     une chose, ceux qui ne pourraient plus vivre là s'envolent · la page du carnet, et le titre de Gardien. Onze touches, sans erreur.
//   • Ensuite, la page du site : la sortie du jour (17, 51 ; ses questions ne changent pas), relire la page, rejouer.
//   • Le contenu : Données\rencontres.xlsx, onglets « sites », « sites_animaux », « sites_et_si » → rencontres.js (SITES_POURQUOI).
//   Sauvegarde : suivi.sitePourquoi[territoire] = { idee, fini }, notée en arrivant sur la page du carnet, comme suivi.gardien. Quitter
//     avant : on reprend au début. suivi.tourSite n'est ni effacé ni réécrit.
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
const SP_RETOUR = 900;   // le temps que tout le monde revienne, avant le nouveau départ

let sp = null;   // { t, S, photo, idee, vus: [les « et si » essayés], tm: [minuteries] }
const spMinuteries = () => { if (sp) { sp.tm.forEach(clearTimeout); sp.tm = []; } };
const spRond = (a, alt) => `<span class="sp-rond"><img src="${srcEcran(a.img)}" alt="${echapper(alt || "")}" style="${rctCadre(a.rond)}"></span>`;
const spBoutons = l => l.map((x, i) => `<button type="button" class="rct-rep" data-i="${i}">${echapper(x)}</button>`).join("");

// Un écran : une photo en plein écran, le texte et les réponses en bas ; n : l'animal en cours (trois traits en haut)
function spPlein(img, pos, bas, n, milieu) {
  const z = rctZone(); spMinuteries(); arreterCri(); z.classList.add("noir");
  z.innerHTML = `<div class="sp-plein"><img class="sp-ph" src="${srcEcran(img)}" alt="" style="--pos:${pos[0]}% ${pos[1]}%"><div class="sp-haut"><button type="button" id="rct-quitter" aria-label="Quitter">←</button>${n === undefined ? "" : `<div class="sp-traits" role="img" aria-label="Animal ${n + 1} sur 3">${[0, 1, 2].map(i => `<i class="${i <= n ? "fait" : ""}"></i>`).join("")}</div>`}</div>${milieu || ""}<div class="sp-bas">${bas}</div></div>`;
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) spQuitter(); };
  rctEnsemble(rctQ(".sp-plein")); window.scrollTo(0, 0);
}
const spToucher = (sel, f) => rctZone().querySelectorAll(sel).forEach(b => b.onclick = ev => { if (!rctTrop(ev)) f(b); });

// ---- La page du site : l'arrivée, puis, une fois la page écrite, la sortie du jour ----
function spOuvrir(t) {
  const S = spContenu(t), r = siteRemarquable(t);
  montrer("rct");
  lieuAffiche = { t, nom: r.nom, site: true };
  sp = { t, S, photo: r.photo, idee: 0, vus: [], tm: [], page: true };
  rctCharger([r.photo, ...S.animaux.map(a => a.img)].map(srcEcran));
  if (spFini(t) || sortieDuJourVisible(t, suivi.tourSite && suivi.tourSite[t])) spApres(); else spArrivee();
}
function spArrivee() {
  const { S, t } = sp, n = lieuxDe(t).length; sp.page = !spFini(t); sp.vus = [];
  spPlein(sp.photo, S.pos, `<p class="sp-petit">Vos ${enLettres(n)} lieux sont faits</p><h1>${echapper(rctMaj(S.nom))}</h1><p>${echapper(S.arrivee)} À votre avis, pourquoi ici ?</p>${spBoutons(S.idees.map(x => x.t))}`);
  spToucher("[data-i]", b => { sp.idee = +b.dataset.i; sp.page = false; if (typeof noterPartie === "function") noterPartie(); spAnimal(0); });
}
function spApres() {
  const { S, t } = sp, s = sortieDuJour(t), n = s.noms.length, un = n === 1, fini = spFini(t); sp.page = true;
  const aCompleter = s.noms.some(x => !spPleine(t, especeParNom(x)));
  const jour = pcJour(), aujourd = s.noms.some(x => { const e = especeParNom(x), p = pcPage(e); return !spPleine(t, e) && !!p && p.j !== jour; });   // une rubrique au plus par animal et par jour (80)
  const pages = !aCompleter ? "" : aujourd ? un ? " Sa page se complète." : " Leurs pages se complètent." : un ? " Sa page se complétera dès demain." : " Leurs pages se compléteront dès demain.";
  const phrase = !n ? "" : s.faite ? "La sortie du jour est faite. Demain, d'autres animaux vous attendent." : `${un ? "Un animal" : `${rctMaj(enLettres(n))} animaux`} à revoir.${pages}`;
  spPlein(sp.photo, S.pos, `<p class="sp-petit">Gardien ${echapper(deTerritoire(t))}</p><h1>${echapper(rctMaj(S.nom))}</h1>${phrase ? `<p>${phrase}</p>` : ""}
    ${n ? `<button type="button" class="rct-go" id="sp-jour">${s.faite ? "Refaire la sortie du jour" : "La sortie du jour"}</button>` : ""}
    <button type="button" class="rct-rep sp-centre" id="sp-relire">${fini ? "Relire la page du site" : `Pourquoi ${echapper(S.nom)} ?`}</button>${fini ? `<button type="button" class="rct-lien" id="sp-rejouer">Rejouer</button>` : ""}`);
  spToucher("#sp-jour", () => lancerHalteSortie(t, "sortie"));
  spToucher("#sp-relire", () => fini ? spPage(true) : spArrivee());
  spToucher("#sp-rejouer", spArrivee);
}

// ---- Trois animaux, un par un ----
//   Un animal jamais rencontré entre au carnet ; les autres comptent comme revus, une rubrique de leur page peut s'ouvrir (80).
function spAuCarnet(e, revu) {
  if (!e) return "";
  const nouvelle = !estReconnue(e); let dit = "";
  if (!nouvelle && revu && typeof CARNET_COMPLETE !== "undefined" && CARNET_COMPLETE) {
    try { const g = pcOuvrir({ genre: "site" }, { type: "pourquoi", e, juste: true }); if (g) dit = `Nouveau sur sa page : ${nomChapitrePage(g.rub)}`; } catch (err) { /* rien */ }
  }
  if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); }
  if (nouvelle || revu) noterTerrain(e, cleLieuNote(sp.t, sp.S.site), "S", { nouvelle });
  if (nouvelle) dit = `${pe(e).Elle} entre dans votre carnet`;
  sauvegarder(); return dit;
}
function spAnimal(n) {
  const a = sp.S.animaux[n]; if (!a.q) { spEtSi(); return; }
  const e = especeParNom(a.e), l = melanger(a.r.slice());
  spPlein(a.img, a.pos, `<h1>${echapper(rctNom(e))}</h1><p>${echapper(a.s)} ${echapper(a.q)}</p>${spBoutons(l)}`, n);
  spToucher("[data-i]", b => {
    if (l[b.dataset.i] !== a.r[0]) { b.disabled = true; b.classList.add("sp-non"); b.insertAdjacentHTML("beforeend", `<span class="sp-lu"> : ce n'est pas ça, essayez encore</span>`); return; }
    const dit = spAuCarnet(e, true); rctSon("bonne");
    rctQ(".sp-bas").innerHTML = `<h1>${echapper(rctNom(e))}</h1><p class="rct-rep ok">${echapper(a.r[0])}</p><p role="status">${echapper(a.x)}</p><p class="sp-trouve">${pe(e).Elle} trouve ici <b>${echapper(a.trouve)}</b></p>${dit ? `<p class="sp-petit">✎ ${echapper(dit)}</p>` : ""}<button type="button" class="rct-go">Continuer</button>`;
    spToucher(".rct-go", () => spAnimal(n + 1));
  });
}

// ---- « Et si… ? » : les quatre animaux là où ils vivent, sur la photo du site ----
//   Un essai : ceux qui partent s'envolent. En toucher un autre ramène d'abord tout le monde, puis montre le nouveau départ.
function spPlacer() {   // la place est donnée sur la photo ; elle suit son recadrage à l'écran
  if (!sp) return; const z = rctZone().querySelector(".sp-scene"), im = z && rctQ(".sp-ph"); if (!im) return;
  const W = im.clientWidth, H = im.clientHeight, r = im.naturalWidth / im.naturalHeight || 1.5, w = Math.max(W, H * r), h = w / r, { S } = sp;
  z.querySelectorAll("[data-o]").forEach(b => {
    const [x, y] = S.animaux[b.dataset.o].place, X = Math.max(42, Math.min(W - 42, (W - w) * S.pos[0] / 100 + w * x / 100));
    b.style.left = X + "px"; b.style.top = (H - h) * S.pos[1] / 100 + h * y / 100 + "px"; b.style.setProperty("--dx", (X < W / 2 ? -90 : 90) + "px");
  });
}
function spEtSi() {
  const { S } = sp, q = S.animaux[3]; sp.vus = []; spAuCarnet(especeParNom(q.e), false);
  const reste = () => S.etsi.map((x, i) => sp.vus.includes(i) ? "" : `<button type="button" class="rct-rep" data-s="${i}">Et si ${echapper(x.t)}</button>`).join("");
  spPlein(sp.photo, S.pos, "", undefined, `<div class="sp-scene">${S.animaux.map((a, i) => `<button type="button" class="sp-oi" data-o="${i}">${spRond(a)}<span>${echapper(a.e)}</span></button>`).join("")}</div>`);
  const bas = rctQ(".sp-bas"), im = rctQ(".sp-ph"); bas.classList.add("court"); im.classList.add("fixe");
  spPlacer(); im.addEventListener("load", spPlacer);
  let texte = `Touchez un animal, il vous rappelle sa vie. ${q.phrase.replace(/^Il |^Elle /, x => `${rctNom(especeParNom(q.e))} `)}`, dit = -1;
  const lier = () => spToucher("[data-s]", b => essayer(+b.dataset.s));
  spToucher("[data-o]", b => {   // retoucher le même animal : l'explication revient
    const p = rctQ(".sp-info"), i = +b.dataset.o; dit = dit === i ? -1 : i; p.textContent = dit < 0 ? texte : S.animaux[i].phrase;
  });
  const partir = (b, oui) => { b.classList.toggle("va", oui); b.disabled = oui; if (oui) b.setAttribute("aria-hidden", "true"); else b.removeAttribute("aria-hidden"); };
  const essayer = i => {
    const x = S.etsi[i], deja = sp.vus.length, O = [...rctZone().querySelectorAll("[data-o]")]; spMinuteries();
    sp.vus.push(i); O.forEach(b => partir(b, false)); texte = x.x; dit = -1;
    sp.tm = x.part.map((k, j) => setTimeout(() => partir(O[k], true), (deja ? SP_RETOUR : 0) + (rctCalme() ? 0 : j * 220)));
    const noms = l => new Intl.ListFormat("fr").format(l.map(a => leNom(especeParNom(a.e))));
    bas.innerHTML = `<p class="sp-petit">Et si ${echapper(x.t)}</p><div class="sp-dit" role="status"><h1>${echapper(x.titre)}</h1><span class="sp-lu">${rctMaj(noms(x.part.map(k => S.animaux[k])))} ${x.part.length > 1 ? "s'envolent" : "s'envole"}.</span><p class="sp-info">${echapper(x.x)}</p></div>${sp.vus.length < S.etsi.length ? reste() : `<button type="button" class="rct-go">Alors, pourquoi ici ?</button>`}`;
    lier(); spToucher(".rct-go", () => spPage(false));
  };
  bas.innerHTML = `<h1>Changez une chose</h1><p class="sp-info" role="status">${echapper(texte)}</p>${reste()}`; lier();
}
window.addEventListener("resize", spPlacer);

// ---- La page du carnet ----
function spPage(relire) {
  const { t, S } = sp, z = rctZone(); spMinuteries();
  if (!relire) {   // Gardien se note en arrivant ici : quitter ne perd rien
    suivi.sitePourquoi = suivi.sitePourquoi || {}; suivi.sitePourquoi[t] = { idee: sp.idee, fini: Date.now() };
    suivi.gardien = suivi.gardien || {}; suivi.gardien[t] = true;
    if (typeof noterFinChemin === "function") noterFinChemin("terrain");
    sauvegarder(); rctSon("badge");
    if (typeof afficherStats === "function") afficherStats();
    if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
  }
  const idee = S.idees[(spNote(t) || {}).idee] || S.idees[0];
  z.classList.remove("noir");
  z.innerHTML = `<div class="sp-page"><button type="button" id="rct-quitter" aria-label="Quitter">←</button><img class="sp-couv" src="${srcEcran(sp.photo)}" alt="${echapper(rctMaj(S.nom))}" style="--pos:${S.pos[0]}% 35%"><h1>Pourquoi ${echapper(S.nom)} ?</h1>
    <p class="sp-reponse">${echapper(S.reponse)}</p><p>Votre idée du départ : « ${echapper(idee.t)} ». ${echapper(idee.fin)}</p>
    <div class="sp-quatre">${S.animaux.map(a => `<div>${spRond(a)}<span>${echapper(a.e)}</span></div>`).join("")}</div>
    <p class="sp-ligne"><b>Ce qui le protège.</b> ${echapper(S.protege)}</p>${relire ? "" : `<p class="sp-ligne"><b>Vous êtes Gardien ${echapper(deTerritoire(t))}.</b></p>`}</div>
    <div class="rct-pied"><button type="button" class="rct-go">${relire ? "Fermer" : "Ranger la page dans le carnet"}</button></div>`;
  rctEnsemble(rctQ(".sp-page")); window.scrollTo(0, 0);
  spToucher("#rct-quitter, .rct-go", () => ouvrirSite(t));
}

// Quitter : d'une partie, vers la page du site ; de la page du site, vers le territoire (dans l'essai, vers son lieu)
function spQuitter() {
  const { t, page } = sp || {}; if (!t) { montrer("maison"); return; }
  if (!page) { ouvrirSite(t); return; }
  if (typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE) { const k = RENCONTRE_LIEUX[0], i = k.indexOf("|"); ouvrirLieu(k.slice(0, i), k.slice(i + 1)); } else versPageTerritoire();
  window.scrollTo(0, 0);
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 700);
}

// ---- La fin de la sortie du jour : combien d'animaux revus, puis ceux dont la page a gagné une rubrique ----
function spFinJour(S) {
  const C = spContenu(S.t), n = S.especesH.length, g = S.faites.map(z => z.pcGain).filter(Boolean), k = g.length;
  const gain = typeof htmlGainEmpreintes === "function" ? htmlGainEmpreintes(S.chosesGain) || "" : "";
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps sp-fin"><h1 class="so-nom">${n === 1 ? "Un animal revu" : `${rctMaj(enLettres(n))} animaux revus`}</h1>
      ${k ? `<p class="sp-reponse">${k === 1 ? "Une page a gagné une rubrique." : `${rctMaj(enLettres(k))} pages ont gagné une rubrique.`}</p><ul>${g.map(x => `<li>${imgMini(photoEsp(x.e), "")}<p><b>${echapper(rctNom(x.e))}</b><span>✎ Sur sa page : ${echapper(nomChapitrePage(x.rub))}</span></p></li>`).join("")}</ul>` : ""}${gain}</div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: `Retour ${spAu(C.nom)}` })}</footer>`;
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return f.call(this, a, ...x); }; };
  env("ouvrirSite", (a, t, ...y) => spContenu(t) ? spOuvrir(t) : a(t, ...y));
  env("dessinerPageSite", (a, ...y) => lieuAffiche && spContenu(lieuAffiche.t) ? spOuvrir(lieuAffiche.t) : a(...y));
  env("sortieDuJourVisible", (a, t, tour) => a(t, tour) || !!(spContenu(t) && spFini(t) && estGardien(t)));
  env("especesHaltesAVenir", (a, t) => spContenu(t) ? new Set() : a(t));   // plus de haltes ici : un ancien tour commencé ne retient personne
  env("htmlFinSite", (a, S) => S.halte === null && spContenu(S.t) ? spFinJour(S) : a(S));
  env("montrer", function (a, vue, ...y) { if (vue !== "rct") { spMinuteries(); sp = null; } return a.call(this, vue, ...y); });
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!sp);   // les fêtes attendent qu'on ait quitté le site
  env("presenterFamillesEnAttente", (a, ...y) => { if (!sp) return a(...y); });
  // « Pour tester » : dans l'essai seulement, le site s'ouvre sans finir les dix lieux
  env("dessinerPageLieu", function (a, ...y) {
    const r = a.apply(this, y), l = lieuAffiche, z = document.querySelector("#vue-lieu .rct-essai"), S = l && !l.site && spContenu(l.t);
    if (z && S && typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE) {
      z.insertAdjacentHTML("beforebegin", `<p class="rct-essai sp-essai"><span>Pour tester</span><button type="button" id="sp-ouvrir">${echapper(rctMaj(S.nom))}</button></p>`);
      document.getElementById("sp-ouvrir").onclick = ev => { if (!rctTrop(ev)) ouvrirSite(l.t); };
    }
    return r;
  });
})();
