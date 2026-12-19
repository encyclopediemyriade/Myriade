// ==================================================================
// Étape R484 (19/12/2026, retours du 18/12 au soir, session 3, Notion 70.11, notes 14 et 16, choix d'Aubin « 3A ») :
//   la finale 100 % liens, tous jouables, la planche dessinée à la fin.
//   Critère : « À la fin de la finale, on voit d'un coup d'œil ce qu'on a construit et ce qui reste à trouver ; fini et complet
//   ne se contredisent jamais. »
//   • La finale ne pose plus que des liens : plus de faits, de « Qui suis-je ? », de photos à reconnaître (R430), ni de question
//     « Leur vie » (R422).
//   • Tous les liens de la réserve du lieu sont jouables (avant : ceux de LIENS_MONTRES seulement, 869 sur 1 938 ; à Brioude, 9
//     sur 14) : la planche ne compte plus jamais un lien qu'aucune finale ne pose.
//   • 12 liens par partie (LIENS_PAR_FINALE) : d'abord ceux manqués la dernière fois, puis ceux jamais trouvés, puis des liens déjà
//     trouvés ; au plus 3 « Ce qu'il mange » tant qu'il reste d'autres liens à découvrir (FINALE_NOURRITURE_MAX, 51).
//     Un lien à découvrir est montré, puis demandé 4 écrans plus loin (comme avant) ; un lien déjà trouvé est demandé tout de
//     suite, de préférence juste après un lien montré. Un lien manqué revient 3 écrans plus loin.
//   • La fin : la planche du lieu en grand (ses animaux reliés par les liens trouvés, ceux de la partie en or), « N / total liens »,
//     puis « N liens à découvrir · Rejouer » (ou « Planche complète ») ; « Lieu terminé » et sa médaille à part, dans leur case ;
//     la liste des liens repliée dessous.
//   FINALE_LIENS = false : la finale d'avant (R430 à R483).
// ==================================================================
let FINALE_LIENS = true;
const FL_RONDS = { petit: 14, moyen: 18, grand: 30 };   // le plus d'animaux dessinés (planche de moins de 330 px, téléphone, écran large)

// ---- Les liens : toute la réserve, chacun avec sa forme montrée ----
{
  const ancienne = window.liensFinaleSortie;
  window.liensFinaleSortie = function (t, nom) {
    if (!FINALE_LIENS) return ancienne.call(this, t, nom);
    const montres = typeof LIENS_MONTRES !== "undefined" ? LIENS_MONTRES.filter(m => (!m.territoire || m.territoire === t) && (!m.lieu || m.lieu === nom)) : [];
    return reserveLiensLieu(t, nom).map(l => ({ l, m: montres.find(m => m.a === l.a && m.b === l.b) || { a: l.a, b: l.b, ligne: l.phrase } }));
  };
}
// Les liens d'une partie : manqués la dernière fois, jamais trouvés, puis déjà trouvés ; la nourriture plafonnée tant que possible
function flTrouve(S, l) { return lienTrouve(l) || (S && S.trouves && S.trouves.includes(l.cle)); }
function choisirLiensFinale(t, nom) {
  const tous = liensFinaleSortie(t, nom), n = Math.min(LIENS_PAR_FINALE, tous.length);
  const rates = (suivi && suivi.finalesRatees && suivi.finalesRatees[t + "|" + nom]) || [];
  const neufs = tous.filter(z => !lienTrouve(z.l)), vieux = melanger(tous.filter(z => lienTrouve(z.l)));
  const aDecouvrir = [...melanger(neufs.filter(z => rates.includes(z.l.cle))), ...melanger(neufs.filter(z => !rates.includes(z.l.cle)))];
  const nourr = z => z.l.role === "Garde-manger", max = typeof FINALE_NOURRITURE_MAX !== "undefined" ? FINALE_NOURRITURE_MAX : 3;
  const pris = [];
  const prendre = (liste, plafond) => { for (const z of liste) { if (pris.length >= n) return; if (pris.includes(z)) continue; if (plafond && nourr(z) && pris.filter(nourr).length >= max) continue; pris.push(z); } };
  prendre(aDecouvrir, true); prendre(aDecouvrir, false);   // découvrir passe avant le plafond
  prendre(vieux, true); prendre(vieux, false);
  return pris;
}
// Jamais deux liens de la même sorte à la suite (la plus nombreuse d'abord), comme ordonnerLiensFinale (51)
function flOrdonner(l) {
  l = l.slice(); const res = [];
  while (l.length) {
    const avant = res.length ? res[res.length - 1].l.role : null, compte = {};
    l.forEach(z => compte[z.l.role] = (compte[z.l.role] || 0) + 1);
    const possibles = l.filter(z => z.l.role !== avant);
    const pick = melanger((possibles.length ? possibles : l).slice()).sort((a, b) => compte[b.l.role] - compte[a.l.role])[0];
    res.push(pick); l.splice(l.indexOf(pick), 1);
  }
  return res;
}

