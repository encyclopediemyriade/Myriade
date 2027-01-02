// ==================================================================
// 84. LE JEU ÉPURÉ (étape R530, 23/12/2026 ; retours d'Aubin du 23/12 au soir, notes 5 et 6 ; page de choix
//   https://claude.ai/artifact/FVZEdLbpwLD2kFnuGonJQK : « Épurer : tout enlever (1 à 46) » ; fiche verifications_code_23-12-soir.md)
//   Critère : une information ne s'écrit qu'une fois ; ce qui reste apprend quelque chose, ou aide à choisir quoi faire.
//   Deux moyens : ce qui se cache toujours est dans style.css (bloc « R530 », sous « html.epure ») ; ce qui dépend du moment
//   est ici. Chaque ligne porte le numéro de la proposition (1 à 46) ou la lettre de la note 5 (A à K).
//   Le défi du lieu est retiré (L) : il ne se propose plus nulle part. Rien n'est effacé dans la partie : empreintes, médailles
//   et animaux connus restent (suivi.defisLieu est gardé).
//   Retour en arrière : EPURE = false ; DEFI_DU_LIEU = true remet le défi seul.
// ==================================================================
let EPURE = true, DEFI_DU_LIEU = false;
function reglerEpure(oui) { EPURE = !!oui; document.documentElement.classList.toggle("epure", EPURE); }
reglerEpure(EPURE);
function reglerDefiDuLieu(oui) { DEFI_DU_LIEU = !!oui; }

