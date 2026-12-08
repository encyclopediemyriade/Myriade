// 00_chemins.js — Le nouveau jeu vit un dossier plus bas que les médias qu'il partage (étape R341, 28/11/2026).
// Une partie du programme du jeu, chargée par jeu.html AVANT tout le reste.
//
// Le jeu actuel est dans Code\ (adresse …/Myriade/) ; le nouveau jeu est dans Code\Carnet\ (adresse …/Myriade/Carnet/).
// Les deux partagent les mêmes photos, cris, silhouettes, pictos, empreintes et polices, rangés dans Code\ :
// vus d'ici, ils sont un dossier au-dessus (« ../Images/… » au lieu de « Images/… »).
//
// Les fichiers de données (especes.js…) et tout le programme écrivent « Images/… », « Sons/… » : on ne change rien à cela
// (les données restent les mêmes pour les deux jeux, et le programme reste lisible). C'est ce petit fichier qui ajoute
// « ../ » au moment où une image ou un son est demandé au navigateur, à tous les endroits possibles :
//   • le HTML écrit par le programme (innerHTML, outerHTML, insertAdjacentHTML) : src="Images/…", href="Images/…", url('Images/…') ;
//   • les adresses posées directement (image.src = …, new Audio(…), setAttribute("src", …)).
// Seules les adresses qui COMMENCENT par l'un des dossiers partagés sont touchées ; tout le reste (liens vers d'autres
// sites, « #… », adresses déjà en « ../ ») passe tel quel. Les adresses lues sur la page (img.src) sont donc en « ../ » :
// les fonctions qui les relisent (agrandir une photo, cadrage) acceptent les deux formes.
// L'outil Outils\test_carnet.py vérifie qu'aucune image ni aucun son ne manque.

const DOSSIERS_PARTAGES = ["Images", "Sons", "Pictos", "Empreintes", "Silhouettes", "Polices"];
const RACINE_PARTAGEE = "../";
const RE_DEBUT_PARTAGE = new RegExp("^(?:" + DOSSIERS_PARTAGES.join("|") + ")/");
const RE_HTML_PARTAGE = new RegExp("((?:src|href|poster)\\s*=\\s*[\"']|url\\(\\s*[\"']?)(?=(?:" + DOSSIERS_PARTAGES.join("|") + ")/)", "g");

function cheminPartage(adresse) {
  return typeof adresse === "string" && RE_DEBUT_PARTAGE.test(adresse) ? RACINE_PARTAGEE + adresse : adresse;
}
function htmlPartage(html) {
  return typeof html === "string" && html.length ? html.replace(RE_HTML_PARTAGE, "$1" + RACINE_PARTAGEE) : html;
}

(function () {
  // Une propriété dont on corrige la valeur avant de la donner au navigateur
  function corrigerPropriete(proto, nom, corriger) {
    if (!proto) return;
    const d = Object.getOwnPropertyDescriptor(proto, nom);
    if (!d || !d.set) return;
    Object.defineProperty(proto, nom, {
      configurable: true, enumerable: d.enumerable, get: d.get,
      set: function (v) { d.set.call(this, corriger(v)); }
    });
  }
  corrigerPropriete(Element.prototype, "innerHTML", htmlPartage);
  corrigerPropriete(Element.prototype, "outerHTML", htmlPartage);
  if (typeof ShadowRoot !== "undefined") corrigerPropriete(ShadowRoot.prototype, "innerHTML", htmlPartage);
  corrigerPropriete(window.HTMLImageElement && HTMLImageElement.prototype, "src", cheminPartage);
  corrigerPropriete(window.HTMLMediaElement && HTMLMediaElement.prototype, "src", cheminPartage);
  corrigerPropriete(window.HTMLSourceElement && HTMLSourceElement.prototype, "src", cheminPartage);

  const ajouterHTML = Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML = function (ou, html) { return ajouterHTML.call(this, ou, htmlPartage(html)); };

  const poserAttribut = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (nom, valeur) {
    const n = String(nom).toLowerCase();
    return poserAttribut.call(this, nom, (n === "src" || n === "href" || n === "poster") ? cheminPartage(valeur) : valeur);
  };

  // new Audio("Sons/…") : le navigateur pose l'adresse lui-même, sans passer par .src
  const AudioDuNavigateur = window.Audio;
  if (AudioDuNavigateur) {
    const AudioPartage = function (src) { return src === undefined ? new AudioDuNavigateur() : new AudioDuNavigateur(cheminPartage(src)); };
    AudioPartage.prototype = AudioDuNavigateur.prototype;
    window.Audio = AudioPartage;
  }
})();
