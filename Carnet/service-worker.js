// service-worker.js du NOUVEAU jeu (Code/Carnet, adresse …/Myriade/Carnet/) — étape R341 (28/11/2026), copié de celui du jeu actuel.
//   • Sa portée est le dossier Carnet/ : il ne sert que les pages du nouveau jeu (le jeu actuel garde le sien, à la racine,
//     qui laisse passer tout ce qui est sous Carnet/ sans y toucher).
//   • Sa réserve du programme s'appelle « carnet-jeu-<version> » (celle du jeu actuel : « myriade-jeu-… ») : chacun n'efface
//     que les siennes. La réserve des médias (« myriade-medias ») est PARTAGÉE : ce sont les mêmes photos et les mêmes cris,
//     aux mêmes adresses (…/Myriade/Images/…) ; ainsi un téléphone qui a les deux jeux ne les garde qu'une fois.
//   • Les données partagées (« ../especes.js?v=… ») sont rangées dans la réserve du nouveau jeu, avec son numéro de version.
//
// (En-tête d'origine :) L'application installable (étape ML7, 08/11/2026).
//
// Ce petit programme tourne en coulisse dans le navigateur, une fois le jeu ouvert depuis Internet
// (il ne sert à rien quand on ouvre jeu.html directement depuis le dossier du PC).
// Il garde une copie du jeu dans le téléphone : Myriade s'ouvre alors même sans réseau,
// et le navigateur accepte de l'installer comme une application (icône sur l'écran d'accueil).
//
// Trois règles :
//   1. Le programme et les données (« ?v=… ») : la copie gardée d'abord, le réseau sinon.
//      Le numéro de version change à chaque livraison, donc une nouvelle version est toujours rechargée.
//   2. La page jeu.html : le réseau d'abord (pour voir tout de suite une nouvelle version), la copie sinon.
//   3. Les photos, cris, silhouettes, pictos, empreintes : la copie gardée d'abord, tout de suite ; le réseau la remet
//      à jour en arrière-plan (au cas où le fichier aurait changé), une fois par version (R264). Sans copie : le réseau,
//      et on la garde au passage.
//      (Étape R193, n° 11.8 : avant, chaque photo attendait le réseau même déjà gardée, d'où les photos de
//       l'encyclopédie qui apparaissaient une par une.)
//
// NE PAS MODIFIER À LA MAIN la ligne VERSION ni la liste ESSENTIEL : python Outils\changer_version.py --carnet <numéro> les écrit.

const VERSION = "1.128.0";
const CACHE_JEU = "carnet-jeu-" + VERSION;    // le programme de CETTE version du nouveau jeu (effacé à la version suivante)
const CACHE_MEDIAS = "myriade-medias";        // photos et sons déjà vus (gardés d'une version à l'autre ; partagés avec le jeu actuel)
const ATTENTE_RESEAU = 1500;                  // en millisecondes : au-delà, on montre la copie gardée (R239b, 36.03 : 4 s avant ; la
                                              // nouvelle version continue d'arriver en arrière-plan et sert au lancement suivant)

// Ce qu'il faut pour jouer sans réseau (écrit par Outils\changer_version.py d'après jeu.html)
// DEBUT_ESSENTIEL
const ESSENTIEL = [
  "jeu.html",
  "Programme/style.css?v=1.128.0",
  "Programme/00_chemins.js?v=1.128.0",
  "version.js?v=1.128.0",
  "../especes.js?v=1.128.0",
  "../verif_photos.js?v=1.128.0",
  "../reperes.js?v=1.128.0",
  "../cadrage.js?v=1.128.0",
  "../territoires.js?v=1.128.0",
  "../credits.js?v=1.128.0",
  "../credits_silhouettes.js?v=1.128.0",
  "../identite.js?v=1.128.0",
  "../lieux_identite.js?v=1.128.0",
  "../lieux_carte.js?v=1.128.0",
  "../expeditions.js?v=1.128.0",
  "../rarete.js?v=1.128.0",
  "../liens_especes.js?v=1.128.0",
  "../liens_elements.js?v=1.128.0",
  "../questions_site.js?v=1.128.0",
  "../comparees_verifiees.js?v=1.128.0",
  "../familles.js?v=1.128.0",
  "../faits_questions.js?v=1.128.0",
  "../moments.js?v=1.128.0",
  "../calendrier_nature.js?v=1.128.0",
  "../empreintes_tailles.js?v=1.128.0",
  "../photos_moyennes.js?v=1.128.0",
  "../chapitres.js?v=1.128.0",
  "../qui_suis_je.js?v=1.128.0",
  "../enigmes.js?v=1.128.0",
  "../rencontres.js?v=1.128.0",
  "../questions_suspens.js?v=1.128.0",
  "../indices_cles.js?v=1.128.0",
  "../enquetes.js?v=1.128.0",
  "../voix.js?v=1.128.0",
  "../relief_carte.js?v=1.128.0",
  "programme.js?v=1.128.0",
  "Programme/00_ouverture.js?v=1.128.0",
  "manifest.webmanifest",
  "../Images/myriade_icone.svg",
  "../Images/myriade_logo.svg",
  "../Images/icones/myriade_192.png",
  "../Images/icones/myriade_512.png",
  "../Images/icones/myriade_masque_512.png",
  "../Images/icones/myriade_apple_180.png",
  "../Images/myriade_icone_sombre.svg",
  "../Images/myriade_logo_sombre.svg",
  "../Images/myriade_pastille.svg",
  "../Sons/jeu/bois_accord.mp3",
  "../Sons/jeu/bois_bonne_1.mp3",
  "../Sons/jeu/bois_bonne_2.mp3",
  "../Sons/jeu/bois_bonne_3.mp3",
  "../Sons/jeu/bois_bonne_4.mp3",
  "../Sons/jeu/bois_bonne_5.mp3",
  "../Sons/jeu/bois_collage.mp3",
  "../Sons/jeu/bois_crayon.mp3",
  "../Sons/jeu/bois_mauvaise.mp3",
  "../Sons/jeu/bois_page.mp3",
  "../Sons/jeu/bois_resolue.mp3",
  "../Polices/figtree_latin-ext.woff2",
  "../Polices/figtree_latin.woff2",
  "../Polices/literata_latin-ext.woff2",
  "../Polices/literata_latin.woff2",
];
// FIN_ESSENTIEL

