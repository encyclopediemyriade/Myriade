// ==================================================================
// 92. LA HALTE, LA PAGE DU LIEU, L'ANIMAL RARE ET LA FIN DU LIEU (étapes R694 et R695, 29/12/2026 ; choix d'Aubin « Halte A · 7A · 9A · 10A · Rare A »)
//   • La halte : « On comprend en une phrase ce qu'on va faire, sans mise en scène ni animaux qui parlent. » Une page d'annonce (la photo du lieu, son nom,
//     « Première halte », les trois animaux), puis les trois phrases sur la même photo, une à la fois ; les trois animaux dessous, avec leur photo.
//   • La page du lieu : « On voit le chemin fait, la prochaine halte, puis la fête du quizz. » Trois animaux, une halte, trois fois ; au bout, une carte dorée.
//   • L'animal rare : « En un coup d'œil, on comprend qu'un animal rare attend, et où appuyer. » Le résultat du quizz seul, puis une page pour lui.
//   • La fin du lieu : « On sait que le lieu est fini, on le fête, et on sait où aller. » Une page de fête, une seule fois ; ensuite, la page du lieu le garde.
//   Sauvegarde : suivi.rencontre.fetes[lieu] = { quizz, fin } (les deux moments déjà vus). Tout suit l'interrupteur de la rencontre redessinée (rdOui, 91).
//   Aubin joue : aucun nom d'animal rare ici.
// ==================================================================
// ---- Les photos des lieux au format du téléphone ----
// Les 65 photos ont été regardées en planche le 29/12/2026, dans un cadre de téléphone : la place (de gauche à droite, en %) qui garde ce qu'on vient voir.
//   Les autres : le milieu.
const FL_PHOTOS = { "Baie du Mont-Saint-Michel": 78, "Golfe du Morbihan": 100, "Bocage vendéen": 35, "Causse Méjean": 18, "Gorges du Tarn et de la Jonte": 72, "Falaises d'Étretat": 100, "Chinon et la Vienne": 35, "Le Diois": 95,
  "Mont Ventoux": 70, "Vercors": 15, "Pralognan-la-Vanoise": 20, "Pontarlier et le château de Joux": 88, "Saut du Doubs et lac de Chaillexon": 72, "Reculée de Baume-les-Messieurs": 8, "Le Mont d'Or": 15, "Gérardmer et son lac": 100, "Mont Sainte-Odile": 28 };
const flPos = nom => `${nom in FL_PHOTOS ? FL_PHOTOS[nom] : 50}% 50%`;
const flPosPhoto = src => { const c = CHAPITRES.find(x => x.photo === src && x.nom in FL_PHOTOS); return c ? flPos(c.nom) : ""; };   // la même place derrière le résultat du quizz (90)
const flImg = (t, nom, cl) => { const c = chapitreParNom(t, nom); return rctImg(c.photo, "", cl).replace("<img ", `<img style="object-position:${flPos(nom)}" `); };

// ---- « Retour au lac de Nantua », « Aller à la vallée de la Loue » ----
// Le nom entier du lieu dans une phrase : l'article se fond dans « à », les noms communs sans majuscule. Les noms doubles sont écrits ici ;
//   pour les autres, le nom de voix.js (« le lac de Nantua ») suffit. Les 65 ont été relus.
const FL_A = {
  "Brioude et le val d'Allier": "à Brioude et au val d'Allier", "Gorges du Tarn et de la Jonte": "aux gorges du Tarn et de la Jonte", "Paris, ses bois et ses parcs": "à Paris, à ses bois et à ses parcs",
  "Chinon et la Vienne": "à Chinon et à la Vienne", "Chambord et la Loire": "à Chambord et à la Loire", "Massif de la Chartreuse": "au massif de la Chartreuse",
  "Pontarlier et le château de Joux": "à Pontarlier et au château de Joux", "Forêt du Risoux et Les Rousses": "à la forêt du Risoux et aux Rousses", "Saut du Doubs et lac de Chaillexon": "au saut du Doubs et au lac de Chaillexon",
  "Reculée de Baume-les-Messieurs": "à la reculée de Baume-les-Messieurs", "Gérardmer et son lac": "à Gérardmer et à son lac", "Riquewihr et le vignoble": "à Riquewihr et au vignoble", "Remiremont et la vallée de la Moselle": "à Remiremont et à la vallée de la Moselle",
};
function flA(nom) {
  if (FL_A[nom]) return FL_A[nom];
  const c = CHAPITRES.find(x => x.nom === nom), v = c && voixLieu(c.territoire, nom); if (!v || !v.le) return "";
  return /^les /.test(v.le) ? "aux " + v.le.slice(4) : /^le /.test(v.le) ? "au " + v.le.slice(3) : "à " + v.le;
}
function flEstTermine(t, nom) { const v = voixLieu(t, nom), a = (v && v.accord) || "m"; return `${rctMaj((v && v.le) || nom)} ${/p$/.test(a) ? "sont" : "est"} terminé${a[0] === "f" ? "e" : ""}${/p$/.test(a) ? "s" : ""}`; }

