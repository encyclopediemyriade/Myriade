// 37_simplifier.js — Chantier « Simplifier les questions » : deux modes, deux portes, les liens dans la finale.
// Une partie du programme du jeu, chargée par jeu.html dans l'ordre des numéros.

// ==================================================================
// Étape R337 (27/11/2026, onglet Code ; choix d'Aubin du 27/11, série 2 « Critère ✓ · 1B · 2A · 3A · 4A · 5A · 6A · 7A · 8A » ;
//   fiche claude/reprise_simplifier_questions.md) — la STRUCTURE, premier des trois temps du chantier.
//   Critère : « Le joueur comprend en quelques secondes ce qu'il fait : dans une expédition, il découvre les espèces ou se teste
//   sur elles, selon le mode qu'il a choisi ; dans la finale du lieu, il relie les espèces entre elles. Chaque erreur est
//   expliquée, on ne perd jamais ce qu'on a gagné, et chaque question apprend ou fait revoir une chose vraie. »
//
//   • Deux modes : « decouverte » (par défaut) et « naturaliste » (suivi.modeJeu).
//       Découverte  : une seule porte, « Découvrir » ; les Rencontres valident l'expédition (règle d'avant pour l'étape 1).
//       Naturaliste : deux portes ; « Découvrir » sert à apprendre, seul « Me tester » réussi valide l'expédition (2A).
//   • Plus d'étape « Leurs liens », plus d'Approfondir, plus de Reliez ni de « Un lien du lieu » dans l'expédition :
//     une expédition validée compte pour ses deux étapes d'avant (empreintes de fin d'expédition, finale du lieu, médaille).
//   • Rien ne recule : une expédition finie le reste ; en passant en Naturaliste, les expéditions déjà validées sont notées
//     (suivi.valideesAvantNaturaliste) et le restent.
//   • Derrière un interrupteur : SIMPLIFIER_EN_LIGNE = false tant que le chantier n'est pas fini. Pour l'essayer : mode testeur
//     (5 touches sur le numéro de version), puis « Pour tester » › « Nouvelle formule » dans les Réglages. Les joueurs ne voient
//     rien changer.
//   À venir : R338 (Me tester « brut mais juste » en Naturaliste, 3A ; les questions de fond, 6A), le petit bilan de la
//   Découverte (1B), la nouvelle finale (5A, maquettes), le choix du mode à la première visite (4A), la page Jeux (7A),
//   « Une chose de plus » et la nouveauté mise en avant (8A).
// ==================================================================
const SIMPLIFIER_EN_LIGNE = false;                        // true = la nouvelle formule pour tous les joueurs
const CLE_SIMPLIFIE = CLE_SAUVEGARDE + "-simplifie";      // (cet appareil) « oui » = la nouvelle formule, pour essayer
const MODES_JEU = ["decouverte", "naturaliste"];
const NOMS_MODES = { decouverte: "Découverte", naturaliste: "Naturaliste" };

let simplifieCache = null;
function jeuSimplifie() {
  if (SIMPLIFIER_EN_LIGNE) return true;
  if (simplifieCache === null) { try { simplifieCache = localStorage.getItem(CLE_SIMPLIFIE) === "oui"; } catch (e) { simplifieCache = false; } }
  return simplifieCache;
}
function modeJeu() { return suivi && MODES_JEU.includes(suivi.modeJeu) ? suivi.modeJeu : "decouverte"; }
function modeNaturaliste() { return jeuSimplifie() && modeJeu() === "naturaliste"; }

// Changer de mode : rien ne recule (les expéditions déjà validées le restent)
function choisirModeJeu(m) {
  if (!suivi || !MODES_JEU.includes(m)) return;
  if (m === "naturaliste" && modeJeu() !== "naturaliste") {
    const garde = suivi.valideesAvantNaturaliste = suivi.valideesAvantNaturaliste || {};
    for (const t of tousLesTerritoires()) for (const x of expeditionsDe(t)) if (etapeFinieAncienne(x, 1)) garde[x.id] = 1;
  }
  suivi.modeJeu = m;
  sauvegarder();
}

// Une expédition est-elle validée ? (remplace les étapes 1 et 2 dans la nouvelle formule)
function expeditionValidee(x) {
  if (modeJeu() !== "naturaliste") return etapeFinieAncienne(x, 1);
  const st = typeof etatDefiExp === "function" ? etatDefiExp(x) : null;
  return !!(st && st.reussi) || !!(suivi && suivi.valideesAvantNaturaliste && suivi.valideesAvantNaturaliste[x.id]);
}
// Toutes les espèces rencontrées, sans que l'expédition soit validée (Naturaliste seulement)
function rencontreesSansTest(x) { return modeNaturaliste() && !expeditionValidee(x) && etapeFinieAncienne(x, 1); }

