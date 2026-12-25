// ==================================================================
// 85. LA RENCONTRE (étape R531, 25/12/2026 ; choix d'Aubin du 25/12, « 1A · 2A · 3A · 4A · 5A » ; fiche prompt_rencontre_code.md)
//   Critère : « Une partie, un animal. On le trouve en réfléchissant, on reste avec lui, et le lendemain on sait encore en
//   raconter deux choses. Deux parties de suite ne se jouent pas pareil. »
//   • Où : seulement les lieux de RENCONTRE_LIEUX (l'essai : les Monts d'Arrée). Partout ailleurs, rien ne change.
//   • La page du lieu : sa photo en plein écran, son nom, trois signes de sortes différentes (rctSignes).
//   • Une rencontre (écran #vue-rct, R532, choix « 1B · 2A · 3B · 4A · 5A · 6A+B ») : j'écarte (deux indices, quatre animaux, et
//     l'animal du dernier doute entre aussi au carnet) · l'apparition · deux moments parmi pari, cartes, en ce moment, souvenir · la fin
//     (deux choses apprises, et ce qui l'aide ici quand c'est sûr) ; toutes les trois rencontres, le petit point.
//   • La règle « épuré » : un écran = une image, une phrase utile, un geste ; une consigne ne se montre que la première fois (rctConsigne).
//   • Le contenu : Données\rencontres.xlsx, Outils\gen_rencontres.py → rencontres.js (RENCONTRES).
//   Comment c'est branché : pour ces lieux, expeditionsDuChapitre (17) rend une « sortie » par rencontre (x.rencontre). La médaille,
//     la finale, l'Accueil et la carte comptent alors tout seuls. Les vraies sorties du lieu (expeditionsDuChapitreTout) continuent
//     de décrire le lieu et sa finale ; celles déjà faites restent dans la sauvegarde.
//   Sauvegarde : suivi.sorties["rencontre|territoire|lieu|clé"] (comme une sortie finie), suivi.rencontre = { derniere, suite, souvenirs,
//     consignes (déjà lues), vus (ce qui a été montré, par animal), formes, paire (la dernière), derniers }. Une sauvegarde de R531 marche telle quelle.
//   L'essai : essai_rencontre.html (jeu.html?essai=arree) a SA sauvegarde (00_ouverture.js, 02) : la vraie partie n'est pas touchée.
//   R531b : la rencontre n'est allumée que dans l'essai, ouvert par « Pour tester » dans les Réglages (11). Pour l'offrir à tous : RENCONTRE = true.
// ==================================================================
let RENCONTRE = typeof ESSAI_RENCONTRE !== "undefined" && !!ESSAI_RENCONTRE;   // R531b : dans la vraie partie, elle reste éteinte ; elle ne s'allume que dans l'essai
const RENCONTRE_LIEUX = ["Massif armoricain|Monts d'Arrée"];
const RCT_GAIN = 3, RCT_GAIN_CROISE = 1;   // comme une sortie : +1 l'animal, +2 la fin ; +1 par animal croisé, une seule fois
function reglerRencontre(oui) { RENCONTRE = !!oui; }

// ---- Le contenu et l'ordre des signes ----
function rctCle(t, nom) { return t + "|" + nom; }
function rctActif(t, nom) { return RENCONTRE && RENCONTRE_LIEUX.includes(rctCle(t, nom)) && typeof RENCONTRES !== "undefined" && !!RENCONTRES[rctCle(t, nom)]; }
const rctMemo = new Map();
function rctSorties(t, nom) {   // une « sortie » par rencontre, dans l'ordre du classeur ; son titre est le signe, jamais l'animal
  const k = rctCle(t, nom);
  if (!rctMemo.has(k)) {
    const c = chapitreParNom(t, nom);
    rctMemo.set(k, (RENCONTRES[k] || []).map((z, i) => ({ id: `rencontre|${k}|${z.cle}`, territoire: t, chapitre: nom, ordre: i + 1, titre: z.signe, milieu: "",
      photo: c ? c.photo : "", especes: [z.espece], liste: [especeParNom(z.espece)].filter(Boolean), rencontre: z })).filter(x => x.liste.length));
  }
  return rctMemo.get(k).slice();
}
function rctParId(id) {
  if (!String(id || "").startsWith("rencontre|")) return null;
  for (const k of RENCONTRE_LIEUX) { const i = k.indexOf("|"), x = rctActif(k.slice(0, i), k.slice(i + 1)) && rctSorties(k.slice(0, i), k.slice(i + 1)).find(y => y.id === id); if (x) return x; }
  return null;
}
function rctSuivi() { const r = suivi.rencontre = suivi.rencontre || {}; for (const c of ["derniere", "suite", "souvenirs", "consignes", "vus", "formes"]) r[c] = r[c] || {}; return r; }
function rctLu() { return (typeof suivi === "object" && suivi && suivi.rencontre) || {}; }
// Les signes du moment : trois au plus, de sortes différentes, les animaux de la saison d'abord. La sorte qu'on vient de jouer
//   n'y est pas, ni un choix qui obligerait plus tard à jouer deux fois de suite la même sorte.
function rctSignes(t, nom) {
  const rang = x => { const v = seVoitEnSaison(x.liste[0]); return v === false ? 1 : 0; };
  const reste = rctSorties(t, nom).filter(x => !sortieFinie(x)).sort((a, b) => rang(a) - rang(b) || a.ordre - b.ordre);
  const derniere = (rctLu().derniere || {})[rctCle(t, nom)] || "", nb = {};
  for (const x of reste) nb[x.rencontre.maniere] = (nb[x.rencontre.maniere] || 0) + 1;
  const possible = m => {   // après m, le reste peut-il encore alterner ?
    const n = reste.length - 1;
    return Object.keys(nb).every(k => { const c = nb[k] - (k === m ? 1 : 0); return c <= n - c + (k === m ? 0 : 1); });
  };
  const choisir = ok => { const pris = []; for (const x of reste) { const m = x.rencontre.maniere; if (pris.length < 3 && ok(m) && !pris.some(y => y.rencontre.maniere === m)) pris.push(x); } return pris; };
  for (const ok of [m => m !== derniere && possible(m), m => m !== derniere, () => true]) { const l = choisir(ok); if (l.length) return l; }
  return [];
}

