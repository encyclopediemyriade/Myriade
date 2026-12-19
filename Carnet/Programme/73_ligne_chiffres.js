// ==================================================================
// Étape R490 (19/12/2026, retours du 18/12 au soir, Notion 70.14, note 12 d'Aubin, choix 7A du 19/12 à 11 h 03) :
//   LA LIGNE « TAILLE · POIDS · VIT N ANS » sous le nom, sur la page de l'espèce.
//   • Une ligne discrète, par exemple « 12 à 14 cm · 20 g · vit 2 à 3 ans » ; une case vide (ou NA) est simplement absente ;
//     sans aucun chiffre, pas de ligne.
//   • La taille et le poids sont ceux que la sortie montre déjà (tailleRencontre, poidsRencontre : 09_rencontre.js).
//   • La durée de vie est la durée HABITUELLE dans la nature (colonnes duree_vie_habituelle_min_annees / _max_annees, lots
//     V1 à V7, R489), jamais le record (longevite_max_annees) : « Dans les records, il y a souvent des cas très particuliers. »
//     Moins d'un an : en mois, en semaines ou en jours. Une seule borne haute : « vit rarement plus de N ans ».
//     Quand les sources donnent aussi la vie de l'adulte (insectes surtout) : « vit 3 à 4 ans, dont 4 à 7 semaines adulte ».
//   • La comparaison (« De la taille d'un merle ») seulement si le jeu en a déjà une (tailleComparee, 27_defi_exp.js) : en
//     petit, juste dessous. Aucune comparaison inventée pour le poids ni pour la durée de vie.
//   • Ordinateur : sous le nom scientifique ; téléphone : sur la photo de couverture, sous le nom (06 : couvertureFiche).
//   Interrupteur : LIGNE_CHIFFRES (false = la page d'avant).
// ==================================================================
let LIGNE_CHIFFRES = true;

function nombreLigneChiffres(v) { return typeof nombre === "function" ? nombre(v) : String(v).replace(".", ","); }
function valeurDuree(v) { const n = Number(v); return v !== null && v !== undefined && v !== "" && String(v) !== "NA" && n > 0 ? n : null; }
// « 2 à 3 ans », « environ 1 an », « 6 à 9 mois », « 2 à 3 semaines » (a peut manquer : on ne dit alors que b)
function texteDuree(a, b) {
  const haut = b || a;
  let k, un, plusieurs, arrondi;
  if (haut >= 2) { k = 1; un = "an"; plusieurs = "ans"; arrondi = v => Math.round(v * 2) / 2; }
  else if (haut >= 1 && (!a || Number.isInteger(a)) && Number.isInteger(haut)) { k = 1; un = "an"; plusieurs = "ans"; arrondi = Math.round; }
  else if (haut >= 0.12) { k = 12; un = plusieurs = "mois"; arrondi = Math.round; }
  else if (haut >= 14 / 365) { k = 365 / 7; un = "semaine"; plusieurs = "semaines"; arrondi = Math.round; }
  else { k = 365; un = "jour"; plusieurs = "jours"; arrondi = Math.round; }
  const x = a ? Math.max(1, arrondi(a * k)) : null, y = Math.max(1, arrondi(haut * k));
  const mot = n => n >= 2 ? plusieurs : un;
  if (x === null) return { seul: true, texte: `${nombreLigneChiffres(y)} ${mot(y)}` };
  if (x >= y) return { texte: `${nombreLigneChiffres(y)} ${mot(y)}`, environ: true };
  return { texte: `${nombreLigneChiffres(x)} à ${nombreLigneChiffres(y)} ${mot(y)}` };
}
function texteVieEspece(e) {
  const a = valeurDuree(e.duree_vie_habituelle_min_annees), b = valeurDuree(e.duree_vie_habituelle_max_annees);
  const c = valeurDuree(e.vie_adulte_min_annees), d = valeurDuree(e.vie_adulte_max_annees);
  const adulte = c || d ? texteDuree(c || d, d || c) : null;
  if (a || b) {
    const t = texteDuree(a, b);
    const vie = t.seul ? `vit rarement plus de ${t.texte}` : `vit ${t.environ ? "environ " : ""}${t.texte}`;
    return adulte && !adulte.seul ? `${vie}, dont ${adulte.environ ? "environ " : ""}${adulte.texte} adulte` : vie;
  }
  if (adulte && !adulte.seul) return `adulte : vit ${adulte.environ ? "environ " : ""}${adulte.texte}`;
  return "";
}
// Le poids arrondi pour une ligne courte : « 18 à 22 g », « 330 g à 1,5 kg », « 1,8 à 14 kg », « jusqu'à 11 g »
function unPoids(kg) {
  if (kg < 1) { const g = kg * 1000; return { v: g < 10 ? Math.round(g * 10) / 10 : g < 100 ? Math.round(g) : Math.round(g / 10) * 10, u: "g" }; }
  return { v: kg < 10 ? Math.round(kg * 10) / 10 : Math.round(kg), u: "kg" };
}
function texteDuPoids(e) {
  const q = typeof QUESTIONS !== "undefined" ? QUESTIONS.find(x => x.champ === "poids_max_kg") : null;
  if (!q) return "";
  const v = q.valeur(e);
  if (typeof v !== "number") return "";
  const f = q.fourchette ? q.fourchette(e) : null;
  if (!f || !(f[0] < f[1])) { const b = unPoids(v); return `jusqu'à ${nombreLigneChiffres(b.v)} ${b.u}`; }
  const a = unPoids(f[0]), b = unPoids(f[1]);
  if (a.u === b.u && a.v >= b.v) return `${nombreLigneChiffres(b.v)} ${b.u}`;
  return a.u === b.u ? `${nombreLigneChiffres(a.v)} à ${nombreLigneChiffres(b.v)} ${b.u}` : `${nombreLigneChiffres(a.v)} ${a.u} à ${nombreLigneChiffres(b.v)} ${b.u}`;
}
// Les morceaux de la ligne (servent aussi au test)
function morceauxLigneChiffres(e) {
  const t = typeof tailleRencontre === "function" ? tailleRencontre(e) : null, p = typeof poidsRencontre === "function" ? poidsRencontre(e) : null;
  const taille = t ? (t.chiffres.includes("–") ? `${t.chiffres.replace("–", " à ")} cm` : `jusqu'à ${t.chiffres} cm`) : "";
  const poids = p ? texteDuPoids(e) || p.texte : "";
  const vie = texteVieEspece(e);
  const comparaison = t && typeof tailleComparee === "function" ? tailleComparee(e) : "";
  return { taille, poids, vie, comparaison, mesure: t ? t.texte : "" };
}
function ligneChiffresEspece(e, couverture) {
  if (!LIGNE_CHIFFRES || !e) return "";
  const m = morceauxLigneChiffres(e), l = [m.taille, m.poids, m.vie].filter(Boolean);
  if (!l.length) return "";
  const titre = m.mesure ? ` title="Taille : ${echapper(m.mesure)}"` : "";
  return `<div class="${couverture ? "pe-couv-chiffres" : "pe-chiffres"}"${titre}><span>${l.map(echapper).join(" · ")}</span>`
    + (m.comparaison ? `<small>${echapper(m.comparaison)}</small>` : "") + `</div>`;
}
