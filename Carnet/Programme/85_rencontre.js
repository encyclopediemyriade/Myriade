// ==================================================================
// 85. LA RENCONTRE (étape R531, 25/12/2026 ; choix d'Aubin du 25/12, « 1A · 2A · 3A · 4A · 5A » ; fiche prompt_rencontre_code.md)
//   Critère : « Une partie, un animal. On le trouve en réfléchissant, on reste avec lui, et le lendemain on sait encore en
//   raconter deux choses. Deux parties de suite ne se jouent pas pareil. »
//   • Où : seulement les lieux de RENCONTRE_LIEUX (l'essai : les Monts d'Arrée). Partout ailleurs, rien ne change.
//   • La page du lieu : sa photo en plein écran, son nom, trois signes de sortes différentes (rctSignes).
//   • Une rencontre (écran #vue-rct, R533, choix d'Aubin du 25/12, « 1A · 2A · 3A · 4A · 5A · 6A ») : j'écarte (deux indices, quatre
//     animaux) · l'apparition · un milieu qui change à chaque partie (cartes, en ce moment, un geste) · le fait étonnant, toujours en
//     dernier, un autre à chaque retour · la fin (deux phrases, ce qui l'aide ici quand c'est sûr, l'animal croisé en chemin).
//     Toutes les trois rencontres, le petit point. Une information n'est jamais dite deux fois dans une partie (colonnes « sujet »).
//   • Le fil du lieu (R534) : un rond par rencontre sur la page du lieu ; la finale : 86_finale_tissee.js.
//   • La règle « épuré » : un écran = une image, une phrase utile, un geste ; la question qui dit quoi faire reste à chaque partie.
//   • Le contenu : Données\rencontres.xlsx, Outils\gen_rencontres.py → rencontres.js (RENCONTRES).
//   Comment c'est branché : pour ces lieux, expeditionsDuChapitre (17) rend une « sortie » par rencontre (x.rencontre). La médaille,
//     la finale, l'Accueil et la carte comptent alors tout seuls. Les vraies sorties du lieu (expeditionsDuChapitreTout) continuent
//     de décrire le lieu et sa finale ; celles déjà faites restent dans la sauvegarde.
//   Sauvegarde : suivi.sorties["rencontre|territoire|lieu|clé"] (comme une sortie finie), suivi.rencontre = { derniere (manière), suite,
//     milieu (le dernier), vus : par animal { faits, dernierFait, milieux, dernierMilieu, cartes, phrase } }. Une sauvegarde de R531 ou de
//     R532 marche telle quelle (leur « vus.pari » : le premier fait est déjà vu).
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
function rctSuivi() { const r = suivi.rencontre = suivi.rencontre || {}; for (const c of ["derniere", "suite", "vus"]) r[c] = r[c] || {}; return r; }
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

// ---- La partie (R533 : une question qui dit quoi faire reste toujours affichée) ----
//   j'écarte (deux indices, quatre animaux) → l'apparition → le milieu (il change à chaque partie) → le fait étonnant → la fin
let rct = null;   // { x, z, e, t, nom, neuf, crois: [espèces], fait, moment, file: [écrans à venir], total, erreurs, fini, medaille }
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
const rctCroise = (a, b) => (a || []).some(x => (b || []).includes(x));   // deux textes disent-ils la même chose ? (colonne « sujet »)
function slugPhotoRct(e) { return String(e.photo || "").split("/").pop().replace(/\.\w+$/, ""); }
const rctQuestionHaut = t => `<h1 class="rct-qg">${echapper(t)}</h1>`;
// Un dessin d'empreinte : son échelle, trop petite dans le fichier, est cachée et redessinée en grand
function rctTrace(f) {
  const k = (typeof RENCONTRE_ECHELLES !== "undefined" && RENCONTRE_ECHELLES[f]) || null;
  return `<span class="rct-trace"><span><img src="${f}" alt=""></span>${k ? `<small><i style="width:${k[0]}%"></i>${k[1]}</small>` : ""}</span>`;
}

