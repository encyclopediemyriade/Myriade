// ==================================================================
// 83. LES TEXTES ALLÉGÉS (étape R529, 23/12/2026 ; retours d'Aubin du 23/12, notes 1 à 4 ; page de choix
//   https://claude.ai/artifact/3ohzsaoWgasEeMVj9Qfz4u, « 1A » à « 9A » ; fiche verifications_code_23-12.md)
//   Critère : « Chaque texte apprend quelque chose sur un animal, ou aide à choisir quoi faire. Une même information ne s'écrit
//     qu'une fois. »
//   • L'Accueil (notes 1a à 1c) : la carte de la suite dit le lieu, sans la sortie ni son nombre d'espèces ; plus de « Ensuite : … »
//     ni de « Choisir autre chose » (l'onglet Territoires y mène) ; « Retrouvailles » sans « Une question chacun · deux minutes ».
//   • 1 « Touchez votre réponse » : seulement tant qu'aucune sortie n'est finie.
//   • 2 Un animal nouveau : son indice est dit une fois, dans « À retenir » ; plus de « Nouvelle page dans votre carnet » (le petit
//     bruit du collage reste).
//   • 3 Vrai ou faux : l'explication ne recopie plus la phrase encore affichée au-dessus.
//   • 4 L'arrivée d'une sortie : le titre et le lieu une seule fois, sur la carte (la bande du haut n'a plus que sa flèche).
//   • 5 La fin d'une partie, et l'énigme (note 2) : « +9 empreintes », sans le total ; la médaille gagnée n'est plus dite deux fois.
//   • 6 La page d'un lieu : le compte des sorties une seule fois ; la phrase d'une sortie se lit quand elle s'ouvre.
//   • 7 La page d'un animal : une seule phrase sous les rubriques fermées ; les lieux pas encore ouverts ne sont plus listés
//     (sauf si aucun n'est ouvert).
//   • 8 Les territoires : pas de compte pour un territoire pas encore commencé.
//   • 9 « En ce moment » : plus de « Visible tout l'hiver. » ; jamais deux fois la même phrase ; un seul animal suffit.
//   Les noms « À l'honneur » et « Retrouvailles » (10A, 11A) sont écrits directement dans leurs fichiers (05, 06, 07, 12, 15…).
//   Rien n'est écrit dans la sauvegarde. Retour en arrière : TEXTES_ALLEGES = false (les textes d'avant ; pas les noms).
// ==================================================================
let TEXTES_ALLEGES = true;
function reglerTextesAlleges(oui) { TEXTES_ALLEGES = !!oui; }

function taNet(t) { return String(t || "").replace(/[\u00a0\u202f\s]+/g, " ").trim(); }
function taCle(t) { return taNet(t).toLowerCase().replace(/[^a-zà-ÿœæ0-9]+/g, " ").trim(); }
// Retouche un morceau de page écrit en texte, et le rend en texte
function taDom(html, f) {
  if (typeof html !== "string" || !html) return html;
  const m = document.createElement("template");
  m.innerHTML = html; f(m.content);
  return m.innerHTML;
}
function taRetirer(r, sel) { r.querySelectorAll(sel).forEach(n => n.remove()); }
function taPremiereSortie() { return !Object.values((typeof suivi === "object" && suivi && suivi.sorties) || {}).some(s => s && Number(s.jouees) > 0); }

