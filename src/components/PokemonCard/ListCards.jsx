import React, { useState, useEffect } from "react";
import Card from "./Card";
import { TbPokeball } from "react-icons/tb";

const ListCards = () => {
  const [pokemonList, setPokemonList] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [prevPageUrl, setPrevPageUrl] = useState(""); // Estado para almacenar la URL de la página anterior
  const [nextPageUrl, setNextPageUrl] = useState("");

  // Nos conectamos a la api para recoger los datos en JSON
  useEffect(() => {
    const offset = currentPage * 20;
    fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=20`)
      .then((response) => response.json())
      .then((data) => {
        setPokemonList(data.results);
        setTotalResults(data.count);
        setPrevPageUrl(data.previous);
        setNextPageUrl(data.next);
      });
  }, [currentPage]);

  const loadPrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  const loadNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  if (!pokemonList) {
    return (
      <section className="absolute h-screen left-0 right-0 pt-52 top-0 ps-40">
        <div className="py-8 px-4 flex flex-col items-center text-center lg:py-16 lg:px-12">
          <TbPokeball className="text-6xl text-gray-400 animate-spin" />
          <h1 className="my-4 text-4xl font-bold tracking-tight leading-none text-gray-900 lg:mb-6 md:text-5xl xl:text-6xl dark:text-white">
            Collecting data...
          </h1>
          <p class="font-light text-gray-500 md:text-lg xl:text-xl dark:text-gray-400">
            Wait while we hunt the pokemons :)
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* List cards */}
      <div className="px-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-26">
        {pokemonList.map((pokemon, key) => (
          <Card id={key} pokemonId={pokemon.name} />
        ))}
      </div>

      {/* Pagination */}
      <section class="flex items-center">
        <div class="w-full p-4">
          <div class="relative overflow-hidden bg-white rounded-xl shadow-md dark:bg-gray-800">
            <nav
              class="flex flex-col items-start justify-between p-4 pr-14 space-y-3 md:flex-row md:items-center md:space-y-0"
              aria-label="Table navigation"
            >
              <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                Showing{" "}
                <span class="font-semibold text-gray-900 dark:text-white">
                  1-{pokemonList.length}
                </span>{" "}
                of{" "}
                <span class="font-semibold text-gray-900 dark:text-white">
                  {totalResults}
                </span>
              </span>
              <div className="inline-flex">
                {prevPageUrl && (
                  <button
                    onClick={loadPrevPage}
                    type="button"
                    className="py-2.5 px-5 mr-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                  >
                    Previus
                  </button>
                )}
                {nextPageUrl && (
                  <button
                    onClick={loadNextPage}
                    type="button"
                    className="py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                  >
                    Next
                  </button>
                )}
              </div>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
};

export default ListCards;
