// React
import { useState } from "react";

// Tanstack Query
import { useQuery, useQueries } from "@tanstack/react-query";

// Services
import { pokeAPIKeys, pokeAPIService } from "@/services/pokeapi";

// Constants
import { FIRST_PAGE_SIZE, PAGE_SIZE } from "@/constants/pagination";

// Hook
const usePokemonList = () => {
  const [search, setSearch] = useState("");
  const [activeTypes, setActiveTypes] = useState([]);
  const [count, setCount] = useState(FIRST_PAGE_SIZE);

  const pokemonIndexes = useQuery({
    queryKey: pokeAPIKeys.pokemonIndexes(),
    queryFn: () => pokeAPIService.getPokemonIndexes(),
  });

  const pokemonTypesQuery = useQuery({
    queryKey: pokeAPIKeys.pokemonTypes(),
    queryFn: () => pokeAPIService.getPokemonTypesList(),
  });

  const pokemonTypesQueries = useQueries({
    queries: activeTypes.map((type) => ({
      queryKey: pokeAPIKeys.pokemonTypeData(type),
      queryFn: () => pokeAPIService.getPokemonTypeData(type),
    })),
  });

  const pokemonsList = pokemonIndexes.data ?? [];
  const pokemonTypes = pokemonTypesQuery.data ?? [];

  const allowedPokemonURLs = new Set(
    pokemonTypesQueries.flatMap((el) => el.data ?? []).map((it) => it.url),
  );

  const normalizedSearch = search.trim().toLowerCase();

  const filteredPokemonsList = pokemonsList.filter((el) => {
    const matches = el.name.toLowerCase().includes(normalizedSearch);
    const matchesType =
      activeTypes.length === 0 || allowedPokemonURLs.has(el.url);

    return matches && matchesType;
  });

  const visiblePokemonsList = filteredPokemonsList.slice(0, count);

  const changeSearch = (value) => {
    setSearch(value);
    setCount(FIRST_PAGE_SIZE);
  };

  const handleChangeActiveTypes = (e) => {
    const currentTypes = e.target.textContent;

    setActiveTypes((prev) =>
      prev.includes(currentTypes)
        ? prev.filter((el) => el !== currentTypes)
        : [...prev, currentTypes],
    );
    setCount(FIRST_PAGE_SIZE);
  };

  const loadMore = () => {
    setCount((prev) => prev + PAGE_SIZE);
  };
  const hasNextPage = count < filteredPokemonsList.length;

  return {
    data: visiblePokemonsList,
    pokemonTypes,
    search,
    changeSearch,
    handleChangeActiveTypes,
    loadMore,
    hasNextPage,
  };
};

export default usePokemonList;