// ---- L'état du lieu ----
const flEssai = () => typeof ESSAI_RENCONTRE !== "undefined" && !!ESSAI_RENCONTRE;
const flVus = (t, nom) => { const r = rctSuivi(), k = rctCle(t, nom); r.fetes = r.fetes || {}; return (r.fetes[k] = r.fetes[k] || {}); };
const flTresor = (t, nom) => typeof tresorDuLieu === "function" ? tresorDuLieu(t, nom) : null;
function flTermine(t, nom) { const T = flTresor(t, nom); return finaleFaite(t, nom) && !rctSignes(t, nom).length && (!T || !especeDuTresor(T) || tresorTrouve(T)); }
const flAFeter = (t, nom) => rdOui() && qzActif(t, nom) && flTermine(t, nom) && !((rctLu().fetes || {})[rctCle(t, nom)] || {}).fin;
// Le lieu suivant : l'ordre du jeu (lieuxDe ; R783) dans la vraie partie, celui de RENCONTRE_LIEUX dans l'essai ; puis ceux qu'on aurait laissés avant. Dans la vraie partie, seulement un lieu ouvert
//   (les empreintes du lieu ouvrent le suivant, 17) ; dans l'essai, tous. Plus rien à faire : la carte du territoire.
function flSuivant(t, nom) {
  const L = !flEssai() ? lieuxDe(t).map(c => c.nom) : RENCONTRE_LIEUX.filter(k => k.startsWith(t + "|")).map(k => k.slice(t.length + 1)).filter(n => chapitreParNom(t, n)), i = L.indexOf(nom);
  return [...L.slice(i + 1), ...L.slice(0, Math.max(i, 0))].find(n => !finaleFaite(t, n) && (flEssai() || chapitreOuvert(t, chapitreParNom(t, n)))) || "";
}
function flAller(t, nom) {
  if (!nom) { ouvrirAtlas(t); return; }
  if (flEssai()) { suivi.lieuxOuverts = suivi.lieuxOuverts || {}; const l = suivi.lieuxOuverts[t] = suivi.lieuxOuverts[t] || []; if (!l.includes(nom)) l.push(nom); rctSuivi().lieuEssai = rctCle(t, nom); sauvegarder(); }
  if (qzBulle) qzBulle.nom = nom;   // les gains se disent sur la page où l'on arrive
  ouvrirLieu(t, nom); window.scrollTo(0, 0);
}

// ---- Une page entière sur la photo du lieu ----
let fl = null;   // la page de fête est à l'écran
function flPage(t, nom, cl, html, quitter) {
  const z = rctZone(); arreterCri(); rvEteindre();
  z.innerHTML = `<div class="fl-page ${cl}">${flImg(t, nom, "fl-photo")}<button type="button" id="rct-quitter" aria-label="Quitter">←</button><div class="fl-bas">${html}</div></div>`;
  z.classList.add("noir"); window.scrollTo(0, 0);
  rctQ("#rct-quitter").onclick = ev => { if (!rctTrop(ev)) quitter(); };
  rctEnsemble(rctQ(".fl-bas"));
}
const flToucher = (sel, f) => { const b = rctQ(sel); if (b) b.onclick = ev => { if (!rctTrop(ev)) f(); }; };
const flRond = (e, cl) => `<span class="fl-rond${cl ? " " + cl : ""}">${imgMini(photoEsp(e), "")}</span>`;