// R603 (28/12/2026) : les rencontres d'un territoire (../Rencontres/….js) ne sont gardées que si on l'a ouvert (copieDabord). À une nouvelle version, on
//   reprend ceux que le téléphone avait déjà : un lieu ouvert hier marche encore hors connexion. Si le réseau manque : tant pis, on redemandera.
async function reprendreTerritoires() {
  const deja = new Set();
  for (const nom of await caches.keys()) if (nom.startsWith("carnet-jeu-") && nom !== CACHE_JEU)
    for (const r of await (await caches.open(nom)).keys()) { const u = new URL(r.url); if (/\/Rencontres\/[^/]+\.js$/.test(u.pathname)) deja.add(u.pathname); }
  const cache = await caches.open(CACHE_JEU);
  await Promise.all([...deja].map(p => cache.add(`${p}?v=${VERSION}`).catch(() => {})));
}

// Installation : on range l'essentiel. Une version neuve prend la place de l'ancienne sans attendre.
self.addEventListener("install", evenement => {
  evenement.waitUntil(
    caches.open(CACHE_JEU)
      .then(cache => cache.addAll(ESSENTIEL))
      .then(() => reprendreTerritoires().catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

// Activation : on efface le programme des versions précédentes (les photos sont gardées).
self.addEventListener("activate", evenement => {
  evenement.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms
        .filter(nom => nom.startsWith("carnet-jeu-") && nom !== CACHE_JEU)   // R341 : seulement les siennes
        .map(nom => caches.delete(nom))))
      .then(() => self.clients.claim())
  );
});

function estMedia(url) {
  return /\/(Images|Sons|Silhouettes|Pictos|Empreintes|Polices)\//.test(url.pathname);
}

// Le réseau d'abord ; la copie gardée si le réseau échoue (ou tarde, quand une copie existe).
async function reseauDabord(requete, nomCache) {
  const cache = await caches.open(nomCache);
  const copie = await caches.match(requete, { ignoreSearch: true });   // dans n'importe quelle réserve
  const reseau = fetch(requete).then(reponse => {
    if (reponse && reponse.ok && reponse.type === "basic") cache.put(requete, reponse.clone());
    return reponse;
  });
  if (!copie) return reseau;
  const delai = new Promise(resoudre => setTimeout(() => resoudre(copie), ATTENTE_RESEAU));
  return Promise.race([reseau.catch(() => copie), delai]);
}

// Étape R193 : un média gardé est servi tout de suite ; le réseau rafraîchit la copie en arrière-plan.
// Étape R264 (Notion 39) : ce rafraîchissement se fait UNE fois par version et par fichier (avant : à chaque affichage,
//   chaque photo déjà gardée était retéléchargée en arrière-plan : sur un téléphone, deux fois plus de données à chaque écran).
//   Une marque « déjà vérifiée » est rangée dans la réserve de la version (effacée à la version suivante).
// Étape R280 (44.07, note 7 du 20/11 au soir : un petit temps d'attente à chaque image ou picto, même déjà gardé) :
//   • la copie est cherchée DIRECTEMENT dans la réserve des médias, par son adresse exacte (avant : dans toutes les réserves du
//     téléphone, sans tenir compte du « ?… » de l'adresse : une recherche lente quand la réserve compte des centaines de photos) ;
//   • la marque « déjà vérifiée » n'est plus lue avant de répondre : la copie part tout de suite, la vérification se fait après,
//     et une liste en mémoire évite de la refaire pour un fichier déjà vu depuis le réveil de ce programme.
// Étape R420 (63.12, « à-coup au départ » des cris) : un lecteur de son demande son fichier « par morceaux » (en-tête Range) ; le
//   site répond alors 206 (un morceau), qui n'était jamais rangé : aucun cri n'était gardé, chaque écoute repassait par le réseau.
//   Maintenant, pour un son : on demande (et on range) le fichier ENTIER, et on répond au lecteur le morceau qu'il demande, pris
//   dans la copie (Safari exige cette réponse 206 ; Chrome l'accepte).
const reserves = {};
function reserve(nom) { return reserves[nom] || (reserves[nom] = caches.open(nom)); }
const mediasVerifies = new Set();
function estSon(url) { return /\/Sons\//.test(url.pathname); }
async function morceauDemande(plage, reponse) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(plage || "").trim());
  if (!m || (m[1] === "" && m[2] === "")) return reponse;
  const corps = await reponse.arrayBuffer(), taille = corps.byteLength;
  let debut, fin;
  if (m[1] === "") { debut = Math.max(0, taille - Number(m[2])); fin = taille - 1; }        // « les N derniers octets »
  else { debut = Number(m[1]); fin = m[2] === "" ? taille - 1 : Math.min(Number(m[2]), taille - 1); }
  if (debut >= taille || fin < debut) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${taille}` } });
  return new Response(corps.slice(debut, fin + 1), { status: 206, statusText: "Partial Content", headers: {
    "Content-Type": reponse.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${debut}-${fin}/${taille}`,
    "Content-Length": String(fin - debut + 1), "Accept-Ranges": "bytes" } });
}
async function copieEtMiseAJour(requete, evenement) {
  const cache = await reserve(CACHE_MEDIAS);
  const url = new URL(requete.url), marque = "verifie-medias" + url.pathname;
  const plage = estSon(url) ? requete.headers.get("range") : null;                           // R420
  const aDemander = plage ? new Request(url.href, { credentials: "same-origin" }) : requete;  // R420 : un son, toujours entier
  let copie = await cache.match(aDemander);
  if (!copie && url.search) copie = await cache.match(aDemander, { ignoreSearch: true });      // même fichier, gardé sous une autre adresse
  if (!copie) copie = await (await reserve(CACHE_JEU)).match(aDemander);                       // polices et icônes de l'essentiel
  const telecharger = () => fetch(aDemander).then(async reponse => {
    if (reponse && reponse.status === 200 && reponse.type === "basic") {
      cache.put(aDemander, reponse.clone()).catch(() => {});
      mediasVerifies.add(url.pathname);
      (await reserve(CACHE_JEU)).put(marque, new Response("1")).catch(() => {});
    }
    return reponse;
  });
  if (!copie) {
    if (!plage) return telecharger();
    try { const r = await telecharger(); return r && r.status === 200 ? morceauDemande(plage, r) : r; }
    catch (err) { return fetch(requete); }                                                      // en dernier recours : comme avant
  }
  if (!mediasVerifies.has(url.pathname)) evenement.waitUntil((async () => {
    if (await (await reserve(CACHE_JEU)).match(marque)) { mediasVerifies.add(url.pathname); return; }   // déjà vérifiée pendant cette version
    await telecharger();
  })().catch(() => {}));
  return plage ? morceauDemande(plage, copie) : copie;
}

