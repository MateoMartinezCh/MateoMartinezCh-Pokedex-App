import { useEffect, useState } from "react";
import { fetchPokemonVarieties } from "../services/pokemonApi";
import { classifyPokemonForm } from "../utils/pokemonUtils";

export default function usePokemonVarieties(species) {
	const [varieties, setVarieties] = useState([]);
	const [loading, setLoading] = useState(true);
	const [typeNames, setTypeNames] = useState("");

	useEffect(() => {
		if (!species?.varieties) return;

		async function load() {
			const varieties = await fetchPokemonVarieties(species);
			setVarieties(varieties);
			setLoading(false);
			setTypeNames(getTypeNames(varieties));			
		}

		load();
	}, [species]);

	return { varieties, loading, typeNames };
}
function getTypeNames(varieties) {
	let SetNombreVariedad = new Set();
	if (varieties.length > 1) {
		varieties.forEach((v) => {

			if (classifyPokemonForm(v.name) !== "default") {
				const clasification = classifyPokemonForm(v.name);
				if (clasification) {
					SetNombreVariedad.add(clasification);
				}
			}
		});
	}
	return SetNombreVariedad;
}
