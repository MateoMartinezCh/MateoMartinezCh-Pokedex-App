import { useEffect, useState } from "react";
import { fetchPokemonList } from "../services/pokemonApi";

export const usePokemonList = (page) => {
  const [pokemonList, setPokemonList] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const offset = page * 20;

    const getList = async () => {
      try {
        setLoading(true);
        const data = await fetchPokemonList(offset, 20);
        setPokemonList(data.results);
        setTotalResults(data.count);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getList();
  }, [page]);

  return { pokemonList, totalResults, loading, error };
};