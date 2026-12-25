// ==================================================================
// 86. LA FINALE : LE TABLEAU SE TISSE (étape R534, 25/12/2026 ; choix d'Aubin « 6A » ; fiche prompt_rencontre_3_code.md, § 6)
//   Critère : « La finale montre que ces animaux tiennent ensemble. On a envie de regarder jusqu'au bout. »
//   • Où : seulement les lieux de la rencontre (rctActif, 85). Partout ailleurs, la finale de 69 et la planche de 61 ne changent pas.
//   • R538 (choix 11A) : pendant la question, les deux animaux en grand, côte à côte, avec leur nom (la place reste vide si l'un est la
//     réponse). Après la réponse, sur le même écran, les réponses s'effacent et le tableau les remplace : les deux portraits y sont
//     nommés et clairs, leur trait se trace, le reste est assombri. À la fin, le tableau entier se retrace et s'éclaire.
//   • Une partie : FT_LIENS liens (9 au lieu de 12, donc plus courte), au moins un par grande rencontre ; en rejouant, les liens
//     jamais trouvés d'abord.
//   • Les liens : ceux du lieu (17, reserveLiensLieu), plus ceux de Données\rencontres.xlsx, onglet « liens » (RENCONTRE_LIENS).
//   FINALE_TISSEE = false : la finale d'avant, ici aussi.
// ==================================================================
const FINALE_TISSEE = true, FT_LIENS = 9, FT_RONDS = 20;
function ftActif(t, nom) { return FINALE_TISSEE && typeof rctActif === "function" && rctActif(t, nom); }
function ftPortraits(t, nom) { return rctSorties(t, nom).map(x => x.rencontre.espece); }

// ---- Les liens ----
{
  const ancienne = window.reserveLiensLieu, memo = new Map();
  window.reserveLiensLieu = function (t, nom) {
    const base = ancienne.call(this, t, nom);
    if (!ftActif(t, nom) || typeof RENCONTRE_LIENS === "undefined") return base;
    const k0 = t + "|" + nom;
    if (!memo.has(k0)) {   // le classeur l'emporte : un lien du lieu entre les mêmes animaux garde sa clé (il reste trouvé) et prend cette forme
      const paire = l => [l.a, l.b].sort().join("|"), cles = new Map(base.map(l => [paire(l), l.cle])), ecrits = new Set((RENCONTRE_LIENS[k0] || []).map(paire));
      const plus = (RENCONTRE_LIENS[k0] || []).filter(k => especeParNom(k.a) && (k.nature_b || especeParNom(k.b))).map(k => ({ cle: cles.get(paire(k)) || cleLien(k), forme: k.nature_b ? "element" : "duo",
        a: k.a, b: k.b, nature_b: k.nature_b || "espece", role: k.role, question: k.nature_b ? k.question : `Quel est le lien entre ${leNom(especeParNom(k.a))} et ${leNom(especeParNom(k.b))} ?`, phrase: k.phrase, bonne: k.nature_b ? k.b : k.phrase, pieges: k.pieges, montrees: k.nature_b ? [k.a] : [k.a, k.b] }));
      memo.set(k0, [...plus, ...base.filter(l => !ecrits.has(paire(l)))]);
    }
    return memo.get(k0);
  };
  const montres = window.liensFinaleSortie;   // la forme du classeur, jamais celle de LIENS_MONTRES
  window.liensFinaleSortie = function (t, nom) { return ftActif(t, nom) ? reserveLiensLieu(t, nom).map(l => ({ l, m: { a: l.a, b: l.b, ligne: l.phrase } })) : montres.call(this, t, nom); };
  const avant = window.choisirLiensFinale;
  window.choisirLiensFinale = function (t, nom) {
    if (!ftActif(t, nom)) return avant.call(this, t, nom);
    const tous = liensFinaleSortie(t, nom), P = ftPortraits(t, nom), pris = [], noms = new Set(P);
    const rates = (suivi && suivi.finalesRatees && suivi.finalesRatees[t + "|" + nom]) || [], neuf = z => !lienTrouve(z.l), a = (z, p) => z.l.a === p || z.l.b === p;
    const prendre = z => { if (!z || pris.includes(z) || pris.length >= FT_LIENS) return; const n = [z.l.a, z.l.b].filter(x => !noms.has(x)); if (noms.size + n.length > FT_RONDS) return; n.forEach(x => noms.add(x)); pris.push(z); };
    for (const p of melanger(P.slice())) if (!pris.some(z => a(z, p))) prendre(tous.find(z => a(z, p) && neuf(z)));   // un lien à découvrir pour chaque portrait (ceux du classeur d'abord)
    melanger(tous.filter(neuf)).sort((x, y) => rates.includes(y.l.cle) - rates.includes(x.l.cle)).forEach(prendre);
    for (const p of melanger(P.slice())) if (!pris.some(z => a(z, p))) prendre(tous.find(z => a(z, p)));
    return pris;
  };
}

