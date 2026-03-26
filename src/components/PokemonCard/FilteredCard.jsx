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
        return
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

            <Link to={`/pokemon/${pokemon.id}`} className="focus:outline-none ">
                <div className="relative flex justify-center items-center aspect-square">
                    <img
                        src={image.home}
                        alt={pokemon.name}
                        className="z-10 select-none w-full h-full object-contain"
                        onError={handleError}
                    />
                    <img
                        src={image.home}
                        alt={pokemon.name}
                        className={"absolute inset-0 top-0 blur-md z-0 select-none w-full h-full object-contain"}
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
