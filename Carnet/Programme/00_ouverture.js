// 00_ouverture.js — R418 (12/12/2026, bloc F, choix 2A d'Aubin du 11/12 : « la bienvenue s'affiche tout de suite, les données
//   arrivent derrière »). L'ouverture du jeu : c'est le seul fichier du programme que jeu.html lit avant de s'afficher.
//
//   Avant R418, jeu.html lisait ses 85 fichiers (2,9 Mo) avant le premier écran : 16 s sur un téléphone lent en 4G lente.
//   Maintenant :
//   1. Un joueur qui vient pour la première fois (rien de sauvegardé) voit tout de suite la Bienvenue (« Comment voulez-vous
//      qu'on vous appelle ? »), dessinée ici, sans attendre le reste ; puis, s'il va plus vite que le chargement, « Comment
//      jouer ». Pendant ce temps, les données et le programme arrivent derrière. Dès qu'ils sont là, le programme reprend la
//      Bienvenue où en est le joueur, sans rien changer à l'écran (le champ du prénom garde le doigt et le clavier).
//      S'il touche « Choisir mon territoire » avant, l'écran d'attente « Le carnet se prépare… » le fait patienter calmement.
//   2. Un joueur qui revient : tout se charge aussitôt (depuis la réserve du téléphone), sous l'écran d'attente, comme avant.
//   3. Un fichier qui n'arrive pas (connexion coupée) : l'écran d'attente le dit, avec « Réessayer » ; le programme n'est pas
//      lancé à moitié (s'il manque une donnée, le programme n'est pas lu du tout).
//
//   La liste des fichiers à lire est dans jeu.html (<template id="fichiers-du-jeu">), dans l'ordre. En ligne, le programme
//   (Programme\01_… à 52_…) arrive en UN fichier, programme.js, fabriqué par Code\Outils\assembler_programme.py (fichier
//   généré : ne pas le modifier à la main). Ouvert en double-clic depuis le PC, le jeu lit les fichiers un par un.
//   Pour forcer : jeu.html?sources (un par un) ou jeu.html?assemble (programme.js).
//
//   Les textes de la Bienvenue (titre, champ du prénom, « Reprendre ma partie », « Comment jouer ») sont écrits ICI une seule
//   fois : 10_premiere_visite.js et 19_application.js s'en servent aussi (ainsi les deux dessins sont toujours identiques).

// ---- Les textes de la Bienvenue (partagés avec 10_premiere_visite.js et 19_application.js)
var BIENVENUE_TEXTES = {
  titreNom: "Comment voulez-vous qu’on vous appelle ?",
  texteNom: "Votre prénom ou un pseudo, si vous le souhaitez.",
  champNom: '<input type="text" id="prenom-bienvenue" maxlength="24" autocomplete="nickname" placeholder="Par exemple : Camille" aria-label="Votre prénom ou un pseudo (facultatif)">',   // R530 : la limite (24 lettres) n'est plus écrite
  reprendre: function (abimee) {
    return (abimee ? '<span class="bienvenue-abimee" role="status">' + abimee + "</span>" : "") + 'Vous avez déjà une partie sauvegardée dans un fichier&nbsp;?\n'
      + '    <label class="lien-reprendre">Reprendre ma partie<input type="file" accept=".json,application/json" class="cache-visuel"></label>\n'
      + '    <span class="apropos-erreur" role="status"></span>';
  },
  titreComment: "Comment jouer",
  // R375 (choix 3A du 03/12) : trois lignes, une par onglet du jeu (Territoires, Carnet) et une pour les empreintes et les clés
  lignesComment: function () {
    var trait = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; };
    return [
      ["boussole", trait('<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8 L13.2 13.2 L8.8 15.2 L10.8 10.8 Z"/>'), "<b>Territoires</b> · partez en sortie dans de vrais lieux de nature, et rencontrez les animaux qui y vivent."],
      ["carnet", trait('<path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6z"/><path d="M6 3.5v17M9.5 8h6M9.5 11.5h6M9.5 15h4"/>'), "<b>Carnet</b> · chaque espèce rencontrée a sa page, à feuilleter quand vous voulez."],
      // R431 (chantier C, lot 3) : plus d'empreintes ni de clés à l'écran ; la médaille du lieu ouvre le suivant (window.ANCIEN_SUIVI : la ligne d'avant)
      ["medaille", trait('<circle cx="12" cy="14.5" r="6"/><path d="M8.5 3.5h3l1.5 5M15.5 3.5h-3"/>'), "<b>La médaille du lieu</b> · chaque sortie la fait avancer ; l'argent ouvre le lieu suivant. Tout se rejoue."],
    ].concat(   // R509 : les empreintes ouvrent les territoires (77_empreintes_territoires.js ; avant que le programme soit lu, la ligne est déjà là)
      typeof EMPREINTES_TERRITOIRES === "undefined" || EMPREINTES_TERRITOIRES
        ? [["empreintes", '<svg viewBox="0 0 24 24" aria-hidden="true" class="ej-patte"><ellipse cx="12" cy="15.5" rx="5" ry="6" fill="currentColor"/><circle cx="5.8" cy="7.5" r="2.3" fill="currentColor"/><circle cx="9.8" cy="4.6" r="2.3" fill="currentColor"/><circle cx="14.3" cy="4.6" r="2.3" fill="currentColor"/><circle cx="18.3" cy="7.5" r="2.3" fill="currentColor"/></svg>',
            "<b>Empreintes</b> · chaque partie vous en rapporte. Dépensez-les pour ouvrir de nouveaux territoires, dans l'ordre que vous voulez."]]
        : []);   // (le dessin de la clé est PICTO_CLE de 33_cles.js : test_carnet.py vérifie qu'ils sont pareils)
  },
  // R530 (46) : Territoires et Carnet ; la médaille et les empreintes s'expliquent quand on gagne les premières (84)
  htmlComment: function () {
    return BIENVENUE_TEXTES.lignesComment().slice(0, 2).map(function (l) { return '<li><span class="ej-picto ej-' + l[0] + '">' + l[1] + '</span><span class="ej-texte">' + l[2] + "</span></li>"; }).join("");
  },
};