// ---- La partie (R532 : un écran = une image, une phrase utile, un geste) ----
//   j'écarte (deux indices, quatre animaux) → l'apparition → deux moments parmi pari, cartes, en ce moment, souvenir → la fin
let rct = null;   // { x, z, e, t, nom, crois: [espèces], appris: [phrases], montres: [moments], erreurs, fini, medaille }
const rctZone = () => document.getElementById("vue-rct");
const rctQ = s => rctZone().querySelector(s);
const rctMaj = s => s.charAt(0).toUpperCase() + s.slice(1);
const rctNom = e => rctMaj(leNom(e));
const rctDuNom = e => leNom(e).replace(/^le /, "du ").replace(/^(la |l')/, "de $1");
const rctImg = (src, alt, cl) => `<img class="${cl || "rct-ph"}" src="${srcEcran(src)}" alt="${echapper(alt || "")}" onerror="if (this.src.includes('/moy/')) this.src='${src}'">`;
const rctSon = s => { if (typeof jouerSon === "function") { try { jouerSon(s); } catch (err) { /* rien */ } } };
const rctTrop = ev => typeof toucherTropRapproche === "function" && toucherTropRapproche(ev);
const rctCalme = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rctBoutons = () => [...rctZone().querySelectorAll("[data-i]")];
const rctEmpreinte = (e, alt) => `<img src="Empreintes/${slugPhotoRct(e)}.svg" alt="${echapper(alt || "")}">`;
function slugPhotoRct(e) { return String(e.photo || "").split("/").pop().replace(/\.\w+$/, ""); }
// La consigne d'un geste : à l'écran la première fois seulement ; ensuite, pour les lecteurs d'écran
function rctConsigne(geste, texte) {
  const c = rctSuivi().consignes, deja = c[geste];
  c[geste] = 1;
  return `<p class="rct-consigne${deja ? " rct-lu" : ""}">${echapper(texte)}</p>`;
}

function lancerRencontre(x) {
  if (!x || !x.rencontre) return;
  if (!estOuverte(x)) { afficherBulle("Ce lieu n'est pas encore ouvert"); return; }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof noterPartie === "function") noterPartie();
  if (typeof prendreDepuisAccueil === "function") prendreDepuisAccueil();
  if (typeof choisirChapitre === "function") choisirChapitre(x.territoire, x.chapitre);
  const c = chapitreParNom(x.territoire, x.chapitre);
  rct = { x, z: x.rencontre, e: x.liste[0], t: x.territoire, nom: x.chapitre, crois: [], appris: [], montres: [], erreurs: 0, fini: false,
    avant: empreintesTotal(), medaille: medailleLieu(x.territoire, c) };
  montrer("rct");
  rctPiste();
}
// Un écran : son avancée (0 à 100), son contenu, le bouton du bas
function rctEcran(pc, html, bouton, action) {
  arreterCri();
  rctZone().classList.remove("noir");
  rctZone().innerHTML = `<div class="rct-tete"><button type="button" id="rct-quitter" aria-label="Quitter la rencontre">←</button><div class="rct-barre" role="progressbar" aria-label="Avancée" aria-valuenow="${Math.round(pc)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div></div>
    <div class="rct-corps" aria-live="polite">${html}</div><div class="rct-pied"></div>`;
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) rctQuitter(); };
  if (bouton) rctSuite(bouton, action);
  window.scrollTo(0, 0);
}
function rctSuite(texte, action) {
  const p = rctQ(".rct-pied"); p.innerHTML = `<button type="button" class="rct-go">${echapper(texte)}</button>`;
  p.firstChild.onclick = ev => { if (!rctTrop(ev)) action(); };
}
function rctAmener(z) { if (z) z.scrollIntoView({ block: "nearest", behavior: rctCalme() ? "auto" : "smooth" }); }
function rctDire(texte, non) {   // l'explication, sous les réponses, amenée sous les yeux
  const z = rctQ(".rct-ex"); z.innerHTML = `<p class="rct-dit${non ? " non" : ""}">${echapper(texte)}</p>`; rctAmener(z);
}
function rctQuitter() {
  const r = rct; arreterCri(); rct = null; rctZone().classList.remove("noir");
  if (!r) { montrer("maison"); return; }
  const retour = () => {
    ouvrirLieu(r.t, r.nom);
    if (r.fini) {
      const n = empreintesTotal() - r.avant, m = medailleLieu(r.t, chapitreParNom(r.t, r.nom)), dit = [];
      if (m > r.medaille && MEDAILLES_LIEU[m]) dit.push(MEDAILLES_LIEU[m].titre);
      if (n > 0) dit.push(`+ ${n} empreinte${n > 1 ? "s" : ""}`);
      if (dit.length) afficherBulle(dit.join(" · "));
      setTimeout(() => { if (typeof verifierOuverture === "function") verifierOuverture(); }, 500);
    }
    if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 700);
  };
  // la piste de l'espèce rare s'ouvre quand le lieu est fini : son annonce passe avant la page du lieu, comme après une sortie (70)
  const rare = r.fini && typeof rareAAnnoncer === "function" ? rareAAnnoncer({ fin: true, x: r.x }) : null;
  if (rare) { ouvrirAnnonceRare(rare, retour); document.querySelectorAll(".er-texte").forEach(rctMots); } else retour();
}
// Un animal entre au carnet, comme un animal rencontré aujourd'hui
function rctAuCarnet(e) {
  const nouvelle = !estReconnue(e);
  if (!estIdentifiee(e)) { marquerVue(e); acquerir(e, IDENTIFICATION); }
  if (typeof noterTerrain === "function") noterTerrain(e, cleLieuNote(rct.t, rct.nom), "A", { nouvelle });
  sauvegarder();
}
function rctCroiser(e) { if (e && e !== rct.e && !rct.crois.includes(e)) { rct.crois.push(e); rctAuCarnet(e); } }

