import { twMerge } from "tailwind-merge";

function CodeInline({ children, className }) {
  return (
    <code
      className={twMerge(
        "select-all rounded bg-base-100 px-1.5 py-1 font-mono text-sm text-[#EB5757]",
        className,
      )}
    >
      {children}
    </code>
  );
}

export default CodeInline;
