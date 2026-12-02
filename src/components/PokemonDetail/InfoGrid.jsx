import { useWeaknesses } from "../../hooks/useWeaknesses";
import { capitalize, formatPokemonTypes, getTypeStyles } from "../../utils/pokemonUtils";
import { FaWeightHanging, FaRulerVertical } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";


export function InfoGrid({ pokemonCard, description, category, pokemonSpecies }) {

    const growthRate = capitalize(pokemonSpecies?.growth_rate?.name) || "No growth rate found";

    const abilities = pokemonCard?.abilities?.map((ability) => ability.ability.name).join(", ") || "None";

    const hiddenAbility = pokemonCard?.abilities?.find((ability) => ability.is_hidden);

    const { weaknesses, resistances, immunities } = useWeaknesses(pokemonCard?.types || []);
    const { priType, secType } = formatPokemonTypes(pokemonCard.types);
    return (
        <>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-4">
                <h1 className="text-5xl font-bold capitalize text-text-main">
                    {pokemonCard.name}
                </h1>
                <p className="text-text-muted font-extrabold text-6xl">
                    #
                    {String(pokemonCard.id).padStart(4, "0")}
                </p>
            </div>
            <div className="flex flex-col">
                <p className="font-semibold text-xl text-text-main mb-2">Description</p>
                <p className="font-regular text-lg text-text-secondary max-w-full">{description.replace(""," ")}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 my-8">
                <div className="flex items-stretch">
                    <div className="bg-bg-card shadow-glow-pokemon rounded-full inline-flex items-center p-5 me-4">
                        <FaWeightHanging className="text-text-main text-2xl" />
                    </div>
                    <div className="flex flex-col justify-between">
                        <p className="text-lg font-medium text-text-main">Weight</p>
                        <p className="text-2xl font-semibold text-text-main">
                            {pokemonCard.weight / 10} KG
                        </p>
                    </div>
                </div>
                <div className="flex items-stretch">
                    <div className="bg-bg-card shadow-glow-pokemon rounded-full inline-flex items-center p-5 me-4">
                        <FaRulerVertical className="text-text-main text-2xl" />
                    </div>
                    <div className="flex flex-col justify-between">
                        <p className="text-lg font-medium text-text-main">Height</p>
                        <p className="text-2xl font-semibold text-text-main">
                            {pokemonCard.height / 10} M
                        </p>
                    </div>
                </div>
                <div className="flex items-stretch">
                    <div className="bg-bg-card shadow-glow-pokemon rounded-full inline-flex items-center p-5 me-4">
                        <BiCategory className="text-text-main text-2xl" />
                    </div>
                    <div className="flex flex-col justify-between">
                        <p className="text-lg font-medium text-text-main">
                            Category
                        </p>
                        <p className="text-2xl font-semibold text-text-main">
                            {category?.replace(/Pokémon/gi, "")}
                        </p>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-y-8 mt-10">
                <div className="flex flex-col">
                    <p className="text-sm font-medium text-text-main mb-2">
                        Ability
                    </p>
                    <p className="text-md font-medium text-text-secondary capitalize">
                        {abilities}
                    </p>
                </div>
                <div className="flex flex-col">
                    <p className="text-sm font-medium text-text-main mb-2">
                        Hidden Ability
                    </p>
                    <p className="text-md font-medium text-text-secondary capitalize">
                        {hiddenAbility ? hiddenAbility.ability.name : "None"}
                    </p>
                </div>
                <div className="flex flex-col">
                    <p className="text-sm font-medium text-text-main mb-2">
                        Type
                    </p>
                    <div className="text-md font-medium capitalize">
                        <div className="flex flex-wrap gap-y-2">
                            <p
                                className={`leading-none me-2 text-sm font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(priType)}`}
                            >
                                {priType}
                            </p>
                            <p
                                className={`leading-none me-2 text-sm font-medium mr-2 px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(secType)}`}
                            >
                                {secType}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col">
                    <p className="text-sm font-medium text-text-main mb-2">
                        Hatch Time
                    </p>
                    <p className="text-md font-medium text-text-secondary capitalize">
                        {pokemonSpecies
                            ? pokemonSpecies.hatch_counter * 255 + " Steps"
                            : "None"}
                    </p>
                </div>
                <div className="flex flex-col">
                    <p className="text-sm font-medium text-text-main mb-2">
                        Growth Rate
                    </p>
                    <p className="text-md font-medium text-text-secondary">
                        {growthRate}
                    </p>
                </div>
                <div className="flex flex-col">
                    <p className="text-sm font-medium text-text-main mb-2">
                        Weaknesses
                    </p>
                    <div className="text-md font-medium">
                        <div className="flex flex-wrap items-start gap-y-2">
                            {weaknesses.map(({ type, multiplier }) => {
                                const formatted = type.charAt(0).toUpperCase() + type.slice(1);

                                return (
                                    <div
                                        key={type}
                                        className={`leading-none me-2 text-sm font-medium px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(formatted)}`}
                                    >
                                        {formatted}
                                        {multiplier !== 2 && (
                                            <span className="ml-1 font-bold text-xs uppercase">X{multiplier}</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                {resistances?.length > 0 &&
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-text-main mb-2">
                            Resistances
                        </p>

                        <div className="flex flex-wrap items-start gap-y-2">
                            {resistances.map(({ type, multiplier }) => {
                                const formatted = type.charAt(0).toUpperCase() + type.slice(1);

                                return (
                                    <div
                                        key={type}
                                        className={`leading-none me-2 text-sm font-medium px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(formatted)}`}
                                    >
                                        {formatted}
                                        {multiplier !== 0.5 && (
                                            <span className="ml-1 font-bold text-xs uppercase">X{multiplier}</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                }
                {immunities?.length > 0 &&
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-text-main mb-2">
                            Immunities
                        </p>

                        <div className="flex flex-wrap items-start gap-y-2">
                            {immunities.map(({ type }) => {
                                const formatted = type.charAt(0).toUpperCase() + type.slice(1);

                                return (
                                    <div
                                        key={type}
                                        className={`leading-none me-2 text-sm font-medium px-3 pt-2.5 pb-2 rounded-md ${getTypeStyles(formatted)}`}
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