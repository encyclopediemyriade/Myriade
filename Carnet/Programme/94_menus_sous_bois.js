// ==================================================================
// 94. LES QUATRE MENUS DANS LE NOUVEAU DESIGN (étape R808, nuit du 1er au 2/01/2027 ; fiche prompt_menus_et_lieu_code.md, § 3 ; modèle
//   Claude\Reference\maquettes\menus\modele_menus.html)
//   Accueil : la photo du lieu, « Continuer », puis des lignes. Territoires : la carte sans la mer. Carnet : les familles telles quelles, puis les jeux.
//   Profil : le portrait, les dernières rencontres, puis des lignes ; « Vos chiffres » et « Vos préférences » s'ouvrent en touchant leur ligne.
//   Les écrans restent dessinés par leurs fichiers (40, 25, 12, 74, 82) : ce fichier ne fait que ranger ce qu'ils ont posé. Chaque bouton garde donc son action.
//   Rien dans la sauvegarde. Éteint (MENUS_SOUS_BOIS = false) : les menus de 1.130.0. Les menus suivent la page du lieu : si elle est éteinte, eux aussi.
// ==================================================================
let MENUS_SOUS_BOIS = true;
function reglerMenusSousBois(oui) { MENUS_SOUS_BOIS = !!oui; sbClasse(); }
const sbMenusOui = () => MENUS_SOUS_BOIS && sbLieuOui();
const SB_MENUS = ["maison", "atlas", "accueil", "carnet", "progression", "encyclopedie", "espece", "apropos", "regles", "enigme", "bienvenue"];
sbPages.push(() => sbMenusOui() && SB_MENUS.some(v => sbVisible("vue-" + v)));

const sbTexte = (z, sel) => { const n = z && z.querySelector(sel); return n ? n.textContent.replace(/\s+/g, " ").trim() : ""; };
const sbAnimaux = n => `${nombre(n)} ${n > 1 ? "animaux rencontrés" : "animal rencontré"}`;
// Une ligne qui s'ouvre : le détail d'aujourd'hui dessous, tel quel
const sbOuverts = new Set();   // restée ouverte quand la page se redessine
function sbDeplier(cle, img, titre, sous, corps) {
  const d = document.createElement("details"); d.className = "sb-plie"; d.dataset.sb = cle; d.open = sbOuverts.has(cle);
  d.innerHTML = `<summary class="sb-ligne">${img}<span><b>${titre}</b>${sous ? `<small>${sous}</small>` : ""}</span><i class="sb-chevron" aria-hidden="true"></i></summary>`;
  d.append(...corps); d.addEventListener("toggle", () => { if (d.open) sbOuverts.add(cle); else sbOuverts.delete(cle); });
  return d;
}

