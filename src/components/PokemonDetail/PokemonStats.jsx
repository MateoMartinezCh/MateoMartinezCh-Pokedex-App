// A functions for get the stats
function Stat({ quantity }) {
    const statElements = [];

    for (let i = 0; i < 15; i++) {
        if (quantity > i) {
            statElements.push(
                <div
                    key={i}
                    className="w-full h-1 mb-4 rounded-full dark:bg-red-600 bg-yellow-200 "
                ></div>
            );
        } else {
            statElements.push(
                <div
                    key={i}
                    className="w-full h-1 mb-4 rounded-full dark:bg-gray-600 bg-gray-400"
                ></div>
            );
        }
    }

    return <>{statElements.reverse()}</>;
}

export function EntireStat(pokemonCard) {
    const statElements = [];

    for (let i = 0; i < 6; i++) {
        const statNamePure = pokemonCard.stats[i].stat.name;
        const statName =
            statNamePure.charAt(0).toUpperCase() + statNamePure.slice(1);

        const statValue = pokemonCard.stats[i].base_stat / 17;

        statElements.push(
            <div key={i}>
                <Stat quantity={statValue} />
                <h3 className="dark:text-gray-300 text-center text-sm">{statName}</h3>
            </div>
        );
    }

    return <div className="grid grid-cols-6 gap-4">{statElements}</div>;
}