// ---- R694 : la halte ----
function flHalte(file) {
  const L = rctSorties(rct.t, rct.nom), trois = (rct.portraits || rct.point).map(k => L.find(x => x.rencontre.cle === k)).filter(Boolean);
  const n = Math.round((rctSuivi().suite[rctCle(rct.t, rct.nom)] || []).length / 3), rang = ["Première", "Deuxième", "Troisième"][n - 1] || "Petite";
  flPage(rct.t, rct.nom, "fl-annonce", `<p class="fl-petit">${echapper(rct.nom)}</p><h1>${rang} halte</h1><div class="fl-trois">${trois.map(x => flRond(x.liste[0])).join("")}</div>
    <p>Trois phrases, trois animaux. Retrouvez à qui chacune correspond.</p><button type="button" class="rct-go">Commencer</button>`, rctQuitter);
  flToucher(".rct-go", () => flPhrases(file, trois));
}
const FL_JUSTE = 900;   // la bonne réponse reste un instant à l'écran
function flPhrases(file, trois) {
  const L = rctSorties(rct.t, rct.nom), vus = [], total = file.length; let faute = false;
  const laPhrase = k => { const x = L.find(y => y.rencontre.cle === k), l = x.rencontre.halte, v = rctSuivi().vus[x.id] || {}; return l.find(h => h.s[0] === v.halte) || l.find(h => !h.s.includes(v.dernierFait)) || l[0]; };
  flPage(rct.t, rct.nom, "fl-phrases", `<div class="fl-dit" aria-live="polite"></div><h1 class="rct-qg">À qui correspond cette phrase ?</h1>
    <div class="fl-choix">${trois.map(x => `<button type="button" data-k="${x.rencontre.cle}">${flRond(x.liste[0])}<b>${echapper(rctNom(x.liste[0]))}</b></button>`).join("")}</div><p class="rct-non" role="status"></p><div class="fl-pied"></div>`, rctQuitter);
  const B = [...rctZone().querySelectorAll("[data-k]")], partie = rct;
  const montrer = () => {
    const c = file[vus.length]; rctQ(".rct-non").textContent = "";
    if (!c) {
      rctQ(".fl-dit").innerHTML = `<p>${faute ? "Les trois animaux sont retrouvés." : "Vous les avez reconnus tous les trois."}</p>`; rctQ(".fl-phrases").classList.add("finie");
      B.forEach(b => { b.disabled = true; b.className = "allume"; }); rctQ(".fl-pied").innerHTML = `<button type="button" class="rct-go">${echapper(texteRetourLieu(rct.nom))}</button>`; flToucher(".rct-go", rctQuitter); return;
    }
    const p = laPhrase(c); rctDit(rctIci(c), p.s); sauvegarder();
    rctQ(".fl-dit").innerHTML = `<p class="fi-k">Phrase ${vus.length + 1} sur ${total}</p><p>${echapper(p.t)}</p>`;
    B.forEach(b => { const vu = vus.includes(b.dataset.k); b.disabled = vu; b.className = vu ? "allume" : ""; });
  };
  B.forEach(b => b.onclick = ev => {
    if (rctTrop(ev) || b.disabled) return;
    if (b.dataset.k !== file[vus.length]) { faute = true; b.classList.add("passe"); b.disabled = true; rctSon("mauvaise"); rctQ(".rct-non").textContent = "Ce n'est pas cet animal. Essayez encore."; return; }
    rctSon("bonne"); b.classList.add("allume"); B.forEach(y => { y.disabled = true; }); rctQ(".rct-non").textContent = ""; vus.push(b.dataset.k);
    setTimeout(() => { if (rct === partie && b.isConnected) montrer(); }, FL_JUSTE);
  });
  montrer();
}

// ---- R695 : l'animal rare, une page pour lui, après le résultat du quizz ----
function flRare(Q, T) {
  const R = typeof rnContenu === "function" ? rnContenu(T) : null;
  flPage(Q.t, Q.nom, "fl-rare", `<p class="fl-petit">Un animal rare vit ici</p><span class="fl-qui" aria-hidden="true">?</span><h1>${R ? `« ${echapper(R.notes[0])} »` : "Il laisse peu de traces."}</h1><p>Saurez-vous dire son nom ?</p>
    <div class="fl-boutons"><button type="button" class="rct-go">Suivre sa piste</button><button type="button" class="rct-lien">Plus tard</button></div>`, qzQuitter);
  flToucher(".rct-go", () => { qz = null; ouvrirLieu(Q.t, Q.nom); qzGains(Q); ouvrirPisteTresor(T); });   // les gains se disent quand la piste se referme
  flToucher(".rct-lien", qzQuitter);
}