function lancerRencontre(x) {
  if (!x || !x.rencontre) return;
  if (!estOuverte(x)) { afficherBulle("Ce lieu n'est pas encore ouvert"); return; }
  if (typeof sortie !== "undefined") sortie = null;
  if (typeof noterPartie === "function") noterPartie();
  if (typeof prendreDepuisAccueil === "function") prendreDepuisAccueil();
  if (typeof choisirChapitre === "function") choisirChapitre(x.territoire, x.chapitre);
  const c = chapitreParNom(x.territoire, x.chapitre);
  rct = { x, z: x.rencontre, e: x.liste[0], t: x.territoire, nom: x.chapitre, crois: [], file: [], total: 1, erreurs: 0, fini: false,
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
    if (r.arrive) rctArrive = r.x.id;   // R534 : son portrait vient se poser dans son rond
    ouvrirLieu(r.t, r.nom);
    setTimeout(() => { rctArrive = ""; }, 1500);
    if (r.fini) {
      const n = empreintesTotal() - r.avant, m = medailleLieu(r.t, chapitreParNom(r.t, r.nom)), dit = [];
      if (m > r.medaille && MEDAILLES_LIEU[m]) dit.push(MEDAILLES_LIEU[m].titre);
      if (n > 0) dit.push(`+ ${n} empreinte${n > 1 ? "s" : ""}`);
      if (dit.length) afficherBulle(dit.join(" · "));
      setTimeout(() => { if (typeof verifierOuverture === "function") verifierOuverture(); }, 500);
    }
    if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, r.arrive ? 1500 : 700);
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

// 1. J'écarte : le premier indice laisse au moins deux animaux, le second un seul. Garder un animal possible n'est pas une erreur.
function rctIndice(i) {
  const n = rct.z.indices[i], brume = !i && rct.z.maniere === "silhouette";
  const img = !n.img ? "" : brume ? `<div class="rct-brume"><img src="${n.img}" alt="Une silhouette dans la brume"></div>` : /^Empreintes\//.test(n.img) ? rctTrace(n.img) : rctImg(n.img, "", "rct-ph basse");
  return `<div class="rct-indice${brume ? " brume" : ""}">${img}<p>${echapper(n.t)}</p></div>`;
}
const rctPetit = (b, texte) => { const s = b.querySelector("small") || b.appendChild(document.createElement("small")); s.textContent = texte; };
function rctPiste() {
  const l = melanger(rct.z.pistes.slice()); let reste = l.filter(p => p.k === 1).length;
  rctEcran(10, `<div class="rct-indices">${rctIndice(0)}</div>${rctQuestionHaut("Lesquels sont impossibles ?")}
    <div class="rct-choix rct-noms">${l.map((p, i) => `<button type="button" class="rct-rep" data-i="${i}"><b>${echapper(p.n)}</b></button>`).join("")}</div>`);
  rctBoutons().forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const p = l[b.dataset.i];
    if (p.k !== 1) { b.classList.add("garde"); rctPetit(b, "Possible, on le garde."); return; }
    b.classList.add("ecarte"); b.disabled = true; rctPetit(b, p.x); rctSon("bonne");
    if (--reste === 0) setTimeout(() => { if (rct && b.isConnected) rctSecondIndice(l); }, 700);
  });
}
function rctTrouve() { rctCroiser(especeParNom(rct.z.croise)); rctApparition(); }   // l'animal croisé entre au carnet ; il ne se montre qu'à la fin
function rctSecondIndice(l) {
  const m = rct.z.maniere;
  rctQ(".rct-barre i").style.width = "20%";
  rctBoutons().forEach(b => { if (l[b.dataset.i].k === 1) b.classList.add("loin"); else if (m === "detail" || m === "voix") b.remove(); });   // les écartés passent en bas, avec leur raison
  if (m === "detail" || m === "voix") {
    rctZone().querySelectorAll(".rct-indices, .rct-qg").forEach(n => n.remove());
    rctBoutons().forEach(b => b.removeAttribute("data-i"));
    window.scrollTo(0, 0);
    if (m === "detail") rctDetail(); else rctVoix(l.filter(p => p.k !== 1));
    return;
  }
  const brume = rctQ(".rct-indice.brume"), q = rctQ(".rct-qg");
  if (brume) { brume.classList.add("leve"); brume.querySelector("p").textContent = rct.z.indices[1].t; }   // la brume se lève
  else rctQ(".rct-indices").insertAdjacentHTML("beforeend", rctIndice(1));
  q.textContent = "Qui est-ce ?";
  window.scrollTo({ top: 0, behavior: rctCalme() ? "auto" : "smooth" });
  const B = rctBoutons().filter(b => l[b.dataset.i].k !== 1), fin = () => B.forEach(y => { y.disabled = true; if (!l[y.dataset.i].k) y.classList.add("ok"); });
  B.forEach(b => {
    const p = l[b.dataset.i]; b.classList.remove("garde"); const s = b.querySelector("small"); if (s) s.remove();
    b.onclick = ev => {
      if (rctTrop(ev)) return;
      fin();
      if (!p.k) { rctSon("bonne"); setTimeout(() => { if (rct && b.isConnected) rctTrouve(); }, 500); return; }
      rct.erreurs++; rctSon("mauvaise"); b.classList.add("ecarte"); rctPetit(b, p.x);
      q.textContent = `C'était ${leNom(rct.e)}.`; rctSuite("Continuer", rctTrouve);
    };
  });
}
// Rendre un cri à son animal : une écoute, deux photos ; « Pas de son ? » l'écrit. Une erreur : la bonne réponse se montre seule.
function rctCri(p, juste, texte, faux, suite) {   // p : les deux animaux ; faux(e) : la phrase quand on se trompe
  const l = melanger(p.slice());
  return { html: `<div class="rct-ecoute">${boutonEcoute(fichierSon(juste), { taille: "moyen", texte: "Écouter" })}</div>${rctQuestionHaut("Qui est-ce ?")}
    <div class="rct-deux">${l.map((e, i) => `<button type="button" data-i="${i}">${imgMini(photoEsp(e), "")}<span>${echapper(rctNom(e))}</span></button>`).join("")}</div><div class="rct-ex" role="status"></div><button type="button" class="rct-lien rct-lire">Pas de son ?</button>`,
    brancher() {
      rctQ(".ecoute").onclick = ev => toucherEcoute(ev.currentTarget);
      rctQ(".rct-lire").onclick = ev => { const n = document.createElement("p"); n.className = "rct-indice rct-lire"; n.textContent = texte; ev.currentTarget.replaceWith(n); };
      const B = rctBoutons();
      B.forEach(b => b.onclick = ev => {
        if (rctTrop(ev)) return;
        const e = l[b.dataset.i], bon = B.find(y => l[y.dataset.i] === juste);
        B.forEach(y => y.disabled = true); bon.classList.add("ok");
        if (e === juste) { rctSon("bonne"); setTimeout(() => { if (rct && b.isConnected) suite(); }, 500); return; }
        rct.erreurs++; rctSon("mauvaise");
        b.remove(); bon.parentNode.classList.add("seule");
        rctZone().querySelectorAll(".rct-lire, .rct-noms").forEach(n => n.remove());
        rctQ(".rct-qg").textContent = `C'était ${leNom(juste)}.`;
        rctDire(faux(e), true); rctSuite("Continuer", suite);
      });
    } };
}
function rctVoix(l) {
  const z = rct.z, c = rctCri(l.map(p => especeParNom(p.e)), rct.e, z.indices[1].t, e => l.find(p => p.e === e.nom_courant).x, rctTrouve);
  rctQ(".rct-corps").insertAdjacentHTML("afterbegin", (z.avecVoix ? `<div class="rct-indice"><p>${echapper(z.avecVoix)}</p></div>` : "") + c.html); c.brancher();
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
    rctSuite("Continuer", rctTrouve);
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

// 2. L'apparition : du noir, la photo entière vient doucement (2,4 s), puis son nom. Toucher passe l'animation.
function rctApparition() {
  const { z, e } = rct, v = rctZone();
  rct.neuf = !estReconnue(e);
  rctAuCarnet(e);
  rctComposer();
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

// 3. Le milieu, puis le fait étonnant (R533, choix 2A et 3A, ajout d'Aubin du 25/12 : la dernière question est toujours le fait étonnant)
//   Le milieu : trois cartes · deux cartes et « En ce moment », dans un sens ou dans l'autre · un geste, avec deux cartes ou « En ce moment ».
//   Jamais le même deux parties de suite, ni deux fois de suite pour le même animal ; jamais deux fois la même information (« sujet »).
const RCT_MILIEUX = { ccc: "ccc", ccm: "ccm", mcc: "mcc", gcc: "gcc", gm: "gm" };   // c : une carte · m : en ce moment · g : le geste
const rctDans = (m, mois) => !m.m || (m.m[0] <= m.m[1] ? mois >= m.m[0] && mois <= m.m[1] : mois >= m.m[0] || mois <= m.m[1]);
function rctMomentDuMois(z, mois, non) { return z.moments.find(m => rctDans(m, mois) && !rctCroise(m.s, non)) || null; }   // ceux du mois d'abord, puis un autre chapitre de sa vie
function rctVu() { const r = rctSuivi(), v = r.vus[rct.x.id] = r.vus[rct.x.id] || {}; v.cartes = Array.isArray(v.cartes) ? v.cartes : []; v.milieux = v.milieux || {}; return v; }
// Le fait du jour : l'actuel à la première rencontre, puis ceux pas encore vus, puis on recommence (une partie d'avant R533 : le premier est déjà vu)
function rctChoisirFait() {
  const v = rctVu(), l = rct.z.paris;
  if (!v.faits) v.faits = v.pari || sortieFinie(rct.x) ? { [l[0].s[0]]: 1 } : {};
  const n = p => v.faits[p.s[0]] || 0, moins = Math.min(...l.map(n));
  return l.find(p => n(p) === moins && p.s[0] !== v.dernierFait) || l.find(p => p.s[0] !== v.dernierFait) || l[0];
}
function rctTirerCartes(n, non) {   // celles pas encore vues d'abord, et des deux animaux
  const v = rctVu(), a = rct.z.autre, l = melanger(a.cartes.filter(c => !rctCroise(c.s, non))).sort((x, y) => v.cartes.includes(x.t) - v.cartes.includes(y.t)), p = l.slice(0, n);
  if (n && p.length === n && p.every(c => c.q === p[0].q)) { const o = l.find(c => c.q !== p[0].q); if (o) p[n - 1] = o; }
  return melanger(p);
}
function rctComposer(force) {   // force : pour les contrôles
  const z = rct.z, r = rctSuivi(), v = rctVu(), mois = new Date().getMonth() + 1;
  const fait = rct.fait = rctChoisirFait(), non = [...z.sujets, ...fait.s];
  rct.moment = rctMomentDuMois(z, mois, non);
  const avecM = rct.moment ? [...non, ...rct.moment.s] : non;
  const libre = n => z.autre.cartes.filter(c => !rctCroise(c.s, n)).length;
  const peut = { ccc: libre(non) >= 3, ccm: rct.moment && libre(avecM) >= 2, gcc: z.geste && libre(non) >= 2, gm: z.geste && rct.moment };
  peut.mcc = peut.ccm;
  let l = Object.keys(RCT_MILIEUX).filter(k => peut[k]);
  for (const evite of [r.milieu, v.dernierMilieu]) { const m = l.filter(k => k !== evite); if (m.length) l = m; }
  const moins = Math.min(...l.map(k => v.milieux[k] || 0));
  const k = rct.milieu = force && peut[force] ? force : melanger(l.filter(y => (v.milieux[y] || 0) === moins))[0];
  const cartes = rctTirerCartes(k.split("c").length - 1, k.includes("m") ? avecM : non);
  rct.file = [...k].map(y => y === "c" ? { t: "carte", c: cartes.shift() } : { t: y === "m" ? "moment" : "geste" }).concat({ t: "fait" });
  rct.total = rct.file.length; rct.faits = 0;
}
function rctProchain() {
  const p = rct.file.shift();
  if (!p) { rctFin(); return; }
  rct.pc = 30 + 60 * rct.faits / rct.total; if (!p.retour) rct.faits++;
  ({ carte: rctCarte, moment: rctMoment, geste: rctGeste, fait: rctFait })[p.t](p);
}
// Le fait étonnant : une question, deux réponses
function rctFait() {
  const p = rct.fait, l = melanger([p.v, p.f]);
  rctEcran(rct.pc, `${rctImg(p.img || photoEsp(rct.e), "", "rct-ph basse")}${rctQuestionHaut(p.q)}<div class="rct-choix">${l.map((r, i) => `<button type="button" class="rct-rep" data-i="${i}">${echapper(r)}</button>`).join("")}</div><div class="rct-ex" role="status"></div>`);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const ok = l[b.dataset.i] === p.v;
    B.forEach(y => { y.disabled = true; y.classList.add(l[y.dataset.i] === p.v ? "ok" : "non"); });
    if (!ok) rct.erreurs++;
    rctSon(ok ? "bonne" : "mauvaise"); rctDire(p.e, !ok);
    rctSuite("Continuer", rctProchain);
  });
}
// En ce moment : ce que l'animal fait ce mois-ci ; rien de sûr ou déjà dit : un autre chapitre, sans parler du mois
function rctMoment() {
  const m = rct.moment; rct.momentVu = true;
  rctEcran(rct.pc, `${rctImg(m.img || photoEsp(rct.e), "")}${m.m ? `<h1>En ${NOMS_MOIS[new Date().getMonth()]}</h1>` : ""}<p class="rct-texte">${echapper(m.t)}</p>`, "Continuer", rctProchain);
}
// L'un ou l'autre : la question reste en haut ; une carte ratée revient une seule fois, avant le fait étonnant
function rctCarte(p) {
  const a = rct.z.autre, c = p.c, o = especeParNom(a.e);
  rctCroiser(o);
  const v = rctVu(); if (!v.cartes.includes(c.t)) v.cartes.push(c.t);
  rctEcran(rct.pc, `<p class="rct-q rct-lequel">${echapper(a.bis && rctCroise(a.s, rct.fait.s) ? a.bis : a.phrase)}</p><p class="rct-carte">${echapper(c.t)}</p>
    <div class="rct-deux">${[rct.e, o].map((e, i) => `<button type="button" data-i="${i}">${imgMini(photoEsp(e), "")}<span>${echapper(a.noms[i])}</span></button>`).join("")}</div><div class="rct-ex" role="status"></div>`);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const ok = +b.dataset.i === c.q;
    B.forEach(y => y.disabled = true); b.classList.add(ok ? "ok" : "non"); B[c.q].classList.add("ok");
    if (!ok) { rct.erreurs++; if (!p.retour) rct.file.splice(-1, 0, { t: "carte", c, retour: true }); }
    rctSon(ok ? "bonne" : "mauvaise"); rctDire(c.e, !ok);
    rctSuite("Continuer", rctProchain);
  });
}
// Un geste sur l'animal du jour, seulement s'il ne répète pas la piste : comparer deux traces, ou rendre un cri
function rctGeste() {
  const e = rct.e, g = rct.z.geste, o = especeParNom(g.e);
  if (g.g === "voix") {
    const c = rctCri([e, o], e, e.cri_son || "", () => `Cette voix est celle ${rctDuNom(e)}, pas celle ${rctDuNom(o)}.`, rctProchain);
    rctEcran(rct.pc, c.html); c.brancher(); return;
  }
  const l = melanger([e, o]);
  rctEcran(rct.pc, `${rctQuestionHaut(`Quelle empreinte est celle ${rctDuNom(e)} ?`)}<div class="rct-deux rct-traces">${l.map((y, i) => `<button type="button" data-i="${i}" aria-label="Empreinte ${i + 1} : ${echapper(EMPREINTES[slugPhotoRct(y)].texte)}">${rctTrace(`Empreintes/${slugPhotoRct(y)}.svg`)}</button>`).join("")}</div><div class="rct-ex" role="status"></div>`);
  const B = rctBoutons();
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev)) return;
    const ok = l[b.dataset.i] === e;
    B.forEach(y => { y.disabled = true; y.classList.add(l[y.dataset.i] === e ? "ok" : y === b ? "non" : "pale"); });
    if (!ok) rct.erreurs++;
    rctSon(ok ? "bonne" : "mauvaise"); rctDire(`L'autre empreinte est celle ${rctDuNom(o)}.`, !ok);
    rctSuite("Continuer", rctProchain);
  });
}