// ---- Le dessin ----
// Les liens du tableau : ceux de la partie, puis, pour un portrait encore seul, un lien déjà trouvé
function ftLiens(t, nom, joues) {
  const P = ftPortraits(t, nom), l = joues.slice(), noms = new Set([...P, ...l.flatMap(k => [k.a, k.b])]);
  const poser = k => { const n = [k.a, k.b].filter(x => !noms.has(x)); if (l.some(y => y.cle === k.cle) || noms.size + n.length > FT_RONDS) return; n.forEach(x => noms.add(x)); l.push(k); };
  const R = reserveLiensLieu(t, nom).filter(lienTrouve);
  for (const p of P) if (!l.some(k => k.a === p || k.b === p)) { const k = R.find(y => y.a === p || y.b === p); if (k) poser(k); }
  if (!joues.length) R.forEach(poser);
  return l;
}
const ftMemo = new Map();   // les places ne bougent pas pendant une partie
//   o : { liens, trouve(l), cours (le lien de l'écran), etat ("montre" | "question" | "trouve" | "rate"), cache (le rond qui est la réponse), noms, largeur }
function ftSvg(t, nom, o) {
  const P = ftPortraits(t, nom), elements = new Set(o.liens.filter(k => k.nature_b === "element").map(k => k.b)), ronds = [...new Set([...P, ...o.liens.flatMap(k => [k.a, k.b])])];
  const cols = o.noms ? 4 : 6, l = o.largeur, col = l / cols, ray = o.noms ? Math.min(27, col * 0.31) : Math.min(20, col * 0.35), haut = o.noms ? 86 : 2 * ray + (o.deux ? 28 : 9), n = Math.ceil(ronds.length / cols), h = n * haut + (o.noms ? 4 : 6);
  const k0 = [t, nom, cols, haut, Math.round(l), ...ronds].join("|");
  if (!ftMemo.has(k0)) { const places = []; for (let i = 0; i < n * cols; i++) places.push([col * (i % cols + 0.5), ray + 5 + Math.floor(i / cols) * haut]); ftMemo.set(k0, ptRanger(ronds.map(x => ({ nom: x })), o.liens, places)); }
  const pos = ftMemo.get(k0), xy = new Map(ronds.map((x, i) => [x, pos[i]])), la = o.etat === "montre" || o.etat === "trouve", vu = k => o.trouve(k) || (la && k === o.cours), out = [], id = o.noms ? "ftg" : "ftp";
  const visible = new Set(P); o.liens.forEach(k => { if (vu(k)) { visible.add(k.a); visible.add(k.b); } });
  if (o.cours) for (const x of [o.cours.a, o.cours.b]) if (x !== o.cache) visible.add(x);
  let i = 0;
  for (const k of o.liens) {
    if (!vu(k)) continue;
    const [x1, y1] = xy.get(k.a), [x2, y2] = xy.get(k.b), ici = k === o.cours;
    out.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"${ici && o.etat === "montre" ? "" : ` pathLength="1"`} class="ft-trait${ici ? " " + o.etat : o.deux ? " loin" : ""}${o.fin ? " fin" : ""}" style="--i:${i++}"/>`);
  }
  // Les deux noms de l'écran : côte à côte, ils s'écartent, sans jamais sortir du tableau
  const place = {};
  if (o.deux && o.cours) {
    const d = [o.cours.a, o.cours.b].map(x => ({ x, p: xy.get(x), w: Math.max(...ptNom(x, col + 24).map(z => z.length)) * 3.2 + 3 })).sort((u, v) => u.p[0] - v.p[0]), [u, v] = d;
    for (const z of d) z.c = Math.min(l - z.w, Math.max(z.w, z.p[0]));
    if (Math.abs(u.p[1] - v.p[1]) < 5) { const m = u.w + v.w + 5 - (v.c - u.c); if (m > 0) { const droite = Math.min(m / 2, l - v.w - v.c); v.c += droite; u.c -= m - droite; if (u.c < u.w) { v.c += u.w - u.c; u.c = u.w; } } }
    for (const z of d) place[z.x] = z.c;
  }
  const relies = new Set(o.liens.filter(vu).flatMap(k => [k.a, k.b]));
  ronds.forEach((x, j) => {
    const [cx, cy] = pos[j].map(v => +v.toFixed(1)), e = elements.has(x) ? null : especeParNom(x), ph = elements.has(x) ? photoElement(x) : e ? imgPetite(e) : "", ici = o.cours && x !== o.cache && (x === o.cours.a || x === o.cours.b);   // la réponse, même déjà posée par un autre lien, ne se distingue pas
    if (!visible.has(x)) { out.push(`<circle cx="${cx}" cy="${cy}" r="${ray.toFixed(1)}" class="ft-vide"/>`); return; }
    out.push(`<g class="ft-rond${relies.has(x) ? " relie" : ""}${ici ? " ici" : o.deux ? " loin" : ""}" data-nom="${echapper(x)}"><title>${echapper(x)}</title><clipPath id="${id}${j}"><circle cx="${cx}" cy="${cy}" r="${ray.toFixed(1)}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${ray.toFixed(1)}" class="ft-fond"/>
      <image href="${ph}" x="${(cx - ray * 1.35).toFixed(1)}" y="${(cy - ray).toFixed(1)}" width="${(2.7 * ray).toFixed(1)}" height="${(2 * ray).toFixed(1)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}${j})"/><circle cx="${cx}" cy="${cy}" r="${ray.toFixed(1)}" class="ft-bord"/>
      ${o.noms || (o.deux && ici) ? ptNom(x, col + (o.deux ? 24 : 10)).map((z, k) => `<text x="${(place[x] || cx).toFixed(1)}" y="${(cy + ray + 13 + k * 12).toFixed(1)}">${echapper(z)}</text>`).join("") : ""}</g>`);
  });
  return `<svg viewBox="0 0 ${l} ${h.toFixed(0)}" width="${l}" height="${h.toFixed(0)}" role="img" aria-label="Le tableau du lieu : ${i} lien${i > 1 ? "s" : ""} entre ses animaux">${out.join("")}</svg>`;
}
function ftFond(t, nom) { const c = chapitreParNom(t, nom); return `<img class="ft-photo" src="${srcEcran(c.photo)}" alt="" onerror="if (this.src.includes('/moy/')) this.src='${c.photo}'">`; }
function ftToucher(z) { z.querySelectorAll("[data-nom]").forEach(g => g.addEventListener("click", () => { if (typeof afficherBulle === "function") afficherBulle(g.dataset.nom); })); }