function sbAccueil() {
  const z = document.getElementById("vue-maison"), s = typeof suiteAccueil !== "undefined" && suiteAccueil, su = z && z.querySelector("#ch-suite"); if (!su) return;
  // le lieu en cours : combien d'animaux déjà rencontrés
  const c = s && s.lieu && chapitreParNom(s.t || s.territoire || (s.lieu && s.lieu.t) || territoireActif(), typeof s.lieu === "string" ? s.lieu : s.lieu.nom), t = s && (s.t || s.territoire || territoireActif());
  const sous = su.querySelector(".ch-sous");
  if (c && rctActif(t, c.nom)) {
    const k = rctFaites(t, c.nom).length, n = rctSorties(t, c.nom).length, p = sbPhrase(k, n, flTermine(t, c.nom), false);
    if (sous) { if (!sous.textContent.trim() || s.genre === "sortie") sous.textContent = p; } else su.querySelector(".ch-titre").insertAdjacentHTML("afterend", `<span class="ch-sous">${echapper(p)}</span>`);
  }
  // « En ce moment » : une ligne, la suite en la touchant
  const m = z.querySelector("#mai-moment"), un = m && m.querySelector(".cal-moment, .mm-esp");
  if (un && !m.querySelector(".sb-plie")) { const im = un.querySelector("img"), cal = un.classList.contains("cal-moment"), nom = sbTexte(un, "b"), det = sbTexte(un, "small");
    m.append(sbDeplier("moment", im ? im.outerHTML.replace(' loading="lazy"', "") : "", "En ce moment", echapper(cal ? nom : `${nom} : ${det.charAt(0).toLowerCase()}${det.slice(1)}`), [...m.children])); }
  const ou = z.querySelector(".mj-ou"); if (ou) ou.textContent = "À chercher";
}
function sbAtlas(z) {
  if (!z) return;
  z.querySelectorAll(".at-postale").forEach(p => {
    const ici = p.querySelector(".at-ici-etiq"), l = [...p.querySelectorAll(".at-postale-bas > small > span")], der = l[l.length - 1];
    if (ici && der && !/^Vous/.test(der.textContent)) der.textContent = `Vous êtes ici. ${der.textContent}`;
  });
  const solde = typeof soldeEmpreintes === "function" ? soldeEmpreintes() : 0;
  z.querySelectorAll(".at-case[data-t]").forEach(b => { if (b.querySelector(".et-prix")) b.classList.toggle("sb-payable", prixTerritoire(b.dataset.t) <= solde); });
}
function sbCarnet() {
  const z = document.getElementById("vue-carnet"), ja = z && z.querySelector("#ja-bloc"), fam = z && z.querySelector("#cn5-familles"); if (ja && fam) fam.after(ja);
  const i = z && z.querySelector("#cn-cherche"); if (i) i.placeholder = "Chercher un animal";
}
function sbProfil() {
  const z = document.querySelector("#vue-progression .pgv"); if (!z || !z.querySelector(".pgv-tete") || z.querySelector(".sb-lignes")) return;
  const blocs = [...z.querySelectorAll(".pgv-bloc")], bloc = re => blocs.find(b => re.test(sbTexte(b, "h2"))), q = s => z.querySelector(s), lignes = document.createElement("div"); lignes.className = "sb-lignes";
  const rang = q(".pgv-rang"); if (rang) rang.textContent = sbAnimaux(especesDuCarnet().length);
  const der = bloc(/rencontres$/), ch = bloc(/chiffres/), pr = bloc(/préférences/), vit = q(".pgv-vitrine");
  if (der) q(".pgv-tete").after(der);
  if (vit) {   // « Vos badges » : une ligne, avec le plus proche ; elle ouvre la page des badges
    const lien = vit.querySelector("[data-onglet-profil]"), n = sbTexte(vit, ".pgv-lien").replace(/\s*→$/, ""), b = document.createElement("button"), pres = vit.querySelector(".pgv-presque-t"), reste = pres ? (pres.lastChild.textContent.match(/encore.*/) || [""])[0].trim() : "";
    b.type = "button"; b.className = "sb-ligne"; b.id = "sb-badges"; b.innerHTML = `<span><b>Vos badges</b><small>${pres ? `Presque à vous : ${echapper(sbTexte(pres, "b").replace(/\s*[●○]+\s*$/, ""))}${reste ? `, ${echapper(reste)}` : ""}` : echapper(n)}</small></span>`;
    b.onclick = () => { if (lien) lien.click(); window.scrollTo(0, 0); }; vit.hidden = true; lignes.append(b, vit);
  }
  const corps = b => [...b.children].filter(x => x.tagName !== "H2");
  if (ch) { const l = [...ch.querySelectorAll(".pgv-chiffres-lignes li")].map(x => `${sbTexte(x, "b")} ${x.querySelector(":scope > span:last-child").firstChild.textContent.trim()}`);
    if (l.length) { lignes.append(sbDeplier("chiffres", "", "Vos chiffres", echapper(l.filter(x => !/réponse/.test(x)).concat(l.filter(x => /réponse/.test(x))).slice(0, 2).join(", ")), corps(ch))); ch.remove(); } else { const s = sbTexte(ch, ".pgv-chiffres-attente"); ch.outerHTML = ""; lignes.insertAdjacentHTML("beforeend", `<div class="sb-ligne"><span><b>Vos chiffres</b><small>${echapper(s)}</small></span></div>`); } }
  if (pr) { lignes.append(sbDeplier("preferences", "", "Vos préférences", "", corps(pr))); pr.remove(); }
  z.querySelectorAll(":scope > .lien-regles").forEach(b => lignes.append(b));
  const liens = document.querySelector("#vue-progression .cn-profil-liens"); if (liens) lignes.append(...liens.children);
  z.append(lignes);
}

(function () {
  const apres = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { const r = a.apply(this, x); if (sbMenusOui()) { try { f(...x); } catch (err) { console.warn("menus", nom, err); } } sbClasse(); return r; }; };
  apres("dessinerMaison", sbAccueil); apres("dessinerEnCeMomentMaison", sbAccueil); apres("dessinerTuileJour", sbAccueil);
  apres("dessinerAtlasFrance", sbAtlas); apres("dessinerCarnet", sbCarnet); apres("afficherPageProgression", sbProfil);
  apres("afficherBienvenue", sbClasse);   // la première visite, dès son premier écran
  sbClasse();
})();