// ---- Les portes de l'expédition, selon le mode (remplace portesEtape1 dans la nouvelle formule) ----
//   En Naturaliste, « Me tester » est la porte pleine (c'est elle qui valide) ; une porte seule : pas de « ou » (style.css, bloc R337).
function porteTesterPleine(titre, texte, bas, role) { return porteTester(titre, texte, bas, role).replace('class="dfx-p tester"', 'class="dfx-p tester pleine"'); }
function portesEtape1Simple(x) {
  const n = x.liste.length, av = avanceeEtape(x, 1), st = etatDefiExp(x), nat = modeNaturaliste();
  const gain = `<small class="dfx-gain">+${gainEtape(x, 1)} ${PAS_SVG} · 1 par espèce</small>`;
  const reste = n - av.faites;
  const tete = `<div class="etiq-jeu">${nat ? "Mode Naturaliste" : "Mode Découverte"}</div>`;
  const annonceTest = `${nbQuestionsDefi(x)} questions, ${permisesDefiAnnonce(x)} erreurs permises. Chaque erreur est expliquée.`;
  if (defiEnPause(x)) {                     // un test mis de côté se reprend, dans les deux modes (rien ne recule)
    const s = suivi.defisEnCours[x.id], total = s.questions.length, faites = s.questions.filter(q => q.c).length;
    return `<div class="dfx-portes encours">${tete}
        <div class="dfx-encours"><div class="dfx-encours-haut"><b>Me tester · en cours</b><small>${faites} sur ${total}</small></div>
          <i class="jauge-jeu"><b style="width:${Math.round(100 * faites / Math.max(1, total))}%"></b></i>
          <button class="cdo-suivant" data-porte="reprendre">Reprendre le test</button></div>
        <button class="dfx-plutot" data-porte="decouvrir">${PICTO_DECOUVRIR}Découvrir plutôt</button>${gain}</div>`;
  }
  if (nat && rencontreesSansTest(x)) {      // Naturaliste : tout est rencontré, le test valide
    return `<div class="dfx-portes">${tete}
        <p class="dfx-bandeau">Vous avez rencontré les ${n} espèces. ${st && st.dernier && !st.reussi ? `Dernier test : <b>${st.dernier.bons} sur ${st.dernier.total}</b>. ` : ""}Le test valide l'expédition.</p>
        <div class="dfx-deux-portes une">${porteTesterPleine("Me tester", annonceTest, `Environ ${minutesDefi(nbQuestionsDefi(x))} min`, "Pour valider")}</div>${gain}</div>`;
  }
  const commencees = av.faites > 0 || x.liste.some(e => estTentee(x, e));
  if (commencees && !(st && st.dernier && !st.reussi)) {   // Rencontres en cours
    const p = especeAConnaitre(x);
    const prochaine = !p ? (aRattraper(x).length ? `À revoir : ${texteARevoir(x)}` : "")
      : especeFaite(p, 1) ? `À revoir ici : ${especesARevoirIci(x).length} espèce${especesARevoirIci(x).length > 1 ? "s" : ""} déjà rencontrée${especesARevoirIci(x).length > 1 ? "s" : ""} ailleurs`
      : `Prochaine rencontre : ${estIdentifiee(p) ? echapper(p.nom_courant) : "une espèce inconnue"}`;
    const vign = p && !especeFaite(p, 1) ? `<span class="dfx-vign${estIdentifiee(p) ? "" : " inconnue"}"><img src="${photoMini(photoEsp(p))}" alt=""></span>` : "";
    return `<div class="dfx-portes encours">${tete}
        <div class="dfx-encours"><div class="dfx-encours-haut"><b>Découvrir · en cours</b><small>${av.faites} sur ${n}</small></div>
          <i class="jauge-jeu"><b style="width:${Math.round(100 * av.faites / n)}%"></b></i>
          ${prochaine ? `<div class="dfx-prochaine">${vign}<span>${prochaine}</span></div>` : ""}
          <button class="cdo-suivant" data-porte="decouvrir">Continuer les Rencontres</button></div>
        ${nat ? `<button class="dfx-plutot" data-porte="tester">${PICTO_TESTER}Passer le test maintenant</button>
        <small class="dfx-note">En mode Naturaliste, c'est le test qui valide l'expédition.</small>` : ""}${gain}</div>`;
  }
  if (nat) {   // R340 (critère « Partir ») : le test en grand, « découvrir d'abord » en simple lien dessous
    const rate = st && st.dernier && !st.reussi;
    const dernier = rate ? `<p class="dfx-bandeau">Dernier test : <b>${st.dernier.bons} sur ${st.dernier.total}</b>. Retentez-le, ou rencontrez d'abord les espèces.</p>` : "";
    return `<div class="dfx-portes">${tete}${dernier || `<p class="dfx-phrase">Le test valide l'expédition.</p>`}
        <div class="dfx-deux-portes une">${porteTesterPleine(rate ? "Retenter le test" : "Me tester", annonceTest, `Environ ${minutesDefi(nbQuestionsDefi(x))} min`, "Pour valider")}</div>
        <button type="button" class="dfx-lien-decouvrir" data-porte="decouvrir"><span>${rate ? "ou rencontrer les espèces" : "ou découvrir d'abord les espèces"}</span><small>${minutesRencontres(reste || n)} min · ne valide pas l'expédition</small></button>${gain}</div>`;
  }
  return `<div class="dfx-portes">${tete}
      <button type="button" class="dfx-partir" data-porte="decouvrir">Partir à la rencontre des ${n} espèces ▶<small>Une à une : sa carte, sa vie · ${minutesRencontres(reste || n)} min, en une ou plusieurs fois</small></button>${gain}</div>`;
}