// ---- Pendant la partie : l'écran entier, à la place de celui de 45 et de la planche de 61 ----
const ftImage = (n, element) => { const e = element ? null : especeParNom(n), p = element ? photoElement(n) : e ? photoEsp(e) : ""; return p ? srcEcran(p) : ""; };
function ftDeux(k, cache) {   // les deux en grand, avec leur nom ; cache : celui qui est la réponse
  const un = (n, el) => n === cache ? `<div class="vide"><span aria-hidden="true">?</span><b></b></div>` : `<div>${rctImg(el ? photoElement(n) : photoEsp(especeParNom(n)), "", "ft-grande")}<b>${echapper(n)}</b></div>`;
  return `<div class="ft-deux">${un(k.a, false)}${un(k.b, k.nature_b === "element")}</div>`;
}
{
  const ancienne = window.poserPlancheTissee;
  window.poserPlancheTissee = function (zone) {
    const S = sortie;
    if (!S || S.genre !== "finale" || S.fin || !S.liensSeuls || !ftActif(S.t, S.nom)) return ancienne.call(this, zone);
    zone.classList.add("tisse"); document.body.classList.add("finale-tisse");
    const so = zone.querySelector(".so"), main = zone.querySelector(".so-main"), pied = zone.querySelector(".so-pied"), s = S.etape, c = ptLienEnCours(S, s);
    if (!so || !main || !c || zone.querySelector(".ft-ecran")) return;
    const tete = zone.querySelector(".so-titres"); if (tete) tete.innerHTML = `<b>La finale</b><small>${echapper(S.nom)}</small>`;
    so.classList.add("sans-ronds");
    const k = s.l, suite = zone.querySelector("#so-suite"); if (suite) suite.textContent = "Continuer"; else if (pied) pied.innerHTML = "";
    if (s.type === "lien") main.innerHTML = `<div class="ft-ecran montre">${ftDeux(k)}<p class="ft-dit">${echapper(k.phrase)}</p></div>`;
    else if (S.choisi === null) {
      main.innerHTML = `<div class="ft-ecran"><h1>${echapper(k.question)}</h1>${ftDeux(k, c.cache)}<div class="ft-choix">${s.choix.map((y, i) => `<button type="button" class="ft-rep" data-i="${i}">${echapper(y.v)}</button>`).join("")}</div></div>`;
      main.querySelectorAll("[data-i]").forEach(b => b.onclick = ev => { if (!rctTrop(ev)) repondreSortie(+b.dataset.i); });
    } else {
      const bon = s.choix[S.choisi].bon, premier = !S.ftVu; S.ftVu = true;
      S.ftLiens = S.ftLiens || ftLiens(S.t, S.nom, S.joues.map(z => z.l));
      const joues = new Set(S.joues.map(z => z.l.cle));
      main.innerHTML = `<div class="ft-ecran">${bon ? "" : `<p class="ft-votre"><small>Votre réponse</small>${echapper(s.choix[S.choisi].v)}</p>`}<p class="ft-dit ${bon ? "ok" : "juste"}"><small>${echapper(motDuRole(k.role))}</small>${echapper(k.phrase)}</p>
        <section class="ft-tableau">${ftFond(S.t, S.nom)}<div class="ft-dessin"></div></section>${premier ? `<p class="ft-premier">Vos neuf animaux, et ceux qui les entourent.</p>` : ""}</div>`;
      const d = main.querySelector(".ft-dessin");
      d.innerHTML = ftSvg(S.t, S.nom, { liens: S.ftLiens, trouve: y => S.trouves.includes(y.cle) || (!joues.has(y.cle) && lienTrouve(y)), cours: S.ftLiens.find(y => y.cle === k.cle), etat: bon ? "trouve" : "montre", cache: "", deux: true, largeur: Math.round(d.clientWidth) || 340 });
      ftToucher(d);
    }
    rctEnsemble(main.firstChild); window.scrollTo(0, 0);
  };
  // Toutes les photos de la finale sont demandées dès son ouverture
  const lancer = window.lancerFinaleSortie;
  window.lancerFinaleSortie = function (t, nom, ...y) {
    const r = lancer.call(this, t, nom, ...y);
    if (r && sortie && sortie.joues && ftActif(t, nom)) {
      const l = sortie.joues.flatMap(z => [ftImage(z.l.a), ftImage(z.l.b, z.l.nature_b === "element")]), petites = ftPortraits(t, nom).map(n => imgPetite(especeParNom(n)));
      rctCharger([srcEcran(chapitreParNom(t, nom).photo), ...l, ...petites]);
    }
    return r;
  };
}

