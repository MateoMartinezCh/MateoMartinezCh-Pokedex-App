import { useEffect, useState } from "react";

export function usePokemonDetail(pokemonCard) {
	const [pokemonSpecies, setPokemonSpecies] = useState(null);
	const [evolutionChain, setEvolutionChain] = useState(null);
	useEffect(() => {
		if (pokemonCard) {
			fetch(pokemonCard.species.url)
				.then((response) => response.json())
				.then((data) => {
					setPokemonSpecies(data);
				});
		}
	}, [pokemonCard]);

	useEffect(() => {
		if (pokemonSpecies) {
			fetch(pokemonSpecies.evolution_chain.url)
				.then((response) => response.json())
				.then((data) => {
					setEvolutionChain(data.chain);
				})
				.catch((error) => console.error(error));
		}
	}, [pokemonSpecies]);
	const description =
		pokemonSpecies?.flavor_text_entries.find((e) => e.language.name === "en")
			?.flavor_text || "No description";

	const category =
		pokemonSpecies?.genera.find((g) => g.language.name === "en")?.genus ||
		"Unknown";
	return { pokemonSpecies, evolutionChain, description, category };
}
