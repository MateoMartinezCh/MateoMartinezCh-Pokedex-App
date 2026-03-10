import { useEffect, useState } from "react";
import { fetchPokemonForms } from "../services/pokemonApi";

export default function usePokemonForms(pokemon) {
    const [forms, setForms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!pokemon?.forms) return;
        
        async function load() {
            const forms = await fetchPokemonForms(pokemon);
            setForms(forms);
            setLoading(false);
        }

        load();
    }, [pokemon]);

    return { forms, loading };
}
