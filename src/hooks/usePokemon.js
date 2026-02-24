import { useEffect, useState } from "react";
import { fetchPokemonById } from "../services/pokemonApi";

export const usePokemon = (id) => {
	const [pokemon, setPokemon] = useState(null);
	const [loading, setLoading] = useState(null);
	const [error, setError] = useState(null);

	useEffect(() => {
		let cancelled = false;

		const getPokemon = async () => {
			try {
				setLoading(true);
				const data = await fetchPokemonById(id);
				if (!cancelled) setPokemon(data);
			} catch (err) {
				if (!cancelled) setError(err.message);
			} finally {
				if (!cancelled) setLoading(false);
			}
		};

		getPokemon();

		return () => {
			cancelled = true;
		};
	}, [id]);
	return { pokemon, loading, error };
};
