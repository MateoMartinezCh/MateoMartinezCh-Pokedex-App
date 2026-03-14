export const getTypeStyles = (type) => {
	const styles = {
		Bug: "t-bug dark:t-bug",
		Dark: "t-dark dark:t-dark",
		Dragon: "t-dragon dark:t-dragon",
		Electric: "t-electric dark:t-electric",
		Fairy: "t-fairy dark:t-fairy",
		Fighting: "t-fighting dark:t-fighting",
		Fire: "t-fire dark:t-fire",
		Flying: "t-flying dark:t-flying",
		Ghost: "t-ghost dark:t-ghost",
		Grass: "t-grass dark:t-grass",
		Ground: "t-ground dark:t-ground",
		Ice: "t-ice dark:t-ice",
		Normal: "t-normal dark:t-normal",
		Poison: "t-poison dark:t-poison",
		Psychic: "t-psychic dark:t-psychic",
		Rock: "t-rock dark:t-rock",
		Steel: "t-steel dark:t-steel",
		Water: "t-water dark:t-water",
	};

	return styles[type] || "";
};
export function extractPokemonId(speciesUrl) {
	const match = speciesUrl.match(/(\d+)\/$/);
	return match ? match[1] : null;
}

export const capitalize = (str) =>
	str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
export const formatPokemonTypes = (typesArray) => {
	if (!typesArray) return { priType: null, secType: null };
	const types = typesArray.map((t) => t.type.name);
	const priType = capitalize(types[0]);
	const secType = types[1] ? capitalize(types[1]) : null;

	return { priType, secType };
};
export function getPokemonImages(pokemon, specific = "") {
	if (!pokemon) return;
	if (specific) {
		const pokemonImage = pokemon.sprites.other[specific].front_default
			? pokemon.sprites.other[specific].front_default
			: pokemon.sprites.other["official-artwork"].front_default;
		const pokemonShinyImage = pokemon.sprites.other[specific].front_shiny
			? pokemon.sprites.other[specific].front_shiny
			: pokemon.sprites.other["official-artwork"].front_shiny;
		return { pokemonImage, pokemonShinyImage };
	}
	const pokemonImage = pokemon.sprites.other.home.front_default
		? pokemon.sprites.other.home.front_default
		: pokemon.sprites.other["official-artwork"].front_default;
	const pokemonShinyImage = pokemon.sprites.other.home.front_shiny
		? pokemon.sprites.other.home.front_shiny
		: pokemon.sprites.other["official-artwork"].front_shiny;

	return { pokemonImage, pokemonShinyImage };
}
