// ==================================================================
// 93. LA PAGE DU LIEU, « L'ALBUM » (étape R807, nuit du 1er au 2/01/2027 ; choix d'Aubin : page B « L'album », animation A « Le tirage », case vide 1 « un coin
//   du lieu » ; fiche prompt_menus_et_lieu_code.md, § 2 ; modèle Claude\Reference\maquettes\menus\modele_lieu.html)
//   De haut en bas : la photo du lieu, son nom, une phrase, l'album des animaux rencontrés, et UNE chose à faire. Plus de ronds, plus de « halte » : après trois
//   rencontres, « Vous souvenez-vous d'eux ? », trois phrases, trois animaux. Au retour d'une rencontre nouvelle, la photo se pose comme un tirage papier,
//   puis se range dans l'album. Un toucher passe l'animation. La sauvegarde est faite avant : rien ne se perd.
//   La logique reste celle de 85 et 92 (rctSignes, rctFaites, finaleOuverte, rctRare, flTermine, flSuivant) : seul l'affichage change.
//   Sauvegarde : suivi.rencontre.fetes[lieu].rappel = le nombre de rencontres quand les trois phrases attendent encore (3, 6 ou 9) ; absent partout ailleurs, et dans
//     les anciennes parties : rien ne les bloque.
//   Éteint (LIEU_SOUS_BOIS = false) : la page et la halte de 1.130.0 reviennent.
// ==================================================================
let LIEU_SOUS_BOIS = true;
function reglerLieuSousBois(oui) { LIEU_SOUS_BOIS = !!oui; sbClasse(); }
const sbLieuOui = () => LIEU_SOUS_BOIS && rdMousseOui() && rdOui();
// La classe « sb » sur <html> : le fond, la barre du haut et les onglets du nouveau design ; seulement sur les pages qui l'ont (ce fichier, et 94 pour les menus)
const sbVisible = id => { const v = document.getElementById(id); return !!v && !v.classList.contains("cache"); };
const sbPages = [() => sbLieuOui() && sbVisible("vue-lieu")];
function sbClasse() { document.documentElement.classList.toggle("sb", sbPages.some(f => f())); document.documentElement.classList.toggle("sb-lieux", sbLieuOui()); document.documentElement.classList.toggle("sb-pages", PAGES_SOUS_BOIS && sbLieuOui()); }

