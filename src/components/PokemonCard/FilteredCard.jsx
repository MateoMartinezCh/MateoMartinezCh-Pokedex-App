import { Link } from "react-router-dom";
import { AiFillStar } from "react-icons/ai";
import { useShiny } from "../../hooks/useShiny";
import ShinyStarButton from "../Functions/ShinyStarButton";
import ShinyEffect from "../Functions/ShinyEffect";
import { getPokemonImagePriority } from "../../utils/pokemonUtils";
import Silueta from "../../assets/Silueta.png";


function FilteredCard({ pokemon }) {
    /* 
    TODO
    Tengo que arreglar el skeleton, se ve bien mientras no ha cargado pero una vez que carga da saltos porque no ha terminado de renderizar la imagen
     */
    const { showShiny, showShinyEffect, handleToggleShiny } = useShiny();

    if (!pokemon) {
        return (
            <div className="relative p-4 bg-bg-card rounded-xl shadow-glow-pokemon ">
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

    const image = getPokemonImagePriority(pokemon.id, showShiny);
    const handleError = (e) => {
        const currentSrc = e.target.src;

        if (currentSrc === image.home) {
            // Si falló la de Home, intenta la Official
            e.target.src = image.official;
        } else if (currentSrc === image.official) {
            // Si falló la Official, intenta la Default
            e.target.src = image.default;
        } else {
            // Si todo falla, pon una imagen de placeholder o silueta
            e.target.src = Silueta;
            e.target.onerror = null; // Para evitar bucles infinitos
        }
    };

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
                <div className="relative flex justify-center items-center">
                    <img
                        src={image.home}
                        alt={pokemon.name}
                        className="z-10 select-none w-full h-full"
                        onError={handleError}
                    />
                    <img
                        src={image.home}
                        alt={pokemon.name}
                        className={"absolute top-0 blur-md z-0 select-none w-full h-full"}
                        onError={handleError}
                    />
                    {showShinyEffect && <ShinyEffect />}
                </div>
            </Link>

            <h2 className="text-center mt-4 font-bold capitalize text-text-main group-focus-within:text-accent group-hover:text-accent">
                {pokemon.name}
            </h2>
        </div>
    );
}

export default FilteredCard;
