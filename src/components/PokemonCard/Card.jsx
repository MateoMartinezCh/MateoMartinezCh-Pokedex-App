import { Link } from "react-router-dom";
import { AiFillStar } from "react-icons/ai";
import { formatPokemonTypes, getPokemonImages, getTypeStyles } from "../../utils/pokemonUtils";
import { usePokemon } from "../../hooks/usePokemon";
import { useShiny } from "../../hooks/useShiny";
import ShinyStarButton from "../Functions/ShinyStarButton";
import ShinyEffect from "../Functions/ShinyEffect";

function Card({ pokemonId }) {
	/* 
	TODO
	Tengo que arreglar el skeleton, se ve bien mientras no ha cargado pero una vez que carga da saltos porque no ha terminado de renderizar la imagen
	 */
	const { pokemon } = usePokemon(pokemonId);
	const { showShiny, showShinyEffect, handleToggleShiny } = useShiny();

	if (!pokemon) {
		return (
			<div className="relative p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
				<div className="flex justify-between z-20">
					<div className="flex items-center w-full space-x-2">
						<div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-12"></div>
					</div>
					<ShinyStarButton width="10" height="10" />
				</div>
				<div className="mt-2 flex items-center justify-center w-full h-72 bg-gray-300 rounded dark:bg-gray-700">
					<svg
						className="w-12 h-12 text-gray-200"
						xmlns="http://www.w3.org/2000/svg"
						aria-hidden="true"
						fill="currentColor"
						viewBox="0 0 640 512"
					>
						<path d="M480 80C480 35.82 515.8 0 560 0C604.2 0 640 35.82 640 80C640 124.2 604.2 160 560 160C515.8 160 480 124.2 480 80zM0 456.1C0 445.6 2.964 435.3 8.551 426.4L225.3 81.01C231.9 70.42 243.5 64 256 64C268.5 64 280.1 70.42 286.8 81.01L412.7 281.7L460.9 202.7C464.1 196.1 472.2 192 480 192C487.8 192 495 196.1 499.1 202.7L631.1 419.1C636.9 428.6 640 439.7 640 450.9C640 484.6 612.6 512 578.9 512H55.91C25.03 512 .0006 486.1 .0006 456.1L0 456.1z" />
					</svg>
				</div>
				<div className="flex items-center w-full justify-center mt-2">
					<div className="h-3 bg-gray-300 rounded-full dark:bg-gray-700 w-32"></div>
				</div>
				<div className="flex items-center w-full space-x-2 justify-center mt-2">
					<div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-10"></div>
					<div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-10"></div>
				</div>
			</div>
		);
	}

	const { pokemonImage, pokemonShinyImage } = getPokemonImages(pokemon, "")

	const { priType, secType } = formatPokemonTypes(pokemon.types);

	// We return the Card of the pokemon with the details
	return (
		<div className="relative group p-4 bg-bg-card border border-border-subtle rounded-2xl shadow-glow-pokemon
		hover:outline-none hover:ring-2 hover:ring-accent
		focus-within:outline-none focus-within:ring-2 focus-within:ring-accent">
			<div className="flex justify-between">
				<span className="text-2xl text-text-muted font-bold">
					#{String(pokemon.id).padStart(4, "0")}
				</span>

				<ShinyStarButton showShiny={showShiny} onToggle={handleToggleShiny} width="10" height="10" />
			</div>

			<Link to={`/pokemon/${pokemon.id}`} className="focus:outline-none">
				<div className="relative flex justify-center items-center aspect-square">
					<img
						src={showShiny ? pokemonShinyImage : pokemonImage}
						alt={pokemon.name}
						className="z-10 select-none object-contain"
					/>
					<img
						src={showShiny ? pokemonShinyImage : pokemonImage}
						alt={pokemon.name}
						className="absolute blur-md z-0 select-none object-contain"
					/>
					{showShinyEffect && <ShinyEffect />}
				</div>
			</Link>

			<h2 className="text-center mt-4 font-bold capitalize text-text-main group-focus-within:text-accent group-hover:text-accent">
				{pokemon.name}
			</h2>

			<div className="flex justify-center gap-2 mt-2">
				<span
					className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(
						priType
					)}`}
				>
					{priType}
				</span>

				{secType && (
					<span
						className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(
							secType
						)}`}
					>
						{secType}
					</span>
				)}
			</div>
		</div>
	);
}

export default Card;
