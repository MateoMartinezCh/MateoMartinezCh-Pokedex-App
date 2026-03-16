// A functions for get the stats
function Stat({ quantity }) {
    const statElements = [];
    const statColor = (fill, quantity) => {
        const baseStyles = "w-full h-1 mb-4 rounded-full"
        if (!fill) {
            return `${baseStyles} dark:bg-gray-600 bg-gray-400`
        }
        let colorStyles = "dark:bg-green-500 bg-green-600"

        if (quantity < 3) colorStyles = "dark:bg-red-600 bg-red-600"
        else if (quantity < 6) colorStyles = "dark:bg-yellow-400 bg-yellow-300"
        else if (quantity >= 14) colorStyles = "dark:bg-blue-700 bg-blue-700"

        return (baseStyles + " " + colorStyles)
    }


    for (let i = 0; i < 15; i++) {
        if (quantity > i) {
            statElements.push(
                <div
                    key={i}
                    className={statColor(true, quantity)}
                ></div>
            );
        } else {
            statElements.push(
                <div
                    key={i}
                    className={statColor(false, quantity)}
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
                <h3 className="dark:text-gray-300 text-center text-sm">{statName} {Math.trunc(pokemonCard.stats[i].base_stat)}</h3>
            </div>
        );
    }

    return <div className="grid grid-cols-6 gap-4">{statElements}</div>;
}