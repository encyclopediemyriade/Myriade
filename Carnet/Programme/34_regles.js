// Le lien d'une ligne vers la page (un seul écouteur, plus bas)
function lienRegles() { return `<button type="button" class="lien-regles" data-regles>Les règles du jeu <span aria-hidden="true">›</span></button>`; }
function afficherRegles() {
  const vue = document.getElementById("vue-regles");
  if (!vue) return;
  vue.innerHTML = `<article class="regles">
    <div class="rg-tete"><button type="button" class="at-retour" id="regles-retour" aria-label="Retour">←</button><h1>Les règles du jeu</h1></div>
    <div class="rg-liste">${partiesRegles().map(([cle, dessin, titre, phrases]) => `<section class="rg-partie"><span class="ej-picto ej-${cle}">${dessin}</span><div><h2>${titre}</h2>${phrases.map(p => `<p>${p}</p>`).join("")}</div></section>`).join("")}</div>
  </article>`;
  document.getElementById("regles-retour").onclick = () => { if (!revenirPagePrecedente()) montrer("progression"); };
}
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-regles]");
  if (b) { ev.preventDefault(); montrer("regles"); }
});