// 1. J'écarte (2A) : le premier indice laisse au moins deux animaux, le second un seul. Écarter un animal possible : il reste, avec la raison.
function rctIndice(i) {
  const n = rct.z.indices[i], dessin = /\.svg$/.test(n.img || "");
  return `<div class="rct-indice">${n.img ? (dessin ? `<img class="rct-dessin" src="${n.img}" alt="">` : rctImg(n.img, "", "rct-ph basse")) : ""}<p>${echapper(n.t)}</p></div>`;
}
function rctPiste() {
  const l = melanger(rct.z.pistes.slice()); let reste = l.filter(p => p.k === 1).length;
  rctEcran(10, `<div class="rct-indices">${rctIndice(0)}</div>${rctConsigne("ecarter", "Touchez les animaux que cet indice rend impossibles.")}
    <div class="rct-choix rct-noms">${l.map((p, i) => `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(p.n)}</b></button>`).join("")}</div>`);
  const dire = (b, texte) => { const s = b.querySelector("small") || b.appendChild(document.createElement("small")); s.textContent = texte; };
  rctBoutons().forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const p = l[b.dataset.i];
    if (p.k !== 1) { rct.erreurs++; rctSon("mauvaise"); dire(b, p.g); b.classList.add("garde"); return; }
    b.classList.add("ecarte"); b.disabled = true; dire(b, p.x); rctSon("bonne");
    if (--reste === 0) setTimeout(() => { if (rct && b.isConnected) rctSecondIndice(l); }, 350);
  });
}
function rctSecondIndice(l) {
  const m = rct.z.maniere;
  rctQ(".rct-barre i").style.width = "20%";
  rctBoutons().forEach(b => { if (l[b.dataset.i].k === 1) b.classList.add("loin"); else if (m === "detail" || m === "voix") b.remove(); });   // les écartés passent en bas, avec leur raison
  if (m === "detail" || m === "voix") {
    rctZone().querySelectorAll(".rct-indices, .rct-consigne").forEach(n => n.remove());
    rctBoutons().forEach(b => b.removeAttribute("data-i"));
    window.scrollTo(0, 0);
    if (m === "detail") rctDetail(); else rctVoix(l.filter(p => p.k !== 1));
    return;
  }
  const c = rctQ(".rct-consigne"); if (c) c.remove();
  rctQ(".rct-indices").insertAdjacentHTML("beforeend", rctIndice(1));
  rctQ(".rct-noms").insertAdjacentHTML("beforebegin", rctConsigne("trouver", "Il n'en reste qu'un. Touchez-le."));
  window.scrollTo({ top: 0, behavior: rctCalme() ? "auto" : "smooth" });
  rctBoutons().forEach(b => {
    const p = l[b.dataset.i]; if (p.k === 1) return;
    b.classList.remove("garde"); const s = b.querySelector("small"); if (s) s.remove();
    b.onclick = ev => {
      if (rctTrop(ev)) return;
      if (p.k) { rct.erreurs++; rctSon("mauvaise"); b.classList.add("ecarte", "non"); b.disabled = true; b.insertAdjacentHTML("beforeend", `<small>${echapper(p.x)}</small>`); return; }
      rctSon("bonne"); rctDoute();
    };
  });
}
// L'animal trouvé, puis celui du dernier doute : une photo, une phrase, et il entre au carnet
function rctDoute(trouve) {
  const d = rct.z.doute, e = especeParNom(d.e), z = rctQ(".rct-corps");
  arreterCri(); rctCroiser(e);
  z.querySelectorAll(".rct-noms, .rct-consigne, .rct-indices, .rct-deux, .rct-lire, .rct-ex, .rct-ecoute").forEach(n => n.remove());
  z.insertAdjacentHTML("beforeend", `<p class="rct-rep ok rct-trouve"><b>${echapper(rctNom(rct.e))}</b>${trouve ? `<small>${echapper(trouve)}</small>` : ""}</p>
    <figure class="rct-doute">${rctImg(photoEsp(e), e.nom_courant, "rct-ph basse")}<figcaption>${echapper(d.t)}</figcaption></figure>`);
  rctSuite("Approcher", rctApparition);
  window.scrollTo(0, 0);
}
// Rendre un cri à son animal (6B) : une écoute, deux photos ; « Pas de son ? » l'écrit
function rctCri(p, juste, texte, faux, suite) {   // p : les deux animaux ; faux(e) : la phrase quand on se trompe
  const l = melanger(p.slice());
  return { html: `<div class="rct-ecoute">${boutonEcoute(fichierSon(juste), { taille: "moyen", texte: "Écouter" })}</div>${rctConsigne("cri", "Écoutez, puis touchez l'animal qui chante.")}
    <div class="rct-deux">${l.map((e, i) => `<button type="button" data-i="${i}">${imgMini(photoEsp(e), "")}<span>${echapper(rctNom(e))}</span></button>`).join("")}</div><div class="rct-ex" role="status"></div><button type="button" class="rct-lien rct-lire">Pas de son ?</button>`,
    brancher() {
      rctQ(".ecoute").onclick = ev => toucherEcoute(ev.currentTarget);
      rctQ(".rct-lire").onclick = ev => { const n = document.createElement("p"); n.className = "rct-indice rct-lire"; n.textContent = texte; ev.currentTarget.replaceWith(n); };
      rctBoutons().forEach(b => b.onclick = ev => {
        if (rctTrop(ev)) return;
        const e = l[b.dataset.i];
        if (e === juste) { rctSon("bonne"); b.classList.add("ok"); rctBoutons().forEach(y => y.disabled = true); suite(b); return; }
        rct.erreurs++; rctSon("mauvaise"); b.classList.add("non"); b.disabled = true; rctDire(faux(e), true);
      });
    } };
}
function rctVoix(l) {
  const c = rctCri(l.map(p => especeParNom(p.e)), rct.e, rct.z.indices[1].t, e => l.find(p => p.e === e.nom_courant).x, () => rctDoute());
  rctQ(".rct-corps").insertAdjacentHTML("afterbegin", c.html); c.brancher();
}
// Un détail à toucher sur la photo : deux aides, puis il se montre
function rctDetail() {
  const z = rct.z; let n = 0;
  rctQ(".rct-corps").insertAdjacentHTML("afterbegin", `<button type="button" class="rct-photo" aria-label="La photo : touchez le détail">${rctImg(z.indices[1].img, "")}</button><p class="rct-q">${echapper(z.indices[1].t)}</p><div class="rct-ex" role="status"></div>`);
  const b = rctQ(".rct-photo");
  const fini = trouve => {
    b.disabled = true; b.querySelectorAll(".rct-rond").forEach(i => i.remove());
    b.insertAdjacentHTML("beforeend", `<i class="rct-rond" style="left:${z.rond[0]}%;top:${z.rond[1]}%"></i>`);
    if (!trouve) rct.erreurs++;
    rctSon(trouve ? "bonne" : "mauvaise");
    rctZone().querySelectorAll(".rct-q, .rct-noms").forEach(n => n.remove()); rctDire(z.trouve);
    rctSuite("Continuer", () => { rctQ(".rct-photo").remove(); rctDoute(); });
  };
  b.onclick = ev => {
    if (!ev.detail) { fini(false); return; }   // au clavier : on ne peut pas viser, le détail se montre
    const r = b.getBoundingClientRect(), x = 100 * (ev.clientX - r.left) / r.width, y = 100 * (ev.clientY - r.top) / r.height, [g, h, d, bas] = z.zone;
    if (x >= g && x <= d && y >= h && y <= bas) { fini(true); return; }
    if (n >= 2) { fini(false); return; }
    b.querySelectorAll(".rct-rond").forEach(i => i.remove());
    b.insertAdjacentHTML("beforeend", `<i class="rct-rond x" style="left:${x}%;top:${y}%"></i>`);
    rctDire(z.aides[n++], true);
  };
}