const SB_MOTS = ["Zéro", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix", "Onze", "Douze"];
const sbNombre = n => SB_MOTS[n] || String(n);
const sbCourt = x => rctMaj(x.rencontre.autre.noms[0].replace(/^(le |la |les |l['’])/i, ""));
const SB_COCHE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.800l4.600 4.600L19 7.500"/></svg>';
function sbPhrase(k, n, fini, rare) {
  if (fini) return rare ? `Lieu terminé. ${sbNombre(n)} animaux, et un rare.` : `Lieu terminé. ${sbNombre(n)} animaux.`;
  return !k ? `${sbNombre(n)} animaux à rencontrer ici.` : k >= n ? `Vous avez rencontré les ${sbNombre(n).toLowerCase()} animaux.` : `${k} ${k > 1 ? "animaux rencontrés" : "animal rencontré"} sur ${n}.`;
}

// ---- Les trois phrases attendent-elles ? ----
function sbTrois(t, nom) { const L = rctSorties(t, nom); return ((rctLu().suite || {})[rctCle(t, nom)] || []).slice(-3).map(k => L.find(x => x.rencontre.cle === k)).filter(x => x && (x.rencontre.halte || []).length); }
function sbRappel(t, nom) {
  const v = (rctLu().fetes || {})[rctCle(t, nom)] || {}, s = (rctLu().suite || {})[rctCle(t, nom)] || [];
  return !!v.rappel && v.rappel === s.length && !finaleFaite(t, nom) && sbTrois(t, nom).length === 3;
}
function sbPoserRappel(t, nom, n) { if (!sbLieuOui()) return false; flVus(t, nom).rappel = n; return true; }   // appelé par rctFin (85), avant la sauvegarde

// ---- L'écran ----
const sbTuile = x => `<button type="button" class="sb-tuile" data-rct="${x.id}" aria-label="${echapper(rctNom(x.liste[0]))} : rejouer sa rencontre">${rctImg(photoEsp(x.liste[0]), "", "sb-ph")}<small>${echapper(sbCourt(x))}</small></button>`;
const sbReste = (t, nom, n) => `<span class="sb-reste"><span>${flImg(t, nom, "")}</span><small>encore ${n}</small></span>`;
const sbPiste = x => `<button type="button" class="sb-rep" data-rct="${x.id}"><svg viewBox="0 0 40 40" aria-hidden="true">${RCT_PICTOS[x.rencontre.picto] || ""}</svg><span>${echapper(x.titre)}</span></button>`;
const sbTitrePistes = (n, reste) => `<h2>${n > 1 ? "Quelle piste suivez-vous ?" : reste > 1 ? "Une nouvelle piste" : "Une dernière piste"}</h2>`;
function sbZone(t, nom) {   // ce qu'il y a à faire, une seule chose à la fois
  const c = chapitreParNom(t, nom), s = rctSignes(t, nom), L = rctSorties(t, nom), reste = L.filter(x => !sortieFinie(x)).length, faite = finaleFaite(t, nom), fini = flTermine(t, nom);
  const rejouer = faite ? `<button type="button" class="sb-rep" id="rct-finale"><span>Rejouer le quizz</span></button>` : "";
  if (sbRappel(t, nom)) return `<h2>Vous souvenez-vous d'eux ?</h2><p>Trois phrases, trois animaux à retrouver. ${reste ? "Ensuite, de nouvelles pistes." : "Ensuite, le quizz du lieu."}</p><button type="button" class="sb-go" id="sb-rappel">C'est parti</button>`;
  if (s.length) return sbTitrePistes(s.length, reste) + s.map(sbPiste).join("");
  if (!faite && finaleOuverte(t, c)) return `<button type="button" class="sb-go" id="rct-finale">${echapper(typeof qzTitre === "function" && qzActif(t, nom) ? qzTitre(t, nom) : "Le quizz du lieu")}</button>`;
  if (rctRare(t, nom)) return `<h2>Un animal rare vit ici</h2><p>Saurez-vous dire son nom ?</p><button type="button" class="sb-go" id="rct-rare">Suivre sa piste</button>${rejouer}`;
  if (fini) { const apres = flSuivant(t, nom);
    return `${apres ? `<button type="button" class="sb-ligne" id="sb-suivant">${flImg(t, apres, "")}<span><small>Lieu suivant</small><b>${echapper(apres)}</b></span></button>` : ""}<button type="button" class="sb-go" id="fl-suite">${apres ? "Y aller" : "Retour à la carte"}</button>${rejouer}`; }
  return rejouer;
}
function sbHtmlLieu(t, nom, avant) {   // avant : l'état d'avant la rencontre qui vient de finir { f, zone }
  const f = avant ? avant.f : rctFaites(t, nom), n = rctSorties(t, nom).length, fini = !avant && flTermine(t, nom), T = fini && flTresor(t, nom), e = T && tresorTrouve(T) && especeDuTresor(T), k = f.length;
  const rare = e ? `<button type="button" class="sb-tuile" id="fl-ici">${rctImg(photoEsp(e), "", "sb-ph")}<small>${echapper(e.nom_courant)} <b>rare</b></small></button>` : "";
  return `<section class="sb-lieu"><div class="sb-tete${k ? " petite" : ""}">${flImg(t, nom, "")}</div><div class="sb-corps"><h1>${echapper(nom)}</h1><p class="sb-phrase" role="status">${echapper(sbPhrase(k, n, fini, e))}</p>
    <div class="sb-album${k ? "" : " ferme"}"><div class="sb-rangee" role="group" aria-label="Vos animaux d'ici">${rare}${f.slice().reverse().map(sbTuile).join("")}${k < n ? sbReste(t, nom, n - k) : ""}</div></div><div class="sb-zone">${avant ? avant.zone : sbZone(t, nom)}</div></div></section>`;
}
function sbBrancher(l) {
  const z = document.querySelector("#vue-lieu .sb-lieu"); if (!z || !l) return; const { t, nom } = l, sur = (sel, f) => { const b = z.querySelector(sel); if (b) b.onclick = ev => { if (!rctTrop(ev)) f(ev); }; };
  z.querySelectorAll("[data-rct]").forEach(b => { b.onclick = ev => { if (rctTrop(ev)) return; const x = rctParId(b.dataset.rct); if (b.classList.contains("sb-rep")) sbSuivre(b, x); else lancerRencontre(x); }; });
  sur("#rct-finale", () => { const g = document.querySelector("#vue-lieu #exp-finale"); if (g) g.click(); else lancerFinale(t, nom); });
  sur("#rct-rare", () => { const T = rctRare(t, nom); if (T) ouvrirPisteTresor(T); });
  sur("#sb-rappel", () => sbJouerRappel(t, nom));
  for (const s of ["#fl-suite", "#sb-suivant"]) sur(s, () => flAller(t, flSuivant(t, nom)));
  sur("#fl-ici", () => { if (typeof retourPageSuivant !== "undefined") retourPageSuivant = { texte: `← ${texteRetourLieu(nom)}`, bouton: texteRetourLieu(nom), action: () => { ouvrirLieu(t, nom); window.scrollTo(0, 0); } }; ouvrirPageEspece(especeDuTresor(flTresor(t, nom))); window.scrollTo(0, 0); });
}

// ---- Les mouvements (« Le tirage ») : seulement des déplacements et des fondus, sauf la hauteur de l'album à la première rencontre ----
let sbJeu = null;   // l'animation en cours { l, passe }
const SB_DOUX = "cubic-bezier(.3,.7,.2,1)", SB_ENTRE = [{ opacity: 0, transform: "rotateX(-85deg)" }, { opacity: 1, transform: "none" }], SB_SORT = [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "rotateX(85deg)" }];
const sbBouge = (e, k, d, o) => e.animate(k, { duration: d, easing: (o && o.e) || SB_DOUX, delay: (o && o.w) || 0, fill: "both" }).finished;
const sbAttend = ms => new Promise(r => setTimeout(r, ms));
const sbEntrer = z => Promise.all([...z.children].map((x, i) => sbBouge(x, SB_ENTRE, 420, { w: i * 110 })));
const sbSortir = (z, sauf) => Promise.all([...z.children].filter(x => x !== sauf).map(x => sbBouge(x, SB_SORT, 240)));
// On choisit une piste : elle passe en miel, les autres se retournent, la rencontre s'ouvre en fondu
let sbAvant = null;   // ce que montrait la page avant la rencontre : les pistes, les compteurs du haut
function sbSuivre(b, x) {
  const z = b.parentNode; if (z.dataset.pris) return; z.dataset.pris = "1";
  const s = document.getElementById("stats"); sbAvant = { id: x.id, pistes: [...z.querySelectorAll(".sb-rep")].map(y => y.dataset.rct), stats: s ? s.innerHTML : "" };
  b.classList.add("pris");
  if (rctCalme() || !b.animate) { lancerRencontre(x); return; }
  const partir = () => rctFondu(() => lancerRencontre(x)), ici = () => z.isConnected && sbVisible("vue-lieu");
  sbSortir(z, b).then(() => sbAttend(120)).then(() => { if (ici()) partir(); }, () => {});
}
// Au retour d'une rencontre nouvelle. La page est déjà dessinée dans son état final ; on rejoue le passage, puis on remet l'état final.
async function sbTirage(l, x, copie) {
  const { t, nom } = l, page = document.querySelector("#vue-lieu .sb-lieu"), f = rctFaites(t, nom), moi = f.findIndex(y => y.id === x.id); if (!page || moi < 0) { if (copie) copie.remove(); return; }
  const jeu = sbJeu = { l }, vif = () => { if (sbJeu !== jeu) throw 0; }, stats = document.getElementById("stats"), finHtml = stats ? stats.innerHTML : "", A = sbAvant && sbAvant.id === x.id ? sbAvant : null; sbAvant = null;
  const poses = []; if (copie) poses.push(copie);
  const fini = () => {   // l'état final, d'où qu'on vienne (la fin, un toucher, un autre écran)
    if (sbJeu !== jeu) return; sbJeu = null; document.removeEventListener("click", passer, true); document.removeEventListener("keydown", passer, true); poses.forEach(n => n.remove());
    const p = document.querySelector("#vue-lieu .sb-lieu"); if (stats && A && stats.innerHTML !== finHtml && A.stats) afficherStats();
    if (p && lieuAffiche && lieuAffiche.t === t && lieuAffiche.nom === nom) { p.outerHTML = sbHtmlLieu(t, nom); sbBrancher(lieuAffiche); }
    setTimeout(() => { if (typeof suiteFetes === "function") suiteFetes(); if (typeof presenterFamillesEnAttente === "function") presenterFamillesEnAttente(); }, 500);
  };
  const passer = ev => { if (ev.type === "keydown" && !["Enter", " ", "Escape"].includes(ev.key)) return; if (ev.target.closest && ev.target.closest("#barre, #essai-bandeau")) { fini(); return; } ev.preventDefault(); ev.stopPropagation(); fini(); };   // un toucher passe l'animation ; sur un onglet, il l'ouvre
  jeu.fini = fini; setTimeout(() => { if (sbJeu === jeu) { document.addEventListener("click", passer, true); document.addEventListener("keydown", passer, true); } }, 250);
  try {
    const e = x.liste[0], src = srcEcran(photoEsp(e)), k = f.length - 1, prem = k === 0, n = rctSorties(t, nom).length, pistes = (A ? A.pistes : []).map(rctParId).filter(Boolean);
    const im = new Image(); im.src = src; await Promise.race([im.decode().catch(() => {}), sbAttend(900)]); vif();
    page.outerHTML = sbHtmlLieu(t, nom, { f: f.filter(y => y.id !== x.id), zone: pistes.length ? sbTitrePistes(pistes.length, n - k) + pistes.map(sbPiste).join("") : "" });
    const p = document.querySelector("#vue-lieu .sb-lieu"), q = s => p.querySelector(s), z = q(".sb-zone"), ancien = z.querySelector(`[data-rct="${x.id}"]`); if (ancien) ancien.style.visibility = "hidden";
    if (stats && A && A.stats) stats.innerHTML = A.stats; window.scrollTo(0, 0);
    // la photo se pose comme un tirage papier
    document.body.insertAdjacentHTML("beforeend", `<div class="sb-ombre" aria-hidden="true"></div><div class="sb-tirage" aria-hidden="true"><img src="${src}" alt=""><b>${echapper(sbCourt(x))}</b></div>`);
    const carte = document.body.lastElementChild, ombre = carte.previousElementSibling; poses.push(carte, ombre);
    const W = carte.offsetWidth, H = carte.offsetHeight, X = (innerWidth - W) / 2, Y = Math.max(40, (innerHeight - H) * .42);
    sbBouge(ombre, [{ opacity: 0 }, { opacity: .5 }], 360); if (copie) sbBouge(copie, [{ opacity: 1 }, { opacity: 0 }], 360).then(() => copie.remove(), () => {});
    await sbBouge(carte, [{ opacity: 0, transform: `translate(${X - 18}px,${Y - 46}px) rotate(-9deg) scale(1.16)` }, { opacity: 1, transform: `translate(${X + 6}px,${Y + 8}px) rotate(-3deg) scale(1)` }], 460, { e: "cubic-bezier(.2,.9,.3,1)" }); vif();
    const album = q(".sb-album"), rangee = q(".sb-rangee");
    if (prem) {   // la première rencontre : la photo du lieu se resserre, l'album s'ouvre
      rangee.insertAdjacentHTML("afterbegin", sbTuile(x)); const h = rangee.offsetHeight; rangee.firstElementChild.remove();
      const tete = q(".sb-tete"), h0 = tete.offsetHeight; tete.classList.add("petite"); const h1 = tete.offsetHeight;
      album.classList.remove("ferme"); await Promise.all([sbBouge(tete, [{ height: h0 + "px" }, { height: h1 + "px" }], 560), sbBouge(album, [{ height: 0 }, { height: h + "px" }], 560)]); vif();
    }
    await sbAttend(prem ? 250 : 650); vif();
    // elle se redresse et se range ; les autres se poussent
    const avant = [...rangee.children].map(y => [y, y.getBoundingClientRect().left]); rangee.insertAdjacentHTML("afterbegin", sbTuile(x)); const tuile = rangee.firstElementChild, cadre = tuile.querySelector("img"); tuile.style.opacity = 0;
    avant.forEach(([y, g]) => sbBouge(y, [{ transform: `translateX(${g - y.getBoundingClientRect().left}px)` }, { transform: "none" }], 560));
    const c = cadre.getBoundingClientRect(), i = carte.firstElementChild, r = c.width / i.offsetWidth; sbBouge(ombre, [{ opacity: .5 }, { opacity: 0 }], 520);
    await sbBouge(carte, [{ transform: `translate(${X + 6}px,${Y + 8}px) rotate(-3deg) scale(1)` }, { transform: `translate(${c.left - i.offsetLeft * r}px,${c.top - i.offsetTop * r}px) rotate(0deg) scale(${r})` }], 620, { e: "cubic-bezier(.5,0,.2,1)" }); vif();
    tuile.style.opacity = 1; await sbBouge(carte, [{ opacity: 1 }, { opacity: 0 }], 160); vif(); carte.remove(); ombre.remove();
    // le compte, « encore N », les compteurs du haut
    const ph = q(".sb-phrase"), re = q(".sb-reste"); await sbBouge(ph, [{ opacity: 1 }, { opacity: 0 }], 140); vif(); ph.textContent = sbPhrase(k + 1, n); sbBouge(ph, [{ opacity: 0 }, { opacity: 1 }], 240);
    if (re) { if (k + 1 < n) re.querySelector("small").textContent = `encore ${n - k - 1}`; else sbBouge(re, [{ opacity: 1 }, { opacity: 0 }], 240); }
    if (stats && A && A.stats) afficherStats();
    // la suite : une nouvelle piste à la place de celle qu'on a suivie, ou l'autre bloc
    const s = rctSignes(t, nom), neuves = s.filter(y => !pistes.some(w => w.id === y.id)), gardees = s.length && !sbRappel(t, nom) && ancien && pistes.filter(y => y.id !== x.id).every(y => s.some(w => w.id === y.id)) && neuves.length <= 1;
    if (!gardees) { await sbAttend(200); vif(); await sbSortir(z); vif(); z.innerHTML = sbZone(t, nom); await sbEntrer(z); }
    else if (neuves.length) { ancien.insertAdjacentHTML("beforebegin", sbPiste(neuves[0])); const b = ancien.previousElementSibling; ancien.remove(); await sbBouge(b, SB_ENTRE, 440); }
    else { const h = ancien.offsetHeight; ancien.style.overflow = "hidden"; await sbBouge(ancien, [{ height: h + "px", minHeight: h + "px", marginTop: getComputedStyle(ancien).marginTop }, { height: 0, minHeight: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0 }], 300); }
    vif();
  } catch (err) { if (err && typeof console !== "undefined" && sbJeu === jeu) console.warn("tirage", err); }
  fini();
}

// ---- « Vous souvenez-vous d'eux ? » : trois phrases, trois animaux (la halte de R537, même jeu) ----
function sbJouerRappel(t, nom) {
  const T = sbTrois(t, nom); if (T.length !== 3) { delete flVus(t, nom).rappel; sauvegarder(); ouvrirLieu(t, nom); return; }
  const der = T[2], { file, portraits } = rctOrdreHalte(T.map(x => x.rencontre.cle)), trois = portraits.map(k => T.find(x => x.rencontre.cle === k));
  const laPhrase = k => { const x = T.find(y => y.rencontre.cle === k), l = x.rencontre.halte, v = rctSuivi().vus[x.id] || {}; return l.find(h => h.s[0] === v.halte) || l.find(h => !h.s.includes(v.dernierFait)) || l[0]; };
  let i = 0, pris = false;
  rctFondu(() => {
    montrer("rct"); const moi = rct = { x: der, z: der.rencontre, e: der.liste[0], t, nom, crois: [], file: [], total: 1, erreurs: 0, fini: false, rappel: true };
    rctCharger(trois.map(x => srcEcran(photoEsp(x.liste[0]))));
    const dire = () => { const p = laPhrase(file[i]); rctDit(rctIci(file[i]), p.s); sauvegarder(); return p.t; };
    const L = file.map(k => laPhrase(k).t), haut = rdLong(L);
    rctEcran(4, `<p class="sb-rang">Phrase 1 sur 3</p><h1 class="rct-qg sb-dit" aria-live="polite">${echapper(haut)}</h1>${rdCartes(trois.map((x, j) => [x.liste[0], photoEsp(x.liste[0]), j])).replace("rct-deux rd-cartes", "rct-deux rd-cartes sb-trois")}<p class="sp-lu" role="status"></p>`, "", null, { src: "", genre: "nu", cle: "rappel" });
    const h = rctQ(".sb-dit"), B = [...rctZone().querySelectorAll(".sb-trois > button")], barre = () => { const b = rctQ(".rct-barre"); b.setAttribute("aria-valuenow", Math.round(100 * i / 3)); b.firstElementChild.style.width = Math.max(4, 100 * i / 3) + "%"; };
    h.style.minHeight = h.offsetHeight + "px"; h.textContent = dire();   // la place de la phrase la plus longue : les photos ne bougent pas
    B.forEach((b, j) => b.onclick = ev => {
      if (rctTrop(ev) || pris || b.disabled || rct !== moi) return;
      if (trois[j].rencontre.cle !== file[i]) { b.classList.add("choisi"); b.disabled = true; rctSon("mauvaise"); rctQ(".sp-lu[role]").textContent = "Ce n'est pas cet animal. Essayez encore."; return; }
      pris = true; b.classList.add("ok"); rctSon("bonne"); rctQ(".sp-lu[role]").textContent = "Oui."; i++; barre();
      if (i === 3) { delete flVus(t, nom).rappel; sauvegarder(); }   // noté tout de suite : quitter maintenant ne le redemande pas
      rctInstant(RV_JUSTE, () => rct === moi, () => {
        if (i === 3) { sbApresRappel = true; rctFondu(rctQuitter); return; }
        const suite = () => { B.forEach(y => { y.className = ""; y.disabled = false; }); h.textContent = dire(); rctQ(".sb-rang").textContent = `Phrase ${i + 1} sur 3`; pris = false; };
        if (rctCalme() || !h.animate) { suite(); return; }
        sbBouge(h, [{ opacity: 1 }, { opacity: 0 }], 180).then(() => { if (rct !== moi) return; suite(); sbBouge(h, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 280); }, () => {});
      });
    });
  });
}
let sbApresRappel = false;

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return f.call(this, a, ...x); }; };
  env("rctHtmlSignes", (a, t, nom, ...y) => sbLieuOui() && rctActif(t, nom) ? sbHtmlLieu(t, nom) : a(t, nom, ...y));
  env("dessinerPageLieu", function (a, ...y) {
    const r = a.apply(this, y), l = lieuAffiche, z = document.querySelector("#vue-lieu .sb-lieu"); sbClasse(); if (!z || !l) return r;
    sbBrancher(l);
    if (sbApresRappel) { sbApresRappel = false; const o = z.querySelector(".sb-zone"); if (!rctCalme() && o.animate) sbEntrer(o).catch(() => {}); }
    return r;
  });
  env("rctQuitter", function (a, ...y) {
    const r = rct, v = rctZone(); if (!sbLieuOui() || !r || !r.arrive || !r.fini || rctCalme() || !v.animate) return a.apply(this, y);
    const copie = v.cloneNode(true); copie.classList.add("sb-copie"); copie.setAttribute("aria-hidden", "true"); copie.inert = true; document.body.appendChild(copie);   // l'écran qu'on quitte, le temps de son fondu
    sbJeu = { l: null };   // les fêtes attendent déjà
    const res = a.apply(this, y);
    if (sbVisible("vue-lieu") && lieuAffiche && lieuAffiche.t === r.t && lieuAffiche.nom === r.nom && !(typeof annonceRare !== "undefined" && annonceRare)) sbTirage({ t: r.t, nom: r.nom }, r.x, copie); else { sbJeu = null; copie.remove(); }
    return res;
  });
  env("montrer", function (a, vue, ...y) { if (sbJeu && sbJeu.fini && vue !== "lieu") sbJeu.fini(); const r = a.call(this, vue, ...y); sbClasse(); return r; });
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!sbJeu);
  env("presenterFamillesEnAttente", (a, ...y) => { if (!sbJeu) return a(...y); });
})();