(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return EPURE ? f.call(this, a, ...x) : a.apply(this, x); }; };
  const apres = (nom, id, f) => env(nom, function (a, ...x) { const r = a.apply(this, x), z = document.getElementById(id); if (z) f(z, ...x); return r; });
  const premierChoix = () => typeof premierChoixEnCours !== "undefined" && !!premierChoixEnCours;
  const sortiesJouees = () => Object.values((typeof suivi === "object" && suivi && suivi.sorties) || {}).reduce((n, s) => n + (Number(s && s.jouees) || 0), 0);

  // ---- L : le défi du lieu ----
  const defiOuvert = window.defiLieuOuvert;
  window.defiLieuOuvert = function (...x) { return DEFI_DU_LIEU ? defiOuvert.apply(this, x) : false; };
  // Tout est fait partout, « Tout de mémoire » compris : on repropose « De mémoire » (avant : le défi d'un lieu)
  env("revoirChemin", function (a, h) {
    const s = a.call(this, h); if (s || DEFI_DU_LIEU) return s;
    const l = []; for (const t of territoiresOuverts()) for (const x of expeditionsDe(t)) if (x.chapitre && !rctAncienne(x) && memoireOuverte(x) && "memoire|" + x.id !== ((h && h.sauf) || "")) l.push(x);
    l.sort((x, y) => hasardDuJour(x.id) - hasardDuJour(y.id));
    return l.length ? suiteMemoireChemin(l[0]) : null;
  });

  // ---- 1 : une seule page par territoire (la carte et ses lieux) ; l'ancienne page y ramène ----
  env("montrer", function (a, vue, ...x) {
    if (vue === "accueil" && !premierChoix() && typeof ouvrirAtlas === "function") {
      const t = territoireActif(); if (t) { ouvrirAtlas(t); window.scrollTo(0, 0); return; }
    }
    return a.call(this, vue, ...x);
  });
  env("dessinerAtlasTerritoire", function (a, zone, t, ...x) {
    const r = a.call(this, zone, t, ...x); if (!zone) return r;
    if (!premierChoix()) {
      const page = zone.querySelector(".at-page-terr:not(.at-vers-comment)");
      if (page) {
        const d = document.createElement("div"); d.className = "ep-emblemes"; d.innerHTML = emblemesApercu(t);
        const h = d.querySelector("h2"); if (h) h.textContent = `Ils font ${articleTerritoire(t) === "en" ? "la" : articleTerritoire(t)} ${t}`.replace("l' ", "l'");
        taRetirer(d, ".at-note"); page.replaceWith(d);
        d.querySelectorAll(".at-emb").forEach(b => b.onclick = () => { const e = especeParNom(b.dataset.nom); if (e && estReconnue(e)) ouvrirPageEspece(e); else if (e) afficherBulle(`Vous ${pe(e).la} rencontrerez ${dansTerritoire(t)}`); });   // R810 : plus de rencontre d'avant ; la même phrase que dans un territoire fermé
      }
    }
    // 34 : le nom, la jauge, « 8 / 9 sorties », l'animal du lieu
    zone.querySelectorAll(".at-lieu-ligne").forEach(b => {
      const etat = b.querySelector("b + small"), mots = b.querySelector(".bl-mots");
      if (etat && !/finale à jouer|prochain lieu|Site remarquable|\d+ sorties/.test(etat.textContent)) etat.remove();
      if (mots) mots.textContent = mots.textContent.replace(/ · (puis la finale|finale faite|puis le quizz|quizz joué)$/, "");
    });
    return r;
  });
  // 5 : plus de « Prochain territoire » choisi par le jeu ; il est dans la grille avec les autres
  let sansProchain = false;
  env("prochainTerritoire", function (a, ...x) { return sansProchain ? undefined : a.apply(this, x); });
  env("dessinerAtlasFrance", function (a, zone, ...x) {
    sansProchain = !premierChoix();
    try { const r = a.call(this, zone, ...x); if (zone && !premierChoix()) taRetirer(zone, ".et-ligne"); return r; } finally { sansProchain = false; }
  });

  // ---- 6 à 9 : l'Accueil ----
  env("blocRendezVous", a => taDom(a(), r => taRetirer(r, "#rdv-vide")));
  env("ligneEnCeMoment", (a, e, s) => { const l = a(e, s); return l && /au ralenti|à l'abri|^Visible /.test(l.texte) ? null : l; });

  apres("dessinerEnCeMomentMaison", "mai-moment", z => { if (z.classList.contains("cache")) z.innerHTML = ""; });   // plus rien à dire : rien d'une fois d'avant

  // ---- A à K, 10 à 13 : la page d'un lieu ----
  const cadenas = `<i class="ep-cad" aria-hidden="true">${typeof LOCK_SVG !== "undefined" ? LOCK_SVG : ""}</i>`;
  env("cheminDuLieu", (a, t, c, ...x) => taDom(a(t, c, ...x), r => {
    const plusieurs = milieuxLieu(t, c).length > 1;
    r.querySelectorAll(".chemin-arret").forEach(b => {
      const finie = b.classList.contains("finie"), fermee = b.classList.contains("fermee"), droite = b.querySelector(".chemin-droite");
      if (finie) taRetirer(b, ".chemin-presente");
      b.querySelectorAll(".chemin-info > small > span:not(.lieu-milieu)").forEach(n => n.remove());
      if (!plusieurs) taRetirer(b, ".chemin-info > small .lieu-milieu");
      b.querySelectorAll(".chemin-info > small").forEach(n => { if (!n.children.length && !n.textContent.trim()) n.remove(); });
      taRetirer(b, ".chemin-liens");
      if (droite) droite.innerHTML = finie ? `<span class="ep-lu">Terminée</span>` : fermee ? `${cadenas}<span class="ep-lu">Plus tard</span>` : "";
    });
    taRetirer(r, ".chemin-finale .jauge-jeu");
    r.querySelectorAll(".chemin-finale-corps > small:last-child").forEach(n => { if (/^Toutes les sorties/.test(n.textContent.trim())) n.remove(); });
  }));
  env("blocMedailleLieu", (a, ...x) => taDom(a(...x), r => {
    taRetirer(r, ".ml-finale, .sent-legende");
    r.querySelectorAll(".medaille-lieu > p").forEach(p => { if (/^Il ne reste que la finale/.test(taNet(p.textContent))) p.remove(); });
  }));
  apres("dessinerPageLieu", "vue-lieu", z => {
    z.querySelectorAll(".niv-lieu .tr-sous").forEach(n => { n.textContent = n.textContent.replace(/(^| · )lieu réel$/, ""); });
    z.querySelectorAll("#lieu-go > small").forEach(n => { if (/à rencontrer$|^Toutes les sorties sont faites$/.test(taNet(n.textContent))) n.remove(); });
  });
  // 24 et 25 : la fin de la finale
  env("dessinerPlancheFinale", function (a, z, ...x) {
    const r = a.call(this, z, ...x); if (!z) return r;
    const l = z.querySelector(".fl-lieu"); if (l && /^Lieu terminé/.test(taNet(l.textContent))) l.remove();
    taRetirer(z, ".fl-plus"); return r;
  });

  // ---- 2, 14 à 20, 22, 23, 26, 27, 30 : pendant une partie, et sa fin ----
  const ETIQ_VIDES = /^(Reconnaître|Question( \d+)?|Pour finir|Nouvelle rencontre|Ce qu'(il|elle) fait|S'entraîner ·.*|Le duel ·.*|Jouer avec vos animaux ·.*)$/;
  const partie = z => {
    if (!z) return;
    const S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
    z.querySelectorAll(".so-etiq").forEach(n => { if (ETIQ_VIDES.test(taNet(n.textContent))) n.remove(); });
    taRetirer(z, ".voix-sortie, .ar-compte, .qs-premiere, .sf-bilan, .sf-fin h1.so-nom, .tis-tisse > h2");
    if (z.querySelector(".sv-carnet")) taRetirer(z, "#so-carnet");
    if (sortiesJouees() > 0 && !(S && S.fin)) taRetirer(z, ".qq-consigne");
    const compte = z.querySelector(".tis-compte"); if (compte && compte.firstChild && compte.firstChild.nodeType === 3) compte.firstChild.remove();
    if (S && s && s.type === "lien") { if (!S.epPremierLien) S.epPremierLien = s; if (S.epPremierLien !== s) taRetirer(z, ".so-lien .so-aide"); }
    if (S && S.genre === "memoire" && S.fin) { taRetirer(z, ".pg-sert"); z.querySelectorAll(".pg-gains").forEach(n => { if (!n.children.length) n.remove(); }); }
    if (sortiesJouees() > 0) taRetirer(z, ".so-du .so-pied .so-aide");
    const saisie = z.querySelector(".so-saisie-lab");
    if (saisie && S && s) { if (!S.epPremiereSaisie) S.epPremiereSaisie = s; if (S.epPremiereSaisie !== s) { saisie.classList.add("ep-lu"); const c = z.querySelector("#so-saisie"); if (c && !c.placeholder) c.placeholder = "Son nom"; } }
    // 46 : la première sortie finie dit à quoi servent les empreintes (la médaille, elle, l'explique dans sa fête)
    const gain = z.querySelector(".et-gain"); if (gain && S && S.fin && sortiesJouees() === 1 && !gain.querySelector(".ep-empreintes")) gain.insertAdjacentHTML("beforeend", `<p class="ep-empreintes">Elles servent à ouvrir de nouveaux territoires.</p>`);
  };
  for (const nom of ["dessinerSortie", "dessinerEntrainement", "dessinerMenuEntrainement", "dessinerDuel"]) apres(nom, "vue-sortie", partie);
  apres("dessinerFinDuelSerie", "vue-sortie", (z, D) => {   // 38 : la série et le record ; « tour complet » reste dit
    const p = z.querySelector(".du-bons"), br = p && p.querySelector("br"); if (!p) return;
    partie(z);
    if (br) { while (p.firstChild !== br) p.firstChild.remove(); br.remove(); } else p.remove();
  });
  env("htmlFinSite", (a, S) => taDom(a(S), r => {
    const c = r.querySelector(".so-chiffres"), n = S.especesH.length, bien = S.premier.size, g = r.querySelector(".sh-gains");
    if (c) c.outerHTML = `<p class="so-sous ep-halte"><b>${bien} sur ${n}</b> reconnu${bien > 1 ? "es" : "e"}</p>`;
    if (g) { g.querySelectorAll("li").forEach(li => { if (!/Gardien/.test(li.textContent)) li.remove(); }); taRetirer(g, ".sh-gains-note"); if (!g.querySelector("li")) { const e = g.querySelector(".et-gain"); if (e) g.replaceWith(e); else g.remove(); } }
  }));
  // 21 : « Assez pour ouvrir… » : seulement l'annonce, une fois (77, annoncerEmpreintes)
  env("htmlGainEmpreintes", (a, gain) => String(a(gain)).replace(/<p class="et-assez">.*?<\/p>/, ""));
  // 46 : la toute première médaille explique la règle
  env("feter", function (a, f, ...x) {
    if (f && /medaille-fete/.test(f.visuel || "") && /bronze/i.test(f.titre || "") && sortiesJouees() <= 1) f = { ...f, detail: `Chaque ${typeof rctActif === "function" && lieuAffiche && rctActif(lieuAffiche.t, lieuAffiche.nom) ? "rencontre" : "sortie"} finie fait avancer cette médaille. À l'argent, le lieu suivant s'ouvre.` };
    return a.call(this, f, ...x);
  });

  // ---- 31 : la piste de l'espèce rare ----
  apres("dessinerPisteHabit", "piste-tresor", z => {
    taRetirer(z, ".pth-reste, .pth-annonce > small");
    z.querySelectorAll(".pt-titre b").forEach(n => { if (/^Repère \d/.test(n.textContent)) n.remove(); });
    z.querySelectorAll(".pth-etiq").forEach(n => { const m = /^Repère \d+ sur \d+ · (.+)$/.exec(taNet(n.textContent)); if (m) n.textContent = m[1].charAt(0).toUpperCase() + m[1].slice(1); });
  });

  // ---- 36 : le Carnet ----
  env("qsHtmlEntree", a => !rencontreOuverte() && qsOuvertes().length ? a() : "");

  // ---- 39 à 41 : la page d'un animal ----
  // (une rubrique fermée peut déjà porter des lignes apprises avant R525 : celle-là reste, avec ses lignes)
  env("pcBlocChapitres", (a, ...x) => taDom(a(...x), r => {
    const f = [...r.querySelectorAll(".pc-fermee")]; if (!f.length) return;
    const p = r.querySelector(".pc-attente"), m = p && /en (l[ae] \S+?)\.?$/.exec(taNet(p.textContent));
    const n = document.createElement("p"), dernier = r.querySelectorAll(".pc-rub"); n.className = "pc-attente ep-suite";
    taRetirer(r, ".pc-attente"); dernier[dernier.length - 1].after(n);
    f.forEach(z => { if (!z.querySelector(".pe-page")) z.remove(); });
    n.textContent = `${r.querySelector(".pc-rub") ? "La suite" : "Vous le saurez"} en ${m ? m[1] : "le retrouvant"}.`;
  }));
  env("rangLien", (a, lib, liste, cachee, ...x) => { const l = cachee ? liste : liste.filter(estVueFiche); return l.length ? a(lib, l, cachee, ...x) : ""; });
  env("blocTerritoires", (a, e) => territoiresDe(e).length < tousLesTerritoires().length ? a(e) : taDom(a(e), r => {
    const l = r.querySelectorAll(".pe-territoire"), t = r.querySelector(".pe-titre-presence"); if (!l.length) return;
    l[0].parentNode.remove(); if (t) t.textContent = "Partout en France";
  }));

  // ---- 42 : la roue du Profil ouvre les réglages eux-mêmes (la ligne « Réglages » du bas est partie) ----
  document.addEventListener("click", ev => {
    if (!EPURE || !(ev.target && ev.target.closest && ev.target.closest("#pg-apropos"))) return;
    setTimeout(() => { const r = document.getElementById("bloc-debloquer") || document.getElementById("ap-reglages"); if (r) r.scrollIntoView({ block: "start" }); }, 50);
  });

  // ---- Les règles du jeu : sans le défi du lieu ----
  env("partiesRegles", function (a, ...x) {
    const l = a.apply(this, x); if (!Array.isArray(l) || DEFI_DU_LIEU) return l;
    for (const p of l) if (Array.isArray(p[3])) p[3] = p[3].map(s => s.replace(" Puis le défi du lieu, facultatif.", "").replace("à la finale, au défi du lieu, de mémoire", "à la finale, de mémoire").replace("la finale du lieu cinq, le défi du lieu trois", "la finale du lieu cinq"));
    return l;
  });
})();
