if (document.body.classList.contains("project-page")) {
  const pokemonContainer = document.getElementById("pokemon-container");

  async function fetchPokemon(id) {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await res.json();

      const pokeCard = document.createElement("div");
      pokeCard.classList.add("pokemon-card");
      pokeCard.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <span>${data.name}</span>
      `;
      pokemonContainer.appendChild(pokeCard);
    } catch (err) {
      console.error("Error fetching Pokémon:", err);
    }
  }

 for (let i = 1; i <= 10; i++) {
    fetchPokemon(i);
  }
}