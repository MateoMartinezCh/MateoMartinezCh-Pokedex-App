import { Link, useLocation } from "react-router-dom";
import LogoPM from "../../assets/logotype.png";
import { PikachuIconFilled, PikachuIcon, PokeballIcon, PokeballIconFilled } from "../Icons";
import { HiMoon, HiSun } from "react-icons/hi";
import { DarkThemeToggle } from "flowbite-react";

export default function Navbar() {
	const location = useLocation();

	// Estilo para los enlaces activos
	const linkStyle = (path) =>
		`text-sm uppercase tracking-widest transition-colors ${location.pathname === path
			? "flex flex-col items-center p-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
			: "flex flex-col items-center p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-black dark:hover:text-white"
		}`;

	return (
		<nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300 pt-1 pb-4 items-center content-center justify-center">
			<div className="mx-auto px-4 h-18">
				{/* Contenedor Grid de 3 columnas para centrado perfecto */}
				<div className="grid grid-cols-3 items-center h-full">

					{/* 1. Izquierda: Enlace Home */}
					<div className="flex justify-end pr-8">
						<Link to="/" className={linkStyle("/")}>

							{location.pathname === "/" ? (
								<PokeballIconFilled />
							) : (
								<PokeballIcon />
							)}
							<span className="text-md">Home</span>

						</Link>
					</div>

					{/* 2. Centro: Logo (también redirige a Home) */}
					<div className="flex justify-center">
						<Link to="/" className="flex items-center transform transition-transform hover:scale-130">
							<img
								src={LogoPM}
								className="h-10 w-auto"
								alt="PokeMosta Logo"
							/>
						</Link>
					</div>

					{/* 3. Derecha: Enlace Pokedex */}
					<div className="flex items-center justify-between pl-8">
						{/* Pokedex */}
						<Link to="/pokedex" className={linkStyle("/pokedex")}>
							{location.pathname === "/pokedex" || location.pathname.startsWith('/pokemon') ? (
								<PikachuIconFilled />
							) : (
								<PikachuIcon />
							)}
							<span className="text-md">Pokedex</span>
						</Link>
						{/* Dark Mode Toggler */}
						<DarkThemeToggle className="mr-8 dark:text-amber-500 text-amber-200 scale-[1.8]"  />
					</div>
				</div>
			</div>
		</nav>
	);
}