import React, { useEffect, useState } from "react";
// Icons
import { Link, useParams } from "react-router-dom";
import { FaWeightHanging, FaRulerVertical } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";
import { capitalize, formatPokemonTypes, getTypeStyles } from "../../utils/pokemonUtils";
import { usePokemon } from "../../hooks/usePokemon";
import { useShiny } from "../../hooks/useShiny";
import ShinyStarButton from "./ShinyStarButton";
import ShinyEffect from "./ShinyEffect";
import { useWeaknesses } from "../../hooks/useWeaknesses";

function CardDetail() {
	// State to store the data and the species of the Pokemon
	const [pokemonSpecies, setPokemonSpecies] = useState(null);
	const [evolutionChain, setEvolutionChain] = useState(null);


	// States to store the search data by the ID parameter
	let params = useParams();
	const pokemonID = params.id;

	// We connect to the api to collect the data in JSON
	const { pokemon: pokemonCard } = usePokemon(pokemonID)

	const { showShiny, showShinyEffect, handleToggleShiny } = useShiny()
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

	// Si no tenemos los datos, mostramos un mensaje de carga
	const weaknesses = useWeaknesses(pokemonCard?.types || []);

	if (!pokemonCard) {
		return <p>No pokemon detail</p>;
	}

	const { priType, secType } = formatPokemonTypes(pokemonCard.types);
	const pokemonImage =
		"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/" +
		pokemonCard.id +
		".png";
	const pokemonShinyImage =
		"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/" +
		pokemonCard.id +
		".png";
	// Get the description
	let description = "";
	if (pokemonSpecies && pokemonSpecies.flavor_text_entries.length > 0) {
		description = pokemonSpecies.flavor_text_entries[1].flavor_text;
	} else {
		description = "Not a description";
	}

	// Get the category
	let category = "";
	if (pokemonSpecies && pokemonSpecies.genera.length > 0) {
		pokemonSpecies.genera.forEach((genera) => {
			if (genera.language && genera.language.name === "en") {
				category = genera.genus;
			}
		});
		if (category === "") {
			category = pokemonSpecies.genera[0].genus;
		}
	} else {
		category = "Any category";
	}

	/* 	console.log(category, "ESTA ES LA CATEGORIA DEL POKEMON");
	 */ // Get growth rate
	let growthRate = "";
	if (pokemonSpecies) {
		growthRate = pokemonSpecies.growth_rate.name;
	}

	// We keep the types of pokemon that there are (two maximum)
	const abilities = pokemonCard.abilities
		.map((ability) => ability.ability.name)
		.join(", ");
	const hiddenAbility = pokemonCard.abilities.find(
		(ability) => ability.is_hidden
	);

	// A functions for get the stats
	function Stat({ quantity }) {
		const statElements = [];

		for (let i = 0; i < 15; i++) {
			if (quantity > i) {
				statElements.push(
					<div
						key={i}
						className="w-full h-1 mb-4 rounded-full dark:bg-red-600 bg-yellow-200 "
					></div>
				);
			} else {
				statElements.push(
					<div
						key={i}
						className="w-full h-1 mb-4 rounded-full dark:bg-gray-600 bg-gray-400"
					></div>
				);
			}
		}

		return <>{statElements.reverse()}</>;
	}

	function EntireStat(pokemonCard) {
		const statElements = [];

		for (let i = 0; i < 6; i++) {
			const statNamePure = pokemonCard.stats[i].stat.name;
			const statName =
				statNamePure.charAt(0).toUpperCase() + statNamePure.slice(1);

			const statValue = pokemonCard.stats[i].base_stat / 17;

			statElements.push(
				<div key={i}>
					<Stat quantity={statValue} />
					<h3 className="dark:text-gray-300 text-center text-sm">{statName}</h3>
				</div>
			);
		}

		return <div className="grid grid-cols-6 gap-4">{statElements}</div>;
	}

	function extractPokemonId(speciesUrl) {
		const match = speciesUrl.match(/(\d+)\/$/);
		return match ? match[1] : null;
	}

	function getEvoId(node) {
		return extractPokemonId(node.species.url);
	}
	function getEvoImageUrl(node) {
		const id = extractPokemonId(node.species.url);

		return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`;
	}
	function formatItemName(name) {
		return name
			.split("-")
			.map(word => capitalize(word))
			.join(" ");
	}
	function getEvoDetails(node) {
		if (!node.evolution_details?.length) {
			return null;
		}

		const detail = node.evolution_details[0]; // normalmente solo hay uno

		if (detail.min_level) {
			return { text: `Lvl ${detail.min_level}` };
		}

		if (detail.item) {
			return {
				text: formatItemName(detail.item.name),
				itemImg: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${detail.item.name}.png`
			};
		}

		if (detail.held_item) {
			return {
				text: formatItemName(detail.held_item.name),
				itemImg: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${detail.held_item.name}.png`
			};
		}

		if (detail.min_happiness) {
			return { text: `Hpns ${detail.min_happiness}` };
		}

		if (detail.location) {
			return { text: detail.location.name };
		}

		if (detail.known_move) {
			return { text: detail.known_move.name };
		}

		if (detail.trigger) {
			return { text: detail.trigger.name };
		}

		return { text: "Unknown" };
	}

	
	function EvolutionChain({ chain }) {
		if (!chain) return <p className="text-center text-gray-500">Cargando evoluciones...</p>;

		return (
			<div className="w-full overflow-x-auto py-12 px-4">
				<div className="min-w-max flex justify-center">
					{/* Iniciamos la recursión con la raíz de la cadena */}
					<EvolutionBranch node={chain} />
				</div>
			</div>
		);
	}
	function EvolutionBranch({ node }) {
		const hasChildren = node.evolves_to && node.evolves_to.length > 0;

		return (
			<div className="flex items-center justify-center">
				{/* Renderizamos el Pokémon actual */}
				<EvolutionNode node={node} />

				{/* Si tiene evoluciones, las renderizamos a la derecha */}
				{hasChildren && (
					<div className="flex flex-col justify-center gap-8 ml-2">
						{node.evolves_to.map((child, index) => (
							<div key={index} className="flex items-center">
								{/* Conector con la info de esta evolución específica */}
								<EvolutionConnector details={getEvoDetails(child)} />

								{/* Llamada recursiva para el siguiente nivel */}
								<EvolutionBranch node={child} />
							</div>
						))}
					</div>
				)}
			</div>
		);
	}
	function EvolutionNode({ node }) {
		const id = getEvoId(node);
		const imageUrl = getEvoImageUrl(node);

		return (
			<Link
				to={`/pokemon/${id}`}
				className="flex flex-col items-center justify-center group min-w-35"
			>
				<div className="relative">
					<div className="absolute inset-0 bg-blue-500/55 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />
					<img
						src={imageUrl}
						alt={node.species.name}
						className="w-40 h-40 lg:w-50 lg:h-50 object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
					/>
				</div>
				<p className="capitalize font-bold mt-2 text-gray-800 dark:text-gray-100 group-hover:text-blue-500 transition-colors">
					{node.species.name}
				</p>
				<span className="dark:text-gray-400 font-medium">#{id.padStart(3, '0')}</span>
			</Link>
		);
	}
	function EvolutionConnector({ details }) {
		if (!details) return null;

		return (
			<div className="flex flex-col items-center justify-center px-4 min-w-25">
				<div className="flex flex-col items-center mb-1">
					{details.itemImg && (
						<img src={details.itemImg} alt="item" className="w-6 h-6 object-contain" />
					)}
					<span className="text-[10px] max-w-8 font-bold text-blue-600 dark:text-blue-400 uppercase text-center leading-tight">
						{details.text}
					</span>
				</div>
				{/* Línea con flecha */}
				<div className="relative w-full h-px bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
					<div className="absolute right-0 w-2 h-2 border-t-2 border-r-2 border-gray-300 dark:border-gray-600 rotate-45" />
				</div>
			</div>
		);
	}
	/**
		 ** TIPOS DE EVOLUCION
		 *? 0 -> Sin Evoluciones Palkia
		 *? 1 -> Evolución corta, una primera y cero segundas Snover
		 *? 2 -> Línea normal, una primera y una segunda Larvitar
		 *? 3 -> Una primera y dos segundas Poliwag
		 *? 4 -> Dos primeras, cero segundas Snorunt O Tres primeras, cero segundas Tyrogue
		 *? 5 -> Dos primera y una o dos segundas Wurmple
		 *? 6 -> Eevee
		 *
		 * TODO HACER UN SWITCH PARA SEGÚN EL TIPO DE LÍNEA PINTAR UNA COSA U OTRA
		 */

	return (
		<>
			<div className="w-full mx-auto lg:grid lg:grid-cols-5 p-4 gap-4 mb-4 pt-24">
				<div className="shadow-xl overflow-hidden relative col-span-2 bg-white dark:bg-gray-800 rounded-xl pb-4 flex justify-center items-center">
					<div className="absolute top-4 right-4 left-4 z-20 flex justify-between items-center">
						<Link
							to="/pokedex"
							type="button"
							className="cursor-pointer shadow-xl text-white dark:text-black bg-gray-700 dark:bg-white hover:bg-gray-500 dark:hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-full text-sm p-2.5 text-center inline-flex items-center"
						>
							<svg
								aria-hidden="true"
								className="w-4 h-4 rotate-180"
								fillRule="currentColor"
								viewBox="0 0 20 20"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									fillRule="evenodd"
									d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
									clipRule="evenodd"
								></path>
							</svg>
							<span className="sr-only">Back</span>
						</Link>
						<ShinyStarButton
							showShiny={showShiny}
							onToggle={handleToggleShiny}
							className="text-3xl"
						/>
					</div>
					<div className="relative flex justify-center items-center">
						<img
							src={showShiny ? pokemonShinyImage : pokemonImage}
							alt={pokemonCard.name}
							className="z-10 select-none"
						/>
						<img
							src={showShiny ? pokemonShinyImage : pokemonImage}
							alt={pokemonCard.name}
							className="absolute top-0 blur-md z-0 select-none"
						/>
						{showShinyEffect && <ShinyEffect />}
					</div>
				</div>
				<div className="col-span-3 pt-4">
					<div className="flex justify-between mb-4 dark:text-gray-100">
						<h1 className="text-5xl font-bold capitalize">
							{pokemonCard.name}
						</h1>
						<p className="dark:text-gray-700 font-extrabold text-6xl">
							#
							{String(pokemonCard.id).padStart(4, "0")}
						</p>
					</div>
					<div className="flex flex-col dark:text-gray-100">
						<p className="font-semibold text-xl mb-2">Description</p>
						<p className="font-regular text-lg max-w-lg">{description}</p>
					</div>
					<div className="grid grid-cols-3 my-8">
						<div className="flex items-stretch">
							<div className="dark:bg-gray-800 rounded-full inline-flex items-center p-5 me-4">
								<FaWeightHanging className="dark:text-gray-100 text-2xl" />
							</div>
							<div className="flex flex-col justify-between">
								<p className="text-md font-medium dark:text-gray-500">Weight</p>
								<p className="text-2xl font-semibold dark:text-white">
									{pokemonCard.weight / 10} KG
								</p>
							</div>
						</div>
						<div className="flex items-stretch">
							<div className="dark:bg-gray-800 rounded-full inline-flex items-center p-5 me-4">
								<FaRulerVertical className="dark:text-gray-100 text-2xl" />
							</div>
							<div className="flex flex-col justify-between">
								<p className="text-md font-medium dark:text-gray-500">Height</p>
								<p className="text-2xl font-semibold dark:text-gray-100">
									{pokemonCard.height / 10} M
								</p>
							</div>
						</div>
						<div className="flex items-stretch">
							<div className="dark:bg-gray-800 rounded-full inline-flex items-center p-5 me-4">
								<BiCategory className="dark:text-gray-100 text-2xl" />
							</div>
							<div className="flex flex-col justify-between">
								<p className="text-md font-medium dark:text-gray-500">
									Category
								</p>
								<p className="text-2xl font-semibold dark:text-gray-100">
									{category.replace(/Pokémon/gi, "")}
								</p>
							</div>
						</div>
					</div>
					<div className="grid grid-cols-3 gap-y-8 mt-10">
						<div className="flex flex-col">
							<p className="text-sm font-medium dark:text-gray-500 mb-2">
								Ability
							</p>
							<p className="text-md font-medium dark:text-white capitalize">
								{abilities}
							</p>
						</div>
						<div className="flex flex-col">
							<p className="text-sm font-medium dark:text-gray-500 mb-2">
								Hidden Ability
							</p>
							<p className="text-md font-medium dark:text-white capitalize">
								{hiddenAbility ? hiddenAbility.ability.name : "None"}
							</p>
						</div>
						<div className="flex flex-col">
							<p className="text-sm font-medium dark:text-gray-500 mb-2">
								Type
							</p>
							<p className="text-md font-medium dark:text-white capitalize">
								<div className="flex">
									<div
										className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(priType)}`}
									>
										{priType}
									</div>
									<div
										className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(secType)}`}
									>
										{secType}
									</div>
								</div>
							</p>
						</div>
						<div className="flex flex-col">
							<p className="text-sm font-medium dark:text-gray-500 mb-2">
								Hatch Time
							</p>
							<p className="text-md font-medium dark:text-white capitalize">
								{pokemonSpecies
									? pokemonSpecies.hatch_counter * 255 + " Steps"
									: "None"}
							</p>
						</div>
						<div className="flex flex-col">
							<p className="text-sm font-medium dark:text-gray-500 mb-2">
								Growth Rate
							</p>
							{/* - Erratic: 600,000 exp at level 100
                				- Fast: 800,000 exp at level 100
               					- medium fast: 1,000,000 exp at level 100
                  				- medium slow: 1,059,860 exp at level 100
                  				- slow: 1,250,000 exp at level 100
                  				- Fluctuating: 1,640,000 exp at level 100 */}
							<p className="text-md font-medium dark:text-white">
								{growthRate}
							</p>
						</div>
						<div className="flex flex-col">
							<p className="text-sm font-medium dark:text-gray-500 mb-2">
								Weaknesses
							</p>
							<p className="text-md font-medium dark:text-white">
								<div className="flex flex-wrap items-start gap-y-2">
									{weaknesses.map(({ type, multiplier }) => {
										const formatted = type.charAt(0).toUpperCase() + type.slice(1);

										return (
											<div
												key={type}
												className={`leading-none me-2 text-xs font-medium px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(formatted)}`}
											>
												{formatted}
												{multiplier !== 2 && (
													<span className="ml-1 font-bold text-[10px] uppercase">x{multiplier}</span>
												)}
											</div>
										);
									})}
								</div>
							</p>
						</div>
					</div>
				</div>
			</div>
			<div className="w-full h-full mx-auto lg:grid lg:grid-cols-5 p-4 gap-4 mb-14">
				<div className="relative col-span-2 ">
					<h2 className="text-2xl font-semibold dark:text-white mb-4">Stats</h2>
					<div className="flex items-center justify-center shadow-lg shadow-gray-300 dark:shadow-xl dark:shadow-gray-900 bg-gray-50 dark:bg-gray-800 rounded-xl py-6 px-4">
						{EntireStat(pokemonCard)}
					</div>
				</div>
				<div className="relative col-span-3 rounded-xl">
					<h2 className="text-2xl font-semibold dark:text-white mb-4">
						Evolution Line
					</h2>
					<div className="min-h-3/4 px-4 pt-4 shadow-lg shadow-gray-300 dark:shadow-xl dark:shadow-gray-900 bg-gray-50 dark:bg-gray-800 rounded-xl ">
						<EvolutionChain chain={evolutionChain} />
					</div>
				</div>
			</div>
		</>
	);
	

}

export default CardDetail;
