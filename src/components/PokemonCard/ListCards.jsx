import React, { useState } from "react";
import Card from "./Card";
import { TbPokeball } from "react-icons/tb";
import { usePokemonList } from "../../hooks/usePokemonList";
import { useAllPokemon } from "../../hooks/useAllPokemons";
import { usePokemonByType } from "../../hooks/usePokemonByType";
import {
  extractPokemonId,
  POKEMON_TYPES,
  capitalize,
  getTypeStyles,
} from "../../utils/pokemonUtils";
import FilteredCard from "./FilteredCard";

const ListCards = () => {
  const [page, setPage] = useState(0)

  const { pokemonList, totalResults, loading } = usePokemonList(page)

  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState([]);
  const { allPokemon } = useAllPokemon();
  const [typeA, typeB] = selectedTypes;
  const { typeList: listA, loading: loadingA } = usePokemonByType(typeA);
  const { typeList: listB, loading: loadingB } = usePokemonByType(typeB);
  const loadingType = loadingA || loadingB;
  // With two types, keep only Pokémon that have both
  const typeList = typeB
    ? listA.filter((p) => listB.some((q) => q.id === p.id))
    : listA;

  const isFiltering = Boolean(search || selectedTypes.length);
  const basePokemon = selectedTypes.length ? typeList : allPokemon;
  const query = search.trim().toLowerCase();

  const filteredPokemon = isFiltering
    ? basePokemon
      .filter((pokemon) =>
        !query ||
        pokemon.name.includes(query) ||
        pokemon.id.includes(query)
      )
      .slice(0, 100)
    : [];

  const handleSelectType = (type) => {
    setSelectedTypes((current) =>
      current.includes(type)
        ? current.filter((t) => t !== type)
        : current.length < 2
          ? [...current, type]
          : [type]
    );
  };

  if (loading) {
    return (
      <section className="absolute h-screen left-0 right-0 pt-52 top-0 ps-40">
        <div className="py-8 px-4 flex flex-col items-center text-center lg:py-16 lg:px-12">
          <TbPokeball className="text-6xl text-gray-400 animate-spin" />
          <h1 className="my-4 text-4xl font-bold tracking-tight leading-none text-gray-900 lg:mb-6 md:text-5xl xl:text-6xl dark:text-white">
            Capturando los pokémons...
          </h1>
          <p className="font-light text-gray-500 md:text-lg xl:text-xl dark:text-gray-400">
            Espera mientras los capturamos a todos.. 🐁⚡
          </p>
        </div>
      </section>
    );
  }
  const handleChangePage = (change) => {
    setPage(change)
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
          className="w-full p-3
          border rounded-lg border-border-subtle
          text-center focus:placeholder:text-transparent text-text-main 
          bg-bg-card shadow-glow-pokemon
          focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <div className="flex flex-wrap justify-center gap-2 mt-4" role="group" aria-label="Filter by type">
          <button
            type="button"
            onClick={() => setSelectedTypes([])}
            aria-pressed={!selectedTypes.length}
            className={`px-3 pt-2.5 pb-2 leading-none text-xs font-medium rounded-md
              text-text-main bg-bg-card-button hover:bg-bg-card-button-hover border border-border-subtle
              focus:outline-none ${!selectedTypes.length ? "ring-2 ring-accent" : ""}`}
          >
            All
          </button>
          {POKEMON_TYPES.map((type) => {
            const isActive = selectedTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleSelectType(type)}
                aria-pressed={isActive}
                className={`px-3 pt-2.5 pb-2 leading-none text-xs font-medium rounded-md transition
                  focus:outline-none ${getTypeStyles(capitalize(type))}
                  ${isActive ? "ring-2 ring-accent scale-110" : selectedTypes.length ? "opacity-50 hover:opacity-100" : ""}`}
              >
                {capitalize(type)}
              </button>
            );
          })}
        </div>
      </div>

      {isFiltering && loadingType && (
        <div className="flex justify-center py-8">
          <TbPokeball className="text-5xl text-gray-400 animate-spin" />
        </div>
      )}

      {isFiltering && !loadingType && filteredPokemon.length === 0 && (
        <p className="px-4 py-8 text-center text-text-muted">
          No Pokémon found.
        </p>
      )}

      <div className="px-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isFiltering
          ? !loadingType && filteredPokemon.map((pokemon) => (
            <FilteredCard key={pokemon.id} pokemon={pokemon} />
          ))
          : pokemonList.map((pokemon) => (
            <Card
              key={pokemon.id + pokemon.name}
              pokemonId={extractPokemonId(pokemon.url)}
            />
          ))}
      </div>
      {!isFiltering && (
        < section className="flex items-center">
          <div className="w-full p-4">
            <div className="relative overflow-hidden rounded-xl shadow-glow-pokemon bg-bg-card border border-border-subtle ">
              <nav
                className="flex flex-row justify-between items-center p-4 pr-14"
                aria-label="Table navigation"
              >
                <span className="text-sm font-normal items-center text-text-muted">
                  Showing{" "}
                  <span className="font-semibold text-text-main">
                    {pokemonList.length * page + 1}-{pokemonList.length * (page + 1)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-text-main">
                    {totalResults}
                  </span>
                </span>
                <div className="inline-flex">
                  {page > 0 && (
                    <button
                      onClick={() => handleChangePage(page - 1)}
                      type="button"
                      className="py-2.5 px-5 mr-2
                       text-sm font-medium text-text-main focus:text-accent hover:text-accent 
                       bg-bg-card-button  hover:bg-bg-card-button-hover
                       border rounded-lg border-border-subtle shadow-glow-pokemon
                       focus:outline-none focus:ring-2"
                    >
                      Previus
                    </button>
                  )}
                  <button
                    onClick={() => handleChangePage(page + 1)}
                    type="button"
                    className="py-2.5 px-5 
                       text-sm font-medium text-text-main focus:text-accent hover:text-accent 
                       bg-bg-card-button  hover:bg-bg-card-button-hover
                       border rounded-lg border-border-subtle shadow-glow-pokemon
                       focus:outline-none focus:ring-2"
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
