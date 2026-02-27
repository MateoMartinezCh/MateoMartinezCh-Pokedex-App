/**
** TIPOS DE EVOLUCION
*? 0 -> Sin Evoluciones Palkia
*? 1 -> Evolución corta, una primera y cero segundas Snover
*? 2 -> Línea normal, una primera y una segunda Larvitar
*? 3 -> Una primera y dos segundas Poliwag
*? 4 -> Dos primeras, cero segundas Snorunt O Tres primeras, cero segundas Tyrogue
*? 5 -> Dos primera y una o dos segundas Wurmple
*? 6 -> Eevee
*? 7 -> Deoxys
*? 8 -> Manejo de Mega Evoluciones
*
* TODO HACER UN SWITCH PARA SEGÚN EL TIPO DE LÍNEA PINTAR UNA COSA U OTRA
*/

import { Link } from "react-router-dom";
import { capitalize } from "../../utils/pokemonUtils";

function extractPokemonId(speciesUrl) {
    const match = speciesUrl.match(/(\d+)\/$/);
    return match ? match[1] : null;
}

function getEvoId(node) {
    return extractPokemonId(node.species.url);
}
function getEvoImageUrl(node) {
    const id = extractPokemonId(node.species.url);

    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`;
}
function formatItemName(name) {
    return name
        .split("-")
        .map(word => capitalize(word))
        .join(" ");
}
function getEvoDetails(node) {
    if (!node.evolution_details?.length) {
        return null;
    }

    const detail = node.evolution_details[0]; // normalmente solo hay uno

    if (detail.min_level) {
        return { text: `Lvl ${detail.min_level}` };
    }

    if (detail.item) {
        return {
            text: formatItemName(detail.item.name),
            itemImg: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${detail.item.name}.png`
        };
    }

    if (detail.held_item) {
        return {
            text: formatItemName(detail.held_item.name),
            itemImg: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${detail.held_item.name}.png`
        };
    }

    if (detail.min_happiness) {
        return { text: `Hpns ${detail.min_happiness}` };
    }

    if (detail.location) {
        return { text: detail.location.name };
    }

    if (detail.known_move) {
        return { text: detail.known_move.name };
    }

    if (detail.trigger) {
        return { text: detail.trigger.name };
    }

    return { text: "Unknown" };
}


function EvolutionNode({ node }) {
    const id = getEvoId(node);
    const imageUrl = getEvoImageUrl(node);

    return (
        <Link
            to={`/pokemon/${id}`}
            className="flex flex-col items-center justify-center group min-w-35"
        >
            <div className="relative">
                <div className="absolute inset-0 bg-blue-500/55 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />
                <img
                    src={imageUrl}
                    alt={node.species.name}
                    className="w-40 h-40 lg:w-50 lg:h-50 object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
                />
            </div>
            <p className="capitalize font-bold mt-2 text-gray-800 dark:text-gray-100 group-hover:text-blue-500 transition-colors">
                {node.species.name}
            </p>
            <span className="dark:text-gray-400 font-medium">#{id.padStart(4, '0')}</span>
        </Link>
    );
}
function EvolutionConnector({ details }) {
    if (!details) return null;

    return (
        <div className="flex flex-col items-center justify-center px-4 min-w-25">
            <div className="flex flex-col items-center mb-1">
                {details.itemImg && (
                    <img src={details.itemImg} alt="item" className="w-6 h-6 object-contain" />
                )}
                <span className="text-[10px] max-w-8 font-bold text-blue-600 dark:text-blue-400 uppercase text-center leading-tight">
                    {details.text}
                </span>
            </div>
            {/* Línea con flecha */}
            <div className="relative w-full h-px bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                <div className="absolute right-0 w-2 h-2 border-t-2 border-r-2 border-gray-300 dark:border-gray-600 rotate-45" />
            </div>
        </div>
    );
}
function EvolutionBranch({ node }) {
    const hasChildren = node.evolves_to && node.evolves_to.length > 0;

    return (
        <div className="flex items-center justify-center">
            {/* Renderizamos el Pokémon actual */}
            <EvolutionNode node={node} />

            {/* Si tiene evoluciones, las renderizamos a la derecha */}
            {hasChildren && (
                <div className="flex flex-col justify-center gap-8 ml-2">
                    {node.evolves_to.map((child, index) => (
                        <div key={index} className="flex items-center">
                            {/* Conector con la info de esta evolución específica */}
                            <EvolutionConnector details={getEvoDetails(child)} />

                            {/* Llamada recursiva para el siguiente nivel */}
                            <EvolutionBranch node={child} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export function EvolutionChain({ chain }) {
    if (!chain) return <p className="text-center text-gray-500">Cargando evoluciones...</p>;

    return (
        <div className="w-full overflow-x-auto py-12 px-4">
            <div className="min-w-max flex justify-center">
                {/* Iniciamos la recursión con la raíz de la cadena */}
                <EvolutionBranch node={chain} />
            </div>
        </div>
    );
}