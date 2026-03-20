export function PokeballIcon() {
    return (
        <svg
            data-name="Pokeball"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 477.43 480"
            className="w-8 mb-2 shadow-md opacity-40 invert dark:invert-0 rounded-full"
        >
            <path
                d="M179.28,225a75,75,0,0,1,141.44,0h168C476.2,104.2,374.1,10,250,10S23.8,104.2,11.29,225Z"
                transform="translate(-11.28 -10)"
                fill="#fff"
            />
            <path
                d="M320.72,275a75,75,0,0,1-141.44,0h-168C23.8,395.8,125.89,490,250,490s226.21-94.2,238.72-215Z"
                transform="translate(-11.28 -10)"
                fill="#fff"
            />
            <circle cx="238.72" cy="240" r="45" fill="#fff" />
        </svg>
    )
}
export function PokeballIconFilled() {
    return (
        <svg
            data-name="Pokeball"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 480 480"
            className="w-8 mb-2 shadow-md rounded-full"
        >
            <circle cx="240" cy="240" r="240" fill="#3c3c3b" />
            <path
                d="M179.28,225a75,75,0,0,1,141.44,0h168C476.2,104.2,374.11,10,250,10S23.8,104.2,11.29,225Z"
                transform="translate(-10 -10)"
                fill="#e30613"
            />
            <path
                d="M320.72,275a75,75,0,0,1-141.44,0h-168C23.8,395.8,125.89,490,250,490s226.2-94.2,238.71-215Z"
                transform="translate(-10 -10)"
                fill="#fff"
            />
            <circle cx="240" cy="240" r="45" fill="#fff" />
        </svg>
    )
}
export function PokedexIcon() {
    return (
        <>
            <svg className="w-8 shadow-md opacity-40 invert dark:invert-0" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" >
                <rect x="20" y="40" width="160" height="200" rx="10" fill="#fff" />

                <path d="M20 70 L100 70 L120 40 L20 40 Z" fill="#ffe" />

                <circle cx="55" cy="75" r="25" fill="fff" />
                <circle cx="55" cy="75" r="20" fill="#fff" stroke="white" strokeWidth="3" />

                <circle cx="100" cy="55" r="7" fill="#fff" stroke="black" strokeWidth="1" />
                <circle cx="120" cy="55" r="7" fill="#fff" stroke="black" strokeWidth="1" />
                <circle cx="140" cy="55" r="7" fill="#fff" stroke="black" strokeWidth="1" />

                <rect x="40" y="110" width="120" height="80" rx="5" fill="#DEDEDE" stroke="black" strokeWidth="2" />
                <rect x="50" y="120" width="100" height="60" rx="2" fill="#313131" />

                <circle cx="50" cy="215" r="10" fill="#282828" />
                <rect x="80" y="210" width="30" height="10" rx="5" fill="#007F15" />
                <rect x="120" y="210" width="30" height="10" rx="5" fill="#C00E0E" />
            </svg>
        </>
    )
}
export function PokedexIconFilled() {
    return (
        <svg className="w-8 shadow-md" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="40" width="160" height="200" rx="10" fill="#DC0A2D" />

            <path d="M20 70 L100 70 L120 40 L20 40 Z" fill="#B00824" />

            <circle cx="55" cy="75" r="25" fill="white" />
            <circle cx="55" cy="75" r="20" fill="#28AAFD" stroke="white" strokeWidth="3" />

            <circle cx="100" cy="55" r="7" fill="#FE0000" stroke="black" strokeWidth="1" />
            <circle cx="120" cy="55" r="7" fill="#F2FB02" stroke="black" strokeWidth="1" />
            <circle cx="140" cy="55" r="7" fill="#51AD60" stroke="black" strokeWidth="1" />

            <rect x="40" y="110" width="120" height="80" rx="5" fill="#DEDEDE" stroke="black" strokeWidth="2" />
            <rect x="50" y="120" width="100" height="60" rx="2" fill="#313131" />

            <circle cx="50" cy="215" r="10" fill="#282828" />
            <rect x="80" y="210" width="30" height="10" rx="5" fill="#007F15" />
            <rect x="120" y="210" width="30" height="10" rx="5" fill="#C00E0E" />
        </svg>
    )
}
export function BackButton({className = ""}) {
    return (
        <>
            <svg
                aria-hidden="true"
                className={className}
                fillRule="currentColor"
                fill="currentColor"
                stroke="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                ></path>
            </svg>
            <span className="sr-only">Back</span>
        </>
    )
}