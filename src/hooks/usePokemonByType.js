import { useEffect, useState } from "react";
import { fetchPokemonByType } from "../services/pokemonApi";
import { extractPokemonId } from "../utils/pokemonUtils";

export const usePokemonByType = (type) => {
	const [typeList, setTypeList] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	useEffect(() => {
		if (!type) {
			setTypeList([]);
			setLoading(false);
			return;
		}

		let cancelled = false;

		async function load() {
			try {
				setLoading(true);
				setError(null);
				const data = await fetchPokemonByType(type);

				if (!cancelled) {
					setTypeList(
						data.pokemon.map((p) => ({
							name: p.pokemon.name,
							id: extractPokemonId(p.pokemon.url),
						})),
					);
				}
			} catch (err) {
				if (!cancelled) {
					setError(err.message);
					setTypeList([]);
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
	}, [type]);

	return { typeList, loading, error };
};
