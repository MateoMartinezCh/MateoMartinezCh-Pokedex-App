import { useEffect, useState } from "react";
import { fetchPokemonTypesData } from "../services/pokemonApi";
/**
 * 
 * *Implement 0 effect and half effect on damage 
 * 
 */
export const useWeaknesses = (types = []) => {
	const [weaknesses, setWeaknesses] = useState([]);

	useEffect(() => {
		if (!types.length) return;

		const fetchWeaknesses = async () => {
			try {
				const alltypes = await fetchPokemonTypesData(types)

				const damageMap = {};

				alltypes.forEach((typeData) => {
					const relations = typeData.damage_relations;

					relations.double_damage_from.forEach((t) => {
						damageMap[t.name] = (damageMap[t.name] || 1) * 2;
					});

					relations.half_damage_from.forEach((t) => {
						damageMap[t.name] = (damageMap[t.name] || 1) * 0.5;
					});

					relations.no_damage_from.forEach((t) => {
						damageMap[t.name] = 0;
					});
				});

				const formatted = Object.entries(damageMap)
					// eslint-disable-next-line no-unused-vars
					.filter(([_, multiplier]) => multiplier > 1)
					.map(([type, multiplier]) => ({ type, multiplier }))
					.sort((a,b)=>b.multiplier-a.multiplier);

				setWeaknesses(formatted);
			} catch (err) {
				console.error(err);
			}
		};

		fetchWeaknesses();
	}, [types]);

	return weaknesses;
};