// ---- R695 : la fin du lieu, une seule fois ----
function flFete(t, nom) {
  const T = flTresor(t, nom), e = T && tresorTrouve(T) && especeDuTresor(T), neuf = rctFaites(t, nom).map(x => x.liste[0]), apres = flSuivant(t, nom);
  montrer("rct"); fl = { t, nom }; flVus(t, nom).fin = Date.now(); sauvegarder();
  const rester = () => { fl = null; ouvrirLieu(t, nom); window.scrollTo(0, 0); };
  flPage(t, nom, "fl-fin", `<h1>${echapper(flEstTermine(t, nom))}</h1>${e ? `<div class="fl-lui">${rctImg(photoEsp(e), "", "")}</div><p class="fl-petit">Une rencontre rare</p><h2>${echapper(rctNom(e))}</h2>` : ""}
    <p>${e ? "Et les neuf animaux du lieu" : "Les neuf animaux du lieu"}</p><div class="fl-neuf">${neuf.map(x => flRond(x)).join("")}</div>
    <div class="fl-boutons"><button type="button" class="rct-go">${apres ? `Aller ${echapper(flA(apres) || "au lieu suivant")}` : "Retour à la carte"}</button><button type="button" class="rct-lien">Rester ici</button></div>`, rester);
  flToucher(".rct-go", () => { fl = null; flAller(t, apres); }); flToucher(".rct-lien", rester);
  rctSon("badge");
}
const flRetour = (t, nom) => { if (flAFeter(t, nom)) flFete(t, nom); else { ouvrirLieu(t, nom); window.scrollTo(0, 0); } };

