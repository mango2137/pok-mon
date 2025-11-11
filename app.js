const API = "https://pokeapi.co/api/v2/pokemon";
const pokemonListEl = document.getElementById("pokemonList");
const pokemonDetailsEl = document.getElementById("pokemonDetails");
const loader = document.getElementById("loader");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

async function fetchPokemons() {
  try {
    showLoader();
    const res = await fetch(API + "?limit=20");
    const data = await res.json();
    renderPokemonList(data.results);
  } catch (error) {
    console.error("Błąd pobierania listy Pokémonów:", error);
    pokemonListEl.innerHTML = "<p>Nie udało się pobrać Pokémonów 😢</p>";
  } finally {
    hideLoader();
  }
}

async function fetchPokemonDetails(url) {
  try {
    showLoader();
    const res = await fetch(url);
    const data = await res.json();
    renderPokemonDetails(data);
  } catch (error) {
    console.error("Błąd pobierania szczegółów:", error);
    pokemonDetailsEl.innerHTML = "<p>Nie znaleziono szczegółów Pokémon 😢</p>";
  } finally {
    hideLoader();
  }
}

async function fetchPokemonByName(name) {
  if (!name) return;
  try {
    showLoader();
    const res = await fetch(`${API}/${name.toLowerCase()}`);
    if (!res.ok) throw new Error("Nie znaleziono Pokémona");
    const data = await res.json();
    renderPokemonDetails(data);
  } catch (error) {
    pokemonDetailsEl.innerHTML = "<p>Nie znaleziono Pokémona 😢</p>";
  } finally {
    hideLoader();
  }
}

function renderPokemonList(pokemons) {
  pokemonListEl.innerHTML = "";
  pokemons.forEach(async (pokemon) => {
    const res = await fetch(pokemon.url);
    const details = await res.json();
    const card = document.createElement("div");
    card.classList.add("pokemon-card");
    card.innerHTML = `
      <img src="${details.sprites.front_default}" alt="${details.name}">
      <h3>${details.name}</h3>
      <p>#${details.id}</p>
    `;
    card.addEventListener("click", () => fetchPokemonDetails(pokemon.url));
    pokemonListEl.appendChild(card);
  });
}

function renderPokemonDetails(pokemon) {
  pokemonDetailsEl.innerHTML = `
    <h2>${pokemon.name} (#${pokemon.id})</h2>
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    <p><strong>Typy:</strong> ${pokemon.types.map(t => t.type.name).join(", ")}</p>
    <p><strong>Wzrost:</strong> ${pokemon.height / 10} m</p>
    <p><strong>Waga:</strong> ${pokemon.weight / 10} kg</p>
    <p><strong>Podstawowe statystyki:</strong></p>
    <ul>
      ${pokemon.stats.map(s => `<li>${s.stat.name}: ${s.base_stat}</li>`).join("")}
    </ul>
  `;
}

function showLoader() {
  loader.classList.remove("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}

searchBtn.addEventListener("click", () => {
  const name = searchInput.value.trim();
  fetchPokemonByName(name);
});

window.addEventListener("DOMContentLoaded", fetchPokemons);
