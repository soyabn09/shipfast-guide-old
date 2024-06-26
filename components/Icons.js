import { icons } from "lucide-react";
import { twMerge } from "tailwind-merge";

const Icons = ({ name, width = 18, className = "" }) => {
  const LucideIcon = icons[name];

  return (
    <LucideIcon width={width} height={24} className={twMerge(className)} />
  );
};

export default Icons;
