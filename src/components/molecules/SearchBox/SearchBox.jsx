// Elements
import Title from "@/components/atoms/Title/Title";
import Search from "@/components/atoms/Search/Search";

// Component
const SearchBox = ({ search, changeSearch }) => (
  <div className="flex flex-col items-center mb-6 md:mb-10">
    <Title>Pokémon Explorer</Title>
    <Search search={search} changeSearch={changeSearch} />
  </div>
);

export default SearchBox;
