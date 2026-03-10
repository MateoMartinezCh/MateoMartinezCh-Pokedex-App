import { useEffect, useState } from "react";
import { fetchPokemonVarieties } from "../services/pokemonApi";

export default function usePokemonVarieties(species) {
	const [varieties, setVarieties] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!species?.varieties) return;

		async function load() {
			const varieties = await fetchPokemonVarieties(species);
			setVarieties(varieties);
			setLoading(false);
		}

		load();
	}, [species]);

	return { varieties, loading };
}