// ---- La partie ----
{
  const ancienne = window.lancerFinaleSortie;
  window.lancerFinaleSortie = function (t, nom, essai = false) {
    if (!FINALE_LIENS) return ancienne.call(this, t, nom, essai);
    const joues = choisirLiensFinale(t, nom);
    if (!joues.length) return false;
    const aMontrer = flOrdonner(joues.filter(z => !lienTrouve(z.l))), directs = flOrdonner(joues.filter(z => lienTrouve(z.l)));
    const especes = especesLieuSortie(t, nom).filter(e => e && jouableEnJeu(e) && estIdentifiee(e));
    const S = nouvellePartie("finale", { t, nom, titre: nom, essai, liensSeuls: true, joues, aMontrer, directs, attente: [], reco: [], savoirs: [],
      carnet: especes.map(e => e.nom_courant), trouves: [], nouveaux: [], ratesLiens: new Set(), totalFinale: aMontrer.length * 2 + directs.length });
    S.vues = S.carnet.slice();
    S.avantProg = etatLieuProg(t, nom);
    S.faitsFinale = () => S.faites.filter(z => !z.retour).length - (S.choisi === null && S.etape && S.etape.type !== "lien" ? 1 : 0);
    sortie = S;
    montrer("sortie");
    sortieSuivante();
    return true;
  };
}
{
  const ancienne = window.prochaineFinaleSortie;
  window.prochaineFinaleSortie = function (S) {
    if (!S || !S.liensSeuls) return ancienne.call(this, S);
    const due = S.retours.findIndex(r => r.du <= S.n);
    if (due >= 0) return retourFinale(S, S.retours.splice(due, 1)[0]);
    const pret = S.attente.findIndex(a => a.du <= S.n);
    if (pret >= 0) { const a = S.attente.splice(pret, 1)[0]; return { type: "qlien", l: a.l, m: a.m }; }
    // jamais deux liens de la même sorte à l'écran tant qu'il y a le choix : le premier de la liste d'une autre sorte que l'écran d'avant
    const avant = S.etape && S.etape.l ? S.etape.l.role : null, prendre = l => { const i = Math.max(0, l.findIndex(z => z.l.role !== avant)); return l.splice(i, 1)[0]; };
    const direct = () => { const z = prendre(S.directs); return { type: "qlien", l: z.l, m: z.m }; };
    if (S.etape && S.etape.type === "lien" && S.directs.length) return direct();   // un lien déjà trouvé entre deux liens montrés
    if (S.aMontrer.length) {
      const z = prendre(S.aMontrer);
      S.attente.push({ l: z.l, m: z.m, du: S.n + FINALE_LIEN_APRES });
      return { type: "lien", l: z.l, m: z.m };
    }
    if (S.directs.length) return direct();
    if (S.attente.length) { const a = S.attente.shift(); return { type: "qlien", l: a.l, m: a.m }; }   // plus rien à mettre entre les deux : demandé un peu plus tôt
    if (S.retours.length) return retourFinale(S, S.retours.shift());
    return null;
  };
}
{
  const ancienne = window.terminerFinaleSortie;
  window.terminerFinaleSortie = function (S) {
    if (!S || !S.liensSeuls) return ancienne.call(this, S);
    sortie = null;
    const liens = S.joues.map(z => z.l);   // les liens de cette partie (les manqués reviennent en tête la prochaine fois)
    finale = { t: S.t, nom: S.nom, essai: S.essai, liens, pos: liens.length, choisi: null, choix: null, fin: false, gagne: false,
      nouveaux: S.nouveaux, trouvesIci: S.trouves, depuis: "", avantProg: S.avantProg, depuisAccueil: !!S.depuisAccueil };
    lieuAffiche = { t: S.t, nom: S.nom, finale: true };
    montrer("lieu");
    terminerFinale();
  };
}

