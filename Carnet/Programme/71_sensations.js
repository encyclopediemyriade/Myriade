// ==================================================================
// Étape R486 (19/12/2026, chantier « Sensations », lot S1 : ce qu'on ressent en répondant ; choix d'Aubin du 19/12, 14 h 03 :
//   1A · 2A · 3A · 4B · 5A · 6A · 7A ; fiche reprise_sensations.md).
//   Critère (16/11) : « on entend juste ou faux sans être surpris ; le son accompagne, il ne juge pas ; on peut l'entendre
//   30 fois de suite sans agacement ».
//   • SONS_BOIS (1A) : les petits sons de réponse deviennent des fichiers MP3 « Bois » (marimba, rond et chaud, attaque douce),
//     fabriqués par Code\Outils\fabriquer_sons_bois.py, rangés dans Code\Sons\jeu\ : bonne réponse = deux notes qui montent ;
//     mauvaise = une note grave et feutrée. Environ -24 LUFS, bien en dessous des cris (-16). Ils remplacent les sons
//     fabriqués par le navigateur (« Bois doux », R245, 04_fetes.js : gardés, ils reviennent interrupteur éteint).
//   • SON_QUI_MONTE (2A) : à chaque bonne réponse d'affilée dans une partie, le son monte d'un cran (0, 2, 4, 7, 9 demi-tons),
//     5 crans, puis il reste en haut ; une erreur (même sans son) le ramène en bas, sans son de perte. Rien à l'écran.
//   • DERNIER_ACCORD (3A) : la dernière bonne réponse d'une finale, ou d'une sortie jouée sans erreur (le dernier nom posé de
//     « Qui est qui ? »), joue une petite phrase d'environ 2 s (arpège qui monte puis accord), une fois par partie.
//   • SUSPENSE_REPONSE (4B, 400 ms) : après le toucher, la case choisie hésite (léger tremblement) avant de dire juste (vert)
//     ou faux (orange) ; une bonne photo se dévoile au lieu d'apparaître d'un coup. Le toucher est bloqué pendant ce temps.
//     Seuls les vrais doigts attendent (un clic envoyé par le programme, comme dans les tests, répond tout de suite).
//   • ERREUR_QUI_APPREND (5A) : après une mauvaise réponse, quand l'explication se limite à « C'était le lérot. », une ligne
//     dessous tirée des faits étonnants déjà écrits (faits_questions.xlsx) sur la bonne espèce. Jamais en double : si une
//     explication est déjà là, rien ; si l'espèce n'a aucun fait, rien.
//   • GESTES_CARNET (6A) : la page qui se tourne (une page d'espèce qu'on ouvre), le crayon (une ligne « Écrit sur sa page »
//     qui se dessine, avec son petit bruit), l'animal qui se colle (« Nouvelle page dans votre carnet », et la photo qui
//     rejoint sa famille, R278 : le même son).
//   • 7A : pas de vibration.
//   « Réduire les animations » (réglage de l'appareil) coupe le tremblement, la page qui tourne et le collage (les 400 ms
//   restent, sans mouvement). « Petits sons : non » (Réglages) ou le son coupé au départ : rien ne sonne.
//   Interrupteur éteint = le jeu d'avant.
// ==================================================================
let SONS_BOIS = true;
let SON_QUI_MONTE = true;          // (avec SONS_BOIS)
let DERNIER_ACCORD = true;         // (avec SONS_BOIS)
let SUSPENSE_REPONSE = 400;        // en millisecondes ; 0 = la réponse tout de suite
// R497 (20/12/2026, Notion 72.05, choix 3A d'Aubin) : REPONSE_RECUE. Au toucher, la case réagit tout de suite (elle s'enfonce et
//   s'entoure, sans tremblement), puis le verdict arrive après 0,2 s (au lieu de 0,4 s). Aucune autre attente ne s'ajoute (vérifié :
//   verifications_code_20-12.md, note 6). « Réduire les animations » : pas d'attente du tout, le verdict tout de suite.
//   Critère : « au toucher, on sait tout de suite que le jeu a reçu la réponse ». Retour en arrière : REPONSE_RECUE = false (0,4 s).
let REPONSE_RECUE = true;
const SUSPENSE_RECU = 200;
function attenteReponse() { return !SUSPENSE_REPONSE ? 0 : REPONSE_RECUE ? (sensReduit() ? 0 : SUSPENSE_RECU) : SUSPENSE_REPONSE; }   // (SUSPENSE_REPONSE = 0 coupe tout)
let ERREUR_QUI_APPREND = true;
let GESTES_CARNET = true;

