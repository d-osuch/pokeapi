// Hooks
import usePokemonList from "@/hooks/usePokemonList";

// Elements
import SearchBox from "@/components/molecules/SearchBox/SearchBox";
import CategoryList from "@/components/molecules/CategoryList/CategoryList";
import PokemonList from "@/components/organisms/PokemonList/PokemonList";

// View
export const App = () => {
  const {
    data,
    pokemonTypes,
    search,
    changeSearch,
    handleChangeActiveTypes,
    loadMore,
    hasNextPage,
  } = usePokemonList();

  return (
    <>
      <SearchBox search={search} changeSearch={changeSearch} />
      <CategoryList data={pokemonTypes} handleFn={handleChangeActiveTypes} />
      <PokemonList list={data} loadMore={loadMore} hasNextPage={hasNextPage} />
    </>
  );
};

export default App;
