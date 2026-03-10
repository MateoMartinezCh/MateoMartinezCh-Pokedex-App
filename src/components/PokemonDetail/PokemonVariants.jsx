import { Link } from "react-router-dom";

function getImage(pokemon) {
    return pokemon.sprites.other["home"].front_default ? pokemon.sprites.other["home"].front_default : pokemon.sprites.other["official-artwork"].front_default ;
}

export default function PokemonVariants({ varieties }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {varieties.map((pokemon) => (
                <Link
                    key={pokemon.id}
                    to={`/pokemon/${pokemon.id}`}
                    className="flex flex-col items-center p-4 mb-4 rounded-3xl bg-gray-700 hover:bg-gray-600 transition"
                >
                    <img
                        src={getImage(pokemon)}
                        alt={pokemon.name}
                        className="w-46 h-46 object-contain"
                    />

                    <p className="capitalize mt-3 text-center font-medium text-white">
                        {pokemon.name.replaceAll("-", " ")}
                    </p>
                    <span className="dark:text-gray-400 font-medium">#{String(pokemon.id).padStart(4, "0")}</span>

                </Link>
            ))}
        </div>
    );
}