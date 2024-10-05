import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { twMerge } from "tailwind-merge";

function DiffBlock({
  children,
  lang,
  title,
  added = [],
  removed = [],
  start = 1,
}) {
  const getLineStyle = (lineNumber) => {
    if (added.includes(lineNumber)) return { backgroundColor: "#00593a" };
    if (removed.includes(lineNumber)) return { backgroundColor: "#690006" };
    return {};
  };

  return (
    <div className="overflow-hidden rounded-lg border border-base-content/20 bg-base-100 text-sm">
      <div className="flex items-center justify-between border-b border-base-content/20 px-4 py-2">
        <p className="text-base-content/60">{title}</p>
      </div>
      <SyntaxHighlighter
        style={a11yDark}
        language={lang}
        showLineNumbers
        startingLineNumber={start}
        useInlineStyles
        wrapLines
        lineProps={(lineNumber) => ({ style: getLineStyle(lineNumber) })}
        lineNumberStyle={{ color: "#7d7d7d" }}
        PreTag={({ children, ...props }) => (
          <pre
            className={twMerge(
              "block overflow-x-auto bg-[#2b2b2b] p-5 text-[#f8f8f2]",
            )}
            {...props}
          >
            {children}
          </pre>
        )}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}

export default DiffBlock;
