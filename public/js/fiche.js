document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  const personnage = personnages.find(p => p.id === id);

  const fiche = document.getElementById("fiche");

  if (!personnage) {
    fiche.innerHTML = "<p>Personnage introuvable</p>";
    return;
  }

  fiche.innerHTML = `
    <div class="carte animate">
      <img src="${personnage.image}" alt="${personnage.prenom}">
      <div class="infos">
        <h2>${personnage.prenom} ${personnage.nom}</h2>
        <p><strong>Naissance :</strong> ${personnage.naissance}</p>
        <p><strong>Nationalité :</strong> ${personnage.nationalite}</p>
        <p><strong>Rang :</strong> ${personnage.rang}</p>
        <p><strong>Statut :</strong> ${personnage.statut}</p>
        <p><strong>Batailles :</strong> ${personnage.batailles.join(", ")}</p>
        <p><strong>Victoires :</strong> ${personnage.victoires}</p>
        <p><strong>Niveau stratégique :</strong> ${personnage.strategie}/10</p>
        <p class="description">${personnage.description}</p>
      </div>
    </div>
  `;

});