// 2. L'apparition (3B) : du noir, la photo entière vient doucement (2,4 s), puis son nom. Toucher passe l'animation.
function rctApparition() {
  const { z, e } = rct, v = rctZone();
  rctAuCarnet(e);
  rct.suite = rctPaire();
  arreterCri();
  v.innerHTML = `<div class="rct-vient${rctCalme() ? " tout" : ""}"><button type="button" id="rct-quitter" aria-label="Quitter la rencontre">←</button>${rctImg(z.photo || photoEsp(e), e.nom_courant, "rct-venue")}
    <div class="rct-nomme"><h1>${echapper(rctNom(e))}</h1><p>${echapper(z.retenir)}</p><button type="button" class="rct-go">Continuer</button></div></div>`;
  v.classList.add("noir");
  const a = rctQ(".rct-vient"), tout = () => a.classList.add("tout");
  const fin = setTimeout(tout, 3400);
  a.addEventListener("click", ev => { if (!a.classList.contains("tout")) { ev.stopPropagation(); ev.preventDefault(); clearTimeout(fin); tout(); } }, true);
  rctQ("#rct-quitter").onclick = rctQuitter;
  rctQ(".rct-go").onclick = ev => { if (!rctTrop(ev)) rctProchain(); };
  window.scrollTo(0, 0);
}

