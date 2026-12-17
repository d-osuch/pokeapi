// Elements
import Pill from "@/components/atoms/Pill/Pill";

// Component
const CategoryList = ({ data, handleFn }) => (
  <div className="flex flex-wrap items-center justify-center gap-2 mb-6 md:mb-10">
    {data.map(({ name }) => (
      <Pill key={name} onClick={handleFn} color>
        {name}
      </Pill>
    ))}
  </div>
);

export default CategoryList;
