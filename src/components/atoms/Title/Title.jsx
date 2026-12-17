// Images
import pokeballIcon from "@/assets/img/pokeball.png";

// Constants
import { iconSize } from "@/constants/imageSize";

// Component
const Title = ({ children }) => (
  <div className="flex items-center gap-2 mb-6 md:mb-10">
    <img
      src={pokeballIcon}
      alt="Pokeball icon"
      width={iconSize}
      height={iconSize}
    />
    <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
      {children}
    </h1>
  </div>
);

export default Title;
