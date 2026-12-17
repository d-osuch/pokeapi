// Component
const Search = ({ search, changeSearch }) => (
  <input
    id="search"
    name="search"
    type="search"
    value={search}
    className="w-80 md:w-150 lg:w-200 text-base md:text-xl bg-zinc-800 focus:bg-zinc-700 rounded-full px-4 md:px-6 py-2 md:py-3"
    onChange={(e) => changeSearch(e.target.value)}
  />
);

export default Search;