// ---- La fin : le tableau en grand, les traits un à un, puis tout s'éclaire ----
{
  const ancienne = window.flPlancheSvg;
  window.flPlancheSvg = function (t, nom, marques, largeur) {
    if (!ftActif(t, nom)) return ancienne.call(this, t, nom, marques, largeur);
    const joues = !finale || finale.revoir ? [] : finale.liens || [], trouve = k => lienTrouve(k) || marques.includes(k.cle) || (!!finale && (finale.trouvesIci || []).includes(k.cle)), liens = ftLiens(t, nom, joues).filter(trouve);
    return { svg: ftFond(t, nom) + ftSvg(t, nom, { liens, trouve, noms: true, fin: true, largeur: largeur - 12 }), liens: liens.length };
  };
  const page = window.flDessinerPlanche;
  window.flDessinerPlanche = function (zone) {
    const t = finale && finale.t, nom = finale && finale.nom, r = page.apply(this, arguments);
    if (!t || !ftActif(t, nom)) return r;
    const z = zone.querySelector(".fl-reseau"), n = z ? z.querySelectorAll(".ft-trait").length : 0; if (!n) return r;
    z.classList.add("ft-tableau", "fin"); z.style.setProperty("--n", n);
    z.insertAdjacentHTML("afterbegin", `<p class="ft-phrase">Un même pays, et tous y tiennent ensemble.</p>`);
    return r;
  };
}
