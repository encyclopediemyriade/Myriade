// ==================================================================
// 82. L'ÉNIGME DU JOUR (étape R527, 22/12/2026 ; chantier « Sensations », S5 ; choix d'Aubin du 22/12, 18 h 05 à 18 h 23 ;
//   fiche prompt_enigme_du_jour_code.md ; contenu Données\enigmes.xlsx → Outils\gen_enigmes.py → Code\enigmes.js).
//   Critère : « On cherche vraiment, on a plusieurs fois envie de dire un nom, et quand la réponse tombe, on se dit "mais oui,
//   bien sûr !" »
//   • LA MÊME POUR TOUS : le numéro du jour est écrit d'avance dans enigmes.js (ENIGMES.jours, depuis ENIGMES.depart) ; il ne
//     dépend que de la date de l'appareil. Aucun tirage. Au bout de la liste écrite, on reprend à la première.
//   • L'Accueil (R812, 02/01/2027, choix B d'Aubin, « Le petit mot ») : une carte verte juste après l'espèce du jour, avec la phrase entière ;
//     finie, une ligne avec la photo de l'animal. L'énigme d'hier, si elle a été montrée à ce joueur et n'est pas finie, n'est plus sur
//     l'Accueil : une ligne en bas de l'écran de l'énigme, sans sa phrase (eniHtmlHier). Rien pour un joueur qui n'a encore fait aucune sortie.
//   • Son écran (#vue-enigme) : la phrase, le champ (suggestionsMemoire, 45), « Voir la réponse » en deux touchers. Essais sans
//     limite ; une erreur dit seulement « Non ». Ni chrono, ni série de jours, ni compteur.
//   • La réponse : photo, nom, phrase, explication. L'animal n'entre pas au Carnet. +10 empreintes (R528) si elle est trouvée, une fois.
//   • Rien d'autre ne change : ni « connu », ni page du Carnet, ni « Vos animaux du jour ».
//   • eniEvite(e, jour) : l'espèce du jour (05), « En ce moment » et le calendrier (15, 78) et « Vos animaux du jour » (ici) ne
//     montrent pas l'animal de l'énigme ce jour-là : ils prennent le suivant.
//   Sauvegarde : suivi.enigme = { jour, hier, gain } ; jour et hier = { d: date, n: numéro, e: [noms essayés], f: "" | "trouvee" |
//     "vue", a: le nom accepté donné } ; gain = la date de la dernière énigme récompensée.
//   Pour l'essai : eniDateEssai = "2027-01-15" (une date ; vide = la date de l'appareil).
//   Retour en arrière : ENIGME_DU_JOUR = false (l'Accueil d'avant).
// ==================================================================
let ENIGME_DU_JOUR = true;
let eniDateEssai = "";
const ENI_GAIN = 10;   // R528 (22/12/2026, demande d'Aubin) : 10 au lieu de 3
const ENI_LIEN = "https://encyclopediemyriade.github.io/Myriade/Carnet/";
let eniOuverte = null;      // la ligne de sauvegarde de l'énigme à l'écran (celle d'avant minuit se finit)
let eniMessage = "", eniGagne = false;

function reglerEnigmeDuJour(oui) { ENIGME_DU_JOUR = !!oui; }
function eniActif() { return !!ENIGME_DU_JOUR && typeof ENIGMES !== "undefined" && !!ENIGMES.liste && ENIGMES.liste.length > 0; }

// ---- Les dates et le contenu ----
function eniJour() { return eniDateEssai || aujourdhui(); }
// Le numéro d'un jour dans le temps : compté en heure universelle à partir de la date écrite, donc sans l'heure d'été
function eniRang(iso) { const [a, m, j] = String(iso).split("-").map(Number); return Math.round(Date.UTC(a, m - 1, j) / 86400000); }
function eniNumero(iso = eniJour()) {   // 0 : pas encore commencé
  const i = eniRang(iso) - eniRang(ENIGMES.depart);
  if (!(i >= 0)) return 0;
  return i < ENIGMES.jours.length ? ENIGMES.jours[i] : i % ENIGMES.liste.length + 1;
}
const eniLues = {};
function eniContenu(n) {   // { e: réponse, p: phrase, x: explication, a: noms acceptés }
  if (eniLues[n]) return eniLues[n];
  const c = ENIGMES.liste[n - 1];
  if (!c) return null;
  try { return eniLues[n] = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c), z => z.charCodeAt(0)))); } catch (err) { return null; }
}
function eniEvite(e, jour) {
  if (!e || !eniActif()) return false;
  const q = eniContenu(eniNumero(jour));
  return !!q && q.e === e.nom_courant;
}