const SENS_CRANS = 5;
const SENS_NOMS = ["bonne_1", "bonne_2", "bonne_3", "bonne_4", "bonne_5", "mauvaise", "accord", "page", "crayon", "collage"];
const SENS_VOLUME = 1;             // à l'oreille : le niveau est réglé dans les fichiers (fabriquer_sons_bois.py)
function sensFichier(n) { return (typeof cheminPartage === "function" ? cheminPartage : x => x)("Sons/jeu/bois_" + n + ".mp3"); }

// ---- L'état de la partie en cours (les crans, les erreurs, le dernier accord) ----
const sens = { partie: null, cran: 0, erreurs: 0, accord: false, journal: [] };
function sensPartieEnCours() {
  if (typeof sortie !== "undefined" && sortie) return sortie;
  if (typeof entrainement !== "undefined" && entrainement && !entrainement.fin) return entrainement;
  if (typeof piste !== "undefined" && piste) return piste;
  return null;
}
function sensSuivrePartie() {
  const p = sensPartieEnCours();
  if (p !== sens.partie) { sens.partie = p; sens.cran = 0; sens.erreurs = 0; sens.accord = false; }
  return p;
}
function sensErreur() { sensSuivrePartie(); sens.cran = 0; sens.erreurs++; }   // une erreur, même sans son : le son redescend