// ---- R531 : l'essai de la rencontre (essai_rencontre.html → jeu.html?essai=arree) a sa propre sauvegarde ; la vraie partie n'est pas touchée
var ESSAI_RENCONTRE = /[?&]essai=arree\b/.test(location.search) || /\/essai_rencontre\.html$/.test(location.pathname);   // R531b : hors connexion, c'est le jeu qui répond à cette adresse
// ---- L'ouverture
var OUVERTURE_RAPIDE = { active: false, etape: null, attente: null, fichier: null, pret: false };
var PROGRAMME_PRET = false;   // vrai quand tout le programme est lu (26_ensemble.js s'en sert ; avant R418 : document.readyState)
(function () {
  "use strict";
  var ecran = document.getElementById("ecran-chargement");
  var modele = document.getElementById("fichiers-du-jeu");
  var EN_LIGNE = /^https?:$/.test(location.protocol);
  var ASSEMBLE = /[?&]assemble\b/.test(location.search) || (EN_LIGNE && !/[?&]sources\b/.test(location.search));
  var O = OUVERTURE_RAPIDE;
  var $ = function (id) { return document.getElementById(id); };
  const CLE_OUVERTURE = ESSAI_RENCONTRE ? "myriade-carnet-essai-rencontre" : "myriade-carnet";   // la sauvegarde (même clé que CLE_SAUVEGARDE, 02_progression.js)

  // ---------------------------------------------------------------- l'écran d'attente
  function attente(montrer) { if (!ecran) return; ecran.style.transition = ""; ecran.style.opacity = ""; ecran.style.display = montrer ? "" : "none"; }
  function effacerAttente() {   // R377 : en fondu, une fois les polices prêtes (1,2 s au plus), jamais plus de 2,5 s
    if (!ecran) return;
    var parti = false, partir = function () {
      if (parti) return; parti = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        ecran.style.transition = "opacity .2s"; ecran.style.opacity = "0";
        setTimeout(function () { if (ecran.className !== "rate") { ecran.remove(); ecran = null; } }, 220);   // comme avant R418 : il n'existe plus une fois le jeu prêt
      }); });
    };
    var polices = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([polices, new Promise(function (r) { setTimeout(r, 1200); })]).then(partir, partir);
    setTimeout(partir, 2500);
  }
  // R293 : un fichier n'est pas arrivé : l'écran d'attente le dit, calmement, avec « Réessayer » (la partie n'est pas touchée)
  function echec() {
    if (!ecran || ecran.className === "rate") return;
    attente(true);
    ecran.className = "rate"; ecran.setAttribute("role", "alert");
    ecran.querySelector("small").innerHTML = "Le jeu n'a pas pu se charger entièrement.<br>Vérifiez votre connexion, puis réessayez : votre partie n'est pas touchée.";
    var b = document.createElement("button"); b.type = "button"; b.textContent = "Réessayer"; b.onclick = function () { location.reload(); };
    ecran.appendChild(b);
  }

  // ---------------------------------------------------------------- la Bienvenue, avant le programme (nouveau joueur)
  function nouveauJoueurSansPartie() {
    if (ESSAI_RENCONTRE) return false;   // R531 : l'essai s'ouvre directement sur son lieu (85)
    try { return !localStorage.getItem(CLE_OUVERTURE); } catch (err) { return false; }
  }
  function prenomTape() { var c = $("prenom-bienvenue"); return c ? c.value : (O.prenom || ""); }
  function dessinerNom() {
    O.etape = "nom";
    $("etape-bienvenue").textContent = "Bienvenue · 1 / 3";
    $("titre-bienvenue").textContent = BIENVENUE_TEXTES.titreNom;
    $("texte-bienvenue").textContent = BIENVENUE_TEXTES.texteNom;
    var corps = $("corps-bienvenue"); corps.innerHTML = "";
    var bloc = document.createElement("label"); bloc.className = "prenom-bienvenue"; bloc.innerHTML = BIENVENUE_TEXTES.champNom;
    var champ = bloc.querySelector("input"); champ.value = O.prenom || "";
    champ.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); champ.blur(); suite(); } };
    corps.appendChild(bloc);
    var rep = document.createElement("p"); rep.className = "bienvenue-reprendre"; rep.innerHTML = BIENVENUE_TEXTES.reprendre("");
    var fichier = rep.querySelector("input");
    fichier.onchange = function () { if (fichier.files && fichier.files[0]) { O.fichier = fichier.files[0]; demander("fichier"); } };
    corps.appendChild(rep);
    $("retour-bienvenue").classList.add("cache");
    $("suite-bienvenue").textContent = "Continuer"; $("suite-bienvenue").disabled = false;
    var barre = $("barre"); barre.classList.add("cache"); barre.classList.remove("visite"); barre.inert = false;
  }
  function dessinerComment() {
    O.prenom = prenomTape(); O.etape = "comment";
    $("etape-bienvenue").textContent = "Bienvenue · 2 / 3";
    $("titre-bienvenue").textContent = BIENVENUE_TEXTES.titreComment;
    $("texte-bienvenue").textContent = "";
    var corps = $("corps-bienvenue"); corps.innerHTML = "";
    var zone = document.createElement("ol"); zone.className = "etapes-jeu r375"; zone.innerHTML = BIENVENUE_TEXTES.htmlComment();
    corps.appendChild(zone);
    $("retour-bienvenue").classList.remove("cache");
    $("suite-bienvenue").textContent = "Choisir mon territoire"; $("suite-bienvenue").disabled = false;
    var barre = $("barre"); barre.classList.remove("cache"); barre.classList.add("visite"); barre.inert = true;   // la barre de la visite (son compteur arrive avec le programme)
    window.scrollTo(0, 0);
  }
  // Les boutons, tant que le programme n'est pas là. « Continuer » mène à « Comment jouer » ; « Choisir mon territoire »
  //   et « Reprendre ma partie » attendent le programme (écran d'attente), puis il les fait.
  function suite() { if (O.etape === "nom") dessinerComment(); else demander("suite"); }
  function retour() { if (O.etape === "comment") { dessinerNom(); window.scrollTo(0, 0); } }
  function demander(quoi) {
    O.attente = quoi;
    if (O.pret) { prendreLaMain(); return; }
    if (ecran) { ecran.className = ""; attente(true); }
  }
  function poserBienvenueRapide() {
    O.active = true;
    ["vue-accueil", "vue-rencontre", "vue-encyclopedie", "vue-apropos", "vue-espece", "barre"].forEach(function (id) { var v = $(id); if (v) v.classList.add("cache"); });
    $("vue-bienvenue").classList.remove("cache");
    dessinerNom();
    $("suite-bienvenue").onclick = suite;
    $("retour-bienvenue").onclick = retour;
    attente(false);
  }
  O.essai = { nom: dessinerNom, comment: dessinerComment };   // pour test_carnet.py (comparer les deux dessins)
  // Le programme est là : il reprend la Bienvenue où en est le joueur (montrerBienvenue, suiteBienvenue : 10_premiere_visite.js)
  function prendreLaMain() {
    if (!O.active) return;
    O.active = false;
    var prenom = prenomTape(), haut = window.scrollY;
    if (O.etape === "nom" && !O.attente) {
      // le joueur est sur l'écran du nom, peut-être en train d'écrire : le programme prend l'écran tel qu'il est
      adopterBienvenueRapide($("prenom-bienvenue"));
      return;
    }
    montrerBienvenue();                                   // l'écran du nom, dessiné par le programme
    brouillon.prenom = prenom;
    if (O.attente === "fichier") {                        // « Reprendre ma partie » touché avant : on lit le fichier choisi
      afficherBienvenue();
      var message = document.querySelector("#corps-bienvenue .bienvenue-reprendre .apropos-erreur");
      lireSauvegarde(O.fichier, function (contenu) { fichierEnAttente = contenu; reprendrePartieDuFichier(); },
                     function (texte) { if (message) message.textContent = texte; });
    } else if (O.etape === "comment") {
      suiteBienvenue();                                   // « Comment jouer » (le prénom est noté, comme d'habitude)
      if (O.attente === "suite") suiteBienvenue();         // « Choisir mon territoire » touché avant : la carte
      else window.scrollTo(0, haut);                       // le joueur lisait : l'écran ne bouge pas
    } else afficherBienvenue();
    O.attente = null; O.fichier = null;
  }

  // ---------------------------------------------------------------- le chargement
  var liste = [].map.call(modele.content.querySelectorAll("script[src]"), function (s) { return s.getAttribute("src"); });
  var assemble = liste.filter(function (src) { return /^programme\.js(\?|$)/.test(src); })[0];
  if (!assemble) ASSEMBLE = false;
  var donnees = [], programme = [];
  liste.forEach(function (src) {
    if (/^programme\.js(\?|$)/.test(src)) return;
    var duProgramme = /^Programme\//.test(src) && !/^Programme\/00_chemins\.js/.test(src);
    (duProgramme ? programme : donnees).push(src);
  });
  if (ASSEMBLE) programme = [assemble];

  function lire(sources, fini) {   // dans l'ordre ; « fini(ok) » une fois le dernier lu
    var reste = sources.length, ok = true;
    if (!reste) { fini(true); return; }
    sources.forEach(function (src) {
      var s = document.createElement("script");
      s.src = src; s.async = false;
      s.onload = function () { if (--reste === 0) fini(ok && !window.FICHIER_MANQUANT); };
      s.onerror = function () { ok = false; window.FICHIER_MANQUANT = true; if (--reste === 0) fini(false); };
      document.body.appendChild(s);
    });
  }
  function toutEstLa() {
    return !window.FICHIER_MANQUANT && typeof ESPECES !== "undefined" && typeof QUESTIONS !== "undefined" && typeof sauvegarder === "function" && typeof montrer === "function";
  }
  function charger() {
    if (ASSEMBLE) {   // le programme commence à arriver en même temps que les données ; il n'est lu qu'une fois elles toutes là
      var l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = assemble; document.head.appendChild(l);
    }
    lire(donnees, function (ok) {
      if (!ok) { echec(); return; }
      lire(programme, function (ok2) {
        if (!ok2 || !toutEstLa()) { echec(); return; }
        PROGRAMME_PRET = true; O.pret = true;
        if (O.active) { try { prendreLaMain(); } catch (err) { /* la Bienvenue reste comme elle est */ } }
        // Le programme attend « la page est prête » (DOMContentLoaded, load) pour ses derniers réglages : la page l'était
        //   déjà, on le lui redit une fois (comme quand tous les fichiers étaient lus avant l'affichage).
        if (document.readyState !== "loading") document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
        if (document.readyState === "complete") window.dispatchEvent(new Event("load"));
        if (!O.attente) effacerAttente();
      });
    });
  }

  if (EN_LIGNE && nouveauJoueurSansPartie()) {
    poserBienvenueRapide();
    // Les données ne partent qu'une fois la Bienvenue entière à l'écran (polices et logo) : elles ne lui prennent pas le réseau
    var parti = false, partir = function () { if (!parti) { parti = true; charger(); } };
    requestAnimationFrame(function () {
      var polices = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      var logo = document.querySelector("#vue-bienvenue img");
      var image = logo && !logo.complete ? new Promise(function (r) { logo.addEventListener("load", r); logo.addEventListener("error", r); }) : Promise.resolve();
      Promise.all([polices, image]).then(partir, partir);
      setTimeout(partir, 2000);   // filet
    });
  } else {
    if (!EN_LIGNE && nouveauJoueurSansPartie()) poserBienvenueRapide();   // en double-clic, même Bienvenue (le chargement est immédiat)
    charger();
  }
})();
