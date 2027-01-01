// ==================================================================
// 51. LE TERRAIN « À L'ANCIENNE » DANS LE NOUVEL HABIT (étape R415, 11/12/2026 ; bloc G, Notion 62.15, 60.05, 60.06, 60.07, 60.04 ;
//   prompt_bloc_G_terrain.md ; maquettes https://claude.ai/artifact/YCHByLwRwXfYH7KaNrZV6U)
//   Choix d'Aubin : « Terrain · série 1 : 1A · 2A · 3B · 4A » (11/12, 21 h 26) ; 4C · 5A · 6A · 7A · 3A du 06/12 (19 h 14).
//   Critère (11/12, 13 h 55) : « En passant d'une sortie au site remarquable, à la piste du trésor ou à "La rencontrer", on ne
//   sent pas qu'on change de jeu : même papier, mêmes boutons, même façon de répondre et de voir ses gains. Sur chaque écran,
//   un seul bouton plein dit quoi faire maintenant. »
//   1. La page du site remarquable (1A, 5A) : la forme de la page d'un lieu (photo plein écran, fil d'Ariane, panneau vert
//      foncé) ; les cinq haltes en ronds reliés ; un seul bouton plein, vert : « Partir · Halte N ▶ » ; la sortie du jour
//      n'apparaît qu'une fois Gardien et le tour fini, à la place du bouton du tour ; « Pourquoi ce site ? » derrière un lien.
//   2. Une halte du tour (2A) et la sortie du jour : le moteur et l'habit de la sortie (45), genre « site » : une question par
//      espèce (pas sa photo entière quand une autre forme existe, R334), les questions du site, un lien d'un lieu à l'autre
//      ou une comparaison de chiffres ; une erreur expliquée, reposée plus loin ; la fin dit chaque gain et la suite.
//   3. La piste du trésor (3B, 6A, 7A) : la photo du lieu et le tracé en haut ; dessous, sur le papier de la sortie, les repères
//      en cartes, du plus flou au plus parlant ; au bout, « Quelle est l'espèce rare ? » parmi quatre noms, puis la révélation,
//      puis la rencontre courte, sans « Quelle est cette espèce ? ».
//   4. « La rencontrer » (4A) : la rencontre courte de la sortie, puis une question (genre « rencontre » de 45).
//   5. La finale (4C) : au plus 3 liens « Ce qu'il mange » par partie, jamais deux liens de la même sorte à la suite.
//   6. Le fondu de 0,2 s quand la page change (3A).
//   L'ancien moteur (Question N / 10, pts) reste dans le code, endormi : TERRAIN_HABIT_R415 = false le remet.
// ==================================================================
const MOTS_NOMBRES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"];
function enLettres(n, fem) { const m = MOTS_NOMBRES[n] || String(n); return fem && n === 1 ? "une" : m; }

// ==================================================================
// 1. LA PAGE DU SITE REMARQUABLE
// ==================================================================
if (typeof NIVEAUX_TERRAIN !== "undefined" && !NIVEAUX_TERRAIN.site) NIVEAUX_TERRAIN.site = { couleur: "#1F3A2F", nom: "Site", etiq: "Site remarquable" };
if (typeof ICONES_NIVEAU !== "undefined" && !ICONES_NIVEAU.site && ICONES_NIVEAU.lieu) ICONES_NIVEAU.site = ICONES_NIVEAU.lieu;
// La sortie du jour se montre-t-elle ? (5A : seulement une fois Gardien ET le tour fini ; un tour refait garde le tour seul)
function sortieDuJourVisible(t, tour) { return estGardien(t) && !!tour && tour.fini; }
function dessinerPageSiteHabit() {
  const zone = document.getElementById("vue-lieu"), { t } = lieuAffiche, r = siteRemarquable(t);
  if (!zone || !r) return;
  const tour = tourDuSite(t), noms = haltesDuSite(r), nH = tour.haltes.length, cours = halteEnCours(tour);
  const id = r.identite || {}, protection = id.protection ? String(id.protection) : "";
  const sous = [r.pays, protection].filter(Boolean).map(echapper).join(" · ");
  const jour = sortieDuJourVisible(t, tour);
  // les haltes : des ronds numérotés reliés par des pointillés (faites : ✓ ; en cours : pleine)
  const ronds = tour.haltes.map((h, i) => `<span class="sh-rond ${tour.faites[i] ? "fait" : i === cours ? "cours" : ""}" title="${echapper(noms[i] || "")}">${tour.faites[i] ? "✓" : i + 1}</span>`).join(`<span class="sh-trait" aria-hidden="true"></span>`);
  let etat, bouton, sousBouton = "";
  if (jour) {
    const s = sortieDuJour(t), n = s.noms.length;
    etat = `<span>Tour fait · <b>Gardien ${echapper(deTerritoire(t))}</b></span><span><b>${bienSues(t)}</b> sur ${especesDuSite(t).length} bien sues</span>`;
    bouton = n ? `<button class="couv-go" id="lieu-go" type="button"><b>${s.faite ? "Refaire la révision du jour" : "La révision du jour"} <span aria-hidden="true">▶</span></b><small>${n} espèce${n > 1 ? "s" : ""} à revoir aujourd'hui, avant de les oublier</small></button>` : "";
    sousBouton = `<button type="button" class="tr-lien sh-lien" id="site-refaire">Refaire le tour</button>`;
  } else {
    const k = cours === null ? nH : cours + 1;
    etat = nH ? `<span><b>Halte ${Math.min(k, nH)} sur ${nH}</b></span><span>Au bout : <b>Gardien du territoire</b></span>`
      : `<span>Au bout du tour : <b>Gardien du territoire</b></span>`;   // R465 : pas de « Halte 0 sur 0 » dans une partie neuve
    bouton = cours !== null ? `<button class="couv-go" id="lieu-go" type="button"><b>Partir · Halte ${cours + 1} <span aria-hidden="true">▶</span></b><small>${echapper(noms[cours] || "")}</small></button>` : "";
  }
  const phrase = !nH ? `Son tour s'ouvrira quand vous aurez rencontré des espèces de ce site : il servira à revoir ce que vous aurez appris.`   // R465
    : `Un tour de ${enLettres(nH, true)} halte${nH > 1 ? "s" : ""} pour revoir ce que vous avez appris ${typeof dansLeTerritoire === "function" ? dansLeTerritoire(t) : "dans ce territoire"}.`;
  const identite = blocIdentiteLieu(r);
  const carte = `<div class="tr-titre"><h1>${echapper(r.nom)}</h1>${sous ? `<span class="tr-sous">${sous}</span>` : ""}</div>
      <p class="sh-phrase">${phrase}</p>
      <div class="sh-ronds" aria-label="Les haltes du tour">${ronds}</div>
      <div class="tr-chiffres">${etat}</div>
      <div class="tr-jouer">${bouton}${identite ? `<button type="button" class="tr-lien sh-lien sh-vers-pourquoi" id="site-pourquoi">Pourquoi ce site ? <span aria-hidden="true">↓</span></button>` : ""}${sousBouton}</div>`;
  zone.innerHTML = `<div class="lieu-page site-page sh-page">
    ${pageTerrain({ niveau: "site", photo: r.photo, alt: r.nom, ariane: [{ k: "territoire", texte: t }, { k: "lieu", texte: r.nom }], carte })}
    ${identite ? `<section class="sh-pourquoi" id="sh-pourquoi"><h2>Pourquoi ce site ?</h2>${identite}</section>` : ""}</div>`;
  brancherAriane(zone, [versPageTerritoire]);
  const go = document.getElementById("lieu-go");
  if (go) go.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; lancerHalteSortie(t, jour ? "sortie" : cours); };
  const pq = document.getElementById("site-pourquoi");
  // R456 (F, notes 9 et 9a du 17/12) : « Pourquoi ce site ? » n'est plus caché, il suit le panneau ; le petit signe y fait défiler
  if (pq) pq.onclick = () => { const s = document.getElementById("sh-pourquoi"); if (!s) return; s.scrollIntoView({ block: "start", behavior: "smooth" }); };
  const re = document.getElementById("site-refaire"); if (re) re.onclick = () => { creerTour(t); dessinerPageSite(); window.scrollTo(0, 0); };
}

