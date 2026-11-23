import { useEffect, useState } from "react";
import { fetchPokemonTypesData } from "../services/pokemonApi";

export const useWeaknesses = (types = []) => {
	const [weaknesses, setWeaknesses] = useState([]);
	const [resistances, setResistances] = useState([]);
	const [immunities, setImmunities] = useState([]);

	useEffect(() => {
		if (!types.length) return;

		const fetchWeaknesses = async () => {
			try {
				const allTypes = await fetchPokemonTypesData(types);

				const damageMap = {};

				allTypes.forEach((typeData) => {
					const relations = typeData.damage_relations;

					relations.double_damage_from.forEach((t) => {
						damageMap[t.name] = (damageMap[t.name] ?? 1) * 2;
					});

					relations.half_damage_from.forEach((t) => {
						damageMap[t.name] = (damageMap[t.name] ?? 1) * 0.5;
					});

					relations.no_damage_from.forEach((t) => {
						damageMap[t.name] = 0;
					});
				});

				const weaknessesArr = [];
				const resistancesArr = [];
				const immunitiesArr = [];

				Object.entries(damageMap).forEach(([type, multiplier]) => {
					if (multiplier === 0) {
						immunitiesArr.push({ type, multiplier });
					} else if (multiplier > 1) {
						weaknessesArr.push({ type, multiplier });
					} else if (multiplier < 1) {
						resistancesArr.push({ type, multiplier });
					}
				});

				weaknessesArr.sort((a, b) => b.multiplier - a.multiplier);
				resistancesArr.sort((a, b) => a.multiplier - b.multiplier);

				setWeaknesses(weaknessesArr);
				setResistances(resistancesArr);
				setImmunities(immunitiesArr);
			} catch (err) {
				console.error(err);
			}
		};

		fetchWeaknesses();
	}, [types]);

	return {
		weaknesses,
		resistances,
		immunities,
	};
};