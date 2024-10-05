import { twMerge } from "tailwind-merge";

function Callout({ children, type = "info" }) {
  const baseClasses = "rounded-r-lg border-l-[3px] p-4 px-5 text-base";
  const typeClasses = {
    success: "border-success/20 bg-success/10",
    warning: "border-warning/20 bg-warning/10",
    error: "border-error/20 bg-error/10",
    info: "border-info/20 bg-info/10",
  };

  return (
    <div className={twMerge(baseClasses, typeClasses[type])}>{children}</div>
  );
}

export default Callout;
