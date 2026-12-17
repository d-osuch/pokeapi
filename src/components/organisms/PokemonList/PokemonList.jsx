// Elements
import PokemonItem from "@/components/molecules/PokemonItem/PokemonItem";

// Component
const PokemonList = ({ list, loadMore, hasNextPage }) => (
  <>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-10">
      {list.map(({ name, url }) => (
        <PokemonItem key={name} url={url} />
      ))}
    </div>
    {hasNextPage ? (
      <div className="flex justify-center">
        <button
          className="text-lg font-semibold bg-blue-600 hover:bg-blue-700 transition-colors duration-150 cursor-pointer rounded-full px-6 py-2"
          onClick={() => loadMore()}
        >
          Load More
        </button>
      </div>
    ) : null}
  </>
);

export default PokemonList;
