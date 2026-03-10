import { extractPokemonId } from "../utils/pokemonUtils";

const BASE_URL = "https://pokeapi.co/api/v2";

async function fetchFromAPI(endpoint) {
	const response = await fetch(`${BASE_URL}${endpoint}`);

	if (!response.ok) {
		throw new Error(`API error: ${endpoint}`);
	}

	return response.json();
}

export const fetchPokemonById = (id) => {
	return fetchFromAPI(`/pokemon/${id}`);
};

export const fetchPokemonSpecies = (id) => {
	return fetchFromAPI(`/pokemon-species/${id}`);
};

export const fetchEvolutionChain = (id) => {
	return fetchFromAPI(`/evolution-chain/${id}`);
};

export const fetchPokemonList = (offset = 0, limit = 20) => {
	return fetchFromAPI(`/pokemon?offset=${offset}&limit=${limit}`);
};
export const fetchPokemonVarieties = async (species) => {
	if (!species?.varieties) return [];

	const promises = species.varieties.map(v =>
		fetchFromAPI(`/pokemon/${extractPokemonId(v.pokemon.url)}`)
	);

	return Promise.all(promises);
};