// 3. Deux moments (4A) : jamais la même paire deux parties de suite, ce qui n'a pas encore été vu d'abord, dans un ordre variable
function rctPaire() {
  const r = rctSuivi(), vu = r.vus[rct.x.id] || {}, l = ["pari", "moment"];
  if (rct.z.autre) l.push("cartes");
  if (rctASouvenir()) l.push("souvenir");
  const paires = []; l.forEach((a, i) => l.slice(i + 1).forEach(b => paires.push([a, b])));
  const cle = p => p.slice().sort().join("+"), neuf = p => p.filter(m => m === "souvenir" ? !(r.derniers || []).includes(m) : !vu[m]).length;
  const possibles = paires.filter(p => cle(p) !== r.paire), mieux = Math.max(...(possibles.length ? possibles : paires).map(neuf));
  const p = melanger((possibles.length ? possibles : paires).filter(q => neuf(q) === mieux))[0];
  return melanger(p.slice());
}
function rctProchain() {
  const m = rct.suite.shift();
  if (!m) { rctFin(); return; }
  rct.montres.push(m); rct.pc = 45 + 22 * (rct.montres.length - 1);
  if (m !== "souvenir" && m !== "moment") rct.appris.push(rct.z.appris[m]);
  ({ pari: rctPari, moment: rctMoment, cartes: () => rctCartes(melanger(rct.z.autre.cartes.slice()), 0), souvenir: rctSouvenir })[m]();
}
// Une question à réponses écrites (le pari, le souvenir)
function rctQuestion(p, img) {
  const l = melanger([p.v, ...p.f]);
  rctEcran(rct.pc, `${img ? rctImg(img, "", "rct-ph basse") : ""}<h1 class="rct-qg">${echapper(p.q)}</h1><div class="rct-choix">${l.map((r, i) => `<button type="button" class="rct-rep" data-i="${i}">${echapper(r)}</button>`).join("")}</div><div class="rct-ex" role="status"></div>`);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const ok = l[b.dataset.i] === p.v;
    B.forEach(y => { y.disabled = true; y.classList.add(l[y.dataset.i] === p.v ? "ok" : y === b ? "non" : "pale"); });
    rctSon(ok ? "bonne" : "mauvaise"); rctDire(p.e, !ok);
    rctSuite("Continuer", rctProchain);
  });
}
function rctPari() { rctQuestion(rct.z.pari, rct.z.pari.img || photoEsp(rct.e)); }
// En ce moment : ce que l'animal fait ce mois-ci ; rien de sûr pour ce mois : un autre chapitre, sans parler du mois
function rctMomentDuMois(z, mois) {
  return z.moments.find(m => m.m && (m.m[0] <= m.m[1] ? mois >= m.m[0] && mois <= m.m[1] : mois >= m.m[0] || mois <= m.m[1])) || z.moments.find(m => !m.m);
}
function rctMoment() {
  const mois = new Date().getMonth() + 1, m = rctMomentDuMois(rct.z, mois);
  rct.appris.push(m.a);
  rctEcran(rct.pc, `${rctImg(m.img || photoEsp(rct.e), "")}${m.m ? `<h1>En ${NOMS_MOIS[mois - 1]}</h1>` : ""}<p class="rct-texte">${echapper(m.t)}</p>`, "Continuer", rctProchain);
}
// L'un ou l'autre : trois cartes au plus ; une erreur revient une seule fois
function rctCartes(file, faites) {
  if (!file.length) { rctProchain(); return; }
  const a = rct.z.autre, [c, ...reste] = file, o = especeParNom(a.e);
  rctCroiser(o);
  rctEcran(rct.pc + 18 * faites / a.cartes.length, `<p class="rct-carte">${echapper(c[0])}</p>${rctConsigne("cartes", "À qui est-ce ? Touchez l'animal.")}
    <div class="rct-deux">${[rct.e, o].map((e, i) => `<button type="button" data-i="${i}">${imgMini(photoEsp(e), "")}<span>${echapper(a.noms[i])}</span></button>`).join("")}</div><div class="rct-ex" role="status"></div>`);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const ok = +b.dataset.i === c[1], revient = !ok && !c[3];
    B.forEach(y => y.disabled = true); b.classList.add(ok ? "ok" : "non"); B[c[1]].classList.add("ok");
    rctSon(ok ? "bonne" : "mauvaise"); rctDire(c[2], !ok);
    rctSuite("Continuer", () => rctCartes(revient ? [...reste, [c[0], c[1], c[2], 1]] : reste, faites + (revient ? 0 : 1)));
  });
}
// Le souvenir : un animal rencontré avant (un autre jour de préférence), celui qu'on n'a pas revu depuis le plus longtemps ;
//   à défaut, l'animal du jour s'il avait déjà été rencontré. On ne demande que ce qui a été montré.
function rctFormes(x) {
  const z = x.rencontre, vu = rctSuivi().vus[x.id];
  return [z.geste && "geste", (z.souvenir.de === "piste" || !vu || vu.pari) && "texte"].filter(Boolean);   // une partie de R531 n'a pas de « vus » : tout y était montré
}
function rctASouvenir() {
  const jour = q => { const d = new Date(q || 0); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; }, auj = jour(Date.now()), s = rctLu().souvenirs || {};
  const quand = x => (suivi.sorties[x.id] || {}).quand || 0, l = rctSorties(rct.t, rct.nom).filter(x => sortieFinie(x) && rctFormes(x).length), autres = l.filter(x => x.id !== rct.x.id);
  return (autres.length ? autres : l).sort((a, b) => (jour(quand(a)) === auj) - (jour(quand(b)) === auj) || (s[a.id] || 0) - (s[b.id] || 0) || quand(a) - quand(b))[0] || null;
}
function rctSouvenir() {
  const x = rctASouvenir(), r = rctSuivi();
  if (!x) { rctProchain(); return; }
  const f = rctFormes(x), forme = f.find(y => y !== r.formes[x.id]) || f[0];
  r.souvenirs[x.id] = Date.now(); r.formes[x.id] = forme;
  const z = x.rencontre, e = x.liste[0];
  if (forme === "texte") { rctQuestion(z.souvenir); return; }
  const o = especeParNom(z.geste.e), fini = () => rctSuite("Continuer", rctProchain);
  if (z.geste.g === "voix") {
    const c = rctCri([e, o], e, z.indices[1].t, y => (z.pistes.find(p => p.e === y.nom_courant) || {}).x || "Écoutez encore.", fini);
    rctEcran(rct.pc, c.html); c.brancher(); return;
  }
  // Comparer deux traces (6A)
  const l = melanger([e, o]);
  rctEcran(rct.pc, `<h1 class="rct-qg">Quelle empreinte est celle ${echapper(rctDuNom(e))} ?</h1><div class="rct-deux rct-traces">${l.map((y, i) => `<button type="button" data-i="${i}" aria-label="Empreinte ${i + 1} : ${echapper(EMPREINTES[slugPhotoRct(y)].texte)}">${rctEmpreinte(y)}</button>`).join("")}</div><div class="rct-ex" role="status"></div>`);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const ok = l[b.dataset.i] === e;
    B.forEach(y => { y.disabled = true; y.classList.add(l[y.dataset.i] === e ? "ok" : y === b ? "non" : "pale"); });
    rctSon(ok ? "bonne" : "mauvaise"); if (!ok) rctDire(`Celle-ci est celle ${rctDuNom(o)}.`, true);
    fini();
  });
}

