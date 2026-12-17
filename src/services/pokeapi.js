// Utils
import { fetchJSONData } from "@/utils/fetch";
import { sortByName } from "@/utils/sort";

// Constants
import { POKE_API_BASE_URL } from "@/constants/envData";

export const fetchList = async (item) =>
  (await fetchJSONData(`${POKE_API_BASE_URL}${item}/?limit=2000`))?.results;

export const pokeAPIService = {
  getPokemonIndexes: async () => await fetchList("pokemon"),
  getPokemonData: async (url) => await fetchJSONData(url),
  getPokemonTypesList: async () => (await fetchList("type")).sort(sortByName),
  getPokemonTypeData: async (type) =>
    (await fetchJSONData(`${POKE_API_BASE_URL}type/${type}`)).pokemon.map(
      ({ pokemon }) => pokemon,
    ),
};

export const pokeAPIKeys = {
  pokemon: ["pokemon"],
  types: ["types"],
  pokemonIndexes: () => [...pokeAPIKeys.pokemon, "indexes"],
  pokemonData: (url) => [...pokeAPIKeys.pokemon, "single", url],
  pokemonTypes: () => [...pokeAPIKeys.types, "list"],
  pokemonTypeData: (type) => [...pokeAPIKeys.types, "single", type],
};
