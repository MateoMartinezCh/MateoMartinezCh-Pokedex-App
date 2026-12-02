import { Link, useLocation } from "react-router-dom";
import LogoPM from "../../assets/logotype.png";
import { PokedexIconFilled, PokedexIcon, PokeballIcon, PokeballIconFilled } from "../Icons";
import { HiMoon, HiSun } from "react-icons/hi";
import { DarkThemeToggle } from "flowbite-react";

export default function Navbar() {
	const location = useLocation();

	return (
		<nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300 pt-1 pb-4 items-center content-center justify-center">
			<div className="mx-auto px-4 h-18">
				<div className="grid grid-cols-3 items-center h-full">

					<div className="flex justify-end">
						<Link to="/" className="text-sm uppercase tracking-wider flex flex-col items-center p-2 rounded-lg text-text-main font-semibold hover:bg-bg-card-button hover:text-accent">

							{location.pathname === "/" ? (
								<PokeballIconFilled />
							) : (
								<PokeballIcon />
							)}
							<span className="text-md">Home</span>

						</Link>
					</div>

					<div className="flex justify-center">
						<Link to="/" className="flex items-center transform transition-transform hover:scale-130">
							<img
								src={LogoPM}
								className="h-10 w-auto"
								alt="PokeMosta Logo"
							/>
						</Link>
					</div>

					<div className="flex items-center justify-between">
						<Link to="/pokedex" className="text-sm uppercase tracking-wider flex flex-col items-center p-2 rounded-lg text-text-main font-semibold hover:bg-bg-card-button hover:text-accent">
							{location.pathname === "/pokedex" || location.pathname.includes("/pokemon") ? (
								<PokedexIconFilled />
							) : (
								<PokedexIcon />
							)}


							<span className="text-md">Pokedex</span>
						</Link>
						<DarkThemeToggle className="p-1 sm:p-2.5 sm:mr-8 dark:text-amber-500 text-amber-200 scale-125 sm:scale-[1.7]" />
					</div>
				</div>
			</div>
		</nav>
	);
}