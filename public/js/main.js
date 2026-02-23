document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("collection");

  personnages.forEach(p => {
    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${p.image}" alt="${p.prenom}">
      <h3>${p.prenom} ${p.nom}</h3>
      <p>${p.rang} - ${p.nationalite}</p>
      <a href="fiche.html?id=${p.id}" class="btn">Voir fiche</a>
    `;

    container.appendChild(card);
  });

  // Menu responsive
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");

  burger.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

});