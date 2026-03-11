import { useWeaknesses } from "../../hooks/useWeaknesses";
import { capitalize, formatPokemonTypes, getTypeStyles } from "../../utils/pokemonUtils";
import { FaWeightHanging, FaRulerVertical } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";


export function InfoGrid({ pokemonCard, description, category, pokemonSpecies }) {

    const growthRate = capitalize(pokemonSpecies?.growth_rate?.name) || "No growth rate found";

    const abilities = pokemonCard?.abilities?.map((ability) => ability.ability.name).join(", ") || "None";

    const hiddenAbility = pokemonCard?.abilities?.find((ability) => ability.is_hidden);

    // Si no tenemos los datos, mostramos un mensaje de carga
    const { weaknesses, resistances, immunities } = useWeaknesses(pokemonCard?.types || []);
    const { priType, secType } = formatPokemonTypes(pokemonCard.types);
    return (
        <>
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
                            {category?.replace(/Pokémon/gi, "")}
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
                    <div className="text-md font-medium dark:text-white capitalize">
                        <div className="flex">
                            <p
                                className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(priType)}`}
                            >
                                {priType}
                            </p>
                            <p
                                className={`leading-none me-2 text-xs font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(secType)}`}
                            >
                                {secType}
                            </p>
                        </div>
                    </div>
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
                    <div className="text-md font-medium dark:text-white">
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
                    </div>
                </div>
                {resistances?.length > 0 &&
                    <div className="flex flex-col">
                        <p className="text-sm font-medium dark:text-gray-500 mb-2">
                            Resistances
                        </p>

                        <div className="flex flex-wrap items-start gap-y-2">
                            {resistances.map(({ type, multiplier }) => {
                                const formatted = type.charAt(0).toUpperCase() + type.slice(1);

                                return (
                                    <div
                                        key={type}
                                        className={`leading-none me-2 text-xs font-medium px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(formatted)}`}
                                    >
                                        {formatted}
                                        {multiplier !== 0.5 && (
                                            <span className="ml-1 font-bold text-[10px] uppercase">x{multiplier}</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                }
                {immunities?.length > 0 &&
                    <div className="flex flex-col">
                        <p className="text-sm font-medium dark:text-gray-500 mb-2">
                            Immunities
                        </p>

                        <div className="flex flex-wrap items-start gap-y-2">
                            {immunities.map(({ type }) => {
                                const formatted = type.charAt(0).toUpperCase() + type.slice(1);

                                return (
                                    <div
                                        key={type}
                                        className={`leading-none me-2 text-xs font-medium px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(formatted)}`}
                                    >
                                        {formatted}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                }
            </div>
        </>
    )
}