// ---- R694 : la page du lieu ----
// Trois animaux, puis le point de la halte (en pointillé, puis plein avec sa coche), autant de fois qu'il faut
function flHtmlFil(t, nom) {
  const f = rctFaites(t, nom), n = rctSorties(t, nom).length, rangs = [];
  const rond = i => { const x = f[i], e = x && x.liste[0]; return !x ? "<i></i>" : `<button type="button" data-rct="${x.id}" class="${x.id === rctArrive ? "arrive" : ""}" aria-label="${echapper(rctNom(e))} : rejouer sa rencontre">${x.id === rctArrive ? rctImg(photoEsp(e), "", "rct-portrait") : imgMini(photoEsp(e), "")}</button>`; };
  for (let i = 0; i < n; i += 3) { const fait = f.length >= Math.min(i + 3, n); rangs.push(`<span>${[i, i + 1, i + 2].filter(k => k < n).map(rond).join("")}<b class="fl-halte${fait ? " faite" : ""}" role="img" aria-label="Halte ${i / 3 + 1}${fait ? ", faite" : ", à venir"}">${fait ? "✓" : "halte"}</b></span>`); }
  return `<div class="rct-fil fl-fil" role="group" aria-label="${f.length} animaux trouvés sur ${n}">${rangs.join("")}</div>`;
}
function flHtmlLieu(t, nom) {
  const c = chapitreParNom(t, nom), s = rctSignes(t, nom), reste = rctSorties(t, nom).filter(x => !sortieFinie(x)).length, faite = finaleFaite(t, nom), quizz = !s.length && !faite && finaleOuverte(t, c), T = rctRare(t, nom), fini = flTermine(t, nom);
  const Tr = flTresor(t, nom), e = fini && Tr && tresorTrouve(Tr) && especeDuTresor(Tr), apres = fini && flSuivant(t, nom), titre = typeof qzTitre === "function" && qzActif(t, nom) ? qzTitre(t, nom).replace(/^Le/, "le") : "le quizz du lieu";
  const rejouer = faite ? `<button type="button" class="fl-encore" id="rct-finale">Rejouer le quizz</button>` : "";
  let bas = "";
  if (s.length) bas = `<h2>${reste > 1 ? "Quelle piste suivez-vous ?" : "Une dernière piste"}</h2><div class="rct-signes">${s.map(x => `<button type="button" class="rct-signe" data-rct="${x.id}"><i aria-hidden="true"><svg viewBox="0 0 40 40">${RCT_PICTOS[x.rencontre.picto] || ""}</svg></i><b>${echapper(x.titre)}</b></button>`).join("")}</div>`;
  else if (quizz) bas = `<div class="fl-fete" data-lieu="${echapper(nom)}"><h2>Les neuf animaux sont là !</h2><p>Que savez-vous d'eux ?</p><button type="button" id="rct-finale">Jouer ${echapper(titre)}</button></div>`;
  else if (T) bas = `<div class="fl-fete"><h2>Un animal rare vit ici</h2><p>Saurez-vous dire son nom ?</p><button type="button" id="rct-rare">Suivre sa piste</button></div>${rejouer}`;
  else if (fini) bas = `${e ? `<button type="button" class="fl-ici" id="fl-ici">${flRond(e, "dore")}<span><small>Une rencontre rare</small><b>${echapper(rctNom(e))}</b></span></button>` : ""}
    <button type="button" class="fl-suite" id="fl-suite">${apres ? flImg(t, apres, "") : ""}<span>${apres ? `<small>Lieu suivant</small><b>${echapper(apres)}</b>` : `<b>Retour à la carte</b>`}</span></button>${rejouer}`;
  else bas = rejouer;
  return `<section class="rct-ouv fl-lieu${fini ? " fini" : ""}">${flImg(t, nom, "rct-ouv-ph")}${fini ? `<p class="fl-badge">Lieu terminé</p>` : ""}<h1>${echapper(nom)}</h1>${flHtmlFil(t, nom)}${bas}</section>`;
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return f.call(this, a, ...x); }; };
  env("rctHalte", (a, file, rendus) => rdOui() ? flHalte(file) : a(file, rendus));
  env("rctHtmlSignes", (a, t, nom, ...y) => rdOui() && rctActif(t, nom) ? flHtmlLieu(t, nom) : a(t, nom, ...y));
  env("texteRetourLieu", (a, nom) => { const x = flA(nom); return x ? `Retour ${x}` : a(nom); });
  env("rnQuitter", (a, ...y) => { const r = rn; if (!r || !flAFeter(r.t, r.nom)) return a(...y); arreterCri(); rnGains(); rn = null; flFete(r.t, r.nom); });
  env("qzQuitter", (a, ...y) => { const Q = qz; if (!Q || Q.essai || !flAFeter(Q.t, Q.nom)) return a(...y); arreterCri(); qzGains(Q); qz = null; flFete(Q.t, Q.nom); });
  env("montrer", function (a, vue, ...y) { if (vue !== "rct") fl = null; return a.call(this, vue, ...y); });
  env("ecranDeJeuEnCours", (a, ...y) => a(...y) || !!fl);
  env("presenterFamillesEnAttente", (a, ...y) => { if (!fl) return a(...y); });
  env("dessinerPageLieu", function (a, ...y) {
    const r = a.apply(this, y), l = lieuAffiche, z = document.getElementById("vue-lieu"); if (!z || !l || !z.querySelector(".fl-lieu")) return r;
    const f = z.querySelector(".fl-fete[data-lieu]"), s = z.querySelector("#fl-suite"), i = z.querySelector("#fl-ici");
    if (f && !flVus(l.t, l.nom).quizz) { flVus(l.t, l.nom).quizz = Date.now(); sauvegarder(); f.classList.add("neuve"); }   // la petite animation, une seule fois
    if (s) s.onclick = ev => { if (!rctTrop(ev)) flAller(l.t, flSuivant(l.t, l.nom)); };
    if (i) i.onclick = ev => { if (rctTrop(ev)) return; const { t, nom } = l; if (typeof retourPageSuivant !== "undefined") retourPageSuivant = { texte: `← ${texteRetourLieu(nom)}`, bouton: texteRetourLieu(nom), action: () => { ouvrirLieu(t, nom); window.scrollTo(0, 0); } }; ouvrirPageEspece(especeDuTresor(flTresor(t, nom))); window.scrollTo(0, 0); };
    return r;
  });
})();