// ---- Ce que la sauvegarde garde ----
function eniEtat() {
  if (typeof suivi !== "object" || !suivi) return { jour: null, hier: null };
  const s = suivi.enigme = suivi.enigme || {}, j = eniJour();
  if (!s.jour || s.jour.d !== j) {
    const n = eniNumero(j), encore = z => !!z && !z.f && eniRang(j) - eniRang(z.d) === 1;
    s.hier = encore(s.jour) ? s.jour : encore(s.hier) ? s.hier : null;
    s.jour = n && eniContenu(n) ? { d: j, n, e: [], f: "" } : null;
    if (s.jour) sauvegarder();
  }
  if (s.hier && s.hier.f) s.hier = null;
  return s;
}
// Un joueur qui a fait au moins une sortie
function eniJoueur() {
  if (typeof suivi === "undefined" || !suivi) return false;
  if (Object.values(suivi.sorties || {}).some(s => s && s.jouees)) return true;
  return typeof premiereExpeditionFinie === "function" && premiereExpeditionFinie();
}

// ---- L'Accueil ----
function eniBloc() {
  const z = eniEtat().jour, q = z && eniContenu(z.n), e = q && z.f && especeParNom(q.e);
  if (q && z.f) return `<button type="button" class="eni-ligne sb-ligne" id="eni-carte" data-eni="jour">${e ? `<img src="${srcEcran(photoEsp(e))}" alt="" onerror="this.remove()">` : ""}<span><b>L'énigme du jour</b><small>${z.f === "trouvee" ? "Trouvée" : "Réponse vue"} : ${echapper(q.e)}</small></span></button>`;
  if (q) return `<button type="button" class="eni-carte" id="eni-carte" data-eni="jour"><span class="eni-eti">L'énigme du jour</span>
      <span class="eni-phrase">${echapper(q.p)}</span><span class="eni-go">Qui suis-je ? <i aria-hidden="true">›</i></span></button>`;
  return "";
}
function eniHtmlHier() {   // en bas de l'écran de l'énigme du jour
  const h = eniEtat().hier;
  return h && eniContenu(h.n) ? `<button type="button" class="eni-hier" id="eni-hier"><span>L'énigme d'hier</span> <b>Voir la réponse</b></button>` : "";
}
function eniNet(t) { return String(t || "").trim(); }
function eniPoserAccueil() {
  const ici = document.querySelector("#vue-maison #mai-jour");
  if (!ici || !eniJoueur() || (typeof premierChoixEnCours !== "undefined" && premierChoixEnCours)) return;
  const html = eniBloc();
  if (!html) return;
  ici.insertAdjacentHTML("afterend", `<section class="eni-bloc" id="eni-bloc" aria-label="L'énigme du jour">${html}</section>`);
  const jour = eniJour();
  document.querySelectorAll("#eni-bloc [data-eni]").forEach(b => b.onclick = ev => {
    if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return;
    if (eniJour() !== jour) { dessinerMaison(); return; }   // l'Accueil était resté ouvert après minuit : il montre le nouveau jour
    eniOuvrir(b.dataset.eni);
  });
  eniPrecharger(suivi.enigme.jour);
}
let eniPhotoPrete = 0;
function eniPrecharger(z) {   // la photo de la réponse, gardée d'avance : l'énigme se finit aussi sans réseau
  if (!z || z.f || eniPhotoPrete === z.n) return;
  eniPhotoPrete = z.n;
  setTimeout(() => { const q = eniContenu(z.n), e = q && especeParNom(q.e); if (e) { const im = new Image(); im.src = srcEcran(photoEsp(e)); } }, 2500);
}

