const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemonById = async (id) => {
	const response = await fetch(`${BASE_URL}/pokemon/${id}`);

	if (!response.ok) {
		throw new Error("Failed to fetch Pokemon");
	}
	return response.json();
};

export const fetchPokemonList = async (offset = 0, limit = 20) => {
	const response = await fetch(
		`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`,
	);

	if (!response.ok) {
		throw new Error("Failed to fetch pokemon list");
	}

	return response.json();
};
