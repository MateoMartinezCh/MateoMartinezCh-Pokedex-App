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
export const fetchPokemonForms = async (pokemon) => {
	if (!pokemon?.forms) return [];

	const promises = pokemon.forms.map((pokemon) =>
		fetchFromAPI(`/pokemon-form/${extractPokemonId(pokemon.url)}`),
	);

	return Promise.all(promises);
};
export const fetchPokemonTypesData = async (types) => {
	if (!types || types.length === 0) return [];

	const promises = types.map((t) =>
		fetchFromAPI(`/type/${t.type.name}`),
	);

	return await Promise.all(promises);
};
