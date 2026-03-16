import { useEffect, useState } from "react";
import { fetchAllPokemon } from "../services/pokemonApi";
import { extractPokemonId } from "../utils/pokemonUtils";

export const useAllPokemon = () => {
	const [allPokemon, setAllPokemon] = useState([]);

	useEffect(() => {
		const load = async () => {
			try {
				const data = await fetchAllPokemon();

				const formatted = data.results.map((p) => ({
					name: p.name,
					id: extractPokemonId(p.url)
				}));

				setAllPokemon(formatted);
			} catch (err) {
				console.error(err);
			}
		};

		load();
	}, []);

	return { allPokemon };
};