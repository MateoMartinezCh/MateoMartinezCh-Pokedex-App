function getImage(pokemon) {
    return pokemon.sprites.versions["generation-ix"]["scarlet-violet"].front_default ? pokemon.sprites.versions["generation-ix"]["scarlet-violet"].front_default : pokemon.sprites?.front_default;
}
/**
 * 
 * TODO try to send the image to the father to change it on the detail to make something in the ui if we click this button(HARD)
 */
export default function PokemonForms({ forms }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {forms.map((pokemon) => (
                <button
                    key={pokemon.id} className="flex flex-col items-center border border-border-subtle p-4 mb-4 group rounded-3xl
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
                </button>
            ))}
        </div>
    );
}