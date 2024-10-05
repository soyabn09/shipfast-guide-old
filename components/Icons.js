import { icons } from "lucide-react";
import { twMerge } from "tailwind-merge";

function Icons({ name, width = 18, className = "" }) {
  const LucideIcon = icons[name];

  if (!LucideIcon) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <LucideIcon
      width={width}
      height={24}
      className={twMerge("text-current", className)}
    />
  );
}

export default Icons;
