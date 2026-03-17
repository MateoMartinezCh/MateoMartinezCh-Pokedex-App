import React, { useState } from "react";
import Card from "./Card";
import { TbPokeball } from "react-icons/tb";
import { usePokemonList } from "../../hooks/usePokemonList";
import { useAllPokemon } from "../../hooks/useAllPokemons";
import { extractPokemonId } from "../../utils/pokemonUtils";
import FilteredCard from "./FilteredCard";

const ListCards = () => {
  const [page, setPage] = useState(0)

  const { pokemonList, totalResults, loading } = usePokemonList(page)

  const [search, setSearch] = useState("");
  const { allPokemon } = useAllPokemon();

  const filteredPokemon = search
    ? allPokemon
      .filter((pokemon) => {
        const query = search.toLowerCase();

        return (
          pokemon.name.includes(query) ||
          pokemon.id.includes(query)
        );
      })
      .slice(0, 32)
    : [];

  if (loading) {
    return (
      <section className="absolute h-screen left-0 right-0 pt-52 top-0 ps-40">
        <div className="py-8 px-4 flex flex-col items-center text-center lg:py-16 lg:px-12">
          <TbPokeball className="text-6xl text-gray-400 animate-spin" />
          <h1 className="my-4 text-4xl font-bold tracking-tight leading-none text-gray-900 lg:mb-6 md:text-5xl xl:text-6xl dark:text-white">
            Collecting data...
          </h1>
          <p className="font-light text-gray-500 md:text-lg xl:text-xl dark:text-gray-400">
            Wait while we hunt the pokemons :)
          </p>
        </div>
      </section>
    );
  }
  const handleChangePage = (change) => {
    setPage(change)
    setTimeout(() => { window.scrollTo(0, document.body.scrollHeight) }, 500)
  }

  return (
    <>
      <div className="px-4 mb-6 pt-26">
        
        <input
          type="text"
          id="pokemon-searcher"
          autoComplete="off"
          placeholder="Search Pokémon by name or number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-lg border text-center focus:placeholder:text-transparent dark:text-white dark:bg-gray-800 dark:border-gray-700"
        />
      </div>
      {/* List cards */}
      <div className="px-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {search
          ? filteredPokemon.map((pokemon) => (
            <FilteredCard key={pokemon.id} pokemon={pokemon} />
          ))
          : pokemonList.map((pokemon) => (
            <Card
              key={pokemon.id + pokemon.name}
              pokemonId={extractPokemonId(pokemon.url)}
            />
          ))}
      </div>
      {!search && (
        /* Pagination */
        < section className="flex items-center">
          <div className="w-full p-4">
            <div className="relative overflow-hidden rounded-xl shadow-md dark:bg-gray-800">
              <nav
                className="flex flex-col items-start justify-between p-4 pr-14 space-y-3 md:flex-row md:items-center md:space-y-0"
                aria-label="Table navigation"
              >
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                  Showing{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {pokemonList.length * page + 1}-{pokemonList.length * (page + 1)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {totalResults}
                  </span>
                </span>
                <div className="inline-flex">
                  {page > 0 && (
                    <button
                      onClick={() => handleChangePage(page - 1)}
                      type="button"
                      className="py-2.5 px-5 mr-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                    >
                      Previus
                    </button>
                  )}
                  <button
                    onClick={() => handleChangePage(page + 1)}
                    type="button"
                    className="py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                  >
                    Next
                  </button>
                </div>
              </nav>
            </div>
          </div>
        </section >
      )}
    </>
  );
};

export default ListCards;
