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
import { capitalize, getPokemonImages } from "../../utils/pokemonUtils";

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
			<title>{`${capitalize(pokemonCard.name)} · PokeMosta`}</title>
			<div className="w-full mx-auto lg:grid lg:grid-cols-5 p-4 gap-4 mb-4 pt-26">
				<div className="shadow-glow-pokemon overflow-hidden relative col-span-2 bg-bg-card rounded-xl pb-4 flex justify-center items-center">
					<div className="absolute top-4 right-4 left-4 z-20 flex justify-between items-center">
						<Link
							to="/pokedex"
							type="button"
							className="cursor-pointer inline-flex text-center items-center p-2.5
							bg-bg-card-button hover:bg-bg-card-button-hover border border-border-subtle
							shadow-glow-pokemon focus:ring-3 outline-none
							rounded-full text-text-main	hover:text-accent focus:text-accent	 font-medium rotate-180"
						>
							<BackButton className="w-6 h-6" />
						</Link>
						<button className="outline-none focus:scale-130">
							<ShinyStarButton
								showShiny={showShiny}
								onToggle={handleToggleShiny}
								className="focuseable"
								width="10"
								height="10"
							/>
						</button>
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
					<h2 className="flex items-center text-2xl font-semibold text-text-main h-16">Stats</h2>
					<div className="flex items-center justify-center py-6 px-4 shadow-glow-pokemon bg-bg-card rounded-xl min-h-fit">
						{EntireStat(pokemonCard)}
					</div>
				</div>
				<div className="relative col-span-3 rounded-xl">
					<div className="flex flex-row justify-between">

						<button
							onClick={() => setViewMode("evolution")}
							className={`text-2xl font-semibold focus:scale-110 h-16 hover:text-accent focus:outline-none focus:text-accent transition-all ease-out ${viewMode === "evolution"
								? "underline text-accent"
								: "text-text-main"
								}`}>

							Evolution Line
						</button>
						{pokemonCard?.forms?.length > 1 && (
							<button
								onClick={() => setViewMode("Forms")}
								className={`text-2xl font-semibold focus:scale-110 h-16 hover:text-accent focus:outline-none focus:text-accent transition-all ease-out ${viewMode === "Forms"
									? "underline text-accent"
									: "text-text-main"
									}`}
							>
								Different Forms/Colors
							</button>
						)}
						{pokemonSpecies?.varieties?.length > 1 && (
							<button
								onClick={() => setViewMode("variants")}
								className={`text-2xl font-semibold focus:scale-110 h-16 hover:text-accent focus:outline-none focus:text-accent transition-all ease-out ${viewMode === "variants"
									? "underline text-accent"
									: "text-text-main"
									}`}
							>
								{varietyType}
							</button>
						)}
					</div>
					{viewMode === "evolution" && (
						<div className="flex items-center justify-center min-h-fit px-4 pt-4 shadow-glow-pokemon bg-bg-card rounded-xl ">
							<EvolutionChain chain={evolutionChain} />
						</div>
					)}

					{viewMode === "Forms" && (
						<div className="flex items-center justify-center min-h-fit px-4 pt-4 shadow-glow-pokemon bg-bg-card rounded-xl ">
							<PokemonForms forms={forms} />
						</div>
					)}
					{viewMode === "variants" && (
						<div className="flex items-center justify-center min-h-fit px-4 pt-4 shadow-glow-pokemon bg-bg-card rounded-xl ">
							<PokemonVariants varieties={varieties} />
						</div>
					)}
				</div>
			</div>
		</>
	);


}

export default CardDetail;
