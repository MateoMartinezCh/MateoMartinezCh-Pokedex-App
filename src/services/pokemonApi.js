import { extractPokemonId } from "../utils/pokemonUtils";

const BASE_URL = "https://pokeapi.co/api/v2";

const cache = new Map();
const pending = new Map();

async function fetchFromAPI(endpoint) {
	if (cache.has(endpoint)) {
		return cache.get(endpoint);
	}

	if (pending.has(endpoint)) {
		return pending.get(endpoint);
	}

	const promise = fetch(`${BASE_URL}${endpoint}`)
		.then((response) => {
			if (!response.ok) {
				throw new Error(`API error: ${endpoint}`);
			}
			return response.json();
		})
		.then((data) => {
			cache.set(endpoint, data);
			pending.delete(endpoint);
			return data;
		})
		.catch((error) => {
			pending.delete(endpoint);
			throw error;
		});

	pending.set(endpoint, promise);

	return promise;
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

	const promises = species.varieties.map((v) =>
		fetchFromAPI(`/pokemon/${extractPokemonId(v.pokemon.url)}`),
	);

	return Promise.all(promises);
};
export const fetchPokemonForms = async (pokemon) => {
	if (!pokemon?.forms) return [];

	const promises = pokemon.forms.map((form) =>
		fetchFromAPI(`/pokemon-form/${extractPokemonId(form.url)}`),
	);

	return Promise.all(promises);
};
export const fetchPokemonTypesData = async (types) => {
	if (!types || types.length === 0) return [];

	const promises = types.map((t) => fetchFromAPI(`/type/${t.type.name}`));

	return await Promise.all(promises);
};
export const fetchPokemonByType = (type) => {
	return fetchFromAPI(`/type/${type}`);
};
export const fetchAllPokemon = () => {
	return fetchFromAPI(`/pokemon?limit=3000`);
};
