import { Link } from "react-router-dom";
import { AiFillStar } from "react-icons/ai";
import { formatPokemonTypes, getTypeStyles } from "../../utils/pokemonUtils";
import { useRef, useState } from "react";
import { usePokemon } from "../../hooks/usePokemon";
import shinySound from "../../assets/sounds/shiny.mp3"

function Card({ pokemonid }) {
	/* 
	TODO
	Tengo que arreglar el skeleton, se ve bien mientras no ha cargado pero una vez que carga da saltos porque no ha terminado de renderizar la imagen
	 */
	const { pokemon } = usePokemon(pokemonid)

	const [showShiny, setShowShiny] = useState(false)

	const audioRef = useRef(null)

	if (!pokemon) {
		return (
			<div className="relative p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
				<div className="flex justify-between z-20">
					<div className="flex items-center w-full space-x-2">
						<div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-12"></div>
					</div>
					<AiFillStar className="w-6 h-6 text-gray-400 cursor-pointer" />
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
				<div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-32 my-4"></div>
				<div className="flex items-center w-full space-x-2">
					<div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-10"></div>
					<div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-10"></div>
				</div>
			</div>
		);
	}


	const baseImage = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/"

	const image = showShiny ? `${baseImage}shiny/${pokemon.id}.png` : `${baseImage}${pokemon.id}.png`
	// If we don't have the data, we show a loading message
	const { priType, secType } = formatPokemonTypes(pokemon.types)
	const handleToggleShiny = () => {
		setShowShiny(!showShiny)
		if (showShiny !== true) {
			if (audioRef.current) {
				audioRef.current.currentTime = 0;
				audioRef.current.volume = 0.2;
				audioRef.current.play();
			}
		}

	}

	// We return the Card of the pokemon with the details
	return (
		<div className="relative p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
			<div className="flex justify-between">
				<span className="text-2xl font-bold text-gray-400">
					#{String(pokemon.id).padStart(4, "0")}
				</span>

				<AiFillStar
					onClick={handleToggleShiny}
					className={`w-6 h-6 cursor-pointer transition-all duration-300 ${showShiny
						? "text-yellow-400 scale-125"
						: "text-gray-400 hover:text-yellow-400"
						}`}
				/>
				<audio src={shinySound} ref={audioRef} />
			</div>

			<Link to={`/pokemon/${pokemon.id}`} className="relative mb-2">
				<div className="relative flex justify-center items-center ">

					<img src={image} alt={pokemon.name} className="z-10 select-none" />
					<img
						src={image}
						alt={pokemon.name}
						className={"absolute top-0 blur-md z-0 select-none"}
					/>
				</div>
			</Link>

			<h2 className="text-center mt-4 font-bold capitalize dark:text-white">
				{pokemon.name}
			</h2>

			<div className="flex justify-center gap-2 mt-2">
				<span className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(priType)}`}>
					{priType}
				</span>

				{secType && (
					<span className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(secType)}`}>
						{secType}
					</span>
				)}
			</div>
		</div>
	);

}


export default Card;