// ---- Naturaliste : la dernière Rencontre faite, l'expédition attend le test ----
function finRencontresNaturaliste(x, s, gagnees, zone) {
  zone.innerHTML = `<div class="exp-fin"><div class="exp-fin-pas">${dessinGain(x)}</div>
      <div class="exp-fin-texte"><b>Les ${x.liste.length} espèces rencontrées.</b>${gagnees ? ` +${gagnees} empreinte${gagnees > 1 ? "s" : ""}.` : ""} En mode Naturaliste, le test valide l'expédition.</div>
      <button class="ac-bouton" id="exp-fin-ecran-r">Voir l'expédition</button></div>${blocFinLieu(x, gagnees)}`;
  document.getElementById("exp-fin-ecran-r").onclick = () => { session = null; ouvrirExpedition(x); };
  const principal = document.getElementById("bouton-rejouer");
  principal.textContent = "Me tester ▶";
  principal.onclick = () => { session = null; lancerDefiExp(x); };
  document.getElementById("bouton-fin-accueil").classList.add("cache");
  if (gagnees) { setTimeout(() => afficherBulle(`+${gagnees} empreinte${gagnees > 1 ? "s" : ""}`), 600); verifierOuverture(); }
}

// ---- « Pour tester » (mode testeur) : essayer la nouvelle formule sur cet appareil ----
function htmlPourTesterSimplifie() {
  if (SIMPLIFIER_EN_LIGNE) return "";
  const on = jeuSimplifie(), m = modeJeu();
  const bouton = (cle, titre, sous, actif) => `<button class="bouton-apropos${actif ? " actif" : ""}" type="button" data-simplifie="${cle}" aria-pressed="${actif ? "true" : "false"}">${titre}<small>${sous}</small></button>`;
  return `<div class="apropos-pour-tester" id="pour-tester-simplifie"><h3>Nouvelle formule (en cours)</h3>
    <p><small>Deux modes, les expéditions sans « Leurs liens » ni Approfondir. Sur cet appareil seulement ; votre partie est gardée telle quelle.</small></p>
    <div class="apt-boutons">${bouton("off", "Formule actuelle", "comme les joueurs", !on)}
      ${bouton("decouverte", "Mode Découverte", "on découvre", on && m === "decouverte")}
      ${bouton("naturaliste", "Mode Naturaliste", "le test valide", on && m === "naturaliste")}</div></div>`;
}
function brancherPourTesterSimplifie() {
  document.querySelectorAll("#pour-tester-simplifie [data-simplifie]").forEach(b => b.onclick = () => {
    const c = b.dataset.simplifie;
    try { if (c === "off") localStorage.removeItem(CLE_SIMPLIFIE); else localStorage.setItem(CLE_SIMPLIFIE, "oui"); } catch (e) { afficherBulle("Le navigateur refuse d'enregistrer"); return; }
    simplifieCache = null;
    if (c !== "off") choisirModeJeu(c);
    afficherBulle(c === "off" ? "Formule actuelle" : `Nouvelle formule · mode ${NOMS_MODES[c]}`);
    if (typeof dessinerActionsAPropos === "function") dessinerActionsAPropos();
  });
}