// ==================================================================
// 2. UNE HALTE DU TOUR, OU LA SORTIE DU JOUR, DANS LE MOTEUR DE LA SORTIE (genre « site »)
// ==================================================================
const SITE_SPECIAUX_MAX = 3;           // 2 questions du site, puis un lien d'un lieu à l'autre (sinon une comparaison de chiffres)
const FORMES_SITE = new Set(["silhouette", "cri", "repere", "trace", "laquelle"]);   // R334 : pas la photo entière quand une autre forme existe
function lancerHalteSortie(t, quoi) {
  const r = siteRemarquable(t);
  if (!r) return;
  let noms, nomHalte;
  if (quoi === "sortie") { noms = sortieDuJour(t).noms; nomHalte = "La révision du jour"; }
  else { const tour = tourDuSite(t); noms = tour.haltes[quoi] || []; nomHalte = haltesDuSite(r)[quoi] || `Halte ${quoi + 1}`; }
  const especes = noms.map(especeParNom).filter(e => e && entreAuSite(e) && jouableEnJeu(e));   // R333 ; l'ordre reste celui du tour (les moins bien connues d'abord)
  if (!especes.length) { afficherBulle("Rien à revoir pour l'instant"); return; }
  // Les questions propres au site (36, planHalte) : on garde les questions du site, le lien et les chiffres ; la reconnaissance
  //   « un cran au-dessus » est faite par les formes de la sortie (silhouette, cri, repère, trace, trois photos).
  const plan = typeof planHalte === "function" ? planHalte(t, especes) : null;
  const sp = plan ? plan.speciaux : [];
  const speciaux = sp.filter(s => s.type === "site").slice(0, 2);
  const autre = sp.find(s => s.type === "lien") || sp.find(s => s.type === "chiffres");
  if (autre) speciaux.push(autre);
  const etapes = especes.map(e => ({ type: "espece", e }));
  // une question du site toutes les deux espèces, jamais en premier
  speciaux.slice(0, SITE_SPECIAUX_MAX).forEach((s, i) => etapes.splice(Math.min(etapes.length, 2 + i * 3), 0, { type: "special", s }));
  const etapesH = typeof savoirSite === "function" ? savoirSite(t, etapes, especes, false) : etapes;   // R422 (6A) : une question de la halte devient une question de savoir (53)
  etapes.splice(0, etapes.length, ...etapesH);
  const carnet = especesDuSite(t).filter(e => estIdentifiee(e) && jouableEnJeu(e)).map(e => e.nom_courant);
  sortie = nouvellePartie("site", { t, nom: r.nom, titre: nomHalte, halte: quoi === "sortie" ? null : quoi, especesH: especes, aPoser: etapes,
    totalPlan: etapes.length, carnet, vues: especes.map(e => e.nom_courant), connues: new Set(especes.map(e => e.nom_courant)),
    noteLieu: cleLieuNote(t, r.nom), noteSorte: "S", qsiteVues: 0, qsiteJustes: 0 });
  montrer("sortie");
  sortieSuivante();
}
function prochaineSiteSortie(S) {
  const due = S.retours.findIndex(z => z.du <= S.n && (!z.e || peutVarier(S, z.e, true)));
  if (due >= 0) return retourSite(S, S.retours.splice(due, 1)[0]);
  const z = S.aPoser.shift();
  if (z) return z.type === "espece" ? composerQuestion(S, z.e, { formes: FORMES_SITE }) : z.type === "savoir" ? z.s : etapeSpeciale(S, z.s);   // R422 (53)
  if (S.retours.length) return retourSite(S, S.retours.shift());
  return null;
}
function retourSite(S, z) { return z.e ? composerQuestion(S, z.e, { retour: true }) : Object.assign({}, z.q, { retour: true, options: melangerOptions(z.q, S) }); }
function melangerOptions(q, S) {
  let l = q.options.slice();
  const k = (S.essaisQ = S.essaisQ || {})[q.cle] = ((S.essaisQ || {})[q.cle] || 0) + 1;
  if (k >= 3) { const bonne = l.find(o => o.bon), faux = l.filter(o => !o.bon); l = [bonne, faux[0]].filter(Boolean); }   // manquée deux fois : deux réponses
  return melanger(l);
}
// Une question propre au site, sous la forme d'une question de la sortie (type « qsite »)
function etapeSpeciale(S, s) {
  let q;
  if (s.type === "site") {
    q = { sorte: "site", etiq: "Le site", question: s.q.question, phrases: true, explication: s.q.explication, siteQ: s.q.id,
      options: [s.q.bonne, ...s.q.mauvaises].map(v => ({ v, bon: v === s.q.bonne })) };
  } else if (s.type === "lien") {
    const [la, lb] = s.lieux || [];
    q = { sorte: "lien", etiq: "D'un lieu à l'autre", question: FORMES_LIENS["Garde-manger"](s.e), montre: s.e, sujet: s.e,
      explication: `${s.explication}${la && lb ? ` Vous les avez rencontrés à deux endroits du territoire : ${la} et ${lb}.` : ""}`,
      options: [s.reponse, ...s.pieges].map(o => ({ v: o.nom_courant, bon: o === s.reponse, photo: photosQuestion(o)[0] || photoEsp(o) })) };
  } else {
    q = { sorte: "chiffres", etiq: "Leurs chiffres", question: s.z.question, explication: s.z.explication, sujet: s.e,
      options: s.z.choix.map(c => especeParNom(c.espece)).filter(Boolean).map(o => ({ v: o.nom_courant, bon: o === s.e, photo: photosQuestion(o)[0] || photoEsp(o) })) };
  }
  q.type = "qsite"; q.cle = "q" + (S.n + 1);
  q.options = melanger(q.options);
  return q;
}
function htmlQSite(S, s) {
  const rep = S.choisi !== null;
  const etat = (c, i) => !rep ? "" : c.bon ? " ok" : i === S.choisi ? " non" : " eteint";
  const haut = s.montre ? `<div class="so-deux">${rondLien(s.montre.nom_courant)}<span class="so-lien-trait" aria-hidden="true"></span><span class="so-rond moyen so-rond-q" aria-hidden="true">?</span></div>
      <div class="so-deux-noms"><span>${echapper(s.montre.nom_courant)}</span><span></span></div>` : "";
  const opts = s.options.some(o => o.photo)
    ? `<div class="so-lopts">${s.options.map((c, i) => `<button type="button" class="so-lopt${etat(c, i)}" data-i="${i}"${rep ? " disabled" : ""}><span class="so-rond">${c.photo ? `<img src="${c.photo}" alt="">` : ""}</span><span>${echapper(c.v)}</span></button>`).join("")}</div>`
    : `<div class="so-opts${s.phrases ? " phrases" : ""}">${s.options.map((c, i) => `<button type="button" class="so-opt${etat(c, i)}" data-i="${i}"${rep ? " disabled" : ""}>${echapper(c.v)}</button>`).join("")}</div>`;
  let fb = "";
  if (rep) {
    const bon = s.options[S.choisi] && s.options[S.choisi].bon, juste = s.options.find(o => o.bon);
    fb = `<div class="so-fb ${bon ? "ok" : "non"}"><p><b>${bon ? "C'est bien ça." : `La réponse : ${echapper(juste ? juste.v : "")}.`}</b> ${echapper(finCourt(s.explication || ""))}</p>${bon ? "" : `<small class="so-revient">Cette question reviendra un peu plus loin.</small>`}</div>`;
  }
  return `<div class="so-carte so-q"><div class="so-corps"><small class="so-etiq">${s.retour ? "Elle revient" : echapper(s.etiq)}</small>${haut}
    <h1 class="so-question">${echapper(s.question)}</h1>${opts}${fb}</div></div>`;
}
function repondreQSite(S, s, i) {
  const bon = !!(s.options[i] && s.options[i].bon);
  s.juste = bon;
  if (!s.retour) { S.qsiteVues++; if (bon) S.qsiteJustes++; }
  if (s.siteQ && !s.retour) { suivi.siteQVues = suivi.siteQVues || {}; suivi.siteQVues[s.siteQ] = (suivi.siteQVues[s.siteQ] || 0) + 1; }
  if (!bon) S.retours.push({ q: s, du: S.n + SORTIE_RETOUR_APRES });
  if (s.sujet && !bon) S.ratesSujets = (S.ratesSujets || new Set()).add(s.sujet.nom_courant);
  if (typeof jouerSon === "function") { try { jouerSon(bon ? "bonne" : "mauvaise"); } catch (e) { /* rien */ } }
  sauvegarder();
  dessinerSortie();
}
// La fin : la halte faite (ou la sortie du jour), les rappels espacés, Gardien au bout du tour
function terminerSiteSortie(S) {
  const t = S.t, r = siteRemarquable(t);
  S.fin = true;
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 900);
  // les rappels (17, noterRappels) : chaque espèce avance d'un palier, ou revient demain si elle a été manquée
  const rates = [...S.rates.keys(), ...S.apres.keys(), ...(S.ratesSujets || [])].map(nom => ({ nom }));
  noterRappels({ posees: S.especesH.map(e => e.nom_courant + "|site"), rates });
  S.gainsSite = [];
  S.chosesGain = typeof gainChosesTerrain === "function" ? gainChosesTerrain(t, null) : 0;   // R424 (2A) : +1 par chose nouvelle écrite sur une page ; ici, pour le territoire
  if (S.halte === null) {
    suivi.sortieDuJour = suivi.sortieDuJour || {};
    if (suivi.sortieDuJour[t]) suivi.sortieDuJour[t].faite = true;
  } else {
    const tour = tourDuSite(t);
    tour.faites[S.halte] = true;
    const suite = halteEnCours(tour);
    S.suiteHalte = suite;
    S.nbHaltes = tour.haltes.length; S.nbFaites = tour.faites.filter(Boolean).length;
    if (suite === null && !tour.fini) {
      tour.fini = true;
      const premier = !estGardien(t);
      suivi.gardien = suivi.gardien || {}; suivi.gardien[t] = true;
      S.gardien = true;
      if (premier) S.feteGardien = true;
    }
  }
  if (typeof noterFinChemin === "function") noterFinChemin("terrain");
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
  if (S.feteGardien) {
    const n = especesDuSite(t).length, premierLieu = (lieuxDe(t)[0] || {}).nom || "";
    setTimeout(() => feter({ etiquette: "Le tour du site est terminé", titre: `Gardien ${deTerritoire(t)}`, taille: "grande",
      photo: typeof photoFeteTerritoire === "function" ? photoFeteTerritoire(t) : "",
      detail: `${premierLieu ? `De ${premierLieu} à ${r.nom}, v` : "V"}ous avez rencontré les ${n} espèces du territoire et revu celles qui vous résistaient.`,
      son: "badge", visuel: `<div class="fete-visuel rang exp-fete">${PAS_SVG.repeat(3)}</div>` }), 300);
  }
}
function htmlFinSite(S) {
  const t = S.t, r = siteRemarquable(t), p = S.premier.size, a = S.apres.size, n = S.especesH.length;
  const ronds = S.especesH.map(e => `<span class="so-rond${S.apres.has(e.nom_courant) ? " apres" : ""}">${imgMini(photoEsp(e), e.nom_courant)}</span>`).join("");
  const lignes = [];
  if (S.halte !== null) {
    lignes.push(`<li><span>Le tour du site</span><b>${S.nbFaites} / ${S.nbHaltes}</b></li>`);
    if (S.gardien) lignes.push(`<li><span>${S.feteGardien ? "Vous devenez" : "Vous restez"} Gardien ${echapper(deTerritoire(t))}</span><b>✓</b></li>`);
  } else lignes.push(`<li><span>La révision du jour</span><b>✓</b></li>`);
  lignes.push(`<li><span>Espèces revues, pour la révision du jour</span><b>${n}</b></li>`);
  if (S.chosesGain) lignes.push(`<li class="pg-total"><span>${echapper(ligneChosesProg(S.chosesGain))}</span><b>+${S.chosesGain} empreinte${S.chosesGain > 1 ? "s" : ""} ${typeof PAS_SVG !== "undefined" ? PAS_SVG : ""}</b></li>`);
  const gains = `<div class="pg-gains sh-gains"><ul class="pg-lignes">${lignes.join("")}</ul>
      <p class="sh-gains-note">${S.chosesGain ? "Le tour du site lui-même ne rapporte pas d'empreintes" : "Le tour du site ne rapporte pas d'empreintes"} : au bout, vous devenez Gardien du territoire.</p></div>`;
  const etiq = S.halte === null ? "Sortie du jour · faite" : `Halte ${S.halte + 1} sur ${S.nbHaltes} · faite`;
  let pied;
  if (S.halte !== null && S.suiteHalte !== null && S.suiteHalte !== undefined) {
    const nomS = haltesDuSite(r)[S.suiteHalte] || "";
    pied = `<button type="button" class="so-btn ch-btn ch-btn-terrain" id="so-halte-suivante">Halte ${S.suiteHalte + 1} : ${echapper(nomS)} <span aria-hidden="true">▶</span></button>
      <button type="button" class="ch-retour" id="so-lieu">Retour au site</button>`;
  } else pied = htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: "Retour au site" });
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps">
      <small class="so-etiq">${etiq}</small><h1 class="so-nom">${echapper(S.titre)}</h1>
      <div class="so-ronds">${ronds}</div>
      <div class="so-chiffres"><span><b>${p}</b> reconnue${p > 1 ? "s" : ""} du premier coup</span><span><b>${a}</b> retrouvée${a > 1 ? "s" : ""} après une erreur</span>${S.qsiteVues ? `<span><b>${S.qsiteJustes}</b> sur ${S.qsiteVues} question${S.qsiteVues > 1 ? "s" : ""} du site du premier coup</span>` : ""}</div>
      ${typeof htmlDansCarnet === "function" ? htmlDansCarnet() : ""}${gains}</div></div></main>
    <footer class="so-pied">${pied}</footer>`;
}

// ==================================================================
// 4. « LA RENCONTRER » : LA RENCONTRE COURTE, PUIS UNE QUESTION (genre « rencontre » ; aussi au bout de la piste du trésor)
// ==================================================================
// « À retenir » et « Sur le terrain » : l'indice clé de la sortie (territoire où l'on est, sinon un autre) ; sans indice clé,
//   les données de la fiche : son premier repère (ou sa couleur), et son milieu avec son heure d'activité.
function indiceRencontre(e) {
  const i = indiceDe(e) || indiceDeAuBesoin(e);
  if (i && i.cle) return i;
  const rp = typeof reperesInterrogeables === "function" ? reperesInterrogeables(e)[0] : null;
  const cle = rp ? `${nomPartieRepere(rp.partie)} : ${minusculeTexte(rp.texte)}` : estRenseigne(e.couleur) && e.couleur !== "NA" ? e.couleur : "";
  const terrain = [estRenseigne(e.habitat) && e.habitat !== "NA" ? e.habitat : "", estRenseigne(e.activite) && e.activite !== "NA" ? minusculeTexte(e.activite) : ""].filter(Boolean).join(" · ");
  return { cle: finCourt(cle), terrain: finCourt(terrain), sosie: "", court: "", photos: [] };
}
function lancerRencontreDuJour(e) {
  if (!e) return;
  if (typeof ongletDepart !== "undefined") ongletDepart = "accueil";
  lancerRencontreCourte(e, { duJour: true });
}
function lancerRencontreCourte(e, o = {}) {
  if (!e) return;
  const T = o.tresor || null;
  const t = T ? T.territoire : (territoiresJeu(e).includes(territoireActif()) ? territoireActif() : (territoiresJeu(e)[0] || territoireActif()));
  const connue = estReconnue(e);
  const autres = melanger(especesDe(t).filter(o2 => o2 !== e && jouableEnJeu(o2) && o2.onglet === e.onglet));
  const carnet = especesDe(t).filter(o2 => o2 !== e && estIdentifiee(o2) && jouableEnJeu(o2) && o2.onglet === e.onglet).map(o2 => o2.nom_courant);   // des réponses de son monde
  const etapes = [];
  if (!connue || T) etapes.push({ type: "rencontre" });
  if (!T) etapes.push({ type: "question" });   // au bout de la piste, on vient de la deviner : pas de « Quelle est cette espèce ? »
  sortie = nouvellePartie("rencontre", { t, nom: T ? T.lieu : "", titre: e.nom_courant, e, tresor: T, duJour: !!o.duJour, dejaConnue: connue,
    aPoser: etapes, totalPlan: etapes.length, carnet, vues: [e.nom_courant], connues: new Set(connue ? [e.nom_courant] : []),
    x: { id: "", liste: autres.slice(0, 12) },
    noteLieu: T ? cleLieuNote(T.territoire, T.lieu) : "J:" + t, noteSorte: "R" });
  montrer("sortie");
  sortieSuivante();
}
function prochaineRencontreCourte(S) {
  const z = S.aPoser.shift();
  if (!z) return null;
  const e = S.e;
  if (z.type === "rencontre") return { type: "rencontre", e };
  // la question : après la rencontre, une autre photo (ou « Où est… ? ») ; déjà au carnet, une forme pas encore vue pour elle
  let formes = new Set(["photo", "laquelle"]);
  if (S.dejaConnue) {
    const vues = typeof formesVuesRetour === "function" ? formesVuesRetour(e) : new Set(["photo"]);
    const pasVues = formesPossibles(S, e, false).map(f => f.forme).filter(f => !vues.has(f));
    formes = pasVues.length ? new Set(pasVues) : new Set(formesPossibles(S, e, false).map(f => f.forme));
  } else S.essais[e.nom_courant] = Math.max(S.essais[e.nom_courant] || 0, 1);   // une autre photo que celle de la rencontre, s'il y en a une
  S.derniereForme = "";
  const q = composerQuestion(S, e, { formes });
  if (q.options.length < 2) return null;   // personne à qui la comparer (rare) : la rencontre suffit
  return q;
}
function terminerRencontreCourte(S) {
  S.fin = true;
  const e = S.e, nom = e.nom_courant;
  if (typeof presenterFamillesEnAttente === "function") setTimeout(presenterFamillesEnAttente, 900);
  S.lignes = [];
  if (!S.dejaConnue) S.lignes.push({ texte: `${typeof estNomMasculin === "function" && estNomMasculin(e) ? "Nouveau" : "Nouvelle"} dans votre carnet`, b: "✓" });
  if (S.tresor) S.lignes.push({ texte: `${motRare("Espèce rare", "Trésor")} ${typeof deLieu === "function" ? deLieu(S.tresor.lieu) : "de " + S.tresor.lieu} ${motRare("trouvée", "trouvé")}`, b: "✓" });
  if (S.duJour && typeof validerEspeceDuJour === "function") {
    // R468 (68.02, 18/12) : plus d'empreinte à l'écran (R431 : rien à récupérer sur l'Accueil ; le compte continue en coulisse)
    if (validerEspeceDuJour(nom, 1600)) S.lignes.push({ texte: "Espèce à l'honneur rencontrée", b: "✓" });
  }
  // la note de terrain : sûre d'exister, même si la question a été manquée
  if (typeof noterTerrain === "function") noterTerrain(e, S.noteLieu, S.noteSorte, { nouvelle: !S.dejaConnue });
  const h = typeof histoireEspece === "function" ? histoireEspece(e) : [];
  S.note = h.length ? h[h.length - 1].texte : "";
  sauvegarder();
  if (typeof afficherStats === "function") afficherStats();
  if (typeof verifierBadgesBientot === "function") verifierBadgesBientot();
}
function htmlFinRencontreCourte(S) {
  const e = S.e, q = S.faites.find(z => z.type === "question");
  const ph = photosQuestion(e)[0] || photoEsp(e);
  const resultat = !q ? "" : q.juste ? `<div class="so-fb ok"><p><b>${estNomMasculin(e) ? "Reconnu" : "Reconnue"} du premier coup.</b></p></div>`
    : `<div class="so-fb non"><p><b>La réponse vous a été montrée.</b> Rien n'est retiré : ${ilElle(e)} reviendra sur votre chemin.</p></div>`;
  const lignes = S.lignes.length ? `<div class="pg-gains"><ul class="pg-lignes">${S.lignes.map(z => `<li><span>${echapper(z.texte)}</span><b>${z.html ? z.b : echapper(z.b)}</b></li>`).join("")}</ul></div>` : "";
  const etiq = S.tresor ? motRare("L'espèce rare du lieu", "Le trésor du lieu") : S.duJour ? "À l'honneur" : "Rencontre";
  return `<main class="so-main"><div class="so-carte so-fin"><div class="so-corps">
      <small class="so-etiq">${etiq} · rencontre faite</small>
      <div class="rc-tete"><span class="so-rond moyen">${imgMini(ph, e.nom_courant)}</span><div><h1 class="so-nom">${echapper(e.nom_courant)}</h1><p class="so-latin">${echapper(e.nom_scientifique || "")}</p></div></div>
      ${resultat}${lignes}
      ${S.note ? `<div class="rc-note"><small>Écrit dans votre carnet</small><p>${echapper(S.note)}</p></div>` : ""}
      <button type="button" class="so-second" id="so-page">Voir sa page</button></div></div></main>
    <footer class="so-pied">${htmlPiedSuite(suiteFinSortie(S), { id: "so-lieu", texte: S.tresor ? "Retour au lieu" : "Retour à l'Accueil" })}</footer>`;
}