// 4. La fin (5A) : la photo, deux choses apprises dans cette partie, et ce qui l'aide ici quand c'est sûr. Elle compte comme une sortie finie.
function rctFin() {
  const { x, z, e, t, nom, crois } = rct;
  const deux = rct.deux = rct.deux || [z.appris.piste, ...rct.appris].slice(-2);
  if (!rct.fini) {
    rct.fini = true;
    const k = rctCle(t, nom), r = rctSuivi(), premiere = !sortieFinie(x);
    suivi.sorties = suivi.sorties || {};
    const so = suivi.sorties[x.id] = suivi.sorties[x.id] || { jouees: 0 };
    so.jouees++; so.finie = true; so.premier = rct.erreurs ? 0 : 1; so.apres = rct.erreurs ? 1 : 0; so.quand = Date.now();
    suivi.uneExpTerminee = true;
    r.derniere[k] = z.maniere;
    r.paire = rct.montres.slice().sort().join("+"); r.derniers = rct.montres.slice();
    const vu = r.vus[x.id] = r.vus[x.id] || {}; rct.montres.forEach(m => { vu[m] = 1; }); vu.phrase = deux[deux.length - 1];
    if (premiere) { r.suite[k] = [...(r.suite[k] || []), z.cle]; if (r.suite[k].length % 3 === 0) rct.point = r.suite[k].slice(-3); }
    let n = gainPremiere(x.id, RCT_GAIN, t, nom);
    for (const c of crois) n += gainPremiere(`croise|${k}|${c.nom_courant}`, RCT_GAIN_CROISE, t, nom);
    if (n) marquerRejoueeProg(x.id); else gainRejouee(x.id, t, nom);
    if (typeof noterFinChemin === "function") noterFinChemin("terrain", { id: x.id });
    sauvegarder();
    if (typeof afficherStats === "function") afficherStats();
    if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
    rctSon("badge");
  }
  rctEcran(100, `${rctImg(z.photo || photoEsp(e), e.nom_courant)}<ul class="rct-liste">${deux.map(s => `<li>${echapper(s)}</li>`).join("")}</ul>${z.protection ? `<p class="rct-protege">${echapper(z.protection)}</p>` : ""}`,
    rct.point ? "Continuer" : "Retour au lieu", rct.point ? () => rctPoint(melanger(rct.point.slice()), []) : rctQuitter);
}
// Toutes les trois rencontres : trois phrases à rendre à leurs trois animaux
function rctPoint(file, rendus) {
  const c = file[0], trois = rctSorties(rct.t, rct.nom).filter(x => rct.point.includes(x.rencontre.cle)), phrase = k => { const x = trois.find(y => y.rencontre.cle === k); return (rctSuivi().vus[x.id] || {}).phrase || x.rencontre.appris.pari; };
  rctEcran(100, `${c ? `<p class="rct-carte">${echapper(phrase(c))}</p>${rctConsigne("point", "Qui est-ce déjà ?")}` : ""}
    <div class="rct-choix">${trois.map(x => { const k = x.rencontre.cle, r = rendus.includes(k); return `<button type="button" class="rct-rep rct-qui" data-k="${k}"${c && !r ? "" : " disabled"}>${imgMini(photoEsp(x.liste[0]), "")}<span>${echapper(rctNom(x.liste[0]))}${r ? `<small>${echapper(phrase(k))}</small>` : ""}</span></button>`; }).join("")}</div><div class="rct-ex" role="status"></div>`,
    c ? "" : "Retour au lieu", rctQuitter);
  if (c) rctZone().querySelectorAll("[data-k]:enabled").forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    if (b.dataset.k === c) { rctSon("bonne"); rctPoint(file.slice(1), [...rendus, c]); return; }
    b.classList.add("non"); b.disabled = true; rctSon("mauvaise"); rctDire("Non, un autre animal.", true);
  });
}