// La copie gardée d'abord ; le réseau sinon (et on la garde pour la prochaine fois).
async function copieDabord(requete) {
  const cache = await caches.open(CACHE_JEU);
  const copie = await cache.match(requete);
  if (copie) return copie;
  const reponse = await fetch(requete);
  if (reponse && reponse.ok && reponse.type === "basic") cache.put(requete, reponse.clone());
  return reponse;
}

self.addEventListener("fetch", evenement => {
  const requete = evenement.request;
  if (requete.method !== "GET") return;
  const url = new URL(requete.url);
  if (url.origin !== self.location.origin) return;   // les liens vers d'autres sites ne sont pas touchés

  if (requete.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    evenement.respondWith(
      fetch(requete)
        .then(reponse => {
          if (reponse && reponse.ok && reponse.type === "basic" && url.pathname.endsWith("jeu.html")) {
            const double = reponse.clone();
            caches.open(CACHE_JEU).then(c => c.put("jeu.html", double));
          }
          return reponse;
        })
        .catch(() => caches.match("jeu.html", { ignoreSearch: true }))
    );
    return;
  }
  if (estMedia(url)) { evenement.respondWith(copieEtMiseAJour(requete, evenement)); return; }   // étape R193
  evenement.respondWith(copieDabord(requete));
});