// ---- Son écran ----
function eniOuvrir(quoi = "jour") {
  const z = eniEtat()[quoi];
  if (!z) return;
  if (quoi === "hier") { z.f = "vue"; sauvegarder(); }   // lue : la ligne d'hier s'en va
  eniOuverte = z; eniMessage = ""; eniGagne = false;
  montrer("enigme");
}
function eniQuitter() { montrer("maison"); window.scrollTo(0, 0); }
function eniDessiner() {
  const zone = document.getElementById("vue-enigme"), z = eniOuverte, q = z && eniContenu(z.n);
  if (!zone || !q) return;
  const hier = eniRang(eniJour()) > eniRang(z.d);
  const tete = `<header class="eni-tete"><button type="button" class="eni-quitter" id="eni-quitter" aria-label="Revenir à l'accueil">←</button><b>${hier ? "L'énigme d'hier" : "L'énigme du jour"}</b></header>`;
  zone.innerHTML = `<div class="eni">${tete}${z.f ? eniHtmlReponse(z, q, hier) : eniHtmlJeu(z, q)}${hier ? "" : eniHtmlHier()}</div>`;
  document.getElementById("eni-quitter").onclick = eniQuitter;
  const bh = document.getElementById("eni-hier");
  if (bh) bh.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; eniOuvrir("hier"); };
  if (z.f) eniBrancherReponse(z, q); else eniBrancherJeu(z);
}
function eniHtmlJeu(z, q) {
  const deja = z.e.length > 1 || (z.e.length && !eniMessage);
  return `<main class="eni-jeu"><h1 class="eni-grande">${echapper(q.p)}</h1>
      <label class="eni-label" for="eni-saisie">Qui suis-je ?</label>
      <input class="eni-saisie" id="eni-saisie" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Le nom de l'animal">
      <div class="eni-sugg" id="eni-sugg" aria-live="polite"></div>
      <p class="eni-non" id="eni-non" role="status">${echapper(eniMessage)}</p>
      ${deja ? `<p class="eni-deja">Déjà essayé : ${echapper(z.e.join(", "))}</p>` : ""}
      <button type="button" class="eni-voir" id="eni-voir">Voir la réponse</button></main>`;
}
function eniProposer() {
  const champ = document.getElementById("eni-saisie"), zone = document.getElementById("eni-sugg");
  if (!champ || !zone) return;
  const l = suggestionsMemoire(champ.value);
  zone.innerHTML = l.map(n => `<button type="button" data-nom="${echapper(n)}">${echapper(n)}</button>`).join("")
    + (champ.value.trim().length >= MEMOIRE_LETTRES && !l.length ? `<small>Aucun nom ne commence ainsi</small>` : "");
  zone.querySelectorAll("[data-nom]").forEach(b => b.onclick = () => eniRepondre(b.dataset.nom));
}
function eniBrancherJeu(z) {
  const champ = document.getElementById("eni-saisie"), voir = document.getElementById("eni-voir");
  champ.oninput = eniProposer;
  champ.onkeydown = ev => {
    if (ev.key !== "Enter") return;
    ev.preventDefault();
    const l = suggestionsMemoire(champ.value), exact = l.find(n => sansAccentMin(n) === sansAccentMin(champ.value.trim()));
    if (exact) eniRepondre(exact); else if (l.length === 1) eniRepondre(l[0]);
  };
  if (!("ontouchstart" in window)) champ.focus({ preventScroll: true });
  let sur = false;
  voir.onclick = ev => {
    if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return;
    if (!sur) { sur = true; voir.textContent = "Toucher encore pour voir la réponse"; return; }
    eniFinir(z, "vue");
  };
}
function eniSon(nom) { if (typeof jouerSon === "function") { try { jouerSon(nom); } catch (err) { /* rien */ } } }
function eniRepondre(nom) {
  const z = eniOuverte, q = z && !z.f && eniContenu(z.n);
  if (!q) return;
  if (nom === q.e || q.a.includes(nom)) {
    if (nom !== q.e) z.a = nom;
    eniSon("bonne");
    eniFinir(z, "trouvee");
    return;
  }
  if (z.e.includes(nom)) eniMessage = `Vous avez déjà essayé : ${nom}.`;
  else { z.e.push(nom); eniMessage = `Non, ce n'est pas : ${nom}.`; eniSon("mauvaise"); sauvegarder(); }
  eniDessiner();
}
function eniFinir(z, f) {
  if (z.f) return;
  z.f = f; eniMessage = "";
  const s = suivi.enigme;
  // une seule fois par énigme, même si la date de l'appareil revient en arrière
  if (f === "trouvee" && (!s.gain || z.d > s.gain)) { s.gain = z.d; ajouterEmpreinteBonus(territoireActif(), ENI_GAIN); eniGagne = true; }
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  eniDessiner(); window.scrollTo(0, 0);
}

