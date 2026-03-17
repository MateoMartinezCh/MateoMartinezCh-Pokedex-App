import { Link, useParams } from "react-router-dom";
import { usePokemon } from "../../hooks/usePokemon";
import { useShiny } from "../../hooks/useShiny";
import ShinyStarButton from "../Functions/ShinyStarButton";
import ShinyEffect from "../Functions/ShinyEffect";
import { usePokemonDetail } from "../../hooks/usePokemonDetail";
import { BackButton } from "../Icons";
import { EntireStat } from "./PokemonStats";
import { EvolutionChain } from "./EvolutionSection";
import { InfoGrid } from "./InfoGrid";
import { useState } from "react";
import usePokemonVarieties from "../../hooks/usePokemonVarieties";
import PokemonVariants from "./PokemonVariants";
import usePokemonForms from "../../hooks/usePokemonForms";
import PokemonForms from "./PokemonForms";
import { getPokemonImages } from "../../utils/pokemonUtils";

function CardDetail() {

	// States to store the search data by the ID parameter
	let params = useParams();
	const pokemonID = params.id;
	const [viewMode, setViewMode] = useState("evolution");

	// We connect to the api to collect the data in JSON
	const { pokemon: pokemonCard } = usePokemon(pokemonID)

	const { showShiny, showShinyEffect, handleToggleShiny } = useShiny()

	const { pokemonSpecies, evolutionChain, description, category } = usePokemonDetail(pokemonCard)
	const { varieties, typeNames } = usePokemonVarieties(pokemonSpecies);
	const { forms } = usePokemonForms(pokemonCard);
	const varietyType = [...typeNames].join(" - ")

	if (!pokemonCard) {
		return (
			<div className="w-full mx-auto h-full p-4 gap-4 mb-4 pt-24 dark:text-white">
				<p>We could not manage to find that pokemon detail</p>
			</div>)
	}

	const { pokemonImage, pokemonShinyImage } = getPokemonImages(pokemonCard, "")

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
							<BackButton />
						</Link>
						<ShinyStarButton
							showShiny={showShiny}
							onToggle={handleToggleShiny}
							width="10"
							height="10"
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
					<InfoGrid pokemonCard={pokemonCard} description={description} category={category} pokemonSpecies={pokemonSpecies} />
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
					<div className="flex flex-row justify-between">

						<button
							onClick={() => setViewMode("evolution")}
							className={`text-2xl font-semibold dark:text-white my-4 hover:text-indigo-400 ${viewMode === "evolution"
								? "underline text-white"
								: ""
								}`}>

							Evolution Line
						</button>
						{pokemonCard?.forms?.length > 1 && (
							<button
								onClick={() => setViewMode("Forms")}
								className={`text-2xl font-semibold dark:text-white my-4 hover:text-indigo-400 ${viewMode === "Forms"
									? "underline text-white"
									: ""
									}`}
							>
								Different Forms/Colors
							</button>
						)}
						{pokemonSpecies?.varieties?.length > 1 && (
							<button
								onClick={() => setViewMode("variants")}
								className={`text-2xl font-semibold dark:text-white my-4 hover:text-indigo-400 ${viewMode === "variants"
									? "underline text-white"
									: ""
									}`}
							>
								{varietyType}
							</button>
						)}
					</div>
					{viewMode === "evolution" && (
						<div className="min-h-fit px-4 pt-4 shadow-lg shadow-gray-300 dark:shadow-xl dark:shadow-gray-900 bg-gray-50 dark:bg-gray-800 rounded-xl ">
							<EvolutionChain chain={evolutionChain} />
						</div>
					)}

					{viewMode === "Forms" && (
						<div className="min-h-fit px-4 pt-4 shadow-lg shadow-gray-300 dark:shadow-xl dark:shadow-gray-900 bg-gray-50 dark:bg-gray-800 rounded-xl ">
							<PokemonForms forms={forms} />
						</div>
					)}
					{viewMode === "variants" && (
						<div className="min-h-fit px-4 pt-4 shadow-lg shadow-gray-300 dark:shadow-xl dark:shadow-gray-900 bg-gray-50 dark:bg-gray-800 rounded-xl ">
							<PokemonVariants varieties={varieties} />
						</div>
					)}
				</div>
			</div>
		</>
	);


}

export default CardDetail;
