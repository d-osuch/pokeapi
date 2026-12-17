// React
import { useState } from "react";

// Component
const Pill = ({ onClick, color, children }) => {
  const [active, setActive] = useState(false);
  const Tag = color ? "button" : "span";
  const onClickFn = color ? onClick : null;

  const handleToggle = (active) => {
    setActive(!active);
  };

  return (
    <Tag
      className={`text-sm md:text-base capitalize border-2 rounded-full px-3 py-1${active ? " border-white bg-[color-mix(in_srgb,var(--pill-color),black_40%)]" : " border-transparent"}${color ? " cursor-pointer bg-(--pill-color) hover:bg-[color-mix(in_srgb,var(--pill-color),black_40%)] transition-colors duration-150" : " bg-white/30"}`}
      style={color ? { "--pill-color": `var(--color-${children})` } : undefined}
      onClick={
        color
          ? (e) => {
              handleToggle(active);
              onClickFn(e);
            }
          : undefined
      }
    >
      {children}
    </Tag>
  );
};

export default Pill;