// ---- La page du lieu : les signes à la place des sorties ----
const RCT_ICONES = {
  trace: '<ellipse cx="20" cy="26" rx="8" ry="7"/><circle cx="9" cy="17" r="3"/><circle cx="16" cy="11" r="3"/><circle cx="24" cy="11" r="3"/><circle cx="31" cy="17" r="3"/>',
  voix: '<path d="M6 24v-8h7l9-8v24l-9-8zM28 14q4 6 0 12M33 10q7 10 0 20"/>',
  silhouette: '<path d="M4 31q8-15 16-15t16 15M13 9l4 7M27 9l-4 7M9 7l4 2 1-5M31 7l-4 2-1-5"/>',
  detail: '<path d="M4 20q16-20 32 0q-16 20-32 0z"/><circle cx="20" cy="20" r="5"/>',
};
// Le premier écran (1B) : la photo du lieu, son nom, trois signes ; une fois tout trouvé, la finale prend leur place
function rctHtmlSignes(t, nom) {
  const c = chapitreParNom(t, nom), s = rctSignes(t, nom), finale = !s.length && finaleOuverte(t, c) && !finaleFaite(t, nom);
  return `<section class="rct-ouv${s.length || finale ? "" : " courte"}">${rctImg(c.photo, "", "rct-ouv-ph")}<h1>${echapper(nom)}</h1><div class="rct-signes">${s.map(x => `<button type="button" class="rct-signe" data-rct="${x.id}"><i aria-hidden="true"><svg viewBox="0 0 40 40">${RCT_ICONES[x.rencontre.maniere]}</svg></i><b>${echapper(x.titre)}</b></button>`).join("")}${finale ? `<button type="button" class="rct-signe" id="rct-finale"><b>La finale du lieu</b></button>` : ""}</div></section>`;
}
function rctHtmlRevoir(t, nom) {
  const faites = rctSorties(t, nom).filter(sortieFinie);
  return faites.length ? `<details class="rct-revoir"${rctSignes(t, nom).length ? "" : " open"}><summary>Vos rencontres ici</summary><div class="rct-signes">${faites.map(x => `<button type="button" class="rct-signe" data-rct="${x.id}">${imgMini(photoEsp(x.liste[0]), "")}<b>${echapper(rctNom(x.liste[0]))}</b></button>`).join("")}</div></details>` : "";
}
// « sortie » et « rencontre » : même genre, même accord ; dans ces lieux, le mot change partout où l'avancée s'écrit
function rctMots(racine) {
  if (!racine) return;
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) if (/sortie/i.test(w.currentNode.data)) w.currentNode.data = rctMotsTexte(w.currentNode.data);
}
function rctMotsTexte(s) { return String(s).replace(/sortie(s?)/g, "rencontre$1").replace(/Sortie(s?)/g, "Rencontre$1"); }