(function () {
  const env = (nom, f) => { const a = window[nom]; if (typeof a === "function") window[nom] = function (...x) { return TEXTES_ALLEGES ? f.call(this, a, ...x) : a.apply(this, x); }; };

  // ---- L'Accueil ----
  env("htmlCarteSuite", (a, s) => {
    const h = a(s);
    return s && passeParLeLieu(s) ? taDom(h, r => taRetirer(r, ".ch-sous")) : h;
  });
  env("blocSuiteAccueil", a => taDom(a(), r => {
    taRetirer(r, ".ch-ensuite, .ch-autre");
    const d = r.querySelector(".ch-dessous"); if (d && !d.children.length) d.remove();
  }));
  env("blocRendezVous", a => taDom(a(), r => taRetirer(r, "button.rdv-carte .rdv-sous")));

  // ---- 1. « Touchez votre réponse » ----
  const consigne = zone => {
    if (!zone || taPremiereSortie()) return;
    zone.querySelectorAll(".so-aide").forEach(p => {
      if (taNet(p.textContent) !== "Touchez votre réponse") return;
      if (p.parentNode.classList.contains("so-pied")) p.outerHTML = `<span class="so-pied-vide"></span>`; else p.remove();
    });
  };
  env("dessinerSortie", function (a, ...x) {
    const r = a.apply(this, x), zone = document.getElementById("vue-sortie"), S = typeof sortie !== "undefined" ? sortie : null, s = S && S.etape;
    consigne(zone);
    // 2 : le bruit du collage, sans sa ligne (71, sensGestes)
    if (s && s.type === "fiche" && s.nouvellePage && !s._sensColle && typeof GESTES_CARNET !== "undefined" && GESTES_CARNET && typeof jouerSonBois === "function") {
      s._sensColle = true; jouerSonBois("collage", 250);
    }
    return r;
  });
  env("dessinerEntrainement", function (a, ...x) { const r = a.apply(this, x); consigne(document.getElementById("vue-sortie")); return r; });

  // ---- 2. Un animal nouveau : l'indice une seule fois ----
  env("lignePageNouvelle", () => "");
  env("htmlDecouverte", (a, S, s) => {
    const l = s && s.ligne, meme = l && typeof sfRetenir === "function" && taCle(l) === taCle(sfRetenir(s.e));
    return meme ? a(S, { ...s, ligne: "" }) : a(S, s);
  });

  // ---- 3. Vrai ou faux : jamais un fait déjà écrit à l'écran (71 l'ajoutait sous une erreur sans explication) ----
  env("sensFaitDe", (a, e) => {
    const f = a(e), zone = document.getElementById("vue-sortie"), ecran = zone ? taCle(zone.textContent) : "";
    return f && ecran.includes(taCle(f)) ? "" : f;
  });

  // ---- 4. L'arrivée d'une sortie ----
  env("htmlArrivee", (a, S) => taDom(a(S), r => {
    const p = r.querySelector(".ar-compte"); if (p) p.textContent = p.textContent.replace(/ · (toutes nouvelles|nouvelle) pour vous$/, "");
  }));
  env("dessinerEcranCalme", function (a, S, s, ...x) {
    const r = a.call(this, S, s, ...x);
    if (s && s.type === "arrivee") document.querySelectorAll("#vue-sortie .so-arrivee .so-tete > *:not(#so-quitter)").forEach(n => { n.style.visibility = "hidden"; });
    return r;
  });

  // ---- 5. La fin d'une partie ----
  env("htmlGainEmpreintes", (a, gain) => String(a(gain)).replace(/ · Vous en avez <b>[^<]*<\/b>\./, ""));
  env("htmlFinSortieFaits", (a, S) => taDom(a(S), r => taRetirer(r, ".sf-score small")));
  env("htmlSertProg", (a, ...x) => taDom(a(...x), r => {
    const p = r.querySelector(".pg-lieu > p"), b = p && p.querySelector("b");
    if (!b || !/ atteinte$/.test(taNet(b.textContent))) return;
    const suivant = p.querySelectorAll("b")[1];
    if (suivant) p.innerHTML = `<b>${suivant.innerHTML}</b> s'ouvre.`; else p.remove();   // la fête de la médaille le dit déjà
  }));
  env("feter", function (a, f, ...x) {
    return a.call(this, f && f.visuel && /medaille-fete/.test(f.visuel) && /^Encore .* pour l'argent/.test(f.detail || "") ? { ...f, detail: "" } : f, ...x);
  });
  // l'invitation à donner son avis attend toujours quand une médaille vient d'être gagnée (81 lisait « atteinte » à l'écran)
  env("avAnnonce", (a, zone) => {
    const S = typeof sortie !== "undefined" ? sortie : null, x = S && S.x;
    try { const p = x && S.avantProg && etatLieuProg(x.territoire, x.chapitre); if (p && p.med > S.avantProg.med) return true; } catch (err) { /* rien */ }
    return a(zone);
  });

  // ---- 6. La page d'un lieu ----
  env("blocRareteLieu", (a, ...x) => taDom(a(...x), r => {
    taRetirer(r, ".rarete-lieu");
    const b = r.querySelector(".rarete-bloc"); if (b && !b.children.length) b.remove();
  }));
  env("blocMedailleLieu", (a, ...x) => taDom(a(...x), r => taRetirer(r, ".ml-tete")));
  env("cheminDuLieu", (a, ...x) => taDom(a(...x), r => {
    taRetirer(r, ".chemin-tete small, .chemin-arret.fermee .chemin-presente");
    r.querySelectorAll(".chemin-finale-corps > small:last-child").forEach(n => { n.textContent = n.textContent.replace(/^(S'ouvre à la fin du lieu) · .*$/, "$1"); });
  }));

  // ---- 7. La page d'un animal ----
  env("pcBlocChapitres", (a, ...x) => taDom(a(...x), r => {
    const l = [...r.querySelectorAll(".pc-attente")];
    l.slice(0, -1).forEach(p => p.remove());
  }));
  env("blocLieuxFiche", (a, e) => taDom(a(e), r => { if (r.querySelector(".pl-lieu")) taRetirer(r, ".pl-ferme"); }));

  // ---- 8. Les territoires pas encore commencés ----
  env("dessinerAtlasFrance", function (a, zone, ...x) {
    const r = a.call(this, zone, ...x);
    if (zone) zone.querySelectorAll(".at-postale").forEach(p => {
      const b = p.querySelector(".at-continuer"); if (!b || !/^(Commencer|Explorer)/.test(taNet(b.textContent))) return;
      taRetirer(p, ".at-postale-bas > small, .at-postale-bas > .at-jauge");
    });
    return r;
  });

  // ---- 9. « En ce moment » ----
  env("ligneEnCeMoment", (a, e, s) => { const l = a(e, s); return l && l.texte === "Visible tout l'hiver." ? null : l; });
  env("especesEnCeMoment", (a, t) => {
    const s = saisonActuelle(), lieu = lieuAReprendre(t), pris = [], dites = new Set();
    const candidats = liste => melangerFixe(liste.filter(e => estRenseigne(e.photo) && !(typeof eniEvite === "function" && eniEvite(e)))
      .map(e => ({ e, l: ligneEnCeMoment(e, s) })).filter(x => x.l && x.l.force >= 2), graineDuJour() + 11).sort((x, y) => y.l.force - x.l.force);
    const prendre = (liste, plus) => { for (const x of candidats(liste)) {
      const cle = taCle(x.l.texte).replace(/\b(elle|il)\b/g, "").replace(/\s+/g, " ");
      if (pris.length >= 3) return;
      if (dites.has(cle) || pris.some(p => p.e === x.e)) continue;
      dites.add(cle); pris.push(plus ? { ...x, ...plus } : x);
    } };
    const ici = lieu ? [...new Set(expeditionsDuChapitreTout(t, lieu.nom).flatMap(x => x.liste))] : especesDe(t);
    prendre(ici.filter(estReconnue));
    if (pris.length < 2 && lieu) prendre(ici, { lieu });
    return pris;
  });
})();