// ---- Les morceaux branchés dans 45 (en-tête, sortie, fin) ----
function teteTerrainHabit(S) {
  const total = S.totalPlan || 1, et = S.etape;
  const fini = z => z.type === "question" || z.type === "qsite" ? z === et ? S.choisi !== null : true : z !== et;   // une rencontre est faite quand on passe à la suite
  const faits = S.fin ? total : S.faites.filter(z => !z.retour && fini(z)).length;
  const ici = S.fin || !et || et.retour ? -1 : faits;
  const points = S.fin ? "" : `<div class="so-points" aria-hidden="true">${Array.from({ length: total }, (_, k) => `<i class="${k < faits ? "fait" : k === ici ? "ici" : ""}"></i>`).join("")}</div>`;
  if (S.genre === "site") {
    const r = siteRemarquable(S.t), nH = S.halte === null ? 0 : tourDuSite(S.t, false).haltes.length;
    return { titre: S.halte === null ? "La révision du jour" : `Halte ${S.halte + 1} sur ${nH}`, sous: S.halte === null ? echapper(r ? r.nom : "") : echapper(S.titre), points };   // le nom de la halte en petite ligne (il ne tenait pas à côté du numéro)
  }
  return { titre: S.tresor ? motRare("L'espèce rare du lieu", "Le trésor du lieu") : S.duJour ? "À l'honneur" : "Rencontre", sous: S.tresor ? `${echapper(S.tresor.lieu)} · ${echapper(S.t)}` : echapper(S.t), points };
}
function quitterTerrainHabit(S) {
  if (S.genre === "site") { ouvrirSite(S.t); return true; }
  if (S.genre === "rencontre") {
    if (S.tresor) { ouvrirLieu(S.tresor.territoire, S.tresor.lieu); window.scrollTo(0, 0); return true; }
    montrer("maison"); window.scrollTo(0, 0); return true;
  }
  return false;
}
function brancherFinTerrainHabit(S) {
  const h = document.getElementById("so-halte-suivante");
  if (h && S.genre === "site") { h.onclick = ev => { if (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev)) return; lancerHalteSortie(S.t, S.suiteHalte); }; h.focus({ preventScroll: true }); }
  const p = document.getElementById("so-page");
  if (p && S.e) p.onclick = () => { sortie = null; ouvrirPageEspece(S.e); };
}

