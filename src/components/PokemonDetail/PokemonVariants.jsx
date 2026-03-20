import { Link } from "react-router-dom";

function getImage(pokemon) {
    return pokemon.sprites.other["home"].front_default ? pokemon.sprites.other["home"].front_default : pokemon.sprites.other["official-artwork"].front_default;
}

export default function PokemonVariants({ varieties }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
            {varieties.map((pokemon) => (
                <Link
                    key={pokemon.id}
                    to={`/pokemon/${pokemon.id}`}
                    className="flex flex-col items-center border border-border-subtle p-4 mb-4 group rounded-3xl
                     bg-bg-card-button hover:bg-bg-card-button-hover transition shadow-glow-pokemon
                     hover:outline-none hover:ring-2 hover:ring-accent
                     focus-within:outline-none focus-within:ring-2 focus-within:ring-accent"
                >
                    <img
                        src={getImage(pokemon)}
                        alt={pokemon.name}
                        className="w-46 h-46 object-contain"
                    />

                    <p className="capitalize mt-3 text-center font-medium text-text-main group-hover:text-accent group-focus-within:text-accent">
                        {pokemon.name.replaceAll("-", " ")}
                    </p>
                    <span className="text-text-muted font-medium">#{String(pokemon.id).padStart(4, "0")}</span>

                </Link>
            ))}
        </div>
    );
}