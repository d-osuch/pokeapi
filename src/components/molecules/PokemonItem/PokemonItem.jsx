// Tanstack Query
import { useQuery } from "@tanstack/react-query";

// Services
import { pokeAPIKeys, pokeAPIService } from "@/services/pokeapi";

// Constants
import { pokemonImageSize } from "@/constants/imageSize";

// Elements
import Pill from "@/components/atoms/Pill/Pill";

// Component
const PokemonItem = ({ url }) => {
  const { data, isPending } = useQuery({
    queryKey: pokeAPIKeys.pokemonData(url),
    queryFn: () => pokeAPIService.getPokemonData(url),
  });

  if (isPending) {
    return;
  }

  const idNumber = String(data.id).padStart(5, "0");
  const image =
    data.sprites.other["official-artwork"].front_default ||
    data.sprites.front_default;
  const types = data.types.map(({ type: { name } }) => name);

  return (
    <div
      className="flex flex-col items-center bg-linear-to-r/srgb from-(--type-primary) to-(--type-secondary) hover:from-[color-mix(in_srgb,var(--type-primary),black_20%)]
        hover:to-[color-mix(in_srgb,var(--type-secondary),black_20%)] transition-colors duration-150 rounded-3xl p-4"
      style={{
        "--type-primary": `var(--color-${types[0]})`,
        "--type-secondary": `var(--color-${types[1] ?? types[0]})`,
      }}
    >
      <img
        src={image}
        alt={data.name}
        width={pokemonImageSize}
        height={pokemonImageSize}
      />
      <h2 className="text-2xl font-bold capitalize mt-2">{data.name}</h2>
      <p className="text-lg my-1">#{idNumber}</p>
      <div className="flex align-items gap-1">
        {types.map((el) => (
          <Pill key={el}>{el}</Pill>
        ))}
      </div>
    </div>
  );
};

export default PokemonItem;