// ---- La réponse ----
// Où le rencontrer : un lieu dont une sortie le montre (le territoire en cours, puis les ouverts, puis les autres) ; sinon son territoire
function eniOu(e) {
  const actif = territoireActif(), ouverts = territoiresOuverts(), siens = typeof territoiresJeu === "function" ? territoiresJeu(e) : [];
  const ordre = [...new Set([actif, ...ouverts, ...siens])].filter(t => siens.includes(t));
  for (const t of ordre) {
    const c = calLieuDe(t, e);
    if (c) return `Vous ${pe(e).la} rencontrerez ${dansLieu(c)}${t === actif ? "" : ` (${t}${ouverts.includes(t) ? "" : ", un territoire à ouvrir"})`}.`;
  }
  return ordre.length ? `${pe(e).Elle} vit ${dansTerritoire(ordre[0])}.` : "";
}
function eniHtmlReponse(z, q, hier) {
  const e = especeParNom(q.e), connue = !!e && estReconnue(e), ou = e && !connue ? eniOu(e) : "";
  const etat = z.f !== "trouvee" ? "La réponse" : "C'est bien ça";
  return `<main class="eni-rep">${e ? `<div class="eni-photo"><img src="${srcEcran(photoEsp(e))}" alt="${echapper(q.e)}" onerror="this.parentNode.remove()"></div>` : ""}
      <div class="eni-corps"><p class="eni-etat${z.f === "trouvee" ? " ok" : ""}">${etat}</p>
      ${z.a ? `<p class="eni-aussi">${echapper(z.a)} convient aussi. Nous pensions à :</p>` : ""}
      <h1 class="eni-nom">${echapper(q.e)}</h1><p class="eni-redite">« ${echapper(eniNet(q.p))} »</p><p class="eni-pourquoi">${echapper(q.x)}</p></div></main>
      ${eniGagne ? htmlGainEmpreintes(ENI_GAIN) : ""}
      ${connue ? `<button type="button" class="eni-carnet" id="eni-page"><span>Dans votre Carnet</span><b>Voir sa page <i aria-hidden="true">›</i></b></button>`
        : e ? `<p class="eni-pasencore"><b>Pas encore dans votre Carnet.</b> ${echapper(ou)}</p>` : ""}
      <div class="eni-pied">${hier ? "" : `<button type="button" class="eni-partager" id="eni-partager">Partager l'énigme</button>`}
        <button type="button" class="eni-retour" id="eni-retour">Retour à l'accueil</button></div>`;
}
function eniBrancherReponse(z, q) {
  document.getElementById("eni-retour").onclick = eniQuitter;
  const page = document.getElementById("eni-page"), p = document.getElementById("eni-partager");
  if (page) page.onclick = () => ouvrirPageEspece(especeParNom(q.e));
  if (p) p.onclick = () => eniPartager(q);
}
function eniTextePartage(q) { return `L'énigme du jour de Myriade :\n« ${eniNet(q.p)} »\nEt vous, vous trouvez ?\n${ENI_LIEN}`; }
async function eniPartager(q) {
  const texte = eniTextePartage(q);
  if (typeof surTelephone === "function" && surTelephone() && navigator.share) {
    try { await navigator.share({ text: texte }); return; } catch (err) { if (err && err.name === "AbortError") return; }
  }
  let ok = false;
  try { await navigator.clipboard.writeText(texte); ok = true; } catch (err) {
    const t = document.createElement("textarea");
    t.value = texte; t.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(t); t.select();
    try { ok = document.execCommand("copy"); } catch (err2) { ok = false; }
    t.remove();
  }
  afficherBulle(ok ? "Énigme copiée : collez-la dans un message" : "La copie n'a pas marché sur cet appareil");
}

// ---- Les branchements ----
(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return eniActif() ? f.call(this, a, ...x) : a.apply(this, x); }; };
  env("dessinerMaison", function (a, ...x) {
    const r = a.apply(this, x);
    try { eniPoserAccueil(); } catch (err) { /* l'Accueil reste comme avant */ }
    return r;
  });
  env("ongletDeVue", function (a, vue, ...x) { return vue === "enigme" ? "accueil" : a.call(this, vue, ...x); });
  // toujours branché : l'écran se cache même si l'interrupteur vient d'être éteint
  const m = window.montrer;
  window.montrer = function (vue, ...x) {
    const zone = document.getElementById("vue-enigme");
    if (zone) zone.classList.toggle("cache", vue !== "enigme");
    if (vue !== "enigme") eniOuverte = null; else eniDessiner();
    const r = m.call(this, vue, ...x);
    if (vue === "enigme") window.scrollTo(0, 0);
    return r;
  };
  // « Vos animaux du jour » : l'animal de l'énigme attend demain, le suivant prend sa place ; il n'est pas non plus un mauvais choix
  env("rdvAVoir", (a, nom, jour) => !eniEvite(especeParNom(nom), jour) && a(nom, jour));
  env("pcRevenant", (a, e, jour) => !eniEvite(e, jour) && a(e, jour));
  env("rdvLeurres", (a, S, e, n, o = {}) => a(S, e, n, { ...o, ok: z => !eniEvite(z) && (!o.ok || o.ok(z)) }));
  env("rdvProchainJour", a => {   // « Prochains : demain » quand lui seul était à revoir
    const j = rdvJour(), q = eniContenu(eniNumero(j)), l = q && (rdvLu().a || {})[q.e], e = q && especeParNom(q.e);
    return l && e && rdvAnimaux().includes(e) && l[0] < RDV_CONNU && l[1] <= j && !estConnue(e) ? rdvPlus(j, 1) : a();
  });
})();
