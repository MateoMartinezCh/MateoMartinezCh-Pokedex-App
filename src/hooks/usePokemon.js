import { useEffect, useState } from "react";
import { fetchPokemonById } from "../services/pokemonApi";

export const usePokemon = (id) => {
	const [pokemon, setPokemon] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		let cancelled = false;

		async function load() {
			try {
				setLoading(true);
				const data = await fetchPokemonById(id);

				if (!cancelled) {
					setPokemon(data);
				}
			} catch (err) {
				if (!cancelled) {
					setError(err.message);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		}

		load();

		return () => {
			cancelled = true;
		};
	}, [id]);
	return { pokemon, loading, error };
};
