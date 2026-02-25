import { useState, useRef, useCallback } from "react";
import shinySound from "../assets/sounds/shiny.mp3";

export const useShiny = () => {
	const [showShiny, setShowShiny] = useState(false);
	const [showShinyEffect, setShowShinyEffect] = useState(false);
	const audioRef = useRef(null);

	const handleToggleShiny = useCallback(() => {
		setShowShiny((currentShowShiny) => {
			const newShowShiny = !currentShowShiny;
			if (newShowShiny) {
				setShowShinyEffect(true);
				setTimeout(() => {
					setShowShinyEffect(false);
				}, 1200);
				if (!audioRef.current) {
					audioRef.current = new Audio(shinySound);
				}
				if (audioRef.current) {
					audioRef.current.currentTime = 0;
					audioRef.current.volume = 0.2;
					audioRef.current.play();
				}
			}
			return newShowShiny;
		});
	}, []);

	return { showShiny, showShinyEffect, handleToggleShiny };
};