// ==================================================================
// Étape R338 (27/11/2026, soir ; choix d'Aubin « Partir · série 1 : Critère ✓ · A », artefact « Myriade · Partir en expédition »)
//   Critère : « Depuis la page du lieu, le joueur part en un toucher. En Naturaliste, ce qui valide l'expédition se voit tout de
//   suite ; découvrir d'abord reste possible, sans attirer l'œil. Ce qui ne sert pas au choix ne s'affiche pas avant de jouer. »
//   A : plus de page avant de jouer. Le bouton du lieu et chaque étape du chemin lancent la partie ; la page de l'expédition
//   reste pour après (revoir les espèces, leurs fiches, rejouer), et par le petit lien « Voir l'expédition » du chemin.
//   • Découverte : « Partir » (puis « Continuer ») lance les Rencontres.
//   • Naturaliste : « Me tester » lance le test, « ou découvrir d'abord » en petit dessous ; des Rencontres commencées :
//     « Continuer », « ou passer le test » dessous.
//   • Un test mis de côté : « Reprendre le test ». Une expédition validée : la page de l'expédition, comme avant.
// ==================================================================
function partirExp(x) {
  if (!x || expeditionValidee(x)) return null;
  if (typeof defiEnPause === "function" && defiEnPause(x)) return { texte: "Reprendre le test", action: () => reprendreDefiExp(x) };
  const commencees = avanceeEtape(x, 1).faites > 0 || x.liste.some(e => estTentee(x, e));
  const rencontres = () => lancerExpedition(x, 1), test = () => lancerDefiExp(x);
  if (!modeNaturaliste()) return { texte: commencees ? "Continuer" : "Partir", action: rencontres };
  if (commencees && !rencontreesSansTest(x)) return { texte: "Continuer", action: rencontres, lien: { texte: "ou passer le test", action: test } };
  return { texte: "Me tester", test: true, action: test, lien: rencontreesSansTest(x) ? null : { texte: "ou découvrir d'abord les espèces", action: rencontres } };
}
function partirOuVoir(x) { const s = partirExp(x); if (s) s.action(); else ouvrirExpedition(x); }
// Sur une étape du chemin : la pastille de l'action (étape à suivre) et les petits liens
function actionsArretSimple(x, prochaine) {
  const s = partirExp(x);
  if (!s) return "";
  return `${prochaine ? `<span class="chemin-partir${s.test ? " test" : ""}">${s.texte} ▶</span>` : ""}`
    + `<span class="chemin-liens">${prochaine && s.lien ? `<span class="chemin-lien" data-lien="1">${s.lien.texte.replace(" les espèces", "")}</span>` : ""}<span class="chemin-lien" data-voir="1">Voir l'expédition</span></span>`;
}
function clicArretSimple(ev, x) {
  if (ev.target.closest("[data-voir]")) { ouvrirExpedition(x); return; }
  const s = partirExp(x);
  if (ev.target.closest("[data-lien]") && s && s.lien) { s.lien.action(); return; }
  partirOuVoir(x);
}

// ==================================================================
// Étape R339 (27/11/2026, nuit ; demande d'Aubin : « aligner les autres entrées » après R338)
//   Toutes les entrées vers une expédition « avant de jouer » partent d'un toucher dans la nouvelle formule, comme le lieu :
//   « Expédition suivante » (fin d'expédition et « Et maintenant ? »), la grille « Vos expéditions » du territoire, les
//   Défis du moment (« Commencer… », « Finir… »), la piste du trésor (fiche d'une espèce), les expéditions de la Révision du
//   lieu. Une expédition validée ouvre toujours sa page (pour après). Formule actuelle : rien ne change.
// ==================================================================
// Étape R340 (28/11/2026, matin ; capture d'Aubin de la page d'une expédition après un test raté, en Naturaliste) :
//   la page de l'expédition suit le même critère que « Partir » (R338) quand elle s'affiche encore (après une partie,
//   « Voir l'expédition ») : en Naturaliste, le test en grand (« Retenter le test » après un test raté) et « ou découvrir
//   d'abord les espèces » en simple lien ; en Découverte, un seul bouton « Partir à la rencontre des N espèces ▶ ».
//   La grande carte de l'Accueil « Votre aventure continue ici · Reprendre ▶ » lance la partie (comme la flèche du bandeau) ;
//   « Votre aventure commence ici · Entrer dans le lieu ▶ » ouvre toujours la page du lieu.
function allerExpedition(x) {
  if (!x) return;
  if (jeuSimplifie()) partirOuVoir(x); else ouvrirExpedition(x);
}