// ---- La planche en grand ----
function flPlaces(n, largeur) {
  // par rangée : 7 puis 6 sur un écran large, 5 puis 4 sur un téléphone, 4 puis 3 quand la planche a moins de 330 px (360 px d'écran)
  const plein = largeur >= 600 ? 7 : largeur >= 330 ? 5 : 4, rangees = [], haut = 88;
  let k = 0, i = 0;
  while (k < n) { const c = Math.min(n - k, i % 2 ? plein - 1 : plein); rangees.push(c); k += c; i++; }
  const places = [], pas = largeur / plein;
  rangees.forEach((c, r) => { const dec = (largeur - pas * c) / 2; for (let j = 0; j < c; j++) places.push([dec + pas * (j + 0.5), 30 + r * haut]); });
  return { places, hauteur: rangees.length * haut + 4, col: pas - 4 };
}
function flPlancheSvg(t, nom, marques, largeur) {
  const S = { t, nom, attente: [], retours: [], trouves: marques.slice() };
  const max = largeur < 330 ? FL_RONDS.petit : largeur < 600 ? FL_RONDS.moyen : FL_RONDS.grand;
  const { ronds, traits } = ptContenu(S, null, max);
  if (!ronds.length) return { svg: "", liens: 0 };
  const { places, hauteur, col } = flPlaces(ronds.length, largeur), pos = ptRanger(ronds, traits, places);
  const xy = new Map(ronds.map((r, i) => [r.nom, pos[i]])), h = [], ray = 21;
  for (const k of traits) { const [x1, y1] = xy.get(k.a), [x2, y2] = xy.get(k.b); h.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="tis-trait${k.neuf ? " ici" : ""}"/>`); }
  for (const [i, r] of ronds.entries()) {
    const [x, y] = pos[i], e = r.element ? null : especeParNom(r.nom), ph = r.element ? photoElement(r.nom) : e ? imgPetite(e) : "", id = `fl-c${i}`;
    const neuf = traits.some(k => k.neuf && (k.a === r.nom || k.b === r.nom));
    h.push(`<g class="tis-rond${neuf ? " fl-neuf" : ""}" data-nom="${echapper(r.nom)}"${e ? ` data-fiche="${echapper(e.nom_courant)}"` : ""}><title>${echapper(r.nom)}</title>${ph ? `<clipPath id="${id}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ray}"/></clipPath>` : ""}
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ray}" class="tis-fond"/>${ph ? `<image href="${ph}" x="${(x - ray).toFixed(1)}" y="${(y - ray).toFixed(1)}" width="${2 * ray}" height="${2 * ray}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` : ""}
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ray}" class="tis-bord"/>
      ${ptNom(r.nom, col).map((z, k) => `<text x="${x.toFixed(1)}" y="${(y + ray + 12 + k * 11.5).toFixed(1)}" class="tis-nom">${echapper(z)}</text>`).join("")}</g>`);
  }
  return { svg: `<svg viewBox="0 0 ${largeur} ${hauteur}" width="${largeur}" height="${hauteur}" role="img" aria-label="La planche du lieu : ses animaux reliés par les liens trouvés">${h.join("")}</svg>`, liens: traits.length };
}
function flDessinerPlanche(zone) {
  const { t, nom } = finale, c = chapitreParNom(t, nom);
  const reserve = reserveLiensLieu(t, nom), total = reserve.length;
  const trouve = l => finale.essai ? finale.trouvesIci.includes(l.cle) || lienTrouve(l) : lienTrouve(l);
  const nouveaux = reserve.filter(l => finale.nouveaux.includes(l.cle) || (finale.essai && finale.trouvesIci.includes(l.cle) && !lienTrouve(l)));
  const autres = reserve.filter(l => trouve(l) && !nouveaux.includes(l));
  const nb = nouveaux.length + autres.length, reste = total - nb, joue = !finale.essai && !finale.revoir;
  const ouverte = finaleOuverte(t, c) || finale.essai;
  if (joue && finale.suiteChemin === undefined && typeof laSuite === "function") finale.suiteChemin = laSuite();
  const suiteF = joue ? finale.suiteChemin || null : null;
  const lignes = nouveaux.map(k => lignePlanche(k, true)).join("") + autres.map(k => lignePlanche(k, false)).join("");
  const termine = !finale.essai && c && typeof lieuTermine === "function" && lieuTermine(t, c);
  // ce qui reste : un seul bouton, qui dit combien
  const rejouer = !ouverte ? "" : reste > 0
    ? `<button class="couv-go fl-rejouer" id="planche-rejouer" type="button"><span>${reste} lien${reste > 1 ? "s" : ""} à découvrir · Rejouer</span><span aria-hidden="true">▶</span></button>`
    : `<p class="fl-complete"><b>Planche complète</b> · vous avez trouvé tous les liens ${echapper(deLieu(nom))}.</p><button class="duo-autres" id="planche-rejouer" type="button">Rejouer la finale</button>`;
  // « Lieu terminé » à part : la médaille, dans sa case
  const sert = joue && typeof htmlSertProg === "function" ? htmlSertProg(t, nom, finale.avantProg) : "";
  const caseLieu = termine ? `<section class="fl-lieu"><div class="fl-lieu-tete"><span class="fl-medaille" aria-hidden="true">${typeof medailleSvg === "function" ? medailleSvg(3) : ""}</span>
      <span><b>Lieu terminé</b><small>${echapper(nom)} · médaille d'or</small></span></div>${sert}</section>` : sert ? `<section class="fl-lieu">${sert}</section>` : "";
  const kicker = finale.revoir ? "La planche du lieu" : finale.essai ? "La finale du lieu · essai" : "La finale du lieu · terminée";
  zone.innerHTML = `<div class="finale-page"><div class="finale-planche planche-fin planche-liste fl-fin">
    <div class="pl-tete"><small class="finale-kicker">${kicker}</small><h1>${echapper(nom)}</h1>
      ${joue && typeof htmlDansCarnet === "function" ? htmlDansCarnet() : ""}</div>
    <section class="fl-planche"><p class="fl-compte"><b>${nb} / ${total}</b> liens sur la planche${joue && nouveaux.length ? ` · <span class="fl-ici">${nouveaux.length === 1 ? "1 nouveau" : nouveaux.length + " nouveaux"} aujourd'hui</span>` : ""}</p>
      <div class="tis-reseau fl-reseau"></div><p class="fl-plus" hidden></p>
      <i class="pl-jauge" aria-hidden="true"><b style="width:${Math.round(100 * nb / Math.max(1, total))}%"></b></i>
      ${rejouer}</section>
    ${caseLieu}
    ${nb ? `<details class="fl-liste"><summary>Lire les ${nb} lien${nb > 1 ? "s" : ""} trouvé${nb > 1 ? "s" : ""}</summary><ul class="pl-liens">${lignes}</ul></details>` : ""}
    <div class="planche-boutons${suiteF ? " ch-planche" : ""}">${suiteF ? htmlPiedSuite(suiteF, { id: "planche-retour", texte: "Retour au lieu" })
      : `<button class="duo-autres" id="planche-retour" type="button">${finale.depuis === "encyclopedie" ? "Retour au carnet" : "Retour au lieu"}</button>`}</div>
  </div></div>`;
  // la planche dessinée, à la largeur de l'écran
  const res = zone.querySelector(".fl-reseau"), plus = zone.querySelector(".fl-plus");
  const l = Math.max(280, Math.round(res.clientWidth) || 340), d = flPlancheSvg(t, nom, finale.essai ? finale.trouvesIci : finale.nouveaux, l);
  if (d.svg) res.innerHTML = d.svg;
  else { res.remove(); }
  if (!nb) { plus.hidden = false; plus.textContent = "Aucun lien encore : la planche se tisse à chaque lien trouvé."; }
  else if (d.liens < nb) { plus.hidden = false; plus.textContent = `Et ${nb - d.liens} autre${nb - d.liens > 1 ? "s" : ""} dans la liste ci-dessous.`; }
  if (suiteF && typeof brancherPiedSuite === "function") brancherPiedSuite(suiteF);
  const depuis = finale.depuis;
  const fermer = () => {
    const e = finale.essai, dp = finale.depuis, acc = finale.depuisAccueil; finale = null;
    if (acc) { montrer("maison"); window.scrollTo(0, 0); return; }
    if (dp === "encyclopedie") { montrer("encyclopedie"); afficherEncyclopedie(); window.scrollTo(0, 0); return; }
    if (e && !chapitreOuvert(t, chapitreParNom(t, nom))) montrer("accueil"); else ouvrirLieu(t, nom); };
  const rt = document.getElementById("planche-retour"); if (rt) rt.onclick = fermer;
  const rj = document.getElementById("planche-rejouer"); if (rj) rj.onclick = () => lancerFinale(t, nom, finale.essai);
  // un toucher sur une photo de la liste ouvre la page de l'espèce ; sur la planche, il dit son nom
  zone.querySelectorAll(".pl-rond[data-fiche]").forEach(bt => bt.onclick = () => {
    const e = especeParNom(bt.dataset.fiche); if (!e) return;
    if (typeof retourPageSuivant !== "undefined") retourPageSuivant = { texte: "← La planche du lieu", action: () => ouvrirPlanche(t, nom, depuis) };
    finale = null; ouvrirPageEspece(e); window.scrollTo(0, 0);
  });
  zone.querySelectorAll(".fl-reseau [data-nom]").forEach(g => g.addEventListener("click", () => { if (typeof afficherBulle === "function") afficherBulle(g.dataset.nom); }));
}
{
  const ancienne = window.dessinerPlancheFinale;
  window.dessinerPlancheFinale = function (zone) { return FINALE_LIENS ? flDessinerPlanche(zone) : ancienne.call(this, zone); };
}
// La fête de la première finale : la planche, pas la partie (« 7 sur 12 liens » disait la partie seule)
{
  const ancienne = window.terminerFinale;
  window.terminerFinale = function (...a) {
    if (FINALE_LIENS && finale && typeof feter === "function") {
      const f = finale, reserve = reserveLiensLieu(f.t, f.nom), vrai = feter;
      feter = function (o, ...b) {
        if (o && o.etiquette === "La finale du lieu") {
          const nb = reserve.filter(l => lienTrouve(l) || f.trouvesIci.includes(l.cle)).length, reste = reserve.length - nb;
          o = Object.assign({}, o, { titre: typeof SUIVI_SIMPLE !== "undefined" && SUIVI_SIMPLE ? "Finale terminée" : o.titre, detail: `La planche ${deLieu(f.nom)} : ${nb} / ${reserve.length} liens.${reste ? ` Rejouez la finale pour découvrir ${reste > 1 ? `les ${reste} autres` : "le dernier"}.` : " Elle est complète."}` });
        }
        return vrai.call(this, o, ...b);
      };
      try { return ancienne.apply(this, a); } finally { feter = vrai; }
    }
    return ancienne.apply(this, a);
  };
}
// La commande de test (console) : une finale jouée juste jusqu'au bout ; rend { ecrans, liens, montres, directs, autres }
function jouerFinaleLiens() {
  const r = { ecrans: 0, liens: 0, montres: 0, directs: 0, autres: 0 }; let g = 0;
  while (sortie && sortie.genre === "finale" && g++ < 200) {
    const s = sortie.etape; r.ecrans++;
    if (s.type === "lien") { r.montres++; sortieSuivante(); continue; }
    if (s.type === "qlien") { r.liens++; repondreSortie(s.choix.findIndex(c => c.bon)); sortieSuivante(); continue; }
    r.autres++; if (typeof faitJuste === "function") faitJuste(); else sortieSuivante();
  }
  return r;
}
