/**
** TIPOS DE EVOLUCION
*? 0 -> Sin Evoluciones Palkia
*? 1 -> Evolución corta, una primera y cero segundas Snover
*? 2 -> Línea normal, una primera y una segunda Larvitar
*? 3 -> Una primera y dos segundas Poliwag
*? 4 -> Dos primeras, cero segundas Snorunt O Tres primeras, cero segundas Tyrogue
*? 5 -> Dos primera y una o dos segundas Wurmple, o tres primeras y una segunda en una de ellas Applin
*? 6 -> Eevee (se detecta con evolves_to.length > 3 y se pinta en círculo)
*
*/

import { Fragment } from "react";
import { Link } from "react-router-dom";
import { capitalize, extractPokemonId } from "../../utils/pokemonUtils";

// Número de etapas de la cadena (columnas a pintar)
const getDepth = (node) => 1 + Math.max(0, ...node.evolves_to.map(getDepth));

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

    // Hay una entrada por juego; la vigente es la marcada como is_default (Leafeon, Glaceon, Sylveon...)
    const detail = node.evolution_details.find(d => d.is_default) ?? node.evolution_details[0];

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
        // Espeon/Umbreon se distinguen por la hora y Sylveon por el tipo de movimiento
        const extra = detail.time_of_day || detail.known_move_type?.name;
        return { text: `Hpns ${detail.min_happiness}${extra ? ` ${capitalize(extra)}` : ""}` };
    }

    if (detail.location) {
        return { text: formatItemName(detail.location.name) };
    }

    if (detail.known_move) {
        return { text: formatItemName(detail.known_move.name) };
    }

    if (detail.trigger) {
        return { text: formatItemName(detail.trigger.name) };
    }

    return { text: "Unknown" };
}


function EvolutionNode({ node }) {
    const id = getEvoId(node);
    const imageUrl = getEvoImageUrl(node);

    return (
        <Link
            to={`/pokemon/${id}`}
            className="flex flex-col items-center justify-center group w-(--node-w) text-center"
        >
            <div className="relative w-full">
                <div className="absolute inset-0 bg-blue-500/55 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />
                <img
                    src={imageUrl}
                    alt={node.species.name}
                    className="w-full aspect-square object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
                />
            </div>
            <p className="capitalize font-bold mt-1 @md:mt-2 text-xs @md:text-base text-text-main group-hover:text-accent transition-colors">
                {node.species.name}
            </p>
            <span className="text-text-muted font-medium text-xs @md:text-base">#{id.padStart(4, '0')}</span>
        </Link>
    );
}
function EvolutionLabel({ details }) {
    return (
        <div className="flex flex-col items-center">
            {details.itemImg && (
                <img src={details.itemImg} alt="item" className="w-6 h-6 object-contain" />
            )}
            <span className="text-[10px] max-w-8 font-bold text-blue-600 dark:text-blue-400 uppercase text-center leading-tight">
                {details.text}
            </span>
        </div>
    );
}
function EvolutionArrow({ className = "", style }) {
    return (
        <div className={`h-px bg-gray-800 dark:bg-gray-200 flex items-center ${className}`} style={style}>
            <div className="absolute right-0 w-2 h-2 border-t-2 border-r-2 border-gray-800 dark:border-gray-200 rotate-45" />
        </div>
    );
}
function EvolutionConnector({ details }) {
    if (!details) return null;

    return (
        <div className="flex flex-col items-center justify-center gap-1 w-[12cqw] max-w-24 shrink-0">
            <EvolutionLabel details={details} />
            <EvolutionArrow className="relative w-full" />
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
                <div className="flex flex-col justify-center gap-8">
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
// Caso 6 (Eevee): la raíz en el centro y sus evoluciones en círculo.
// En contenedores estrechos la caja es 3:4 (elipse) porque el texto no encoge y necesita alto.
function EvolutionRadial({ node }) {
    const children = node.evolves_to;

    return (
        <div className="[container-type:size] relative w-full max-w-2xl aspect-[3/4] @xl:aspect-square mx-auto [--node-w:16cqw]">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <EvolutionNode node={node} />
            </div>
            {children.map((child, i) => {
                // Desfase de media porción para que ningún nodo quede justo encima de otro
                const rad = ((360 / children.length) * (i + 0.5) - 90) * Math.PI / 180;
                const [x, y] = [Math.cos(rad), Math.sin(rad)];
                // Coloca el centro del elemento a r% del centro de la caja (cqw en horizontal, cqh en vertical)
                const at = (r) => ({ transform: `translate(calc(-50% + ${x * r}cqw), calc(-50% + ${y * r}cqh))` });
                const details = getEvoDetails(child);

                return (
                    <Fragment key={child.species.name}>
                        <EvolutionArrow
                            className="absolute left-1/2 top-1/2 origin-left"
                            style={{
                                width: `hypot(${x * 13}cqw, ${y * 13}cqh)`,
                                transform: `translate(${x * 12}cqw, ${y * 12}cqh) rotate(atan2(${y}cqh, ${x}cqw))`
                            }}
                        />
                        {details && (
                            <div className="absolute left-1/2 top-1/2 z-20 bg-bg-card rounded px-1" style={at(19)}>
                                <EvolutionLabel details={details} />
                            </div>
                        )}
                        <div className="absolute left-1/2 top-1/2" style={at(40)}>
                            <EvolutionNode node={child} />
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
}
export function EvolutionChain({ chain }) {
    if (!chain) return <p className="text-center text-text-secondary">Cargando evoluciones...</p>;

    const cols = getDepth(chain);
    // Cada conector ocupa 12cqw (+4cqw de margen); el resto se reparte entre los nodos, con tope en 200px
    const nodeWidth = `min(12.5rem, ${(96 - 12 * (cols - 1)) / cols}cqw)`;

    return (
        <div className="@container w-full overflow-x-auto py-12" style={{ "--node-w": nodeWidth }}>
            <div className="min-w-max flex justify-center">
                {chain.evolves_to.length > 3
                    ? <EvolutionRadial node={chain} />
                    : <EvolutionBranch node={chain} />}
            </div>
        </div>
    );
}