// ==================================================================
// 3. LA PISTE DU TRÉSOR (3B, 6A, 7A)
//   Les repères, du plus flou au plus parlant : où elle vit (milieu, heure, hiver), ce qu'elle laisse (la trace), son
//   empreinte, son cri, puis à quoi elle ressemble (l'indice qui ouvrait la piste avant R415, le plus parlant : il passe à la fin).
//   L'annonce garde un indice flou : son grand groupe (« Parmi les amphibiens »). Un repère manquant est sauté.
// ==================================================================
const NOMS_REPERE_PISTE = { indices: "où elle vit", trace: "ce qu'elle laisse", conduite: "ce qu'elle fait", empreinte: "son empreinte", cri: "son cri", portrait: "à quoi elle ressemble" };
function etapesPisteHabit(T, e) {
  const p = (T && T.piste) || {}, l = [];
  if (p.milieu || p.activite || p.hiver) l.push("indices");
  if (p.trace) l.push("trace");
  if (p.conduite) l.push("conduite");   // R450 : ce que fait l'espèce, un comportement qu'on peut observer (rarete_contenu.xlsx, onglet pistes)
  if (p.empreinte && fichierEmpreinte(e) !== "NA") l.push("empreinte");
  if (p.cri && fichierSon(e) !== "NA") l.push("cri");
  if (texteTresor(e).indice) l.push("portrait");
  return l;
}
// L'hiver, dit de « l'espèce rare » (elle) : jamais le genre du nom, qui le soufflerait
function lignesIndicesPiste(T) {
  const p = T.piste || {};
  const hiver = { "reste actif": "Elle reste active", "s'endort ou ralentit": "Elle s'endort ou ralentit", "part de la région": "Elle quitte la région", "en partie": "Une partie quitte la région" }[String(p.hiver || "").toLowerCase()];
  return [p.milieu && ["Son milieu", p.milieu], p.activite && ["Quand", p.activite], hiver && ["L'hiver", hiver]].filter(Boolean);
}
function texteRepere(P, quoi) {   // le texte d'un repère, en une ligne (sans le dessin ni le son)
  if (quoi === "indices") return lignesIndicesPiste(P.T).map(([a, b]) => `${a} : ${minusculeTexte(b)}`).join(" · ");
  if (quoi === "trace") return `Une trace : ${minR288(String(P.T.piste.trace).replace(/\.$/, ""))}`;
  if (quoi === "conduite") return String(P.T.piste.conduite).replace(/\.$/, "");
  if (quoi === "empreinte") { const tx = EMPREINTES[cleEmpreinte(P.e)]; return `Une empreinte${tx && tx.texte ? ` : ${tx.texte}` : ""}`; }
  if (quoi === "cri") { const s = typeof SONS !== "undefined" && SONS[cleEmpreinte(P.e)]; return s && s.texte ? `Un cri : on entend ${s.texte}` : "Un cri, tout près d'ici"; }
  return String(texteTresor(P.e).indice || "").replace(/\.$/, "");
}
// R441 (note 9c du 16/12) : un repère déjà lu, replié, s'écrit en entier, en deux lignes au plus : sans les mots que son grand écran vient de dire
function texteRepereReplie(P, quoi) {
  if (quoi === "indices") return majuscule(lignesIndicesPiste(P.T).map(([a, b]) => a === "L'hiver" ? `l'hiver, ${minusculeTexte(b)}` : minusculeTexte(b)).join(" · "));
  return quoi === "empreinte" ? texteRepere(P, quoi).replace(/^Une empreinte : /, "Empreinte : ") : texteRepere(P, quoi);
}
function htmlRepereGrand(P, k) {
  const quoi = P.etapes[k], n = P.etapes.length;
  const etiq = `Repère ${k + 1} sur ${n} · ${NOMS_REPERE_PISTE[quoi]}`;
  let corps;
  if (quoi === "indices") corps = `<dl class="pth-indices">${lignesIndicesPiste(P.T).map(([a, b]) => `<div><dt>${a}</dt><dd>${echapper(b)}</dd></div>`).join("")}</dl>`;
  else if (quoi === "empreinte") {
    const dessin = typeof dessinEmpreinte === "function" ? dessinEmpreinte(P.e, 84, 84).html : `<img src="${fichierEmpreinte(P.e)}" alt="">`;
    const tx = EMPREINTES[cleEmpreinte(P.e)];
    corps = `<div class="pth-dessin-l"><span class="pth-dessin">${dessin}</span><p>Une empreinte${tx && tx.texte ? ` : ${echapper(tx.texte)}` : ""}.</p></div>`;
  } else if (quoi === "cri") {
    const s = typeof SONS !== "undefined" && SONS[cleEmpreinte(P.e)];
    corps = `<p>Un cri, tout près d'ici.</p><button type="button" class="pth-ecouter" id="pt-ecouter"><span aria-hidden="true">▶</span> Écouter</button>`
      + (s && s.texte ? `<p class="pth-entendu cache" id="pt-entendu">On entend ${echapper(s.texte)}.</p>` : "");
  } else corps = `<p>${echapper(finCourt(texteRepere(P, quoi)))}</p>`;
  return `<div class="pth-carte ici"><small class="pth-etiq">${etiq}</small>${corps}</div>`;
}
function svgPiste(P, k, fin) {
  const n = P.etapes.length + 1;   // les repères, puis le « ? » au bout
  const arrets = Array.from({ length: n }, (_, j) => POINTS_PISTE[n === 1 ? 5 : Math.round(j * 5 / (n - 1))]);
  const d = "M" + POINTS_PISTE.map(p => p.join(" ")).join(" L");
  const jusque = fin ? 5 : Math.round(k * 5 / (n - 1));
  const fait = "M" + POINTS_PISTE.slice(0, jusque + 1).map(p => p.join(" ")).join(" L");
  const ronds = arrets.slice(0, -1).map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="${!fin && j === k ? 12 : 8}" class="pt-arret${fin || j < k ? " fait" : j === k ? " ici" : ""}"/>`).join("");
  const [cx, cy] = arrets[n - 1];
  return `<svg class="pt-chemin" viewBox="0 0 340 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path d="${d}" class="pt-trace-tout"/><path d="${fait}" class="pt-trace-fait"/>${ronds}
      <circle cx="${cx}" cy="${cy}" r="${fin ? 22 : 16}" class="pt-coin${fin ? " pth-coin-fin" : ""}"/><text x="${cx}" y="${cy + 7}" class="pth-q" text-anchor="middle">?</text></svg>`;
}
// Les quatre noms de la devinette : l'espèce rare et trois de son monde (même grand groupe ; même territoire, même petite famille
//   et même milieu d'abord ; des rares d'abord ; deux au plus de la même petite famille), jamais un de ses sosies, jamais une espèce dont un repère dit le nom
//   R539 (25/12/2026) : quand un repère nomme un groupe (« un serpent », « un crapaud », « des sabots »…), les noms de ce groupe d'abord ;
//   les autres, que le repère élimine d'avance, ne servent que s'il n'y a pas assez d'espèces.
const nomEn = (o, r) => r.test(o.nom_courant), SERPENTS = /^(Vipère|Couleuvre|Coronelle)/;
const GROUPES_REPERES = [
  [/\bserpent\b|sans aucune patte/i, o => nomEn(o, SERPENTS)],
  [/queue entre les pattes/i, o => o.ordre === "Squamates" && !nomEn(o, SERPENTS) && !nomEn(o, /^(Orvet|Seps)/)],
  [/carapace/i, o => o.onglet !== "Reptiles" || o.ordre === "Tortues"],
  [/\bcrapaud\b/i, o => nomEn(o, /^(Crapaud|Alyte|Sonneur|Pélobate|Pélodyte|Discoglosse)/)],
  [/longue trace de queue/i, o => o.ordre === "Urodèles"],
  [/\brapace\b/i, o => ["Accipitriformes", "Falconiformes", "Strigiformes"].includes(o.ordre)],
  [/\b(échassier|héron)\b/i, o => ["Pélécaniformes", "Ciconiiformes", "Phénicoptériformes"].includes(o.ordre) || nomEn(o, /^Grue/)],
  [/\bpassereau\b/i, o => o.ordre === "Passériformes"],
  [/tambourinage|deux doigts vers l'avant et deux/i, o => o.ordre === "Piciformes"],
  [/oiseau (de mer|marin)|au ras des vagues/i, o => ["Charadriiformes", "Procellariiformes", "Suliformes"].includes(o.ordre)],
  [/libellule|demoiselle|peaux vides des larves/i, o => o.ordre === "Odonates"],
  [/\bfélin\b/i, o => nomEn(o, /^(Lynx|Chat)/)],
  [/petit carnivore/i, o => o.ordre === "Carnivores" && !nomEn(o, /^(Lynx|Loup|Ours|Phoque)/)],
  [/(quatre|cinq|gros) .*doigts/i, o => !/sabot/i.test(o.empreinte || "")],
];
function groupesDits(textes) { return GROUPES_REPERES.filter(([r]) => textes.some(x => r.test(x))).map(([, f]) => f); }
function choixDevinette(P) {
  const e = P.e, t = P.T.territoire;
  // R419 : le pronom « elle » des repères (« L'hiver : elle reste active ») n'est pas un morceau de nom (sittelle, tourterelle, hirondelle…)
  const textes = P.etapes.map(q => texteRepere(P, q)).concat(texteTresor(e).indice || "").map(x => String(x).replace(/\belles?\b/gi, " "));
  const sosies = new Set((typeof sosiesDe === "function" ? sosiesDe(e) : []).map(o => o.nom_courant));
  const i = indiceDeAuBesoin(e); if (i && i.sosie) sosies.add(i.sosie);
  const apart = o => ["Chiroptères", "Cétacés"].includes(o.ordre);   // chauves-souris et cétacés : jamais mêlés aux autres mammifères
  const ok = o => o !== e && o.nom_courant !== e.nom_courant && jouableEnJeu(o) && o.onglet === e.onglet && !sosies.has(o.nom_courant)
    && (apart(o) || apart(e) ? o.ordre === e.ordre : true)
    && !textes.some(x => x && texteDitNom(x, o));
  const score = o => (territoiresJeu(o).includes(t) ? 4 : 0) + (o.ordre === e.ordre ? 3 : 0) + (o.milieu_principal === e.milieu_principal ? 3 : 0) + (estRare(o) ? 2 : 0) + Math.random() * 2;   // même petite famille, même milieu
  const pris = [], ordres = {}, dits = groupesDits(textes), mot1 = o => o.nom_courant.split(" ")[0];
  const l = ESPECES.filter(ok).map(o => ({ o, s: score(o) })).sort((a, b) => b.s - a.s).map(z => z.o), bons = dits.length ? l.filter(o => dits.every(f => f(o))) : [];
  const prendre = (liste, parOrdre, memeMot) => { for (const o of liste) {
    if (pris.length >= 3) break;
    if (pris.includes(o) || (parOrdre && !apart(e) && (ordres[o.ordre] || 0) >= 2)) continue;   // pas trois mauvaises réponses de la même petite famille
    if (!memeMot && pris.some(p => mot1(p) === mot1(o) && mot1(p) !== mot1(e))) continue;
    pris.push(o); ordres[o.ordre] = (ordres[o.ordre] || 0) + 1;
  } };
  prendre(bons, true); prendre(bons); prendre(bons, false, true); prendre(l, true);
  return melanger([e, ...pris]);
}
// R464 (18/12/2026, retours du 17/12 au soir, bloc N, choix 6A) : au bout de la piste, on réessaie jusqu'à trouver.
//   Chaque erreur ajoute un dernier repère, au-dessus des noms (R539) : sa photo d'abord, puis son cri (s'il n'était pas déjà un repère) ; ensuite, plus
//   rien de neuf, on choisit parmi les noms restants. TRESOR_REESSAYER = false : la fin d'avant (une réponse, juste ou fausse).
function reperesEnPlus(P) {
  const l = [];
  if (estRenseigne(P.e.photo)) l.push("photo");
  if (!P.etapes.includes("cri") && typeof SONS !== "undefined" && SONS[cleEmpreinte(P.e)]) l.push("cri");
  return l.slice(0, (P.rates || []).length);
}
function htmlReperesEnPlus(P) {   // R539 : au-dessus des noms ; la photo prend la place qui reste
  return reperesEnPlus(P).map(q => q === "photo"
    ? `<button type="button" class="pth-plus pth-plus-ph" id="pt-plus-photo" aria-label="La photo de l'espèce rare : la voir en grand">${imgEntiere(P.e.photo, "")}</button>`
    : `<button type="button" class="pth-plus pth-ecouter" id="pt-ecouter"><span aria-hidden="true">▶</span> Écouter son cri</button>`).join("");
}
function dessinerPisteHabit() {
  const z = document.getElementById("piste-tresor"), P = piste;
  if (!z || !P) return;
  const n = P.etapes.length, k = P.i, fin = k >= n;
  z.classList.add("habit"); z.classList.remove("au-coin");
  const tete = `<div class="pt-haut"><img class="pt-photo" src="${srcEcran(P.c.photo)}" alt="" onerror="if (this.src.includes('/moy/')) this.src='${P.c.photo}';">
      <div class="pt-voile" aria-hidden="true"></div>${svgPiste(P, k, fin)}
      <button type="button" class="pt-retour" id="pt-retour">← Retour au lieu</button>
      <div class="pt-titre"><small>${motRare("Sur la piste de l'espèce rare", "La piste du trésor")}</small><b>${fin ? "Au bout de la piste" : `Repère ${k + 1} sur ${n}`}</b></div></div>`;
  let bas;
  if (!fin) {
    const annonce = k === 0 ? `<div class="pth-annonce"><small>${motRare("L'espèce rare du lieu", "Le trésor du lieu · espèce rare")}</small><b>Une espèce rare se cache ici.</b><span>Parmi les ${echapper(minuscule(classeDe(P.e).nom))}. Suivez ses repères.</span></div>` : "";
    const vus = P.etapes.slice(0, k).map((q, j) => `<div class="pth-vu"><small aria-label="Repère ${j + 1}">${j + 1}</small><span${texteRepereReplie(P, q).length > 84 ? ` class="long"` : ""}>${echapper(texteRepereReplie(P, q))}</span></div>`).join("");
    const reste = n - k - 1;
    const ligne = reste > 0 ? `Encore ${enLettres(reste)} repère${reste > 1 ? "s" : ""}, puis vous devinerez qui se cache ici.` : "C'était le dernier repère : à vous de deviner qui se cache ici.";
    bas = `<div class="pth-bas">${annonce}${vus}${htmlRepereGrand(P, k)}<p class="pth-reste">${ligne}</p></div>
      <div class="pth-pied"><button type="button" class="pt-suite pth-btn" id="pt-suite">${reste > 0 ? "Repère suivant" : "Au bout de la piste"} <span aria-hidden="true">▶</span></button></div>`;
  } else {
    P.choix = P.choix || choixDevinette(P);
    P.rates = P.rates || [];
    const rep = P.choisi !== undefined && P.choisi !== null;
    // R464 (N, 6A) : une erreur éteint le nom choisi, un dernier repère s'ajoute, on choisit à nouveau ; jamais de rouge
    //   R539 : après une erreur, les noms essayés quittent l'écran, seul le dernier repère reste écrit, la photo passe au-dessus des noms :
    //   tout tient sans défiler (.serre)
    const etat = o => rep ? (o === P.e ? " ok" : " eteint") : "", serre = reperesEnPlus(P).length > 0;   // sans photo ni cri à montrer (la grande mulette), les repères restent tous écrits
    const rappel = P.etapes.map((q, j) => serre && j < n - 1 ? "" : `<li${j === n - 1 ? ` class="fort"` : ""}>${echapper(finCourt(texteRepere(P, q)))}</li>`).join("");
    const juste = rep && P.choix[P.choisi] === P.e;
    const fb = rep ? `<div class="pth-fb ${juste ? "ok" : "non"}"><b>${juste ? `C'est bien ${echapper(leNom(P.e))}.` : `C'était ${echapper(leNom(P.e))}.`}</b> ${juste ? (P.rates.length ? "Le dernier repère vous a mis sur la voie." : "Vous avez lu la piste jusqu'au bout.") : `Les repères menaient ${estNomMasculin(P.e) ? "à lui : vous le" : "à elle : vous la"} découvrez maintenant.`}</div>` : "";
    bas = `<div class="pth-bas"><div class="pth-carte pth-devine"><small class="pth-etiq">Au bout de la piste</small><h1>Quelle est l'espèce rare ?</h1>
        <ul class="pth-rappel">${rappel}</ul>
        ${htmlReperesEnPlus(P)}<div class="pth-opts">${P.choix.map((o, i) => P.rates.includes(i) ? "" : `<button type="button" class="pth-opt${etat(o)}" data-i="${i}"${rep ? " disabled" : ""}>${echapper(o.nom_courant)}</button>`).join("")}</div>${fb}</div></div>
      <div class="pth-pied">${rep ? `<button type="button" class="pt-suite pth-btn" id="pt-suite">${motRare("Découvrir l'espèce rare", "Découvrir le trésor")} <span aria-hidden="true">▶</span></button>` : `<p class="pth-aide">${serre ? "Regardez ce dernier repère, puis choisissez à nouveau." : P.rates.length ? "Choisissez à nouveau parmi les noms qui restent." : "Touchez votre réponse"}</p>`}</div>`;
  }
  z.classList.toggle("serre", fin && !!P.rates && reperesEnPlus(P).length > 0);
  z.innerHTML = tete + bas;
  // R447 (17/12) : au bout de la piste, la photo laisse sa place si les repères et les quatre noms débordent (130 px au moins)
  if (fin && !z.classList.contains("serre")) { const ht = z.querySelector(".pt-haut"), b = z.querySelector(".pth-bas"), trop = b.scrollHeight - b.clientHeight;
    if (trop > 0) { const v = Math.max(130, ht.offsetHeight - trop - 2); ht.style.minHeight = "0"; ht.style.height = v + "px"; } }
  z.querySelector("#pt-retour").onclick = fermerPisteTresor;
  z.querySelectorAll(".pth-opt[data-i]").forEach(b => b.onclick = () => {
    if (!piste || piste.choisi !== undefined && piste.choisi !== null) return;
    const i = Number(b.dataset.i), ok = piste.choix[i] === piste.e;
    if (!ok) {   // R464 : pas de son de mauvaise réponse ; le nom s'éteint, un repère s'ajoute
      piste.rates = piste.rates || []; if (!piste.rates.includes(i)) piste.rates.push(i);
      if (piste.son) try { piste.son.pause(); } catch (err) { /* rien */ }
      dessinerPisteHabit();
      z.querySelector(".pth-bas").scrollTop = 0;
      return;
    }
    piste.choisi = i;
    if (typeof jouerSon === "function") { try { jouerSon(ok ? "bonne" : "mauvaise"); } catch (err) { /* rien */ } }
    dessinerPisteHabit();
    const bas = z.querySelector(".pth-bas"), fb = z.querySelector(".pth-fb"); if (bas && fb) bas.scrollTop = bas.scrollHeight;
  });
  const suite = z.querySelector("#pt-suite");
  if (suite) suite.onclick = ev => {
    if (!piste || (typeof toucherTropRapproche === "function" && toucherTropRapproche(ev))) return;
    if (piste.son) try { piste.son.pause(); } catch (err) { /* rien */ }
    if (piste.i >= piste.etapes.length) { const T = piste.T; fermerPisteTresor(); ouvrirRevelationTresor(T, "arrivee"); return; }
    piste.i++; dessinerPisteHabit();
    const bas = z.querySelector(".pth-bas"); if (bas) { const c = bas.querySelector(".pth-carte.ici, .pth-devine"); if (c) bas.scrollTop = Math.max(0, c.offsetTop - 60); }
  };
  const ph = z.querySelector("#pt-plus-photo");
  if (ph) ph.onclick = () => agrandirPhotos([{ src: piste.e.photo, legende: "" }], 0);
  const ec = z.querySelector("#pt-ecouter");
  if (ec) ec.onclick = () => {
    try { if (!piste.son) piste.son = new Audio(fichierSon(piste.e)); piste.son.currentTime = 0; const pr = piste.son.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (err) { /* pas de son : tant pis */ }
    const t = z.querySelector("#pt-entendu"); if (t) t.classList.remove("cache");
    ec.classList.add("joue");
  };
  if (suite && !("ontouchstart" in window)) suite.focus({ preventScroll: true });
}

// ==================================================================
// 5. LA FINALE (4C du 06/12) : au plus 3 liens « Ce qu'il mange » sur une partie, jamais deux liens de la même sorte à la
//   suite. Le plafond cède si la partie tomberait sous LIENS_MIN_FINALE liens. Les liens laissés de côté sont d'abord des liens
//   déjà trouvés ; ils reviendront à une autre partie (le tirage est mêlé à chaque fois).
// ==================================================================
const FINALE_NOURRITURE_MAX = 3;
function ordonnerLiensFinale(liens) {
  let l = liens.slice();
  const nourr = z => z.l && z.l.role === "Garde-manger";
  const gm = l.filter(nourr);
  if (gm.length > FINALE_NOURRITURE_MAX) {
    const enTrop = Math.min(gm.length - FINALE_NOURRITURE_MAX, Math.max(0, l.length - LIENS_MIN_FINALE));
    const retirer = gm.slice().sort((a, b) => (lienTrouve(b.l) ? 1 : 0) - (lienTrouve(a.l) ? 1 : 0)).slice(0, enTrop);
    l = l.filter(z => !retirer.includes(z));
  }
  // jamais deux de la même sorte à la suite : on prend à chaque fois une sorte différente de la précédente, la plus nombreuse d'abord
  const res = [];
  while (l.length) {
    const avant = res.length ? res[res.length - 1].l.role : null;
    const compte = {}; l.forEach(z => compte[z.l.role] = (compte[z.l.role] || 0) + 1);
    const possibles = l.filter(z => z.l.role !== avant);
    const pick = (possibles.length ? possibles : l).slice().sort((a, b) => compte[b.l.role] - compte[a.l.role])[0];
    res.push(pick); l.splice(l.indexOf(pick), 1);
  }
  return res;
}

// ==================================================================
// 6. LE FONDU ENTRE LES PAGES (3A du 06/12) : critère « Changer d'écran se sent sans se remarquer : moins d'un quart de seconde,
//   sans à-coup, rien de plus lent qu'aujourd'hui. » La nouvelle page apparaît en 0,2 s (opacité seule) ; rien ne bouge, rien
//   n'attend : un toucher pendant le fondu compte tout de suite. La barre du bas et le compteur du haut ne sont pas dans la page :
//   ils ne bougent pas. Rien si « réduire les animations » ; rien à l'intérieur d'une partie (montrer n'y est pas appelé).
// ==================================================================
const VUES_FONDU = { jouer: "vue-rencontre" };
function fonduPage(vue) {
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = document.getElementById(VUES_FONDU[vue] || "vue-" + vue);
    if (!el || el.classList.contains("cache")) return;
    el.classList.remove("fondu-page");
    void el.offsetWidth;   // relance l'animation si la même page est remontrée (un autre lieu)
    el.classList.add("fondu-page");
  } catch (err) { /* rien : la page s'affiche comme avant */ }
}
document.addEventListener("animationend", ev => { if (ev.target && ev.target.classList && ev.animationName === "fondu-page") ev.target.classList.remove("fondu-page"); });
