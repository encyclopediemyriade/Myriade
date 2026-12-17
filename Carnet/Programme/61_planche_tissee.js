// ==================================================================
// Étape R449 (17/12/2026, retours du 16/12 au soir, bloc I, choix d'Aubin « 9A = 9-2 », note 18e) : en haut de la finale, la planche
//   du lieu se tisse.
//   • Les animaux des liens déjà trouvés, en petites photos rondes, reliés d'un trait ocre ; le lien de la question en cours est en
//     pointillés, avec un « ? » à la place de la réponse ; trouvé, il brille en or. « La planche du lieu se tisse : 15 / 35 liens ».
//   • Dix ronds au plus (un lieu a jusqu'à 41 animaux) : ceux de la question en cours, puis ceux des derniers liens trouvés.
//   • Elle ne donne jamais une réponse : l'animal (ou le coin) demandé n'y est pas, ni les liens montrés qui attendent leur question.
//   • Sa hauteur suit la place que laisse la question (tout tient sans défiler) ; trop peu de place : la ligne du compte seule.
//     Réseau bas : quatre ronds au plus, sur une rangée. Un toucher sur un rond dit son nom en entier.
//   PLANCHE_TISSEE = false : la finale d'avant (R430).
// ==================================================================
const PLANCHE_TISSEE = true;
const PT_RONDS_MAX = 10, PT_HAUT_MIN = 104, PT_HAUT_MAX = 290, PT_HAUT_NOMS = 148;