// 4. La fin (4A) : la photo, « … entre dans votre carnet », deux phrases apprises, ce qui l'aide ici quand c'est sûr, puis l'animal croisé, en petit
function rctPhrases() {   // la deuxième : « En ce moment » s'il n'a pas été montré ; sinon (ou s'il répète la protection), ce que la piste a appris
  const { z, fait, moment } = rct;
  return [fait.a, moment && !rct.momentVu && !(z.protection && rctCroise(moment.s, z.protectionSujets)) ? moment.a : z.appris];
}
function rctFin() {
  const { x, z, e, t, nom, crois, fait } = rct;
  if (!rct.fini) {
    rct.fini = true;
    const k = rctCle(t, nom), r = rctSuivi(), premiere = !sortieFinie(x);
    suivi.sorties = suivi.sorties || {};
    const so = suivi.sorties[x.id] = suivi.sorties[x.id] || { jouees: 0 };
    const v = rctVu(); v.faits[fait.s[0]] = (v.faits[fait.s[0]] || 0) + 1; v.dernierFait = fait.s[0]; v.phrase = fait.a;
    v.milieux[rct.milieu] = (v.milieux[rct.milieu] || 0) + 1; v.dernierMilieu = r.milieu = rct.milieu;
    so.jouees++; so.finie = true; so.premier = rct.erreurs ? 0 : 1; so.apres = rct.erreurs ? 1 : 0; so.quand = Date.now();
    suivi.uneExpTerminee = true;
    r.derniere[k] = z.maniere;
    if (premiere) { rct.arrive = true; r.suite[k] = [...(r.suite[k] || []).filter(c => c !== z.cle), z.cle]; if (r.suite[k].length % 3 === 0) rct.point = r.suite[k].slice(-3); }
    let n = gainPremiere(x.id, RCT_GAIN, t, nom);
    for (const c of crois) n += gainPremiere(`croise|${k}|${c.nom_courant}`, RCT_GAIN_CROISE, t, nom);
    if (n) marquerRejoueeProg(x.id); else gainRejouee(x.id, t, nom);
    if (typeof noterFinChemin === "function") noterFinChemin("terrain", { id: x.id });
    sauvegarder();
    if (typeof afficherStats === "function") afficherStats();
    if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
    rctSon("badge");
  }
  const protege = z.protection && !rctCroise(z.protectionSujets, fait.s);
  const un = c => { const p = z.pistes.find(y => y.e === c.nom_courant), m = p ? p.n : rctNom(c); return `<b>${echapper(m.charAt(0).toLowerCase() + m.slice(1))}</b>`; };
  rctEcran(100, `${rctImg(z.photo || photoEsp(e), e.nom_courant)}<h1 class="rct-titre">${echapper(rct.neuf ? `${rctNom(e)} entre dans votre carnet` : e.nom_courant)}</h1>
    <div class="rct-appris">${rctPhrases().map(s => `<p>${echapper(s)}</p>`).join("")}</div>${protege ? `<p class="rct-protege">${echapper(z.protection)}</p>` : ""}
    ${crois.length ? `<div class="rct-chemin">${crois.map(c => imgMini(photoEsp(c), "")).join("")}<p>En chemin, vous avez aussi croisé ${crois.map(un).join(" et ")}.</p></div>` : ""}`,
    rct.point ? "Continuer" : texteRetourLieu(nom), rct.point ? () => rctPoint(melanger(rct.point.slice()), []) : rctQuitter);
}
// Toutes les trois rencontres : trois phrases à rendre à leurs trois animaux
function rctPoint(file, rendus) {
  const c = file[0], trois = rctSorties(rct.t, rct.nom).filter(x => rct.point.includes(x.rencontre.cle)), phrase = k => { const x = trois.find(y => y.rencontre.cle === k); return (rctSuivi().vus[x.id] || {}).phrase || x.rencontre.paris[0].a; };
  rctEcran(100, `${c ? `${rctQuestionHaut("Qui est-ce déjà ?")}<p class="rct-carte">${echapper(phrase(c))}</p>` : ""}
    <div class="rct-choix">${trois.map(x => { const k = x.rencontre.cle, r = rendus.includes(k); return `<button type="button" class="rct-rep rct-qui" data-k="${k}"${c && !r ? "" : " disabled"}>${imgMini(photoEsp(x.liste[0]), "")}<span>${echapper(rctNom(x.liste[0]))}${r ? `<small>${echapper(phrase(k))}</small>` : ""}</span></button>`; }).join("")}</div><div class="rct-ex" role="status"></div>`,
    c ? "" : texteRetourLieu(rct.nom), rctQuitter);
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
// Le fil du lieu (R534, 5A) : un rond par grande rencontre, groupés par trois, dans l'ordre des rencontres faites ; vide, il ne dit rien
//   de l'animal. Un portrait touché rejoue la rencontre. Le nouveau vient se poser dans son rond (rctArrive).
let rctArrive = "";
function rctFaites(t, nom) {
  const suite = (rctLu().suite || {})[rctCle(t, nom)] || [], rang = x => { const i = suite.indexOf(x.rencontre.cle); return i < 0 ? 99 : i; };
  return rctSorties(t, nom).filter(sortieFinie).sort((a, b) => rang(a) - rang(b) || ((suivi.sorties[a.id] || {}).quand || 0) - ((suivi.sorties[b.id] || {}).quand || 0));
}
function rctHtmlFil(t, nom) {
  const f = rctFaites(t, nom), n = rctSorties(t, nom).length, ronds = [];
  for (let i = 0; i < n; i++) { const x = f[i], e = x && x.liste[0]; ronds.push(!x ? "<i></i>" : `<button type="button" data-rct="${x.id}" class="${x.id === rctArrive ? "arrive" : ""}" aria-label="${echapper(rctNom(e))} : rejouer sa rencontre">${x.id === rctArrive ? rctImg(photoEsp(e), "", "rct-portrait") : imgMini(photoEsp(e), "")}</button>`); }
  const groupes = []; for (let i = 0; i < n; i += 3) groupes.push(`<span>${ronds.slice(i, i + 3).join("")}</span>`);
  return `<div class="rct-fil" role="group" aria-label="${f.length} animaux trouvés sur ${n}">${groupes.join("")}</div>`;
}
// Le premier écran : la photo du lieu, son nom, le fil, trois signes ; une fois tout trouvé, la finale prend leur place
function rctHtmlSignes(t, nom) {
  const c = chapitreParNom(t, nom), s = rctSignes(t, nom), finale = !s.length && finaleOuverte(t, c) && !finaleFaite(t, nom);
  return `<section class="rct-ouv${s.length || finale ? "" : " courte"}">${rctImg(c.photo, "", "rct-ouv-ph")}<h1>${echapper(nom)}</h1>${rctHtmlFil(t, nom)}<div class="rct-signes">${s.map(x => `<button type="button" class="rct-signe" data-rct="${x.id}"><i aria-hidden="true"><svg viewBox="0 0 40 40">${RCT_ICONES[x.rencontre.maniere]}</svg></i><b>${echapper(x.titre)}</b></button>`).join("")}${finale ? `<button type="button" class="rct-signe" id="rct-finale"><b>La finale du lieu</b></button>` : ""}</div></section>`;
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