// ---- L'essai (essai_rencontre.html) : une partie neuve, à part, ouverte sur le lieu ----
function rctOuvrirEssai() {
  if (typeof ESSAI_RENCONTRE === "undefined" || !ESSAI_RENCONTRE) return;
  const k = RENCONTRE_LIEUX[0], t = k.slice(0, k.indexOf("|")), nom = k.slice(t.length + 1), fete = window.feter;
  if (!profil) {
    window.feter = () => {};
    try {
      for (let i = 0; i < 6 && !document.getElementById("vue-bienvenue").classList.contains("cache"); i++) suiteBienvenue();
      choisirPremierTerritoire(t);
    } finally { window.feter = fete; }
  }
  if (!profil) return;
  suivi.lieuxOuverts = suivi.lieuxOuverts || {}; const l = suivi.lieuxOuverts[t] = suivi.lieuxOuverts[t] || [];
  if (!l.includes(nom)) l.push(nom);
  sauvegarder(); changerTerritoire(t); ouvrirLieu(t, nom);
  montrerBandeauEssai("Revenir à<br>ma partie", rctRevenir);
}
function rctRevenir() {   // R531b : retour aux Réglages de la vraie partie (11, reprendreApresEssai)
  sauvegarder();
  try { sessionStorage.setItem(CLE_RETOUR_ESSAI.replace("-essai-rencontre", ""), "1"); } catch (e) { /* rien */ }
  location.href = "jeu.html";
}
function rctRecommencerEssai() {
  if (typeof ESSAI_RENCONTRE === "undefined" || !ESSAI_RENCONTRE) return;   // jamais sur la vraie partie
  window.sauvegarder = () => {}; localStorage.removeItem(CLE_SAUVEGARDE); location.reload();
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return RENCONTRE ? f.call(this, a, ...x) : a.apply(this, x); }; };
  const nomDe = c => (c && c.nom) || "";
  // Les sorties du lieu : les rencontres (les signes du moment d'abord, puis les autres, puis celles déjà faites)
  env("expeditionsDuChapitre", (a, t, nom) => {
    if (!rctActif(t, nom)) return a(t, nom);
    const s = rctSignes(t, nom), l = rctSorties(t, nom);
    return [...s, ...l.filter(x => !s.includes(x) && !sortieFinie(x)), ...l.filter(sortieFinie)];
  });
  env("expeditionParId", (a, id) => a(id) || rctParId(id));
  env("expeditionsOuvertes", (a, t) => {   // aucune rencontre n'est jamais bloquée
    const o = a(t);
    for (const c of lieuxDe(t)) if (rctActif(t, c.nom) && chapitreOuvert(t, c)) rctSorties(t, c.nom).forEach(x => o.add(x.id));
    return o;
  });
  env("sortieDeSaison", (a, x) => x && x.rencontre ? true : a(x));   // la saison est déjà dans l'ordre des signes
  env("lancerSortie", (a, x, ...y) => x && x.rencontre ? lancerRencontre(x) : a(x, ...y));
  env("ouvrirExpedition", (a, x, ...y) => x && x.rencontre ? lancerRencontre(x) : a(x, ...y));
  env("nbSortiesCachees", (a, t, c) => rctActif(t, nomDe(c)) ? 0 : a(t, c));
  // Rien ne recule pour une partie commencée avant : un lieu ouvert, commencé ou fini par ses anciennes sorties le reste
  const anciennes = (t, c) => { const l = expeditionsDuChapitreTout(t, c.nom); return typeof sortiesGardees === "function" ? sortiesGardees(t, c.nom, l) : l; };
  env("lieuCommence", (a, t, c) => a(t, c) || (rctActif(t, nomDe(c)) && expeditionsDuChapitreTout(t, c.nom).some(x => expLancee(x) || empreintesExp(x) > 0)));
  env("chapitreFini", (a, t, c) => { if (a(t, c)) return true; if (!rctActif(t, nomDe(c))) return false; const l = anciennes(t, c); return l.length > 0 && l.every(x => empreintesExp(x) >= NB_ETAPES); });
  env("medailleLieu", (a, t, c) => {   // la médaille gagnée par les anciennes sorties (et le lieu suivant qu'elle a ouvert)
    const m = a(t, c); if (m >= 3 || !rctActif(t, nomDe(c))) return m;
    const l = anciennes(t, c), n = l.filter(x => empreintesExp(x) >= NB_ETAPES).length;
    return Math.max(m, n && n >= Math.ceil(l.length / 2) ? 2 : n ? 1 : 0);
  });
  // Les empreintes : celles des rencontres sont notées dans le lieu (48, gainPremiere) ; celles des anciennes sorties comptent toujours
  env("gainExp", (a, x) => x && x.rencontre ? 0 : a(x));
  env("empreintesDuLieu", (a, t, c) => a(t, c) + (rctActif(t, nomDe(c)) ? expeditionsDuChapitreTout(t, c.nom).reduce((s, x) => s + gainExp(x), 0) : 0));
  // L'Accueil et la carte : le signe, jamais l'animal
  env("suiteSortieChemin", (a, x, ...y) => { const s = a(x, ...y); if (x && x.rencontre && s) s.sous = `${x.chapitre} · un animal à trouver`; return s; });
  env("texteAvanceeLieu", (a, s) => { const r = a(s); return s && s.rencontres ? rctMotsTexte(r) : r; });
  env("sortiesDuLieu", (a, t, c) => { const s = a(t, c); if (s && rctActif(t, nomDe(c))) s.rencontres = true; return s; });
  env("phraseMedaille", (a, t, c) => rctActif(t, nomDe(c)) ? rctMotsTexte(a(t, c)) : a(t, c));
  env("texteManqueLieu", (a, t, c, ...y) => { const p = lieuPrecedent(t, c), r = a(t, c, ...y); return p && rctActif(t, p.nom) ? rctMotsTexte(r) : r; });
  env("htmlSertProg", (a, t, nom, ...y) => { const r = a(t, nom, ...y); return rctActif(t, nom) ? rctMotsTexte(r) : r; });
  // La page du lieu : le premier écran, puis, en descendant, ce qui existe déjà (rencontres faites, finale ouverte)
  env("cheminDuLieu", (a, t, c, ...y) => !rctActif(t, nomDe(c)) ? a(t, c, ...y) : taDom(a(t, c, ...y), r => {
    taRetirer(r, ".chemin-arret, .chemin-tete, .neuf-ligne");
    const z = r.querySelector(".chemin-arrets"), f = r.querySelector("#exp-finale");
    if (f && !finaleOuverte(t, c) && !finaleFaite(t, c.nom)) f.classList.add("cache");
    if (z) z.insertAdjacentHTML("beforebegin", rctHtmlRevoir(t, c.nom));
    if (z && typeof ESSAI_RENCONTRE !== "undefined" && ESSAI_RENCONTRE) z.insertAdjacentHTML("afterend", `<p class="rct-essai"><button type="button" id="rct-retour">Revenir à ma partie</button><button type="button" id="rct-neuf">Recommencer l'essai</button></p>`);
  }));
  env("dessinerPageLieu", function (a, ...y) {
    const r = a.apply(this, y), z = document.getElementById("vue-lieu"), l = lieuAffiche, ici = !!z && !!l && !l.site && !l.finale && rctActif(l.t, l.nom);
    if (z) z.classList.toggle("rct-lieu", ici);
    if (!ici) return r;
    const page = z.querySelector(".lieu-page"); if (!page) return r;
    page.insertAdjacentHTML("afterbegin", rctHtmlSignes(l.t, l.nom));
    z.querySelectorAll("[data-rct]").forEach(b => b.onclick = ev => { if (!rctTrop(ev)) lancerRencontre(rctParId(b.dataset.rct)); });
    const f = z.querySelector("#rct-finale"), g = z.querySelector("#exp-finale");
    if (f) f.onclick = () => { if (g) g.click(); };
    z.querySelectorAll(".chemin-lieu").forEach(rctMots);
    const neuf = z.querySelector("#rct-neuf"), ret = z.querySelector("#rct-retour");
    if (ret) ret.onclick = rctRevenir;
    if (neuf) neuf.onclick = () => { if (neuf.dataset.sur) rctRecommencerEssai(); else { neuf.dataset.sur = "1"; neuf.textContent = "Tout effacer dans l'essai ? Touchez encore"; } };
    return r;
  });
  // Les fêtes attendent la fin de la rencontre
  env("presenterFamillesEnAttente", (a, ...y) => { if (!rct) return a(...y); });
  env("ongletDeVue", function (a, vue, ...y) { return a.call(this, vue === "rct" ? "sortie" : vue, ...y); });
  // L'écran (toujours branché : il se cache même si l'interrupteur vient d'être éteint)
  const m = window.montrer;
  window.montrer = function (vue, ...y) {
    const z = rctZone();
    if (z) { z.classList.toggle("cache", vue !== "rct"); if (vue !== "rct") { z.innerHTML = ""; rct = null; } }
    return m.call(this, vue, ...y);
  };
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof RETOURS_ECRAN !== "undefined" && !RETOURS_ECRAN.includes("#rct-quitter")) RETOURS_ECRAN.unshift("#rct-quitter");   // la touche retour du téléphone
    rctOuvrirEssai();
  }, { once: true });
})();