function ptCompte(S) {
  const l = reserveLiensLieu(S.t, S.nom);
  return { n: l.filter(k => lienTrouve(k) || S.trouves.includes(k.cle)).length, total: l.length };
}
// Le lien de l'écran : { a, b, cache (le rond qui porte « ? »), etat : "montre" | "question" | "trouve" | "rate" } ; null ailleurs
function ptLienEnCours(S, s) {
  if (!s || (s.type !== "lien" && s.type !== "qlien")) return null;
  const k = s.l;
  if (s.type === "lien") return { k, a: k.a, b: k.b, cache: "", etat: "montre" };
  const f = formeLien(k, s.m), cache = f ? (f.montre === k.a ? k.b : k.a) : "";
  return { k, a: k.a, b: k.b, cache, etat: S.choisi === null ? "question" : s.choix[S.choisi].bon ? "trouve" : "rate" };
}
// Les ronds et les traits de l'écran, au plus « max » ronds
function ptContenu(S, s, max) {
  const cours = ptLienEnCours(S, s), noms = new Map(), traits = [];
  const poser = (n, element) => { if (!noms.has(n)) noms.set(n, { nom: n, element }); };
  if (cours) { poser(cours.a, false); poser(cours.b, cours.k.nature_b === "element"); }
  const attend = new Set([...S.attente, ...S.retours].map(z => z.l && z.l.cle).filter(Boolean));
  const tous = reserveLiensLieu(S.t, S.nom).filter(k => (lienTrouve(k) || S.trouves.includes(k.cle)) && !attend.has(k.cle) && (!cours || (k.cle !== cours.k.cle && k.a !== cours.cache && k.b !== cours.cache)));
  const rang = k => S.trouves.indexOf(k.cle);   // les liens de cette partie d'abord, le dernier en tête
  let reste = tous.slice().sort((x, y) => rang(y) - rang(x));
  while (reste.length) {
    // un lien qui touche déjà un rond posé passe avant (la planche reste d'un seul tenant quand c'est possible)
    const coute = k => (noms.has(k.a) ? 0 : 1) + (noms.has(k.b) ? 0 : 1);
    reste = reste.filter(k => noms.size + coute(k) <= max);
    if (!reste.length) break;
    const neuf = reste.find(k => rang(k) >= 0), k = neuf || reste.find(z => coute(z) === 0) || reste.find(z => coute(z) === 1) || reste[0];
    poser(k.a, false); poser(k.b, k.nature_b === "element");
    traits.push({ a: k.a, b: k.b, neuf: rang(k) >= 0 });
    reste = reste.filter(z => z !== k);
  }
  return { cours, ronds: [...noms.values()], traits };
}
// Les places : des rangées décalées, pour que les noms ne se touchent jamais
function ptPlaces(n, l, h, avecNoms) {
  const rangees = n <= 4 ? 1 : n <= 8 || h < 226 ? 2 : 3;
  const parRangee = rangees === 1 ? [4] : rangees === 2 ? (n <= 7 ? [3, 4] : [5, 5]) : [3, 4, 3];
  const r = [], max = Math.max(...parRangee), marge = l / (max * 2), haut = avecNoms ? h - 26 : h;
  parRangee.forEach((c, i) => {
    const y = rangees === 1 ? haut / 2 : 26 + i * (haut - 52) / (rangees - 1);
    for (let j = 0; j < c; j++) {
      const pas = (l - 2 * marge) / Math.max(1, (c === max ? c - 1 : c));
      r.push([c === max ? marge + j * pas : marge + (j + 0.5) * pas, rangees === 1 && n > 2 ? y + (j % 2 ? 7 : -7) : y]);
    }
  });
  return n <= 4 && rangees === 1 ? (n === 2 ? [[l * 0.3, haut / 2], [l * 0.7, haut / 2]] : n === 3 ? [[l * 0.2, haut / 2 - 5], [l * 0.5, haut / 2 + 5], [l * 0.8, haut / 2 - 5]] : r) : r;
}
// Qui se met où : les ronds reliés côte à côte, le moins possible de traits qui passent sur un autre rond ; toujours le même dessin
function ptRanger(ronds, liens, places) {
  const n = places.length, ou = ronds.map((_, i) => i), idx = new Map(ronds.map((r, i) => [r.nom, i]));
  const L = liens.map(k => [idx.get(k.a), idx.get(k.b)]);
  const cout = () => {
    let c = 0;
    for (const [a, b] of L) {
      const [x1, y1] = places[ou[a]], [x2, y2] = places[ou[b]], d = Math.hypot(x2 - x1, y2 - y1) || 1;
      c += d;
      for (let i = 0; i < ronds.length; i++) {
        if (i === a || i === b) continue;
        const [x, y] = places[ou[i]], u = ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / (d * d);
        if (u > 0 && u < 1 && Math.hypot(x - x1 - u * (x2 - x1), y - y1 - u * (y2 - y1)) < 24) c += 260;
      }
    }
    return c;
  };
  let c = cout();
  for (let tour = 0; tour < 12; tour++) {
    let mieux = false;
    for (let i = 0; i < ronds.length; i++) for (let p = 0; p < n; p++) {
      if (ou[i] === p) continue;
      const j = ou.indexOf(p), avant = ou[i];
      ou[i] = p; if (j >= 0) ou[j] = avant;
      const c2 = cout();
      if (c2 < c - 0.5) { c = c2; mieux = true; } else { ou[i] = avant; if (j >= 0) ou[j] = p; }
    }
    if (!mieux) break;
  }
  return ou.map(p => places[p]);
}
// Un nom en deux lignes au plus, assez court pour sa colonne
function ptNom(nom, largeur) {
  const max = Math.max(8, Math.floor(largeur / 6.1)), mots = nom.replace(/^(Les|Le|La) |^L['’]/, m => (nom.length > max ? "" : m)).split(" "), l = [""];
  for (const m of mots) { const z = l[l.length - 1]; if (!z) l[l.length - 1] = m; else if ((z + " " + m).length <= max) l[l.length - 1] = z + " " + m; else l.push(m); }
  const c = t => t.length > max ? t.slice(0, max - 1) + "…" : t;
  if (l.length > 2) { l[1] = l[1] + "…"; l.length = 2; }
  const r = l.map(c); r[0] = majuscule(r[0]);
  return r;
}
function ptReseau(S, s, largeur, hauteur) {
  const noms = hauteur >= PT_HAUT_NOMS, petit = largeur < 340, max = hauteur < PT_HAUT_NOMS ? 4 : hauteur < 226 ? (petit ? 7 : 8) : PT_RONDS_MAX;
  const { cours, ronds, traits } = ptContenu(S, s, max);
  if (!ronds.length) return "";
  const places = ptPlaces(ronds.length, largeur, hauteur, noms || ronds.length <= 4), pos = ptRanger(ronds, cours ? [cours, ...traits] : traits, places);
  const xy = new Map(ronds.map((r, i) => [r.nom, pos[i]])), col = largeur / (places.length > 8 && places.length !== 10 ? 4 : places.length === 10 && hauteur < 226 ? 5 : 4) - 4;
  const trait = (a, b, cls) => { const [x1, y1] = xy.get(a), [x2, y2] = xy.get(b); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${cls}"/>`; };
  const h = [];
  for (const k of traits) h.push(trait(k.a, k.b, "tis-trait" + (k.neuf ? " ici" : "")));
  if (cours) h.push(trait(cours.a, cours.b, "tis-trait cours " + cours.etat));
  const base = ronds.length <= 4 ? 25 : hauteur < PT_HAUT_NOMS ? 16 : 18;
  for (const [i, r] of ronds.entries()) {
    const [x, y] = pos[i], dans = cours && (r.nom === cours.a || r.nom === cours.b), cache = cours && cours.etat === "question" && r.nom === cours.cache, ray = dans ? Math.max(base, 22) : base;
    const ph = cache ? "" : r.element ? photoElement(r.nom) : (() => { const e = especeParNom(r.nom); return e ? imgPetite(e) : ""; })();
    const id = `tis-c${i}`, cls = "tis-rond" + (dans ? " dans " + cours.etat : "") + (cache ? " demande" : "");
    const l = cache || !(noms || dans || ronds.length <= 4) ? [] : ptNom(r.nom, col);
    h.push(`<g class="${cls}"${cache ? "" : ` data-nom="${echapper(r.nom)}"`}><title>${cache ? "?" : echapper(r.nom)}</title>${ph ? `<clipPath id="${id}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ray}"/></clipPath>` : ""}
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ray}" class="tis-fond"/>${ph ? `<image href="${ph}" x="${(x - ray).toFixed(1)}" y="${(y - ray).toFixed(1)}" width="${2 * ray}" height="${2 * ray}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` : ""}
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ray}" class="tis-bord"/>${cache ? `<text x="${x.toFixed(1)}" y="${(y + 8).toFixed(1)}" class="tis-q">?</text>` : ""}
      ${l.map((z, k) => `<text x="${x.toFixed(1)}" y="${(y + ray + 12 + k * 11.5).toFixed(1)}" class="tis-nom">${echapper(z)}</text>`).join("")}</g>`);
  }
  return `<svg viewBox="0 0 ${largeur} ${hauteur}" width="${largeur}" height="${hauteur}" role="img" aria-label="La planche du lieu : les liens trouvés entre ses animaux">${h.join("")}</svg>`;
}
// La petite photo d'un animal (la même que dans les listes du jeu)
function imgPetite(e) { const m = /src="([^"]+)"/.exec(imgMini(photoEsp(e), "")); return m ? m[1] : photoEsp(e); }

// ---- Poser la planche dans l'écran de la finale ----
function poserPlancheTissee(zone) {
  const S = sortie, ici = !!(S && S.genre === "finale" && !S.fin && PLANCHE_TISSEE);
  zone.classList.toggle("tisse", ici);
  document.body.classList.toggle("finale-tisse", ici);
  if (!ici) return;
  const so = zone.querySelector(".so"), main = zone.querySelector(".so-main"), s = S.etape;
  if (!so || !main || zone.querySelector(".tis-tisse")) return;
  const c = chapitreParNom(S.t, S.nom), n = ptCompte(S), sansPlace = s.type === "question" || !!zone.querySelector("[data-ajuste]"), lien = s.type === "lien" || s.type === "qlien";
  const tete = zone.querySelector(".so-titres"); if (tete) tete.innerHTML = `<b>La finale · médaille d'or</b><small>${echapper(S.nom)} · ${echapper(S.t)}${S.essai ? " · essai" : ""}</small>`;
  main.insertAdjacentHTML("beforebegin", `<section class="tis-tisse${lien ? " lien" : ""}"><h2>Tout est lié ${c ? echapper(dansLieu(c)) : ""}</h2>
    <p class="tis-compte">La planche du lieu se tisse : <b>${n.n} / ${n.total} liens</b></p><div class="tis-reseau"></div></section>`);
  const sec = zone.querySelector(".tis-tisse"), res = sec.querySelector(".tis-reseau"), titre = sec.querySelector("h2");
  so.classList.toggle("sans-ronds", lien);   // les deux grands ronds de la question sont maintenant dans la planche
  // la place qui reste sous l'écran (l'en-tête du jeu est compté)
  const place = () => { so.style.minHeight = "0"; const b = so.getBoundingClientRect(), r = window.innerHeight - (b.top + window.scrollY) - b.height; so.style.minHeight = ""; return Math.floor(r); };
  let reste = place() - 10;
  if (lien && reste < 190) { titre.hidden = true; reste = place() - 10; }
  if (!lien && (sansPlace || reste < PT_HAUT_MIN)) { titre.hidden = true; if (place() < 0) sec.remove(); return; }   // une photo à reconnaître prend tout l'écran
  const l = Math.round(res.clientWidth) || 340, k = ptContenu(S, s, PT_RONDS_MAX).ronds.length;
  if (!k) return;
  const utile = k <= 2 ? 130 : k <= 4 ? 150 : k <= 8 ? 214 : PT_HAUT_MAX;
  // même hauteur avant et après la réponse, tant qu'elle tient : rien ne saute
  let h = Math.max(PT_HAUT_MIN, Math.min(utile, reste));
  if (S.choisi !== null && s.hPlanche) h = Math.max(PT_HAUT_MIN, Math.min(s.hPlanche, reste)); else s.hPlanche = h;
  res.innerHTML = ptReseau(S, s, l, h);
  res.querySelectorAll("[data-nom]").forEach(g => g.addEventListener("click", () => { if (typeof afficherBulle === "function") afficherBulle(g.dataset.nom); }));
}
{
  const ancienne = window.dessinerSortie;
  window.dessinerSortie = function (...a) {
    const r = ancienne.apply(this, a), zone = document.getElementById("vue-sortie");
    if (zone) { try { poserPlancheTissee(zone); } catch (err) { console.warn("la planche de la finale :", err); } }
    return r;
  };
  const anciennVue = window.montrer;   // en quittant la finale, les couleurs habituelles reviennent
  window.montrer = function (vue, ...a) { if (vue !== "sortie") document.body.classList.remove("finale-tisse"); return anciennVue.call(this, vue, ...a); };
}