// ---- Les fichiers : lus à l'avance, joués sans attendre ----
//   En ligne : chaque fichier est lu (fetch) dès l'ouverture, puis décodé dès que le son du navigateur est prêt (au premier
//   toucher : preparerSons, 04) ; il part alors à l'instant, sans le petit silence du début d'un MP3. Ouvert en double-clic
//   (fichier du PC, que fetch ne sait pas lire) : un lecteur <audio> préparé à l'avance, hors de la page (il ne coupe pas les
//   cris : la règle « un seul son à la fois », R176, ne le voit pas).
const sensBruts = {}, sensTampons = {}, sensLecteurs = {};
function sensCharger() {
  if (sensCharger.fait) return; sensCharger.fait = true;
  if (location.protocol === "file:") { for (const n of SENS_NOMS) sensLecteur(n); return; }   // ouvert en double-clic : fetch ne lit pas les fichiers du PC
  for (const n of SENS_NOMS) {
    let lu;
    try { lu = fetch(sensFichier(n)); } catch (err) { lu = Promise.reject(err); }
    lu.then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(b => { sensBruts[n] = b; sensDecoder(); })
      .catch(() => sensLecteur(n));
  }
}
function sensDecoder() {
  if (typeof contexteAudio === "undefined" || !contexteAudio) return;
  for (const n of Object.keys(sensBruts)) {
    const b = sensBruts[n]; delete sensBruts[n];
    try {
      contexteAudio.decodeAudioData(b, buf => {
        const d = buf.getChannelData(0); let i = 0;
        while (i < d.length && Math.abs(d[i]) < 0.0005) i++;   // le silence que l'encodeur MP3 laisse au début
        sensTampons[n] = { buf, debut: Math.max(0, i - 32) / buf.sampleRate };
      }, () => sensLecteur(n));
    } catch (err) { sensLecteur(n); }
  }
}
function sensLecteur(n) {
  if (sensLecteurs[n]) return sensLecteurs[n];
  try {
    const l = [0, 1].map(() => { const a = document.createElement("audio"); a.preload = "auto"; a.src = sensFichier(n); a.volume = Math.min(1, SENS_VOLUME); return a; });
    sensLecteurs[n] = { l, k: 0 };
  } catch (err) { /* pas de son possible : tant pis */ }
  return sensLecteurs[n];
}
function sensPeutSonner() {
  return !(typeof sonActif !== "undefined" && !sonActif) && !(typeof petitsSonsActifs === "function" && !petitsSonsActifs());
}
function jouerSonBois(n, retard = 0) {
  if (!sensPeutSonner()) return false;
  sens.journal.push(n); if (sens.journal.length > 300) sens.journal.shift();
  sensCharger();
  const t = sensTampons[n];
  if (t && typeof contexteAudio !== "undefined" && contexteAudio) {
    try {
      if (contexteAudio.state === "suspended" && contexteAudio.resume) contexteAudio.resume();
      const src = contexteAudio.createBufferSource(), g = contexteAudio.createGain();
      src.buffer = t.buf; g.gain.value = SENS_VOLUME; src.connect(g); g.connect(contexteAudio.destination);
      src.start(contexteAudio.currentTime + retard / 1000, t.debut);
      return true;
    } catch (err) { /* on essaie le lecteur */ }
  }
  const go = () => {
    const L = sensLecteur(n); if (!L) return;
    const a = L.l[L.k]; L.k = (L.k + 1) % L.l.length;
    try { a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (err) { /* rien */ }
  };
  if (retard) setTimeout(go, retard); else go();
  return true;
}
// Préparer dès l'ouverture : la lecture des fichiers tout de suite (rien ne sonne), le décodage au premier toucher
{
  const ancienne = window.preparerSons;
  window.preparerSons = function () {
    const r = ancienne ? ancienne.apply(this, arguments) : undefined;
    if (SONS_BOIS || GESTES_CARNET) { sensCharger(); sensDecoder(); }
    return r;
  };
  const tot = () => { if (SONS_BOIS || GESTES_CARNET) sensCharger(); };
  if (document.readyState === "complete") setTimeout(tot, 300); else window.addEventListener("load", () => setTimeout(tot, 300), { once: true });
  // à chaque toucher : le son du navigateur, s'il s'est endormi (téléphone mis de côté), se réveille avant la réponse
  window.addEventListener("pointerdown", () => {
    if (typeof contexteAudio !== "undefined" && contexteAudio && contexteAudio.state === "suspended" && contexteAudio.resume) contexteAudio.resume();
  }, { capture: true, passive: true });
}

// ---- Les sons de réponse : le cran, le dernier accord ----
function sensEstDernier() {
  if (!DERNIER_ACCORD || sens.accord) return false;
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (!S || !s || S.essai) return false;
  if (S.genre === "finale" && S.liensSeuls)   // la finale : plus rien à demander après cette bonne réponse
    return s.type === "qlien" && !S.aMontrer.length && !S.directs.length && !S.attente.length && !S.retours.length;
  if (S.genre === "sortie" && s.type === "qeq")   // la sortie : le dernier nom posé de « Qui est qui ? », sans aucune erreur
    return s.place.size === s.especes.length && !sens.erreurs && !s.rates.size && !(S.rates && S.rates.size);
  return false;
}
{
  const ancienne = window.jouerSon;
  window.jouerSon = function (moment = "bonne") {
    if (moment === "carnet" && GESTES_CARNET) { jouerSonBois("collage"); return; }   // R278 : la photo rejoint sa famille
    if (!SONS_BOIS || (moment !== "bonne" && moment !== "mauvaise")) return ancienne.call(this, moment);
    const enPartie = !!sensSuivrePartie();
    if (moment === "mauvaise") { if (enPartie) sensErreur(); jouerSonBois("mauvaise"); return; }
    if (enPartie && sensEstDernier()) { sens.accord = true; sens.cran = 0; jouerSonBois("accord"); return; }
    const c = enPartie && SON_QUI_MONTE ? sens.cran : 0;
    jouerSonBois("bonne_" + (c + 1));
    if (enPartie && SON_QUI_MONTE) sens.cran = Math.min(SENS_CRANS - 1, c + 1);
  };
}
// Les erreurs sans son : elles ramènent aussi le son en bas (l'entraînement, « Qui est qui ? », la piste de l'espèce rare)
{
  const a = window.repondreEntrainement;
  if (a) window.repondreEntrainement = function (i) {
    const E = typeof entrainement !== "undefined" ? entrainement : null, avant = E && E.choisi;
    const r = a.apply(this, arguments);
    if (E && avant === null && E.choisi !== null && E.options[E.choisi] !== E.tour[E.i].e) sensErreur();
    return r;
  };
  const q = window.paQeqToucher;
  if (q) window.paQeqToucher = function () {
    const s = typeof sortie !== "undefined" && sortie && sortie.etape, n = s && s.rates ? s.rates.size : 0;
    const r = q.apply(this, arguments);
    if (s && s.rates && s.rates.size > n) sensErreur();
    return r;
  };
  const p = window.dessinerPisteHabit;
  if (p) window.dessinerPisteHabit = function () {
    const P = typeof piste !== "undefined" ? piste : null, n = P && P.rates ? P.rates.length : 0;
    if (P && P._sensRates !== undefined && n > P._sensRates) sensErreur();
    if (P) P._sensRates = n;
    return p.apply(this, arguments);
  };
}

// ---- Le suspense (4B) ----
//   Un toucher sur une réponse : la case hésite 0,4 s, puis la réponse part (le même bouton, touché par le programme).
//   Pendant ce temps, tout autre toucher sur les réponses est ignoré : pas de double réponse.
const SENS_SEL_REPONSE = ["#vue-sortie [data-i]", "#vue-sortie [data-en]", "#vue-sortie .so-sugg-nom[data-nom]",
  "#vue-sortie [id$='verifier']", "#vue-sortie [data-qq-photo]", "#vue-sortie [data-qq-nom]", ".pth-opt[data-i]"].join(", ");
const SENS_SEL_ZONE = "#vue-sortie, .pth-bas, .pth-opts";
let sensAttente = null;   // { b, minuteur }
function sensReduit() { return typeof animationsReduites === "function" && animationsReduites(); }
function sensEstReponse(b) {
  if (!b || b.disabled || b.getAttribute("aria-disabled") === "true") return false;
  if (b.matches("[data-qq-photo], [data-qq-nom]")) {   // « Qui est qui ? » : le second toucher d'une paire, celui qui vérifie
    const s = typeof sortie !== "undefined" && sortie && sortie.etape;
    return !!(s && s.type === "qeq" && s.choix && s.choix.quoi !== (b.matches("[data-qq-photo]") ? "photo" : "nom"));
  }
  return true;
}
document.addEventListener("click", ev => {
  if (!attenteReponse() || !ev.isTrusted) return;
  const t = ev.target && ev.target.closest ? ev.target : null;
  if (!t) return;
  if (sensAttente) { if (t.closest(SENS_SEL_ZONE)) { ev.stopImmediatePropagation(); ev.preventDefault(); } return; }
  if (ev.defaultPrevented || t.closest(".ct-loupe, .sf-agr[data-agr], [data-pari], .agr-loupe, .so-loupe")) return;   // la loupe : la photo en grand
  const b = t.closest(SENS_SEL_REPONSE);
  if (!sensEstReponse(b)) return;
  ev.stopImmediatePropagation(); ev.preventDefault();
  if (REPONSE_RECUE) b.classList.add("sens-recu"); else { b.classList.add("sens-hesite"); if (sensReduit()) b.classList.add("sens-fixe"); }
  document.body.classList.add("sens-attente");
  sensAttente = { b, minuteur: setTimeout(() => {
    sensAttente = null;
    b.classList.remove("sens-hesite", "sens-fixe", "sens-recu"); document.body.classList.remove("sens-attente");
    if (!b.isConnected || b.disabled) return;
    sens.devoiler = true;
    try { b.click(); } finally { sens.devoiler = false; }
  }, attenteReponse()) };
}, true);
// Un écran qui change pendant l'attente (retour, quitter) : l'attente s'arrête, rien ne part
function sensAnnulerAttente() {
  if (!sensAttente) return;
  clearTimeout(sensAttente.minuteur); sensAttente.b.classList.remove("sens-hesite", "sens-fixe", "sens-recu");
  sensAttente = null; document.body.classList.remove("sens-attente");
}
{
  const m = window.montrer;
  if (m) window.montrer = function () { sensAnnulerAttente(); return m.apply(this, arguments); };
}

// ---- Après le dessin d'une réponse : la photo qui se dévoile, l'erreur qui apprend, le crayon, le collage ----
function sensFaitDe(e) {
  const l = (typeof QUESTIONS_INSOLITES !== "undefined" && QUESTIONS_INSOLITES.faits || []).filter(f => f.espece === e.nom_courant && f.fait);
  if (!l.length) return "";
  const vus = typeof suivi === "object" && suivi && suivi.insolites || {};
  const f = l.find(x => vus[x.id]) || l[0];   // d'abord un fait déjà rencontré, sinon le premier écrit
  return String(f.fait).trim();
}
function sensEspeceRatee() {
  const E = typeof entrainement !== "undefined" ? entrainement : null;
  if (E && !E.fin && E.choisi !== null && E.tour[E.i]) return E.tour[E.i].e;
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (!S || !s || S.choisi === null) return null;
  return [s.bonne, s.e].find(x => x && typeof x === "object" && x.nom_courant) || null;
}
// L'explication n'est que « C'était le lérot. » : rien d'autre dans le paragraphe que le gras
function sensExplicationVide(p) {
  if (p.querySelector(".so-fb-autre, .sens-apprend")) return false;
  for (const n of p.childNodes) if (n.nodeType === 3 && /[A-Za-zÀ-ÿ0-9]/.test(n.textContent)) return false;
  return true;
}
function sensApprendre(zone) {
  if (!ERREUR_QUI_APPREND || !zone) return;
  const fb = zone.querySelector(".so-fb.non");
  if (!fb || fb.querySelector(".sens-apprend")) return;
  const p = fb.querySelector(":scope > p"), e = sensEspeceRatee();
  if (!p || !e || !sensExplicationVide(p)) return;
  const f = sensFaitDe(e);
  if (!f) return;
  p.insertAdjacentHTML("beforeend", `<span class="so-fb-autre sens-apprend">${echapper(f)}</span>`);
}
function sensDevoiler(zone) {
  if (!sens.devoiler || !zone || sensReduit()) return;
  zone.querySelectorAll(".ct-la-bonne, .so-popt.ok, .sf-opt.ok, .dc-bonne").forEach(b => { if (b.querySelector("img")) b.classList.add("sens-devoile"); });
}
function sensGestes(zone) {
  if (!GESTES_CARNET || !zone) return;
  const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
  if (!s) return;
  // le crayon : une ligne « Écrit sur sa page » qui vient de s'écrire (une fois par écran)
  const ecrit = zone.querySelector(".sv-ecrit:not(.deja), .so-fb .eq-case");
  if (ecrit && !s._sensCrayon) {
    s._sensCrayon = true;
    if (!sensReduit()) ecrit.classList.add("sens-trait");
    jouerSonBois("crayon", 380);
  }
  // le collage : « Nouvelle page dans votre carnet », la petite photo se colle
  const page = zone.querySelector(".sv-page");
  if (page && !s._sensColle) {
    s._sensColle = true;
    if (!sensReduit()) page.classList.add("sens-colle");
    jouerSonBois("collage", 250);
  }
}
function sensApresDessin() {
  const zone = document.getElementById("vue-sortie");
  try { sensDevoiler(zone); sensApprendre(zone); sensGestes(zone); } catch (err) { /* rien : le jeu continue */ }
}
{
  const d = window.dessinerSortie;
  if (d) window.dessinerSortie = function () { const r = d.apply(this, arguments); sensApresDessin(); return r; };
  const de = window.dessinerEntrainement;
  if (de) window.dessinerEntrainement = function () { const r = de.apply(this, arguments); sensApresDessin(); return r; };
}

// ---- La page qui se tourne (une page d'espèce qu'on ouvre) ----
{
  const o = window.ouvrirPageEspece;
  if (o) window.ouvrirPageEspece = function (e) {
    const r = o.apply(this, arguments);
    if (GESTES_CARNET && e) {
      const v = document.getElementById("vue-espece");
      if (v && !sensReduit()) { v.classList.remove("sens-page"); void v.offsetWidth; v.classList.add("sens-page");
        setTimeout(() => v.classList.remove("sens-page"), 600); }
      jouerSonBois("page");
    }
    return r;
  };
}
